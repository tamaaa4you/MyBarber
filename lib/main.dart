import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import 'providers/cart_provider.dart';
import 'services/booking_service.dart';
import 'services/order_service.dart';
import 'services/session_manager.dart';
import 'services/api_service.dart';
import 'screens/onboarding_screen.dart';
import 'screens/login_screen.dart'; // UserData is defined here
import 'screens/register_screen.dart';
import 'screens/main_screen.dart';
import 'screens/barber_detail_screen.dart';
import 'screens/shop_screen.dart';
import 'screens/profile_screen.dart';
import 'screens/booking_screen.dart';
import 'screens/booking_history_screen.dart';
import 'screens/order_history_screen.dart';
import 'screens/cart_screen.dart';
import 'screens/reset_password_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize SessionManager
  await SessionManager().init();
  
  // Restore token to ApiService if user is logged in
  final token = SessionManager().getToken();
  if (token != null) {
    ApiService.setToken(token);
    debugPrint('🔄 Token restored from SessionManager');
    
    // Sync UserData with SessionManager for backward compatibility
    UserData.name = SessionManager().getUserName();
    UserData.email = SessionManager().getUserEmail();
    UserData.phone = SessionManager().getUserPhone();
    debugPrint('🔄 UserData synced with SessionManager');
    debugPrint('   Name: ${UserData.name}');
    debugPrint('   Email: ${UserData.email}');
  } else {
    debugPrint('⚠️  No token found in SessionManager');
  }
  
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const MyBarberApp());
}

class MyBarberApp extends StatelessWidget {
  const MyBarberApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (context) => CartProvider()),
        ChangeNotifierProvider(create: (context) => BookingService()),
        ChangeNotifierProvider(create: (context) => OrderService()),
      ],
      child: MaterialApp(
        title: 'MyBarber',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          brightness: Brightness.light,
          scaffoldBackgroundColor: AppColors.background,
          colorScheme: const ColorScheme.light(
            primary: AppColors.primary,
            secondary: AppColors.primary,
            surface: AppColors.cardBackground,
            error: AppColors.error,
          ),
          textTheme: GoogleFonts.poppinsTextTheme(
            ThemeData.light().textTheme,
          ),
          appBarTheme: const AppBarTheme(
            backgroundColor: AppColors.background,
            elevation: 0,
            iconTheme: IconThemeData(color: AppColors.textPrimary),
            titleTextStyle: TextStyle(
              color: AppColors.textPrimary,
              fontSize: 18,
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
        initialRoute: '/onboarding',
        routes: {
          '/onboarding': (context) => const OnboardingScreen(),
          '/login': (context) => const LoginScreen(),
          '/register': (context) => const RegisterScreen(),
          '/home': (context) => const MainScreen(),
          '/barber-detail': (context) => const BarberDetailScreen(),
          '/shop': (context) => const ShopScreen(),
          '/profile': (context) => const ProfileScreen(),
          '/booking': (context) => const BookingScreen(),
          '/booking-history': (context) => const BookingHistoryScreen(),
          '/order-history': (context) => const OrderHistoryScreen(),
          '/cart': (context) => const CartScreen(),
          '/reset-password': (context) => const ResetPasswordScreen(),
        },
      ),
    );
  }
}

class AppColors {
  // Modern Minimalist Barbershop Theme - Warm & Professional
  static const Color background = Color(0xFFFAF7F2);        // Putih tulang (warm white)
  static const Color cardBackground = Color(0xFFFFFFFF);    // Pure white
  static const Color cardBackground2 = Color(0xFFF5F2ED);   // Light beige
  static const Color primary = Color(0xFF6F4E37);           // Coffee brown (warm, professional)
  static const Color primaryDark = Color(0xFF5A3D2B);       // Darker coffee brown
  static const Color accent = Color(0xFFD9C3A5);            // Beige (soft accent)
  static const Color accentLight = Color(0xFFF0E6D8);       // Light beige tint
  static const Color textPrimary = Color(0xFF2B2B2B);       // Abu gelap (dark gray)
  static const Color textSecondary = Color(0xFF6B6B6B);     // Medium gray
  static const Color textHint = Color(0xFF9E9E9E);          // Light gray
  static const Color divider = Color(0xFFE8E0D5);           // Beige divider
  static const Color success = Color(0xFF4CAF50);           // Green
  static const Color error = Color(0xFFE57373);             // Soft red
  static const Color warning = Color(0xFFFFB74D);           // Soft orange
  static const Color inputBackground = Color(0xFFFAF7F2);   // Putih tulang
  static const Color navBackground = Color(0xFFFFFFFF);     // White
  static const Color shadow = Color(0x0A000000);            // Subtle shadow
  static const Color overlay = Color(0xCC2B2B2B);           // Dark overlay
}
