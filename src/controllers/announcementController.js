const Announcement = require('../models/Announcement');
const { success, error } = require('../utils/response');

module.exports = {
  async create(req, res) {
    try {
      const { title, content } = req.body;
      if (!title || !content) return error(res, 'Title and content are required', 400);
      const announcement = new Announcement({
        title,
        content,
        createdBy: req.user._id,
      });
      await announcement.save();
      return success(res, announcement, 'Announcement created', 201);
    } catch (err) {
      return error(res, 'Error creating announcement', 500, err);
    }
  },
  async list(req, res) {
    try {
      const announcements = await Announcement.find().sort({ createdAt: -1 }).populate('createdBy', 'Names');
      return success(res, announcements, 'List of announcements');
    } catch (err) {
      return error(res, 'Error fetching announcements', 500, err);
    }
  },
  async get(req, res) {
    try {
      const announcement = await Announcement.findById(req.params.id).populate('createdBy', 'Names');
      if (!announcement) return error(res, 'Announcement not found', 404);
      return success(res, announcement, 'Announcement found');
    } catch (err) {
      return error(res, 'Error fetching announcement', 500, err);
    }
  },
  async delete(req, res) {
    try {
      const announcement = await Announcement.findByIdAndDelete(req.params.id);
      if (!announcement) return error(res, 'Announcement not found', 404);
      return success(res, null, 'Announcement deleted');
    } catch (err) {
      return error(res, 'Error deleting announcement', 500, err);
    }
  },
}; 