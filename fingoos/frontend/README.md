# FINGOOS Frontend

React-based frontend for the FINGOOS Smart Learning Platform.

## Setup Instructions

1. Install Node.js (version 14 or higher)

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. The application will open at http://localhost:3000

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs tests
- `npm eject` - Ejects from Create React App (one-way operation)

## Components

- **Signup.js** - User registration form
- **Login.js** - User authentication
- **Dashboard.js** - Main landing page
- **StudyMaterials.js** - Display syllabus and resources
- **AI.js** - AI learning assistant chat interface
- **Quiz.js** - Interactive quiz component
- **Progress.js** - Progress tracking dashboard

## Styling

Each component has its own CSS file in the `styles/` directory for modular styling.

## API Integration

The frontend communicates with the Flask backend at `http://localhost:5000` using axios for HTTP requests.

## Features

- Responsive design
- Modern UI with gradients
- Component-based architecture
- React Router for navigation
- Local storage for session persistence
- Real-time quiz scoring
- Interactive chat interface

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).
