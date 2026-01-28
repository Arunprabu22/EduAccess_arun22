import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useAuth } from '../contexts/AuthContext';
import { logout } from '../store/slices/authSlice';
import { GraduationCap, User, LogOut, Settings, Menu, X, Rocket } from 'lucide-react';

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled ? 'py-2' : 'py-4'
  }`;

  const innerClasses = `container mx-auto px-4 rounded-2xl transition-all duration-300 ${
    scrolled ? 'glass px-6 py-2' : 'bg-transparent'
  }`;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={navClasses}>
      <div className={innerClasses}>
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-indigo-600 p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
              EduAccess
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors hover:text-indigo-400 ${isActive('/') ? 'text-indigo-400' : 'text-slate-300'}`}
            >
              Home
            </Link>
            <Link 
              to="/eduverse" 
              className={`text-sm font-medium transition-colors hover:text-indigo-400 flex items-center space-x-1 ${isActive('/eduverse') ? 'text-indigo-400' : 'text-slate-300'}`}
            >
              <Rocket className="w-4 h-4" />
              <span>EduVerse</span>
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-white/10">
                <div className="flex flex-col items-end">
                  <span className="text-xs text-slate-400">Welcome back</span>
                  <span className="text-sm font-semibold text-white">{user?.name}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Link
                    to={user?.role === 'admin' ? '/admin' : '/dashboard'}
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    title="Dashboard"
                  >
                    <User className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/profile"
                    className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    title="Settings"
                  >
                    <Settings className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg hover:bg-red-500/20 text-slate-300 hover:text-red-400 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4 ml-4">
                <Link
                  to="/login"
                  className="text-slate-300 hover:text-white transition-colors font-medium px-4 py-2"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 p-4 mx-4 mt-2 glass rounded-2xl flex flex-col space-y-4">
           <Link to="/" className="text-slate-300 hover:text-white py-2">Home</Link>
           <Link to="/eduverse" className="text-slate-300 hover:text-white py-2 flex items-center"><Rocket className="w-4 h-4 mr-2"/> EduVerse</Link>
           {isAuthenticated ? (
             <>
               <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="text-slate-300 hover:text-white py-2">Dashboard</Link>
               <Link to="/profile" className="text-slate-300 hover:text-white py-2">Profile</Link>
               <button onClick={handleLogout} className="text-left text-red-400 py-2">Logout</button>
             </>
           ) : (
             <>
               <Link to="/login" className="text-slate-300 hover:text-white py-2">Login</Link>
               <Link to="/signup" className="bg-indigo-600 text-white py-2 px-4 rounded-lg text-center">Get Started</Link>
             </>
           )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;