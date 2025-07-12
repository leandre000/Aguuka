const Message = require('../models/Message');
const mongoose = require('mongoose');
const User = require('../models/User');

module.exports = {

  async list(req, res) {
    try {
      const userId = req.user._id;
      const filter = {
        $or: [
          { recipients: userId },
          { sender: userId }
        ]
      };
      if (req.query.thread) filter.thread = req.query.thread;
      const messages = await Message.find(filter)
        .populate('sender', 'Names phoneNumber')
        .populate('recipients', 'Names phoneNumber')
        .populate('thread');
      res.status(200).json(messages);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single message by ID
  async get(req, res) {
    try {
      const message = await Message.findById(req.params.id)
        .populate('sender', 'Names phoneNumber')
        .populate('recipients', 'Names phoneNumber')
        .populate('thread');
      if (!message) return res.status(404).json({ message: 'Message not found' });
      res.status(200).json(message);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new message
  async create(req, res) {
    try {
      const { recipients, content, thread } = req.body;
      if (!content) return res.status(400).json({ message: 'Content is required' });
      if (!Array.isArray(recipients) || recipients.length === 0) {
        return res.status(400).json({ message: 'At least one recipient is required' });
      }
      // Validate all recipient IDs
      for (const recipientId of recipients) {
        if (!mongoose.Types.ObjectId.isValid(recipientId)) {
          return res.status(400).json({ message: `Invalid recipient ID: ${recipientId}` });
        }
        const user = await User.findById(recipientId);
        if (!user) {
          return res.status(400).json({ message: `Recipient not found: ${recipientId}` });
        }
      }
      const message = new Message({
        sender: req.user._id,
        recipients,
        content,
        thread: thread || null,
      });
      await message.save();
      res.status(201).json(message);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a message
  async delete(req, res) {
    try {
      const message = await Message.findByIdAndDelete(req.params.id);
      if (!message) return res.status(404).json({ message: 'Message not found' });
      res.status(200).json({ message: 'Message deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 