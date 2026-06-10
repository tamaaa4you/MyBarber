import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../main.dart';
import '../widgets/common_widgets.dart';
import '../services/booking_service.dart';

class BookingHistoryScreen extends StatefulWidget {
  const BookingHistoryScreen({super.key});

  @override
  State<BookingHistoryScreen> createState() => _BookingHistoryScreenState();
}

class _BookingHistoryScreenState extends State<BookingHistoryScreen> {
  String _selectedTab = 'Upcoming';
  late final BookingService _bookingService;

  @override
  void initState() {
    super.initState();
    _bookingService = BookingService();
    _bookingService.addListener(_onBookingUpdate);
    
    // ✅ FIX: Fetch bookings when screen loads
    // This ensures history is always up-to-date from database
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) {
        _bookingService.fetchBookings();
      }
    });
  }

  @override
  void dispose() {
    _bookingService.removeListener(_onBookingUpdate);
    super.dispose();
  }

  void _onBookingUpdate() {
    if (mounted) {
      setState(() {});
    }
  }

  String _formatPrice(double price) {
    return price.toInt().toString().replaceAllMapped(
          RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'),
          (Match m) => '${m[1]}.',
        );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBarWidget(title: 'Booking History'),
      body: Column(
        children: [
          // Tab selector
          Container(
            margin: const EdgeInsets.all(20),
            padding: const EdgeInsets.all(4),
            decoration: BoxDecoration(
              color: AppColors.cardBackground,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Row(
              children: [
                Expanded(
                  child: _TabButton(
                    label: 'Upcoming',
                    isSelected: _selectedTab == 'Upcoming',
                    onTap: () => setState(() => _selectedTab = 'Upcoming'),
                  ),
                ),
                Expanded(
                  child: _TabButton(
                    label: 'Completed',
                    isSelected: _selectedTab == 'Completed',
                    onTap: () => setState(() => _selectedTab = 'Completed'),
                  ),
                ),
              ],
            ),
          ),

          // Content
          Expanded(
            child: _selectedTab == 'Upcoming'
                ? _buildUpcomingList()
                : _buildCompletedList(),
          ),
        ],
      ),
    );
  }

  Widget _buildUpcomingList() {
    final upcomingBookings = _bookingService.upcomingBookings;
    final isLoading = _bookingService.isLoading;
    
    if (isLoading && upcomingBookings.isEmpty) {
      return const Center(
        child: CircularProgressIndicator(color: AppColors.primary),
      );
    }
    
    if (upcomingBookings.isEmpty) {
      return RefreshIndicator(
        onRefresh: () async {
          await _bookingService.fetchBookings();
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Container(
            height: MediaQuery.of(context).size.height * 0.6,
            alignment: Alignment.center,
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.calendar_today_outlined, color: AppColors.textHint, size: 60),
                const SizedBox(height: 16),
                Text(
                  'Belum ada booking',
                  style: GoogleFonts.poppins(
                    fontSize: 16,
                    color: AppColors.textSecondary,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Pull down to refresh',
                  style: GoogleFonts.poppins(
                    fontSize: 12,
                    color: AppColors.textHint,
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: () async {
        await _bookingService.fetchBookings();
      },
      child: ListView.builder(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        itemCount: upcomingBookings.length,
        itemBuilder: (context, index) {
          final booking = upcomingBookings[index];
          return _UpcomingBookingCard(
            booking: booking,
            onCancel: () {
              _bookingService.cancelBooking(booking['id']);
            },
            onReschedule: () {
              // TODO: Implement reschedule
            },
          );
        },
      ),
    );
  }

  Widget _buildCompletedList() {
    final completedBookings = _bookingService.completedBookings;
    final isLoading = _bookingService.isLoading;
    
    if (isLoading && completedBookings.isEmpty) {
      return const Center(
        child: CircularProgressIndicator(color: AppColors.primary),
      );
    }
    
    if (completedBookings.isEmpty) {
      return RefreshIndicator(
        onRefresh: () async {
          await _bookingService.fetchBookings();
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Container(
            height: MediaQuery.of(context).size.height * 0.6,
            alignment: Alignment.center,
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Icon(Icons.history, color: AppColors.textHint, size: 60),
                const SizedBox(height: 16),
                Text(
                  'Belum ada riwayat',
                  style: GoogleFonts.poppins(
                    fontSize: 16,
                    color: AppColors.textSecondary,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Pull down to refresh',
                  style: GoogleFonts.poppins(
                    fontSize: 12,
                    color: AppColors.textHint,
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: () async {
        await _bookingService.fetchBookings();
      },
      child: ListView.builder(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        itemCount: completedBookings.length,
        itemBuilder: (context, index) {
          final booking = completedBookings[index];
          return _CompletedBookingCard(
            booking: booking,
            onBookAgain: () => _bookAgain(booking),
            onRate: () => _rateBooking(booking),
          );
        },
      ),
    );
  }

  void _cancelBooking(Map<String, dynamic> booking) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AppColors.cardBackground,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        title: Text(
          'Batalkan Booking?',
          style: GoogleFonts.poppins(
            color: AppColors.textPrimary,
            fontWeight: FontWeight.w600,
          ),
        ),
        content: Text(
          'Apakah Anda yakin ingin membatalkan booking ini?',
          style: GoogleFonts.poppins(
            color: AppColors.textSecondary,
            fontSize: 14,
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: Text('Tidak', style: GoogleFonts.poppins(color: AppColors.textSecondary)),
          ),
          ElevatedButton(
            onPressed: () {
              _bookingService.cancelBooking(booking['id']);
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(
                  content: Text('Booking berhasil dibatalkan'),
                  backgroundColor: AppColors.error,
                ),
              );
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.error,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
            child: Text('Ya, Batalkan', style: GoogleFonts.poppins(color: Colors.white, fontWeight: FontWeight.w600)),
          ),
        ],
      ),
    );
  }

  void _rescheduleBooking(Map<String, dynamic> booking) {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Fitur reschedule akan segera hadir'),
        backgroundColor: AppColors.primary,
      ),
    );
  }

  void _bookAgain(Map<String, dynamic> booking) {
    Navigator.pushNamed(context, '/booking');
  }

  void _rateBooking(Map<String, dynamic> booking) {
    int rating = booking['rating'] ?? 0;
    final commentCtrl = TextEditingController();

    showDialog(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          backgroundColor: AppColors.cardBackground,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          title: Text(
            'Beri Rating',
            style: GoogleFonts.poppins(
              color: AppColors.textPrimary,
              fontWeight: FontWeight.w600,
            ),
          ),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                'Bagaimana pengalaman Anda dengan ${booking['barberName']}?',
                textAlign: TextAlign.center,
                style: GoogleFonts.poppins(
                  color: AppColors.textSecondary,
                  fontSize: 13,
                ),
              ),
              const SizedBox(height: 20),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: List.generate(5, (index) {
                  return GestureDetector(
                    onTap: () => setDialogState(() => rating = index + 1),
                    child: Icon(
                      index < rating ? Icons.star : Icons.star_border,
                      color: AppColors.primary,
                      size: 36,
                    ),
                  );
                }),
              ),
              const SizedBox(height: 20),
              AppTextField(
                hint: 'Tulis komentar Anda (opsional)',
                controller: commentCtrl,
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: Text('Batal', style: GoogleFonts.poppins(color: AppColors.textSecondary)),
            ),
            ElevatedButton(
              onPressed: () {
                _bookingService.updateRating(booking['id'], rating);
                Navigator.pop(context);
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(
                    content: Text('Terima kasih atas rating Anda!'),
                    backgroundColor: AppColors.primary,
                  ),
                );
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.primary,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
              ),
              child: Text('Kirim', style: GoogleFonts.poppins(color: Colors.black, fontWeight: FontWeight.w600)),
            ),
          ],
        ),
      ),
    );
  }
}

class _TabButton extends StatelessWidget {
  final String label;
  final bool isSelected;
  final VoidCallback onTap;

  const _TabButton({
    required this.label,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(
          color: isSelected ? AppColors.primary : Colors.transparent,
          borderRadius: BorderRadius.circular(10),
        ),
        child: Center(
          child: Text(
            label,
            style: GoogleFonts.poppins(
              fontSize: 14,
              fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
              color: isSelected ? Colors.black : AppColors.textSecondary,
            ),
          ),
        ),
      ),
    );
  }
}

class _UpcomingBookingCard extends StatelessWidget {
  final Map<String, dynamic> booking;
  final VoidCallback onCancel;
  final VoidCallback onReschedule;

  const _UpcomingBookingCard({
    required this.booking,
    required this.onCancel,
    required this.onReschedule,
  });

  String _formatPrice(double price) {
    return price.toInt().toString().replaceAllMapped(
          RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'),
          (Match m) => '${m[1]}.',
        );
  }

  @override
  Widget build(BuildContext context) {
    // Safe data extraction with fallbacks
    final barber = booking['barber'] as Map<String, dynamic>?;
    final barberName = barber?['name'] ?? booking['barberName'] ?? 'Unknown Barber';
    final barberImage = barber?['image'] ?? booking['barberImage'] ?? '';
    final service = booking['notes'] ?? booking['service'] ?? 'Service';
    final status = booking['status'] ?? 'confirmed';
    final bookingDate = booking['bookingDate'] ?? booking['booking_date'] ?? '';
    final bookingTime = booking['bookingTime'] ?? booking['booking_time'] ?? '';
    final totalPrice = booking['totalPrice'] ?? booking['total_price'] ?? 0;
    
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.cardBackground,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AppColors.divider, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: barberImage.isNotEmpty
                    ? Image.network(
                        barberImage,
                        width: 56,
                        height: 56,
                        fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => Container(
                          width: 56,
                          height: 56,
                          color: AppColors.cardBackground2,
                          child: const Icon(Icons.person, color: AppColors.textHint),
                        ),
                      )
                    : Container(
                        width: 56,
                        height: 56,
                        color: AppColors.cardBackground2,
                        child: const Icon(Icons.person, color: AppColors.textHint),
                      ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      barberName,
                      style: GoogleFonts.poppins(
                        fontSize: 15,
                        fontWeight: FontWeight.w600,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    Text(
                      service,
                      style: GoogleFonts.poppins(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(
                  color: status == 'confirmed' 
                      ? AppColors.success.withOpacity(0.15)
                      : AppColors.primary.withOpacity(0.15),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  status == 'confirmed' ? 'Confirmed' : 'Menunggu Persetujuan',
                  style: GoogleFonts.poppins(
                    fontSize: 10,
                    color: status == 'confirmed' ? AppColors.success : AppColors.primary,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          const Divider(color: AppColors.divider),
          const SizedBox(height: 12),
          Row(
            children: [
              const Icon(Icons.calendar_today, size: 16, color: AppColors.textHint),
              const SizedBox(width: 6),
              Text(
                bookingDate,
                style: GoogleFonts.poppins(fontSize: 13, color: AppColors.textSecondary),
              ),
              const SizedBox(width: 16),
              const Icon(Icons.access_time, size: 16, color: AppColors.textHint),
              const SizedBox(width: 6),
              Text(
                bookingTime,
                style: GoogleFonts.poppins(fontSize: 13, color: AppColors.textSecondary),
              ),
              const Spacer(),
              Text(
                'Rp ${_formatPrice((totalPrice is num ? totalPrice : 0).toDouble())}',
                style: GoogleFonts.poppins(
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                  color: AppColors.primary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: AppButton(
                  text: 'Reschedule',
                  onPressed: onReschedule,
                  isOutlined: true,
                  height: 40,
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: AppButton(
                  text: 'Cancel',
                  onPressed: onCancel,
                  height: 40,
                  color: AppColors.error,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _CompletedBookingCard extends StatelessWidget {
  final Map<String, dynamic> booking;
  final VoidCallback onBookAgain;
  final VoidCallback onRate;

  const _CompletedBookingCard({
    required this.booking,
    required this.onBookAgain,
    required this.onRate,
  });

  String _formatPrice(double price) {
    return price.toInt().toString().replaceAllMapped(
          RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'),
          (Match m) => '${m[1]}.',
        );
  }

  @override
  Widget build(BuildContext context) {
    // Safe data extraction with fallbacks
    final barber = booking['barber'] as Map<String, dynamic>?;
    final barberName = barber?['name'] ?? booking['barberName'] ?? 'Unknown Barber';
    final barberImage = barber?['image'] ?? booking['barberImage'] ?? '';
    final service = booking['notes'] ?? booking['service'] ?? 'Service';
    final status = booking['status'] ?? 'completed';
    final bookingDate = booking['bookingDate'] ?? booking['booking_date'] ?? '';
    final bookingTime = booking['bookingTime'] ?? booking['booking_time'] ?? '';
    final totalPrice = booking['totalPrice'] ?? booking['total_price'] ?? 0;
    final rating = booking['rating'];
    
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.cardBackground,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AppColors.divider, width: 0.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: barberImage.isNotEmpty
                    ? Image.network(
                        barberImage,
                        width: 56,
                        height: 56,
                        fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => Container(
                          width: 56,
                          height: 56,
                          color: AppColors.cardBackground2,
                          child: const Icon(Icons.person, color: AppColors.textHint),
                        ),
                      )
                    : Container(
                        width: 56,
                        height: 56,
                        color: AppColors.cardBackground2,
                        child: const Icon(Icons.person, color: AppColors.textHint),
                      ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      barberName,
                      style: GoogleFonts.poppins(
                        fontSize: 15,
                        fontWeight: FontWeight.w600,
                        color: AppColors.textPrimary,
                      ),
                    ),
                    Text(
                      service,
                      style: GoogleFonts.poppins(
                        fontSize: 12,
                        color: AppColors.textSecondary,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    if (rating != null)
                      Row(
                        children: List.generate(
                          5,
                          (i) => Icon(
                            i < (rating is num ? rating : 0) ? Icons.star : Icons.star_border,
                            color: AppColors.primary,
                            size: 14,
                          ),
                        ),
                      ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          const Divider(color: AppColors.divider),
          const SizedBox(height: 12),
          Row(
            children: [
              const Icon(Icons.calendar_today, size: 16, color: AppColors.textHint),
              const SizedBox(width: 6),
              Text(
                bookingDate,
                style: GoogleFonts.poppins(fontSize: 13, color: AppColors.textSecondary),
              ),
              const Spacer(),
              Text(
                'Rp ${_formatPrice((totalPrice is num ? totalPrice : 0).toDouble())}',
                style: GoogleFonts.poppins(
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                  color: AppColors.primary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: AppButton(
                  text: 'Book Again',
                  onPressed: onBookAgain,
                  height: 40,
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: AppButton(
                  text: booking['rating'] != null ? 'Edit Rating' : 'Rate',
                  onPressed: onRate,
                  isOutlined: true,
                  height: 40,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
