# FINGOOS - Quick Reference Guide

## One-Line Descriptions

**Project Objective:** Create an intelligent educational platform for Class 1-12 students with study materials, AI assistance, quizzes, and progress tracking.

**System Flow:** Registration → Login → Dashboard → Study/Quiz/AI → Progress Tracking → Continuous Learning

**Tech Stack:** React + Flask + SQLite + REST API

## Quick Commands

### Start Backend
```bash
cd backend
python app.py
```

### Start Frontend
```bash
cd frontend
npm start
```

## API Endpoints Quick Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| /signup | POST | Register new user |
| /login | POST | Authenticate user |
| /logout | POST | End session |
| /states | GET | Get state list |
| /syllabus | GET | Get study materials |
| /ai | POST | Ask AI assistant |
| /quiz | GET | Get quiz questions |
| /quiz/submit | POST | Submit quiz answers |
| /progress | GET | Get user progress |

## Component Quick Reference

| Component | Purpose | Route |
|-----------|---------|-------|
| Signup | User registration | /signup |
| Login | User authentication | /login |
| Dashboard | Main page | /dashboard |
| StudyMaterials | View syllabus | /study-materials |
| AI | Chat with AI | /ai-assistant |
| Quiz | Take quizzes | /quiz |
| Progress | View progress | /progress |

## Database Tables

1. **users** - User accounts
2. **syllabus** - Study materials
3. **progress** - Learning progress
4. **quiz_results** - Quiz history

## Key Features (5 Points)

1. ✅ Secure Authentication with password hashing
2. ✅ State-wise Syllabus (21 states)
3. ✅ AI Learning Assistant
4. ✅ Interactive MCQ Quizzes
5. ✅ Progress Tracking Dashboard

## Viva Quick Answers

**Q: What is FINGOOS?**
A: Smart learning platform for Class 1-12 with study materials, AI help, quizzes, and progress tracking.

**Q: Tech stack?**
A: React frontend, Flask backend, SQLite database, REST API architecture.

**Q: Main features?**
A: Authentication, state-wise syllabus, AI assistant, quizzes, progress tracking.

**Q: How does AI work?**
A: Keyword-based matching with educational responses, no paid APIs.

**Q: Security measures?**
A: Password hashing, SQL injection prevention, input validation, session management.

## File Locations

- Backend code: `backend/app.py`
- Frontend entry: `frontend/src/App.js`
- Components: `frontend/src/components/`
- Styles: `frontend/src/styles/`
- Database: `backend/fingoos.db` (auto-created)

## Common Issues & Fixes

**Backend won't start:**
```bash
pip install Flask Flask-CORS Werkzeug
```

**Frontend won't start:**
```bash
npm install
```

**CORS error:**
- Check Flask-CORS is installed
- Verify API_URL in frontend components

**Database error:**
- Delete fingoos.db and restart backend
- Database will be recreated automatically

## Testing Checklist

- [ ] Signup new user
- [ ] Login with credentials
- [ ] View dashboard
- [ ] Access study materials
- [ ] Chat with AI assistant
- [ ] Take a quiz
- [ ] View progress

## Ports

- Frontend: 3000
- Backend: 5000

## Sample Test Data

**User:**
- Email: test@example.com
- Password: test123
- Class: 10
- State: Tamil Nadu

**Subjects:** Mathematics, Science, English, Social Studies

**Quiz Topics:** Math, Science, English

## Project Stats

- 21 States supported
- 12 Classes (1-12)
- 4+ Subjects per class
- 5 Questions per quiz
- 7 React components
- 9 API endpoints
- 4 Database tables

## Presentation Tips

1. Start with project overview
2. Show live demo (signup → quiz → progress)
3. Explain tech stack
4. Show code structure
5. Discuss security features
6. Mention future improvements

## Future Enhancements

1. Real AI integration
2. Video streaming
3. Admin panel
4. Mobile app
5. Email verification
6. Social features
7. More quiz questions
8. Live classes
9. Parent dashboard
10. Multi-language support

---

**Remember:** Keep it simple, demonstrate confidently, and be ready to explain any part of the code!
