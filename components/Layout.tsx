import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { CalendarIcon, ShieldIcon, UsersIcon, UtensilsIcon, UserIcon } from './icons';
import { UserProfile } from '../types';

export default function Layout({ user, onLogout, onUpdateUser }: { user: UserProfile | null, onLogout: () => void, onUpdateUser: (user: UserProfile) => void }) {
  const location = useLocation();

  const navItems = [
    { name: 'Events', icon: CalendarIcon, path: '/events' },
    { name: 'Safety', icon: ShieldIcon, path: '/' },
    { name: 'Staff', icon: UsersIcon, path: '/staff' },
    { name: 'Dining', icon: UtensilsIcon, path: '/dining' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <div className="max-w-md mx-auto w-full flex flex-col flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6917d6779e7c7c8084663b3e/e88178bde_STUACTUALLOGO.png"
                alt="STU Logo"
                className="h-10 w-auto"
              />
              <h1 className="font-bold text-xl text-gray-900 tracking-tight">BobCat Buddy</h1>
            </div>
            <Link to="/account">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 pb-20 bg-white">
          <Outlet context={{ user, onLogout, onUpdateUser }} />
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
          <div className="max-w-md mx-auto flex justify-around items-center h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex flex-col items-center justify-center flex-1 h-full transition-colors duration-200 ease-in-out hover:bg-gray-50"
                >
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isActive ? "text-[#8C1830]" : "text-gray-400"
                    }`}
                  />
                  <span
                    className={`text-xs mt-1 transition-colors ${
                      isActive ? "text-[#8C1830] font-semibold" : "text-gray-600"
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
