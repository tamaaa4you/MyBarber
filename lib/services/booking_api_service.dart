import 'package:flutter/foundation.dart';
import 'api_service.dart';

class BookingApiService {
  // Create new booking
  static Future<Map<String, dynamic>> createBooking({
    required int barberId,
    required List<int> serviceIds,
    required String bookingDate,
    required String bookingTime,
    String? notes,
  }) async {
    try {
      debugPrint('📅 Creating booking...');
      debugPrint('   Barber ID: $barberId');
      debugPrint('   Service IDs: $serviceIds');
      debugPrint('   Date: $bookingDate');
      debugPrint('   Time: $bookingTime');
      
      final response = await ApiService.post('/bookings', {
        'barberId': barberId,
        'serviceIds': serviceIds,
        'bookingDate': bookingDate,
        'bookingTime': bookingTime,
        'paymentMethod': 'cash',
        'notes': notes,
      });
      
      debugPrint('✅ Booking created successfully');
      
      return {
        'success': response['success'] ?? true,
        'message': response['message'] ?? 'Booking berhasil dibuat',
        'booking': response['booking'],
      };
    } catch (e) {
      debugPrint('❌ Error creating booking: $e');
      return {
        'success': false,
        'message': 'Gagal membuat booking: ${e.toString().replaceAll('Exception: ', '')}',
      };
    }
  }

  // Get user's bookings
  static Future<List<dynamic>> getUserBookings({String? status}) async {
    try {
      String endpoint = '/bookings';
      if (status != null && status.isNotEmpty) {
        endpoint += '?status=$status';
      }

      final response = await ApiService.get(endpoint);
      
      if (response['success'] == true) {
        return response['bookings'] ?? [];
      } else {
        debugPrint('Error fetching bookings: ${response['error']}');
        return [];
      }
    } catch (e) {
      debugPrint('Error fetching bookings: $e');
      return [];
    }
  }

  // Cancel booking
  static Future<bool> cancelBooking(int bookingId) async {
    try {
      await ApiService.put('/bookings/$bookingId/cancel', {});
      return true;
    } catch (e) {
      debugPrint('Error canceling booking: $e');
      return false;
    }
  }
}
