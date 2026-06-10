class ApiConfig {
  // Backend API Base URL
  static const String baseUrl = 'http://localhost:3001/api';
  
  // For Android Emulator, use: 'http://10.0.2.2:3001/api'
  // For iOS Simulator, use: 'http://localhost:3001/api'
  // For Physical Device, use your computer's IP: 'http://192.168.x.x:3001/api'
  
  // Timeout durations
  static const Duration connectionTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
}
