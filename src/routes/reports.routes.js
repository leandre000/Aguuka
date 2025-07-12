const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const reportController = require('../controllers/reportController');

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: HRMS reporting endpoints
 */

/**
 * @swagger
 * /reports:
 *   get:
 *     summary: List all reports
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of reports
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create a report
 *     tags: [Reports]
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
 *               - type
 *             properties:
 *               title:
 *                 type: string
 *               type:
 *                 type: string
 *               filters:
 *                 type: object
 *     responses:
 *       201:
 *         description: Report created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/hiring:
 *   get:
 *     summary: Hiring metrics
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Hiring report generated successfully
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/turnover:
 *   get:
 *     summary: Turnover rate
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Turnover report generated successfully
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/payroll-summary:
 *   get:
 *     summary: Compensation stats
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payroll summary generated successfully
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/diversity:
 *   get:
 *     summary: D&I metrics
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Diversity report generated successfully
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/custom:
 *   get:
 *     summary: Custom report (query params)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: [various]
 *         schema:
 *           type: string
 *         required: false
 *         description: Custom query parameters
 *     responses:
 *       200:
 *         description: Custom report generated successfully
 *       500:
 *         description: Server error
 */

// GET /hiring
router.get('/hiring', auth, reportController.hiring);

// GET /turnover
router.get('/turnover', auth, reportController.turnover);

// GET /payroll-summary
router.get('/payroll-summary', auth, reportController.payrollSummary);

// GET /diversity
router.get('/diversity', auth, reportController.diversity);

// GET /custom
router.get('/custom', auth, reportController.custom);

/**
 * @swagger
 * /reports/export/pdf:
 *   post:
 *     summary: Export report as PDF
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reportType
 *             properties:
 *               reportType:
 *                 type: string
 *                 enum: [hiring, turnover, payroll-summary, diversity, custom]
 *               filters:
 *                 type: object
 *     responses:
 *       200:
 *         description: PDF report generated successfully
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid report type
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /reports/export/excel:
 *   post:
 *     summary: Export report as Excel
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reportType
 *             properties:
 *               reportType:
 *                 type: string
 *                 enum: [hiring, turnover, payroll-summary, diversity, custom]
 *               filters:
 *                 type: object
 *     responses:
 *       200:
 *         description: Excel report generated successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid report type
 *       500:
 *         description: Server error
 */

// POST /export/pdf
router.post('/export/pdf', auth, reportController.exportPDF);
// POST /export/excel
router.post('/export/excel', auth, reportController.exportExcel);

module.exports = router;

