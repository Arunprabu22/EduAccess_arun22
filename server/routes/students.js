import express from 'express';
import User from '../models/User.js';
import { protect, authorize } from '../middleware/auth.js';
import crypto from 'crypto';

const router = express.Router();

// @desc    Get all students
// @route   GET /api/students
// @access  Private/Admin
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.page) || 1;

    const keyword = req.query.search
      ? {
          $or: [
            { name: { $regex: req.query.search, $options: 'i' } },
            { email: { $regex: req.query.search, $options: 'i' } },
          ],
        }
      : {};

    const courseFilter = req.query.course
      ? { course: req.query.course }
      : {};

    const count = await User.countDocuments({ role: 'student', ...keyword, ...courseFilter });
    const students = await User.find({ role: 'student', ...keyword, ...courseFilter })
      .select('-password')
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    res.json({ students, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get student stats
// @route   GET /api/students/stats
// @access  Private/Admin
router.get('/stats/overview', protect, authorize('admin'), async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        const activeStudents = await User.countDocuments({ role: 'student', isEmailVerified: true }); 
        // Assuming verified = active for now, or we could add 'isActive' field.
        
        const verifiedStudents = await User.countDocuments({ role: 'student', isEmailVerified: true });
        
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        const recentEnrollments = await User.countDocuments({ 
            role: 'student', 
            createdAt: { $gte: oneMonthAgo } 
        });

        res.json({
            totalStudents,
            activeStudents,
            verifiedStudents,
            recentEnrollments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a student
// @route   POST /api/students
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { name, email, password, course } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const student = await User.create({
      name,
      email,
      password,
      role: 'student',
      course: course || 'MERN Bootcamp',
      verifyEmailToken: crypto.randomBytes(20).toString('hex'),
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const student = await User.findById(req.params.id);

    if (student) {
      student.name = req.body.name || student.name;
      student.email = req.body.email || student.email;
      student.course = req.body.course || student.course;
      if (req.body.isEmailVerified !== undefined) {
        student.isEmailVerified = req.body.isEmailVerified;
      }
      
      if (req.body.password) {
        student.password = req.body.password;
      }

      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const student = await User.findByIdAndDelete(req.params.id);

    if (student) {
      res.json({ message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
