import { useState, useEffect } from 'react'
import { Activity, Users, AlertTriangle } from 'lucide-react'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <>
      <header className="glass-header">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'linear-gradient(135deg, #38bdf8, #2563eb)', padding: '0.5rem', borderRadius: '8px', display: 'flex' }}>
              <Activity size={24} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '1.25rem' }}>RiskMonitor AI</h1>
              <p style={{ fontSize: '0.75rem', margin: 0, color: '#94a3b8' }}>Home Care Systems</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {/* Placeholder for future nav or user profile */}
          </div>
        </div>
      </header>

      <main style={{ flex: 1, paddingBottom: '4rem' }}>
        <Dashboard />
      </main>
    </>
  )
}

export default App
