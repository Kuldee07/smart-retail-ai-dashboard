#from fastapi import FastAPI
#from agents import data_ingestion, forecast_agent, anomaly_agent, recommendation_agent

# app = FastAPI()

# @app.get("/")
# def read_root():
#     return {"message": "Smart Retail AI Dashboard backend is running!"}

# @app.get("/ingest")
# def ingest():
#     return data_ingestion.load_data()

# @app.get("/forecast")
# def forecast():
#     return forecast_agent.forecast_sales()

# @app.get("/anomaly")
# def anomaly():
#     return anomaly_agent.detect_anomalies()

# @app.get("/recommendation")
# def recommendation():
#     return recommendation_agent.recommend_products()#

# from fastapi import FastAPI, HTTPException, Request
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from typing import List, Dict, Any
# from fastapi.responses import HTMLResponse

# app = FastAPI()

# # Allow frontend (React) to access the backend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # You can restrict this to ["http://localhost:5173"] if needed
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ========== Data Models ==========
# class IngestData(BaseModel):
#     timestamp: str
#     store_id: str
#     product_id: str
#     sales: float

# # ========== Simulated Data ==========
# mock_forecast = [
#     {"product_id": "A001", "forecast": 120},
#     {"product_id": "A002", "forecast": 85},
# ]

# mock_recommendations = [
#     {"product_id": "A001", "action": "Restock", "reason": "High demand forecast"},
#     {"product_id": "A003", "action": "Discount", "reason": "Excess inventory"},
# ]

# mock_anomalies = [
#     {"timestamp": "2025-07-14T12:00:00", "product_id": "A002", "store_id": "S01", "issue": "Unexpected sales spike"},
# ]

# # ========== Endpoints ==========

# @app.get("/forecast")
# async def get_forecast():
#     try:
#         return {"success": True, "data": mock_forecast}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Forecast fetch error: {str(e)}")

# @app.get("/recommendation")
# async def get_recommendation():
#     try:
#         return {"success": True, "data": mock_recommendations}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Recommendation fetch error: {str(e)}")

# @app.get("/anomaly")
# async def get_anomaly():
#     try:
#         return {"success": True, "data": mock_anomalies}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Anomaly fetch error: {str(e)}")

# @app.post("/ingest")
# async def ingest_data(payload: List[IngestData]):
#     try:
#         # Simulate storing data (you can replace with database or ML pipeline call)
#         print("Ingested data:", payload)
#         return {"success": True, "message": f"{len(payload)} records received."}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Ingest failed: {str(e)}")

# @app.get("/", response_class=HTMLResponse)
# async def root():
#     return "<h2>Smart Retail AI Dashboard API is running!</h2>"



from fastapi import FastAPI, UploadFile, File
import pandas as pd
import os
from agents.data_ingestion import load_csv_data
from agents.forecast_agent import generate_forecast
from agents.anomaly_agent import detect_anomalies
from agents.recommendation_agent import generate_recommendations
from fastapi.middleware.cors import CORSMiddleware

# ✅ Create FastAPI app first
app = FastAPI()

# ✅ Add CORS middleware after app is created
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "data"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ✅ Global data store
DATA_FILE = None
df_cache = None

@app.post("/ingest")
async def ingest(file: UploadFile = File(...)):
    global DATA_FILE, df_cache
    try:
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)
        with open(file_path, "wb") as buffer:
            buffer.write(await file.read())
        DATA_FILE = file_path
        df_cache = pd.read_csv(DATA_FILE)
        return {"success": True, "message": "File uploaded successfully", "columns": df_cache.columns.tolist()}
    except Exception as e:
        return {"success": False, "message": str(e)}

@app.get("/forecast")
async def forecast():
    if df_cache is None:
        return {"success": False, "message": "No data uploaded. Please upload a file first."}
    return generate_forecast(df_cache)

@app.get("/anomaly")
async def anomaly():
    if df_cache is None:
        return {"success": False, "message": "No data uploaded. Please upload a file first."}
    return detect_anomalies(df_cache)

@app.get("/recommendation")
async def recommendation():
    if df_cache is None:
        return {"success": False, "message": "No data uploaded. Please upload a file first."}
    forecast_res = generate_forecast(df_cache)
    anomaly_res = detect_anomalies(df_cache)
    return generate_recommendations(df_cache, forecast_res, anomaly_res)

@app.get("/")
async def root():
    return {"message": "Smart Retail AI API is running"}
@app.get("/preview")
async def get_preview():
    global df_cache
    if df_cache is None:
        return {"success": False, "message": "No data available"}
    
    columns_info = []
    for col in df_cache.columns:
        dtype = str(df_cache[col].dtype)
        if "date" in dtype or "time" in dtype:
            col_type = "date"
        elif pd.api.types.is_numeric_dtype(df_cache[col]):
            col_type = "numeric"
        else:
            col_type = "categorical"
        columns_info.append({"name": col, "type": col_type})
    
    preview_data = df_cache.head(10).to_dict(orient="records")
    return {"success": True, "columns": columns_info, "preview": preview_data}
@app.get("/columns")
async def get_columns():
    global df_cache
    if df_cache is None:
        return {"success": False, "message": "No data available"}
    
    columns_info = []
    for col in df_cache.columns:
        dtype = str(df_cache[col].dtype)
        if "date" in dtype or "time" in dtype:
            col_type = "date"
        elif pd.api.types.is_numeric_dtype(df_cache[col]):
            col_type = "numeric"
        else:
            col_type = "categorical"
        columns_info.append({"name": col, "type": col_type})
    
    return {"success": True, "columns": columns_info}
@app.get("/get-data")
def get_data():
    global df_cache
    if df_cache is None:
        return {"success": False, "message": "No data available"}
    return {"success": True, "data": df_cache.to_dict(orient="records")}
@app.post("/ai-insights")
async def ai_insights():
    global df_cache
    if df_cache is None or df_cache.empty:
        return {"success": False, "message": "No data provided. Please upload data first."}

    # Run forecast and anomaly detection automatically
    forecast_result = generate_forecast(df_cache, periods=7)
    anomaly_result = detect_anomalies(df_cache)

    # Generate recommendations based on both
    insights_result = generate_recommendations(df_cache, forecast_result, anomaly_result)

    return {
        "success": True,
        "forecast": forecast_result,
        "anomaly": anomaly_result,
        "insights": insights_result
    }
@app.post("/recommendation")
async def recommendation():
    global df_cache
    if df_cache is None or df_cache.empty:
        return {"success": False, "message": "No data provided. Please upload a dataset first."}

    try:
        recommendations = generate_recommendations(df_cache)
        return {"success": True, "recommendations": recommendations}
    except Exception as e:
        return {"success": False, "message": str(e)}
@app.get("/kpis")
def get_kpis():
    global df_cache
    if df_cache is None or df_cache.empty:
        return {"success": False, "message": "No data available"}

    try:
        numeric_cols = df_cache.select_dtypes(include="number").columns
        if len(numeric_cols) == 0:
            return {"success": False, "message": "No numeric data found"}

        value_col = numeric_cols[0]
        total_sales = round(float(df_cache[value_col].sum()), 2)
        avg_sales = round(float(df_cache[value_col].mean()), 2)
        max_sales = round(float(df_cache[value_col].max()), 2)

        # Calculate growth trend (last 2 points)
        trend = None
        if len(df_cache) >= 2:
            trend = round(float(df_cache[value_col].iloc[-1] - df_cache[value_col].iloc[-2]), 2)

        return {
            "success": True,
            "kpis": {
                "total_sales": total_sales,
                "average_sales": avg_sales,
                "max_sales": max_sales,
                "rows": int(len(df_cache)),
                "trend": trend
            }
        }
    except Exception as e:
        return {"success": False, "message": str(e)}
