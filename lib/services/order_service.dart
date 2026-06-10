import 'package:flutter/foundation.dart';
import '../models/barber_model.dart';
import 'api_service.dart';
import 'session_manager.dart';

class OrderService extends ChangeNotifier {
  static final OrderService _instance = OrderService._internal();
  factory OrderService() => _instance;
  OrderService._internal();

  final List<Map<String, dynamic>> _orders = [];
  
  // Reference to SessionManager
  final SessionManager _sessionManager = SessionManager();
  
  bool _isLoading = false;
  String? _error;

  List<Map<String, dynamic>> get orders => List.unmodifiable(_orders);
  bool get isLoading => _isLoading;
  String? get error => _error;

  // Fetch orders from API by user_id
  Future<void> fetchOrders() async {
    final userId = _sessionManager.getUserId();
    if (userId == null) {
      debugPrint('❌ Cannot fetch orders: User not logged in');
      return;
    }

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      debugPrint('📡 Fetching orders for user ID: $userId');
      
      // Backend uses JWT token to identify user, no need to send userId in query
      final response = await ApiService.get('/orders');
      
      if (response['orders'] != null) {
        _orders.clear();
        final orders = (response['orders'] as List).cast<Map<String, dynamic>>();
        _orders.addAll(orders);
        
        // Count by status
        final pendingCount = orders.where((o) => o['status'] == 'pending').length;
        final processingCount = orders.where((o) => o['status'] == 'processing').length;
        final completedCount = orders.where((o) => o['status'] == 'delivered' || o['status'] == 'completed').length;
        
        debugPrint('✅ Fetched ${_orders.length} orders (pending: $pendingCount, processing: $processingCount, completed: $completedCount)');
      }
      
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      debugPrint('❌ Error fetching orders: $e');
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  // Clear all orders (on logout)
  void clearOrders() {
    debugPrint('🗑️ Clearing all orders');
    _orders.clear();
    _error = null;
    notifyListeners();
  }

  void addOrder({
    required List<Map<String, dynamic>> items,
    required double total,
  }) async {
    // Create order via API
    try {
      debugPrint('📡 Creating order via API...');
      
      // Transform items for API
      final apiItems = items.map((item) {
        final product = item['product'] as ProductModel;
        final qty = item['qty'] as int;
        return {
          'productId': product.id,
          'quantity': qty,
        };
      }).toList();
      
      final response = await ApiService.post('/orders', {
        'items': apiItems,
        'shippingAddress': 'Default Address', // TODO: Get from user profile
        'paymentMethod': 'cash',
        'notes': '',
      });
      
      if (response['order'] != null) {
        debugPrint('✅ Order created in database');
        
        // Refresh orders from API
        await fetchOrders();
      }
    } catch (e) {
      debugPrint('❌ Error creating order: $e');
      
      // Fallback: Add to local storage if API fails
      final now = DateTime.now();
      final orderId = 'ORD-${now.millisecondsSinceEpoch.toString().substring(7)}';
      
      final order = {
        'id': orderId,
        'date': '${now.day} ${_getMonthName(now.month)} ${now.year}',
        'status': 'Processing',
        'total': total,
        'items': items.map((item) {
          final product = item['product'] as ProductModel;
          final qty = item['qty'] as int;
          return {
            'name': product.name,
            'qty': qty,
            'price': product.price,
          };
        }).toList(),
        'dateTime': now,
      };

      _orders.insert(0, order);
      notifyListeners();
    }
  }

  void updateOrderStatus(String orderId, String status) {
    final index = _orders.indexWhere((o) => o['id'] == orderId);
    if (index >= 0) {
      _orders[index]['status'] = status;
      notifyListeners();
    }
  }

  String _getMonthName(int month) {
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return months[month - 1];
  }
}
