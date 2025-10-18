from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__,
            template_folder='templates',
            static_folder='static')
CORS(app)

DATABASE = 'quiz.db'

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    if os.path.exists(DATABASE):
        os.remove(DATABASE)

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        CREATE TABLE users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            role TEXT DEFAULT 'Beginner Explorer',
            score INTEGER DEFAULT 0,
            progress INTEGER DEFAULT 0
        )
    ''')

    seed_users = [
        ('Prudhvi Sai😎', 'Cultural Master', 1000, 95),
        ('Surendra', 'Heritage Expert', 750, 80),
        ('Praneetha', 'Knowledge Seeker', 500, 70),
        ('Roshan', 'History Buff', 250, 65),
        ('Diwakar', 'Tradition Keeper', 100, 58)
    ]

    cursor.executemany('''
        INSERT INTO users (username, role, score, progress)
        VALUES (?, ?, ?, ?)
    ''', seed_users)

    cursor.execute('''
        INSERT INTO users (username, role, score, progress)
        VALUES (?, ?, ?, ?)
    ''', ('Current Player', 'Beginner Explorer', 0, 0))

    conn.commit()
    conn.close()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit_score', methods=['POST'])
def submit_score():
    data = request.json
    username = data.get('username', 'Current Player')
    score_increment = data.get('score', 0)
    progress_increment = data.get('progress', 0)

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM users WHERE username = ?', (username,))
    user = cursor.fetchone()

    if user:
        new_score = user['score'] + score_increment
        new_progress = min(user['progress'] + progress_increment, 100)

        if new_score >= 800:
            role = 'Cultural Master'
        elif new_score >= 600:
            role = 'Heritage Expert'
        elif new_score >= 400:
            role = 'Knowledge Seeker'
        elif new_score >= 200:
            role = 'History Buff'
        elif new_score >= 100:
            role = 'Tradition Keeper'
        else:
            role = 'Beginner Explorer'

        cursor.execute('''
            UPDATE users
            SET score = ?, progress = ?, role = ?
            WHERE username = ?
        ''', (new_score, new_progress, role, username))
    else:
        cursor.execute('''
            INSERT INTO users (username, score, progress, role)
            VALUES (?, ?, ?, ?)
        ''', (username, score_increment, progress_increment, 'Beginner Explorer'))

    conn.commit()

    cursor.execute('SELECT * FROM users WHERE username = ?', (username,))
    updated_user = cursor.fetchone()

    conn.close()

    return jsonify({
        'success': True,
        'user': dict(updated_user)
    })

@app.route('/leaderboard', methods=['GET'])
def leaderboard():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('''
        SELECT username, role, score, progress
        FROM users
        ORDER BY score DESC
        LIMIT 5
    ''')

    top_users = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({
        'leaderboard': top_users
    })

@app.route('/profile', methods=['GET'])
def profile():
    username = request.args.get('username', 'Current Player')

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute('SELECT * FROM users WHERE username = ?', (username,))
    user = cursor.fetchone()
    conn.close()

    if user:
        return jsonify({
            'success': True,
            'user': dict(user)
        })
    else:
        return jsonify({
            'success': False,
            'message': 'User not found'
        }), 404

if __name__ == '__main__':
    init_db()
    print("Database initialized with seed data!")
    print("Starting Flask server on http://localhost:5000")
    app.run(debug=True, port=5000)
