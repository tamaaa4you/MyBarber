# 📱 Flutter API Integration - Contoh Lengkap

## 🎯 OVERVIEW

Dokumen ini berisi contoh kode lengkap untuk integrasi Flutter dengan backend API.

---

## 📦 1. API SERVICE (Base)

File: `lib/services/api_service.dart`

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  // PENTING: Ganti sesuai environment
  // Development (localhost): 'http://localhost:3000/api/v1'
  // Android Emulator: 'http://10.0.2.2:3000/api/v1'
  // Device Fisik: 'http://192.168.1.100:3000/api/v1' (ganti dengan IP komputer)
  // Production: 'https://your-api.com/api/v1'
  static const String baseUrl = 'http://localhost:3000/api/v1';
  
  static String? _token;

  static void setToken(String token) {
    _token = token;
  }

  static void clearToken() {
    _token = null;
  }

  static Map<String, String> _getHeaders() {
    final headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (_token != null) {
      headers['Authorization'] = 'Bearer $_token';
    }
    return headers;
  }

  static Future<dynamic> get(String endpoint) async {
    try {
      final response = await http.get(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      ).timeout(const Duration(seconds: 30));
      
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> post(String endpoint, Map<String, dynamic> data) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      ).timeout(const Duration(seconds: 30));
      
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> put(String endpoint, Map<String, dynamic> data) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      ).timeout(const Duration(seconds: 30));
      
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> delete(String endpoint) async {
    try {
      final response = await http.delete(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      ).timeout(const Duration(seconds: 30));
      
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  static dynamic _handleResponse(http.Response response) {
    final data = jsonDecode(response.body);
    
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return data;
    } else {
      throw Exception(data['message'] ?? 'Request failed with status ${response.statusCode}');
    }
  }
}
```

---

## 🔐 2. AUTH SERVICE

File: `lib/services/auth_service.dart`

```dart
import 'api_service.dart';

class AuthService {
  // Register
  static Future<Map<String, dynamic>> register({
    required String name,
    required String email,
    required String password,
    required String phone,
  }) async {
    try {
      final response = await ApiService.post('/auth/register', {
        'name': name,
        'email': email,
        'password': password,
        'phone': phone,
      });
      
      // Simpan token
      if (response['data']['token'] != null) {
        ApiService.setToken(response['data']['token']);
      }
      
      return response['data'];
    } catch (e) {
      throw Exception('Registration failed: $e');
    }
  }

  // Login
  static Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    try {
      final response = await ApiService.post('/auth/login', {
        'email': email,
        'password': password,
      });
      
      // Simpan token
      if (response['data']['token'] != null) {
        ApiService.setToken(response['data']['token']);
      }
      
      return response['data'];
    } catch (e) {
      throw Exception('Login failed: $e');
    }
  }

  // Get Profile
  static Future<Map<String, dynamic>> getProfile() async {
    try {
      final response = await ApiService.get('/auth/me');
      return response['data'];
    } catch (e) {
      throw Exception('Failed to get profile: $e');
    }
  }

  // Update Profile
  static Future<Map<String, dynamic>> updateProfile({
    String? name,
    String? phone,
    String? avatarUrl,
  }) async {
    try {
      final data = <String, dynamic>{};
      if (name != null) data['name'] = name;
      if (phone != null) data['phone'] = phone;
      if (avatarUrl != null) data['avatar_url'] = avatarUrl;
      
      final response = await ApiService.put('/auth/profile', data);
      return response['data'];
    } catch (e) {
      throw Exception('Failed to update profile: $e');
    }
  }

  // Logout
  static void logout() {
    ApiService.clearToken();
  }
}
```

---

## 👨‍💼 3. BARBER SERVICE

File: `lib/services/barber_api_service.dart`

```dart
import '../models/barber_model.dart';
import 'api_service.dart';

class BarberApiService {
  // Get all barbers
  static Future<List<BarberModel>> getAllBarbers() async {
    try {
      final response = await ApiService.get('/barbers');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => BarberModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to load barbers: $e');
    }
  }

  // Get barber by ID
  static Future<BarberModel> getBarberById(String id) async {
    try {
      final response = await ApiService.get('/barbers/$id');
      return BarberModel.fromJson(response['data']);
    } catch (e) {
      throw Exception('Failed to load barber: $e');
    }
  }

  // Search barbers
  static Future<List<BarberModel>> searchBarbers(String query) async {
    try {
      final response = await ApiService.get('/barbers?search=$query');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => BarberModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to search barbers: $e');
    }
  }

  // Get barber services
  static Future<List<ServiceModel>> getBarberServices(String barberId) async {
    try {
      final response = await ApiService.get('/barbers/$barberId/services');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => ServiceModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to load services: $e');
    }
  }
}
```

---

## 🛍️ 4. PRODUCT SERVICE

File: `lib/services/product_api_service.dart`

```dart
import '../models/barber_model.dart';
import 'api_service.dart';

class ProductApiService {
  // Get all products
  static Future<List<ProductModel>> getAllProducts() async {
    try {
      final response = await ApiService.get('/products');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => ProductModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to load products: $e');
    }
  }

  // Get product by ID
  static Future<ProductModel> getProductById(String id) async {
    try {
      final response = await ApiService.get('/products/$id');
      return ProductModel.fromJson(response['data']);
    } catch (e) {
      throw Exception('Failed to load product: $e');
    }
  }

  // Get featured products
  static Future<List<ProductModel>> getFeaturedProducts() async {
    try {
      final response = await ApiService.get('/products/featured');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => ProductModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to load featured products: $e');
    }
  }

  // Get products by category
  static Future<List<ProductModel>> getProductsByCategory(String category) async {
    try {
      final response = await ApiService.get('/products/category/$category');
      final List<dynamic> data = response['data'];
      
      return data.map((json) => ProductModel.fromJson(json)).toList();
    } catch (e) {
      throw Exception('Failed to load products: $e');
    }
  }
}
```

---

## 📅 5. BOOKING SERVICE (API)

File: `lib/services/booking_api_service.dart`

```dart
import 'api_service.dart';

class BookingApiService {
  // Create booking
  static Future<Map<String, dynamic>> createBooking({
    required int barberId,
    required String serviceIds, // comma-separated: "1,2,3"
    required String bookingDate, // "2026-05-26"
    required String bookingTime, // "14:00"
    required double totalPrice,
    required int totalDuration,
    String? paymentMethod,
    String? notes,
  }) async {
    try {
      final response = await ApiService.post('/bookings', {
        'barber_id': barberId,
        'service_ids': serviceIds,
        'booking_date': bookingDate,
        'booking_time': bookingTime,
        'total_price': totalPrice,
        'total_duration': totalDuration,
        'payment_method': paymentMethod ?? 'cash',
        'notes': notes,
      });
      
      return response['data'];
    } catch (e) {
      throw Exception('Failed to create booking: $e');
    }
  }

  // Get user bookings
  static Future<List<Map<String, dynamic>>> getUserBookings() async {
    try {
      final response = await ApiService.get('/bookings');
      final List<dynamic> data = response['data'];
      
      return data.map((e) => e as Map<String, dynamic>).toList();
    } catch (e) {
      throw Exception('Failed to load bookings: $e');
    }
  }

  // Get booking by ID
  static Future<Map<String, dynamic>> getBookingById(int id) async {
    try {
      final response = await ApiService.get('/bookings/$id');
      return response['data'];
    } catch (e) {
      throw Exception('Failed to load booking: $e');
    }
  }

  // Cancel booking
  static Future<void> cancelBooking(int id) async {
    try {
      await ApiService.delete('/bookings/$id');
    } catch (e) {
      throw Exception('Failed to cancel booking: $e');
    }
  }

  // Update booking status
  static Future<Map<String, dynamic>> updateBookingStatus(
    int id,
    String status,
  ) async {
    try {
      final response = await ApiService.put('/bookings/$id', {
        'status': status,
      });
      return response['data'];
    } catch (e) {
      throw Exception('Failed to update booking: $e');
    }
  }
}
```

---

## 🛒 6. ORDER SERVICE (API)

File: `lib/services/order_api_service.dart`

```dart
import 'api_service.dart';

class OrderApiService {
  // Create order
  static Future<Map<String, dynamic>> createOrder({
    required List<Map<String, dynamic>> items, // [{product_id, quantity, price}]
    required double totalAmount,
    required String paymentMethod,
    String? shippingAddress,
    String? notes,
  }) async {
    try {
      final response = await ApiService.post('/orders', {
        'items': items,
        'total_amount': totalAmount,
        'payment_method': paymentMethod,
        'shipping_address': shippingAddress,
        'notes': notes,
      });
      
      return response['data'];
    } catch (e) {
      throw Exception('Failed to create order: $e');
    }
  }

  // Get user orders
  static Future<List<Map<String, dynamic>>> getUserOrders() async {
    try {
      final response = await ApiService.get('/orders');
      final List<dynamic> data = response['data'];
      
      return data.map((e) => e as Map<String, dynamic>).toList();
    } catch (e) {
      throw Exception('Failed to load orders: $e');
    }
  }

  // Get order by ID
  static Future<Map<String, dynamic>> getOrderById(int id) async {
    try {
      final response = await ApiService.get('/orders/$id');
      return response['data'];
    } catch (e) {
      throw Exception('Failed to load order: $e');
    }
  }

  // Update order status
  static Future<Map<String, dynamic>> updateOrderStatus(
    int id,
    String status,
  ) async {
    try {
      final response = await ApiService.put('/orders/$id', {
        'status': status,
      });
      return response['data'];
    } catch (e) {
      throw Exception('Failed to update order: $e');
    }
  }
}
```

---

## 🔄 7. UPDATE MODELS

Tambahkan method `fromJson` ke models:

### BarberModel
```dart
factory BarberModel.fromJson(Map<String, dynamic> json) {
  return BarberModel(
    id: json['id'].toString(),
    name: json['name'] ?? '',
    specialty: json['specialty'] ?? '',
    imageUrl: json['image_url'] ?? '',
    rating: (json['rating'] ?? 0).toDouble(),
    reviewCount: json['review_count'] ?? 0,
    experience: json['experience_years'] ?? 0,
    location: json['location'] ?? '',
    portfolioImages: json['portfolio_images'] != null 
        ? List<String>.from(json['portfolio_images'])
        : [],
    services: json['services'] != null
        ? (json['services'] as List)
            .map((s) => ServiceModel.fromJson(s))
            .toList()
        : [],
  );
}
```

### ServiceModel
```dart
factory ServiceModel.fromJson(Map<String, dynamic> json) {
  return ServiceModel(
    id: json['id'].toString(),
    name: json['name'] ?? '',
    durationMinutes: json['duration_minutes'] ?? 0,
    price: (json['price'] ?? 0).toDouble(),
  );
}
```

### ProductModel
```dart
factory ProductModel.fromJson(Map<String, dynamic> json) {
  return ProductModel(
    id: json['id'].toString(),
    name: json['name'] ?? '',
    category: json['category'] ?? '',
    imageUrl: json['image_url'] ?? '',
    price: (json['price'] ?? 0).toDouble(),
    originalPrice: json['original_price'] != null 
        ? (json['original_price'] as num).toDouble()
        : null,
    rating: (json['rating'] ?? 0).toDouble(),
    isFeatured: json['is_featured'] ?? false,
  );
}
```

---

## 📱 8. UPDATE SCREENS

### HomeScreen - Load Barbers dari API

```dart
class _HomeScreenState extends State<HomeScreen> {
  List<BarberModel> _barbers = [];
  bool _isLoading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadBarbers();
  }

  Future<void> _loadBarbers() async {
    try {
      setState(() {
        _isLoading = true;
        _error = null;
      });

      final barbers = await BarberApiService.getAllBarbers();
      
      setState(() {
        _barbers = barbers;
        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return Scaffold(
        backgroundColor: AppColors.background,
        body: Center(
          child: CircularProgressIndicator(color: AppColors.primary),
        ),
      );
    }

    if (_error != null) {
      return Scaffold(
        backgroundColor: AppColors.background,
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.error_outline, size: 64, color: AppColors.error),
              SizedBox(height: 16),
              Text(
                'Gagal memuat data',
                style: GoogleFonts.poppins(
                  fontSize: 16,
                  fontWeight: FontWeight.w600,
                ),
              ),
              SizedBox(height: 8),
              Text(
                _error!,
                textAlign: TextAlign.center,
                style: GoogleFonts.poppins(
                  fontSize: 12,
                  color: AppColors.textSecondary,
                ),
              ),
              SizedBox(height: 16),
              ElevatedButton(
                onPressed: _loadBarbers,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primary,
                ),
                child: Text('Coba Lagi'),
              ),
            ],
          ),
        ),
      );
    }

    // Gunakan _barbers dari API
    return Scaffold(
      // ... rest of your code
      // Ganti AppData.barbers dengan _barbers
    );
  }
}
```

### ShopScreen - Load Products dari API

```dart
class _ShopScreenState extends State<ShopScreen> {
  List<ProductModel> _products = [];
  bool _isLoading = true;
  String? _error;
  String _selectedCategory = 'All';

  @override
  void initState() {
    super.initState();
    _loadProducts();
  }

  Future<void> _loadProducts() async {
    try {
      setState(() {
        _isLoading = true;
        _error = null;
      });

      List<ProductModel> products;
      if (_selectedCategory == 'All') {
        products = await ProductApiService.getAllProducts();
      } else {
        products = await ProductApiService.getProductsByCategory(_selectedCategory);
      }
      
      setState(() {
        _products = products;
        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _error = e.toString();
        _isLoading = false;
      });
    }
  }

  // ... rest of your code
}
```

### BookingScreen - Submit Booking ke API

```dart
void _confirmBooking() async {
  showDialog(
    context: context,
    barrierDismissible: false,
    builder: (context) => const Center(
      child: CircularProgressIndicator(color: AppColors.primary),
    ),
  );

  try {
    final totalPrice = _selectedServices.fold(0.0, (sum, service) => sum + service.price);
    final totalDuration = _selectedServices.fold(0, (sum, service) => sum + service.durationMinutes);
    final serviceIds = _selectedServices.map((s) => s.id).join(',');

    // Kirim ke API
    await BookingApiService.createBooking(
      barberId: int.parse(_barber.id),
      serviceIds: serviceIds,
      bookingDate: '${_selectedDate.year}-${_selectedDate.month.toString().padLeft(2, '0')}-${_selectedDate.day.toString().padLeft(2, '0')}',
      bookingTime: _selectedTime!,
      totalPrice: totalPrice,
      totalDuration: totalDuration,
      paymentMethod: 'credit_card',
    );

    if (mounted) {
      Navigator.pop(context); // Close loading
      _showSuccessDialog();
    }
  } catch (e) {
    if (mounted) {
      Navigator.pop(context); // Close loading
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('Gagal membuat booking: $e'),
          backgroundColor: AppColors.error,
        ),
      );
    }
  }
}
```

---

## ✅ CHECKLIST INTEGRASI

- [ ] Install package `http` di pubspec.yaml
- [ ] Buat `api_service.dart`
- [ ] Buat `auth_service.dart`
- [ ] Buat `barber_api_service.dart`
- [ ] Buat `product_api_service.dart`
- [ ] Buat `booking_api_service.dart`
- [ ] Buat `order_api_service.dart`
- [ ] Update models dengan `fromJson`
- [ ] Update HomeScreen untuk load dari API
- [ ] Update ShopScreen untuk load dari API
- [ ] Update BookingScreen untuk submit ke API
- [ ] Update CartScreen untuk submit order ke API
- [ ] Test semua fitur end-to-end

---

**Dokumentasi Lengkap**: Lihat `DATABASE_MIGRATION_GUIDE.md`
