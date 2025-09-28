// hooks/useNavigation.ts
// @ts-ignore
import { useState } from 'react';
import { NavigationItem } from '../types';

export const useNavigation = () => {
    const [activeItem, setActiveItem] = useState('home');

    const navigationItems: NavigationItem[] = [
        { id: 'home', label: 'Home Page', active: activeItem === 'home', href: '/' },
        { id: 'monitoring', label: 'Room Monitoring', active: activeItem === 'monitoring', href: '/monitoring' },
        { id: 'dashboard', label: 'Dashboard & Analytics', active: activeItem === 'dashboard', href: '/dashboard' },
        { id: 'alerts', label: 'Alerts and System Control', active: activeItem === 'alerts', href: '/alerts' },
        { id: 'admin', label: 'Admin Management and Facility Monitor', active: activeItem === 'admin', href: '/admin' }
    ];

    const setActive = (itemId: string) => {
        setActiveItem(itemId);
    };

    return {
        navigationItems,
        activeItem,
        setActive
    };
};