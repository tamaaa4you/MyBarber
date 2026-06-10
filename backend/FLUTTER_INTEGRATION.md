# 📱 Flutter Integration Guide

Panduan lengkap untuk mengintegrasikan Flutter app dengan Backend API.

## 🎯 Overview

Backend API sudah siap, sekarang kita perlu:
1. Membuat HTTP service di Flutter
2. Mengganti data dummy dengan API calls
3. Implement authentication
4. Handle error dan loading states

---

## 📦 Flutter Dependencies

Tambahkan dependencies di `pubspec.yaml`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  http: ^1.1.0              # HTTP client
  shared_preferences: ^2.2.2 # Local storage untuk token
  provider: ^6.1.1           # State management (sudah ada)
```

Install:
```bash
flutter pub get
```

---

## 🔧 Setup API Service

### 1. Create API Config

Buat file `lib/config/api_config.dart`:

```dart
class ApiConfig {
  // Development
  static const String baseUrl = 'http://localhost:3000/api';
  
  // Production (ganti dengan URL server production Anda)
  // static const String baseUrl = 'https://api.mybarber.id/api';
  
  // Endpoints
  static const String auth = '/auth';
  static const String users = '/users';
  static const String barbers = '/barbers';
  static const String services = '/services';
  static const String bookings = '/bookings';
  static const String products = '/products';
  static const String orders = '/orders';
  
  // Timeout
  static const Duration timeout = Duration(seconds: 30);
}
```

### 2. Create Auth Service

Buat file `lib/services/auth_service.dart`:

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../config/api_config.dart';

class AuthService {
  static final AuthService _instance = AuthService._internal();
  factory AuthService() => _instance;
  AuthService._internal();

  String? _token;
  
  String? get token => _token;
  bool get isAuthenticated => _token != null;

  // Initialize - load token from storage
  Future<void> init() async {
    final prefs = await SharedPreferences.getInstance();
    _token = prefs.getString('auth_token');
  }

  // Save token
  Future<void> _saveToken(String token) async {
    _token = token;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('auth_token', token);
  }

  // Clear token
  Future<void> _clearToken() async {
    _token = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('auth_token');
  }

  // Register
  Future<Map<String, dynamic>> register({
    required String name,
    required String email,
    required String phone,
    required String password,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.auth}/register'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'name': name,
          'email': email,
          'phone': phone,
          'password': password,
        }),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        await _saveToken(data['token']);
        return {'success': true, 'user': data['user']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Registration failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }

  // Login
  Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.auth}/login'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'email': email,
          'password': password,
        }),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        await _saveToken(data['token']);
        return {'success': true, 'user': data['user']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Login failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }

  // Logout
  Future<void> logout() async {
    await _clearToken();
  }

  // Get headers with auth token
  Map<String, String> getAuthHeaders() {
    return {
      'Content-Type': 'application/json',
      if (_token != null) 'Authorization': 'Bearer $_token',
    };
  }
}
```

### 3. Create API Service

Buat file `lib/services/api_service.dart`:

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import '../models/barber_model.dart';
import 'auth_service.dart';

class ApiService {
  static final ApiService _instance = ApiService._internal();
  factory ApiService() => _instance;
  ApiService._internal();

  final AuthService _authService = AuthService();

  // Get Barbers
  Future<List<BarberModel>> getBarbers() async {
    try {
      final response = await http.get(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.barbers}'),
        headers: _authService.getAuthHeaders(),
      ).timeout(ApiConfig.timeout);

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final List barbersJson = data['barbers'];
        return barbersJson.map((json) => BarberModel.fromJson(json)).toList();
      } else {
        throw Exception('Failed to load barbers');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // Get Products
  Future<List<ProductModel>> getProducts({String? category}) async {
    try {
      var url = '${ApiConfig.baseUrl}${ApiConfig.products}';
      if (category != null && category != 'All') {
        url += '?category=$category';
      }

      final response = await http.get(
        Uri.parse(url),
        headers: _authService.getAuthHeaders(),
      ).timeout(ApiConfig.timeout);

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final List productsJson = data['products'];
        return productsJson.map((json) => ProductModel.fromJson(json)).toList();
      } else {
        throw Exception('Failed to load products');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // Create Booking
  Future<Map<String, dynamic>> createBooking({
    required String barberId,
    required String serviceId,
    required String bookingDate,
    required String bookingTime,
    required String paymentMethod,
    String? notes,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.bookings}'),
        headers: _authService.getAuthHeaders(),
        body: jsonEncode({
          'barberId': barberId,
          'serviceId': serviceId,
          'bookingDate': bookingDate,
          'bookingTime': bookingTime,
          'paymentMethod': paymentMethod,
          'notes': notes,
        }),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        return {'success': true, 'booking': data['booking']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Booking failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }

  // Get User Bookings
  Future<List<dynamic>> getUserBookings({String? status}) async {
    try {
      var url = '${ApiConfig.baseUrl}${ApiConfig.bookings}';
      if (status != null) {
        url += '?status=$status';
      }

      final response = await http.get(
        Uri.parse(url),
        headers: _authService.getAuthHeaders(),
      ).timeout(ApiConfig.timeout);

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['bookings'];
      } else {
        throw Exception('Failed to load bookings');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // Create Order
  Future<Map<String, dynamic>> createOrder({
    required List<Map<String, dynamic>> items,
    required Map<String, dynamic> shippingAddress,
    required String paymentMethod,
    String? notes,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.orders}'),
        headers: _authService.getAuthHeaders(),
        body: jsonEncode({
          'items': items,
          'shippingAddress': shippingAddress,
          'paymentMethod': paymentMethod,
          'notes': notes,
        }),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        return {'success': true, 'order': data['order']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Order failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }

  // Get User Orders
  Future<List<dynamic>> getUserOrders({String? status}) async {
    try {
      var url = '${ApiConfig.baseUrl}${ApiConfig.orders}';
      if (status != null) {
        url += '?status=$status';
      }

      final response = await http.get(
        Uri.parse(url),
        headers: _authService.getAuthHeaders(),
      ).timeout(ApiConfig.timeout);

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['orders'];
      } else {
        throw Exception('Failed to load orders');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // Cancel Booking
  Future<Map<String, dynamic>> cancelBooking(String bookingId) async {
    try {
      final response = await http.put(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.bookings}/$bookingId/cancel'),
        headers: _authService.getAuthHeaders(),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'message': data['message']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Cancel failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }

  // Rate Booking
  Future<Map<String, dynamic>> rateBooking({
    required String bookingId,
    required int rating,
    String? review,
  }) async {
    try {
      final response = await http.put(
        Uri.parse('${ApiConfig.baseUrl}${ApiConfig.bookings}/$bookingId/rate'),
        headers: _authService.getAuthHeaders(),
        body: jsonEncode({
          'rating': rating,
          'review': review,
        }),
      ).timeout(ApiConfig.timeout);

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        return {'success': true, 'message': data['message']};
      } else {
        return {'success': false, 'error': data['error'] ?? 'Rating failed'};
      }
    } catch (e) {
      return {'success': false, 'error': 'Network error: $e'};
    }
  }
}
```

---

## 🔄 Update Models

Tambahkan `fromJson` dan `toJson` methods di models:

### Update `lib/models/barber_model.dart`:

```dart
class BarberModel {
  final String id;
  final String name;
  // ... fields lainnya

  factory BarberModel.fromJson(Map<String, dynamic> json) {
    return BarberModel(
      id: json['id'],
      name: json['name'],
      specialty: json['specialty'],
      experience: json['experience'],
      rating: (json['rating'] as num).toDouble(),
      imageUrl: json['image_url'] ?? json['imageUrl'],
      services: (json['services'] as List?)
          ?.map((s) => ServiceModel.fromJson(s))
          .toList() ?? [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'specialty': specialty,
      'experience': experience,
      'rating': rating,
      'imageUrl': imageUrl,
    };
  }
}
```

---

## 🎨 Update UI Screens

### Update `lib/screens/home_screen.dart`:

```dart
class _HomeScreenState extends State<HomeScreen> {
  final ApiService _apiService = ApiService();
  List<BarberModel> _barbers = [];
  List<ProductModel> _products = [];
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData() async {
    setState(() => _isLoading = true);
    
    try {
      final barbers = await _apiService.getBarbers();
      final products = await _apiService.getProducts();
      
      setState(() {
        _barbers = barbers;
        _products = products;
        _isLoading = false;
      });
    } catch (e) {
      setState(() => _isLoading = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error: $e')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Center(
        child: CircularProgressIndicator(color: AppColors.primary),
      );
    }

    // ... rest of UI
  }
}
```

---

## 🔐 Add Login Screen

Buat file `lib/screens/login_screen.dart`:

```dart
import 'package:flutter/material.dart';
import '../services/auth_service.dart';
import '../main.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final AuthService _authService = AuthService();
  bool _isLoading = false;

  Future<void> _login() async {
    setState(() => _isLoading = true);

    final result = await _authService.login(
      email: _emailController.text,
      password: _passwordController.text,
    );

    setState(() => _isLoading = false);

    if (result['success']) {
      Navigator.pushReplacementNamed(context, '/home');
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(result['error'])),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    // ... UI implementation
  }
}
```

---

## ✅ Integration Checklist

- [ ] Install dependencies (`http`, `shared_preferences`)
- [ ] Create API config
- [ ] Create AuthService
- [ ] Create ApiService
- [ ] Update models dengan fromJson/toJson
- [ ] Update screens untuk load data dari API
- [ ] Add login/register screens
- [ ] Handle loading states
- [ ] Handle error states
- [ ] Test all API endpoints
- [ ] Add token refresh logic
- [ ] Add offline mode (optional)

---

## 🧪 Testing

### 1. Test Backend Running

```bash
curl http://localhost:3000/health
```

### 2. Test dari Flutter

```dart
// Di initState atau button press
ApiService().getBarbers().then((barbers) {
  print('Loaded ${barbers.length} barbers');
}).catchError((error) {
  print('Error: $error');
});
```

---

## 📝 Notes

- **CORS**: Backend sudah dikonfigurasi untuk accept requests dari Flutter
- **Android Emulator**: Gunakan `http://10.0.2.2:3000` instead of `localhost:3000`
- **iOS Simulator**: Gunakan `http://localhost:3000`
- **Real Device**: Gunakan IP address komputer (misal `http://192.168.1.100:3000`)

---

**Integration Complete! 🎉**

Flutter app sekarang terhubung dengan backend API.
