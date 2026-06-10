import 'package:flutter/foundation.dart';
import 'api_service.dart';
import 'session_manager.dart';

class BookingService extends ChangeNotifier {
  static final BookingService _instance = BookingService._internal();
  factory BookingService() => _instance;
  BookingService._internal();

  final List<Map<String, dynamic>> _upcomingBookings = [];
  final List<Map<String, dynamic>> _completedBookings = [];
  
  // Reference to SessionManager
  final SessionManager _sessionManager = SessionManager();
  
  bool _isLoading = false;
  String? _error;

  List<Map<String, dynamic>> get upcomingBookings => List.unmodifiable(_upcomingBookings);
  List<Map<String, dynamic>> get completedBookings => List.unmodifiable(_completedBookings);
  bool get isLoading => _isLoading;
  String? get error => _error;

  // Fetch bookings from API by user_id
  Future<void> fetchBookings() async {
    final userId = _sessionManager.getUserId();
    if (userId == null) {
      debugPrint('❌ Cannot fetch bookings: User not logged in');
      return;
    }

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      debugPrint('📡 Fetching bookings for user ID: $userId');
      
      // Backend uses JWT token to identify user, no need to send userId in query
      final response = await ApiService.get('/bookings');
      
      if (response['bookings'] != null) {
        final bookings = response['bookings'] as List;
        
        _upcomingBookings.clear();
        _completedBookings.clear();
        
        for (var booking in bookings) {
          final status = booking['status'] as String;
          // Pending and confirmed bookings go to upcoming
          if (status == 'pending' || status == 'confirmed') {
            _upcomingBookings.add(booking);
          } else if (status == 'completed' || status == 'cancelled') {
            _completedBookings.add(booking);
          }
        }
        
        debugPrint('✅ Fetched ${_upcomingBookings.length} upcoming (pending+confirmed), ${_completedBookings.length} completed bookings');
      }
      
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      debugPrint('❌ Error fetching bookings: $e');
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  // Clear all bookings (on logout)
  void clearBookings() {
    debugPrint('🗑️ Clearing all bookings');
    _upcomingBookings.clear();
    _completedBookings.clear();
    _error = null;
    notifyListeners();
  }

  void addBooking({
    required String barberName,
    required String barberImage,
    required String service,
    required DateTime date,
    required String time,
    required double price,
  }) async {
    // Create booking via API
    try {
      debugPrint('📡 Creating booking via API...');
      
      final response = await ApiService.post('/bookings', {
        'barberId': 1, // TODO: Get actual barber ID
        'serviceId': 1, // TODO: Get actual service ID
        'bookingDate': date.toIso8601String().split('T')[0],
        'bookingTime': time,
        'paymentMethod': 'cash',
        'notes': service,
      });
      
      if (response['booking'] != null) {
        debugPrint('✅ Booking created in database');
        
        // Refresh bookings from API
        await fetchBookings();
      }
    } catch (e) {
      debugPrint('❌ Error creating booking: $e');
      
      // Fallback: Add to local storage if API fails
      final booking = {
        'id': DateTime.now().millisecondsSinceEpoch.toString(),
        'barberName': barberName,
        'barberImage': barberImage,
        'service': service,
        'date': '${date.day} ${_getMonthName(date.month)} ${date.year}',
        'time': time,
        'price': price,
        'status': 'confirmed',
        'dateTime': date,
      };

      _upcomingBookings.add(booking);
      _upcomingBookings.sort((a, b) => (a['dateTime'] as DateTime).compareTo(b['dateTime'] as DateTime));
      notifyListeners();
    }
  }

  void cancelBooking(String bookingId) {
    final booking = _upcomingBookings.firstWhere((b) => b['id'] == bookingId);
    _upcomingBookings.removeWhere((b) => b['id'] == bookingId);
    notifyListeners();
  }

  void completeBooking(String bookingId, {int? rating}) {
    final index = _upcomingBookings.indexWhere((b) => b['id'] == bookingId);
    if (index >= 0) {
      final booking = Map<String, dynamic>.from(_upcomingBookings[index]);
      booking['status'] = 'completed';
      if (rating != null) {
        booking['rating'] = rating;
      }
      _upcomingBookings.removeAt(index);
      _completedBookings.insert(0, booking);
      notifyListeners();
    }
  }

  void updateRating(String bookingId, int rating) {
    final index = _completedBookings.indexWhere((b) => b['id'] == bookingId);
    if (index >= 0) {
      _completedBookings[index]['rating'] = rating;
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
