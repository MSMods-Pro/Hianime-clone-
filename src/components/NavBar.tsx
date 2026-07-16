import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export const NavBar = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <header className="bg-black/30 border-b border-white/5 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-semibold text-brand-pink tracking-tight">
              HiAnime
            </Link>
          </div>
          <div className="flex-1 max-w-xl px-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search anime..."
                className="w-full h-10 pl-4 pr-10 bg-white text-gray-900 placeholder-text-secondary focus:outline-none focus:ring-4 focus:ring-brand-pink/30 shadow-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center text-gray-500 hover:text-brand-pink"
              >
                <Search size={20} />
              </button>
            </form>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-brand-pink text-pure-black px-4 py-2 rounded-full font-medium text-sm hover:bg-brand-pink-hover transition-colors">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
