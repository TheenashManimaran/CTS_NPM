import { useState, useEffect } from 'react'
import { RefreshCw, Plus, Users } from 'lucide-react'
import PatientCard from './PatientCard'

const Dashboard = () => {
    const [patients, setPatients] = useState([])
    const [loading, setLoading] = useState(true)
    const [lastUpdated, setLastUpdated] = useState(new Date())

    // Simulated fetch (replace with API call)
    // Note: In real app, we would fetch from http://localhost:8000/api/patients
    // For this demo without running backend simultaneously in this environment easily, 
    // I will add a fallback or try to fetch.

    const fetchPatients = async () => {
        setLoading(true)
        try {
            // Trying to connect to the backend we built
            // If it fails (cors/not running), use mock data for demo visual
            const response = await fetch('http://localhost:8000/api/patients')
            if (!response.ok) throw new Error('Failed to fetch')
            const data = await response.json()
            setPatients(data)
        } catch (err) {
            console.log("Backend not reachable, using mock data for UI demo")
            // Mock data for immediate visual gratification if backend isn't up
            setPatients([
                { id: "1", name: "John Doe", age: 75, history: [] },
                { id: "2", name: "Jane Smith", age: 82, history: [] },
                { id: "3", name: "Robert Johnson", age: 68, history: [] }
            ])
        } finally {
            setLoading(false)
            setLastUpdated(new Date())
        }
    }

    const [demoPatients, setDemoPatients] = useState([
        { id: "1", name: "John Doe", age: 75, condition: "chronic" },
        { id: "2", name: "Jane Smith", age: 82, condition: "healthy" },
        { id: "3", name: "Robert Johnson", age: 68, condition: "acute" },
        { id: "4", name: "Emily Davis", age: 90, condition: "chronic" }
    ])
    const [showAddModal, setShowAddModal] = useState(false)
    const [newPatient, setNewPatient] = useState({ name: '', age: '', condition: 'healthy' })

    const handleAddPatient = (e) => {
        e.preventDefault()
        const id = (demoPatients.length + 1).toString()
        setDemoPatients([...demoPatients, { ...newPatient, id }])
        setShowAddModal(false)
        setNewPatient({ name: '', age: '', condition: 'healthy' })
    }

    const simulateNewData = async () => {
        // This function simulates hardware sending data to our backend
        // We will generate random vitals for our demo patients and send them to the API
        for (const p of demoPatients) {
            let hr, sbp, dbp, spo2, temp, move;

            // Simple randomization logic based on "condition" to show variety
            if (p.condition === 'healthy') {
                hr = 60 + Math.floor(Math.random() * 20);
                sbp = 110 + Math.floor(Math.random() * 20);
                dbp = 70 + Math.floor(Math.random() * 10);
                spo2 = 96 + Math.floor(Math.random() * 4);
                temp = 36.5 + Math.random();
                move = 0.5 + Math.random() * 0.5;
            } else if (p.condition === 'chronic') {
                hr = 80 + Math.floor(Math.random() * 30);
                sbp = 130 + Math.floor(Math.random() * 30);
                dbp = 85 + Math.floor(Math.random() * 15);
                spo2 = 92 + Math.floor(Math.random() * 6);
                temp = 36.6 + Math.random();
                move = 0.2 + Math.random() * 0.3;
            } else { // Acute/High Risk Simulation
                hr = 90 + Math.floor(Math.random() * 50); // Tachycardia
                sbp = 140 + Math.floor(Math.random() * 40);
                dbp = 90 + Math.floor(Math.random() * 20);
                spo2 = 85 + Math.floor(Math.random() * 10); // Hypoxia
                temp = 37 + Math.random() * 2; // Fever possibility
                move = 0.05; // Still
            }

            try {
                await fetch('http://localhost:8000/api/vitals', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        patient_id: p.id,
                        // If name is new, backend will auto-create
                        name: p.name, // Include name for new patient creation on backend
                        age: parseInt(p.age),
                        heart_rate: hr,
                        systolic_bp: sbp,
                        diastolic_bp: dbp,
                        spo2: spo2,
                        temperature: parseFloat(temp.toFixed(1)),
                        movement_activity: parseFloat(move.toFixed(2))
                    })
                });
            } catch (e) {
                console.error("Simulation error", e);
            }
        }
        // After sending new data, fetch the latest state
        fetchPatients();
    }

    useEffect(() => {
        // Initial load
        simulateNewData(); // Populate initial data
        const interval = setInterval(simulateNewData, 5000); // Simulate incoming data streams
        return () => clearInterval(interval);
    }, [demoPatients]) // Re-run effect when patient list changes to include new ones in simulation

    return (
        <div className="container" style={{ position: 'relative' }}>
            <div className="card-header" style={{ marginTop: '2rem' }}>
                <div>
                    <h2>Patient Monitoring</h2>
                    <p>Real-time risk assessment driven by Random Forest ML Model</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" onClick={() => setShowAddModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#10b981' }}>
                        <Plus size={16} /> Add Patient
                    </button>
                    <button className="btn-primary" onClick={simulateNewData} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RefreshCw size={16} /> Simulate New Vitals
                    </button>
                </div>
            </div>

            <div className="grid-dashboard">
                {patients.length === 0 ? (
                    <p>Waiting for data stream...</p>
                ) : (
                    patients.map(patient => (
                        <PatientCard key={patient.id} patient={patient} />
                    ))
                )}
            </div>

            {/* Simple Modal */}
            {showAddModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 100
                }}>
                    <div className="glass-panel" style={{ padding: '2rem', width: '400px', background: '#1e293b' }}>
                        <h3>Add New Patient</h3>
                        <form onSubmit={handleAddPatient} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <input
                                placeholder="Name"
                                value={newPatient.name}
                                onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
                                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: 'white' }}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Age"
                                value={newPatient.age}
                                onChange={e => setNewPatient({ ...newPatient, age: e.target.value })}
                                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: 'white' }}
                                required
                            />
                            <select
                                value={newPatient.condition}
                                onChange={e => setNewPatient({ ...newPatient, condition: e.target.value })}
                                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #475569', background: '#0f172a', color: 'white' }}
                            >
                                <option value="healthy">Healthy Profile</option>
                                <option value="chronic">Chronic Condition Profile</option>
                                <option value="acute">Acute/High Risk Profile</option>
                            </select>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Add</button>
                                <button type="button" onClick={() => setShowAddModal(false)} style={{ padding: '0.5rem', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard

