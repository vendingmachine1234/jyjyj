import React, { useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import type { AdminView } from '../types';

interface AdminLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: AdminView) => void;
    activeView: AdminView;
    onLogout: () => void;
    onSwitchToClient: () => void;
    totalBookings: number;
    totalUsers: number;
    hasUnreadMessages: boolean;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, onNavigate, activeView, onLogout, onSwitchToClient, totalBookings, totalUsers, hasUnreadMessages }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    
    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <AdminSidebar 
                onNavigate={onNavigate}
                activeView={activeView}
                onLogout={onLogout}
                onSwitchToClient={onSwitchToClient}
                isOpen={isSidebarOpen}
                onClose={toggleSidebar}
                totalBookings={totalBookings}
                totalUsers={totalUsers}
                hasUnreadMessages={hasUnreadMessages}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <AdminHeader onToggleSidebar={toggleSidebar} activeView={activeView} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-6 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;