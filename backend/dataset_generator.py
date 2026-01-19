import pandas as pd
import numpy as np
import random

def generate_health_data(num_samples=2000):
    """
    Generates a synthetic dataset for Home Care Risk Monitoring.
    Features: Age, Heart Rate, Systolic BP, Diastolic BP, SpO2, Temperature, Movement
    Target: Risk Level (Low, Medium, High)
    """
    data = []
    
    for _ in range(num_samples):
        # Base demographics
        age = random.randint(60, 95)
        
        # Determine base health profile (Healthy, Chronic, Acute Issue)
        profile = np.random.choice(['healthy', 'chronic', 'acute'], p=[0.5, 0.3, 0.2])
        
        if profile == 'healthy':
            hr = int(np.random.normal(70, 10))
            sbp = int(np.random.normal(120, 10))
            dbp = int(np.random.normal(80, 5))
            spo2 = int(np.random.choice(range(95, 101)))
            temp = round(np.random.normal(36.6, 0.2), 1)
            movement = round(np.random.uniform(0.3, 1.0), 2) # Active
            
        elif profile == 'chronic':
            hr = int(np.random.normal(85, 12))
            sbp = int(np.random.normal(140, 15))
            dbp = int(np.random.normal(90, 8))
            spo2 = int(np.random.choice(range(90, 97)))
            temp = round(np.random.normal(36.7, 0.3), 1)
            movement = round(np.random.uniform(0.1, 0.5), 2) # Less active
            
        elif profile == 'acute':
            # Critical conditions (High fever, Hypoxia, Tachycardia, etc.)
            condition = random.choice(['fever', 'hypoxia', 'hypertension', 'arrhythmia'])
            
            hr = int(np.random.normal(80, 10))
            sbp = int(np.random.normal(130, 15))
            dbp = int(np.random.normal(85, 10))
            spo2 = int(np.random.choice(range(92, 99)))
            temp = round(np.random.normal(37.0, 0.5), 1)
            movement = round(np.random.uniform(0.1, 0.4), 2)

            if condition == 'fever':
                temp = round(np.random.normal(38.5, 0.8), 1)
                hr += 20
            elif condition == 'hypoxia':
                spo2 = int(np.random.choice(range(80, 91)))
                hr += 15
            elif condition == 'hypertension':
                sbp = int(np.random.normal(170, 15))
                dbp = int(np.random.normal(100, 10))
            elif condition == 'arrhythmia':
                hr = int(np.random.normal(130, 20))
                movement = 0.05 # Distress, not moving
        
        # Assign Risk Logic (Simulation of "Ground Truth")
        risk = "Low"
        
        # High Risk Rules
        if (hr > 120 or hr < 45) or (spo2 < 90) or (temp > 38.5) or (sbp > 180):
            risk = "High"
        # Medium Risk Rules
        elif (hr > 100 or hr < 55) or (spo2 < 94) or (temp > 37.8) or (sbp > 150) or (sbp < 90):
            risk = "Medium"
        elif movement < 0.1: # Very low movement might be concerning
            risk = "Medium"
            
        data.append({
            "age": age,
            "heart_rate": hr,
            "systolic_bp": sbp,
            "diastolic_bp": dbp,
            "spo2": spo2,
            "temperature": temp,
            "movement": movement,
            "risk_level": risk
        })
        
    df = pd.DataFrame(data)
    df.to_csv("health_data.csv", index=False)
    print(f"Generated {num_samples} synthetic records to 'health_data.csv'")

if __name__ == "__main__":
    generate_health_data()
