const express = require('express');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const surveyController = require('../controllers/surveyController');
const router = express.Router();
const Joi = require('joi');

/**
 * @swagger
 * tags:
 *   name: Survey
 *   description: Employee survey management
 */

/**
 * @swagger
 * /survey:
 *   post:
 *     summary: Submit a survey
 *     tags: [Survey]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - surveyData
 *             properties:
 *               surveyData:
 *                 type: object
 *     responses:
 *       201:
 *         description: Survey submitted
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /surveys:
 *   get:
 *     summary: HR view survey results
 *     tags: [Surveys]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of surveys
 *       500:
 *         description: Server error
 */
const surveySchema = Joi.object({
    surveyData: Joi.object().required()
});

// POST /submit - Employee submits survey
router.post('/submit', auth, role(['employee']), surveyController.submit);

// GET / - HR: view results
router.get('/', auth, role(['hr']), surveyController.list);

module.exports = router;