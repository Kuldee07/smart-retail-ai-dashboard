# import pandas as pd
# import os

# def recommend_products():
#     file_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'simulated_data.csv'))

#     try:
#         df = pd.read_csv(file_path)
#         df.columns = df.columns.str.strip()  # 🚨 Strip extra spaces
#         if 'timestamp' not in df.columns:
#             return {"error": f"'timestamp' column missing. Found: {df.columns.tolist()}"}

#         df['timestamp'] = pd.to_datetime(df['timestamp'])

#         # Simple recommendation: Top 3 selling products
#         top_products = (
#             df.groupby("product")["sales"]
#             .sum()
#             .sort_values(ascending=False)
#             .head(3)
#             .reset_index()
#         )

#         return top_products.to_dict(orient="records")

#     except Exception as e:
#         return {"error": str(e)}

# 
# backend/agents/recommendation_agent.py
# import pandas as pd

# def generate_recommendations(df: pd.DataFrame, forecast_result=None, anomaly_result=None) -> dict:
#     try:
#         insights = []

#         # Trend-based recommendations
#         if forecast_result and forecast_result.get("success"):
#             last_forecast = forecast_result["forecast"]
#             trend = last_forecast[-1]["yhat"] - last_forecast[0]["yhat"]
#             if trend < 0:
#                 insights.append("Sales forecast shows decline. Consider promotional discounts.")
#             else:
#                 insights.append("Sales forecast shows growth. Optimize inventory levels.")

#         # Anomaly-based recommendations
#         if anomaly_result and anomaly_result.get("total_anomalies", 0) > 0:
#             insights.append(f"{anomaly_result['total_anomalies']} anomalies detected. Investigate data quality or operational issues.")

#         # Generic insights
#         insights.append("Review top-performing categories and optimize marketing spend.")
#         insights.append("Automate restocking for high-demand products.")

#         return {"success": True, "recommendations": insights}
#     except Exception as e:
#         return {"success": False, "message": str(e)}



import pandas as pd

def generate_recommendations(df: pd.DataFrame, forecast_result=None, anomaly_result=None) -> dict:
    try:
        insights = []

        # Validate data
        if df is None or df.empty:
            return {"success": False, "message": "No data available for generating recommendations."}

        # Forecast-based insights
        if forecast_result and forecast_result.get("success"):
            forecast = forecast_result.get("forecast", [])
            if forecast and len(forecast) >= 2:
                trend = forecast[-1]["yhat"] - forecast[0]["yhat"]
                if trend < 0:
                    insights.append("📉 Sales forecast shows a decline. Consider launching promotional discounts or customer loyalty programs.")
                else:
                    insights.append("📈 Sales forecast shows growth. Optimize inventory and scale supply chain to avoid stockouts.")
            else:
                insights.append("⚠️ Forecast data is insufficient for trend analysis.")

        # Anomaly-based insights
        if anomaly_result and anomaly_result.get("total_anomalies", 0) > 0:
            count = anomaly_result.get("total_anomalies", 0)
            insights.append(f"⚠️ {count} anomalies detected. Investigate operational or data quality issues immediately.")

        # Generic performance insights (based on dataset)
        numeric_cols = df.select_dtypes(include="number").columns.tolist()
        if numeric_cols:
            for col in numeric_cols[:2]:  # Limit to 2 key metrics for clarity
                avg_value = df[col].mean()
                max_value = df[col].max()
                insights.append(f"✅ For '{col}', average value is {avg_value:.2f}, peak observed is {max_value}. Adjust strategy accordingly.")

        # Category insights
        cat_cols = df.select_dtypes(include="object").columns.tolist()
        if cat_cols:
            for col in cat_cols[:1]:  # Focus on 1 key category for recommendations
                top_category = df[col].value_counts().idxmax()
                insights.append(f"🏷 In '{col}', most frequent category is '{top_category}'. Consider targeted marketing campaigns here.")

        # Add generic fallback advice
        insights.append("💡 Review top-performing categories and optimize marketing spend.")
        insights.append("🔄 Automate restocking for high-demand products.")

        return {"success": True, "recommendations": insights}

    except Exception as e:
        return {"success": False, "message": str(e)}
