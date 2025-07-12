const TrainingCourse = require('../models/TrainingCourse');
const Enrollment = require('../models/Enrollment');
const mongoose = require('mongoose');

module.exports = {
  // List all training courses
  async listCourses(req, res) {
    try {
      const courses = await TrainingCourse.find();
      res.status(200).json(courses);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single course by ID
  async getCourse(req, res) {
    try {
      const course = await TrainingCourse.findById(req.params.id);
      if (!course) return res.status(404).json({ message: 'Course not found' });
      res.status(200).json(course);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new training course
  async createCourse(req, res) {
    try {
      const { title, description, modules, category, duration, prerequisites, materials } = req.body;
      if (!title) return res.status(400).json({ message: 'Title is required' });
      const course = new TrainingCourse({
        title,
        description,
        modules: modules || [],
        createdBy: req.user._id,
        category,
        duration,
        prerequisites,
        materials
      });
      await course.save();
      res.status(201).json(course);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update a training course
  async updateCourse(req, res) {
    try {
      const { title, description, modules, category, duration, prerequisites, materials } = req.body;
      const course = await TrainingCourse.findByIdAndUpdate(
        req.params.id,
        { title, description, modules, category, duration, prerequisites, materials },
        { new: true }
      );
      if (!course) return res.status(404).json({ message: 'Course not found' });
      res.status(200).json(course);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a training course
  async deleteCourse(req, res) {
    try {
      const course = await TrainingCourse.findByIdAndDelete(req.params.id);
      if (!course) return res.status(404).json({ message: 'Course not found' });
      res.status(200).json({ message: 'Course deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Enroll in a course
  async enroll(req, res) {
    try {
      const { course } = req.body;
      if (!mongoose.Types.ObjectId.isValid(course)) return res.status(400).json({ message: 'Invalid course ID' });
      // Assume req.user._id is the User ID, find the employee record
      const employee = await mongoose.model('Employee').findOne({ user: req.user._id });
      if (!employee) return res.status(404).json({ message: 'Employee profile not found' });
      // Prevent duplicate enrollment
      const exists = await Enrollment.findOne({ employee: employee._id, course });
      if (exists) return res.status(409).json({ message: 'Already enrolled' });
      const enrollment = new Enrollment({ employee: employee._id, course });
      await enrollment.save();
      res.status(201).json(enrollment);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // List enrollments (optionally filter by course or status)
  async listEnrollments(req, res) {
    try {
      const filter = {};
      if (req.query.course) filter.course = req.query.course;
      if (req.query.status) filter.status = req.query.status;
      const enrollments = await Enrollment.find(filter).populate('employee').populate('course');
      res.status(200).json(enrollments);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update progress for an enrollment
  async updateProgress(req, res) {
    try {
      const { progress, status, notes } = req.body;
      const enrollment = await Enrollment.findById(req.params.id);
      if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
      if (progress !== undefined) enrollment.progress = progress;
      if (status) enrollment.status = status;
      if (notes) enrollment.notes = notes;
      if (progress === 100) {
        enrollment.completed = true;
        enrollment.completedAt = new Date();
      }
      await enrollment.save();
      res.status(200).json(enrollment);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 