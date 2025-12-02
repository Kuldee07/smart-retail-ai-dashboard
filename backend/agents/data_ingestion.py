# import pandas as pd
# import os

# def load_data():
#     file_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "simulated_data.csv")
#     file_path = os.path.abspath(file_path)
    
#     try:
#         df = pd.read_csv(file_path, parse_dates=["timestamp"])
#         return {
#             "status": "success",
#             "message": f"Loaded {len(df)} rows",
#             "columns": df.columns.tolist()
#         }
#     except FileNotFoundError:
#         return {
#             "status": "error",
#             "message": f"File not found at: {file_path}"
#         }

import pandas as pd
from fastapi import UploadFile
from io import StringIO

async def load_csv_data(file: UploadFile):
    content = await file.read()
    df = pd.read_csv(StringIO(content.decode("utf-8")))

    if df.empty:
        raise ValueError("Uploaded file is empty")

    if "product_id" not in df.columns or "sales" not in df.columns:
        raise ValueError("CSV must contain 'product_id' and 'sales' columns")

    return df
