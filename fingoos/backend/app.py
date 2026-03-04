"""
FINGOOS - Smart Class & AI Learning Platform
Backend API using Flask and SQLite
RENDER READY VERSION
"""

from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
import os

# -------------------- APP SETUP --------------------

app = Flask(__name__)
app.secret_key = "fingoos_secret_key_2024"
CORS(app, supports_credentials=True)

DATABASE = "fingoos.db"

# -------------------- DATABASE --------------------

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            class INTEGER,
            state TEXT
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS syllabus (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            state TEXT,
            class INTEGER,
            subject TEXT,
            pdf_link TEXT,
            youtube_link TEXT,
            assignment_link TEXT
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            subject TEXT,
            score INTEGER,
            completion_percentage INTEGER
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS quiz_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            subject TEXT,
            score INTEGER,
            total_questions INTEGER
        )
    """)

    conn.commit()
    conn.close()

# -------------------- ROUTES --------------------

@app.route("/")
def home():
    return jsonify({
        "message": "FINGOOS Backend is running 🚀",
        "success": True
    })

# ---------- AUTH ----------

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    user_class = data.get("class")
    state = data.get("state")

    if not all([name, email, password, user_class, state]):
        return jsonify({"error": "All fields required"}), 400

    hashed = generate_password_hash(password)

    try:
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO users (name, email, password, class, state) VALUES (?, ?, ?, ?, ?)",
            (name, email, hashed, user_class, state)
        )
        conn.commit()
        conn.close()
        return jsonify({"message": "Signup successful", "success": True}), 201
    except sqlite3.IntegrityError:
        return jsonify({"error": "Email already exists"}), 400

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM users WHERE email = ?", (email,))
    user = cur.fetchone()
    conn.close()

    if not user or not check_password_hash(user["password"], password):
        return jsonify({"error": "Invalid credentials"}), 401

    session["user_id"] = user["id"]

    return jsonify({
        "message": "Login successful",
        "user": dict(user),
        "success": True
    })

@app.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out", "success": True})

# ---------- SYLLABUS ----------

@app.route("/syllabus", methods=["GET"])
def syllabus():
    state = request.args.get("state")
    user_class = request.args.get("class")

    if not state or not user_class:
        return jsonify({"error": "State & class required"}), 400

    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "SELECT * FROM syllabus WHERE state=? AND class=?",
        (state, user_class)
    )
    rows = cur.fetchall()
    conn.close()

    return jsonify({
        "syllabus": [dict(r) for r in rows],
        "success": True
    })

# ---------- AI ASSISTANT ----------

@app.route("/ai", methods=["POST"])
def ai():
    q = request.json.get("question", "").lower()

    if "math" in q:
        ans = "Practice step by step and solve examples daily."
    elif "science" in q:
        ans = "Understand concepts and relate them to real life."
    else:
        ans = "Ask me about Math, Science, English, Computer Science, etc."

    return jsonify({
        "question": q,
        "answer": ans,
        "success": True
    })

# ---------- QUIZ ----------

@app.route("/quiz", methods=["GET"])
def quiz():
    return jsonify({
        "questions": [
            {"q": "5 + 3 = ?", "options": ["6", "7", "8"], "correct": 2},
            {"q": "10 - 4 = ?", "options": ["5", "6", "7"], "correct": 1}
        ],
        "success": True
    })

# ---------- STATES ----------

@app.route("/states")
def states():
    return jsonify({
        "states": [
            "Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh",
            "Telangana", "Maharashtra", "Gujarat", "Rajasthan",
            "Punjab", "Haryana", "Uttar Pradesh", "Bihar",
            "West Bengal", "Odisha", "Assam", "Goa"
        ],
        "success": True
    })

# -------------------- START SERVER (RENDER FIX) --------------------

if __name__ == "__main__":
    if not os.path.exists(DATABASE):
        init_db()
        print("Database initialized")

    port = int(os.environ.get("PORT", 10000))
    print(f"FINGOOS running on port {port}")

    app.run(host="0.0.0.0", port=port)