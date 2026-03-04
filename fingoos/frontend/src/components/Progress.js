/**
 * Progress Component - Track learning progress and quiz scores
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Progress.css';

const API_URL = 'http://localhost:5000';

function Progress({ user, onLogout }) {
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState([]);
  const [quizHistory, setQuizHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await axios.get(`${API_URL}/progress`, {
        params: { user_id: user.id }
      });

      if (response.data.success) {
        setProgressData(response.data.progress);
        setQuizHistory(response.data.quiz_history);
      }
    } catch (err) {
      console.error('Error fetching progress:', err);
    } finally {
      setLoading(false);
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

  const calculateOverallProgress = () => {
    if (progressData.length === 0) return 0;
    const total = progressData.reduce((sum, item) => sum + item.completion_percentage, 0);
    return Math.round(total / progressData.length);
  };

  return (
    <div className="progress-container">
      <nav className="navbar">
        <div className="navbar-brand">FINGOOS</div>
        <div className="navbar-menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/study-materials">Study Materials</Link>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/quiz">Quiz</Link>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="header-section card">
          <h1>📊 Your Learning Progress</h1>
          <p>{user.name} - Class {user.class}</p>
        </div>

        {loading ? (
          <div className="loading-message">Loading progress data...</div>
        ) : (
          <>
            <div className="overall-progress card">
              <h2>Overall Progress</h2>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${calculateOverallProgress()}%` }}
                >
                  {calculateOverallProgress()}%
                </div>
              </div>
            </div>

            {progressData.length > 0 && (
              <div className="subject-progress card">
                <h2>Subject-wise Progress</h2>
                <div className="progress-list">
                  {progressData.map((item, index) => (
                    <div key={index} className="progress-item">
                      <div className="progress-header">
                        <span className="subject-name">{item.subject}</span>
                        <span className="score-badge">Score: {item.score}</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${item.completion_percentage}%` }}
                        >
                          {item.completion_percentage}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {quizHistory.length > 0 && (
              <div className="quiz-history card">
                <h2>Recent Quiz Results</h2>
                <div className="history-list">
                  {quizHistory.map((quiz, index) => (
                    <div key={index} className="history-item">
                      <div className="history-subject">{quiz.subject}</div>
                      <div className="history-score">
                        {quiz.score}/{quiz.total_questions}
                      </div>
                      <div className="history-percentage">
                        {Math.round((quiz.score / quiz.total_questions) * 100)}%
                      </div>
                      <div className="history-date">
                        {new Date(quiz.completed_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {progressData.length === 0 && quizHistory.length === 0 && (
              <div className="card">
                <p>No progress data yet. Start taking quizzes to track your progress!</p>
                <Link to="/quiz" className="btn btn-primary">Take a Quiz</Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Progress;
