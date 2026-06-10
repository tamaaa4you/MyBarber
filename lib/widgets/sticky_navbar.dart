import 'package:flutter/material.dart';
import '../main.dart';
import 'common_widgets.dart';

class StickyNavbar extends StatelessWidget {
  final VoidCallback? onSearchTap;
  final bool showSearchButton;

  const StickyNavbar({
    super.key,
    this.onSearchTap,
    this.showSearchButton = true,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      // Fixed height for navbar
      height: 70,
      decoration: BoxDecoration(
        color: AppColors.background, // Solid background
        boxShadow: [
          BoxShadow(
            color: AppColors.shadow,
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: SafeArea(
        bottom: false,
        child: Stack(
          children: [
            // Logo di tengah
            Center(
              child: const MyBarberLogo(fontSize: 18),
            ),
            
            // Search button di kanan
            if (showSearchButton && onSearchTap != null)
              Positioned(
                right: 20,
                top: 0,
                bottom: 0,
                child: Center(
                  child: GestureDetector(
                    onTap: onSearchTap,
                    child: Container(
                      width: 38,
                      height: 38,
                      decoration: BoxDecoration(
                        color: AppColors.cardBackground,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: const Icon(
                        Icons.search,
                        color: AppColors.textPrimary,
                        size: 20,
                      ),
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

// Constant for navbar height (including SafeArea)
const double kStickyNavbarHeight = 70.0;
