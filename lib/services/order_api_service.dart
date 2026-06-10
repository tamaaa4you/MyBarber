import 'package:flutter/foundation.dart';
import 'api_service.dart';

class OrderApiService {
  // Create new order
  static Future<Map<String, dynamic>> createOrder({
    required List<Map<String, dynamic>> items,
    required String shippingAddress,
    String? notes,
  }) async {
    try {
      debugPrint('🛒 Creating order...');
      debugPrint('   Items: $items');
      debugPrint('   Address: $shippingAddress');
      
      final response = await ApiService.post('/orders', {
        'items': items, // [{productId: 1, quantity: 2}, ...]
        'shippingAddress': shippingAddress,
        'paymentMethod': 'transfer',
        'notes': notes,
      });
      
      debugPrint('✅ Order created successfully');
      
      return {
        'success': response['success'] ?? true,
        'message': response['message'] ?? 'Pesanan berhasil dibuat',
        'order': response['order'],
      };
    } catch (e) {
      debugPrint('❌ Error creating order: $e');
      return {
        'success': false,
        'message': 'Gagal membuat pesanan: ${e.toString().replaceAll('Exception: ', '')}',
      };
    }
  }

  // Get user's orders
  static Future<List<dynamic>> getUserOrders({String? status}) async {
    try {
      String endpoint = '/orders';
      if (status != null && status.isNotEmpty) {
        endpoint += '?status=$status';
      }

      final response = await ApiService.get(endpoint);
      
      if (response['success'] == true) {
        return response['orders'] ?? [];
      } else {
        debugPrint('Error fetching orders: ${response['error']}');
        return [];
      }
    } catch (e) {
      debugPrint('Error fetching orders: $e');
      return [];
    }
  }

  // Cancel order
  static Future<bool> cancelOrder(int orderId) async {
    try {
      await ApiService.put('/orders/$orderId/cancel', {});
      return true;
    } catch (e) {
      debugPrint('Error canceling order: $e');
      return false;
    }
  }
}
