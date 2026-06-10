# 🔧 Port Conflict Fix

## Masalah: EADDRINUSE Port 3001

### Gejala
```
Error: listen EADDRINUSE: address already in use :::3001
```

### Penyebab
Port 3001 masih digunakan oleh process Node.js sebelumnya yang tidak ter-terminate dengan benar.

---

## ✅ Solusi Otomatis (Recommended)

Script `kill-port.js` sudah ditambahkan dan akan otomatis berjalan setiap kali Anda menjalankan `npm run dev`.

### Cara Kerja:
```bash
npm run dev
# 1. Jalankan kill-port.js (predev script)
# 2. Kill semua process di port 3001
# 3. Start nodemon server.js
```

**Tidak perlu action manual lagi!** 🎉

---

## 🔧 Solusi Manual (Jika Diperlukan)

### Windows

#### Option 1: Kill Specific Process
```bash
# 1. Find process using port 3001
netstat -ano | findstr :3001

# 2. Kill process by PID
taskkill /PID <PID> /F

# Example:
# netstat -ano | findstr :3001
#   TCP    0.0.0.0:3001    LISTENING    19552
# taskkill /PID 19552 /F
```

#### Option 2: Kill All Node Processes
```bash
# PowerShell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# CMD
taskkill /IM node.exe /F
```

#### Option 3: Use Script
```bash
node kill-port.js
```

---

## 🚀 Testing

### Test Automatic Fix
```bash
# Start server
npm run dev

# Should see:
# 🔍 Checking if port 3001 is in use...
# ✅ Port 3001 is free
# OR
# ⚠️  Found 1 process(es) using port 3001
#    Killing PID 12345...
#    ✅ Killed PID 12345
# ✅ Port 3001 is now free
# 🚀 Server running on port 3001
```

---

## 📝 Files Added

1. **kill-port.js** - Script to kill process using port 3001
2. **package.json** - Updated with `predev` script
3. **PORT_CONFLICT_FIX.md** - This documentation

---

## 💡 Prevention Tips

### 1. Always Stop Server Properly
```bash
# Use Ctrl+C to stop server
# Don't close terminal directly
```

### 2. Use Nodemon
```bash
# Nodemon auto-restarts on file changes
# No need to manually stop/start
npm run dev
```

### 3. Check Running Processes
```bash
# Before starting server
netstat -ano | findstr :3001

# Should return nothing if port is free
```

---

## 🐛 Troubleshooting

### Script Doesn't Work?

**Check if kill-port.js exists:**
```bash
ls kill-port.js
```

**Run script manually:**
```bash
node kill-port.js
```

**Check package.json:**
```json
{
  "scripts": {
    "predev": "node kill-port.js",
    "dev": "nodemon server.js"
  }
}
```

### Port Still In Use?

**Wait for TIME_WAIT to clear:**
```bash
# TIME_WAIT connections clear automatically in 30-120 seconds
# Just wait a moment and try again
```

**Use different port temporarily:**
```bash
# In .env
PORT=3002

# Then start server
npm run dev
```

### Multiple Node Processes?

**Kill all Node processes:**
```bash
# PowerShell
Get-Process node | Stop-Process -Force

# CMD
taskkill /IM node.exe /F
```

---

## ✅ Verification

### Check Port is Free
```bash
netstat -ano | findstr :3001
# Should return nothing or only TIME_WAIT
```

### Check Server is Running
```bash
curl http://localhost:3001/api/auth/login
# Should return response (not connection refused)
```

---

## 📚 Related Files

- `kill-port.js` - Port cleanup script
- `package.json` - NPM scripts configuration
- `server.js` - Main server file
- `.env` - Port configuration

---

**Status:** ✅ Fixed with automatic solution  
**Date:** 30 Mei 2026  
**Solution:** Automatic port cleanup before server start
