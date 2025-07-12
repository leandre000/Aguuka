const FAQ = require('../models/FAQ');

module.exports = {
  // List all FAQs
  async list(req, res) {
    try {
      const faqs = await FAQ.find().select('-createdBy');
      res.status(200).json(faqs);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Get a single FAQ by ID
  async get(req, res) {
    try {
      const faq = await FAQ.findById(req.params.id).select('-createdBy');
      if (!faq) return res.status(404).json({ message: 'FAQ not found' });
      res.status(200).json(faq);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Create a new FAQ
  async create(req, res) {
    try {
      const { question, answer, category } = req.body;
      if (!question || !answer) return res.status(400).json({ message: 'Question and answer are required' });
      const faq = new FAQ({ question, answer, category,createdBy:req.user._id });
      await faq.save();
      const savedFaq = await FAQ.findById(faq._id).select('-createdBy');
      res.status(201).json(savedFaq);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Update a FAQ
  async update(req, res) {
    try {
      const { question, answer, category } = req.body;
      const faq = await FAQ.findByIdAndUpdate(
        req.params.id,
        { question, answer, category },
        { new: true }
      ).select('-createdBy');
      if (!faq) return res.status(404).json({ message: 'FAQ not found' });
      res.status(200).json(faq);
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },

  // Delete a FAQ
  async delete(req, res) {
    try {
      const faq = await FAQ.findByIdAndDelete(req.params.id);
      if (!faq) return res.status(404).json({ message: 'FAQ not found' });
      res.status(200).json({ message: 'FAQ deleted' });
    } catch (err) {
      res.status(500).json({ message: 'Server error', error: err.message });
    }
  },
}; 