"""FastAPI backend for Navi Mumbai House Price Prediction."""

import pickle
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List

app = FastAPI(
    title="Navi Mumbai House Price Predictor",
    description="API to predict house prices in Navi Mumbai based on machine learning.",
    version="1.0.0",
)

# Enable CORS for Next.js frontend
# In production, specify the Vercel URL in allow_origins for better security.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and metadata
try:
    with open("model.pkl", "rb") as f:
        model = pickle.load(f)
    with open("metadata.pkl", "rb") as f:
        metadata = pickle.load(f)
    columns = metadata["columns"]
except FileNotFoundError:
    print("Model files not found. Please run training script first.")
    model = None
    columns = []

class PredictionInput(BaseModel):
    """Input features for house price prediction."""
    location: str = Field(..., description="The name of the locality in Navi Mumbai.")
    area: float = Field(..., gt=0, description="Total area in square feet.")
    bhk: int = Field(..., gt=0, description="Number of bedrooms.")
    bathrooms: int = Field(..., gt=0, description="Number of bathrooms.")

class PredictionOutput(BaseModel):
    """Output containing the predicted price."""
    predicted_price: float = Field(..., description="Estimated price in Lakhs (INR).")
    location: str
    area: float
    bhk: int

@app.get("/")
def read_root():
    """Health check endpoint."""
    return {"status": "ok", "message": "Navi Mumbai House Price Predictor API is running."}

@app.get("/locations")
def get_locations():
    """Returns a list of supported locations for prediction.
    
    Returns:
        dict: A dictionary containing a sorted list of supported location names.
    """
    # Extract locations from columns (excluding numerical feature columns)
    feature_cols = ["area", "bhk", "bathrooms"]
    supported_locations = [col for col in columns if col not in feature_cols]
    return {"locations": sorted(supported_locations)}

@app.post("/predict", response_model=PredictionOutput)
def predict_price(data: PredictionInput):
    """Predicts house price based on inputs."""
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded.")

    # Prepare input vector
    input_df = pd.DataFrame(columns=columns)
    input_df.loc[0] = 0  # Initialize with zeros
    
    input_df.at[0, "area"] = data.area
    input_df.at[0, "bhk"] = data.bhk
    input_df.at[0, "bathrooms"] = data.bathrooms
    
    # Set the location flag to 1 if it exists in columns
    if data.location in input_df.columns:
        input_df.at[0, data.location] = 1
    # Else, it's treated as 'other' (which was dropped during one-hot)
    
    try:
        prediction = model.predict(input_df)[0]
        return {
            "predicted_price": round(float(prediction), 2),
            "location": data.location,
            "area": data.area,
            "bhk": data.bhk
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
