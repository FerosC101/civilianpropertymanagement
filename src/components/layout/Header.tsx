// components/layout/Header.tsx
import React from 'react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { User } from '../../types';

interface HeaderProps {
    user: User;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
    const handleQuickBook = () => {
        // Handle quick book action
        console.log('Quick book clicked');
    };

    return (
        <header className="header">
            <div className="header-content">
                <div className="welcome-section">
                    <Avatar user={user} size="large" />
                    <div className="user-info">
                        <h1 className="welcome-text">
                            WELCOME, {user.name.toUpperCase()}!
                        </h1>
                        <p className="user-details">
                            {user.privilege} | {user.building}, {user.unit}
                        </p>
                    </div>
                </div>

                <div className="header-actions">
                    <Button
                        variant="primary"
                        size="medium"
                        onClick={handleQuickBook}
                        className="quick-book-btn"
                    >
                        Quick Book
                    </Button>
                </div>
            </div>
        </header>
    );
};