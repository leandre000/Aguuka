const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const threadController = require('../controllers/threadController');

/**
 * @swagger
 * tags:
 *   name: Threads
 *   description: Thread management for discussions
 */

/**
 * @swagger
 * /threads:
 *   get:
 *     summary: List all threads
 *     tags: [Threads]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of threads
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new thread
 *     tags: [Threads]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subject
 *             properties:
 *               subject:
 *                 type: string
 *               participants:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Thread created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /threads/{id}:
 *   get:
 *     summary: Get thread by ID
 *     tags: [Threads]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Thread ID
 *     responses:
 *       200:
 *         description: Thread found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update thread
 *     tags: [Threads]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Thread ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       200:
 *         description: Thread updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete thread
 *     tags: [Threads]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Thread ID
 *     responses:
 *       200:
 *         description: Thread deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/', auth, threadController.list);
router.get('/:id', auth, threadController.get);
router.post('/', auth, threadController.create);
router.put('/:id', auth, threadController.update);
router.delete('/:id', auth, threadController.delete);

module.exports = router; 