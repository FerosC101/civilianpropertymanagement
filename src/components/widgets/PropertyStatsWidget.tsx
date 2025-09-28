// components/widgets/PropertyStatsWidget.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { PropertyStats } from '../../types';

export const PropertyStatsWidget: React.FC = () => {
    const stats: PropertyStats = {
        totalRooms: 45,
        availableRooms: 12,
        occupancyRate: 73,
        maintenanceRequests: 8
    };

    const statsItems = [
        {
            label: 'Total Rooms',
            value: stats.totalRooms,
            icon: '🏢',
            color: 'blue'
        },
        {
            label: 'Available Now',
            value: stats.availableRooms,
            icon: '✅',
            color: 'green'
        },
        {
            label: 'Occupancy Rate',
            value: `${stats.occupancyRate}%`,
            icon: '📊',
            color: 'purple'
        },
        {
            label: 'Maintenance',
            value: stats.maintenanceRequests,
            icon: '🔧',
            color: 'orange'
        }
    ];

    const getProgressWidth = (value: number, max: number) => {
        return Math.min((value / max) * 100, 100);
    };

    return (
        <Card title="Property Statistics" className="property-stats-widget">
            <div className="stats-grid">
                {statsItems.map((item, index) => (
                    <div key={index} className={`stat-card stat-${item.color}`}>
                        <div className="stat-header">
                            <span className="stat-icon">{item.icon}</span>
                            <span className="stat-value">{item.value}</span>
                        </div>
                        <div className="stat-label">{item.label}</div>

                        {item.label === 'Occupancy Rate' && (
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${stats.occupancyRate}%` }}
                                ></div>
                            </div>
                        )}

                        {item.label === 'Available Now' && (
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${getProgressWidth(stats.availableRooms, stats.totalRooms)}%` }}
                                ></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="stats-summary">
                <div className="summary-item">
                    <span className="summary-label">Peak Usage:</span>
                    <span className="summary-value">2:00 PM - 4:00 PM</span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">Most Popular:</span>
                    <span className="summary-value">Conference Room A</span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">Next Maintenance:</span>
                    <span className="summary-value">Tomorrow 8:00 AM</span>
                </div>
            </div>
        </Card>
    );
};