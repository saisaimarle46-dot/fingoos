/**
 * AI Assistant Component - Interactive learning assistant
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/AI.css';

const API_URL = 'http://localhost:5000';

function AI({ user, onLogout }) {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!question.trim()) return;

    const userMessage = { type: 'user', text: question };
    setChatHistory([...chatHistory, userMessage]);
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/ai`, { question });

      if (response.data.success) {
        const aiMessage = { type: 'ai', text: response.data.answer };
        setChatHistory(prev => [...prev, aiMessage]);
      }
    } catch (err) {
      const errorMessage = { 
        type: 'ai', 
        text: 'Sorry, I encountered an error. Please try again.' 
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setQuestion('');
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

  const quickQuestions = [
    'How do I study mathematics effectively?',
    'What is science?',
    'Tips for exam preparation',
    'Help with English grammar'
  ];

  return (
    <div className="ai-container">
      <nav className="navbar">
        <div className="navbar-brand">FINGOOS</div>
        <div className="navbar-menu">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/study-materials">Study Materials</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/progress">Progress</Link>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="header-section card">
          <h1>🤖 AI Learning Assistant</h1>
          <p>Ask me anything about your studies!</p>
        </div>

        <div className="chat-container card">
          <div className="chat-messages">
            {chatHistory.length === 0 ? (
              <div className="welcome-message">
                <h3>Hello {user.name}! 👋</h3>
                <p>I'm your AI learning assistant. Ask me questions about:</p>
                <ul>
                  <li>Mathematics, Science, English, Social Studies</li>
                  <li>Study tips and exam preparation</li>
                  <li>Subject explanations and concepts</li>
                </ul>
              </div>
            ) : (
              chatHistory.map((msg, index) => (
                <div key={index} className={`message ${msg.type}-message`}>
                  <div className="message-content">{msg.text}</div>
                </div>
              ))
            )}
            {loading && (
              <div className="message ai-message">
                <div className="message-content typing">Thinking...</div>
              </div>
            )}
          </div>

          <div className="quick-questions">
            <p>Quick questions:</p>
            <div className="quick-buttons">
              {quickQuestions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => setQuestion(q)}
                  className="quick-btn"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="chat-input-form">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type your question here..."
              className="chat-input"
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AI;
