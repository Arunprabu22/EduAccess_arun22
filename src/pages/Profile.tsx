import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';
import { RootState, AppDispatch } from '../store';
import { changePassword, updateUser } from '../store/slices/authSlice';
import { usersAPI } from '../services/api';
import { User, Lock, Save, Eye, EyeOff } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const profileSchema = yup.object({
  name: yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  course: yup.string(),
});

const passwordSchema = yup.object({
  currentPassword: yup.string().required('Current password is required'),
  newPassword: yup.string().min(6, 'Password must be at least 6 characters').required('New password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('newPassword')], 'Passwords must match').required('Please confirm your password'),
});

type ProfileFormData = yup.InferType<typeof profileSchema>;
type PasswordFormData = yup.InferType<typeof passwordSchema>;

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const { user, isLoading } = useSelector((state: RootState) => state.auth);
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  const profileForm = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      course: user?.course || '',
    },
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: yupResolver(passwordSchema),
  });

  useEffect(() => {
    if (user) {
      profileForm.reset({
        name: user.name,
        email: user.email,
        course: user.course || '',
      });
    }
  }, [user, profileForm]);

  const onSubmitProfile = async (data: ProfileFormData) => {
    try {
      const response = await usersAPI.updateProfile(data);
      dispatch(updateUser(response.data.user));
      toast.success(response.data.message);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const onSubmitPassword = async (data: PasswordFormData) => {
    try {
      await dispatch(changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      })).unwrap();
      toast.success('Password changed successfully');
      passwordForm.reset();
    } catch (error: any) {
      toast.error(error || 'Failed to change password');
    }
  };

  const courseOptions = [
    'MERN Bootcamp',
    'Full Stack Development',
    'React Development',
    'Node.js Backend',
    'JavaScript Fundamentals',
    'Web Development',
    'Software Engineering',
    'Computer Science',
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pt-20">
      {/* Header */}
      <div className="glass-card p-8">
        <h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1>
        <p className="text-slate-400">Manage your account information and security settings</p>
      </div>

      {/* Tabs */}
      <div className="glass-card overflow-hidden">
        <nav className="flex divide-x divide-slate-700/50">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-4 px-6 text-sm font-medium transition-colors flex items-center justify-center space-x-2 ${
              activeTab === 'profile'
                ? 'bg-indigo-600/20 text-indigo-400'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Information</span>
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`flex-1 py-4 px-6 text-sm font-medium transition-colors flex items-center justify-center space-x-2 ${
              activeTab === 'password'
                ? 'bg-indigo-600/20 text-indigo-400'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Change Password</span>
          </button>
        </nav>
      </div>

      {/* Profile Information Tab */}
      {activeTab === 'profile' && (
        <div className="glass-card p-8 animate-fade-in-up">
          <h2 className="text-xl font-bold text-white mb-6">Personal Details</h2>
          
          <form onSubmit={profileForm.handleSubmit(onSubmitProfile)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Full Name
                </label>
                <input
                  {...profileForm.register('name')}
                  type="text"
                  className="input-field"
                />
                {profileForm.formState.errors.name && (
                  <p className="mt-1 text-sm text-red-400">
                    {profileForm.formState.errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  {...profileForm.register('email')}
                  type="email"
                  className="input-field"
                />
                {profileForm.formState.errors.email && (
                  <p className="mt-1 text-sm text-red-400">
                    {profileForm.formState.errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {user?.role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Course Track
                </label>
                <div className="relative">
                  <select
                    {...profileForm.register('course')}
                    className="input-field appearance-none cursor-pointer"
                  >
                    {courseOptions.map((course) => (
                      <option key={course} value={course} className="bg-slate-800 text-white">
                        {course}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
              <div className="text-sm text-slate-400">
                <p>Role: <span className="font-medium capitalize text-indigo-400">{user?.role}</span></p>
                <p>Member since: {user?.createdAt && new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                {isLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Change Password Tab */}
      {activeTab === 'password' && (
        <div className="glass-card p-8 animate-fade-in-up">
          <h2 className="text-xl font-bold text-white mb-6">Security Settings</h2>
          
          <form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  {...passwordForm.register('currentPassword')}
                  type={showPasswords.current ? 'text' : 'password'}
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                >
                  {showPasswords.current ? (
                    <EyeOff className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  ) : (
                    <Eye className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  )}
                </button>
              </div>
              {passwordForm.formState.errors.currentPassword && (
                <p className="mt-1 text-sm text-red-400">
                  {passwordForm.formState.errors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  {...passwordForm.register('newPassword')}
                  type={showPasswords.new ? 'text' : 'password'}
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                >
                  {showPasswords.new ? (
                    <EyeOff className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  ) : (
                    <Eye className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  )}
                </button>
              </div>
              {passwordForm.formState.errors.newPassword && (
                <p className="mt-1 text-sm text-red-400">
                  {passwordForm.formState.errors.newPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  {...passwordForm.register('confirmPassword')}
                  type={showPasswords.confirm ? 'text' : 'password'}
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                >
                  {showPasswords.confirm ? (
                    <EyeOff className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  ) : (
                    <Eye className="h-4 w-4 text-slate-400 hover:text-white transition-colors" />
                  )}
                </button>
              </div>
              {passwordForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400">
                  {passwordForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="pt-6 border-t border-slate-700/50">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                {isLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Update Password</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;