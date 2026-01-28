import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { RootState, AppDispatch } from '../store';
import { fetchStudents, createStudent, updateStudent, deleteStudent, fetchStudentStats, clearError } from '../store/slices/studentsSlice';
import { Users, BookOpen, UserCheck, TrendingUp, Plus, Edit, Trash2, Search, Filter } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import StudentForm from '../components/StudentForm';
import Announcements from '../components/Announcements';

const AdminDashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { students, isLoading, error, pagination, stats } = useSelector((state: RootState) => state.students);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchStudents({ page: currentPage, search: searchTerm, course: courseFilter }));
    dispatch(fetchStudentStats());
  }, [dispatch, currentPage, searchTerm, courseFilter]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleCreateStudent = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student: any) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteStudent = async (studentId: string) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await dispatch(deleteStudent(studentId)).unwrap();
        toast.success('Student deleted successfully');
      } catch (error) {
        // Error handled by reducer
      }
    }
  };

  const handleSubmitStudent = async (data: any) => {
    try {
      if (editingStudent) {
        await dispatch(updateStudent({ id: editingStudent._id, data })).unwrap();
        toast.success('Student profile updated successfully');
      } else {
        await dispatch(createStudent(data)).unwrap();
        toast.success('Student created successfully');
      }
      setIsModalOpen(false);
      setEditingStudent(null);
    } catch (error) {
      // Error handled by reducer
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    dispatch(fetchStudents({ page: 1, search: searchTerm, course: courseFilter }));
  };

  if (isLoading && !students.length) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-8 pt-20">
      {/* Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 shadow-xl">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Command Center</h1>
          <p className="text-slate-400">Manage students and track system metrics</p>
        </div>
        <button
          onClick={handleCreateStudent}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Total Students</p>
                <p className="text-3xl font-bold text-indigo-400">{stats.totalStudents}</p>
              </div>
              <div className="p-3 bg-indigo-500/20 rounded-xl">
                <Users className="w-8 h-8 text-indigo-400" />
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Active</p>
                <p className="text-3xl font-bold text-emerald-400">{stats.activeStudents}</p>
              </div>
              <div className="p-3 bg-emerald-500/20 rounded-xl">
                <UserCheck className="w-8 h-8 text-emerald-400" />
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Verified</p>
                <p className="text-3xl font-bold text-purple-400">{stats.verifiedStudents}</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <BookOpen className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 uppercase tracking-wider">New (Month)</p>
                <p className="text-3xl font-bold text-orange-400">{stats.recentEnrollments}</p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-xl">
                <TrendingUp className="w-8 h-8 text-orange-400" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="glass-card p-6">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
             <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          
          <div className="md:w-64">
            <div className="relative">
              <Filter className="w-5 h-5 absolute left-3 top-3.5 text-slate-500" />
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="input-field pl-10 appearance-none cursor-pointer"
              >
                <option value="">All Tracks</option>
                <option value="MERN Bootcamp">MERN Bootcamp</option>
                <option value="Full Stack Development">Full Stack Development</option>
                <option value="React Development">React Development</option>
                <option value="Node.js Backend">Node.js Backend</option>
              </select>
            </div>
          </div>
          
          <button
            type="submit"
            className="btn-primary"
          >
            Search Logs
          </button>
        </form>
      </div>

      {/* Announcements Panel */}
      <div className="glass-card p-6">
        <Announcements />
      </div>

      {/* Students Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-700/50 bg-slate-800/30">
          <h2 className="text-lg font-semibold text-white">
            Student Database ({pagination.totalStudents})
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-700/50">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Course Track
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {students.map((student) => (
                <tr key={student._id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">{student.name}</div>
                      <div className="text-sm text-slate-400">{student.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                    {student.course}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                    {new Date(student.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                      student.isEmailVerified 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {student.isEmailVerified ? 'Verified' : 'Pending Approval'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditStudent(student)}
                      className="text-indigo-400 hover:text-indigo-300 transition-colors p-2 hover:bg-slate-700 rounded-lg"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteStudent(student._id)}
                      className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-slate-700 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.total > 1 && (
          <div className="px-6 py-4 border-t border-slate-700/50 flex items-center justify-between bg-slate-800/30">
            <div className="text-sm text-slate-400">
              Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, pagination.totalStudents)} of {pagination.totalStudents} entries
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-slate-600 rounded-md text-sm text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-slate-300">
                Page {currentPage} of {pagination.total}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === pagination.total}
                className="px-3 py-1 border border-slate-600 rounded-md text-sm text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Student Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStudent(null);
        }}
        title={editingStudent ? 'Edit Student Profile' : 'Register New Student'}
      >
        <StudentForm
          student={editingStudent}
          onSubmit={handleSubmitStudent}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingStudent(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default AdminDashboard;