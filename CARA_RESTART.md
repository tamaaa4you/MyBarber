# 🔄 CARA RESTART APPS

## Masalah Sekarang
App customer masih akses **localhost:3000** tapi backend di **localhost:3001**.

Ini karena app yang running adalah **versi lama**.

---

## ✅ Yang Harus Dilakukan:

### 1. STOP Flutter App
```bash
# Di terminal Flutter:
Tekan: Ctrl + C

# Tunggu sampai app benar-benar stop
```

### 2. (Optional) Restart Backend
```bash
# Di terminal backend:
Ctrl + C

cd backend
npm start

# Tunggu sampai muncul:
# ✅ Server running on port 3001
```

### 3. START Flutter App Lagi
```bash
# Full restart (BUKAN hot reload!)
flutter run
```

---

## ✅ Cek Berhasil Atau Tidak

### Di Console Flutter:
Harusnya muncul:
```
📡 GET Request: http://localhost:3001/api/barbers
                                ^^^^
                                3001 = BENAR! ✅
```

Kalau masih `3000` = App belum di-restart dengan benar ❌

### Di Customer App:
- Home screen load barbers & products
- Tidak ada error "connection refused"
- Pull down untuk refresh berfungsi

### Di Admin Panel:
```
http://localhost:3001/admin/
```
- Services menu bisa diakses
- Barbers & Products muncul

---

## 🚨 Hot Reload Tidak Cukup!

**Hot Reload (⚡):**
- Hanya reload UI
- TIDAK reload configuration
- TIDAK reload constant values

**Full Restart:**
- Reload semua code
- Apply config changes
- Clear cache

**Untuk ganti port: HARUS full restart!**

---

## Langkah-Langkah Simple:

1. **Stop** Flutter (Ctrl+C)
2. **Start** lagi (flutter run)
3. **Test** di app

**That's it!** 🎉

---

## Test Checklist:

- [ ] Backend running port 3001
- [ ] Flutter app di-stop
- [ ] Flutter app di-start lagi
- [ ] Console show port 3001
- [ ] App load data successfully
- [ ] Admin panel accessible

**Restart sekarang dan test lagi!** 🚀
