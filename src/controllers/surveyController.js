const Survey = require('../models/Survey');
const { success, error } = require('../utils/response');
const Joi = require('joi');

const surveySchema = Joi.object({
  surveyData: Joi.object().required(),
});

module.exports = {
  async submit(req, res) {
    try {
      const { error: validationError } = surveySchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      const survey = new Survey({
        submittedBy: req.user._id,
        surveyData: req.body.surveyData,
      });
      await survey.save();
      return success(res, survey, 'Survey submitted', 201);
    } catch (err) {
      return error(res, 'Error submitting survey', 500, err);
    }
  },
  async list(req, res) {
    try {
      const surveys = await Survey.find().populate('submittedBy', 'Names Email');
      return success(res, surveys, 'List of surveys');
    } catch (err) {
      return error(res, 'Error fetching surveys', 500, err);
    }
  },
}; 