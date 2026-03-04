/**
 * Quiz Component - Interactive MCQ quizzes
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Quiz.css';

const API_URL = 'http://localhost:5000';

function Quiz({ user, onLogout }) {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('Mathematics');
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const subjects = [
    'Mathematics', 
    'Science', 
    'English', 
    'Hindi',
    'Physics', 
    'Chemistry', 
    'Biology',
    'Social Science',
    'Computer Science',
    'History',
    'Geography',
    'Economics',
    'Accountancy',
    'Business Studies',
    'Political Science',
    'Environmental Studies'
  ];

  useEffect(() => {
    loadQuiz();
  }, [subject]);

  const loadQuiz = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/quiz`, {
        params: { subject }
      });

      if (response.data.success) {
        setQuestions(response.data.questions);
        setSelectedAnswers(new Array(response.data.questions.length).fill(-1));
        setCurrentQuestion(0);
        setShowResult(false);
      }
    } catch (err) {
      console.error('Error loading quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
    setShowResult(true);

    try {
      await axios.post(`${API_URL}/quiz/submit`, {
        user_id: user.id,
        subject: subject,
        answers: selectedAnswers
      });
    } catch (err) {
      console.error('Error submitting quiz:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_URL}/logout`);
      onLogout();
      navigate('/login');
    } catch (err) {
      onLogout();
      navigate('/login');
    }
  };

  if (loading) {
    return <div className="loading">Loading quiz...</div>;
  }

  return (
    <div className="quiz-container">
      <nav className="navbar">
        <div className="navbar-brand">FINGOOS</div>
        <div className="navbar-menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/study-materials">Study Materials</Link>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/progress">Progress</Link>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="header-section card">
          <h1>📝 Interactive Quiz</h1>
          <div className="subject-selector">
            <label>Select Subject: </label>
            {subjects.map(subj => (
              <button
                key={subj}
                onClick={() => setSubject(subj)}
                className={`subject-btn ${subject === subj ? 'active' : ''}`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {showResult ? (
          <div className="result-card card">
            <h2>Quiz Completed! 🎉</h2>
            <div className="score-display">
              <h3>Your Score</h3>
              <div className="score-circle">
                {score} / {questions.length}
              </div>
              <p className="percentage">
                {Math.round((score / questions.length) * 100)}%
              </p>
            </div>
            <div className="result-actions">
              <button onClick={loadQuiz} className="btn btn-primary">
                Retake Quiz
              </button>
              <Link to="/progress" className="btn btn-success">
                View Progress
              </Link>
            </div>
          </div>
        ) : questions.length > 0 ? (
          <div className="quiz-card card">
            <div className="quiz-progress">
              Question {currentQuestion + 1} of {questions.length}
            </div>

            <div className="question-section">
              <h3>{questions[currentQuestion].question}</h3>
              <div className="options">
                {questions[currentQuestion].options.map((option, index) => (
                  <div
                    key={index}
                    className={`option ${selectedAnswers[currentQuestion] === index ? 'selected' : ''}`}
                    onClick={() => handleAnswerSelect(index)}
                  >
                    <span className="option-label">{String.fromCharCode(65 + index)}.</span>
                    <span className="option-text">{option}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="quiz-navigation">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="btn btn-secondary"
              >
                Previous
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="btn btn-success"
                  disabled={selectedAnswers.includes(-1)}
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="btn btn-primary"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="card">
            <p>No quiz available for this subject.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;
