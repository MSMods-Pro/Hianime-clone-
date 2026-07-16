import React from 'react';
import { Outlet } from 'react-router-dom';
import { NavBar } from './NavBar';

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-black/30 border-t border-white/5 py-8 mt-12 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-secondary text-sm">
          <p>© {new Date().getFullYear()} HiAnime Clone. For demonstration purposes only.</p>
        </div>
      </footer>
    </div>
  );
};
