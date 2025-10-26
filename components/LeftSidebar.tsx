import React, { useState, useRef, useEffect } from 'react';
import { HomeIcon, ExploreIcon, NotificationsIcon, MessagesIcon, ProfileIcon, MoreIcon } from './Icons';
import { type User } from '../types';

type View = 'home' | 'explore' | 'notifications' | 'messages' | 'profile' | 'more';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  notificationCount?: number;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, notificationCount = 0 }) => (
  <button onClick={onClick} className={`w-full flex items-center p-3 my-1 rounded-full transition-colors duration-200 text-left ${active ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-primary/10 text-text-primary'}`}>
    <div className="relative">
      {icon}
      {notificationCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {notificationCount}
        </span>
      )}
    </div>
    <span className="ml-4 text-xl hidden xl:inline">{label}</span>
  </button>
);

interface LeftSidebarProps {
  user: User;
  activeView: View;
  setView: (view: View) => void;
  onViewOwnProfile: () => void;
  onLogout: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ user, activeView, setView, onViewOwnProfile, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const notificationCount = user.friendRequestsReceived?.length || 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <aside className="col-span-2 hidden md:flex md:flex-col justify-between h-screen sticky top-0 px-2 py-2">
      <div className='flex flex-col'>
        <nav className="mt-4">
          <NavItem icon={<HomeIcon className="h-7 w-7" />} label="Home" active={activeView === 'home'} onClick={() => setView('home')}/>
          <NavItem icon={<ExploreIcon className="h-7 w-7" />} label="Explore" active={activeView === 'explore'} onClick={() => setView('explore')}/>
          <NavItem icon={<NotificationsIcon className="h-7 w-7" />} label="Notifications" active={activeView === 'notifications'} onClick={() => setView('notifications')} notificationCount={notificationCount}/>
          <NavItem icon={<MessagesIcon className="h-7 w-7" />} label="Messages" active={activeView === 'messages'} onClick={() => setView('messages')}/>
          <NavItem icon={<ProfileIcon className="h-7 w-7" />} label="Profile" active={activeView === 'profile'} onClick={onViewOwnProfile}/>
          <NavItem icon={<MoreIcon className="h-7 w-7" />} label="More" active={activeView === 'more'} onClick={() => setView('more')}/>
        </nav>
        <button className="mt-6 w-full xl:w-56 bg-primary text-white font-bold text-lg py-3 rounded-full hover:bg-opacity-90 transition-colors duration-200">
          <span className="hidden xl:inline">Post</span>
          <span className="inline xl:hidden">+</span>
        </button>
      </div>

      <div className="mb-4 relative" ref={menuRef}>
        {isMenuOpen && (
          <div className="absolute bottom-full left-0 right-0 mb-2 bg-background border border-border rounded-xl shadow-lg w-full py-2">
            <button
              onClick={onLogout}
              className="w-full text-left px-4 py-2 text-sm text-text-primary font-bold hover:bg-surface"
            >
              Log out {user.handle}
            </button>
          </div>
        )}
        <button onClick={() => setIsMenuOpen(prev => !prev)} className="w-full flex items-center p-2 rounded-full hover:bg-surface transition-colors duration-200 cursor-pointer text-left">
          <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full" />
          <div className="ml-3 hidden xl:block">
              <p className="font-bold text-text-primary">{user.name}</p>
              <p className="text-sm text-text-secondary">{user.handle}</p>
          </div>
          <MoreIcon className="h-5 w-5 ml-auto hidden xl:block text-text-secondary" />
        </button>
      </div>
    </aside>
  );
};
