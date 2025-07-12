const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const successionPlanController = require('../controllers/successionPlanController');

/**
 * @swagger
 * tags:
 *   name: Succession Plans
 *   description: Succession planning and talent management
 */

/**
 * @swagger
 * /succession:
 *   get:
 *     summary: List all succession plans
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of succession plans
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new succession plan (Admin/Manager only)
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - keyRole
 *             properties:
 *               keyRole:
 *                 type: string
 *               candidates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: Employee ObjectId
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Succession plan created
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /succession/{id}:
 *   get:
 *     summary: Get succession plan by ID
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Succession plan ID
 *     responses:
 *       200:
 *         description: Succession plan found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update succession plan (Admin/Manager only)
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Succession plan ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyRole:
 *                 type: string
 *               candidates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: Employee ObjectId
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Succession plan updated
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete succession plan (Admin/Manager only)
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Succession plan ID
 *     responses:
 *       200:
 *         description: Succession plan deleted
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /succession/{id}/add-candidate:
 *   post:
 *     summary: Add candidate to succession plan (Admin/Manager only)
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Succession plan ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employee
 *             properties:
 *               employee:
 *                 type: string
 *               readiness:
 *                 type: string
 *                 enum: [ready, developing, not-ready]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Candidate added
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /succession/{id}/remove-candidate:
 *   post:
 *     summary: Remove candidate from succession plan (Admin/Manager only)
 *     tags: [Succession Plans]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Succession plan ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employee
 *             properties:
 *               employee:
 *                 type: string
 *     responses:
 *       200:
 *         description: Candidate removed
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/', auth, successionPlanController.list);
router.get('/:id', auth, successionPlanController.get);
router.post('/', auth, role(['admin', 'manager']), successionPlanController.create);
router.put('/:id', auth, role(['admin', 'manager']), successionPlanController.update);
router.delete('/:id', auth, role(['admin', 'manager']), successionPlanController.delete);
router.post('/:id/add-candidate', auth, role(['admin', 'manager']), successionPlanController.addCandidate);
router.post('/:id/remove-candidate', auth, role(['admin', 'manager']), successionPlanController.removeCandidate);

module.exports = router; 