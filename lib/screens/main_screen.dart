import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../main.dart';
import '../widgets/bottom_cart_bar.dart';
import '../services/auth_api_service.dart';
import '../services/booking_service.dart';
import '../services/order_service.dart';
import 'home_screen.dart';
import 'shop_screen.dart';
import 'profile_screen.dart';

class MainScreen extends StatefulWidget {
  const MainScreen({super.key});

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _currentIndex = 0;

  // Using IndexedStack to preserve state when switching tabs
  final List<Widget> _screens = const [
    HomeScreen(),
    ShopScreen(),
    ProfileScreen(),
  ];

  @override
  void initState() {
    super.initState();
    
    // ✅ FIX: Fetch user data when app starts if user is already logged in
    // This ensures history is loaded even after app restart
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _fetchUserDataIfLoggedIn();
    });
  }

  Future<void> _fetchUserDataIfLoggedIn() async {
    if (AuthApiService.isLoggedIn()) {
      debugPrint('🔄 User is logged in, fetching user data...');
      
      final bookingService = Provider.of<BookingService>(context, listen: false);
      final orderService = Provider.of<OrderService>(context, listen: false);
      
      try {
        await Future.wait([
          bookingService.fetchBookings(),
          orderService.fetchOrders(),
        ]);
        
        debugPrint('✅ User data loaded successfully on app start');
      } catch (e) {
        debugPrint('❌ Error loading user data: $e');
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: _screens,
      ),
      bottomNavigationBar: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const BottomCartBar(), // Cart bar di atas navbar
          Container(
            decoration: BoxDecoration(
              color: AppColors.navBackground,
              border: Border(
                top: BorderSide(color: AppColors.divider, width: 0.5),
              ),
            ),
            child: BottomNavigationBar(
              currentIndex: _currentIndex,
              onTap: (index) {
                // Hide any active SnackBar when changing tabs
                ScaffoldMessenger.of(context).hideCurrentSnackBar();
                setState(() => _currentIndex = index);
              },
              backgroundColor: AppColors.navBackground,
              selectedItemColor: AppColors.primary,
              unselectedItemColor: AppColors.textHint,
              type: BottomNavigationBarType.fixed,
              elevation: 0,
              selectedLabelStyle: GoogleFonts.poppins(
                fontSize: 10,
                fontWeight: FontWeight.w500,
              ),
              unselectedLabelStyle: GoogleFonts.poppins(fontSize: 10),
              items: const [
                BottomNavigationBarItem(
                  icon: Icon(Icons.home_outlined),
                  activeIcon: Icon(Icons.home),
                  label: 'Home',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.shopping_bag_outlined),
                  activeIcon: Icon(Icons.shopping_bag),
                  label: 'Shop',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.person_outline),
                  activeIcon: Icon(Icons.person),
                  label: 'Profile',
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
