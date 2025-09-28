// components/widgets/WelcomeWidget.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { User } from '../../types';

interface WelcomeWidgetProps {
    user: User;
}

export const WelcomeWidget: React.FC<WelcomeWidgetProps> = ({ user }) => {
    return (
        <Card className="welcome-widget" padding="large">
            <div className="welcome-content">
                <div className="welcome-header">
                    <Avatar user={user} size="large" />
                    <div className="welcome-info">
                        <h2 className="welcome-title">
                            Welcome back, {user.name}!
                        </h2>
                        <p className="welcome-subtitle">
                            {user.privilege} • {user.building}, {user.unit}
                        </p>
                    </div>
                </div>

                <div className="welcome-stats">
                    <div className="stat-item">
                        <span className="stat-number">5</span>
                        <span className="stat-label">Active Bookings</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">12</span>
                        <span className="stat-label">Available Rooms</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">3</span>
                        <span className="stat-label">Pending Requests</span>
                    </div>
                </div>
            </div>
        </Card>
    );
};