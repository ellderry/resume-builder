import React, { useState } from 'react';
import { DollarSign, Users, TrendingUp, CreditCard } from 'lucide-react';

const Dashboard = () => {
    const [traffic, setTraffic] = useState(15000);
    const [conversionRate, setConversionRate] = useState(3.5);
    const [pricing, setPricing] = useState(12.99);

    const monthlySubscribers = Math.round(traffic * (conversionRate / 100));
    const monthlyRevenue = Math.round(monthlySubscribers * pricing);
    const yearlyRevenue = monthlyRevenue * 12;

    return (
        <div className="animate-fade-in" style={{ padding: '40px', width: '100%', maxWidth: '1200px', margin: '0 auto', overflowY: 'auto' }}>

            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Revenue Analytics</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Projected SaaS revenue based on your traffic and conversion metrics.</p>
            </div>

            {/* Top Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>

                <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--brand-light)', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Monthly MRR</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>${monthlyRevenue.toLocaleString()}</div>
                    </div>
                </div>

                <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#dcfce7', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Yearly ARR</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>${yearlyRevenue.toLocaleString()}</div>
                    </div>
                </div>

                <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f3e8ff', color: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Users size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Active Subscribers</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-primary)' }}>{monthlySubscribers.toLocaleString()}</div>
                    </div>
                </div>
            </div>

            {/* Interactive Sliders */}
            <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <TrendingUp size={20} color="var(--brand-primary)" /> Growth Metric Simulator
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <label style={{ fontWeight: '500' }}>Monthly Visitors (Traffic)</label>
                            <span style={{ fontWeight: '600', color: 'var(--brand-primary)' }}>{traffic.toLocaleString()}</span>
                        </div>
                        <input
                            type="range" min="1000" max="100000" step="1000"
                            value={traffic} onChange={(e) => setTraffic(Number(e.target.value))}
                            style={{ width: '100%', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
                        />
                    </div>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <label style={{ fontWeight: '500' }}>Conversion to Paid (%)</label>
                            <span style={{ fontWeight: '600', color: 'var(--brand-primary)' }}>{conversionRate.toFixed(1)}%</span>
                        </div>
                        <input
                            type="range" min="0.1" max="10" step="0.1"
                            value={conversionRate} onChange={(e) => setConversionRate(Number(e.target.value))}
                            style={{ width: '100%', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
                        />
                    </div>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <label style={{ fontWeight: '500' }}>Monthly Price ($)</label>
                            <span style={{ fontWeight: '600', color: 'var(--brand-primary)' }}>${pricing.toFixed(2)}</span>
                        </div>
                        <input
                            type="range" min="2.99" max="49.99" step="1"
                            value={pricing} onChange={(e) => setPricing(Number(e.target.value))}
                            style={{ width: '100%', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
                        />
                    </div>

                </div>
            </div>

            {/* Information Alert */}
            <div style={{ backgroundColor: 'var(--brand-light)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid #bfdbfe', display: 'flex', gap: '16px' }}>
                <CreditCard color="var(--brand-primary)" size={24} style={{ flexShrink: 0 }} />
                <div>
                    <h4 style={{ color: 'var(--brand-hover)', marginBottom: '4px', fontWeight: '600' }}>Monetization Strategy</h4>
                    <p style={{ color: '#1e3a8a', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        A standard freemium model allows users to build their resume and export low-res PDFs for free.
                        By locking premium templates, higher-quality exports, and AI-assisted rewriting behind a ${pricing} paywall,
                        you can achieve the projected ${monthlyRevenue.toLocaleString()} MRR shown above.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
