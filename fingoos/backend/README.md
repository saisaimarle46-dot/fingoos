# FINGOOS Backend

## Setup Instructions

1. Install Python (3.8 or higher)

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the backend server:
```bash
python app.py
```

4. Server will start on http://localhost:5000

## API Endpoints

- POST /signup - User registration
- POST /login - User login
- POST /logout - User logout
- GET /syllabus?state=<state>&class=<class> - Get study materials
- POST /ai - AI assistant
- GET /quiz?subject=<subject> - Get quiz questions
- POST /quiz/submit - Submit quiz answers
- GET /progress?user_id=<id> - Get user progress
- GET /states - Get list of states

## Database

SQLite database (fingoos.db) will be created automatically on first run.
