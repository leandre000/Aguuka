const Thread = require('../models/Thread');
const mongoose = require('mongoose');

module.exports = {
  // List all threads
  async list(req, res) {
    try {
      const threads = await Thread.find()
        .populate('participants', 'Names phoneNumber')
        .populate('createdBy', 'Names phoneNumber');
      res.status(200).json(threads);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single thread by ID
  async get(req, res) {
    try {
      const thread = await Thread.findById(req.params.id)
        .populate('participants', 'Names phoneNumber')
        .populate('createdBy', 'Names phoneNumber');
      if (!thread) return res.status(404).json({ message: 'Thread not found' });
      res.status(200).json(thread);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new thread
  async create(req, res) {
    try {
      const { subject, participants } = req.body;
      if (!subject) return res.status(400).json({ message: 'Subject is required' });
      const thread = new Thread({
        subject,
        participants: participants || [req.user._id],
        createdBy: req.user._id,
      });
      await thread.save();
      res.status(201).json(thread);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update a thread
  async update(req, res) {
    try {
      const { subject, participants } = req.body;
      const thread = await Thread.findByIdAndUpdate(
        req.params.id,
        { subject, participants },
        { new: true }
      );
      if (!thread) return res.status(404).json({ message: 'Thread not found' });
      res.status(200).json(thread);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a thread
  async delete(req, res) {
    try {
      const thread = await Thread.findByIdAndDelete(req.params.id);
      if (!thread) return res.status(404).json({ message: 'Thread not found' });
      res.status(200).json({ message: 'Thread deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 