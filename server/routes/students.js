import express from 'express';
import User from '../models/User.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/students
// @desc    Get all students (Admin only) with pagination
// @access  Private/Admin
router.get('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { role: 'student' };
    
    // Search functionality
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i');
      query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { course: searchRegex }
      ];
    }

    // Course filter
    if (req.query.course) {
      query.course = new RegExp(req.query.course, 'i');
    }

    const total = await User.countDocuments(query);
    const students = await User.find(query)
      .select('-password -emailVerificationToken -passwordResetToken')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      students,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        count: students.length,
        totalStudents: total
      }
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Failed to fetch students', error: error.message });
  }
});

// @route   GET /api/students/:id
// @desc    Get student by ID
// @access  Private (Admin or own profile)
router.get('/:id', authenticate, async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');

    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Students can only view their own profile, admins can view any
    if (req.user.role !== 'admin' && req.user._id.toString() !== student._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ student: student.getPublicProfile() });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ message: 'Failed to fetch student', error: error.message });
  }
});

// @route   POST /api/students
// @desc    Create new student (Admin only)
// @access  Private/Admin
router.post('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { name, email, password, course } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const student = new User({
      name,
      email,
      password,
      role: 'student',
      course: course || 'MERN Bootcamp',
      isEmailVerified: true // Admin created accounts are pre-verified
    });

    await student.save();

    res.status(201).json({
      message: 'Student created successfully',
      student: student.getPublicProfile()
    });
  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({ message: 'Failed to create student', error: error.message });
  }
});

// @route   PUT /api/students/:id
// @desc    Update student
// @access  Private (Admin or own profile)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { name, email, course } = req.body;
    const studentId = req.params.id;

    const student = await User.findById(studentId);
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Students can only update their own profile, admins can update any
    if (req.user.role !== 'admin' && req.user._id.toString() !== student._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check email uniqueness if email is being changed
    if (email && email !== student.email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      student.email = email;
    }

    // Update allowed fields
    if (name) student.name = name;
    if (course) student.course = course;

    await student.save();

    res.json({
      message: 'Student updated successfully',
      student: student.getPublicProfile()
    });
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({ message: 'Failed to update student', error: error.message });
  }
});

// @route   DELETE /api/students/:id
// @desc    Delete student (Admin only)
// @access  Private/Admin
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    
    if (!student || student.role !== 'student') {
      return res.status(404).json({ message: 'Student not found' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Delete student error:', error);
    res.status(500).json({ message: 'Failed to delete student', error: error.message });
  }
});

// @route   GET /api/students/stats/overview
// @desc    Get student statistics (Admin only)
// @access  Private/Admin
router.get('/stats/overview', authenticate, authorize('admin'), async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const activeStudents = await User.countDocuments({ role: 'student', isActive: true });
    const verifiedStudents = await User.countDocuments({ role: 'student', isEmailVerified: true });
    
    // Course distribution
    const courseStats = await User.aggregate([
      { $match: { role: 'student' } },
      { $group: { _id: '$course', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Recent enrollments (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const recentEnrollments = await User.countDocuments({
      role: 'student',
      createdAt: { $gte: thirtyDaysAgo }
    });

    res.json({
      totalStudents,
      activeStudents,
      verifiedStudents,
      recentEnrollments,
      courseDistribution: courseStats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Failed to fetch statistics', error: error.message });
  }
});

export default router;