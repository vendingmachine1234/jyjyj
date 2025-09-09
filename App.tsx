import React, { useState, useCallback, useMemo } from 'react';
import type { RoomInfo, SearchCriteria, Activity, AdminView, BookingDetails, BookingActivity, SignupActivity } from './types';
import { ROOM_DETAILS, ROOM_OPTIONS } from './constants';
import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import HotelListPage from './pages/HotelListPage';
import HotelDetailPage from './pages/HotelDetailPage';
import ExplorePage from './pages/ExplorePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminChatPage from './pages/admin/AdminChatPage';

type ClientView = 'home' | 'list' | 'details' | 'explore' | 'services' | 'about';
export type UserRole = 'user' | 'admin';

const ADMIN_EMAIL = 'admin@example.com';

const MOCK_ACTIVITIES: Activity[] = [
    { id: 'booking-1', type: 'booking', timestamp: new Date('2024-07-29T11:00:00Z'), description: 'Ben Carter booked the Ocean Vista Suite.', details: { guestName: 'Ben Carter (Admin)', email: 'admin@example.com', contactNumber: '555-0102', roomId: 'room-1', price: 35000, checkIn: '2024-08-15', checkOut: '2024-08-17', status: 'confirmed' } },
    { id: 'signup-1', type: 'signup', timestamp: new Date('2024-07-28T10:00:00Z'), description: 'New user Elena Rodriguez created an account.', details: { userName: 'Elena Rodriguez', email: 'elena.r@example.com', avatar: 'https://i.pravatar.cc/150?u=user-1' } },
    { id: 'booking-2', type: 'booking', timestamp: new Date('2024-07-28T09:30:00Z'), description: 'Aisha Khan booked the Cozy Garden Retreat.', details: { guestName: 'Aisha Khan', email: 'aisha.k@example.com', contactNumber: '555-0103', roomId: 'room-3', price: 18000, checkIn: '2024-09-01', checkOut: '2024-09-03', status: 'pending' } },
    { id: 'signup-2', type: 'signup', timestamp: new Date('2024-07-27T14:30:00Z'), description: 'New user Ben Carter created an account.', details: { userName: 'Ben Carter (Admin)', email: ADMIN_EMAIL, avatar: 'https://i.pravatar.cc/150?u=user-2' } },
    { id: 'booking-3', type: 'booking', timestamp: new Date('2024-07-26T18:00:00Z'), description: 'Elena Rodriguez booked The Executive King.', details: { guestName: 'Elena Rodriguez', email: 'elena.r@example.com', contactNumber: '555-0101', roomId: 'room-4', price: 25000, checkIn: '2024-08-20', checkOut: '2024-08-22', status: 'cancelled' } },
    { id: 'signup-3', type: 'signup', timestamp: new Date('2024-07-25T09:15:00Z'), description: 'New user Aisha Khan created an account.', details: { userName: 'Aisha Khan', email: 'aisha.k@example.com', avatar: 'https://i.pravatar.cc/150?u=user-3' } },
];


const App: React.FC = () => {
    const [clientView, setClientView] = useState<ClientView>('home');
    const [adminView, setAdminView] = useState<AdminView>('dashboard');
    const [appSection, setAppSection] = useState<'client' | 'admin'>('client');
    
    const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
    const [searchResults, setSearchResults] = useState<RoomInfo[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
    
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
    const [isBookingSidebarOpen, setIsBookingSidebarOpen] = useState(false);
    
    const [hasUnreadMessages, setHasUnreadMessages] = useState(true);

    const addActivity = useCallback((activity: Omit<Activity, 'id' | 'timestamp'>) => {
        const newActivity: Activity = {
            ...activity,
            id: `${activity.type}-${Date.now()}`,
            timestamp: new Date(),
        } as Activity;
        setActivities(prev => [newActivity, ...prev]);
    }, []);
    
     const handleLogin = useCallback((email: string) => {
        const userActivity = activities.find(a => a.type === 'signup' && a.details.email.toLowerCase() === email.toLowerCase()) as SignupActivity | undefined;
        
        if (userActivity) {
            const role: UserRole = userActivity.details.email === ADMIN_EMAIL ? 'admin' : 'user';
            setUserRole(role);
            setUserName(userActivity.details.userName);
            if (role === 'admin') {
                setAppSection('admin');
                setAdminView('dashboard');
            }
        } else {
            // In a real app, you would show an error message to the user
            console.error("Login failed: User not found");
        }
    }, [activities]);

    const handleSignup = useCallback((name: string, email: string) => {
        const existingUser = activities.find(a => a.type === 'signup' && a.details.email.toLowerCase() === email.toLowerCase());
        if (existingUser) {
            // In a real app, you would show an error message. For this sim, we'll just log them in.
            console.error("Signup failed: User already exists.");
            handleLogin(email);
            return;
        }

        const newAvatar = `https://i.pravatar.cc/150?u=${Date.now()}`;
        const signupActivity: Omit<SignupActivity, 'id' | 'timestamp'> = {
            type: 'signup',
            description: `New user ${name} created an account.`,
            details: {
                userName: name,
                email: email,
                avatar: newAvatar,
            }
        };
        addActivity(signupActivity);
        setUserRole('user');
        setUserName(name);
    }, [addActivity, activities, handleLogin]);


    const handleLogout = useCallback(() => {
        setUserRole(null);
        setUserName(null);
        setAppSection('client');
        setClientView('home');
    }, []);

    const handleSwitchToAdmin = useCallback(() => {
        if (userRole === 'admin') {
            setAppSection('admin');
        }
    }, [userRole]);

    const handleSwitchToClient = useCallback(() => {
        setAppSection('client');
        setClientView('home');
    }, []);
    
    const handleToggleBookingSidebar = useCallback(() => {
        setIsBookingSidebarOpen(prev => !prev);
    }, []);

    const handleBookingConfirmed = useCallback((details: Omit<BookingDetails, 'status'>) => {
        const bookingDetailsWithStatus: BookingDetails = {
            ...details,
            status: 'pending',
        };

        const bookingActivity: Omit<BookingActivity, 'id' | 'timestamp'> = {
            type: 'booking',
            description: `${details.guestName} requested to book the ${ROOM_DETAILS.find(r => r.id === details.roomId)?.name || 'a room'}.`,
            details: bookingDetailsWithStatus,
        };
        addActivity(bookingActivity);
    }, [addActivity]);

    const handleUpdateBooking = useCallback((activityId: string, updates: Partial<BookingDetails>) => {
        setActivities(prevActivities => {
            return prevActivities.map(act => {
                if (act.id === activityId && act.type === 'booking') {
                    const updatedDetails = { ...act.details, ...updates };
                    return {
                        ...act,
                        details: updatedDetails,
                        description: `${updatedDetails.guestName} booked the ${ROOM_DETAILS.find(r => r.id === updatedDetails.roomId)?.name || 'a room'}.`
                    };
                }
                return act;
            });
        });
    }, []);

    const handleUpdateUser = useCallback((activityId: string, updates: Partial<Omit<SignupActivity, 'id' | 'type'>>) => {
        setActivities(prevActivities => {
            return prevActivities.map(act => {
                if (act.id === activityId && act.type === 'signup') {
                    const updatedDetails = { ...act.details, ...updates.details };
                    const updatedTimestamp = updates.timestamp || act.timestamp;

                    return {
                        ...act,
                        details: updatedDetails,
                        timestamp: updatedTimestamp,
                        description: `User profile for ${updatedDetails.userName} was updated.`
                    };
                }
                return act;
            });
        });
    }, []);


    const handleNavigate = useCallback((targetView: ClientView) => {
        if (targetView !== 'list' && targetView !== 'details') {
            setSearchCriteria(null);
            setSearchResults([]);
            setSelectedRoom(null);
        }
        setClientView(targetView);
        window.scrollTo(0, 0);
    }, []);
    
    const handleAdminNavigate = useCallback((targetView: AdminView) => {
        setAdminView(targetView);
        if (targetView === 'chat') {
            setHasUnreadMessages(false);
        }
    }, []);

    const handleSearch = useCallback((criteria: SearchCriteria) => {
        setIsBookingSidebarOpen(false);
        setSearchCriteria(criteria);
        setSelectedRoom(null);

        const roomOption = ROOM_OPTIONS.find(r => r.name === criteria.roomSelection);
        const roomDetail = ROOM_DETAILS.find(r => r.id === roomOption?.id);
        
        setSearchResults(roomDetail ? [roomDetail] : []);
        setClientView('list');
    }, []);

    const handleSelectRoom = useCallback((room: RoomInfo) => {
        window.scrollTo(0, 0);
        setSelectedRoom(room);
        setClientView('details');
    }, []);

    const handleBackToList = () => {
        setSelectedRoom(null);
        setClientView('list');
    };

    const handleDeleteActivity = useCallback((activityId: string) => {
        setActivities(prev => prev.filter(activity => activity.id !== activityId));
    }, []);

    const renderClientContent = useMemo(() => {
        switch(clientView) {
            case 'explore':
                return <ExplorePage onNavigateHome={() => handleNavigate('home')} />;
            case 'services':
                return <ServicesPage onNavigateHome={() => handleNavigate('home')} />;
            case 'about':
                return <AboutPage onNavigateHome={() => handleNavigate('home')} />;
            case 'details':
                 if (selectedRoom) {
                    return (
                        <HotelDetailPage
                            room={selectedRoom}
                            onBack={handleBackToList}
                            onBookingConfirmed={handleBookingConfirmed}
                            searchCriteria={searchCriteria}
                            userName={userName}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'list':
                 if (searchCriteria) {
                    return (
                        <HotelListPage
                            criteria={searchCriteria}
                            rooms={searchResults}
                            onSelectRoom={handleSelectRoom}
                             onNavigateHome={() => handleNavigate('home')}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'home':
            default:
                 return <HomePage onSearch={handleSearch} />;
        }
    }, [clientView, selectedRoom, searchCriteria, searchResults, userName, handleSearch, handleSelectRoom, handleNavigate, handleBookingConfirmed]);
    
    const { bookings, signupActivities, totalBookings, totalUsers } = useMemo(() => {
        const bookings = activities.filter((a): a is BookingActivity => a.type === 'booking');
        const signupActivities = activities.filter((a): a is SignupActivity => a.type === 'signup');
        return {
            bookings,
            signupActivities,
            totalBookings: bookings.length,
            totalUsers: signupActivities.length,
        }
    }, [activities]);

    const renderAdminContent = useMemo(() => {
        switch(adminView) {
            case 'bookings':
                return <AdminBookingsPage bookings={bookings} onUpdateBooking={handleUpdateBooking} />;
            case 'users':
                return <AdminUsersPage 
                            users={signupActivities} 
                            onDeleteUser={handleDeleteActivity} 
                            onUpdateUser={handleUpdateUser}
                        />;
            case 'settings':
                return <AdminSettingsPage />;
            case 'chat':
                return <AdminChatPage />;
            case 'dashboard':
            default:
                return <AdminDashboardPage activities={activities} />;
        }
    }, [adminView, activities, bookings, signupActivities, handleDeleteActivity, handleUpdateBooking, handleUpdateUser]);

    if (appSection === 'admin' && userRole === 'admin') {
        return (
            <AdminLayout
                onNavigate={handleAdminNavigate}
                activeView={adminView}
                onLogout={handleLogout}
                onSwitchToClient={handleSwitchToClient}
                totalBookings={totalBookings}
                totalUsers={totalUsers}
                hasUnreadMessages={hasUnreadMessages}
            >
                {renderAdminContent}
            </AdminLayout>
        );
    }

    return (
        <ClientLayout
            onNavigate={handleNavigate}
            userRole={userRole}
            userName={userName}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onLogout={handleLogout}
            onSwitchToAdmin={handleSwitchToAdmin}
            error={null} // Errors from AI search are no longer relevant
            isBookingSidebarOpen={isBookingSidebarOpen}
            onToggleBookingSidebar={handleToggleBookingSidebar}
            onSearch={handleSearch}
        >
            {renderClientContent}
        </ClientLayout>
    );
};

export default App;