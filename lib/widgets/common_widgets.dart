import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../main.dart';

class AppButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;
  final bool isOutlined;
  final bool isLoading;
  final double? width;
  final double height;
  final Color? color;

  const AppButton({
    super.key,
    required this.text,
    required this.onPressed,
    this.isOutlined = false,
    this.isLoading = false,
    this.width,
    this.height = 52,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: width ?? double.infinity,
      height: height,
      child: isOutlined
          ? OutlinedButton(
              onPressed: isLoading ? null : onPressed,
              style: OutlinedButton.styleFrom(
                side: BorderSide(color: color ?? AppColors.primary, width: 1.5),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
                foregroundColor: color ?? AppColors.primary,
              ),
              child: _buildChild(),
            )
          : ElevatedButton(
              onPressed: isLoading ? null : onPressed,
              style: ElevatedButton.styleFrom(
                backgroundColor: color ?? AppColors.primary,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
                elevation: 0,
                shadowColor: AppColors.shadow,
              ),
              child: _buildChild(),
            ),
    );
  }

  Widget _buildChild() {
    if (isLoading) {
      return const SizedBox(
        width: 20,
        height: 20,
        child: CircularProgressIndicator(
          strokeWidth: 2,
          color: Colors.white,
        ),
      );
    }
    return Text(
      text,
      style: GoogleFonts.poppins(
        fontSize: 15,
        fontWeight: FontWeight.w600,
        color: isOutlined ? (color ?? AppColors.primary) : Colors.white,
      ),
    );
  }
}

class AppTextField extends StatefulWidget {
  final String hint;
  final String? label;
  final bool isPassword;
  final TextEditingController? controller;
  final TextInputType keyboardType;
  final String? Function(String?)? validator;
  final IconData? prefixIcon;
  final int maxLines; // New: Support for multiline

  const AppTextField({
    super.key,
    required this.hint,
    this.label,
    this.isPassword = false,
    this.controller,
    this.keyboardType = TextInputType.text,
    this.validator,
    this.prefixIcon,
    this.maxLines = 1, // Default single line
  });

  @override
  State<AppTextField> createState() => _AppTextFieldState();
}

class _AppTextFieldState extends State<AppTextField> {
  bool _obscure = true;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (widget.label != null) ...[
          Text(
            widget.label!,
            style: GoogleFonts.poppins(
              fontSize: 13,
              color: AppColors.textSecondary,
              fontWeight: FontWeight.w500,
            ),
          ),
          const SizedBox(height: 8),
        ],
        TextFormField(
          controller: widget.controller,
          obscureText: widget.isPassword && _obscure,
          keyboardType: widget.keyboardType,
          validator: widget.validator,
          maxLines: widget.isPassword ? 1 : widget.maxLines, // Password always single line
          style: GoogleFonts.poppins(
            color: AppColors.textPrimary,
            fontSize: 14,
          ),
          decoration: InputDecoration(
            hintText: widget.hint,
            hintStyle: GoogleFonts.poppins(
              color: AppColors.textHint,
              fontSize: 14,
            ),
            filled: true,
            fillColor: AppColors.inputBackground,
            prefixIcon: widget.prefixIcon != null
                ? Icon(widget.prefixIcon, color: AppColors.textHint, size: 20)
                : null,
            suffixIcon: widget.isPassword
                ? IconButton(
                    icon: Icon(
                      _obscure ? Icons.visibility_off_outlined : Icons.visibility_outlined,
                      color: AppColors.textHint,
                      size: 20,
                    ),
                    onPressed: () => setState(() => _obscure = !_obscure),
                  )
                : null,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: AppColors.divider),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: AppColors.divider),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: AppColors.primary, width: 1.5),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: AppColors.error),
            ),
            contentPadding: EdgeInsets.symmetric(
              horizontal: 16,
              vertical: widget.maxLines > 1 ? 14 : 14,
            ),
          ),
        ),
      ],
    );
  }
}

class SectionHeader extends StatelessWidget {
  final String title;
  final String? actionText;
  final VoidCallback? onAction;

  const SectionHeader({
    super.key,
    required this.title,
    this.actionText,
    this.onAction,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          title,
          style: GoogleFonts.poppins(
            fontSize: 16,
            fontWeight: FontWeight.w600,
            color: AppColors.textPrimary,
          ),
        ),
        if (actionText != null)
          GestureDetector(
            onTap: onAction,
            child: Text(
              actionText!,
              style: GoogleFonts.poppins(
                fontSize: 12,
                color: AppColors.primary,
                fontWeight: FontWeight.w500,
              ),
            ),
          ),
      ],
    );
  }
}

class RatingStars extends StatelessWidget {
  final double rating;
  final double size;

  const RatingStars({super.key, required this.rating, this.size = 14});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(Icons.star, color: AppColors.primary, size: size),
        const SizedBox(width: 3),
        Text(
          rating.toString(),
          style: GoogleFonts.poppins(
            fontSize: size - 2,
            color: AppColors.primary,
            fontWeight: FontWeight.w600,
          ),
        ),
      ],
    );
  }
}

class AppBarWidget extends StatelessWidget implements PreferredSizeWidget {
  final String title;
  final bool showBack;
  final List<Widget>? actions;
  final Widget? leading;

  const AppBarWidget({
    super.key,
    required this.title,
    this.showBack = true,
    this.actions,
    this.leading,
  });

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: AppColors.background,
      elevation: 0,
      leading: showBack
          ? IconButton(
              icon: const Icon(Icons.arrow_back_ios, size: 20),
              onPressed: () => Navigator.pop(context),
            )
          : leading,
      title: Text(
        title,
        style: GoogleFonts.poppins(
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: AppColors.textPrimary,
        ),
      ),
      centerTitle: true,
      actions: actions,
    );
  }

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);
}

class MyBarberLogo extends StatelessWidget {
  final double fontSize;
  final bool showTagline;
  final Color? color; // Color for text
  final Color? iconColor; // Color filter for logo image
  
  const MyBarberLogo({
    super.key, 
    this.fontSize = 20, 
    this.showTagline = false,
    this.color,
    this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    final textColor = color ?? AppColors.textPrimary;
    final logoColor = iconColor ?? color ?? AppColors.textPrimary;
    
    return Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        // Original Logo Image Asset (BIGGER SIZE)
        ColorFiltered(
          colorFilter: ColorFilter.mode(
            logoColor,
            BlendMode.srcIn,
          ),
          child: Image.asset(
            'assets/images/logo.png',
            height: fontSize * 3.5,  // Increased from 2.8 to 3.5
            width: fontSize * 5.2,   // Increased from 4.2 to 5.2
            fit: BoxFit.contain,
            errorBuilder: (context, error, stackTrace) {
              // Fallback to custom painted logo if image not found
              return CustomPaint(
                size: Size(fontSize * 5.2, fontSize * 3.5),
                painter: _MyBarberLogoPainter(color: logoColor),
              );
            },
          ),
        ),
        SizedBox(width: fontSize * 0.15), // Very small gap (closer)
        // "MYBARBER" text (BIGGER)
        Text(
          'MYBARBER',
          style: GoogleFonts.oswald(
            fontSize: fontSize * 1.3,  // Increased from 1.1 to 1.3
            fontWeight: FontWeight.w800,
            color: textColor,
            letterSpacing: 2,
          ),
        ),
      ],
    );
  }
}

// Custom Painter for MyBarber Logo (M with Scissors on sides)
class _MyBarberLogoPainter extends CustomPainter {
  final Color color;

  _MyBarberLogoPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final strokePaint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = size.width * 0.015
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    // Draw letter "M" with sharp edges at top
    final mPath = Path();
    final mWidth = size.width * 0.7;
    final mHeight = size.height * 0.85;
    final strokeWidth = size.width * 0.12;
    final startX = (size.width - mWidth) / 2;
    final startY = size.height * 0.1;

    // Left vertical stroke of M
    mPath.moveTo(startX, startY);
    mPath.lineTo(startX, startY + mHeight);
    mPath.lineTo(startX + strokeWidth, startY + mHeight);
    mPath.lineTo(startX + strokeWidth, startY + strokeWidth * 0.3);
    mPath.close();

    // Left sharp edge at top
    final leftEdgePath = Path();
    leftEdgePath.moveTo(startX, startY);
    leftEdgePath.lineTo(startX - strokeWidth * 0.4, startY - size.height * 0.08);
    leftEdgePath.lineTo(startX + strokeWidth * 0.5, startY);
    leftEdgePath.lineTo(startX + strokeWidth, startY + strokeWidth * 0.3);
    leftEdgePath.close();

    // Left diagonal of M (going down to center)
    mPath.moveTo(startX + strokeWidth * 0.5, startY);
    mPath.lineTo(startX + mWidth * 0.5 - strokeWidth * 0.2, startY + mHeight * 0.55);
    mPath.lineTo(startX + mWidth * 0.5 + strokeWidth * 0.2, startY + mHeight * 0.55);
    mPath.lineTo(startX + strokeWidth * 0.9, startY);
    mPath.close();

    // Center V point (small circle)
    canvas.drawCircle(
      Offset(startX + mWidth * 0.5, startY + mHeight * 0.58),
      strokeWidth * 0.15,
      paint,
    );

    // Right diagonal of M (going up from center)
    mPath.moveTo(startX + mWidth * 0.5 - strokeWidth * 0.2, startY + mHeight * 0.55);
    mPath.lineTo(startX + mWidth - strokeWidth * 0.9, startY);
    mPath.lineTo(startX + mWidth - strokeWidth * 0.5, startY);
    mPath.lineTo(startX + mWidth * 0.5 + strokeWidth * 0.2, startY + mHeight * 0.55);
    mPath.close();

    // Right vertical stroke of M
    mPath.moveTo(startX + mWidth - strokeWidth, startY + strokeWidth * 0.3);
    mPath.lineTo(startX + mWidth - strokeWidth, startY + mHeight);
    mPath.lineTo(startX + mWidth, startY + mHeight);
    mPath.lineTo(startX + mWidth, startY);
    mPath.close();

    // Right sharp edge at top
    final rightEdgePath = Path();
    rightEdgePath.moveTo(startX + mWidth, startY);
    rightEdgePath.lineTo(startX + mWidth + strokeWidth * 0.4, startY - size.height * 0.08);
    rightEdgePath.lineTo(startX + mWidth - strokeWidth * 0.5, startY);
    rightEdgePath.lineTo(startX + mWidth - strokeWidth, startY + strokeWidth * 0.3);
    rightEdgePath.close();

    canvas.drawPath(leftEdgePath, paint);
    canvas.drawPath(mPath, paint);
    canvas.drawPath(rightEdgePath, paint);

    // Draw LEFT Scissors
    final leftScissorX = startX - strokeWidth * 0.8;
    final leftScissorY = startY + mHeight * 0.5;
    final scissorSize = size.width * 0.15;

    // Left scissors - pivot point
    canvas.drawCircle(
      Offset(leftScissorX, leftScissorY),
      scissorSize * 0.12,
      paint,
    );

    // Left scissors - top blade
    final leftTopBlade = Path();
    leftTopBlade.moveTo(leftScissorX, leftScissorY);
    leftTopBlade.lineTo(leftScissorX - scissorSize * 0.5, leftScissorY - scissorSize * 0.6);
    leftTopBlade.lineTo(leftScissorX - scissorSize * 0.4, leftScissorY - scissorSize * 0.65);
    leftTopBlade.lineTo(leftScissorX - scissorSize * 0.05, leftScissorY - scissorSize * 0.1);
    leftTopBlade.close();
    canvas.drawPath(leftTopBlade, paint);

    // Left scissors - bottom blade
    final leftBottomBlade = Path();
    leftBottomBlade.moveTo(leftScissorX, leftScissorY);
    leftBottomBlade.lineTo(leftScissorX - scissorSize * 0.5, leftScissorY + scissorSize * 0.6);
    leftBottomBlade.lineTo(leftScissorX - scissorSize * 0.4, leftScissorY + scissorSize * 0.65);
    leftBottomBlade.lineTo(leftScissorX - scissorSize * 0.05, leftScissorY + scissorSize * 0.1);
    leftBottomBlade.close();
    canvas.drawPath(leftBottomBlade, paint);

    // Left scissors - top handle ring
    canvas.drawCircle(
      Offset(leftScissorX + scissorSize * 0.35, leftScissorY - scissorSize * 0.5),
      scissorSize * 0.2,
      strokePaint..strokeWidth = size.width * 0.012,
    );

    // Left scissors - bottom handle ring
    canvas.drawCircle(
      Offset(leftScissorX + scissorSize * 0.35, leftScissorY + scissorSize * 0.5),
      scissorSize * 0.2,
      strokePaint..strokeWidth = size.width * 0.012,
    );

    // Draw RIGHT Scissors (mirrored)
    final rightScissorX = startX + mWidth + strokeWidth * 0.8;
    final rightScissorY = startY + mHeight * 0.5;

    // Right scissors - pivot point
    canvas.drawCircle(
      Offset(rightScissorX, rightScissorY),
      scissorSize * 0.12,
      paint,
    );

    // Right scissors - top blade
    final rightTopBlade = Path();
    rightTopBlade.moveTo(rightScissorX, rightScissorY);
    rightTopBlade.lineTo(rightScissorX + scissorSize * 0.5, rightScissorY - scissorSize * 0.6);
    rightTopBlade.lineTo(rightScissorX + scissorSize * 0.4, rightScissorY - scissorSize * 0.65);
    rightTopBlade.lineTo(rightScissorX + scissorSize * 0.05, rightScissorY - scissorSize * 0.1);
    rightTopBlade.close();
    canvas.drawPath(rightTopBlade, paint);

    // Right scissors - bottom blade
    final rightBottomBlade = Path();
    rightBottomBlade.moveTo(rightScissorX, rightScissorY);
    rightBottomBlade.lineTo(rightScissorX + scissorSize * 0.5, rightScissorY + scissorSize * 0.6);
    rightBottomBlade.lineTo(rightScissorX + scissorSize * 0.4, rightScissorY + scissorSize * 0.65);
    rightBottomBlade.lineTo(rightScissorX + scissorSize * 0.05, rightScissorY + scissorSize * 0.1);
    rightBottomBlade.close();
    canvas.drawPath(rightBottomBlade, paint);

    // Right scissors - top handle ring
    canvas.drawCircle(
      Offset(rightScissorX - scissorSize * 0.35, rightScissorY - scissorSize * 0.5),
      scissorSize * 0.2,
      strokePaint..strokeWidth = size.width * 0.012,
    );

    // Right scissors - bottom handle ring
    canvas.drawCircle(
      Offset(rightScissorX - scissorSize * 0.35, rightScissorY + scissorSize * 0.5),
      scissorSize * 0.2,
      strokePaint..strokeWidth = size.width * 0.012,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

// Keep old painter for backward compatibility (not used anymore)
class _BarberLogoPainter extends CustomPainter {
  final Color color;

  _BarberLogoPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill
      ..strokeWidth = 2;

    final strokePaint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    final thinStrokePaint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5
      ..strokeCap = StrokeCap.round;

    // Scale factor
    final scale = size.width / 32;
    final centerX = size.width / 2;
    final centerY = size.height / 2;

    // Draw Circle Background (optional, for badge effect)
    final circlePaint = Paint()
      ..color = color.withOpacity(0.1)
      ..style = PaintingStyle.fill;
    
    canvas.drawCircle(
      Offset(centerX, centerY),
      size.width / 2,
      circlePaint,
    );

    // Draw Straight Razor (Left side, diagonal)
    final razorPath = Path();
    
    // Razor blade (sharp, detailed)
    razorPath.moveTo(centerX - 8 * scale, centerY + 8 * scale);
    razorPath.lineTo(centerX - 2 * scale, centerY + 2 * scale);
    razorPath.lineTo(centerX - 1 * scale, centerY + 3 * scale);
    razorPath.lineTo(centerX - 7 * scale, centerY + 9 * scale);
    razorPath.close();
    
    canvas.drawPath(razorPath, paint);
    
    // Razor blade edge (highlight)
    canvas.drawLine(
      Offset(centerX - 7.5 * scale, centerY + 8.5 * scale),
      Offset(centerX - 1.5 * scale, centerY + 2.5 * scale),
      Paint()
        ..color = color.withOpacity(0.3)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1,
    );
    
    // Razor handle (wooden handle effect)
    final handlePath = Path();
    handlePath.moveTo(centerX - 9 * scale, centerY + 9 * scale);
    handlePath.quadraticBezierTo(
      centerX - 10 * scale, centerY + 10 * scale,
      centerX - 9.5 * scale, centerY + 11 * scale,
    );
    handlePath.lineTo(centerX - 7.5 * scale, centerY + 11 * scale);
    handlePath.quadraticBezierTo(
      centerX - 7 * scale, centerY + 10 * scale,
      centerX - 8 * scale, centerY + 9 * scale,
    );
    handlePath.close();
    
    canvas.drawPath(handlePath, paint);
    
    // Handle details (wood grain lines)
    for (int i = 0; i < 3; i++) {
      canvas.drawLine(
        Offset(centerX - 9 * scale + i * 0.5 * scale, centerY + 9.5 * scale),
        Offset(centerX - 9 * scale + i * 0.5 * scale, centerY + 10.5 * scale),
        thinStrokePaint..strokeWidth = 0.5,
      );
    }

    // Draw Barber Comb (Right side, diagonal)
    // Comb spine/handle
    final combSpinePath = Path();
    combSpinePath.moveTo(centerX + 2 * scale, centerY - 8 * scale);
    combSpinePath.lineTo(centerX + 8 * scale, centerY - 2 * scale);
    
    canvas.drawPath(combSpinePath, strokePaint);
    
    // Comb teeth (detailed, varying lengths)
    final teethLengths = [3.5, 3.0, 3.5, 3.0, 3.5, 3.0, 3.5];
    for (int i = 0; i < teethLengths.length; i++) {
      final t = i / (teethLengths.length - 1);
      final startX = centerX + 2 * scale + (6 * scale * t);
      final startY = centerY - 8 * scale + (6 * scale * t);
      final length = teethLengths[i] * scale;
      
      // Perpendicular direction (45 degrees rotated)
      final endX = startX + length * 0.707;
      final endY = startY + length * 0.707;
      
      canvas.drawLine(
        Offset(startX, startY),
        Offset(endX, endY),
        thinStrokePaint,
      );
    }
    
    // Comb end cap
    canvas.drawCircle(
      Offset(centerX + 8 * scale, centerY - 2 * scale),
      1.5 * scale,
      paint,
    );

    // Draw center crossing circle (badge center)
    final centerCirclePaint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2;
    
    canvas.drawCircle(
      Offset(centerX, centerY),
      2.5 * scale,
      centerCirclePaint,
    );
    
    // Center dot
    canvas.drawCircle(
      Offset(centerX, centerY),
      1 * scale,
      paint,
    );

    // Draw decorative stars/sparkles (optional, for premium feel)
    _drawStar(canvas, Offset(centerX - 10 * scale, centerY - 10 * scale), 1.5 * scale, color.withOpacity(0.6));
    _drawStar(canvas, Offset(centerX + 10 * scale, centerY + 10 * scale), 1.5 * scale, color.withOpacity(0.6));
  }

  void _drawStar(Canvas canvas, Offset center, double size, Color color) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;
    
    final path = Path();
    for (int i = 0; i < 4; i++) {
      final angle = (i * 90) * 3.14159 / 180;
      final x = center.dx + size * (i % 2 == 0 ? 1 : 0.3) * (i < 2 ? 1 : -1) * (i % 2 == 0 ? 1 : 0);
      final y = center.dy + size * (i % 2 == 1 ? 1 : 0.3) * (i < 2 ? -1 : 1) * (i % 2 == 1 ? 1 : 0);
      
      if (i == 0) {
        path.moveTo(center.dx, center.dy - size);
      }
      path.lineTo(center.dx + (i == 1 ? size * 0.3 : i == 3 ? -size * 0.3 : 0), 
                  center.dy + (i == 0 ? -size : i == 2 ? size : 0));
    }
    
    // Simple cross star
    canvas.drawLine(Offset(center.dx, center.dy - size), Offset(center.dx, center.dy + size), 
                    Paint()..color = color..strokeWidth = 1..strokeCap = StrokeCap.round);
    canvas.drawLine(Offset(center.dx - size, center.dy), Offset(center.dx + size, center.dy), 
                    Paint()..color = color..strokeWidth = 1..strokeCap = StrokeCap.round);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
