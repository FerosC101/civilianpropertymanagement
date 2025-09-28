// App.tsx
import React from 'react';
import { Layout } from './components/layout/Layout';
import { User } from './types';
import './styles/globals.css';

function App() {
    // Mock user data - in a real app, this would come from authentication/API
    const user: User = {
        name: 'Nash Ayelet',
        privilege: 'Residential Privilege',
        building: 'Building A',
        unit: 'Unit 205'
    };

    return (
        <Layout user={user}>
            <div className="homepage">
                <div className="dashboard-grid">
                    <h2 style={{ gridColumn: '1 / -1', marginBottom: '2rem' }}>
                        Property Management Dashboard
                    </h2>
                    <p style={{ gridColumn: '1 / -1', color: '#666', marginBottom: '2rem' }}>
                        This is where your widgets will be placed. The layout is ready for:
                    </p>
                    <ul style={{ gridColumn: '1 / -1', marginBottom: '2rem', paddingLeft: '2rem' }}>
                        <li>Room Booking Widget</li>
                        <li>Booking Details Widget</li>
                        <li>Recent Activity Widget</li>
                        <li>Property Stats Widget</li>
                        <li>Quick Book Widget</li>
                        <li>Welcome Widget</li>
                    </ul>
                </div>
            </div>
        </Layout>
    );
}

export default App;