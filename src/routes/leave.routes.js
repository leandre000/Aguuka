const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const leaveController = require('../controllers/leaveController');

/**
 * @swagger
 * tags:
 *   name: Leave
 *   description: Leave management
 */

/**
 * @swagger
 * /leave/request:
 *   post:
 *     summary: Employee submits leave
 *     tags: [Leave]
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
 *               - startDate
 *               - endDate
 *             properties:
 *               type:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *               reason:
 *                 type: string
 *     responses:
 *       201:
 *         description: Leave request submitted
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /leave:
 *   get:
 *     summary: List all leave requests
 *     tags: [Leave]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of leave requests
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /leave/my-requests:
 *   get:
 *     summary: Current user's leave history
 *     tags: [Leave]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's leave requests
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /leave/{id}/approve:
 *   put:
 *     summary: Manager approves leave
 *     tags: [Leave]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Leave ID
 *     responses:
 *       200:
 *         description: Leave approved
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /leave/{id}/reject:
 *   put:
 *     summary: Manager rejects leave
 *     tags: [Leave]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Leave ID
 *     responses:
 *       200:
 *         description: Leave rejected
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

// POST /request - Employee submits leave
router.post('/request', auth, role(['employee']), leaveController.request);

// GET / - Admin/Manager: all leave requests
router.get('/', auth, role(['admin', 'manager']), leaveController.list);

// GET /my-requests - Current user's leave history
router.get('/my-requests', auth, role(['employee']), leaveController.myRequests);

// PUT /:id/approve - Manager approves
router.put('/:id/approve', auth, role(['manager']), leaveController.approve);

// PUT /:id/reject - Manager rejects
router.put('/:id/reject', auth, role(['manager']), leaveController.reject);

module.exports = router;
