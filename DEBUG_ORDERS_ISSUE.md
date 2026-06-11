# DEBUG: Orders Showing Rp 0

## Current Status
- ✅ Database is correct (products with integer IDs, orders with proper total_amount)
- ✅ Backend code is fixed (parseFloat conversion)
- ✅ Flutter code has debug logging
- ❌ Still showing Rp 0 in UI

## Step-by-Step Debugging

### 1. RESTART BACKEND SERVER

**Terminal 1 (Backend):**
```bash
# Stop current server with Ctrl+C
cd D:\MyBarber\backend
npm run dev
```

**Expected output:**
```
✅ Database connected successfully
🚀 Server running on port 3000
```

**Keep this terminal open to see logs!**

### 2. RESTART FLUTTER APP

**Terminal 2 (Flutter):**
```bash
# Press 'R' for hot restart
R

# Or restart completely:
flutter run
```

### 3. TEST AND CHECK LOGS

**In Flutter App:**
1. Go to Profile tab
2. Click "My Orders"
3. Check if orders show price

**Watch Terminal 1 (Backend logs):**
You should see:
```
📡 Fetching orders for user ID: 1
✅ Found 3 orders for user 1
   Order 3: total_amount = '142000.00' (string)
   Converted to: 142000 (number)
📤 Sending response with 3 orders
   First order total_amount: 142000 (number)
```

**Watch Terminal 2 (Flutter logs):**
You should see:
```
📦 Get Orders Response: {...}
   Debug marker: BACKEND_CODE_UPDATED_V2
✅ Fetched 3 orders
   First order full data: {...}
   First order total_amount: 142000 (type: int)
📦 Order data: {...}
   total_amount: 142000 (type: int)
   parsed amount: 142000.0
```

### 4. ANALYZE RESULTS

**If you see "BACKEND_CODE_UPDATED_V2":**
✅ Backend code is running the new version

**If total_amount is still 0 or string:**
❌ There's an issue with data conversion

**If Flutter shows type: String instead of int:**
❌ Backend is sending string, check backend logs

## Troubleshooting

### Issue: Backend not restarting
**Solution:**
```bash
# Kill all node processes
taskkill /F /IM node.exe
# Start again
cd D:\MyBarber\backend
npm run dev
```

### Issue: Flutter not getting new data
**Solution:**
```bash
# Full restart
flutter clean
flutter run
```

### Issue: Still showing Rp 0
**Check:**
1. Is backend marker showing? (_debug: BACKEND_CODE_UPDATED_V2)
2. What is total_amount type in Flutter logs?
3. What is total_amount value in Flutter logs?

## Quick Test Query

Run this in backend folder to verify database:
```bash
node -e "const {sequelize} = require('./config/database'); sequelize.authenticate().then(() => sequelize.query('SELECT id, order_number, total_amount FROM orders ORDER BY id DESC LIMIT 3')).then(([r]) => console.table(r)).then(() => process.exit())"
```

Expected:
```
┌─────────┬────┬───────────────┬──────────────┐
│ (index) │ id │ order_number  │ total_amount │
├─────────┼────┼───────────────┼──────────────┤
│    0    │ 3  │ 'ORD-0232311' │ '142000.00'  │
│    1    │ 2  │ 'ORD-9368571' │ '95000.00'   │
│    2    │ 1  │ 'ORD-8941337' │ '142000.00'  │
└─────────┴────┴───────────────┴──────────────┘
```

## Next Steps

After restart, share:
1. Backend terminal logs when you open My Orders
2. Flutter terminal logs when you open My Orders
3. Screenshot of My Orders screen

This will help identify exactly where the issue is.
