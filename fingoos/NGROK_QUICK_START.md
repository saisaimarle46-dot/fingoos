# ⚡ ngrok - Get Public URL in 5 Minutes!

## 🚀 SUPER QUICK GUIDE

### Step 1: Install ngrok (1 min)
**Download:** https://ngrok.com/download

**Windows:** Extract ZIP, done!
**Mac:** `brew install ngrok`

### Step 2: Setup Account (1 min)
1. Sign up: https://dashboard.ngrok.com/signup
2. Get authtoken: https://dashboard.ngrok.com/get-started/your-authtoken
3. Run: `ngrok config add-authtoken YOUR_TOKEN`

### Step 3: Start Your App (1 min)
```bash
# Terminal 1
cd backend
python app.py

# Terminal 2
cd frontend
npm start
```

### Step 4: Create Public URLs (2 min)
```bash
# Terminal 3 - Backend
ngrok http 5000
# Copy URL: https://abc123.ngrok.io

# Terminal 4 - Frontend
ngrok http 3000
# Copy URL: https://xyz456.ngrok.io
```

### Step 5: Update Frontend (1 min)
In all 7 component files, change:
```javascript
const API_URL = 'https://abc123.ngrok.io';  // Your backend ngrok URL
```

## 🎉 DONE!

**Share this URL:**
```
https://xyz456.ngrok.io
```

**Anyone can access it!** 🌍

---

## 📋 4 TERMINALS NEEDED

```
Terminal 1: python app.py          (Backend)
Terminal 2: npm start               (Frontend)
Terminal 3: ngrok http 5000         (Backend Tunnel)
Terminal 4: ngrok http 3000         (Frontend Tunnel)
```

**Keep all running during demo!**

---

## ⚠️ IMPORTANT

- URLs change each time you restart ngrok
- Free tier: 2-hour session limit
- Keep terminals open
- Update frontend with new backend URL each time

---

## 💡 FOR DEMO

1. Start all 4 terminals
2. Get ngrok URLs
3. Update frontend
4. Share frontend URL
5. Demo all features!

---

**Total Time: 5 minutes**
**Cost: FREE**
**Perfect for: Quick demos, viva, testing**

**Full guide:** See `NGROK_SETUP.md`
