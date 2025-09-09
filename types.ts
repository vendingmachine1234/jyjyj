
export interface RoomInfo {
    id: string;
    name: string;
    shortName: string; // e.g., "Room 1"
    capacity: number;
    pricePerNight: number;
    description: string;
    imageUrls: string[];
    amenities: string[];
    availability: 'available' | 'few_left' | 'sold_out';
}

export interface SearchCriteria {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomSelection: string;
}

// Represents the detailed information for a single booking.
export interface BookingDetails {
    guestName: string;
    email: string;
    contactNumber: string;
    roomId: string;
    price: number;
    checkIn: string;
    checkOut: string;
    status: 'pending' | 'confirmed' | 'cancelled' | 'declined';
}

// Base interface for all activities
interface BaseActivity {
    id: string;
    timestamp: Date;
}

// Activity specific to a booking
export interface BookingActivity extends BaseActivity {
    type: 'booking';
    details: BookingDetails;
    // The simple description is generated from details for display purposes
    description: string;
}

// Represents the detailed information for a single user signup.
export interface SignupDetails {
    userName: string;
    email: string;
    avatar: string;
}

// Activity specific to a user signup
export interface SignupActivity extends BaseActivity {
    type: 'signup';
    // Add details to store structured user information
    details: SignupDetails;
    description: string;
}

// A union type for all possible activities in the system
export type Activity = BookingActivity | SignupActivity;

export type AdminView = 'dashboard' | 'bookings' | 'users' | 'settings' | 'chat';