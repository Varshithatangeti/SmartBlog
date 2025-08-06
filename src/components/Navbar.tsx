import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Settings, PlusCircle, Home, FileText } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShowProfileMenu(false);
  };

  const navLinkClass =
    "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors hover:bg-white/10 text-white";

  const profileMenuClass =
    "absolute right-0 mt-2 w-48 bg-gray-900 text-white rounded-lg shadow-lg border border-gray-700 py-2 z-50";

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-gray-900/70 shadow-lg border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-white">
            <FileText className="h-8 w-8 text-white" />
            <span className="text-xl font-bold">BlogSpace</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link to="/" className={navLinkClass}>
              <Home className="h-5 w-5 text-white" />
              <span className="hidden sm:block">Home</span>
            </Link>

            <Link to="/posts" className={navLinkClass}>
              <FileText className="h-5 w-5 text-white" />
              <span className="hidden sm:block">All Posts</span>
            </Link>

            <Link to="/create" className={navLinkClass}>
              <PlusCircle className="h-5 w-5 text-white" />
              <span className="hidden sm:block">Create Post</span>
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors hover:bg-white/10 text-white"
              >
                <User className="h-5 w-5 text-white" />
                <span className="hidden sm:block">{user?.name}</span>
              </button>

              {showProfileMenu && (
                <div className={profileMenuClass}>
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-800"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings className="h-4 w-4 text-white" />
                    <span>Profile Settings</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-800 text-red-400"
                  >
                    <LogOut className="h-4 w-4 text-red-400" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
