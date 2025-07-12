const SuccessionPlan = require('../models/SuccessionPlan');
const mongoose = require('mongoose');

module.exports = {
  // List all succession plans
  async list(req, res) {
    try {
      const plans = await SuccessionPlan.find().populate('candidates').populate('createdBy');
      res.status(200).json(plans);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single succession plan by ID
  async get(req, res) {
    try {
      const plan = await SuccessionPlan.findById(req.params.id).populate('candidates').populate('createdBy');
      if (!plan) return res.status(404).json({ message: 'Succession plan not found' });
      res.status(200).json(plan);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new succession plan
  async create(req, res) {
    try {
      const { keyRole, candidates, notes } = req.body;
      if (!keyRole) return res.status(400).json({ message: 'keyRole is required' });
      const plan = new SuccessionPlan({
        keyRole,
        candidates: candidates || [],
        notes,
        createdBy: req.user._id,
      });
      await plan.save();
      res.status(201).json(plan);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update a succession plan
  async update(req, res) {
    try {
      const { keyRole, candidates, notes } = req.body;
      const plan = await SuccessionPlan.findByIdAndUpdate(
        req.params.id,
        { keyRole, candidates, notes },
        { new: true }
      );
      if (!plan) return res.status(404).json({ message: 'Succession plan not found' });
      res.status(200).json(plan);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a succession plan
  async delete(req, res) {
    try {
      const plan = await SuccessionPlan.findByIdAndDelete(req.params.id);
      if (!plan) return res.status(404).json({ message: 'Succession plan not found' });
      res.status(200).json({ message: 'Succession plan deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Add a candidate to a succession plan
  async addCandidate(req, res) {
    try {
      const { candidateId } = req.body;
      if (!mongoose.Types.ObjectId.isValid(candidateId)) return res.status(400).json({ message: 'Invalid candidate ID' });
      const plan = await SuccessionPlan.findById(req.params.id);
      if (!plan) return res.status(404).json({ message: 'Succession plan not found' });
      if (plan.candidates.includes(candidateId)) return res.status(409).json({ message: 'Candidate already added' });
      plan.candidates.push(candidateId);
      await plan.save();
      res.status(200).json(plan);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Remove a candidate from a succession plan
  async removeCandidate(req, res) {
    try {
      const { candidateId } = req.body;
      if (!mongoose.Types.ObjectId.isValid(candidateId)) return res.status(400).json({ message: 'Invalid candidate ID' });
      const plan = await SuccessionPlan.findById(req.params.id);
      if (!plan) return res.status(404).json({ message: 'Succession plan not found' });
      plan.candidates = plan.candidates.filter(id => id.toString() !== candidateId);
      await plan.save();
      res.status(200).json(plan);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 