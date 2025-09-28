// components/widgets/BookingDetailsWidget.tsx
import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BookingInfo } from '../../types';

export const BookingDetailsWidget: React.FC = () => {
    const [bookingInfo, setBookingInfo] = useState<BookingInfo>({
        date: '',
        time: '',
        duration: '',
        purpose: ''
    });

    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleConfirm = () => {
        setIsEditing(false);
        console.log('Booking confirmed:', bookingInfo);
        // Handle booking confirmation logic
    };

    const updateBookingInfo = (field: keyof BookingInfo, value: string) => {
        setBookingInfo(prev => ({
            ...prev,
            [field]: value
        }));
    };

    return (
        <Card title="Booking Details" className="booking-details-widget">
            <div className="booking-details-content">
                <div className="booking-info-section">
                    <h4 className="section-title">Booking Information</h4>

                    <div className="info-grid">
                        <div className="info-item">
                            <label className="info-label">Date:</label>
                            {isEditing ? (
                                <input
                                    type="date"
                                    value={bookingInfo.date}
                                    onChange={(e) => updateBookingInfo('date', e.target.value)}
                                    className="info-input"
                                />
                            ) : (
                                <span className="info-value">{bookingInfo.date || 'Not set'}</span>
                            )}
                        </div>

                        <div className="info-item">
                            <label className="info-label">Time:</label>
                            {isEditing ? (
                                <input
                                    type="time"
                                    value={bookingInfo.time}
                                    onChange={(e) => updateBookingInfo('time', e.target.value)}
                                    className="info-input"
                                />
                            ) : (
                                <span className="info-value">{bookingInfo.time || 'Not set'}</span>
                            )}
                        </div>

                        <div className="info-item">
                            <label className="info-label">Duration:</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    placeholder="e.g., 2 hours"
                                    value={bookingInfo.duration}
                                    onChange={(e) => updateBookingInfo('duration', e.target.value)}
                                    className="info-input"
                                />
                            ) : (
                                <span className="info-value">{bookingInfo.duration || 'Not set'}</span>
                            )}
                        </div>

                        <div className="info-item">
                            <label className="info-label">Purpose:</label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    placeholder="Meeting purpose"
                                    value={bookingInfo.purpose}
                                    onChange={(e) => updateBookingInfo('purpose', e.target.value)}
                                    className="info-input"
                                />
                            ) : (
                                <span className="info-value">{bookingInfo.purpose || 'Not set'}</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="booking-actions">
                    {isEditing ? (
                        <div className="action-buttons">
                            <Button variant="outline" onClick={() => setIsEditing(false)}>
                                Cancel
                            </Button>
                            <Button variant="primary" onClick={handleConfirm}>
                                Confirm
                            </Button>
                        </div>
                    ) : (
                        <Button variant="secondary" onClick={handleEdit}>
                            Edit
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );
};