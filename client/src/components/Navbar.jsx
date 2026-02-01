import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 p-4 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">🧹 Cleaning Service</Link>
        
        {/* Hamburger Menu Icon */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/" className="hover:underline text-sm font-medium">Home</Link>
          <Link to="/history" className="hover:underline text-sm font-medium">History</Link>
          {user && user.role === 'admin' && (
            <>
              <Link to="/admin/services" className="hover:underline text-sm font-medium text-yellow-300">Services</Link>
              <Link to="/admin/services/new" className="bg-yellow-400 text-blue-900 px-2 py-0.5 rounded text-[10px] font-black uppercase hover:bg-yellow-300 transition-colors">Add New</Link>
              <Link to="/admin/bookings" className="hover:underline text-sm font-medium text-yellow-300">Bookings</Link>
            </>
          )}
          {user ? (
            <div className="flex items-center space-x-3">
              <Link to="/profile" className="text-sm font-medium hover:text-gray-200">Hi, {user.username}</Link>
              <button 
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded text-xs hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-white text-blue-600 px-3 py-1 rounded text-xs font-bold hover:bg-gray-100 transition">
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-4 flex flex-col items-center border-t border-blue-500 pt-4 animate-fadeIn">
          <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-blue-200 font-bold">Home</Link>
          <Link to="/history" onClick={() => setIsOpen(false)} className="hover:text-blue-200 font-bold">History</Link>
          
          {user && user.role === 'admin' && (
            <>
              <Link to="/admin/services" onClick={() => setIsOpen(false)} className="text-yellow-300 font-bold">Manage Services</Link>
              <Link to="/admin/bookings" onClick={() => setIsOpen(false)} className="text-yellow-300 font-bold">Manage Bookings</Link>
            </>
          )}

          {user ? (
            <>
              <Link to="/profile" onClick={() => setIsOpen(false)} className="text-gray-200 font-bold">Profile ({user.username})</Link>
              <button 
                onClick={() => { logout(); setIsOpen(false); }}
                className="bg-red-500 w-full max-w-[200px] py-2 rounded font-bold"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} className="bg-white text-blue-600 w-full max-w-[200px] py-2 rounded font-bold text-center">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
