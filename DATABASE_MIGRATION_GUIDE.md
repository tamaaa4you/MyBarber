# 📚 Panduan Migrasi Database MyBarber

## 🎯 OVERVIEW

Aplikasi MyBarber saat ini menggunakan **data statis** (hardcoded di `lib/models/barber_model.dart`). Panduan ini akan membantu kamu migrasi ke **database yang sebenarnya** menggunakan backend yang sudah dibuat.

---

## 🗂️ PILIHAN DATABASE

Kamu punya 2 pilihan database:

### 1. **PostgreSQL** (Recommended)
- ✅ Lebih powerful untuk aplikasi production
- ✅ Support JSON, full-text search
- ✅ Gratis untuk hosting (Supabase, Railway, Render)

### 2. **MySQL**
- ✅ Lebih familiar untuk banyak developer
- ✅ Banyak hosting support
- ✅ Dokumentasi lengkap

**Rekomendasi**: Gunakan **PostgreSQL** untuk production.

---

## 📋 LANGKAH-LANGKAH MIGRASI

### STEP 1: Setup Database Lokal

#### Opsi A: PostgreSQL (Recommended)

**1. Install PostgreSQL**
- Download dari: https://www.postgresql.org/download/windows/
- Install dengan default settings
- Password: buat password untuk user `postgres`

**2. Buat Database**
```bash
# Buka Command Prompt atau PowerShell
psql -U postgres

# Di dalam psql:
CREATE DATABASE mybarber_db;
\q
```

**3. Import Schema**
```bash
cd d:\Flutter\backend
psql -U postgres -d mybarber_db -f database/schema.sql
```

**4. Import Data Awal (Seed)**
```bash
psql -U postgres -d mybarber_db -f database/seed.sql
```

#### Opsi B: MySQL

**1. Install MySQL**
- Download XAMPP: https://www.apachefriends.org/
- Install dan jalankan MySQL dari XAMPP Control Panel

**2. Buat Database**
```bash
# Buka MySQL dari XAMPP atau Command Prompt
mysql -u root

# Di dalam mysql:
CREATE DATABASE mybarber_db;
exit;
```

**3. Import Schema**
```bash
cd d:\Flutter\backend
mysql -u root mybarber_db < database/schema-mysql.sql
```

**4. Import Data Awal (Seed)**
```bash
mysql -u root mybarber_db < database/seed-mysql.sql
```

---

### STEP 2: Setup Backend Server

**1. Install Dependencies**
```bash
cd d:\Flutter\backend
npm install
```

**2. Setup Environment Variables**

Buat file `.env` di folder `backend/`:

**Untuk PostgreSQL:**
```env
# Server Configuration
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Database Configuration (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mybarber_db
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_DIALECT=postgres

# JWT Configuration
JWT_SECRET=mybarber_secret_key_change_in_production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=*

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**Untuk MySQL:**
```env
# Server Configuration
NODE_ENV=development
PORT=3000
API_VERSION=v1

# Database Configuration (MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mybarber_db
DB_USER=root
DB_PASSWORD=
DB_DIALECT=mysql

# JWT Configuration
JWT_SECRET=mybarber_secret_key_change_in_production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=*

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**3. Jalankan Backend Server**
```bash
npm start
```

Jika berhasil, kamu akan lihat:
```
🚀 Server running on port 3000
✅ Database connected successfully
📡 API available at http://localhost:3000/api/v1
```

**4. Test API**
Buka browser dan akses:
```
http://localhost:3000/api/v1/health
```

Harusnya muncul:
```json
{
  "status": "success",
  "message": "MyBarber API is running",
  "timestamp": "2026-05-25T..."
}
```

---

### STEP 3: Integrasi Flutter dengan Backend

**1. Install HTTP Package**

Edit `pubspec.yaml`:
```yaml
dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.1.0
  provider: ^6.1.1
  http: ^1.2.0  # Tambahkan ini
```

Jalankan:
```bash
flutter pub get
```

**2. Buat API Service**

Buat file `lib/services/api_service.dart`:
```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  // Ganti dengan IP komputer kamu jika test di device fisik
  static const String baseUrl = 'http://localhost:3000/api/v1';
  
  // Untuk test di Android Emulator gunakan:
  // static const String baseUrl = 'http://10.0.2.2:3000/api/v1';
  
  // Untuk test di device fisik, gunakan IP komputer:
  // static const String baseUrl = 'http://192.168.1.100:3000/api/v1';
  
  static String? _token;

  // Set token setelah login
  static void setToken(String token) {
    _token = token;
  }

  // Get headers
  static Map<String, String> _getHeaders() {
    final headers = {
      'Content-Type': 'application/json',
    };
    if (_token != null) {
      headers['Authorization'] = 'Bearer $_token';
    }
    return headers;
  }

  // GET request
  static Future<dynamic> get(String endpoint) async {
    try {
      final response = await http.get(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      );
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // POST request
  static Future<dynamic> post(String endpoint, Map<String, dynamic> data) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      );
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // PUT request
  static Future<dynamic> put(String endpoint, Map<String, dynamic> data) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      );
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // DELETE request
  static Future<dynamic> delete(String endpoint) async {
    try {
      final response = await http.delete(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      );
      return _handleResponse(response);
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  // Handle response
  static dynamic _handleResponse(http.Response response) {
    final data = jsonDecode(response.body);
    
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return data;
    } else {
      throw Exception(data['message'] ?? 'Request failed');
    }
  }
}
```

**3. Buat Barber API Service**

Buat file `lib/services/barber_api_service.dart`:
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
}
```

**4. Update BarberModel untuk Support JSON**

Edit `lib/models/barber_model.dart`, tambahkan method `fromJson`:
```dart
class BarberModel {
  final String id;
  final String name;
  final String specialty;
  final String imageUrl;
  final double rating;
  final int reviewCount;
  final int experience;
  final String location;
  final List<String> portfolioImages;
  final List<ServiceModel> services;

  const BarberModel({
    required this.id,
    required this.name,
    required this.specialty,
    required this.imageUrl,
    required this.rating,
    required this.reviewCount,
    required this.experience,
    required this.location,
    required this.portfolioImages,
    required this.services,
  });

  // Tambahkan method ini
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
}

class ServiceModel {
  final String id;
  final String name;
  final int durationMinutes;
  final double price;

  const ServiceModel({
    required this.id,
    required this.name,
    required this.durationMinutes,
    required this.price,
  });

  // Tambahkan method ini
  factory ServiceModel.fromJson(Map<String, dynamic> json) {
    return ServiceModel(
      id: json['id'].toString(),
      name: json['name'] ?? '',
      durationMinutes: json['duration_minutes'] ?? 0,
      price: (json['price'] ?? 0).toDouble(),
    );
  }
}
```

**5. Update HomeScreen untuk Load Data dari API**

Edit `lib/screens/home_screen.dart`:
```dart
import '../services/barber_api_service.dart';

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
        body: Center(
          child: CircularProgressIndicator(color: AppColors.primary),
        ),
      );
    }

    if (_error != null) {
      return Scaffold(
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.error_outline, size: 64, color: AppColors.error),
              SizedBox(height: 16),
              Text('Error: $_error'),
              SizedBox(height: 16),
              ElevatedButton(
                onPressed: _loadBarbers,
                child: Text('Retry'),
              ),
            ],
          ),
        ),
      );
    }

    // Gunakan _barbers dari API, bukan AppData.barbers
    return Scaffold(
      // ... rest of your code
    );
  }
}
```

---

### STEP 4: Test Koneksi

**1. Pastikan Backend Running**
```bash
cd d:\Flutter\backend
npm start
```

**2. Test di Browser**
```
http://localhost:3000/api/v1/barbers
```

Harusnya muncul data barbers dalam format JSON.

**3. Run Flutter App**
```bash
flutter run
```

**4. Troubleshooting**

**Jika error "Connection refused":**
- Pastikan backend server running
- Cek firewall Windows tidak block port 3000
- Untuk Android Emulator, gunakan `http://10.0.2.2:3000`
- Untuk device fisik, gunakan IP komputer (cek dengan `ipconfig`)

**Jika error "Failed to load barbers":**
- Cek console backend untuk error
- Pastikan database sudah di-seed dengan data
- Test API dengan Postman atau browser

---

## 🔄 MIGRASI DATA LENGKAP

### 1. Barbers & Services ✅
- Sudah ada di `database/seed.sql`
- Otomatis ter-load saat import seed

### 2. Products
- Sudah ada di `database/seed.sql`
- Update `ShopScreen` untuk load dari API

### 3. Bookings
- Simpan ke database saat user booking
- Update `BookingService` untuk call API

### 4. Orders
- Simpan ke database saat user checkout
- Update `OrderService` untuk call API

---

## 📱 UNTUK PRODUCTION

### 1. Deploy Database
**Pilihan Hosting Gratis:**
- **Supabase** (PostgreSQL): https://supabase.com
- **Railway** (PostgreSQL/MySQL): https://railway.app
- **PlanetScale** (MySQL): https://planetscale.com
- **ElephantSQL** (PostgreSQL): https://www.elephantsql.com

### 2. Deploy Backend
**Pilihan Hosting Gratis:**
- **Railway**: https://railway.app
- **Render**: https://render.com
- **Fly.io**: https://fly.io
- **Heroku**: https://heroku.com (limited free tier)

### 3. Update Flutter App
Ganti `baseUrl` di `api_service.dart`:
```dart
static const String baseUrl = 'https://your-backend-url.com/api/v1';
```

---

## 📊 STRUKTUR DATABASE

### Tables:
1. **users** - Data user (customer)
2. **barbers** - Data barber
3. **services** - Layanan yang ditawarkan
4. **products** - Produk yang dijual
5. **bookings** - Booking appointment
6. **orders** - Order produk
7. **order_items** - Detail item dalam order

### Relationships:
- Barber → Services (One to Many)
- User → Bookings (One to Many)
- User → Orders (One to Many)
- Order → Order Items (One to Many)

---

## 🎯 CHECKLIST MIGRASI

- [ ] Install database (PostgreSQL/MySQL)
- [ ] Import schema (`schema.sql`)
- [ ] Import seed data (`seed.sql`)
- [ ] Setup `.env` file
- [ ] Install backend dependencies (`npm install`)
- [ ] Run backend server (`npm start`)
- [ ] Test API di browser
- [ ] Install `http` package di Flutter
- [ ] Buat `api_service.dart`
- [ ] Update models dengan `fromJson`
- [ ] Update screens untuk load dari API
- [ ] Test di emulator/device
- [ ] Deploy ke production (optional)

---

## 💡 TIPS

1. **Development**: Gunakan database lokal dulu
2. **Testing**: Test API dengan Postman sebelum integrasi Flutter
3. **Error Handling**: Selalu handle error dengan try-catch
4. **Loading State**: Tampilkan loading indicator saat fetch data
5. **Caching**: Simpan data di local storage untuk offline mode (optional)

---

## 📞 BANTUAN

Jika ada error atau pertanyaan:
1. Cek console backend untuk error log
2. Cek Flutter debug console
3. Test API endpoint dengan Postman
4. Pastikan database connection string benar

---

**Dibuat**: 25 Mei 2026  
**Status**: Ready to Use  
**Difficulty**: Medium  
**Estimated Time**: 2-3 jam
