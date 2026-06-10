# 🔔 NOTIFICATION SYSTEM - Sinkronisasi dengan Booking & Order

## ✅ FITUR YANG DITAMBAHKAN

### 1. NotificationService
Service untuk mengelola notifikasi secara real-time dengan Provider.

### 2. Notification Screen
Halaman khusus untuk melihat semua notifikasi dengan fitur:
- List notifikasi dengan icon & badge
- Mark as read/unread
- Delete notification (swipe to delete)
- Mark all as read
- Clear all notifications
- Empty state
- Time ago (2 jam lalu, 1 hari lalu, dll)

### 3. Notification Badge
Badge counter di home screen yang menampilkan jumlah notifikasi belum dibaca.

### 4. Auto Notification
Notifikasi otomatis saat:
- Booking dibuat
- Booking dibatalkan
- Order dibuat
- Order dikirim
- Order sampai
- Promo baru
- Reminder jadwal

---

## 📂 FILE YANG DIBUAT/DIUBAH

### File Baru:
1. **`lib/services/notification_service.dart`** - Service notifikasi
2. **`lib/screens/notification_screen.dart`** - Halaman notifikasi

### File Diubah:
1. **`lib/main.dart`** - Tambah NotificationService provider & route
2. **`lib/services/booking_service.dart`** - Integrasi notifikasi booking
3. **`lib/services/order_service.dart`** - Integrasi notifikasi order
4. **`lib/screens/home_screen.dart`** - Update notification button dengan badge counter

---

## 🔧 CARA KERJA

### 1. NotificationService

```dart
class NotificationService extends ChangeNotifier {
  final List<NotificationModel> _notifications = [];
  
  // Properties
  List<NotificationModel> get notifications;
  int get unreadCount;
  bool get hasUnread;
  
  // Methods
  void addNotification({...});
  void markAsRead(String id);
  void markAllAsRead();
  void deleteNotification(String id);
  void clearAll();
  
  // Specific notifications
  void notifyBookingCreated({...});
  void notifyBookingCancelled({...});
  void notifyOrderCreated({...});
  void notifyOrderShipped({...});
  void notifyOrderDelivered({...});
  void notifyPromo({...});
}
```

### 2. Notification Types

```dart
enum NotificationType {
  booking,      // Booking related (icon: event_available, color: coffee brown)
  order,        // Order related (icon: shopping_bag, color: green)
  promo,        // Promotional (icon: local_offer, color: orange)
  reminder,     // Reminder (icon: alarm, color: blue)
  system,       // System (icon: info, color: gray)
}
```

### 3. Notification Model

```dart
class NotificationModel {
  final String id;
  final String title;
  final String message;
  final NotificationType type;
  final DateTime timestamp;
  bool isRead;
  final Map<String, dynamic>? data;
  
  String get timeAgo; // "2 jam lalu", "1 hari lalu"
}
```

---

## 🚀 INTEGRASI

### Booking Service Integration

```dart
// lib/services/booking_service.dart

void addBooking({...}) {
  // ... create booking
  
  // Send notification
  _notificationService?.notifyBookingCreated(
    barberName: barberName,
    date: booking['date'],
    time: time,
    bookingId: booking['id'],
  );
}

void cancelBooking(String bookingId) {
  // ... cancel booking
  
  // Send notification
  _notificationService?.notifyBookingCancelled(
    barberName: booking['barberName'],
    date: booking['date'],
    bookingId: bookingId,
  );
}
```

### Order Service Integration

```dart
// lib/services/order_service.dart

void addOrder({...}) {
  // ... create order
  
  // Send notification
  _notificationService?.notifyOrderCreated(
    orderId: orderId,
    itemCount: items.length,
    totalPrice: total,
  );
}

void updateOrderStatus(String orderId, String status) {
  // ... update status
  
  // Send notification based on status
  if (status == 'Shipped') {
    _notificationService?.notifyOrderShipped(...);
  } else if (status == 'Delivered') {
    _notificationService?.notifyOrderDelivered(...);
  }
}
```

---

## 🎨 UI COMPONENTS

### 1. Notification Badge (Home Screen)

```dart
// Badge dengan counter
if (badge && unreadCount > 0)
  Positioned(
    right: 4,
    top: 4,
    child: Container(
      padding: const EdgeInsets.all(4),
      decoration: const BoxDecoration(
        color: AppColors.primary,
        shape: BoxShape.circle,
      ),
      child: Text(
        unreadCount > 9 ? '9+' : unreadCount.toString(),
        style: GoogleFonts.poppins(
          fontSize: 9,
          fontWeight: FontWeight.w600,
          color: Colors.white,
        ),
      ),
    ),
  ),
```

### 2. Notification Card

```dart
// Card dengan icon, title, message, time ago
Container(
  decoration: BoxDecoration(
    color: notification.isRead 
        ? AppColors.cardBackground 
        : AppColors.primary.withOpacity(0.05),
    borderRadius: BorderRadius.circular(12),
  ),
  child: Row(
    children: [
      // Icon dengan background color sesuai type
      Container(
        decoration: BoxDecoration(
          color: _getIconColor().withOpacity(0.15),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Icon(_getIcon(), color: _getIconColor()),
      ),
      
      // Title, message, time ago
      Column(
        children: [
          Text(notification.title),
          Text(notification.message),
          Text(notification.timeAgo),
        ],
      ),
      
      // Unread indicator
      if (!notification.isRead)
        Container(
          width: 8,
          height: 8,
          decoration: const BoxDecoration(
            color: AppColors.primary,
            shape: BoxShape.circle,
          ),
        ),
    ],
  ),
)
```

### 3. Swipe to Delete

```dart
Dismissible(
  key: Key(notification.id),
  direction: DismissDirection.endToStart,
  onDismissed: (_) => onDelete(),
  background: Container(
    alignment: Alignment.centerRight,
    padding: const EdgeInsets.only(right: 20),
    color: AppColors.error,
    child: const Icon(Icons.delete_outline, color: Colors.white),
  ),
  child: _NotificationCard(...),
)
```

---

## 📊 FLOW NOTIFIKASI

### 1. Booking Flow

```
User membuat booking
    ↓
BookingService.addBooking()
    ↓
NotificationService.notifyBookingCreated()
    ↓
Notification ditambahkan ke list
    ↓
notifyListeners() → UI update
    ↓
Badge counter di home screen update
    ↓
User klik notification icon
    ↓
Navigate ke Notification Screen
    ↓
User klik notification
    ↓
markAsRead() → Navigate ke Booking History
```

### 2. Order Flow

```
User checkout cart
    ↓
OrderService.addOrder()
    ↓
NotificationService.notifyOrderCreated()
    ↓
Notification: "Pesanan Berhasil"
    ↓
(Simulasi) Order status update ke "Shipped"
    ↓
OrderService.updateOrderStatus()
    ↓
NotificationService.notifyOrderShipped()
    ↓
Notification: "Pesanan Dikirim"
    ↓
(Simulasi) Order status update ke "Delivered"
    ↓
NotificationService.notifyOrderDelivered()
    ↓
Notification: "Pesanan Tiba"
```

---

## 🧪 CARA TEST

### 1. Test Booking Notification

1. **Buka Flutter app**
2. **Klik "Book Now"** di home screen
3. **Pilih barber** (misal: Ryan Adi)
4. **Isi form booking**:
   - Service: Haircut
   - Date: Besok
   - Time: 10:00
5. **Klik "CONFIRM BOOKING"**
6. ✅ **Cek notification badge** di home screen (harusnya ada angka)
7. **Klik notification icon** (bell icon)
8. ✅ **Harusnya muncul notifikasi**: "Booking Dikonfirmasi"

### 2. Test Order Notification

1. **Buka Shop** tab
2. **Tambahkan produk** ke cart
3. **Klik cart** di bottom bar
4. **Klik "CHECKOUT"**
5. ✅ **Cek notification badge** (angka bertambah)
6. **Klik notification icon**
7. ✅ **Harusnya muncul notifikasi**: "Pesanan Berhasil"

### 3. Test Mark as Read

1. **Buka Notification Screen**
2. **Klik salah satu notifikasi**
3. ✅ **Background berubah** dari highlight ke normal
4. ✅ **Badge counter berkurang**
5. ✅ **Blue dot hilang**

### 4. Test Swipe to Delete

1. **Buka Notification Screen**
2. **Swipe notifikasi ke kiri**
3. ✅ **Notifikasi terhapus**
4. ✅ **Muncul snackbar**: "Notifikasi dihapus"

### 5. Test Mark All as Read

1. **Buka Notification Screen**
2. **Klik menu (3 dots)** di app bar
3. **Klik "Tandai Semua Dibaca"**
4. ✅ **Semua notifikasi** jadi read
5. ✅ **Badge counter** jadi 0

### 6. Test Clear All

1. **Buka Notification Screen**
2. **Klik menu (3 dots)**
3. **Klik "Hapus Semua"**
4. **Konfirmasi** di dialog
5. ✅ **Semua notifikasi terhapus**
6. ✅ **Muncul empty state**

---

## 🎯 FITUR NOTIFIKASI

### 1. Booking Notifications

| Event | Title | Message | Type |
|-------|-------|---------|------|
| Booking Created | Booking Dikonfirmasi | Booking Anda dengan {barber} telah dikonfirmasi untuk {date} pukul {time} | booking |
| Booking Cancelled | Booking Dibatalkan | Booking Anda dengan {barber} pada {date} telah dibatalkan | booking |
| Booking Reminder | Pengingat Jadwal | Jadwal potong rambut Anda dengan {barber} besok pukul {time} | reminder |

### 2. Order Notifications

| Event | Title | Message | Type |
|-------|-------|---------|------|
| Order Created | Pesanan Berhasil | Pesanan Anda ({count} item) senilai Rp {total} telah diterima | order |
| Order Shipped | Pesanan Dikirim | Pesanan Anda sedang dalam perjalanan. No. Resi: {tracking} | order |
| Order Delivered | Pesanan Tiba | Pesanan Anda telah sampai. Terima kasih telah berbelanja! | order |

### 3. Promo Notifications

| Event | Title | Message | Type |
|-------|-------|---------|------|
| New Promo | Promo Spesial | Dapatkan 20% off untuk kunjungan pertama Anda | promo |
| Flash Sale | Flash Sale! | Diskon hingga 50% untuk produk pilihan. Buruan! | promo |

---

## 💡 SAMPLE NOTIFICATIONS

Saat app pertama kali dibuka, ada 3 sample notifications:

1. **Booking Dikonfirmasi** (read)
   - "Booking Anda dengan Ryan Adi telah dikonfirmasi"
   - Type: booking
   - Time: 2 jam lalu

2. **Promo Spesial** (unread)
   - "Dapatkan 20% off untuk kunjungan pertama Anda"
   - Type: promo
   - Time: 1 hari lalu

3. **Pengingat Jadwal** (unread)
   - "Jadwal potong rambut Anda besok pukul 10:00"
   - Type: reminder
   - Time: 2 hari lalu

---

## 🔔 NOTIFICATION ACTIONS

### Tap Notification → Navigate

| Type | Navigate To |
|------|-------------|
| booking | /booking-history |
| order | /order-history |
| promo | (no action) |
| reminder | /booking-history |
| system | (no action) |

---

## 📱 UI STATES

### 1. Empty State
```
Icon: notifications_off_outlined (gray)
Title: "Tidak Ada Notifikasi"
Subtitle: "Notifikasi Anda akan muncul di sini"
```

### 2. Has Notifications
```
- List of notification cards
- Swipe to delete
- Tap to mark as read & navigate
- Menu: Mark all read, Clear all
```

### 3. Badge Counter
```
- 0: No badge
- 1-9: Show number
- 10+: Show "9+"
```

---

## 🎨 DESIGN SYSTEM

### Colors by Type:

| Type | Icon Color | Background |
|------|-----------|------------|
| booking | Coffee Brown (#6F4E37) | Coffee Brown 15% |
| order | Green (#4CAF50) | Green 15% |
| promo | Orange (#FF9800) | Orange 15% |
| reminder | Blue (#2196F3) | Blue 15% |
| system | Gray (#6B6B6B) | Gray 15% |

### Icons by Type:

| Type | Icon |
|------|------|
| booking | event_available |
| order | shopping_bag_outlined |
| promo | local_offer_outlined |
| reminder | alarm |
| system | info_outline |

---

## ✅ CHECKLIST

- [x] NotificationService created
- [x] NotificationModel created
- [x] Notification types defined
- [x] NotificationScreen created
- [x] Badge counter implemented
- [x] Swipe to delete implemented
- [x] Mark as read implemented
- [x] Mark all as read implemented
- [x] Clear all implemented
- [x] Empty state implemented
- [x] Time ago helper implemented
- [x] BookingService integration
- [x] OrderService integration
- [x] Provider setup in main.dart
- [x] Route added to main.dart
- [x] Home screen notification button updated
- [x] Sample notifications initialized
- [ ] **NEXT: Test di Flutter app** ← SILAKAN TEST!

---

## 🚀 NEXT STEPS

### 1. Restart Flutter App
```bash
# Stop app (Ctrl+C)
flutter run -d chrome
```

### 2. Test Notifications
- Buat booking baru → Cek notifikasi
- Checkout order → Cek notifikasi
- Klik notification icon → Lihat list
- Swipe to delete → Test delete
- Mark all as read → Test mark all

### 3. (Optional) Add More Features
- Push notifications (Firebase Cloud Messaging)
- Notification sound
- Notification vibration
- Notification scheduling (reminder 1 day before)
- Notification grouping by type
- Notification search/filter

---

## 📖 DOKUMENTASI TERKAIT

- `USER_DATA_FIX.md` - Fix profile user data
- `REGISTER_FLOW_FIX.md` - Fix register flow
- `BACKEND_RUNNING_NOW.md` - Backend setup
- `NOTIFICATION_SYSTEM.md` - This file (Notification system)

---

**Created**: 26 Mei 2026  
**Status**: ✅ Complete  
**Features**: Real-time notifications, Badge counter, Swipe to delete, Mark as read  
**Integration**: Booking Service, Order Service  
**Ready**: ✅ Test di Flutter app

---

## 🎊 SELESAI!

Sistem notifikasi sudah terintegrasi dengan booking dan order.

**Fitur:**
- ✅ Auto notification saat booking/order
- ✅ Badge counter di home screen
- ✅ Notification screen lengkap
- ✅ Swipe to delete
- ✅ Mark as read/unread
- ✅ Time ago helper
- ✅ Empty state
- ✅ Navigate to related screen

**Silakan restart Flutter app dan test notifikasi!** 🚀

