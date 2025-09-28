// components/widgets/RecentActivityWidget.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { ActivityItem } from '../../types';

export const RecentActivityWidget: React.FC = () => {
    const activities: ActivityItem[] = [
        {
            id: '1',
            text: 'Room 205 booking confirmed for tomorrow at 2:00 PM',
            timestamp: '2 minutes ago'
        },
        {
            id: '2',
            text: 'Maintenance request submitted for elevator in Building A',
            timestamp: '15 minutes ago'
        },
        {
            id: '3',
            text: 'New resident registration completed - Unit 301',
            timestamp: '1 hour ago'
        },
        {
            id: '4',
            text: 'Conference room cleaning scheduled for 6:00 AM',
            timestamp: '2 hours ago'
        },
        {
            id: '5',
            text: 'Security system update completed successfully',
            timestamp: '3 hours ago'
        }
    ];

    return (
        <Card title="Recent Activity" className="recent-activity-widget">
            <div className="activity-list">
                {activities.map((activity) => (
                    <div key={activity.id} className="activity-item">
                        <div className="activity-icon">
                            <div className="activity-dot"></div>
                        </div>
                        <div className="activity-content">
                            <p className="activity-text">{activity.text}</p>
                            <span className="activity-time">{activity.timestamp}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="activity-footer">
                <button className="view-all-btn">
                    View All Activity
                </button>
            </div>
        </Card>
    );
};