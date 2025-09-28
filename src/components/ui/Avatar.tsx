// components/ui/Avatar.tsx
import React from 'react';
import { User } from '../../types';

interface AvatarProps {
    user: User;
    size?: 'small' | 'medium' | 'large';
}

export const Avatar: React.FC<AvatarProps> = ({ user, size = 'large' }) => {
    const getInitials = (name: string): string => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className={`avatar ${size}`}>
            <div className="avatar-circle">
                {getInitials(user.name)}
            </div>
        </div>
    );
};