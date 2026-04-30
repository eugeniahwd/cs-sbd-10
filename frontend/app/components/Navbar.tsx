'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-gray-800 dark:to-gray-900 shadow-lg px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">
          Menong <span className="text-yellow-300">Store</span>
        </h1>

        <div className="hidden md:flex gap-4 items-center">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white text-xl hover:text-yellow-300 transition"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-full hover:bg-yellow-300 hover:text-white transition"
          >
            Logout
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 px-2 pb-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-white text-left hover:text-yellow-300 transition"
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-full hover:bg-yellow-300 hover:text-white transition text-left"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}