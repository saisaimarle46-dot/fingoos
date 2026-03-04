# 🚀 FINGOOS - Windows Quick Start

## ✅ What I've Created For You

I've created **easy-to-use batch files** that do everything automatically!

### **Batch Files Created:**

1. **SETUP_NGROK.bat** - Configure ngrok (run once)
2. **START_BACKEND.bat** - Start Flask server
3. **START_FRONTEND.bat** - Start React app
4. **START_NGROK_BACKEND.bat** - Create backend public URL
5. **START_NGROK_FRONTEND.bat** - Create frontend public URL

---

## 📋 Step-by-Step Instructions

### **Step 1: Install Software** (One-time setup)

#### Install Python:
1. Go to: https://www.python.org/downloads/
2. Download Python 3.8 or higher
3. **IMPORTANT:** Check "Add Python to PATH" during installation
4. Click "Install Now"

#### Install Node.js:
1. Go to: https://nodejs.org/
2. Download LTS version
3. Install with default settings

#### Install ngrok:
1. Go to: https://ngrok.com/download
2. Download for Windows
3. Extract the ZIP file
4. Copy `ngrok.exe` to your FINGOOS folder

---

### **Step 2: Setup ngrok** (One-time setup)

1. Go to: https://dashboard.ngrok.com/signup
2. Sign up (free, no credit card)
3. Go to: https://dashboard.ngrok.com/get-started/your-authtoken
4. Copy your authtoken
5. **Double-click:** `SETUP_NGROK.bat`
6. Paste your authtoken when prompted
7. Press Enter

---

### **Step 3: Start Everything** (Every time you want to demo)

**Open 4 Command Prompt windows and run these in order:**

#### Window 1 - Backend:
1. **Double-click:** `START_BACKEND.bat`
2. Wait for: "Server running on http://localhost:5000"
3. **Keep this window open!**

#### Window 2 - Frontend:
1. **Double-click:** `START_FRONTEND.bat`
2. Wait for browser to open automatically
3. **Keep this window open!**

#### Window 3 - Backend Public URL:
1. **Double-click:** `START_NGROK_BACKEND.bat`
2. **COPY the HTTPS URL** (e.g., `https://abc123.ngrok.io`)
3. **Keep this window open!**

#### Window 4 - Frontend Public URL:
1. **Double-click:** `START_NGROK_FRONTEND.bat`
2. **COPY the HTTPS URL** (e.g., `https://xyz456.ngrok.io`)
3. **This is your PUBLIC URL!** 🎉
4. **Keep this window open!**

---

### **Step 4: Update Frontend** (Every time backend URL changes)

1. Open these 7 files in Notepad or VS Code:
   - `frontend/src/components/Signup.js`
   - `frontend/src/components/Login.js`
   - `frontend/src/components/Dashboard.js`
   - `frontend/src/components/StudyMaterials.js`
   - `frontend/src/components/AI.js`
   - `frontend/src/components/Quiz.js`
   - `frontend/src/components/Progress.js`

2. Find this line in each file:
```javascript
const API_URL = 'http://localhost:5000';
```

3. Replace with your backend ngrok URL:
```javascript
const API_URL = 'https://abc123.ngrok.io';  // Use YOUR URL from Step 3
```

4. Save all files
5. Refresh your browser

---

## 🎉 DONE! Share Your Public URL!

**Your app is now live at:**
```
https://xyz456.ngrok.io
```

**Share this URL with anyone!** 🌍

---

## ⚠️ Important Notes

- **Keep all 4 windows open** during your demo
- **URLs change** each time you restart ngrok
- **Free tier:** 2-hour session limit
- **Before demo:** Start everything 10 minutes early

---

## 🆘 Troubleshooting

### "python is not recognized"
- Reinstall Python
- Check "Add Python to PATH"
- Restart Command Prompt

### "npm is not recognized"
- Reinstall Node.js
- Restart Command Prompt

### "ngrok is not recognized"
- Make sure ngrok.exe is in your FINGOOS folder
- Or add ngrok to Windows PATH

### Backend won't start
```cmd
cd backend
pip install Flask Flask-CORS Werkzeug
python app.py
```

### Frontend won't start
```cmd
cd frontend
npm install
npm start
```

---

## 📱 What You Get

✅ **Local URLs:**
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

✅ **Public URLs:**
- Backend: https://abc123.ngrok.io
- Frontend: https://xyz456.ngrok.io

✅ **Features:**
- Works on any device
- HTTPS security
- Accessible worldwide
- Perfect for demos

---

## 🎓 For Demo/Viva

**10 minutes before:**
1. Run all 4 batch files
2. Get your ngrok URLs
3. Update frontend with backend URL
4. Test everything works

**During demo:**
1. Share frontend ngrok URL
2. Show it works from any device
3. Demonstrate all features

---

## 📞 Need More Help?

See these files:
- **INSTRUCTIONS.txt** - Detailed instructions
- **NGROK_QUICK_START.md** - Quick reference
- **NGROK_SETUP.md** - Complete guide

---

**Everything is ready! Just follow the steps above!** ✅

**Made with ❤️ for Students**
