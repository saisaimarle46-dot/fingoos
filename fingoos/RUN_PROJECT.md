# 🚀 FINGOOS - How to Run the Project

## Prerequisites Check

Before starting, make sure you have:
- ✅ Python 3.8 or higher installed
- ✅ Node.js 14 or higher installed
- ✅ npm installed (comes with Node.js)

## Quick Start (Copy-Paste Commands)

### For Windows Users

#### Step 1: Open Command Prompt (cmd)

#### Step 2: Start Backend
```cmd
cd backend
pip install Flask Flask-CORS Werkzeug
python app.py
```

**Expected Output:**
```
Database initialized successfully!
Starting FINGOOS Backend Server...
Server running on http://localhost:5000
```

**✅ Keep this terminal running!**

#### Step 3: Open NEW Command Prompt

#### Step 4: Start Frontend
```cmd
cd frontend
npm install
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view fingoos-frontend in the browser.
Local: http://localhost:3000
```

**✅ Browser will open automatically!**

---

### For Mac/Linux Users

#### Step 1: Open Terminal

#### Step 2: Start Backend
```bash
cd backend
pip3 install Flask Flask-CORS Werkzeug
python3 app.py
```

**Expected Output:**
```
Database initialized successfully!
Starting FINGOOS Backend Server...
Server running on http://localhost:5000
```

**✅ Keep this terminal running!**

#### Step 3: Open NEW Terminal

#### Step 4: Start Frontend
```bash
cd frontend
npm install
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view fingoos-frontend in the browser.
Local: http://localhost:3000
```

**✅ Browser will open automatically!**

---

## What You Should See

### 1. Backend Terminal
```
Database initialized successfully!
Starting FINGOOS Backend Server...
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server.
 * Running on http://127.0.0.1:5000
```

### 2. Frontend Terminal
```
Compiled successfully!

You can now view fingoos-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

webpack compiled with 0 errors
```

### 3. Browser
- Login page should appear at http://localhost:3000
- Clean, modern interface with gradient background

---

## First Time Usage

### Create Your First Account

1. Click "Sign up here" on login page
2. Fill in the form:
   - **Name:** Your Name
   - **Email:** youremail@example.com
   - **Password:** yourpassword (min 6 characters)
   - **Confirm Password:** yourpassword
   - **Class:** Select any class (1-12)
   - **State:** Select any state
3. Click "Sign Up"
4. You'll be redirected to login page
5. Login with your credentials

### Explore Features

1. **Dashboard** - Overview of all features
2. **Study Materials** - View syllabus for your class and state
3. **AI Assistant** - Ask questions and get help
4. **Quiz** - Take interactive quizzes
5. **Progress** - Track your learning progress

---

## Troubleshooting

### Problem: "pip is not recognized"
**Solution:**
```bash
python -m pip install Flask Flask-CORS Werkzeug
```

### Problem: "npm is not recognized"
**Solution:**
- Reinstall Node.js from https://nodejs.org/
- Make sure to check "Add to PATH" during installation
- Restart your terminal

### Problem: "Port 5000 is already in use"
**Solution:**
1. Stop any other programs using port 5000
2. Or change port in `backend/app.py`:
```python
app.run(debug=True, port=5001)  # Change to 5001
```
3. Update API_URL in frontend components to `http://localhost:5001`

### Problem: "Port 3000 is already in use"
**Solution:**
- Terminal will ask: "Would you like to run the app on another port instead? (Y/n)"
- Type `Y` and press Enter
- App will run on port 3001

### Problem: Backend starts but frontend shows connection error
**Solution:**
1. Make sure backend is running (check terminal)
2. Verify backend URL is http://localhost:5000
3. Check if Flask-CORS is installed:
```bash
pip install Flask-CORS
```

### Problem: "Module not found" errors in frontend
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json  # Mac/Linux
# OR
rmdir /s node_modules & del package-lock.json  # Windows
npm install
npm start
```

---

## Stopping the Application

### Stop Backend
- Press `Ctrl + C` in backend terminal

### Stop Frontend
- Press `Ctrl + C` in frontend terminal
- Type `Y` when asked to confirm

---

## Running Again (After First Setup)

You don't need to install dependencies again!

### Quick Start Commands

**Terminal 1:**
```bash
cd backend
python app.py
```

**Terminal 2:**
```bash
cd frontend
npm start
```

That's it! 🎉

---

## Testing the Application

### Test Checklist

1. ✅ Signup with new account
2. ✅ Login with credentials
3. ✅ View dashboard
4. ✅ Click on Study Materials
5. ✅ Check if materials load for your state/class
6. ✅ Go to AI Assistant
7. ✅ Ask a question (e.g., "How do I study math?")
8. ✅ Go to Quiz
9. ✅ Select a subject
10. ✅ Answer all questions
11. ✅ Submit quiz
12. ✅ View score
13. ✅ Go to Progress
14. ✅ Check if quiz score appears
15. ✅ Logout

---

## Important URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** `backend/fingoos.db` (created automatically)

---

## Sample Test Accounts

After running the app, create these test accounts:

**Account 1:**
- Email: student1@test.com
- Password: test123
- Class: 10
- State: Tamil Nadu

**Account 2:**
- Email: student2@test.com
- Password: test123
- Class: 8
- State: Maharashtra

---

## Development Mode vs Production

### Current Setup (Development)
- Backend: Flask development server
- Frontend: React development server
- Database: SQLite file
- Perfect for: Testing, learning, college projects

### For Production (Future)
- Backend: Gunicorn/uWSGI
- Frontend: Build and deploy static files
- Database: PostgreSQL/MySQL
- Hosting: AWS, Heroku, Vercel, etc.

---

## File Locations

- **Backend Code:** `backend/app.py`
- **Frontend Code:** `frontend/src/`
- **Database:** `backend/fingoos.db` (auto-created)
- **Dependencies:** 
  - Backend: `backend/requirements.txt`
  - Frontend: `frontend/package.json`

---

## Need Help?

1. Check **SETUP_GUIDE.md** for detailed installation
2. Check **VIVA_QUESTIONS.md** for understanding concepts
3. Check **QUICK_REFERENCE.md** for quick info
4. Check **README.md** for complete documentation

---

## Success Indicators

✅ Backend terminal shows "Server running on http://localhost:5000"
✅ Frontend terminal shows "Compiled successfully!"
✅ Browser opens automatically to http://localhost:3000
✅ Login page displays with gradient background
✅ Can create account and login
✅ All features work without errors

---

## Common First-Time Mistakes

❌ Not installing dependencies (`pip install` / `npm install`)
❌ Not running backend before frontend
❌ Closing terminal windows (both must stay open)
❌ Using wrong Python command (use `python3` on Mac/Linux)
❌ Not being in correct directory

✅ Install all dependencies first
✅ Start backend, then frontend
✅ Keep both terminals running
✅ Use correct Python command for your OS
✅ Navigate to correct folders

---

## Ready to Start?

1. Open 2 terminal windows
2. Run backend in terminal 1
3. Run frontend in terminal 2
4. Browser opens automatically
5. Create account and explore!

**Happy Learning! 🎓**

---

**Last Updated:** 2024
**Project:** FINGOOS - Smart Class & AI Learning Platform
