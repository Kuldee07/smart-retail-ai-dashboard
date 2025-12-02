# backend/agents/anomaly_agent.py
import pandas as pd
from sklearn.ensemble import IsolationForest

def detect_anomalies(df: pd.DataFrame) -> dict:
    try:
        numeric_cols = df.select_dtypes(include="number").columns
        if len(numeric_cols) == 0:
            return {"success": False, "message": "No numeric columns found for anomaly detection."}

        # Apply IsolationForest on numeric columns
        iso = IsolationForest(contamination=0.05, random_state=42)
        df["anomaly_score"] = iso.fit_predict(df[numeric_cols])

        anomalies = df[df["anomaly_score"] == -1].drop(columns=["anomaly_score"])
        return {
            "success": True,
            "total_anomalies": len(anomalies),
            "anomalies": anomalies.head(20).to_dict(orient="records")
        }
    except Exception as e:
        return {"success": False, "message": str(e)}
