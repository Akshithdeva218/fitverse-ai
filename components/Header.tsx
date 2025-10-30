
import React from 'react';
import { Screen } from '../types';
import { UserIcon, ChartBarIcon, ClipboardDocumentListIcon, TrophyIcon, Cog6ToothIcon } from './icons';

interface HeaderProps {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  screen: Screen;
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ screen, currentScreen, setCurrentScreen, icon, label }) => {
  const isActive = screen === currentScreen;
  return (
    <button
      onClick={() => setCurrentScreen(screen)}
      className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 ${
        isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
      }`}
    >
      {icon}
      <span className="text-xs mt-1">{label}</span>
    </button>
  );
};


const Header: React.FC<HeaderProps> = ({ currentScreen, setCurrentScreen }) => {
  return (
    <header className="bg-black bg-opacity-20 backdrop-blur-lg sticky top-0 z-10 p-2 md:px-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <i className="fa-solid fa-person-running text-2xl text-cyan-400"></i>
        <h1 className="text-xl font-bold tracking-wider">FitVerse AI</h1>
      </div>
      <nav className="hidden md:flex items-center space-x-6">
        <NavItem screen={Screen.Profile} currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} icon={<UserIcon />} label="Profile" />
        <NavItem screen={Screen.Activity} currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} icon={<ChartBarIcon />} label="Activity" />
        <NavItem screen={Screen.Plans} currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} icon={<ClipboardDocumentListIcon />} label="Plans" />
        <NavItem screen={Screen.Progress} currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} icon={<TrophyIcon />} label="Progress" />
        <NavItem screen={Screen.Settings} currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} icon={<Cog6ToothIcon />} label="Settings" />
      </nav>
      {/* Mobile nav placeholder */}
      <div className="md:hidden">
          <button className="text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
      </div>
    </header>
  );
};

export default Header;
