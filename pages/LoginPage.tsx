import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from '../components/icons';
import { UserProfile, User } from '../types';

type LoginPageProps = {
  onLogin: (user: UserProfile) => void;
};

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    const registeredUsers: User[] = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const foundUser = registeredUsers.find(user => user.username.toLowerCase() === username.toLowerCase());
    
    if (foundUser && foundUser.password === password) {
      onLogin(foundUser.profile);
    } else {
      setError('Invalid username or password.');
    }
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
            <h1 className="font-bold text-3xl text-gray-900 tracking-tight mt-4">BobCat Buddy</h1>
            <p className="text-gray-500 mt-1">Sign in to continue</p>
        </div>
        
        <form onSubmit={handleSignIn} className="bg-white shadow-md rounded-lg p-8 pt-6">
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Username
            </label>
            <input
              className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="text"
              placeholder="e.g. j1007311"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-label="Username"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                className="shadow appearance-none border border-gray-600 rounded w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="******************"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-label="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 mb-3"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOffIcon className="h-5 w-5 text-gray-300" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-gray-300" />
                )}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs italic">{error}</p>}
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-[#002D5D] hover:bg-[#8C1830] text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline w-full transition-colors duration-200"
              type="submit"
            >
              Sign In
            </button>
          </div>
        </form>
         <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-[#002D5D] hover:text-[#8C1830] transition-colors">
                Sign Up
            </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
