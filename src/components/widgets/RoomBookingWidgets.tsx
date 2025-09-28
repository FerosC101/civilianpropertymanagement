// components/widgets/RoomBookingWidget.tsx
import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { RoomBookingData } from '../../types';

export const RoomBookingWidget: React.FC = () => {
    const [formData, setFormData] = useState<Partial<RoomBookingData>>({
        roomNumber: '',
        floorNumber: '',
        capacity: '',
        buildingAddress: '',
        currentlyAvailable: true
    });

    const handleInputChange = (field: keyof RoomBookingData) => (value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = () => {
        console.log('Room booking data:', formData);
        // Handle room booking logic here
    };

    return (
        <Card title="Room Booking" className="room-booking-widget">
            <div className="booking-form">
                <div className="form-row">
                    <Input
                        label="Room Number"
                        placeholder="Enter room number"
                        value={formData.roomNumber}
                        onChange={handleInputChange('roomNumber')}
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Floor Number"
                        placeholder="Enter floor number"
                        value={formData.floorNumber}
                        onChange={handleInputChange('floorNumber')}
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Capacity & Features"
                        placeholder="e.g., 10 people, projector, whiteboard"
                        value={formData.capacity}
                        onChange={handleInputChange('capacity')}
                    />
                </div>

                <div className="form-row">
                    <Input
                        label="Building Address"
                        placeholder="Enter building address"
                        value={formData.buildingAddress}
                        onChange={handleInputChange('buildingAddress')}
                    />
                </div>

                <div className="availability-status">
                    <div className={`status-indicator ${formData.currentlyAvailable ? 'available' : 'unavailable'}`}>
                        <span className="status-dot"></span>
                        <span className="status-text">
              Currently {formData.currentlyAvailable ? 'Available' : 'Unavailable'}
            </span>
                    </div>
                </div>

                <div className="form-actions">
                    <Button variant="primary" onClick={handleSubmit}>
                        Book Room
                    </Button>
                </div>
            </div>
        </Card>
    );
};