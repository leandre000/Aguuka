const { success, error } = require('../utils/response');
const resumeMatch = require('../ai/resumeMatcher');
const attritionCheck = require('../ai/attritionPredictor');
const trainingRecommend = require('../ai/trainingRecommender');
const chatAssistant = require('../ai/chatAssistant');
const sentimentAnalysis = require('../ai/sentimentAnalyzer');

module.exports = {
  async resumeMatch(req, res) {
    try {
      const { resumeText, jobDescription } = req.body;
      const result = await resumeMatch({ resumeText, jobDescription });
      return success(res, result, 'Resume match result');
    } catch (err) {
      return error(res, 'AI error', 500, err);
    }
  },
  async attritionCheck(req, res) {
    try {
      const result = await attritionCheck(req.body);
      return success(res, result, 'Attrition risk result');
    } catch (err) {
      return error(res, 'AI error', 500, err);
    }
  },
  async trainingRecommend(req, res) {
    try {
      const result = await trainingRecommend(req.body.employeeData);
      return success(res, result, 'Training recommendations');
    } catch (err) {
      return error(res, 'AI error', 500, err);
    }
  },
  async sentimentAnalysis(req, res) {
    try {
      const result = await sentimentAnalysis(req.body);
      return success(res, result, 'Sentiment analysis result');
    } catch (err) {
      return error(res, 'AI error', 500, err);
    }
  },
  async chatAssistant(req, res) {
    try {
      const result = await chatAssistant({ message: req.body.message, user: req.user });
      return success(res, result, 'Chat assistant response');
    } catch (err) {
      return error(res, 'AI error', 500, err);
    }
  },
}; 