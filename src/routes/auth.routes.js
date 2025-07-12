const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const Joi = require('joi');
const authController = require('../controllers/authController');
const mongoose = require('mongoose');

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication and user management
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Admin creates a new user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Names
 *               - Email
 *               - password
 *               - department
 *             properties:
 *               Names:
 *                 type: string
 *               Email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, manager, employee, recruiter, trainer, auditor]
 *               department:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
const registerSchema = Joi.object({
    Names: Joi.string().min(3).max(50).required(),
    Email: Joi.string().email().required(),
    password: Joi.string().min(6).max(1024).required(),
    role: Joi.string().valid('admin', 'manager', 'employee', 'hr', 'recruiter', 'trainer', 'auditor').default('employee'),
    department: Joi.string().required()
});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login and receive JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Email
 *               - password
 *             properties:
 *               Email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid credentials
 *       500:
 *         description: Server error
 */
const loginSchema = Joi.object({
    Email: Joi.string().email().required(),
    password: Joi.string().required()
});
const changePasswordSchema = Joi.object({
    oldPassword: Joi.string().required(),
    newPassword: Joi.string().min(6).max(1024).required()
});

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  next();
}

// POST /register - Admin only
router.post('/register', auth, role(['admin']), authController.register);

// POST /login - Public
router.post('/login', authController.login);

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
// GET /profile - Protected
router.get('/profile', auth, authController.profile);

/**
 * @swagger
 * /auth/change-password:
 *   put:
 *     summary: Update password
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
// PUT /change-password - Protected
router.put('/change-password', auth, authController.changePassword);

module.exports = router;
