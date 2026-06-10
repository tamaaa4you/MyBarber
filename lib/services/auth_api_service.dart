import 'package:flutter/foundation.dart';
import 'api_service.dart';
import 'session_manager.dart';

class AuthApiService {
  static final SessionManager _sessionManager = SessionManager();

  // Register new user
  static Future<Map<String, dynamic>> register({
    required String name,
    required String email,
    required String phone,
    required String password,
  }) async {
    try {
      debugPrint('📝 Registering user: $email');
      
      final response = await ApiService.post('/auth/register', {
        'name': name,
        'email': email,
        'phone': phone,
        'password': password,
      });
      
      debugPrint('✅ User registered successfully');
      
      return {
        'success': response['success'] ?? true,
        'token': response['token'],
        'user': response['user'],
        'message': response['message'] ?? 'Registration successful',
      };
    } catch (e) {
      debugPrint('❌ Registration failed: $e');
      throw Exception('Registration failed: $e');
    }
  }

  // Login user
  static Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    try {
      debugPrint('🔐 Logging in user: $email');
      
      final response = await ApiService.post('/auth/login', {
        'email': email,
        'password': password,
      });
      
      // Save session
      if (response['token'] != null && response['user'] != null) {
        final user = response['user'];
        await _sessionManager.saveSession(
          token: response['token'],
          userId: user['id'].toString(),
          userName: user['name'] ?? 'User',
          userEmail: user['email'] ?? email,
          userPhone: user['phone'],
        );
        
        // Set token in ApiService
        ApiService.setToken(response['token']);
        
        debugPrint('✅ User logged in successfully');
        _sessionManager.printSessionInfo();
      }
      
      return {
        'success': response['success'] ?? true,
        'token': response['token'],
        'user': response['user'],
        'message': response['message'] ?? 'Login successful',
      };
    } catch (e) {
      debugPrint('❌ Login failed: $e');
      throw Exception('Login failed: $e');
    }
  }

  // Logout user
  static Future<void> logout() async {
    debugPrint('👋 Logging out user: ${_sessionManager.getUserName()}');
    
    // Clear token from ApiService
    ApiService.clearToken();
    
    // Clear session from SessionManager
    await _sessionManager.clearSession();
    
    debugPrint('✅ Logout successful');
  }

  // Check if user is logged in
  static bool isLoggedIn() {
    return _sessionManager.isLoggedIn();
  }

  // Get current token
  static String? getToken() {
    return _sessionManager.getToken();
  }

  // Get current user ID
  static String? getCurrentUserId() {
    return _sessionManager.getUserId();
  }

  // Get current user name
  static String? getCurrentUserName() {
    return _sessionManager.getUserName();
  }

  // Get current user email
  static String? getCurrentUserEmail() {
    return _sessionManager.getUserEmail();
  }

  // Get session manager instance
  static SessionManager getSessionManager() {
    return _sessionManager;
  }

  // Forgot Password - Request reset link
  static Future<Map<String, dynamic>> forgotPassword({
    required String email,
  }) async {
    try {
      debugPrint('🔑 Requesting password reset for: $email');
      
      final response = await ApiService.post('/auth/forgot-password', {
        'email': email,
      });
      
      debugPrint('✅ Password reset request successful');
      
      return {
        'success': response['success'] ?? true,
        'message': response['message'] ?? 'Reset link sent to your email',
        'resetToken': response['resetToken'], // For testing only
        'resetLink': response['resetLink'], // For testing only
      };
    } catch (e) {
      debugPrint('❌ Forgot password failed: $e');
      throw Exception('Failed to send reset link: $e');
    }
  }

  // Reset Password - Update password with token
  static Future<Map<String, dynamic>> resetPassword({
    required String token,
    required String newPassword,
  }) async {
    try {
      debugPrint('🔄 Resetting password with token');
      
      final response = await ApiService.post('/auth/reset-password', {
        'token': token,
        'newPassword': newPassword,
      });
      
      debugPrint('✅ Password reset successful');
      
      return {
        'success': response['success'] ?? true,
        'message': response['message'] ?? 'Password reset successful',
      };
    } catch (e) {
      debugPrint('❌ Reset password failed: $e');
      throw Exception('Failed to reset password: $e');
    }
  }

  // Google Sign-In
  static Future<Map<String, dynamic>> googleSignIn({
    required String email,
    required String name,
    required String googleId,
    String? photoUrl,
    String? idToken,
  }) async {
    try {
      debugPrint('🔐 Google Sign-In for: $email');
      
      final response = await ApiService.post('/auth/google-signin', {
        'email': email,
        'name': name,
        'googleId': googleId,
        'photoUrl': photoUrl,
        'idToken': idToken,
      });
      
      // Save session
      if (response['token'] != null && response['user'] != null) {
        final user = response['user'];
        await _sessionManager.saveSession(
          token: response['token'],
          userId: user['id'].toString(),
          userName: user['name'] ?? name,
          userEmail: user['email'] ?? email,
          userPhone: user['phone'] ?? '',
        );
        
        // Set token in ApiService
        ApiService.setToken(response['token']);
        
        debugPrint('✅ Google Sign-In successful');
        _sessionManager.printSessionInfo();
      }
      
      return {
        'success': response['success'] ?? true,
        'token': response['token'],
        'user': response['user'],
        'message': response['message'] ?? 'Google Sign-In successful',
      };
    } catch (e) {
      debugPrint('❌ Google Sign-In failed: $e');
      throw Exception('Google Sign-In failed: $e');
    }
  }

  // Generate Admin Auto-Login Token
  static Future<Map<String, dynamic>> generateAdminToken() async {
    try {
      debugPrint('🔑 Generating admin auto-login token');
      
      final response = await ApiService.post('/auth/generate-admin-token', {});
      
      debugPrint('✅ Admin token generated: ${response['dashboardUrl']}');
      
      return {
        'success': response['success'] ?? true,
        'dashboardUrl': response['dashboardUrl'],
        'token': response['token'],
        'expiresIn': response['expiresIn'],
        'message': response['message'] ?? 'Auto-login token generated',
      };
    } catch (e) {
      debugPrint('❌ Generate admin token failed: $e');
      throw Exception('Failed to generate admin token: $e');
    }
  }
}
