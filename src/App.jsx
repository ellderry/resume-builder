import React, { useState } from 'react';
import { PenTool, LayoutDashboard } from 'lucide-react';
import ResumeBuilder from './components/ResumeBuilder';
import Dashboard from './components/Dashboard';

function App() {
    const [activeView, setActiveView] = useState('builder'); // 'builder' or 'dashboard'

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="app-logo">
                    <PenTool size={24} />
                    <span>ResumeBuilder<span style={{ color: 'var(--text-primary)' }}>Pro</span></span>
                </div>

                <nav className="app-nav">
                    <button
                        className={`nav-link ${activeView === 'builder' ? 'active' : ''}`}
                        onClick={() => setActiveView('builder')}
                    >
                        Builder Studio
                    </button>
                    <button
                        className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveView('dashboard')}
                    >
                        Analytics Dashboard
                    </button>
                </nav>
            </header>

            <main className="app-main">
                {activeView === 'builder' ? <ResumeBuilder /> : <Dashboard />}
            </main>
        </div>
    );
}

export default App;
