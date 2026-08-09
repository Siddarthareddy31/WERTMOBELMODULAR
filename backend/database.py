import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wertmobel.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Create leads table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS leads (
            id TEXT PRIMARY KEY,
            name TEXT,
            looking_for TEXT,
            project_type TEXT,
            timeline TEXT,
            timestamp TEXT,
            status TEXT,
            ml_score REAL DEFAULT 0.0,
            ml_tier TEXT DEFAULT 'Cold',
            sentiment TEXT DEFAULT 'Neutral'
        )
    """)
    
    # Create messages table for NLP and history tracking
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            lead_id TEXT,
            sender TEXT,
            text TEXT,
            timestamp TEXT,
            FOREIGN KEY (lead_id) REFERENCES leads (id) ON DELETE CASCADE
        )
    """)
    
    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully at:", DB_PATH)
