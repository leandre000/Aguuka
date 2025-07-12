const mongoose = require('mongoose');

const surveySchema = new mongoose.Schema({
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    surveyData: { type: mongoose.Schema.Types.Mixed, required: true },
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Survey', surveySchema); 