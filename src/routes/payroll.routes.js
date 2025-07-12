const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const Joi = require('joi');
const payrollController = require('../controllers/payrollController');

/**
 * @swagger
 * tags:
 *   name: Payroll
 *   description: Payroll management
 */

/**
 * @swagger
 * /payroll:
 *   get:
 *     summary: List all payroll records
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of payroll records
 *       500:
 *         description: Server error
 *   post:
 *     summary: Generate payroll record
 *     tags: [Payroll]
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
 *               - baseSalary
 *               - netPay
 *             properties:
 *               employee:
 *                 type: string
 *               baseSalary:
 *                 type: number
 *               bonus:
 *                 type: number
 *               overtime:
 *                 type: number
 *               deductions:
 *                 type: number
 *               tax:
 *                 type: number
 *               netPay:
 *                 type: number
 *               period:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Pending, Processed, Paid, Cancelled]
 *     responses:
 *       201:
 *         description: Payroll created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /payroll/{id}:
 *   get:
 *     summary: Get single payroll record
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Payroll ID
 *     responses:
 *       200:
 *         description: Payroll found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update payroll record
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Payroll ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               employee:
 *                 type: string
 *               baseSalary:
 *                 type: number
 *               bonus:
 *                 type: number
 *               overtime:
 *                 type: number
 *               deductions:
 *                 type: number
 *               tax:
 *                 type: number
 *               netPay:
 *                 type: number
 *               period:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Pending, Processed, Paid, Cancelled]
 *     responses:
 *       200:
 *         description: Payroll updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete payroll record
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Payroll ID
 *     responses:
 *       200:
 *         description: Payroll deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /payroll/employee/{userId}:
 *   get:
 *     summary: Payslip for an employee
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: Payslip(s) found
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Employee not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /payroll/simulate:
 *   get:
 *     summary: Simulate future pay
 *     tags: [Payroll]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: baseSalary
 *         schema:
 *           type: number
 *         required: false
 *         description: Base salary
 *       - in: query
 *         name: bonus
 *         schema:
 *           type: number
 *         required: false
 *         description: Bonus
 *       - in: query
 *         name: overtime
 *         schema:
 *           type: number
 *         required: false
 *         description: Overtime
 *       - in: query
 *         name: deductions
 *         schema:
 *           type: number
 *         required: false
 *         description: Deductions
 *       - in: query
 *         name: tax
 *         schema:
 *           type: number
 *         required: false
 *         description: Tax
 *     responses:
 *       200:
 *         description: Simulated net pay
 *       500:
 *         description: Server error
 */

// Validation schema
const payrollSchema = Joi.object({
    employee: Joi.string().required(),
    baseSalary: Joi.number().required(),
    bonus: Joi.number().optional(),
    overtime: Joi.number().optional(),
    deductions: Joi.number().optional(),
    tax: Joi.number().optional(),
    netPay: Joi.number().required(),
    period: Joi.string().optional(),
    status: Joi.string().valid('Pending', 'Processed', 'Paid', 'Cancelled').optional()
});

// GET / - List all payroll records (admin, manager)
router.get('/', auth, role(['admin', 'manager']), payrollController.list);

// GET /:id - Get single payroll (admin, manager)
router.get('/:id', auth, role(['admin', 'manager']), payrollController.get);

// POST / - Generate payroll record (admin, manager)
router.post('/', auth, role(['admin', 'manager']), payrollController.create);

// PUT /:id - Update payroll (admin, manager)
router.put('/:id', auth, role(['admin', 'manager']), payrollController.update);

// DELETE /:id - Delete payroll (admin, manager)
router.delete('/:id', auth, role(['admin', 'manager']), payrollController.delete);

// POST /:id/disburse - Trigger payroll disbursement via IremboPay
router.post('/:id/disburse', auth, role(['admin', 'manager']), payrollController.disburse);

// GET /employee/:userId - Payslip for an employee (employee can view own, admin/manager can view any)
router.get('/employee/:userId', auth, payrollController.payslip);

// GET /simulate - Simulate future pay (admin, manager)
router.get('/simulate', auth, role(['admin', 'manager']), payrollController.simulate);

// Webhook endpoint for IremboPay payment status updates
router.post('/irembo-webhook', payrollController.webhook);

module.exports = router;
