# 🔧 Fix untuk Multiple Service Selection - Booking Screen

## ⚠️ Status: Perlu Perbaikan Manual

File `lib/screens/booking_screen.dart` mengalami syntax error setelah perubahan untuk multiple service selection.

## 🎯 Yang Perlu Dilakukan:

### 1. Restore File Asli
Gunakan file backup yang ada:
```bash
copy lib\screens\booking_screen.dart.backup lib\screens\booking_screen.dart.original
```

### 2. Perubahan yang Diperlukan

#### A. Ubah State Variable (Line ~19)
**Dari:**
```dart
ServiceModel? _selectedService;
```

**Menjadi:**
```dart
List<ServiceModel> _selectedServices = [];
```

#### B. Update Service Selection UI (Line ~210-280)
**Dari:**
```dart
Text('Pilih Layanan', ...),

..._barber.services.map((service) {
  final isSelected = _selectedService?.id == service.id;
  return GestureDetector(
    onTap: () => setState(() => _selectedService = service),
    child: ...
      Icon(
        isSelected ? Icons.radio_button_checked : Icons.radio_button_unchecked,
        ...
      ),
  );
}),
```

**Menjadi:**
```dart
Text('Pilih Layanan (bisa lebih dari 1)', ...),

..._barber.services.map((service) {
  final isSelected = _selectedServices.any((s) => s.id == service.id);
  return GestureDetector(
    onTap: () {
      setState(() {
        if (isSelected) {
          _selectedServices.removeWhere((s) => s.id == service.id);
        } else {
          _selectedServices.add(service);
        }
      });
    },
    child: ...
      Icon(
        isSelected ? Icons.check_box : Icons.check_box_outline_blank,
        ...
      ),
  );
}),
```

#### C. Update Confirmation Step (Line ~400)
**Tambahkan di awal fungsi `_buildConfirmationStep()`:**
```dart
Widget _buildConfirmationStep() {
  // Calculate total price and duration
  final totalPrice = _selectedServices.fold(0.0, (sum, service) => sum + service.price);
  final totalDuration = _selectedServices.fold(0, (sum, service) => sum + service.durationMinutes);
  final servicesText = _selectedServices.map((s) => s.name).join(', ');
  
  return Column(
    ...
```

**Ubah tampilan layanan:**
```dart
_ConfirmationRow(
  label: 'Layanan (${_selectedServices.length})',
  value: servicesText.isNotEmpty ? servicesText : '-',
),
```

**Ubah durasi:**
```dart
_ConfirmationRow(
  label: 'Total Durasi',
  value: '$totalDuration menit',
),
```

**Ubah total harga:**
```dart
Text(
  'Rp ${_formatPrice(totalPrice)}',
  ...
),
```

#### D. Update Validasi (Line ~490)
**Dari:**
```dart
if (_selectedService == null) {
  ScaffoldMessenger.of(context).showSnackBar(
    const SnackBar(
      content: Text('Pilih layanan terlebih dahulu'),
      ...
    ),
  );
  return;
}
```

**Menjadi:**
```dart
if (_selectedServices.isEmpty) {
  ScaffoldMessenger.of(context).showSnackBar(
    const SnackBar(
      content: Text('Pilih minimal 1 layanan'),
      ...
    ),
  );
  return;
}
```

#### E. Update Booking Submission (Line ~530)
**Dari:**
```dart
BookingService().addBooking(
  barberName: _barber.name,
  barberImage: _barber.imageUrl,
  service: _selectedService!.name,
  date: _selectedDate,
  time: _selectedTime!,
  price: _selectedService!.price,
);
```

**Menjadi:**
```dart
// Calculate total price
final totalPrice = _selectedServices.fold(0.0, (sum, service) => sum + service.price);
final servicesText = _selectedServices.map((s) => s.name).join(', ');

BookingService().addBooking(
  barberName: _barber.name,
  barberImage: _barber.imageUrl,
  service: servicesText,
  date: _selectedDate,
  time: _selectedTime!,
  price: totalPrice,
);
```

## 📝 Alternatif: Restore ke Single Selection

Jika multiple selection terlalu kompleks, restore ke single selection:

1. Copy file original:
```bash
# Jika ada file original yang benar
copy lib\screens\booking_screen.dart.original lib\screens\booking_screen.dart
```

2. Atau ubah kembali:
```dart
// Line ~19
ServiceModel? _selectedService;

// Line ~210
final isSelected = _selectedService?.id == service.id;
onTap: () => setState(() => _selectedService = service),

// Icon
Icons.radio_button_checked : Icons.radio_button_unchecked

// Validation
if (_selectedService == null) { ... }

// Booking
service: _selectedService!.name,
price: _selectedService!.price,
```

## 🚀 Testing

Setelah perbaikan:
```bash
flutter clean
flutter pub get
flutter build apk --debug
```

## 📊 Expected Behavior

### Multiple Selection:
- User bisa pilih 1 atau lebih layanan
- Checkbox (✓) bukan radio button (●)
- Total harga = sum semua layanan
- Total durasi = sum semua durasi
- Konfirmasi menampilkan semua layanan yang dipilih

### Visual:
```
☐ Executive Signature Cut    Rp 80.000
☑ Traditional Hot Towel Shave Rp 60.000  ← Selected
☐ Beard Sculpting & Lining    Rp 40.000
☑ Hair Coloring               Rp 150.000 ← Selected

Total: Rp 210.000
Durasi: 120 menit
```

---

**Note:** File booking_screen.dart saat ini memiliki syntax error dan perlu diperbaiki manual mengikuti panduan di atas.
