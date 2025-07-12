const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  content: { type: String, required: true },
  thread: { type: mongoose.Schema.Types.ObjectId, ref: 'Thread' },
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema); 