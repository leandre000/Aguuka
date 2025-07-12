const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const announcementController = require('../controllers/announcementController');

/**
 * @swagger
 * tags:
 *   name: Announcements
 *   description: Company announcements management
 */

/**
 * @swagger
 * /announcements:
 *   get:
 *     summary: List all announcements
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of announcements
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Announcement created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /announcements/{id}:
 *   get:
 *     summary: Get one announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Announcement ID
 *     responses:
 *       200:
 *         description: Announcement found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete announcement
 *     tags: [Announcements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Announcement ID
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
// POST / - Create announcement (admin, manager)
router.post('/', auth, role(['admin', 'manager']), announcementController.create);

// GET / - List announcements (all authenticated)
router.get('/', auth, announcementController.list);

// GET /:id - Get one announcement (all authenticated)
router.get('/:id', auth, announcementController.get);

// DELETE /:id - Remove announcement (admin, manager)
router.delete('/:id', auth, role(['admin', 'manager']), announcementController.delete);

module.exports = router;
