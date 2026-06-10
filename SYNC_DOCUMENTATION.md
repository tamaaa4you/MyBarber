# Dokumentasi Sinkronisasi Booking & Order

## Overview
Sistem sinkronisasi otomatis antara booking barberman dengan booking history, dan pembelian barang dengan order history.

## Arsitektur

### 1. BookingService (`lib/services/booking_service.dart`)
Service singleton yang mengelola data booking menggunakan ChangeNotifier pattern.

**Fitur:**
- ✅ Menyimpan upcoming bookings (booking yang akan datang)
- ✅ Menyimpan completed bookings (booking yang sudah selesai)
- ✅ Auto-sort berdasarkan tanggal
- ✅ Real-time update ke semua listener
- ✅ Cancel booking
- ✅ Complete booking dengan rating
- ✅ Update rating

**Methods:**
```dart
void addBooking({
  required String barberName,
  required String barberImage,
  required String service,
  required DateTime date,
  required String time,
  required double price,
})

void cancelBooking(String bookingId)
void completeBooking(String bookingId, {int? rating})
void updateRating(String bookingId, int rating)
```

### 2. OrderService (`lib/services/order_service.dart`)
Service singleton yang mengelola data order menggunakan ChangeNotifier pattern.

**Fitur:**
- ✅ Menyimpan semua order history
- ✅ Auto-generate order ID (ORD-XXXXXXX)
- ✅ Real-time update ke semua listener
- ✅ Update order status (Processing → Shipped → Delivered)
- ✅ Newest order first (descending order)

**Methods:**
```dart
void addOrder({
  required List<Map<String, dynamic>> items,
  required double total,
})

void updateOrderStatus(String orderId, String status)
```

## Integrasi

### Booking Flow
1. **User melakukan booking** di `BookingScreen`
2. Setelah konfirmasi, data disimpan ke `BookingService`
3. `BookingHistoryScreen` otomatis update karena listen ke service
4. Booking muncul di tab "Upcoming"

**File yang dimodifikasi:**
- `lib/screens/booking_screen.dart` - Tambah `BookingService().addBooking()`
- `lib/screens/booking_history_screen.dart` - Gunakan `BookingService` sebagai data source

### Order Flow
1. **User checkout** di `ShopScreen`
2. Setelah checkout berhasil, data disimpan ke `OrderService`
3. `OrderHistoryScreen` otomatis update karena listen ke service
4. Order muncul di order history dengan status "Processing"

**File yang dimodifikasi:**
- `lib/screens/shop_screen.dart` - Tambah `OrderService().addOrder()`
- `lib/screens/order_history_screen.dart` - Gunakan `OrderService` sebagai data source

## Data Structure

### Booking Data
```dart
{
  'id': 'timestamp_string',
  'barberName': 'Ryan Adi',
  'barberImage': 'https://...',
  'service': 'Executive Signature Cut',
  'date': '22 Mei 2026',
  'time': '10:00',
  'price': 80000.0,
  'status': 'confirmed', // or 'completed'
  'dateTime': DateTime, // for sorting
  'rating': 5, // optional, only for completed
}
```

### Order Data
```dart
{
  'id': 'ORD-1234567',
  'date': '22 Mei 2026',
  'status': 'Processing', // Processing → Shipped → Delivered
  'total': 267000.0,
  'items': [
    {
      'name': 'American Pomade',
      'qty': 1,
      'price': 142000.0,
    },
  ],
  'dateTime': DateTime, // for sorting
}
```

## Real-time Updates

Kedua service menggunakan `ChangeNotifier` pattern:

```dart
// Di screen
@override
void initState() {
  super.initState();
  _bookingService.addListener(_onBookingUpdate);
}

@override
void dispose() {
  _bookingService.removeListener(_onBookingUpdate);
  super.dispose();
}

void _onBookingUpdate() {
  if (mounted) {
    setState(() {}); // Rebuild UI
  }
}
```

## Testing

### Test Booking Sync
1. Buka app
2. Pilih barber → Book appointment
3. Pilih service, tanggal, waktu
4. Konfirmasi booking
5. Buka Profile → Booking History
6. ✅ Booking baru muncul di tab "Upcoming"

### Test Order Sync
1. Buka Shop tab
2. Tambah produk ke keranjang
3. Checkout
4. Buka Profile → Order History
5. ✅ Order baru muncul dengan status "Processing"

### Test Cancel Booking
1. Buka Booking History → Upcoming
2. Tap "Cancel" pada booking
3. Konfirmasi
4. ✅ Booking hilang dari list

### Test Rating
1. Buka Booking History → Completed
2. Tap "Rate" atau "Edit Rating"
3. Pilih rating 1-5 bintang
4. Kirim
5. ✅ Rating tersimpan dan tampil di card

## Benefits

✅ **Single Source of Truth** - Semua data booking/order di satu tempat
✅ **Real-time Sync** - Perubahan langsung terlihat di semua screen
✅ **Persistent State** - Data tetap ada selama app session
✅ **Easy to Extend** - Mudah tambah fitur baru (e.g., reschedule, track order)
✅ **Type Safe** - Menggunakan service class dengan method yang jelas

## Future Enhancements

- [ ] Persist data ke local storage (SharedPreferences/Hive)
- [ ] Sync dengan backend API
- [ ] Push notification untuk status update
- [ ] Reschedule booking functionality
- [ ] Track order dengan real-time location
- [ ] Export order history ke PDF
- [ ] Filter & search di history screens

## Notes

- Data saat ini disimpan di memory (hilang saat app restart)
- Untuk production, tambahkan persistence layer
- Order status bisa diupdate manual dengan `OrderService().updateOrderStatus()`
- Booking bisa dipindah ke completed dengan `BookingService().completeBooking()`
