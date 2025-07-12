const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const faqController = require('../controllers/faqController');

/**
 * @swagger
 * tags:
 *   name: FAQs
 *   description: Frequently Asked Questions management
 */

/**
 * @swagger
 * /faq:
 *   get:
 *     summary: List all FAQs
 *     tags: [FAQs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: List of FAQs
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new FAQ (Admin only)
 *     tags: [FAQs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - answer
 *             properties:
 *               question:
 *                 type: string
 *               answer:
 *                 type: string
 *               category:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: FAQ created
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin access required
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /faq/{id}:
 *   get:
 *     summary: Get FAQ by ID
 *     tags: [FAQs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: FAQ ID
 *     responses:
 *       200:
 *         description: FAQ found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update FAQ (Admin only)
 *     tags: [FAQs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: FAQ ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               question:
 *                 type: string
 *               answer:
 *                 type: string
 *               category:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: FAQ updated
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete FAQ (Admin only)
 *     tags: [FAQs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: FAQ ID
 *     responses:
 *       200:
 *         description: FAQ deleted
 *       403:
 *         description: Forbidden - Admin access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/', auth, faqController.list);
router.get('/:id', auth, faqController.get);
router.post('/', auth, role(['admin']), faqController.create);
router.put('/:id', auth, role(['admin']), faqController.update);
router.delete('/:id', auth, role(['admin']), faqController.delete);

module.exports = router; 