export interface Attendee {
  id: number;
  name: string;
  email: string;
}

export interface Event {
  id: number;
  title: string;
  category: 'Educational' | 'Social' | 'Sports' | 'Business' | 'Off-Campus';
  major?: 'Business' | 'Computer Science';
  date: string;
  time: string;
  location: string;
  description: string;
  organizer: string;
  attendees: Attendee[];
  image: string;
}

export interface StaffMember {
  id: number;
  name:string;
  title: string;
  department: string;
  email: string;
  phone: string;
  office: string;
  officeHours: string;
  imageUrl: string;
}

export interface DiningMenuItem {
  name: string;
  tags?: ('V' | 'GF')[];
  upvotes: number;
  downvotes: number;
}

export interface DiningMenu {
  breakfast: DiningMenuItem[];
  lunch: DiningMenuItem[];
  dinner: DiningMenuItem[];
}

export interface SafetyReport {
  id: number;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  reportedBy: string;
  priority: 'Low' | 'Critical';
  category: 'Theft' | 'Safety Concern' | 'Maintenance' | 'Suspicious Activity' | 'Medical Emergency' | 'Other';
  tags: string[];
}

// This interface will be used for the user's editable profile
export interface UserProfile {
    name: string;
    email: string;
    studentId: string;
    major: string;
    year: string;
    bio: string;
    profilePictureUrl: string;
}

// Represents a registered user with credentials and profile data
export interface User {
    username: string;
    password: string; // In a real app, this would be hashed
    profile: UserProfile;
}