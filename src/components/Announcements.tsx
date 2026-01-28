import React, { useEffect, useState } from 'react';
import { announcementsAPI } from '../services/api';
import { Bell, AlertCircle, Info, CheckCircle, Trash2, Megaphone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import LoadingSpinner from './LoadingSpinner';

interface Announcement {
  _id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  author: {
    name: string;
  };
}

const Announcements: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'info',
    priority: 'medium',
  });

  const fetchAnnouncements = async () => {
    try {
      const response = await announcementsAPI.getAll();
      setAnnouncements(response.data);
    } catch (error) {
      console.error('Failed to fetch announcements');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await announcementsAPI.create(formData);
      toast.success('Announcement posted successfully');
      setFormData({ title: '', content: '', type: 'info', priority: 'medium' });
      setShowForm(false);
      fetchAnnouncements();
    } catch (error) {
      toast.error('Failed to post announcement');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this announcement?')) {
      try {
        await announcementsAPI.delete(id);
        toast.success('Announcement deleted');
        setAnnouncements(prev => prev.filter(a => a._id !== id));
      } catch (error) {
        toast.error('Failed to delete announcement');
      }
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-400" />;
      case 'alert': return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      default: return <Info className="w-5 h-5 text-indigo-400" />;
    }
  };

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'warning': return 'border-amber-500/30 bg-amber-500/10';
      case 'alert': return 'border-red-500/30 bg-red-500/10';
      case 'success': return 'border-emerald-500/30 bg-emerald-500/10';
      default: return 'border-indigo-500/30 bg-indigo-500/10';
    }
  };

  if (isLoading) return <LoadingSpinner size="sm" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center">
          <Megaphone className="w-6 h-6 mr-2 text-indigo-400" />
          Announcements
        </h3>
        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="text-sm px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
          >
            {showForm ? 'Cancel' : 'New Post'}
          </button>
        )}
      </div>

      {isAdmin && showForm && (
        <form onSubmit={handleCreate} className="glass-card p-4 space-y-4 animate-fade-in-up">
          <input
            type="text"
            placeholder="Title"
            className="input-field"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <textarea
            placeholder="Content"
            className="input-field min-h-[100px]"
            value={formData.content}
            onChange={e => setFormData({ ...formData, content: e.target.value })}
            required
          />
          <div className="flex space-x-4">
            <select
              className="input-field"
              value={formData.type}
              onChange={e => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="alert">Alert</option>
            </select>
            <select
              className="input-field"
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value })}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
          <button type="submit" className="btn-primary w-full">Post Announcement</button>
        </form>
      )}

      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {announcements.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No announcements yet.</p>
          </div>
        ) : (
          announcements.map((announcement) => (
            <div
              key={announcement._id}
              className={`p-4 rounded-xl border ${getTypeStyles(announcement.type)} transition-all hover:scale-[1.01]`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                  <div className="mt-1">{getTypeIcon(announcement.type)}</div>
                  <div>
                    <h4 className="font-semibold text-white">{announcement.title}</h4>
                    <p className="text-slate-300 text-sm mt-1">{announcement.content}</p>
                    <div className="flex items-center mt-2 text-xs text-slate-400 space-x-3">
                      <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{announcement.author?.name || 'Admin'}</span>
                      {announcement.priority === 'high' && (
                        <span className="text-red-400 font-bold uppercase tracking-wider">• High Priority</span>
                      )}
                    </div>
                  </div>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(announcement._id)}
                    className="text-slate-500 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Announcements;
