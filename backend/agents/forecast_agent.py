
# import pandas as pd
# from prophet import Prophet
# from sklearn.metrics import mean_absolute_percentage_error

# def generate_forecast(df: pd.DataFrame, periods: int = 7) -> dict:
#     try:
#         # Detect date column
#         date_cols = [col for col in df.columns if "date" in col.lower()]
#         if not date_cols:
#             return {"success": False, "message": "No date column found for forecasting."}
#         date_col = date_cols[0]

#         # Detect target numeric column
#         numeric_cols = df.select_dtypes(include="number").columns
#         if len(numeric_cols) == 0:
#             return {"success": False, "message": "No numeric column found for forecasting."}
#         value_col = numeric_cols[0]

#         # Prepare data for Prophet
#         ts_df = df[[date_col, value_col]].rename(columns={date_col: "ds", value_col: "y"})
#         ts_df["ds"] = pd.to_datetime(ts_df["ds"])

#         # Train Prophet model
#         model = Prophet(daily_seasonality=True, yearly_seasonality=True)
#         model.fit(ts_df)

#         # Create future dataframe
#         future = model.make_future_dataframe(periods=periods)
#         forecast = model.predict(future)

#         # Calculate accuracy on historical data
#         forecasted = forecast[["ds", "yhat"]].iloc[:-periods]
#         actual = ts_df["y"]
#         mape = mean_absolute_percentage_error(actual, forecasted["yhat"])

#         return {
#             "success": True,
#             "forecast": forecast[["ds", "yhat", "yhat_lower", "yhat_upper"]].tail(periods).to_dict(orient="records"),
#             "mape": round(mape, 4)
#         }
#     except Exception as e:
#         return {"success": False, "message": str(e)}


import pandas as pd
from prophet import Prophet
from sklearn.metrics import mean_absolute_percentage_error

def generate_forecast(df: pd.DataFrame, periods: int = 7) -> dict:
    try:
        # Detect date column
        date_cols = [col for col in df.columns if "date" in col.lower()]
        if not date_cols:
            return {"success": False, "message": "No date column found for forecasting."}
        date_col = date_cols[0]

        # Detect target numeric column
        numeric_cols = df.select_dtypes(include="number").columns
        if len(numeric_cols) == 0:
            return {"success": False, "message": "No numeric column found for forecasting."}
        value_col = numeric_cols[0]

        # Prepare data for Prophet
        ts_df = df[[date_col, value_col]].rename(columns={date_col: "ds", value_col: "y"})
        ts_df["ds"] = pd.to_datetime(ts_df["ds"])

        # Train Prophet model
        model = Prophet(daily_seasonality=True, yearly_seasonality=True)
        model.fit(ts_df)

        # Create future dataframe
        future = model.make_future_dataframe(periods=periods)
        forecast = model.predict(future)

        # Calculate accuracy on historical data
        forecasted = forecast.iloc[:len(ts_df)]  # match historical size
        actual = ts_df["y"]

        # Align lengths
        min_len = min(len(actual), len(forecasted))
        actual = actual.iloc[:min_len]
        predicted = forecasted["yhat"].iloc[:min_len]

        mape = mean_absolute_percentage_error(actual, predicted)

        return {
            "success": True,
            "forecast": forecast[["ds", "yhat", "yhat_lower", "yhat_upper"]]
                        .tail(periods).to_dict(orient="records"),
            "mape": round(mape, 4)
        }
    except Exception as e:
        return {"success": False, "message": str(e)}
