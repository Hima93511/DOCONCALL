// Local storage database for bookings and doctor data
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  experience: number;
  consultationFee: number;
  avatar: string;
  location: string;
  nextAvailable: string;
  languages: string[];
  isOnline: boolean;
  about: string;
  education: string[];
  availableSlots: string[];
}

export interface Booking {
  id: string;
  doctorId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: 'video' | 'chat' | 'phone';
  symptoms: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  totalAmount: number;
}

// Sample doctors data with realistic profiles
export const doctorsData: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    rating: 4.9,
    reviewCount: 324,
    experience: 15,
    consultationFee: 800,
    avatar: "/src/assets/doctors/dr-sarah-johnson.jpg",
    location: "Mumbai, India",
    nextAvailable: "Today, 3:00 PM",
    languages: ["English", "Hindi"],
    isOnline: true,
    about: "Dr. Sarah Johnson is a renowned cardiologist with over 15 years of experience in treating heart conditions. She specializes in preventive cardiology and has helped thousands of patients maintain healthy hearts.",
    education: ["MBBS - King Edward Memorial Hospital", "MD Cardiology - AIIMS Delhi", "Fellowship in Interventional Cardiology - USA"],
    availableSlots: ["9:00 AM", "11:00 AM", "3:00 PM", "5:00 PM", "7:00 PM"]
  },
  {
    id: "2", 
    name: "Dr. Rajesh Kumar",
    specialty: "Dermatologist",
    rating: 4.8,
    reviewCount: 256,
    experience: 12,
    consultationFee: 600,
    avatar: "/src/assets/doctors/dr-rajesh-kumar.jpg",
    location: "Delhi, India",
    nextAvailable: "Tomorrow, 10:00 AM",
    languages: ["English", "Hindi", "Punjabi"],
    isOnline: false,
    about: "Dr. Rajesh Kumar is an experienced dermatologist specializing in cosmetic and medical dermatology. He has successfully treated various skin conditions and is known for his gentle approach.",
    education: ["MBBS - Delhi University", "MD Dermatology - PGIMER Chandigarh", "Diploma in Cosmetic Dermatology"],
    availableSlots: ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"]
  },
  {
    id: "3",
    name: "Dr. Priya Sharma",
    specialty: "Pediatrician",
    rating: 4.9,
    reviewCount: 428,
    experience: 18,
    consultationFee: 700,
    avatar: "/src/assets/doctors/dr-priya-sharma.jpg",
    location: "Bangalore, India",
    nextAvailable: "Today, 5:30 PM",
    languages: ["English", "Hindi", "Kannada"],
    isOnline: true,
    about: "Dr. Priya Sharma is a dedicated pediatrician with 18 years of experience in child healthcare. She is known for her compassionate care and expertise in treating childhood diseases.",
    education: ["MBBS - Bangalore Medical College", "MD Pediatrics - NIMHANS", "Fellowship in Neonatology"],
    availableSlots: ["9:30 AM", "11:30 AM", "2:30 PM", "4:30 PM", "6:30 PM"]
  },
  {
    id: "4",
    name: "Dr. Michael Chen",
    specialty: "Psychiatrist",
    rating: 4.7,
    reviewCount: 198,
    experience: 10,
    consultationFee: 900,
    avatar: "/src/assets/doctors/dr-michael-chen.jpg",
    location: "Chennai, India",
    nextAvailable: "Today, 7:00 PM",
    languages: ["English", "Tamil"],
    isOnline: true,
    about: "Dr. Michael Chen is a compassionate psychiatrist who specializes in treating anxiety, depression, and stress-related disorders. He believes in a holistic approach to mental health.",
    education: ["MBBS - CMC Vellore", "MD Psychiatry - NIMHANS", "Certificate in Cognitive Behavioral Therapy"],
    availableSlots: ["11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "7:00 PM"]
  }
];

// Local storage keys
const STORAGE_KEYS = {
  BOOKINGS: 'doconcall_bookings',
  DOCTORS: 'doconcall_doctors',
  USER_PROFILE: 'doconcall_user_profile'
};

// Database operations
export class LocalDatabase {
  // Get all doctors
  static getDoctors(): Doctor[] {
    const stored = localStorage.getItem(STORAGE_KEYS.DOCTORS);
    return stored ? JSON.parse(stored) : doctorsData;
  }

  // Get doctor by ID
  static getDoctorById(id: string): Doctor | undefined {
    const doctors = this.getDoctors();
    return doctors.find(doctor => doctor.id === id);
  }

  // Search doctors
  static searchDoctors(query: string, specialty?: string, availability?: string): Doctor[] {
    let doctors = this.getDoctors();

    if (query) {
      doctors = doctors.filter(doctor => 
        doctor.name.toLowerCase().includes(query.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (specialty && specialty !== 'all') {
      doctors = doctors.filter(doctor => 
        doctor.specialty.toLowerCase() === specialty.toLowerCase()
      );
    }

    if (availability === 'available') {
      doctors = doctors.filter(doctor => doctor.isOnline);
    }

    return doctors;
  }

  // Get all bookings
  static getBookings(): Booking[] {
    const stored = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return stored ? JSON.parse(stored) : [];
  }

  // Create new booking
  static createBooking(bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking {
    const bookings = this.getBookings();
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    return newBooking;
  }

  // Update booking status
  static updateBookingStatus(bookingId: string, status: Booking['status']): boolean {
    const bookings = this.getBookings();
    const bookingIndex = bookings.findIndex(booking => booking.id === bookingId);
    
    if (bookingIndex === -1) return false;

    bookings[bookingIndex].status = status;
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    return true;
  }

  // Get booking by ID
  static getBookingById(id: string): Booking | undefined {
    const bookings = this.getBookings();
    return bookings.find(booking => booking.id === id);
  }

  // Get user's bookings (by email for now)
  static getUserBookings(email: string): Booking[] {
    const bookings = this.getBookings();
    return bookings.filter(booking => 
      booking.patientEmail.toLowerCase() === email.toLowerCase()
    );
  }

  // Initialize default data
  static initializeData(): void {
    if (!localStorage.getItem(STORAGE_KEYS.DOCTORS)) {
      localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctorsData));
    }

    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify([]));
    }
  }

  // Clear all data (for testing)
  static clearAllData(): void {
    localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
    localStorage.removeItem(STORAGE_KEYS.DOCTORS);
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
  }
}

// Initialize database on load
if (typeof window !== 'undefined') {
  LocalDatabase.initializeData();
}