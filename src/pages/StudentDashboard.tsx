import React, { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, User, Edit, Settings } from 'lucide-react';
import { toast } from 'react-toastify';
import Announcements from '../components/Announcements';
import { getCurrentUser } from '../store/slices/authSlice';
import { AppDispatch } from '../store';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-8 pt-20">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <h1 className="text-3xl font-bold mb-2 relative z-10">Welcome back, {user?.name}!</h1>
        <p className="text-indigo-100 relative z-10">Continue your journey in the <span className="font-semibold">EduVerse</span>. Current Focus: {user?.course}</p>
      </div>

      {/* Profile Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Profile Information</h3>
            <User className="w-6 h-6 text-indigo-400" />
          </div>
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Name</p>
              <p className="font-medium text-white">{user?.name}</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Email</p>
              <p className="font-medium text-white">{user?.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Status</p>
              <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${
                user?.isEmailVerified 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}>
                {user?.isEmailVerified ? 'Verified Student' : 'Pending Admin Approval'}
              </span>
            </div>
          </div>
          <Link
            to="/profile"
            className="mt-6 flex items-center justify-center w-full py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white transition-colors"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Link>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Course Details</h3>
            <BookOpen className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Current Course</p>
              <p className="font-medium text-white">{user?.course}</p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Enrollment Date</p>
              <p className="font-medium text-white">
                {user?.createdAt && formatDate(user.createdAt)}
              </p>
            </div>
            <div className="bg-slate-800/50 p-3 rounded-lg">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">XP Progress</p>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-2 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.5)]" style={{ width: '65%' }}></div>
              </div>
              <p className="text-xs text-emerald-400 mt-2 text-right font-mono">Level 4 • 65% to Level 5</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">System Settings</h3>
            <Settings className="w-6 h-6 text-purple-400" />
          </div>
          <div className="space-y-3">
            <Link
              to="/profile"
              state={{ activeTab: 'profile' }}
              className="block p-3 rounded-lg hover:bg-slate-700/50 text-slate-300 hover:text-white transition-colors"
            >
              Update Profile Information
            </Link>
            <Link
              to="/profile"
              state={{ activeTab: 'password' }}
              className="block p-3 rounded-lg hover:bg-slate-700/50 text-slate-300 hover:text-white transition-colors"
            >
              Change Password
            </Link>
            <button
              onClick={() => toast.info('Notification settings are coming soon!', { position: 'bottom-right' })}
              className="block w-full text-left p-3 rounded-lg hover:bg-slate-700/50 text-slate-300 hover:text-white transition-colors"
            >
              Notification Settings
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-indigo-400" />
            Neural Log
          </h3>
          <div className="space-y-4">
            <div className="border-l-2 border-indigo-500 pl-4 py-1">
              <p className="font-medium text-white">Profile Updated</p>
              <p className="text-sm text-slate-400">Sync complete with central database.</p>
              <p className="text-xs text-slate-500 mt-1">
                {user?.updatedAt && formatDate(user.updatedAt)}
              </p>
            </div>
            <div className="border-l-2 border-emerald-500 pl-4 py-1">
              <p className="font-medium text-white">Course Enrolled</p>
              <p className="text-sm text-slate-400">Access granted to sector: {user?.course}</p>
              <p className="text-xs text-slate-500 mt-1">
                {user?.createdAt && formatDate(user.createdAt)}
              </p>
            </div>
            <div className="border-l-2 border-purple-500 pl-4 py-1">
              <p className="font-medium text-white">Account Created</p>
              <p className="text-sm text-slate-400">Welcome to the network.</p>
              <p className="text-xs text-slate-500 mt-1">
                {user?.createdAt && formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="glass-card p-6">
          <Announcements />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Command Center</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/profile"
            className="p-4 border border-slate-700 rounded-xl hover:border-indigo-500 hover:bg-indigo-500/10 transition-all text-center group"
          >
            <User className="w-6 h-6 mx-auto text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-medium text-white">Edit Profile</p>
          </Link>
          
          <button className="p-4 border border-slate-700 rounded-xl hover:border-emerald-500 hover:bg-emerald-500/10 transition-all text-center group">
            <BookOpen className="w-6 h-6 mx-auto text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-medium text-white">View Courses</p>
          </button>
          
          <button className="p-4 border border-slate-700 rounded-xl hover:border-purple-500 hover:bg-purple-500/10 transition-all text-center group">
            <Calendar className="w-6 h-6 mx-auto text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-medium text-white">Schedule</p>
          </button>
          
          <button className="p-4 border border-slate-700 rounded-xl hover:border-orange-500 hover:bg-orange-500/10 transition-all text-center group">
            <Settings className="w-6 h-6 mx-auto text-orange-400 mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-medium text-white">Settings</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;