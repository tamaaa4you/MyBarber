# Global Cart State Implementation - MyBarber App

## 📋 Overview
Implementasi sistem global cart state menggunakan Provider pattern untuk mengelola keranjang belanja yang persisten di seluruh aplikasi.

## 🎯 Fitur Utama

### ✅ Fitur yang Diimplementasikan:
1. **Global Cart State** - Cart tersimpan di seluruh aplikasi menggunakan Provider
2. **Persistent Navigation** - State halaman tidak reset saat pindah tab (menggunakan IndexedStack)
3. **Bottom Cart Bar** - Bar keranjang muncul otomatis saat ada item, hilang saat kosong
4. **Cart Screen** - Halaman keranjang lengkap dengan checkout
5. **Real-time Updates** - Semua perubahan cart langsung terlihat di semua screen
6. **Order Integration** - Checkout otomatis tersimpan ke OrderService

## 📁 File Structure

```
lib/
├── providers/
│   └── cart_provider.dart          # Global cart state management
├── widgets/
│   └── bottom_cart_bar.dart        # Bottom cart bar widget
├── screens/
│   ├── main_screen.dart            # Main layout dengan IndexedStack
│   ├── cart_screen.dart            # Full cart view dengan checkout
│   └── shop_screen.dart            # Updated untuk menggunakan CartProvider
└── main.dart                       # Provider wrapper setup
```

## 🔧 Implementasi Detail

### 1. CartProvider (`lib/providers/cart_provider.dart`)

**Class: CartItem**
```dart
class CartItem {
  final ProductModel product;
  int quantity;
  double get subtotal => product.price * quantity;
}
```

**Class: CartProvider extends ChangeNotifier**

**Properties:**
- `Map<String, CartItem> _items` - Menyimpan cart items dengan product ID sebagai key
- `int totalItems` - Total jumlah item di cart
- `double totalPrice` - Total harga semua item
- `bool isEmpty` - Cek apakah cart kosong
- `List<CartItem> cartItems` - List semua cart items

**Methods:**
- `addItem(ProductModel product)` - Tambah item atau increment quantity
- `removeItem(String productId)` - Kurangi quantity atau hapus jika quantity = 1
- `deleteItem(String productId)` - Hapus item langsung dari cart
- `updateQuantity(String productId, int quantity)` - Update quantity item
- `clearCart()` - Kosongkan semua cart
- `formatPrice(double price)` - Format harga dengan separator titik

### 2. BottomCartBar (`lib/widgets/bottom_cart_bar.dart`)

**Fitur:**
- Otomatis muncul saat cart tidak kosong
- Otomatis hilang saat cart kosong
- Menampilkan: jumlah item, total harga, tombol "Lihat"
- Badge counter pada icon cart
- Navigasi ke CartScreen saat tombol "Lihat" diklik

**Design:**
- Background: `AppColors.cardBackground`
- Primary color: `AppColors.primary` (Coffee brown)
- Shadow untuk depth
- SafeArea untuk notch handling

### 3. MainScreen (`lib/screens/main_screen.dart`)

**Struktur:**
```dart
Scaffold
└── Stack
    ├── IndexedStack (preserves state)
    │   ├── HomeScreen
    │   ├── ShopScreen
    │   └── ProfileScreen
    ├── BottomCartBar (positioned above navbar)
    └── BottomNavigationBar
```

**Keunggulan IndexedStack:**
- State halaman tidak reset saat pindah tab
- Scroll position tetap tersimpan
- Form input tidak hilang
- Performa lebih baik (widget tidak rebuild)

### 4. CartScreen (`lib/screens/cart_screen.dart`)

**Sections:**

**Empty State:**
- Icon keranjang kosong
- Pesan "Keranjang Kosong"
- Tombol "Mulai Belanja"

**Cart Items:**
- List semua produk di cart
- Gambar produk, nama, kategori, harga
- Quantity controls (+/-)
- Tombol delete per item
- Tombol "Hapus Semua" di app bar

**Checkout Section:**
- Subtotal dengan jumlah item
- Ongkir (Gratis)
- Total harga
- Tombol "Checkout"

**Checkout Flow:**
1. Prepare order items dari cart
2. Save ke OrderService
3. Clear cart
4. Show success dialog
5. Navigate back

### 5. ShopScreen Updates (`lib/screens/shop_screen.dart`)

**Perubahan:**
- ❌ Removed: `List<Map<String, dynamic>> _cartItems` (local cart)
- ❌ Removed: `_showCart()` modal bottom sheet
- ❌ Removed: `_showCheckoutSuccess()` local method
- ✅ Added: `Provider.of<CartProvider>` untuk add item
- ✅ Added: Navigation ke CartScreen
- ✅ Added: Consumer<CartProvider> untuk cart badge
- ✅ Added: Extra bottom padding (100px) untuk cart bar

**Add to Cart Flow:**
```dart
void _addToCart(ProductModel product) {
  // Add to global cart
  Provider.of<CartProvider>(context, listen: false).addItem(product);
  
  // Show SnackBar
  ScaffoldMessenger.of(context).showSnackBar(...);
}
```

### 6. Main.dart Setup (`lib/main.dart`)

**Provider Wrapper:**
```dart
class MyBarberApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (context) => CartProvider(),
      child: MaterialApp(...),
    );
  }
}
```

**Routes:**
- `/home` → MainScreen (bukan MainNavScreen lagi)
- `/cart` → CartScreen (route baru)

## 🎨 Design System

**Colors:**
- Primary: `#6F4E37` (Coffee brown)
- Background: `#FAF7F2` (Warm white)
- Card: `#FFFFFF` (Pure white)
- Text Primary: `#2B2B2B` (Dark gray)
- Success: `#4CAF50` (Green)
- Error: `#E57373` (Soft red)

**Typography:**
- Font: Google Fonts Poppins
- Cart title: 18px, w600
- Item name: 14px, w600
- Price: 15px-20px, w700
- Badge: 10px, w700

**Spacing:**
- Cart bar height: ~80px
- Bottom navbar: 56px
- Cart bar position: 56px from bottom
- Padding: 12-20px

## 🔄 Data Flow

```
User Action (Add to Cart)
    ↓
CartProvider.addItem()
    ↓
notifyListeners()
    ↓
Consumer<CartProvider> rebuilds
    ↓
UI Updates:
  - Shop screen cart badge
  - Bottom cart bar appears
  - Cart screen updates
```

## 📱 User Experience

### Skenario 1: Tambah Item dari Shop
1. User klik tombol "+" pada product card
2. Item ditambahkan ke CartProvider
3. SnackBar muncul: "Produk ditambahkan ke keranjang"
4. Bottom cart bar muncul dengan badge counter
5. User bisa klik "Lihat" di SnackBar atau cart bar

### Skenario 2: Navigasi Antar Tab
1. User di Shop screen, tambah 3 item ke cart
2. Bottom cart bar muncul menampilkan "3 Items"
3. User pindah ke Home tab
4. Bottom cart bar tetap terlihat (cart persisten)
5. User pindah ke Profile tab
6. Bottom cart bar masih terlihat
7. User kembali ke Shop tab
8. Scroll position dan state tetap tersimpan (IndexedStack)

### Skenario 3: Checkout
1. User klik "Lihat" di bottom cart bar
2. CartScreen terbuka dengan list semua item
3. User bisa adjust quantity atau delete item
4. User klik "Checkout"
5. Order tersimpan ke OrderService
6. Cart dikosongkan
7. Success dialog muncul
8. User kembali ke shop
9. Bottom cart bar hilang (cart kosong)

## 🧪 Testing Checklist

- [x] ✅ Add item dari shop → cart badge update
- [x] ✅ Bottom cart bar muncul saat ada item
- [x] ✅ Bottom cart bar hilang saat cart kosong
- [x] ✅ Pindah tab → cart tetap persisten
- [x] ✅ Pindah tab → scroll position tersimpan
- [x] ✅ Klik cart icon → buka CartScreen
- [x] ✅ Klik "Lihat" di cart bar → buka CartScreen
- [x] ✅ Adjust quantity di CartScreen → update total
- [x] ✅ Delete item di CartScreen → update cart
- [x] ✅ Checkout → save ke OrderService
- [x] ✅ Checkout → clear cart
- [x] ✅ Checkout → show success dialog

## 📦 Dependencies

```yaml
dependencies:
  provider: ^6.1.1  # State management
  google_fonts: ^6.1.0
  flutter:
    sdk: flutter
```

## 🚀 Build Status

✅ **Compilation:** Success  
✅ **APK Build:** Success  
✅ **Provider Setup:** Complete  
✅ **Cart Integration:** Complete  
✅ **UI Implementation:** Complete  

## 📝 Notes

### Keunggulan Implementasi:
1. **Separation of Concerns** - Cart logic terpisah dari UI
2. **Reusability** - CartProvider bisa digunakan di screen manapun
3. **Performance** - IndexedStack mencegah rebuild tidak perlu
4. **User Experience** - Cart persisten, state tersimpan
5. **Maintainability** - Code terstruktur dan mudah di-maintain

### Potential Improvements:
1. **Persistent Storage** - Save cart ke SharedPreferences/SQLite
2. **Cart Expiry** - Auto-clear cart setelah X hari
3. **Favorites** - Tambah fitur favorite products
4. **Cart Sync** - Sync cart dengan backend API
5. **Promo Codes** - Tambah fitur kode promo/diskon
6. **Stock Check** - Validasi stock sebelum checkout

## 🎓 Learning Points

### Provider Pattern:
- `ChangeNotifier` untuk state management
- `notifyListeners()` untuk trigger rebuild
- `Consumer<T>` untuk listen changes
- `Provider.of<T>(context, listen: false)` untuk one-time access

### Flutter Best Practices:
- IndexedStack untuk preserve state
- SafeArea untuk notch handling
- Stack + Positioned untuk overlay widgets
- DraggableScrollableSheet untuk modal
- ScaffoldMessenger untuk SnackBar

---

**Implementation Date:** May 25, 2026  
**Status:** ✅ Complete & Production Ready  
**Developer:** Kiro AI Assistant
