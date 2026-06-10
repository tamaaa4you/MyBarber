import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// SessionManager - Mengelola session user dengan SharedPreferences
/// Menyimpan: token, userId, userName, userEmail
class SessionManager {
  static final SessionManager _instance = SessionManager._internal();
  factory SessionManager() => _instance;
  SessionManager._internal();

  SharedPreferences? _prefs;

  // Keys
  static const String _keyToken = 'auth_token';
  static const String _keyUserId = 'user_id';
  static const String _keyUserName = 'user_name';
  static const String _keyUserEmail = 'user_email';
  static const String _keyUserPhone = 'user_phone';
  static const String _keyIsLoggedIn = 'is_logged_in';

  // Initialize SharedPreferences
  Future<void> init() async {
    _prefs = await SharedPreferences.getInstance();
    debugPrint('📦 SessionManager initialized');
  }

  // Save session after login
  Future<void> saveSession({
    required String token,
    required String userId,
    required String userName,
    required String userEmail,
    String? userPhone,
  }) async {
    await _ensureInitialized();
    
    await _prefs!.setString(_keyToken, token);
    await _prefs!.setString(_keyUserId, userId);
    await _prefs!.setString(_keyUserName, userName);
    await _prefs!.setString(_keyUserEmail, userEmail);
    if (userPhone != null) {
      await _prefs!.setString(_keyUserPhone, userPhone);
    }
    await _prefs!.setBool(_keyIsLoggedIn, true);
    
    debugPrint('✅ Session saved for user: $userName (ID: $userId)');
  }

  // Get token
  String? getToken() {
    return _prefs?.getString(_keyToken);
  }

  // Get user ID
  String? getUserId() {
    return _prefs?.getString(_keyUserId);
  }

  // Get user name
  String? getUserName() {
    return _prefs?.getString(_keyUserName);
  }

  // Get user email
  String? getUserEmail() {
    return _prefs?.getString(_keyUserEmail);
  }

  // Get user phone
  String? getUserPhone() {
    return _prefs?.getString(_keyUserPhone);
  }

  // Check if logged in
  bool isLoggedIn() {
    return _prefs?.getBool(_keyIsLoggedIn) ?? false;
  }

  // Clear session (logout)
  Future<void> clearSession() async {
    await _ensureInitialized();
    
    final userName = getUserName();
    
    await _prefs!.remove(_keyToken);
    await _prefs!.remove(_keyUserId);
    await _prefs!.remove(_keyUserName);
    await _prefs!.remove(_keyUserEmail);
    await _prefs!.remove(_keyUserPhone);
    await _prefs!.setBool(_keyIsLoggedIn, false);
    
    debugPrint('🗑️ Session cleared for user: $userName');
  }

  // Clear all data (complete reset)
  Future<void> clearAll() async {
    await _ensureInitialized();
    await _prefs!.clear();
    debugPrint('🗑️ All SharedPreferences cleared');
  }

  // Ensure SharedPreferences is initialized
  Future<void> _ensureInitialized() async {
    if (_prefs == null) {
      await init();
    }
  }

  // Get all session data
  Map<String, String?> getSessionData() {
    return {
      'token': getToken(),
      'userId': getUserId(),
      'userName': getUserName(),
      'userEmail': getUserEmail(),
      'userPhone': getUserPhone(),
      'isLoggedIn': isLoggedIn().toString(),
    };
  }

  // Print session info (for debugging)
  void printSessionInfo() {
    debugPrint('📊 Session Info:');
    debugPrint('   Token: ${getToken()?.substring(0, 20)}...');
    debugPrint('   User ID: ${getUserId()}');
    debugPrint('   User Name: ${getUserName()}');
    debugPrint('   User Email: ${getUserEmail()}');
    debugPrint('   Is Logged In: ${isLoggedIn()}');
  }
}
