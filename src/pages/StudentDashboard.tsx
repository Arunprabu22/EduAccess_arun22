import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, User, Edit, Settings } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 rounded-xl">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-blue-100">Continue your learning journey with {user?.course}</p>
      </div>

      {/* Profile Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-medium text-gray-900">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                user?.isEmailVerified 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {user?.isEmailVerified ? 'Verified' : 'Pending Verification'}
              </span>
            </div>
          </div>
          <Link
            to="/profile"
            className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Edit className="w-4 h-4 mr-1" />
            Edit Profile
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Course Details</h3>
            <BookOpen className="w-6 h-6 text-green-600" />
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Current Course</p>
              <p className="font-medium text-gray-900">{user?.course}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Enrollment Date</p>
              <p className="font-medium text-gray-900">
                {user?.enrollmentDate && formatDate(user.enrollmentDate)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Progress</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">65% Complete</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Account Settings</h3>
            <Settings className="w-6 h-6 text-purple-600" />
          </div>
          <div className="space-y-3">
            <Link
              to="/profile"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              Update Profile Information
            </Link>
            <a
              href="#change-password"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              Change Password
            </a>
            <a
              href="#notifications"
              className="block text-blue-600 hover:text-blue-800 transition-colors"
            >
              Notification Settings
            </a>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-blue-600" />
          Recent Activity
        </h3>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-medium text-gray-900">Profile Updated</p>
            <p className="text-sm text-gray-600">You updated your profile information</p>
            <p className="text-xs text-gray-500">
              {user?.updatedAt && formatDate(user.updatedAt)}
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-medium text-gray-900">Course Enrolled</p>
            <p className="text-sm text-gray-600">Enrolled in {user?.course}</p>
            <p className="text-xs text-gray-500">
              {user?.enrollmentDate && formatDate(user.enrollmentDate)}
            </p>
          </div>
          <div className="border-l-4 border-purple-500 pl-4">
            <p className="font-medium text-gray-900">Account Created</p>
            <p className="text-sm text-gray-600">Welcome to MERN Academy!</p>
            <p className="text-xs text-gray-500">
              {user?.createdAt && formatDate(user.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/profile"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-center"
          >
            <User className="w-6 h-6 mx-auto text-blue-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Edit Profile</p>
          </Link>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-center">
            <BookOpen className="w-6 h-6 mx-auto text-green-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">View Courses</p>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-center">
            <Calendar className="w-6 h-6 mx-auto text-purple-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Schedule</p>
          </button>
          
          <button className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors text-center">
            <Settings className="w-6 h-6 mx-auto text-orange-600 mb-2" />
            <p className="text-sm font-medium text-gray-900">Settings</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;