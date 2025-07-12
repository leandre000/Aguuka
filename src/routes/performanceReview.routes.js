const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const performanceReviewController = require('../controllers/performanceReviewController');

/**
 * @swagger
 * tags:
 *   name: Performance Reviews
 *   description: Employee performance review management
 */

/**
 * @swagger
 * /performance-review:
 *   get:
 *     summary: List all performance reviews
 *     tags: [Performance Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: employee
 *         schema:
 *           type: string
 *         description: Filter by employee ID
 *       - in: query
 *         name: reviewer
 *         schema:
 *           type: string
 *         description: Filter by reviewer ID
 *     responses:
 *       200:
 *         description: List of performance reviews
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new performance review (Admin/Manager only)
 *     tags: [Performance Reviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - employee
 *               - reviewer
 *               - period
 *             properties:
 *               employee:
 *                 type: string
 *               reviewer:
 *                 type: string
 *               period:
 *                 type: string
 *               objectives:
 *                 type: array
 *                 items:
 *                   type: string
 *               feedback:
 *                 type: string
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *     responses:
 *       201:
 *         description: Performance review created
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /performance-review/{id}:
 *   get:
 *     summary: Get performance review by ID
 *     tags: [Performance Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Performance review ID
 *     responses:
 *       200:
 *         description: Performance review found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update performance review (Admin/Manager only)
 *     tags: [Performance Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Performance review ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               employee:
 *                 type: string
 *               reviewer:
 *                 type: string
 *               period:
 *                 type: string
 *               objectives:
 *                 type: array
 *                 items:
 *                   type: string
 *               feedback:
 *                 type: string
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *     responses:
 *       200:
 *         description: Performance review updated
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete performance review (Admin/Manager only)
 *     tags: [Performance Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Performance review ID
 *     responses:
 *       200:
 *         description: Performance review deleted
 *       403:
 *         description: Forbidden - Admin/Manager access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/', auth, performanceReviewController.list);
router.get('/:id', auth, performanceReviewController.get);
router.post('/', auth, role(['admin', 'manager']), performanceReviewController.create);
router.put('/:id', auth, role(['admin', 'manager']), performanceReviewController.update);
router.delete('/:id', auth, role(['admin', 'manager']), performanceReviewController.delete);

module.exports = router; 