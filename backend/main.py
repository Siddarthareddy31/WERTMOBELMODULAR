from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime
import uuid

from backend.database import init_db, get_db_connection
from backend.ml_model import predict_lead_score, get_tier, analyze_sentiment
from backend.analyzer import generate_analytics_report

app = FastAPI(title="WertMöbel Data Analytics & Science API")

# Configure CORS so local Next.js (port 3000) can interact with FastAPI (port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev simplicity, restrict to frontend URL in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
def startup_event():
    init_db()

# Pydantic Schemas
class LeadSchema(BaseModel):
    id: str
    name: str
    lookingFor: str
    projectType: str
    timeline: str
    timestamp: str
    status: str

class MessageSchema(BaseModel):
    lead_id: str
    sender: str
    text: str

class LeadStatusUpdateSchema(BaseModel):
    status: str

@app.get("/api/leads")
def get_leads():
    """Retrieve all leads from SQLite including their ML predictive scores and NLP sentiment."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, name, looking_for as lookingFor, project_type as projectType, 
               timeline, timestamp, status, ml_score as mlScore, ml_tier as mlTier, sentiment 
        FROM leads 
        ORDER BY timestamp DESC
    """)
    leads = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return leads

@app.post("/api/leads")
def create_lead(lead: LeadSchema):
    """Create a new lead. Calculates initial ML score and sentiment analysis."""
    # Compute ML Score and Sentiment
    sentiment = analyze_sentiment(lead.name)  # Fallback to name or default query sentiment
    score = predict_lead_score(
        looking_for=lead.lookingFor,
        project_type=lead.projectType,
        timeline=lead.timeline,
        sentiment=sentiment,
        msg_text=lead.name,
        interacted_count=1
    )
    tier = get_tier(score)

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
            INSERT INTO leads (id, name, looking_for, project_type, timeline, timestamp, status, ml_score, ml_tier, sentiment)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                name=excluded.name,
                looking_for=excluded.looking_for,
                project_type=excluded.project_type,
                timeline=excluded.timeline,
                status=excluded.status,
                ml_score=?,
                ml_tier=?,
                sentiment=?
        """, (
            lead.id, lead.name, lead.lookingFor, lead.projectType, lead.timeline, lead.timestamp, lead.status, score, tier, sentiment,
            score, tier, sentiment
        ))
        conn.commit()
    except Exception as e:
        conn.close()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    
    conn.close()
    return {"status": "success", "id": lead.id, "ml_score": score, "ml_tier": tier, "sentiment": sentiment}

@app.put("/api/leads/{lead_id}/status")
def update_lead_status(lead_id: str, payload: LeadStatusUpdateSchema):
    """Update lead status (New, Contacted, Closed) in database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM leads WHERE id = ?", (lead_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Lead not found")
        
    cursor.execute("UPDATE leads SET status = ? WHERE id = ?", (payload.status, lead_id))
    conn.commit()
    conn.close()
    return {"status": "success"}

@app.delete("/api/leads/{lead_id}")
def delete_lead(lead_id: str):
    """Delete a lead from database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM leads WHERE id = ?", (lead_id,))
    conn.commit()
    conn.close()
    return {"status": "success"}

@app.post("/api/leads/{lead_id}/message")
def add_chat_message(lead_id: str, msg: MessageSchema):
    """Log a chatbot message. Recalculates sentiment and updates the lead's ML score based on chat length and interactions."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # 1. Fetch current lead
    cursor.execute("SELECT * FROM leads WHERE id = ?", (lead_id,))
    lead_row = cursor.fetchone()
    if not lead_row:
        conn.close()
        raise HTTPException(status_code=404, detail="Lead not found")
        
    lead = dict(lead_row)
    
    # 2. Insert message
    now_str = datetime.datetime.now().isoformat()
    cursor.execute("""
        INSERT INTO messages (lead_id, sender, text, timestamp)
        VALUES (?, ?, ?, ?)
    """, (lead_id, msg.sender, msg.text, now_str))
    
    # 3. Retrieve all messages to run combined NLP Sentiment and count interactions
    cursor.execute("SELECT text FROM messages WHERE lead_id = ?", (lead_id,))
    messages = [row["text"] for row in cursor.fetchall()]
    combined_chat_text = " ".join(messages)
    
    # 4. Recalculate sentiment and ML score
    new_sentiment = analyze_sentiment(combined_chat_text)
    new_score = predict_lead_score(
        looking_for=lead["looking_for"],
        project_type=lead["project_type"],
        timeline=lead["timeline"],
        sentiment=new_sentiment,
        msg_text=combined_chat_text,
        interacted_count=len(messages)
    )
    new_tier = get_tier(new_score)
    
    # 5. Update lead record with new ML insights
    cursor.execute("""
        UPDATE leads 
        SET sentiment = ?, ml_score = ?, ml_tier = ?
        WHERE id = ?
    """, (new_sentiment, new_score, new_tier, lead_id))
    
    conn.commit()
    conn.close()
    
    return {
        "status": "success", 
        "new_sentiment": new_sentiment, 
        "new_score": new_score, 
        "new_tier": new_tier
    }

@app.get("/api/analytics/summary")
def get_analytics_summary():
    """Return pandas aggregated descriptive statistics."""
    return generate_analytics_report()

@app.post("/api/leads/inject-mock")
def inject_mock_data():
    """Seed SQLite database with structured mock leads, running the ML and NLP scorer for each."""
    mock_dataset = [
        ("lead-mock-1", "Rohan Varma (rohan.v@gmail.com / +91 98801 12345)", "🍳 Modular Kitchen", "New home / flat", "Within 1 month", "2026-08-04T10:00:00Z", "New", "I want an open kitchen plan. It needs to be completed urgently."),
        ("lead-mock-2", "Meera Sen (+91 94220 98765)", "🚪 Wardrobe", "Renovation of existing space", "1-3 months", "2026-08-03T14:30:00Z", "Contacted", "Looking for glass wardrobes. The prices seem a bit expensive but I like the premium quality."),
        ("lead-mock-3", "Aditya Goel (+91 91100 55443)", "🪑 Office Furniture", "New home / flat", "Just exploring for now", "2026-08-02T11:00:00Z", "Closed", "Just browsing, checking modular home office table setups. No rush."),
        ("lead-mock-4", "Karan Malhotra (+91 97766 55331)", "🍳 Modular Kitchen", "Renovation of existing space", "Within 1 month", "2026-08-01T09:15:00Z", "New", "Need to renovate my kitchen. I love your German CNC precision craftsmanship!"),
        ("lead-mock-5", "Simran K. (simran@outlook.com)", "🏫 Institutional / Bulk Order", "New home / flat", "1-3 months", "2026-07-31T17:45:00Z", "Contacted", "I would like to enquire about bulk orders for an apartment building project. Please share details.")
    ]
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    inserted_count = 0
    for id, name, looking_for, project_type, timeline, timestamp, status, msg_text in mock_dataset:
        # Check if already exists
        cursor.execute("SELECT id FROM leads WHERE id = ?", (id,))
        if not cursor.fetchone():
            sentiment = analyze_sentiment(msg_text)
            score = predict_lead_score(
                looking_for=looking_for,
                project_type=project_type,
                timeline=timeline,
                sentiment=sentiment,
                msg_text=msg_text,
                interacted_count=3
            )
            tier = get_tier(score)
            
            cursor.execute("""
                INSERT INTO leads (id, name, looking_for, project_type, timeline, timestamp, status, ml_score, ml_tier, sentiment)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (id, name, looking_for, project_type, timeline, timestamp, status, score, tier, sentiment))
            
            # Log the message too
            cursor.execute("""
                INSERT INTO messages (lead_id, sender, text, timestamp)
                VALUES (?, 'User', ?, ?)
            """, (id, msg_text, timestamp))
            
            inserted_count += 1
            
    conn.commit()
    conn.close()
    return {"status": "success", "inserted": inserted_count}

@app.post("/api/leads/reset")
def reset_database():
    """Clear all records from database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM leads")
    cursor.execute("DELETE FROM messages")
    conn.commit()
    conn.close()
    return {"status": "success"}
