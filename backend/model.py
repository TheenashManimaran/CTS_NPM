import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import os

class RiskModel:
    def __init__(self):
        self.model = None
        self.accuracy = 0.0
        self.train_model()
        
    def train_model(self):
        data_path = "health_data.csv"
        if not os.path.exists(data_path):
            print("Dataset not found. Generating default data...")
            # Fallback if file missing (shouldn't happen in our flow)
            return

        df = pd.read_csv(data_path)
        
        # Features & Target
        X = df.drop("risk_level", axis=1)
        y = df["risk_level"]
        
        # Split & Train
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        
        preds = self.model.predict(X_test)
        self.accuracy = accuracy_score(y_test, preds)
        print(f"Model trained with accuracy: {self.accuracy:.2f}")

    def predict(self, age, hr, sbp, dbp, spo2, temp, movement):
        if not self.model:
            return "Unknown", 0.0
            
        # Create input array
        input_data = pd.DataFrame([{
            "age": age,
            "heart_rate": hr,
            "systolic_bp": sbp,
            "diastolic_bp": dbp,
            "spo2": spo2,
            "temperature": temp,
            "movement": movement
        }])
        
        # Prediction
        risk_level = self.model.predict(input_data)[0]
        
        # Confidence (probability of the predicted class)
        probs = self.model.predict_proba(input_data)
        confidence = np.max(probs)
        
        return risk_level, float(confidence)

# Initialize global instance
risk_model = RiskModel()

def predict_risk(age, hr, sbp, dbp, spo2, temp, movement):
    return risk_model.predict(age, hr, sbp, dbp, spo2, temp, movement)

