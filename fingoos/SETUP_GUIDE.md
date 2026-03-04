# FINGOOS - Complete Setup Guide

## Step-by-Step Installation Instructions

### Step 1: Install Prerequisites

#### Install Python
1. Download Python 3.8+ from https://www.python.org/downloads/
2. During installation, check "Add Python to PATH"
3. Verify installation:
```bash
python --version
```

#### Install Node.js
1. Download Node.js 14+ from https://nodejs.org/
2. Install with default settings
3. Verify installation:
```bash
node --version
npm --version
```

### Step 2: Setup Backend

1. Open Command Prompt or Terminal
2. Navigate to backend folder:
```bash
cd backend
```

3. Install Python dependencies:
```bash
pip install Flask==2.3.0 Flask-CORS==4.0.0 Werkzeug==2.3.0
```

Or use requirements.txt:
```bash
pip install -r requirements.txt
```

4. Start the backend server:
```bash
python app.py
```

You should see:
```
Database initialized successfully!
Starting FINGOOS Backend Server...
Server running on http://localhost:5000
```

### Step 3: Setup Frontend

1. Open a NEW Command Prompt/Terminal window
2. Navigate to frontend folder:
```bash
cd frontend
```

3. Install Node dependencies:
```bash
npm install
```

This will install:
- React
- React Router
- Axios
- React Scripts

4. Start the frontend server:
```bash
npm start
```

The browser will automatically open at http://localhost:3000

### Step 4: Test the Application

1. You should see the Login page
2. Click "Sign up here" to create an account
3. Fill in the registration form:
   - Name: Test Student
   - Email: test@example.com
   - Password: test123
   - Class: 10
   - State: Tamil Nadu
4. Click "Sign Up"
5. Login with your credentials
6. Explore all features!

## Troubleshooting

### Backend Issues

**Error: Module not found**
```bash
pip install Flask Flask-CORS Werkzeug
```

**Port 5000 already in use**
- Change port in app.py: `app.run(debug=True, port=5001)`
- Update API_URL in frontend components

### Frontend Issues

**Error: npm not found**
- Reinstall Node.js
- Restart terminal

**Port 3000 already in use**
- The app will ask to use another port (3001)
- Type 'Y' and press Enter

**Dependencies installation fails**
```bash
npm cache clean --force
npm install
```

## Running on Different Machines

### Backend on one machine, Frontend on another

1. Find backend machine's IP address:
```bash
ipconfig  # Windows
ifconfig  # Mac/Linux
```

2. Update API_URL in all frontend components:
```javascript
const API_URL = 'http://192.168.1.100:5000';  // Replace with actual IP
```

3. In app.py, change:
```python
app.run(debug=True, host='0.0.0.0', port=5000)
```

## Production Deployment

### Backend
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend
```bash
npm run build
# Serve the 'build' folder with any static server
```

## Quick Start Commands

### Windows
```cmd
REM Terminal 1 - Backend
cd backend
python app.py

REM Terminal 2 - Frontend
cd frontend
npm start
```

### Mac/Linux
```bash
# Terminal 1 - Backend
cd backend
python3 app.py

# Terminal 2 - Frontend
cd frontend
npm start
```

## Default Credentials for Testing

After signup, you can create multiple test accounts:
- Email: student1@test.com, Password: test123
- Email: student2@test.com, Password: test123

## Important URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: backend/fingoos.db (SQLite file)

## File Structure Check

Make sure you have:
```
FINGOOS/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── README.md
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        ├── styles/
        ├── App.js
        └── index.js
```

## Next Steps

1. Explore all features
2. Take quizzes and check progress
3. Customize the UI
4. Add more quiz questions
5. Extend functionality

Happy Learning! 🎓
