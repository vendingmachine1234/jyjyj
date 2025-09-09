import React, { useState, useMemo } from 'react';
import type { BookingActivity, BookingDetails } from '../../types';
import { PencilIcon, TrashIcon } from '../../components/icons';
import { ROOM_DETAILS } from '../../constants';
import EditBookingModal from '../../components/admin/EditBookingModal';

interface AdminBookingsPageProps {
    bookings: BookingActivity[];
    onUpdateBooking: (bookingId: string, updates: Partial<BookingDetails>) => void;
}

const statusColors: Record<BookingDetails['status'], string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    declined: 'bg-gray-100 text-gray-800'
};

const StatusBadge: React.FC<{ status: BookingDetails['status'] }> = ({ status }) => (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize ${statusColors[status]}`}>
        {status}
    </span>
);

const AdminBookingsPage: React.FC<AdminBookingsPageProps> = ({ bookings, onUpdateBooking }) => {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<BookingActivity | null>(null);

    const roomMap = useMemo(() => {
        return ROOM_DETAILS.reduce((acc, room) => {
            acc[room.id] = room;
            return acc;
        }, {} as Record<string, typeof ROOM_DETAILS[0]>);
    }, []);

    const handleEditClick = (booking: BookingActivity) => {
        setSelectedBooking(booking);
        setIsEditModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsEditModalOpen(false);
        setSelectedBooking(null);
    };
    
    const handleSaveChanges = (updates: Partial<Omit<BookingActivity, 'id'>>) => {
        if (selectedBooking && updates.details) {
            onUpdateBooking(selectedBooking.id, updates.details);
        }
        handleCloseModal();
    };

    return (
        <>
            <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Bookings</h1>

                <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                    <table className="w-full table-auto min-w-max">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {bookings.map(booking => {
                                const room = roomMap[booking.details.roomId];
                                return (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{booking.details.guestName}</div>
                                            <div className="text-sm text-gray-500">{booking.details.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{room ? room.name : 'Unknown Room'}</div>
                                            <div className="text-sm text-gray-500">{room ? room.shortName : `ID: ${booking.details.roomId}`}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking.details.checkIn} to {booking.details.checkOut}
                                        </td>
                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                                            ₱{booking.details.price.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <StatusBadge status={booking.details.status} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button 
                                                onClick={() => handleEditClick(booking)}
                                                className="text-primary hover:text-primary-dark p-2 rounded-full hover:bg-primary/10 transition-colors"
                                                aria-label={`Edit booking for ${booking.details.guestName}`}
                                            >
                                                <PencilIcon className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {selectedBooking && (
                <EditBookingModal
                    isOpen={isEditModalOpen}
                    onClose={handleCloseModal}
                    onSave={handleSaveChanges}
                    booking={selectedBooking}
                />
            )}
        </>
    );
};

export default AdminBookingsPage;