# 🔔 NOTIFICATION SETTINGS - Sinkronisasi Pengaturan dengan Notifikasi

## ✅ FITUR YANG DITAMBAHKAN

### 1. NotificationSettingsService
Service untuk mengelola pengaturan notifikasi dengan Provider.

### 2. Notification Settings Screen
Halaman pengaturan notifikasi dengan fitur:
- Toggle Push Notifications (master switch)
- Toggle Email Notifications
- Toggle Promo & Diskon
- Toggle Booking Reminder
- Toggle Order Updates
- Save button
- Reset to default button
- Disable all confirmation dialog

### 3. Settings Synchronization
Notifikasi akan otomatis diblokir jika setting-nya dimatikan.

---

## 📂 FILE YANG DIBUAT/DIUBAH

### File Baru:
1. **`lib/services/notification_settings_service.dart`** - Service pengaturan notifikasi
2. **`lib/screens/notification_settings_screen.dart`** - Halaman pengaturan notifikasi

### File Diubah:
1. **`lib/main.dart`** - Tambah NotificationSettingsService provider & route
2. **`lib/services/notification_service.dart`** - Integrasi dengan settings service
3. **`lib/screens/profile_screen.dart`** - Update _showNotificationSettings() untuk navigate

---

## 🔧 CARA KERJA

### 1. NotificationSettingsService

```dart
class NotificationSettingsService extends ChangeNotifier {
  // Settings
  bool _pushNotifications = true;
  bool _emailNotifications = true;
  bool _promoNotifications = true;
  bool _bookingReminder = true;
  bool _orderUpdates = true;
  
  // Getters
  bool get pushNotifications => _pushNotifications;
  bool get canSendBookingNotifications => _pushNotifications && _bookingReminder;
  bool get canSendOrderNotifications => _pushNotifications && _orderUpdates;
  bool get canSendPromoNotifications => _pushNotifications && _promoNotifications;
  
  // Setters
  void setPushNotifications(bool value);
  void setBookingReminder(bool value);
  void setOrderUpdates(bool value);
  void setPromoNotifications(bool value);
  
  // Methods
  void resetToDefault();
  Map<String, bool> getSettings();
}
```

### 2. NotificationService Integration

```dart
class NotificationService extends ChangeNotifier {
  NotificationSettingsService? _settingsService;
  
  void setSettingsService(NotificationSettingsService service) {
    _settingsService = service;
  }
  
  void addNotification({...}) {
    // Check if notification type is enabled
    if (!_isNotificationTypeEnabled(type)) {
      debugPrint('🔕 Notification blocked by settings: $title');
      return; // Don't add notification
    }
    
    // Add notification normally
    _notifications.insert(0, notification);
    notifyListeners();
  }
  
  bool _isNotificationTypeEnabled(NotificationType type) {
    if (_settingsService == null) return true;
    
    // Check push notifications first
    if (!_settingsService!.pushNotifications) {
      return false; // All notifications disabled
    }
    
    // Check specific type
    switch (type) {
      case NotificationType.booking:
        return _settingsService!.bookingReminder;
      case NotificationType.order:
        return _settingsService!.orderUpdates;
      case NotificationType.promo:
        return _settingsService!.promoNotifications;
      case NotificationType.reminder:
        return _settingsService!.bookingReminder;
      case NotificationType.system:
        return true; // Always enabled
    }
  }
}
```

---

## 🎨 UI COMPONENTS

### 1. Setting Card

```dart
_SettingCard(
  icon: Icons.notifications_active,
  iconColor: AppColors.primary,
  title: 'Push Notifications',
  subtitle: 'Terima notifikasi push di perangkat',
  value: settings.pushNotifications,
  onChanged: settings.setPushNotifications,
  enabled: true, // Master switch always enabled
)
```

### 2. Dependent Settings

```dart
// Other settings depend on push notifications
_SettingCard(
  icon: Icons.event_available,
  iconColor: AppColors.primary,
  title: 'Booking Reminder',
  subtitle: 'Pengingat jadwal booking Anda',
  value: settings.bookingReminder,
  onChanged: settings.setBookingReminder,
  enabled: settings.pushNotifications, // ✅ Disabled if push is off
)
```

### 3. Disable All Dialog

```dart
// Shown when user turns off push notifications
AlertDialog(
  title: 'Nonaktifkan Semua Notifikasi?',
  content: 'Anda tidak akan menerima notifikasi apapun...',
  actions: [
    TextButton('Batal') → Revert to ON,
    ElevatedButton('Nonaktifkan') → Confirm OFF,
  ],
)
```

---

## 📊 FLOW SINKRONISASI

### 1. User Matikan Booking Reminder

```
User buka Notification Settings
    ↓
User toggle OFF "Booking Reminder"
    ↓
NotificationSettingsService.setBookingReminder(false)
    ↓
notifyListeners() → UI update
    ↓
User buat booking baru
    ↓
BookingService.addBooking()
    ↓
NotificationService.notifyBookingCreated()
    ↓
_isNotificationTypeEnabled(NotificationType.booking)
    ↓
Check: settings.bookingReminder == false
    ↓
🔕 Notification BLOCKED
    ↓
debugPrint('Notification blocked by settings')
    ↓
return; // Don't add notification
```

### 2. User Matikan Push Notifications (Master Switch)

```
User toggle OFF "Push Notifications"
    ↓
Show confirmation dialog
    ↓
User confirm "Nonaktifkan"
    ↓
NotificationSettingsService.setPushNotifications(false)
    ↓
notifyListeners() → All dependent settings disabled (grayed out)
    ↓
User buat booking/order
    ↓
NotificationService.addNotification()
    ↓
_isNotificationTypeEnabled()
    ↓
Check: settings.pushNotifications == false
    ↓
🔕 ALL notifications BLOCKED
    ↓
return; // Don't add any notification
```

### 3. User Reset to Default

```
User klik "Reset ke Default"
    ↓
Show confirmation dialog
    ↓
User confirm "Reset"
    ↓
NotificationSettingsService.resetToDefault()
    ↓
All settings set to true
    ↓
notifyListeners() → UI update
    ↓
✅ All notifications enabled again
```

---

## 🧪 CARA TEST

### 1. Test Booking Reminder OFF

1. **Buka Profile** → Klik "Notifications"
2. **Toggle OFF** "Booking Reminder"
3. **Klik "SIMPAN PENGATURAN"**
4. **Buat booking baru**
5. ✅ **Harusnya**: Tidak ada notifikasi booking
6. **Cek notification badge**: Tidak bertambah
7. **Buka Notification Screen**: Tidak ada notifikasi booking baru

### 2. Test Order Updates OFF

1. **Buka Notification Settings**
2. **Toggle OFF** "Order Updates"
3. **Save**
4. **Checkout order**
5. ✅ **Harusnya**: Tidak ada notifikasi order
6. **Badge tidak bertambah**

### 3. Test Promo OFF

1. **Toggle OFF** "Promo & Diskon"
2. **Save**
3. **(Simulasi) Trigger promo notification**
4. ✅ **Harusnya**: Tidak ada notifikasi promo

### 4. Test Push Notifications OFF (Master Switch)

1. **Toggle OFF** "Push Notifications"
2. **Dialog muncul**: "Nonaktifkan Semua Notifikasi?"
3. **Klik "Nonaktifkan"**
4. ✅ **Semua toggle lain** jadi disabled (grayed out)
5. **Buat booking/order**
6. ✅ **Tidak ada notifikasi sama sekali**
7. **Badge tetap 0**

### 5. Test Reset to Default

1. **Matikan beberapa settings**
2. **Klik "Reset ke Default"**
3. **Confirm**
4. ✅ **Semua settings** kembali ON
5. **Buat booking/order**
6. ✅ **Notifikasi muncul** kembali

### 6. Test Settings Persistence

1. **Ubah settings**
2. **Save**
3. **Keluar dari settings screen**
4. **Buka lagi settings screen**
5. ✅ **Settings masih sama** (tersimpan)

---

## 🎯 NOTIFICATION SETTINGS

### Settings Available:

| Setting | Description | Default | Affects |
|---------|-------------|---------|---------|
| **Push Notifications** | Master switch untuk semua notifikasi | ON | All notifications |
| **Email Notifications** | Notifikasi via email | ON | Email delivery |
| **Promo & Diskon** | Info promo dan penawaran | ON | Promo notifications |
| **Booking Reminder** | Pengingat jadwal booking | ON | Booking & reminder notifications |
| **Order Updates** | Update status pesanan | ON | Order notifications |

### Dependency Rules:

```
Push Notifications (Master)
    ├── Email Notifications (independent)
    ├── Promo & Diskon (dependent)
    ├── Booking Reminder (dependent)
    └── Order Updates (dependent)
```

**Rules:**
- If Push Notifications OFF → All notifications blocked
- If Booking Reminder OFF → Only booking/reminder notifications blocked
- If Order Updates OFF → Only order notifications blocked
- If Promo OFF → Only promo notifications blocked
- System notifications → Always enabled (cannot be disabled)

---

## 💡 NOTIFICATION BLOCKING LOGIC

### Notification Type Mapping:

| NotificationType | Controlled By Setting |
|------------------|----------------------|
| `booking` | Booking Reminder |
| `order` | Order Updates |
| `promo` | Promo & Diskon |
| `reminder` | Booking Reminder |
| `system` | Always enabled |

### Blocking Flow:

```dart
// When adding notification
void addNotification({required NotificationType type, ...}) {
  // Step 1: Check push notifications (master)
  if (!settings.pushNotifications) {
    return; // Block all
  }
  
  // Step 2: Check specific type
  switch (type) {
    case NotificationType.booking:
      if (!settings.bookingReminder) return; // Block
      break;
    case NotificationType.order:
      if (!settings.orderUpdates) return; // Block
      break;
    case NotificationType.promo:
      if (!settings.promoNotifications) return; // Block
      break;
    case NotificationType.system:
      // Always allow
      break;
  }
  
  // Step 3: Add notification
  _notifications.insert(0, notification);
  notifyListeners();
}
```

---

## 🎨 DESIGN SYSTEM

### Colors by Setting Type:

| Setting | Icon Color | Background |
|---------|-----------|------------|
| Push Notifications | Coffee Brown (#6F4E37) | Coffee Brown 15% |
| Email Notifications | Blue (#2196F3) | Blue 15% |
| Promo & Diskon | Orange (#FF9800) | Orange 15% |
| Booking Reminder | Coffee Brown (#6F4E37) | Coffee Brown 15% |
| Order Updates | Green (#4CAF50) | Green 15% |

### Icons:

| Setting | Icon |
|---------|------|
| Push Notifications | notifications_active |
| Email Notifications | email_outlined |
| Promo & Diskon | local_offer_outlined |
| Booking Reminder | event_available |
| Order Updates | shopping_bag_outlined |

---

## 📱 UI STATES

### 1. All Settings ON (Default)
```
✅ Push Notifications: ON
✅ Email Notifications: ON
✅ Promo & Diskon: ON
✅ Booking Reminder: ON
✅ Order Updates: ON
```

### 2. Push Notifications OFF
```
❌ Push Notifications: OFF
⚪ Email Notifications: DISABLED (grayed out)
⚪ Promo & Diskon: DISABLED (grayed out)
⚪ Booking Reminder: DISABLED (grayed out)
⚪ Order Updates: DISABLED (grayed out)
```

### 3. Selective Settings
```
✅ Push Notifications: ON
✅ Email Notifications: ON
❌ Promo & Diskon: OFF
✅ Booking Reminder: ON
❌ Order Updates: OFF
```

---

## 🔔 CONSOLE LOGS

### When Settings Changed:
```
🔔 Push Notifications: ON
📧 Email Notifications: ON
🏷️ Promo Notifications: OFF
📅 Booking Reminder: ON
🛍️ Order Updates: OFF
```

### When Notification Blocked:
```
🔕 Notification blocked by settings: Promo Spesial
🔕 Notification blocked by settings: Pesanan Berhasil
```

### When Notification Allowed:
```
🔔 Notification added: Booking Dikonfirmasi
```

---

## ✅ CHECKLIST

- [x] NotificationSettingsService created
- [x] NotificationSettingsScreen created
- [x] Settings synchronization implemented
- [x] Master switch (Push Notifications) implemented
- [x] Dependent settings (grayed out when master OFF)
- [x] Disable all confirmation dialog
- [x] Reset to default functionality
- [x] Save button
- [x] Integration with NotificationService
- [x] Notification blocking logic
- [x] Console logging
- [x] Provider setup in main.dart
- [x] Route added
- [x] Profile screen updated
- [ ] **NEXT: Test di Flutter app** ← SILAKAN TEST!

---

## 🚀 NEXT STEPS

### 1. Restart Flutter App
```bash
# Stop app (Ctrl+C)
flutter run -d chrome
```

### 2. Test Settings
- Buka Profile → Notifications
- Toggle beberapa settings
- Save
- Test dengan buat booking/order

### 3. Test Blocking
- Matikan Booking Reminder
- Buat booking
- Cek tidak ada notifikasi

### 4. Test Master Switch
- Matikan Push Notifications
- Confirm dialog
- Cek semua settings disabled
- Buat booking/order
- Cek tidak ada notifikasi sama sekali

---

## 📖 DOKUMENTASI TERKAIT

- `NOTIFICATION_SYSTEM.md` - Notification system overview
- `NOTIFICATION_SETTINGS_SYNC.md` - This file (Settings sync)
- `ERROR_FIX_NOTIFICATION.md` - Error fixes
- `USER_DATA_FIX.md` - User data fix

---

**Created**: 26 Mei 2026  
**Status**: ✅ Complete  
**Features**: Settings service, Settings screen, Synchronization, Blocking logic  
**Integration**: NotificationService, BookingService, OrderService  
**Ready**: ✅ Test di Flutter app

---

## 🎊 SELESAI!

Sistem pengaturan notifikasi sudah tersinkronisasi dengan notifikasi.

**Fitur:**
- ✅ Toggle settings untuk setiap jenis notifikasi
- ✅ Master switch (Push Notifications)
- ✅ Dependent settings (disabled when master OFF)
- ✅ Notification blocking berdasarkan settings
- ✅ Disable all confirmation dialog
- ✅ Reset to default
- ✅ Save & persist settings
- ✅ Console logging untuk debugging

**Silakan restart Flutter app dan test notification settings!** 🚀

