# Home Care Risk Monitoring System

An end-to-end AI-powered system for real-time patient risk monitoring in home care settings.

## 🚀 Overview

This project implements a full-stack solution to monitor patient vital signs and predict health risks using Machine Learning. It consists of:
- **Backend**: Python FastAPI service that ingests vital signs and assesses risk using a **Random Forest Classifier**.
- **Frontend**: Modern React dashboard that visualizes real-time patient data (Heart Rate, BP, SpO2, Temp, etc.).
- **AI Model**: Trained on a synthetic dataset to detect High/Medium/Low risk based on 7 health parameters.

## ✨ Features

- **Real-Time Monitoring**: Live dashboard updates every 5 seconds.
- **AI Risk Prediction**: Uses Random Forest to predict risk with confidence scores.
- **Comprehensive Vitals**: Monitors Heart Rate, Blood Pressure, SpO2, Temperature, Age, and Activity Level.
- **Synthetic Data Simulation**: Auto-generates realistic patient data streams for demonstration.
- **Add Patient**: Interface to dynamically add new patients to the monitoring loop.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, CSS Modules (Glassmorphism UI).
- **Backend**: FastAPI, Uvicorn.
- **Machine Learning**: Scikit-Learn (Random Forest), Pandas, NumPy.
- **Data**: Synthetic dataset generator included.

## ⚡ Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+

### 1-Click Run (Windows)
Run the included PowerShell script to start both services:
```powershell
./run_project.ps1
```

### Manual Setup

**Backend**
```bash
cd backend
pip install -r requirements.txt
python dataset_generator.py # Generates training data
uvicorn main:app --reload
```
*Server runs at http://localhost:8000*

**Frontend**
```bash
cd frontend
npm install
npm run dev
```
*Dashboard runs at http://localhost:5173*
