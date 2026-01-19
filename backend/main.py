from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import random
from datetime import datetime
from fastapi.middleware.cors import CORSMiddleware
from model import predict_risk

app = FastAPI(title="Home Care Risk Monitoring API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev, allow all. In prod, specify domain.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated Database
patients = {
    "1": {"id": "1", "name": "John Doe", "age": 75, "history": []},
    "2": {"id": "2", "name": "Jane Smith", "age": 82, "history": []},
}

class VitalSign(BaseModel):
    patient_id: str
    age: int # Added Age
    heart_rate: int
    systolic_bp: int
    diastolic_bp: int
    spo2: int       # Added SpO2
    temperature: float # Added Temp
    movement_activity: float  # 0.0 to 1.0 (0 = no movement)
    timestamp: datetime = None

class RiskAssessment(BaseModel):
    patient_id: str
    risk_level: str  # Low, Medium, High
    confidence: float
    timestamp: datetime

@app.get("/")
def read_root():
    return {"status": "System Online", "model_status": "Active (Random Forest)"}

@app.post("/api/vitals", response_model=RiskAssessment)
def record_vitals(vitals: VitalSign):
    if vitals.patient_id not in patients:
        # Auto-create patient if new for easier demoing
        patients[vitals.patient_id] = {
            "id": vitals.patient_id, 
            "name": f"Patient {vitals.patient_id}", 
            "age": vitals.age, 
            "history": []
        }
    
    if vitals.timestamp is None:
        vitals.timestamp = datetime.now()
        
    # Analyze risk
    risk_level, confidence = predict_risk(
        vitals.age,
        vitals.heart_rate, 
        vitals.systolic_bp, 
        vitals.diastolic_bp, 
        vitals.spo2,
        vitals.temperature,
        vitals.movement_activity
    )
    
    assessment = RiskAssessment(
        patient_id=vitals.patient_id,
        risk_level=risk_level,
        confidence=confidence,
        timestamp=vitals.timestamp
    )
    
    # Store history
    patients[vitals.patient_id]["history"].append({
        "vitals": vitals.dict(),
        "assessment": assessment.dict()
    })
    
    return assessment

@app.get("/api/patients")
def get_patients():
    return list(patients.values())

@app.get("/api/history/{patient_id}")
def get_history(patient_id: str):
    if patient_id not in patients:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patients[patient_id]["history"]
