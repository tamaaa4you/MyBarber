import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter/foundation.dart';

class ApiService {
  // IMPORTANT: Change based on your environment
  // For Flutter Web: use localhost:3001
  // For Android Emulator: use 10.0.2.2:3001
  // For iOS Simulator: use localhost:3001
  // For Physical Device: use your computer's IP (e.g., 192.168.1.100:3001)
  static const String baseUrl = kIsWeb 
      ? 'http://localhost:3001/api'
      : 'http://10.0.2.2:3001/api';
  
  static String? _token;

  static void setToken(String token) {
    _token = token;
    debugPrint('🔑 Token saved: ${token.substring(0, 20)}...');
  }

  static void clearToken() {
    _token = null;
    debugPrint('🔑 Token cleared');
  }

  static String? getToken() {
    return _token;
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
      debugPrint('📡 GET Request: $baseUrl$endpoint');
      
      final response = await http.get(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      ).timeout(const Duration(seconds: 30));
      
      debugPrint('📡 Response Status: ${response.statusCode}');
      debugPrint('📡 Response Body: ${response.body}');
      
      return _handleResponse(response);
    } catch (e) {
      debugPrint('❌ GET Error: $e');
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> post(String endpoint, Map<String, dynamic> data) async {
    try {
      debugPrint('📡 POST Request: $baseUrl$endpoint');
      debugPrint('📡 Request Body: ${jsonEncode(data)}');
      
      final response = await http.post(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      ).timeout(const Duration(seconds: 30));
      
      debugPrint('📡 Response Status: ${response.statusCode}');
      debugPrint('📡 Response Body: ${response.body}');
      
      return _handleResponse(response);
    } catch (e) {
      debugPrint('❌ POST Error: $e');
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> put(String endpoint, Map<String, dynamic> data) async {
    try {
      debugPrint('📡 PUT Request: $baseUrl$endpoint');
      debugPrint('📡 Request Body: ${jsonEncode(data)}');
      
      final response = await http.put(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
        body: jsonEncode(data),
      ).timeout(const Duration(seconds: 30));
      
      debugPrint('📡 Response Status: ${response.statusCode}');
      debugPrint('📡 Response Body: ${response.body}');
      
      return _handleResponse(response);
    } catch (e) {
      debugPrint('❌ PUT Error: $e');
      throw Exception('Network error: $e');
    }
  }

  static Future<dynamic> delete(String endpoint) async {
    try {
      debugPrint('📡 DELETE Request: $baseUrl$endpoint');
      
      final response = await http.delete(
        Uri.parse('$baseUrl$endpoint'),
        headers: _getHeaders(),
      ).timeout(const Duration(seconds: 30));
      
      debugPrint('📡 Response Status: ${response.statusCode}');
      debugPrint('📡 Response Body: ${response.body}');
      
      return _handleResponse(response);
    } catch (e) {
      debugPrint('❌ DELETE Error: $e');
      throw Exception('Network error: $e');
    }
  }

  static dynamic _handleResponse(http.Response response) {
    try {
      final data = jsonDecode(response.body);
      
      if (response.statusCode >= 200 && response.statusCode < 300) {
        debugPrint('✅ Request successful');
        return data;
      } else {
        debugPrint('❌ Request failed: ${data['error'] ?? data['message']}');
        throw Exception(data['error'] ?? data['message'] ?? 'Request failed with status ${response.statusCode}');
      }
    } catch (e) {
      if (e is Exception) rethrow;
      debugPrint('❌ Response parsing error: $e');
      throw Exception('Failed to parse response: $e');
    }
  }
}
