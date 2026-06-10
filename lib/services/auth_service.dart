import 'session_manager.dart';

/// AuthService - Wrapper untuk SessionManager
/// Digunakan oleh API services untuk mendapatkan token
class AuthService {
  final SessionManager _sessionManager = SessionManager.instance;

  // Get current authentication token
  Future<String?> getToken() async {
    return _sessionManager.getToken();
  }

  // Get current user ID
  String? getUserId() {
    return _sessionManager.getUserId();
  }

  // Get current user name
  String? getUserName() {
    return _sessionManager.getUserName();
  }

  // Check if user is logged in
  bool isLoggedIn() {
    return _sessionManager.isLoggedIn();
  }
}
