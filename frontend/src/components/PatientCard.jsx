import { useState } from 'react'
import { Heart, Activity, ArrowUp, AlertTriangle, CheckCircle, Thermometer, Wind } from 'lucide-react'

const PatientCard = ({ patient }) => {
    // Get latest assessment if available, else show pending
    const lastHistory = patient.history && patient.history.length > 0
        ? patient.history[patient.history.length - 1]
        : null;

    const riskLevel = lastHistory?.assessment.risk_level || "Unknown";
    const vitals = lastHistory?.vitals || {};

    const getStatusStyle = (risk) => {
        switch (risk) {
            case 'High': return 'status-high';
            case 'Medium': return 'status-medium';
            default: return 'status-low';
        }
    }

    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div className="card-header">
                <div>
                    <h3 style={{ fontSize: '1.25rem' }}>{patient.name}</h3>
                    <p style={{ fontSize: '0.875rem' }}>ID: {patient.id} • Age: {patient.age}</p>
                </div>
                <span className={`status-badge ${getStatusStyle(riskLevel)}`}>
                    {riskLevel} Risk
                </span>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {/* Heart Rate */}
                <div className="stat-row" style={{ flexDirection: 'column', gap: '0.25rem' }}>
                    <span className="stat-label flex-center">
                        <Heart size={14} className="text-secondary" /> Heart Rate
                    </span>
                    <span className="stat-value">{vitals.heart_rate || '--'} <span style={{ fontSize: '0.7em' }}>bpm</span></span>
                </div>

                {/* Blood Pressure */}
                <div className="stat-row" style={{ flexDirection: 'column', gap: '0.25rem' }}>
                    <span className="stat-label flex-center">
                        <Activity size={14} className="text-secondary" /> BP
                    </span>
                    <span className="stat-value">{vitals.systolic_bp || '--'}/{vitals.diastolic_bp || '--'}</span>
                </div>

                {/* SpO2 */}
                <div className="stat-row" style={{ flexDirection: 'column', gap: '0.25rem' }}>
                    <span className="stat-label flex-center">
                        <Wind size={14} className="text-secondary" /> SpO2
                    </span>
                    <span className="stat-value">{vitals.spo2 || '--'}%</span>
                </div>

                {/* Temp */}
                <div className="stat-row" style={{ flexDirection: 'column', gap: '0.25rem' }}>
                    <span className="stat-label flex-center">
                        <Thermometer size={14} className="text-secondary" /> Temp
                    </span>
                    <span className="stat-value">{vitals.temperature || '--'}°C</span>
                </div>
            </div>

            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span>Confidence: {lastHistory?.assessment.confidence ? (lastHistory.assessment.confidence * 100).toFixed(1) + '%' : '--'}</span>
                    <span>Updated: {lastHistory?.assessment.timestamp ? new Date(lastHistory.assessment.timestamp).toLocaleTimeString() : 'Never'}</span>
                </div>
            </div>
        </div>
    )
}

export default PatientCard
