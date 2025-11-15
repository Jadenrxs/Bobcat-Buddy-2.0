import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../components/icons';
import { UserProfile, User } from '../types';

type SignUpPageProps = {
  onLogin: (user: UserProfile) => void;
};

const SignUpPage: React.FC<SignUpPageProps> = ({ onLogin }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName || !email || !username || !password || !confirmPassword) {
      setError('Please fill out all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    const registeredUsers: User[] = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    if (registeredUsers.some(user => user.username.toLowerCase() === username.toLowerCase())) {
        setError('Username is already taken.');
        return;
    }

    const newUserProfile: UserProfile = {
      name: fullName,
      email: email,
      studentId: 'N/A', // User can fill this in on the account page
      major: 'Undeclared',     // User can fill this in on the account page
      year: 'Freshman',      // User can fill this in on the account page
      bio: '',
      profilePictureUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=002D5D&color=fff&size=128`,
    };

    const newUser: User = {
        username: username,
        password: password,
        profile: newUserProfile
    };
    
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    onLogin(newUserProfile);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="max-w-sm w-full">
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6917d6779e7c7c8084663b3e/e88178bde_STUACTUALLOGO.png"
            alt="STU Logo"
            className="h-16 w-auto"
          />
          <h1 className="font-bold text-3xl text-gray-900 tracking-tight mt-4">Create Account</h1>
          <p className="text-gray-500 mt-1">Join the BobCat Buddy community</p>
        </div>
        
        <form onSubmit={handleSignUp} className="bg-white shadow-md rounded-lg p-8 pt-6">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="fullName">
              Full Name
            </label>
            <input
              className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 leading-tight focus:outline-none focus:shadow-outline"
              id="fullName" type="text" placeholder="e.g. Alex Johnson" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 leading-tight focus:outline-none focus:shadow-outline"
              id="email" type="email" placeholder="e.g. alex@stu.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Username
            </label>
            <input
              className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 leading-tight focus:outline-none focus:shadow-outline"
              id="username" type="text" placeholder="e.g. a1234567" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 leading-tight focus:outline-none focus:shadow-outline"
                id="password" type={showPassword ? 'text' : 'password'} placeholder="******************" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
                {showPassword ? <EyeOffIcon className="h-5 w-5 text-gray-300" /> : <EyeIcon className="h-5 w-5 text-gray-300" />}
              </button>
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <div className="relative">
              <input
                className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="******************" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
               <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 mb-3">
                {showConfirmPassword ? <EyeOffIcon className="h-5 w-5 text-gray-300" /> : <EyeIcon className="h-5 w-5 text-gray-300" />}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs italic">{error}</p>}
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-[#002D5D] hover:bg-[#8C1830] text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline w-full transition-colors duration-200"
              type="submit"
            >
              Sign Up
            </button>
          </div>
        </form>
         <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/" className="font-bold text-[#002D5D] hover:text-[#8C1830] transition-colors">
                Sign In
            </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
