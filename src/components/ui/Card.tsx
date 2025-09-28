// components/ui/Card.tsx
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    padding?: 'none' | 'small' | 'medium' | 'large';
}

export const Card: React.FC<CardProps> = ({
                                              children,
                                              className = '',
                                              title,
                                              padding = 'medium'
                                          }) => {
    const paddingClasses = {
        none: 'p-0',
        small: 'p-4',
        medium: 'p-6',
        large: 'p-8'
    };

    const classes = [
        'card',
        paddingClasses[padding],
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={classes}>
            {title && (
                <div className="card-header">
                    <h3 className="card-title">{title}</h3>
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};