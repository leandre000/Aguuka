const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const messageController = require('../controllers/messageController');

/**
 * @swagger
 * tags:
 *   name: Messages
 *   description: Message management for thread discussions
 */

/**
 * @swagger
 * /messages:
 *   get:
 *     summary: List all messages
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: thread
 *         schema:
 *           type: string
 *         description: Filter by thread ID
 *     responses:
 *       200:
 *         description: List of messages
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new message
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - recipients
 *               - content
 *             properties:
 *               recipients:
 *                 type: array
 *                 items:
 *                   type: string
 *               content:
 *                 type: string
 *               thread:
 *                 type: string
 *     responses:
 *       201:
 *         description: Message created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /messages/{id}:
 *   get:
 *     summary: Get message by ID
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Message ID
 *     responses:
 *       200:
 *         description: Message found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete message
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Message ID
 *     responses:
 *       200:
 *         description: Message deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/', auth, messageController.list);
router.get('/:id', auth, messageController.get);
router.post('/', auth, messageController.create);
router.delete('/:id', auth, messageController.delete);

module.exports = router; 