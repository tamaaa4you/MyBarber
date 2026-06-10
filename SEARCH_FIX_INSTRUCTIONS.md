# Instruksi Memperbaiki Fitur Search

## Masalah
Fitur search products belum bisa digunakan setelah implementasi.

## Solusi yang Sudah Dilakukan

### 1. Perbaikan Error Kompilasi
✅ Menghapus referensi ke field `brand` yang tidak ada di ProductModel
✅ Search sekarang hanya menggunakan `name` dan `category`

### 2. Clean Build
✅ Menjalankan `flutter clean` untuk menghapus cache

## Langkah-langkah untuk Menjalankan

### Step 1: Clean Build (Sudah Dilakukan)
```bash
flutter clean
```

### Step 2: Get Dependencies
```bash
flutter pub get
```

### Step 3: Run Application
```bash
flutter run -d chrome
```

### Step 4: Test Search Feature
1. Buka aplikasi di browser
2. Scroll ke bagian "SHOP PRODUCTS"
3. Klik icon search (🔍) di sebelah kanan judul "SHOP PRODUCTS"
4. Ketik query pencarian (contoh: "pomade", "shave", "oil")
5. Hasil akan muncul dalam grid 2 kolom

## Troubleshooting

### Jika Search Button Tidak Muncul
**Kemungkinan Penyebab:**
- Hot reload tidak menerapkan perubahan
- Cache belum dibersihkan

**Solusi:**
1. Stop aplikasi (Ctrl+C)
2. Jalankan `flutter clean`
3. Jalankan `flutter pub get`
4. Jalankan `flutter run -d chrome` lagi

### Jika Search Screen Tidak Terbuka
**Kemungkinan Penyebab:**
- Method `_showProductSearch()` tidak terpanggil
- ProductSearchDelegate tidak terdaftar

**Solusi:**
1. Periksa console browser untuk error JavaScript
2. Restart aplikasi dengan hot restart (Shift+R)

### Jika Search Tidak Menampilkan Hasil
**Kemungkinan Penyebab:**
- Query tidak cocok dengan nama atau kategori produk
- Data produk tidak ter-load

**Solusi:**
1. Coba query yang pasti ada: "pomade", "shave", "oil"
2. Periksa AppData.products di barber_model.dart

## Verifikasi Implementasi

### File yang Dimodifikasi
1. ✅ `lib/screens/home_screen.dart`
   - Line ~520: Added search button in `_buildShopSection()`
   - Line ~570: Added `_showProductSearch()` method
   - Line ~1433: Added `_ProductSearchDelegate` class
   - Line ~1600: Added `_ProductSearchCard` widget

### Kode Search Button
```dart
// Di dalam _buildShopSection(), setelah title
GestureDetector(
  onTap: () => _showProductSearch(),
  child: Container(
    width: 40,
    height: 40,
    decoration: BoxDecoration(
      color: AppColors.primary.withOpacity(0.15),
      borderRadius: BorderRadius.circular(10),
      border: Border.all(color: AppColors.primary.withOpacity(0.3)),
    ),
    child: const Icon(
      Icons.search,
      color: AppColors.primary,
      size: 20,
    ),
  ),
),
```

### Kode Search Method
```dart
void _showProductSearch() {
  showSearch(context: context, delegate: _ProductSearchDelegate());
}
```

### Kode Search Delegate
```dart
class _ProductSearchDelegate extends SearchDelegate<String> {
  @override
  Widget buildResults(BuildContext context) => _buildSearchResults();

  @override
  Widget buildSuggestions(BuildContext context) => _buildSearchResults();

  Widget _buildSearchResults() {
    final results = AppData.products
        .where((p) =>
            p.name.toLowerCase().contains(query.toLowerCase()) ||
            p.category.toLowerCase().contains(query.toLowerCase()))
        .toList();
    
    // Display results...
  }
}
```

## Testing Checklist

Setelah aplikasi berjalan, test hal-hal berikut:

### Visual Testing
- [ ] Search button (🔍) muncul di sebelah "SHOP PRODUCTS"
- [ ] Search button memiliki warna coffee brown
- [ ] Search button memiliki border dan background transparan

### Functional Testing
- [ ] Klik search button membuka search screen
- [ ] Search screen menampilkan "Cari produk..." placeholder
- [ ] Ketik query menampilkan hasil real-time
- [ ] Clear button (×) menghapus query
- [ ] Back button (←) menutup search screen

### Search Testing
- [ ] Search "pomade" menemukan produk pomade
- [ ] Search "shave" menemukan produk shaving
- [ ] Search "oil" menemukan produk oil
- [ ] Search "xyz" menampilkan "Produk tidak ditemukan"
- [ ] Empty query menampilkan empty state

### UI Testing
- [ ] Hasil ditampilkan dalam grid 2 kolom
- [ ] Product cards menampilkan image, nama, kategori, harga
- [ ] Sale badge muncul untuk produk diskon
- [ ] Featured badge muncul untuk produk featured
- [ ] Tap product card menampilkan snackbar

## Expected Behavior

### Empty State
```
┌─────────────────────────────────────┐
│  [←]  Cari produk...            [×] │
├─────────────────────────────────────┤
│                                     │
│              🔍                     │
│                                     │
│       Cari produk grooming          │
│  Pomade, Shave, Hair Care, dan lain │
│                                     │
└─────────────────────────────────────┘
```

### Results State
```
┌─────────────────────────────────────┐
│  [←]  pomade                    [×] │
├─────────────────────────────────────┤
│  5 produk ditemukan                 │
├─────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐        │
│  │  IMAGE   │  │  IMAGE   │        │
│  │ Pomade   │  │ Pomade   │        │
│  │ Rp 80K   │  │ Rp 95K   │        │
│  └──────────┘  └──────────┘        │
└─────────────────────────────────────┘
```

### No Results State
```
┌─────────────────────────────────────┐
│  [←]  xyz                       [×] │
├─────────────────────────────────────┤
│                                     │
│              🚫                     │
│                                     │
│      Produk tidak ditemukan         │
│        Coba kata kunci lain         │
│                                     │
└─────────────────────────────────────┘
```

## Jika Masih Belum Berfungsi

### Periksa Console Browser
1. Buka Developer Tools (F12)
2. Lihat tab Console untuk error JavaScript
3. Screenshot error dan kirim ke developer

### Periksa Flutter Console
1. Lihat terminal tempat `flutter run` berjalan
2. Cari error message berwarna merah
3. Copy error message lengkap

### Periksa Hot Reload
1. Coba hot restart: tekan `R` di terminal
2. Jika tidak berhasil, stop dan run ulang
3. Pastikan tidak ada error kompilasi

## Contact

Jika masih ada masalah, berikan informasi berikut:
1. Error message lengkap dari terminal
2. Error message dari browser console (F12)
3. Screenshot aplikasi
4. Versi Flutter (`flutter --version`)

---

**Status:** Implementasi Complete, Menunggu Testing
**Date:** May 20, 2026
