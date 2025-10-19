from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter()

class BmiRequest(BaseModel):
    weight: float = Field(..., gt=0, description="Weight in kilograms")
    height_cm: float = Field(..., gt=0, description="Height in centimeters")

class BmiResponse(BaseModel):
    bmi: float
    category: str

def classify(bmi: float) -> str:
    if bmi < 18.5:
        return "Underweight"
    if bmi < 25:
        return "Normal weight"
    if bmi < 30:
        return "Overweight"
    return "Obesity"

@router.post("/", response_model=BmiResponse)
def calculate_bmi(payload: BmiRequest):
    h_m = payload.height_cm / 100.0
    if h_m <= 0:
        raise HTTPException(status_code=400, detail="Height must be > 0")
    bmi = round(payload.weight / (h_m * h_m), 2)
    return {"bmi": bmi, "category": classify(bmi)}