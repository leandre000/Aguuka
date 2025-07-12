const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const ai = require('../middlewares/ai');
const aiController = require('../controllers/aiController');

/**
 * @swagger
 * tags:
 *   name: AI
 *   description: AI-powered endpoints
 */

/**
 * @swagger
 * /ai/resume-match:
 *   post:
 *     summary: Input job + resume → returns score
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - resumeText
 *               - jobDescription
 *             properties:
 *               resumeText:
 *                 type: string
 *               jobDescription:
 *                 type: string
 *     responses:
 *       200:
 *         description: Resume match result
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/resume-match', auth, ai, aiController.resumeMatch);

/**
 * @swagger
 * /ai/attrition-check:
 *   post:
 *     summary: Predict resignation risk
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - inputData
 *               - result
 *             properties:
 *               type:
 *                 type: string
 *               inputData:
 *                 type: object
 *               result:
 *                 type: object
 *     responses:
 *       200:
 *         description: AI interaction logged
 *       500:
 *         description: Server error
 */
router.post('/attrition-check', auth, ai, aiController.attritionCheck);

/**
 * @swagger
 * /ai/training-recommend:
 *   post:
 *     summary: Suggest training
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employeeData
 *             properties:
 *               employeeData:
 *                 type: object
 *     responses:
 *       200:
 *         description: Training recommendation
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/training-recommend', auth, ai, aiController.trainingRecommend);

/**
 * @swagger
 * /ai/sentiment-analysis:
 *   post:
 *     summary: Analyze well-being survey
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - text
 *             properties:
 *               text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Sentiment analysis result
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/sentiment-analysis', auth, ai, aiController.sentimentAnalysis);

/**
 * @swagger
 * /ai/chat-assistant:
 *   post:
 *     summary: Chat with the AI assistant
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: AI chat response
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/chat-assistant', auth, ai, aiController.chatAssistant);

module.exports = router;
