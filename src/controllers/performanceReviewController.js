const PerformanceReview = require('../models/PerformanceReview');

module.exports = {
  // List all performance reviews
  async list(req, res) {
    try {
      const reviews = await PerformanceReview.find().populate('employee').populate('reviewer');
      res.status(200).json(reviews);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single performance review by ID
  async get(req, res) {
    try {
      const review = await PerformanceReview.findById(req.params.id).populate('employee').populate('reviewer');
      if (!review) return res.status(404).json({ message: 'Performance review not found' });
      res.status(200).json(review);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new performance review
  async create(req, res) {
    try {
      const { employee, reviewer, period, objectives, feedback, rating } = req.body;
      if (!employee || !reviewer || !period) return res.status(400).json({ message: 'employee, reviewer, and period are required' });
      const review = new PerformanceReview({ employee, reviewer, period, objectives, feedback, rating });
      await review.save();
      res.status(201).json(review);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update a performance review
  async update(req, res) {
    try {
      const { employee, reviewer, period, objectives, feedback, rating } = req.body;
      const review = await PerformanceReview.findByIdAndUpdate(
        req.params.id,
        { employee, reviewer, period, objectives, feedback, rating },
        { new: true }
      );
      if (!review) return res.status(404).json({ message: 'Performance review not found' });
      res.status(200).json(review);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a performance review
  async delete(req, res) {
    try {
      const review = await PerformanceReview.findByIdAndDelete(req.params.id);
      if (!review) return res.status(404).json({ message: 'Performance review not found' });
      res.status(200).json({ message: 'Performance review deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 