# FINGOOS - Smart Class & AI Learning Platform

## 🎓 Project Overview

FINGOOS is a comprehensive full-stack web application designed for school students from Class 1 to 12. It provides state-wise syllabus access, study materials, AI-powered learning assistance, interactive quizzes, and progress tracking to enhance the learning experience.

## 🎯 Project Objective

To create an intelligent, user-friendly educational platform that helps students access quality learning resources, practice through quizzes, and track their academic progress effectively.

## 🔄 System Flow

User Registration → Login → Dashboard → Access Study Materials/AI Assistant/Quizzes → Track Progress → Continuous Learning

## 🛠️ Tech Stack

- **Frontend**: React (JavaScript)
- **Backend**: Python Flask
- **Database**: SQLite
- **Security**: Werkzeug password hashing
- **Architecture**: REST API
- **CORS**: Enabled for cross-origin requests

## ✨ Features

### 1. User Authentication
- Secure sign-up with email and password
- Password hashing using Werkzeug
- Login/Logout functionality
- User profile management

### 2. State-wise Syllabus (21 Indian States)
- Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana
- Maharashtra, Gujarat, Rajasthan, Punjab, Haryana
- Uttar Pradesh, Madhya Pradesh, Bihar, West Bengal
- Odisha, Chhattisgarh, Jharkhand, Assam
- Himachal Pradesh, Uttarakhand, Goa

### 3. Study Materials
- Subject-wise PDF materials
- YouTube learning video links
- Assignment PDFs
- Filter by state and class

### 4. AI Learning Assistant
- Interactive text-based assistant
- Educational guidance
- Subject-specific help
- Study tips and exam preparation advice

### 5. Interactive Quizzes
- MCQ-based quizzes for Mathematics, Science, English
- Real-time score calculation
- Quiz submission and result display
- Score tracking in database

### 6. Progress Monitoring
- Subject-wise progress tracking
- Quiz history
- Completion percentage
- Visual progress bars

## 📁 Project Structure

```
FINGOOS/
├── backend/
│   ├── app.py                 # Flask backend server
│   ├── requirements.txt       # Python dependencies
│   ├── README.md             # Backend documentation
│   └── fingoos.db            # SQLite database (auto-created)
│
└── frontend/
    ├── public/
    │   └── index.html        # HTML template
    ├── src/
    │   ├── components/
    │   │   ├── Signup.js     # Registration component
    │   │   ├── Login.js      # Login component
    │   │   ├── Dashboard.js  # Main dashboard
    │   │   ├── StudyMaterials.js  # Study materials
    │   │   ├── AI.js         # AI assistant
    │   │   ├── Quiz.js       # Quiz component
    │   │   └── Progress.js   # Progress tracker
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   ├── Dashboard.css
    │   │   ├── StudyMaterials.css
    │   │   ├── AI.css
    │   │   ├── Quiz.css
    │   │   └── Progress.css
    │   ├── App.js            # Main app component
    │   ├── App.css           # Global styles
    │   ├── index.js          # React entry point
    │   └── index.css         # Base styles
    ├── package.json          # Node dependencies
    └── README.md            # Frontend documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run the Flask server:
```bash
python app.py
```

The backend server will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open automatically on `http://localhost:3000`

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    class INTEGER NOT NULL,
    state TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Syllabus Table
```sql
CREATE TABLE syllabus (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    state TEXT NOT NULL,
    class INTEGER NOT NULL,
    subject TEXT NOT NULL,
    pdf_link TEXT,
    youtube_link TEXT,
    assignment_link TEXT
)
```

### Progress Table
```sql
CREATE TABLE progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    subject TEXT NOT NULL,
    score INTEGER DEFAULT 0,
    completion_percentage INTEGER DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
)
```

### Quiz Results Table
```sql
CREATE TABLE quiz_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    subject TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
)
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /signup | User registration |
| POST | /login | User authentication |
| POST | /logout | User logout |
| GET | /states | Get list of supported states |
| GET | /syllabus | Get study materials (params: state, class) |
| POST | /ai | AI assistant query |
| GET | /quiz | Get quiz questions (params: subject) |
| POST | /quiz/submit | Submit quiz answers |
| GET | /progress | Get user progress (params: user_id) |

## 🎨 UI Features

- Modern gradient design
- Responsive layout
- Intuitive navigation
- Interactive components
- Visual progress indicators
- Clean and student-friendly interface

## 🔒 Security Features

- Password hashing with Werkzeug
- Session management
- CORS protection
- Input validation
- SQL injection prevention

## 📝 Sample Data

The application comes with pre-populated sample data including:
- Study materials for 5 states and 5 classes
- Subjects: Mathematics, Science, English, Social Studies
- Sample quiz questions for each subject
- Links to NCERT resources and YouTube

## 🎓 For College Viva

### Quick Explanation

**What is FINGOOS?**
FINGOOS is a smart education platform that helps school students (Class 1-12) access study materials, get AI assistance, take quizzes, and track their learning progress. It uses React for frontend, Flask for backend, and SQLite for database.

**Key Technologies:**
- Frontend: React with component-based architecture
- Backend: Flask REST API with CORS
- Database: SQLite with 4 main tables
- Security: Werkzeug password hashing

**Main Features:**
1. User authentication with secure login
2. State-wise syllabus (21 states)
3. Study materials with PDFs and videos
4. AI learning assistant
5. Interactive MCQ quizzes
6. Progress tracking dashboard

**System Flow:**
User signs up → Logs in → Accesses dashboard → Uses study materials/AI/quizzes → Views progress → Continues learning

## 🚫 Important Notes

- No paid APIs used (all free resources)
- No copyrighted content included
- Sample data uses NCERT and YouTube links
- Designed for educational demonstration
- Simple and beginner-friendly code

## 👨‍💻 Development

This project is designed for:
- College project demonstrations
- Learning full-stack development
- Understanding REST API architecture
- Database design practice
- React component development

## 📄 License

This project is created for educational purposes.

## 🤝 Support

For any issues or questions, refer to the code comments and documentation within each file.

---

**Made with ❤️ for Students**
