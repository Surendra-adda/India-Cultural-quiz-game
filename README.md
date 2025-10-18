# Cultural Learning Game - India Quiz

A full-stack interactive web application for learning about Indian states, culture, and heritage through an engaging quiz game.

## Features

- **Interactive India Map**: Click on states to start quizzes
- **Real-time Leaderboard**: Top 5 scorers displayed with rankings
- **User Profile**: Track your score, progress, and role
- **Dynamic Scoring**: Earn points and unlock new roles
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **SQLite Database**: Persistent data storage for users and scores

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python Flask
- **Database**: SQLite
- **Styling**: Custom CSS with Poppins font, Flexbox/Grid layouts

## Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Setup Instructions

1. **Install Dependencies**

```bash
pip install -r requirements.txt
```

2. **Run the Application**

```bash
python app.py
```

3. **Access the Application**

Open your browser and navigate to:
```
http://localhost:5000
```

## Project Structure

```
project/
├── app.py                  # Flask backend server
├── requirements.txt        # Python dependencies
├── quiz.db                # SQLite database (auto-generated)
├── templates/
│   └── index.html         # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css      # Stylesheet
│   └── js/
│       └── app.js         # Frontend JavaScript
```

## API Endpoints

### GET /
- Serves the main application page

### POST /submit_score
- Updates user score and progress
- Request body: `{ "username": "string", "score": number, "progress": number }`
- Response: `{ "success": true, "user": {...} }`

### GET /leaderboard
- Returns top 5 scorers
- Response: `{ "leaderboard": [...] }`

### GET /profile
- Returns user profile data
- Query params: `?username=string`
- Response: `{ "success": true, "user": {...} }`

## Database Schema

### users table

| Column   | Type    | Description                |
|----------|---------|----------------------------|
| id       | INTEGER | Primary key (auto-increment) |
| username | TEXT    | Unique username            |
| role     | TEXT    | User's current role/level  |
| score    | INTEGER | Total points earned        |
| progress | INTEGER | Completion percentage (0-100) |

## Game Mechanics

### Scoring System

- **Correct Answer**: +50 points
- **Incorrect Answer**: +10 points
- Progress increases with each quiz completion

### Role Progression

- **Beginner Explorer**: 0-99 points
- **Tradition Keeper**: 100-199 points
- **History Buff**: 200-399 points
- **Knowledge Seeker**: 400-599 points
- **Heritage Expert**: 600-799 points
- **Cultural Master**: 800+ points

## States Covered

The quiz includes questions about 15 Indian states:
- Rajasthan
- Maharashtra
- Karnataka
- Tamil Nadu
- Kerala
- Gujarat
- Madhya Pradesh
- Uttar Pradesh
- West Bengal
- Punjab
- Haryana
- Goa
- Andhra Pradesh
- Telangana
- Odisha

## Development Notes

- The database is automatically initialized with seed data on first run
- CORS is enabled for API endpoints
- The application uses a responsive grid layout that adapts to different screen sizes
- All state interactions are tracked and states turn green when completed

## Future Enhancements

- Add more states and union territories
- Implement difficulty levels
- Add timed challenges
- Create user authentication system
- Add achievements and badges
- Include multimedia content (images, videos)

## License

Educational project for learning full-stack web development.
