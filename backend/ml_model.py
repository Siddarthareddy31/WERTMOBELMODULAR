import pickle
import os
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression

MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lead_scorer.pkl")

# Lexicon for NLP Sentiment Analysis
POSITIVE_WORDS = {
    "love", "great", "excellent", "perfect", "good", "premium", "fast", "soon", "amazing", 
    "beautiful", "high-quality", "quality", "modern", "luxury", "need", "interested", 
    "want", "urgent", "please", "excited", "happy", "yes", "thanks", "thank"
}

NEGATIVE_WORDS = {
    "expensive", "costly", "cheap", "bad", "delay", "issue", "worry", "concern", 
    "slow", "poor", "budget", "pricey", "problem", "no", "not", "cancel", "disappointed"
}

def analyze_sentiment(text: str) -> str:
    """Analyze the sentiment of a text query using a simple lexicon approach."""
    if not text:
        return "Neutral"
    
    words = text.lower().split()
    pos_count = sum(1 for w in words if any(pw in w for pw in POSITIVE_WORDS))
    neg_count = sum(1 for w in words if any(nw in w for nw in NEGATIVE_WORDS))
    
    if pos_count > neg_count:
        return "Positive"
    elif neg_count > pos_count:
        return "Negative"
    return "Neutral"

def map_categorical_features(looking_for: str, project_type: str, timeline: str, sentiment: str):
    """Map categorical features to numerical values for ML model input."""
    # looking_for mapping
    lf_lower = str(looking_for).lower()
    if "kitchen" in lf_lower:
        lf_val = 3
    elif "wardrobe" in lf_lower:
        lf_val = 2
    elif "office" in lf_lower:
        lf_val = 1
    else:  # bulk/other
        lf_val = 4
        
    # project_type mapping
    pt_lower = str(project_type).lower()
    if "new" in pt_lower:
        pt_val = 2
    else:  # renovation
        pt_val = 1
        
    # timeline mapping
    tl_lower = str(timeline).lower()
    if "1 month" in tl_lower:
        tl_val = 3
    elif "1–3" in tl_lower or "1-3" in tl_lower:
        tl_val = 2
    else:  # exploring / other
        tl_val = 1
        
    # sentiment mapping
    s_lower = str(sentiment).lower()
    if s_lower == "positive":
        s_val = 2
    elif s_lower == "negative":
        s_val = 0
    else:
        s_val = 1
        
    return lf_val, pt_val, tl_val, s_val

def train_and_save_model():
    """Generate synthetic data and train a LogisticRegression model for lead scoring."""
    np.random.seed(42)
    n_samples = 300
    
    # Generate synthetic features
    # columns: [looking_for, project_type, timeline, sentiment, msg_length, interacted_count]
    lfs = np.random.choice([1, 2, 3, 4], size=n_samples)
    pts = np.random.choice([1, 2], size=n_samples)
    tls = np.random.choice([1, 2, 3], size=n_samples)
    sents = np.random.choice([0, 1, 2], size=n_samples)
    msg_lens = np.random.randint(5, 150, size=n_samples)
    interacted = np.random.randint(1, 10, size=n_samples)
    
    # Calculate conversion probability based on a logical formula + noise
    # Timeline is the strongest indicator, followed by sentiment and project type
    base_score = (tls * 2.5) + (sents * 1.5) + (pts * 1.0) + (lfs * 0.5) + (interacted * 0.2)
    # Scale to probability
    probs = 1 / (1 + np.exp(-(base_score - 8)))
    conversions = np.random.binomial(1, probs)
    
    X = pd.DataFrame({
        "looking_for": lfs,
        "project_type": pts,
        "timeline": tls,
        "sentiment": sents,
        "msg_length": msg_lens,
        "interacted_count": interacted
    })
    y = conversions
    
    model = LogisticRegression()
    model.fit(X, y)
    
    # Save the trained model
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    print(f"ML Model trained and saved to {MODEL_PATH}")

def predict_lead_score(looking_for: str, project_type: str, timeline: str, sentiment: str, msg_text: str = "", interacted_count: int = 1) -> float:
    """Predict conversion probability (0-100%) for a given lead."""
    if not os.path.exists(MODEL_PATH):
        train_and_save_model()
        
    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
        
    lf_val, pt_val, tl_val, s_val = map_categorical_features(looking_for, project_type, timeline, sentiment)
    msg_len = len(msg_text)
    
    feature_df = pd.DataFrame([{
        "looking_for": lf_val,
        "project_type": pt_val,
        "timeline": tl_val,
        "sentiment": s_val,
        "msg_length": msg_len,
        "interacted_count": interacted_count
    }])
    
    # Predict probability of conversion (class 1)
    prob = model.predict_proba(feature_df)[0][1]
    score = float(round(prob * 100, 1))
    return score

def get_tier(score: float) -> str:
    """Classify lead score into Hot, Warm, or Cold tiers."""
    if score >= 75.0:
        return "Hot"
    elif score >= 40.0:
        return "Warm"
    return "Cold"

if __name__ == "__main__":
    # Test function
    train_and_save_model()
    test_score = predict_lead_score("Modular Kitchen", "New home", "Within 1 month", "Positive", "I am very excited about your designs!")
    print(f"Test Score: {test_score}% (Tier: {get_tier(test_score)})")
