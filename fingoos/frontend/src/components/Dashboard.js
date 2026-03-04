/**
 * Dashboard Component - Main landing page after login
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Dashboard.css';

const API_URL = 'http://localhost:5000';

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${API_URL}/logout`);
      onLogout();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
      onLogout();
      navigate('/login');
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">FINGOOS</div>
        <div className="navbar-menu">
          <span className="user-info">Welcome, {user.name}!</span>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="welcome-card card">
          <h1>Welcome to FINGOOS Learning Platform</h1>
          <p>Class {user.class} | {user.state}</p>
          <p className="tagline">Your Smart Learning Companion for Academic Excellence</p>
        </div>

        <div className="features-grid">
          <Link to="/study-materials" className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Study Materials</h3>
            <p>Access syllabus, PDFs, videos, and assignments</p>
          </Link>

          <Link to="/ai-assistant" className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Assistant</h3>
            <p>Get instant help with your studies</p>
          </Link>

          <Link to="/quiz" className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Interactive Quizzes</h3>
            <p>Test your knowledge and track scores</p>
          </Link>

          <Link to="/progress" className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Progress Tracker</h3>
            <p>Monitor your learning journey</p>
          </Link>
        </div>

        <div className="info-section card">
          <h2>About FINGOOS</h2>
          <p>
            FINGOOS is your comprehensive learning platform designed specifically for students 
            from Class 1 to 12. We provide state-wise syllabus, study materials, AI-powered 
            assistance, interactive quizzes, and progress tracking to help you excel in your studies.
          </p>
          <div className="stats">
            <div className="stat-item">
              <h3>21</h3>
              <p>States Covered</p>
            </div>
            <div className="stat-item">
              <h3>12</h3>
              <p>Classes Supported</p>
            </div>
            <div className="stat-item">
              <h3>∞</h3>
              <p>Learning Opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
