/**
 * Study Materials Component - Display syllabus and learning resources
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/StudyMaterials.css';

const API_URL = 'http://localhost:5000';

function StudyMaterials({ user, onLogout }) {
  const navigate = useNavigate();
  const [syllabus, setSyllabus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSyllabus();
  }, []);

  const fetchSyllabus = async () => {
    try {
      const response = await axios.get(`${API_URL}/syllabus`, {
        params: {
          state: user.state,
          class: user.class
        }
      });

      if (response.data.success) {
        setSyllabus(response.data.syllabus);
      }
    } catch (err) {
      setError('Failed to load study materials');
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

  return (
    <div className="study-materials-container">
      <nav className="navbar">
        <div className="navbar-brand">FINGOOS</div>
        <div className="navbar-menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/progress">Progress</Link>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="header-section card">
          <h1>Study Materials</h1>
          <p>Class {user.class} | {user.state}</p>
        </div>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading-message">Loading study materials...</div>
        ) : syllabus.length === 0 ? (
          <div className="card">
            <p>No study materials available for your class and state yet.</p>
          </div>
        ) : (
          <div className="materials-grid">
            {syllabus.map((item) => (
              <div key={item.id} className="material-card card">
                <h3>{item.subject}</h3>
                <div className="material-links">
                  <a 
                    href={item.pdf_link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="material-link"
                  >
                    📄 Study Material PDF
                  </a>
                  <a 
                    href={item.youtube_link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="material-link"
                  >
                    🎥 Video Lessons
                  </a>
                  <a 
                    href={item.assignment_link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="material-link"
                  >
                    📝 Assignments
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudyMaterials;
