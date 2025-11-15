import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import EventsPage from './pages/EventsPage';
import StaffPage from './pages/StaffPage';
import DiningPage from './pages/DiningPage';
import AccountPage from './pages/AccountPage';
import SafetyReportsPage from './pages/SafetyReportsPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import { UserProfile, User } from './types';

function App(): React.ReactElement {
  // Initialize registered users in localStorage on first load
  useEffect(() => {
    if (!localStorage.getItem('registeredUsers')) {
      const initialUsers: User[] = [
        {
          username: 'j1007311',
          password: 'password',
          profile: {
            name: 'Jaden Sheppard',
            email: 'jadensheppardm@gmail.com',
            studentId: '1007311',
            major: 'Computer Science',
            year: 'Sophomore',
            bio: 'A computer science student passionate about mobile development and AI. Go Bobcats!',
            profilePictureUrl: `https://ui-avatars.com/api/?name=Jaden+Sheppard&background=002D5D&color=fff&size=128`,
          }
        }
      ];
      localStorage.setItem('registeredUsers', JSON.stringify(initialUsers));
    }
  }, []);

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const storedUser = localStorage.getItem('currentUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const handleLogin = (user: UserProfile) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  const handleUpdateUser = (updatedProfile: UserProfile) => {
    const users: User[] = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const userIndex = users.findIndex(u => u.profile.email === updatedProfile.email);
    
    if (userIndex !== -1) {
      // Update the profile within the user object
      users[userIndex].profile = updatedProfile;
      localStorage.setItem('registeredUsers', JSON.stringify(users));
      
      // Also update the currently logged-in user data
      localStorage.setItem('currentUser', JSON.stringify(updatedProfile));
      setCurrentUser(updatedProfile);
    }
  };

  return (
    <HashRouter>
      <Routes>
        {!currentUser ? (
          <>
            <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/signup" element={<SignUpPage onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <Route element={<Layout user={currentUser} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}>
            <Route index element={<SafetyReportsPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/staff" element={<StaffPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/account" element={<AccountPage />} />
            {/* Redirect any unknown paths to the index route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}
      </Routes>
    </HashRouter>
  );
}

export default App;
