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
      debugPrint('   Response: $response');
      
      return {
        'success': response['success'] ?? true,
        'message': response['message'] ?? 'Pesanan berhasil dibuat',
        'order': response['order'],
      };
    } catch (e) {
      debugPrint('❌ Error creating order: $e');
      
      // Extract more readable error message
      String errorMessage = e.toString().replaceAll('Exception: ', '');
      
      // Check if it's a network error
      if (errorMessage.contains('Network error')) {
        errorMessage = 'Gagal membuat pesanan: $errorMessage';
      }
      
      return {
        'success': false,
        'message': errorMessage,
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
      
      debugPrint('📦 Get Orders Response: $response');
      debugPrint('   Debug marker: ${response['_debug']}');
      
      if (response['success'] == true) {
        final orders = response['orders'] ?? [];
        debugPrint('✅ Fetched ${orders.length} orders');
        if (orders.isNotEmpty) {
          debugPrint('   First order full data: ${orders[0]}');
          debugPrint('   First order total_amount: ${orders[0]['total_amount']} (type: ${orders[0]['total_amount'].runtimeType})');
        }
        return orders;
      } else {
        debugPrint('Error fetching orders: ${response['error']}');
        return [];
      }
    } catch (e) {
      debugPrint('❌ Error fetching orders: $e');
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
