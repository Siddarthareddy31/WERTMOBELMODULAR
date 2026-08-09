import pandas as pd
from backend.database import get_db_connection

def generate_analytics_report():
    """Use pandas to read and analyze lead data, generating comprehensive metrics for the dashboard."""
    conn = get_db_connection()
    try:
        # Load leads data into a pandas DataFrame
        df = pd.read_sql_query("SELECT * FROM leads", conn)
    except Exception as e:
        conn.close()
        return {"error": f"Failed to read database: {str(e)}"}
    
    conn.close()
    
    if df.empty:
        return {
            "total_leads": 0,
            "average_score": 0.0,
            "hot_leads_count": 0,
            "category_distribution": {},
            "timeline_distribution": {},
            "sentiment_distribution": {},
            "conversion_by_project_type": {},
            "summary_stats": {
                "top_category": "N/A",
                "most_urgent_timeline": "N/A",
                "overall_sentiment": "N/A"
            }
        }
    
    # 1. Total leads
    total_leads = len(df)
    
    # 2. Average ML score
    average_score = float(round(df["ml_score"].mean(), 1))
    
    # 3. Hot leads count (ml_tier == 'Hot' or score >= 75)
    hot_leads_count = int(df[df["ml_score"] >= 75.0].shape[0])
    
    # 4. Space Category Distribution (looking_for)
    cat_df = df.groupby("looking_for").agg(
        count=("id", "count"),
        avg_score=("ml_score", "mean")
    ).round(1)
    # Convert index and values to dictionary
    category_distribution = cat_df.to_dict(orient="index")
    
    # 5. Timeline Distribution
    timeline_distribution = df["timeline"].value_counts().to_dict()
    
    # 6. Sentiment Distribution
    sentiment_distribution = df["sentiment"].value_counts().to_dict()
    
    # 7. Project Type Conversion & Scores (project_type)
    pt_df = df.groupby("project_type").agg(
        count=("id", "count"),
        avg_score=("ml_score", "mean")
    ).round(1)
    project_type_distribution = pt_df.to_dict(orient="index")
    
    # 8. Summary descriptive stats
    top_category = str(df["looking_for"].mode().iloc[0]) if not df["looking_for"].mode().empty else "N/A"
    most_urgent_timeline = str(df["timeline"].mode().iloc[0]) if not df["timeline"].mode().empty else "N/A"
    overall_sentiment = str(df["sentiment"].mode().iloc[0]) if not df["sentiment"].mode().empty else "N/A"
    
    return {
        "total_leads": total_leads,
        "average_score": average_score,
        "hot_leads_count": hot_leads_count,
        "category_distribution": category_distribution,
        "timeline_distribution": timeline_distribution,
        "sentiment_distribution": sentiment_distribution,
        "project_type_distribution": project_type_distribution,
        "summary_stats": {
            "top_category": top_category,
            "most_urgent_timeline": most_urgent_timeline,
            "overall_sentiment": overall_sentiment
        }
    }

if __name__ == "__main__":
    # Test pandas reporting
    report = generate_analytics_report()
    print("Pandas Analysis Report Summary:")
    print(f"Total Leads: {report.get('total_leads')}")
    print(f"Average Score: {report.get('average_score')}%")
    print(f"Category breakdown: {report.get('category_distribution')}")
