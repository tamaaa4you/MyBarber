import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../main.dart';
import '../widgets/common_widgets.dart';
import '../services/auth_api_service.dart';
import '../services/google_signin_service.dart';
import '../services/booking_service.dart';
import '../services/order_service.dart';

// Shared User Data (Simple in-memory storage for demo)
class UserData {
  static String? name;
  static String? email;
  static String? phone;
  static String? password;
  static String? address; // New: User address
  static List<Address> addresses = []; // New: Multiple addresses support
  
  static void saveUser({
    required String name,
    required String email,
    required String phone,
    required String password,
    String? address,
  }) {
    UserData.name = name;
    UserData.email = email;
    UserData.phone = phone;
    UserData.password = password;
    UserData.address = address;
    
    // If address provided, add as default address
    if (address != null && address.isNotEmpty) {
      addresses.clear();
      addresses.add(Address(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        label: 'Alamat Utama',
        fullAddress: address,
        recipientName: name,
        recipientPhone: phone,
        isDefault: true,
      ));
    }
  }
  
  static bool validateLogin(String email, String password) {
    return UserData.email == email && UserData.password == password;
  }
  
  static bool isRegistered() {
    return UserData.email != null && UserData.password != null;
  }
  
  static void addAddress(Address address) {
    // If this is the first address or marked as default, set all others to non-default
    if (addresses.isEmpty || address.isDefault) {
      for (var addr in addresses) {
        addr.isDefault = false;
      }
    }
    addresses.add(address);
  }
  
  static void updateAddress(String id, Address updatedAddress) {
    final index = addresses.indexWhere((addr) => addr.id == id);
    if (index != -1) {
      // If setting as default, unset all others
      if (updatedAddress.isDefault) {
        for (var addr in addresses) {
          addr.isDefault = false;
        }
      }
      addresses[index] = updatedAddress;
    }
  }
  
  static void deleteAddress(String id) {
    addresses.removeWhere((addr) => addr.id == id);
    // If no default address left, set first one as default
    if (addresses.isNotEmpty && !addresses.any((addr) => addr.isDefault)) {
      addresses.first.isDefault = true;
    }
  }
  
  static Address? getDefaultAddress() {
    try {
      return addresses.firstWhere((addr) => addr.isDefault);
    } catch (e) {
      return addresses.isNotEmpty ? addresses.first : null;
    }
  }
}

// Address Model
class Address {
  String id;
  String label; // e.g., "Rumah", "Kantor", "Alamat Utama"
  String fullAddress;
  String recipientName;
  String recipientPhone;
  String? notes; // Optional delivery notes
  bool isDefault;
  
  Address({
    required this.id,
    required this.label,
    required this.fullAddress,
    required this.recipientName,
    required this.recipientPhone,
    this.notes,
    this.isDefault = false,
  });
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;
  bool _rememberMe = false;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  void _login() async {
    if (_formKey.currentState!.validate()) {
      setState(() => _isLoading = true);
      
      try {
        // Call API to login
        final result = await AuthApiService.login(
          email: _emailController.text.trim(),
          password: _passwordController.text,
        );
        
        if (mounted) {
          setState(() => _isLoading = false);
          
          // Check if user is admin
          if (result['user'] != null) {
            final user = result['user'];
            final userRole = user['role'] ?? 'customer';
            
            // Save user data to UserData class
            UserData.saveUser(
              name: user['name'] ?? 'User',
              email: user['email'] ?? _emailController.text.trim(),
              phone: user['phone'] ?? '',
              password: _passwordController.text, // Save for validation
            );
            
            debugPrint('✅ User data saved to UserData: ${user['name']} (Role: $userRole)');
            
            // If admin, redirect to Next.js dashboard with JWT token
            if (userRole == 'admin') {
              debugPrint('🔐 Admin detected - opening dashboard with token...');
              
              // Get JWT token from result
              final jwtToken = result['token'];
              debugPrint('📦 JWT Token: $jwtToken');
              
              // Show info message
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text('Selamat datang Admin! Membuka dashboard...'),
                  backgroundColor: AppColors.success,
                  duration: const Duration(seconds: 2),
                ),
              );
              
              // Open admin dashboard with token in URL
              final Uri dashboardUrl = Uri.parse('http://localhost:3000/auto-login?jwt=$jwtToken');
              
              debugPrint('🔗 Dashboard URL: ${dashboardUrl.toString()}');
              
              try {
                if (await canLaunchUrl(dashboardUrl)) {
                  await launchUrl(
                    dashboardUrl,
                    mode: LaunchMode.externalApplication,
                  );
                  debugPrint('✅ Admin dashboard opened with JWT token');
                  
                  if (mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Dashboard admin telah dibuka. Anda akan login otomatis.'),
                        backgroundColor: AppColors.primary,
                        duration: Duration(seconds: 3),
                      ),
                    );
                  }
                } else {
                  throw Exception('Tidak dapat membuka dashboard admin');
                }
              } catch (e) {
                debugPrint('❌ Error opening dashboard: $e');
                if (mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text('Error: ${e.toString().replaceAll('Exception: ', '')}'),
                      backgroundColor: AppColors.error,
                      duration: const Duration(seconds: 5),
                    ),
                  );
                }
              }
              return; // Exit early for admin users
            }
          }
          
          // For regular customers, continue with normal flow
          // Fetch user-specific data (bookings & orders)
          debugPrint('📡 Fetching user-specific data...');
          final bookingService = Provider.of<BookingService>(context, listen: false);
          final orderService = Provider.of<OrderService>(context, listen: false);
          
          await Future.wait([
            bookingService.fetchBookings(),
            orderService.fetchOrders(),
          ]);
          
          debugPrint('✅ User data fetched successfully');
          
          // Navigate to home
          Navigator.pushReplacementNamed(context, '/home');
          
          // Show success message
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(result['message'] ?? 'Login berhasil!'),
              backgroundColor: AppColors.success,
            ),
          );
        }
      } catch (e) {
        if (mounted) {
          setState(() => _isLoading = false);
          
          String errorMessage = e.toString().replaceAll('Exception: ', '');
          
          // Parse error message for better UX
          if (errorMessage.contains('Validation failed')) {
            errorMessage = 'Format email tidak valid. Pastikan email Anda benar (contoh: user@gmail.com)';
          } else if (errorMessage.contains('Invalid credentials')) {
            errorMessage = 'Email atau password salah. Silakan coba lagi.';
          } else if (errorMessage.contains('Network error')) {
            errorMessage = 'Tidak dapat terhubung ke server. Pastikan backend berjalan di localhost:3001';
          } else if (errorMessage.contains('User not found')) {
            errorMessage = 'Email tidak terdaftar. Silakan daftar terlebih dahulu.';
          }
          
          // Show error message
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(errorMessage),
              backgroundColor: AppColors.error,
              duration: const Duration(seconds: 5),
            ),
          );
        }
      }
    }
  }

  void _socialLogin(String provider) async {
    if (provider == 'Google') {
      setState(() => _isLoading = true);
      
      try {
        // Sign in with Google
        final result = await GoogleSignInService.signInWithGoogle();
        
        if (mounted) {
          setState(() => _isLoading = false);
          
          // Check if user is admin
          if (result['user'] != null) {
            final user = result['user'];
            final userRole = user['role'] ?? 'customer';
            
            // Save user data to UserData class
            UserData.saveUser(
              name: user['name'] ?? 'User',
              email: user['email'] ?? '',
              phone: user['phone'] ?? '',
              password: '', // No password for Google sign-in
            );
            
            debugPrint('✅ Google user data saved: ${user['name']} (Role: $userRole)');
            
            // If admin, redirect to Next.js dashboard
            if (userRole == 'admin') {
              debugPrint('🔐 Admin detected via Google Sign-In - redirecting to dashboard...');
              
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text('Selamat datang Admin! Membuka dashboard...'),
                  backgroundColor: AppColors.success,
                  duration: const Duration(seconds: 2),
                ),
              );
              
              final Uri dashboardUrl = Uri.parse('http://localhost:3000');
              try {
                if (await canLaunchUrl(dashboardUrl)) {
                  await launchUrl(
                    dashboardUrl,
                    mode: LaunchMode.externalApplication,
                  );
                  debugPrint('✅ Admin dashboard opened successfully');
                  
                  if (mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Dashboard admin telah dibuka di browser Anda'),
                        backgroundColor: AppColors.primary,
                        duration: Duration(seconds: 3),
                      ),
                    );
                  }
                } else {
                  throw Exception('Tidak dapat membuka dashboard admin');
                }
              } catch (e) {
                debugPrint('❌ Error opening dashboard: $e');
                if (mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text('Error: Tidak dapat membuka dashboard. Pastikan Next.js berjalan di localhost:3000'),
                      backgroundColor: AppColors.error,
                      duration: const Duration(seconds: 5),
                    ),
                  );
                }
              }
              return; // Exit early for admin users
            }
          }
          
          // For regular customers, continue with normal flow
          // Fetch user-specific data
          debugPrint('📡 Fetching user-specific data...');
          final bookingService = Provider.of<BookingService>(context, listen: false);
          final orderService = Provider.of<OrderService>(context, listen: false);
          
          await Future.wait([
            bookingService.fetchBookings(),
            orderService.fetchOrders(),
          ]);
          
          // Navigate to home
          Navigator.pushReplacementNamed(context, '/home');
          
          // Show success message
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(result['message'] ?? 'Login dengan Google berhasil!'),
              backgroundColor: AppColors.success,
            ),
          );
        }
      } catch (e) {
        if (mounted) {
          setState(() => _isLoading = false);
          
          String errorMessage = e.toString().replaceAll('Exception: ', '');
          
          if (errorMessage.contains('cancelled')) {
            errorMessage = 'Login dengan Google dibatalkan';
          }
          
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(errorMessage),
              backgroundColor: AppColors.error,
              duration: const Duration(seconds: 3),
            ),
          );
        }
      }
    } else {
      // Facebook login not implemented yet
      setState(() => _isLoading = true);
      await Future.delayed(const Duration(seconds: 1));
      if (mounted) {
        setState(() => _isLoading = false);
        
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Login dengan $provider belum tersedia'),
            backgroundColor: AppColors.warning,
          ),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                const SizedBox(height: 60),

                // Logo
                const MyBarberLogo(fontSize: 24),
                const SizedBox(height: 8),
                Text(
                  'PREMIUM GROOMING',
                  style: GoogleFonts.oswald(
                    fontSize: 12,
                    color: AppColors.textHint,
                    letterSpacing: 2,
                    fontWeight: FontWeight.w500,
                  ),
                ),

                const SizedBox(height: 48),

                // Title
                Text(
                  'Welcome Back',
                  style: GoogleFonts.oswald(
                    fontSize: 28,
                    fontWeight: FontWeight.w700,
                    color: AppColors.textPrimary,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Sign in to continue',
                  style: GoogleFonts.poppins(
                    fontSize: 14,
                    color: AppColors.textSecondary,
                  ),
                ),

                const SizedBox(height: 40),

                // Email field
                AppTextField(
                  hint: 'Email Address',
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress,
                  prefixIcon: Icons.email_outlined,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Email tidak boleh kosong';
                    }
                    // Better email validation
                    final emailRegex = RegExp(r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$');
                    if (!emailRegex.hasMatch(value)) {
                      return 'Format email tidak valid (contoh: user@gmail.com)';
                    }
                    return null;
                  },
                ),

                const SizedBox(height: 16),

                // Password field
                AppTextField(
                  hint: 'Password',
                  controller: _passwordController,
                  isPassword: true,
                  prefixIcon: Icons.lock_outline,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Password tidak boleh kosong';
                    }
                    if (value.length < 6) {
                      return 'Password minimal 6 karakter';
                    }
                    return null;
                  },
                ),

                const SizedBox(height: 16),

                // Remember me & Forgot password
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        SizedBox(
                          width: 20,
                          height: 20,
                          child: Checkbox(
                            value: _rememberMe,
                            onChanged: (v) => setState(() => _rememberMe = v ?? false),
                            activeColor: AppColors.primary,
                            checkColor: Colors.white,
                            side: const BorderSide(color: AppColors.textHint),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          'Remember me',
                          style: GoogleFonts.poppins(
                            fontSize: 13,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ],
                    ),
                    GestureDetector(
                      onTap: () => _showForgotPasswordDialog(),
                      child: Text(
                        'Forgot Password?',
                        style: GoogleFonts.poppins(
                          fontSize: 13,
                          color: AppColors.primary, // Coffee brown
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 32),

                // Sign In button
                AppButton(
                  text: 'SIGN IN',
                  onPressed: _login,
                  isLoading: _isLoading,
                ),

                const SizedBox(height: 24),

                // Divider
                Row(
                  children: [
                    Expanded(child: Divider(color: AppColors.divider, thickness: 1)),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      child: Text(
                        'or continue with',
                        style: GoogleFonts.poppins(
                          fontSize: 12,
                          color: AppColors.textHint,
                        ),
                      ),
                    ),
                    Expanded(child: Divider(color: AppColors.divider, thickness: 1)),
                  ],
                ),

                const SizedBox(height: 24),

                // Social login buttons
                Row(
                  children: [
                    Expanded(
                      child: _SocialButton(
                        icon: Icons.g_mobiledata,
                        label: 'Google',
                        onTap: () => _socialLogin('Google'),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: _SocialButton(
                        icon: Icons.facebook,
                        label: 'Facebook',
                        onTap: () => _socialLogin('Facebook'),
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 40),

                // Register link
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      "Don't have an account? ",
                      style: GoogleFonts.poppins(
                        fontSize: 13,
                        color: AppColors.textSecondary,
                      ),
                    ),
                    GestureDetector(
                      onTap: () => Navigator.pushNamed(context, '/register'),
                      child: Text(
                        'Sign Up',
                        style: GoogleFonts.poppins(
                          fontSize: 13,
                          color: AppColors.primary, // Coffee brown
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ],
                ),

                const SizedBox(height: 40),
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _showForgotPasswordDialog() {
    final emailCtrl = TextEditingController();
    final formKey = GlobalKey<FormState>();
    bool isLoading = false;
    
    showDialog(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          backgroundColor: AppColors.cardBackground,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          title: Text(
            'Reset Password',
            style: GoogleFonts.oswald(
              color: AppColors.textPrimary,
              fontWeight: FontWeight.w700,
              fontSize: 20,
            ),
          ),
          content: Form(
            key: formKey,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  'Masukkan email Anda untuk menerima link reset password.',
                  style: GoogleFonts.poppins(color: AppColors.textSecondary, fontSize: 13),
                ),
                const SizedBox(height: 16),
                AppTextField(
                  hint: 'Email Address',
                  controller: emailCtrl,
                  keyboardType: TextInputType.emailAddress,
                  prefixIcon: Icons.email_outlined,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Email tidak boleh kosong';
                    }
                    final emailRegex = RegExp(r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$');
                    if (!emailRegex.hasMatch(value)) {
                      return 'Format email tidak valid';
                    }
                    return null;
                  },
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: isLoading ? null : () => Navigator.pop(context),
              child: Text('Batal', style: GoogleFonts.poppins(color: AppColors.textSecondary)),
            ),
            ElevatedButton(
              onPressed: isLoading ? null : () async {
                if (formKey.currentState!.validate()) {
                  setDialogState(() => isLoading = true);
                  
                  try {
                    final result = await AuthApiService.forgotPassword(
                      email: emailCtrl.text.trim(),
                    );
                    
                    if (mounted) {
                      Navigator.pop(context);
                      
                      // Show success message
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text(result['message'] ?? 'Link reset password telah dikirim'),
                          backgroundColor: AppColors.success,
                          duration: const Duration(seconds: 5),
                        ),
                      );
                      
                      // For testing: show reset token
                      if (result['resetToken'] != null) {
                        debugPrint('🔗 Reset Token: ${result['resetToken']}');
                        debugPrint('🔗 Reset Link: ${result['resetLink']}');
                      }
                    }
                  } catch (e) {
                    setDialogState(() => isLoading = false);
                    
                    if (mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text(e.toString().replaceAll('Exception: ', '')),
                          backgroundColor: AppColors.error,
                        ),
                      );
                    }
                  }
                }
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.primary,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
              ),
              child: isLoading
                  ? const SizedBox(
                      width: 16,
                      height: 16,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                      ),
                    )
                  : Text(
                      'Kirim',
                      style: GoogleFonts.poppins(
                        color: Colors.white,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SocialButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;

  const _SocialButton({required this.icon, required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        height: 50,
        decoration: BoxDecoration(
          color: AppColors.cardBackground,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppColors.divider, width: 1.5),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: AppColors.textPrimary, size: 24),
            const SizedBox(width: 8),
            Text(
              label,
              style: GoogleFonts.poppins(
                fontSize: 14,
                color: AppColors.textPrimary,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
