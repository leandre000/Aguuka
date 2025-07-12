const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const trainingController = require('../controllers/trainingController');

/**
 * @swagger
 * tags:
 *   name: Training
 *   description: Training course management
 */

/**
 * @swagger
 * /training:
 *   get:
 *     summary: List all training courses
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of training courses
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new training course
 *     tags: [Training]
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
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               duration:
 *                 type: string
 *               category:
 *                 type: string
 *               trainer:
 *                 type: string
 *     responses:
 *       201:
 *         description: Training course created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/courses/{id}:
 *   get:
 *     summary: Get training course by ID
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     responses:
 *       200:
 *         description: Course found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update training course (Admin/Trainer only)
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               duration:
 *                 type: number
 *               category:
 *                 type: string
 *               prerequisites:
 *                 type: array
 *                 items:
 *                   type: string
 *               materials:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Course updated
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Trainer access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete training course (Admin/Trainer only)
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     responses:
 *       200:
 *         description: Course deleted
 *       403:
 *         description: Forbidden - Admin/Trainer access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/enroll:
 *   post:
 *     summary: Enroll in a training course
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course
 *             properties:
 *               course:
 *                 type: string
 *     responses:
 *       201:
 *         description: Enrollment successful
 *       400:
 *         description: Validation error
 *       409:
 *         description: Already enrolled
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/enrollments:
 *   get:
 *     summary: List training enrollments
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: course
 *         schema:
 *           type: string
 *         description: Filter by course ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [enrolled, in-progress, completed, dropped]
 *         description: Filter by enrollment status
 *     responses:
 *       200:
 *         description: List of enrollments
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/progress/{id}:
 *   put:
 *     summary: Update training progress
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Enrollment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - progress
 *             properties:
 *               progress:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 100
 *               status:
 *                 type: string
 *                 enum: [enrolled, in-progress, completed, dropped]
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Progress updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/courses:
 *   get:
 *     summary: List all training courses
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by course category
 *       - in: query
 *         name: duration
 *         schema:
 *           type: number
 *         description: Filter by minimum duration
 *     responses:
 *       200:
 *         description: List of training courses
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new training course (Admin/Trainer only)
 *     tags: [Training]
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
 *               - description
 *               - duration
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               duration:
 *                 type: number
 *               category:
 *                 type: string
 *               prerequisites:
 *                 type: array
 *                 items:
 *                   type: string
 *               materials:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Course created successfully
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Trainer access required
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /training/courses/{id}:
 *   get:
 *     summary: Get training course by ID
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     responses:
 *       200:
 *         description: Course found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update training course (Admin/Trainer only)
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               duration:
 *                 type: number
 *               category:
 *                 type: string
 *               prerequisites:
 *                 type: array
 *                 items:
 *                   type: string
 *               materials:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Course updated
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden - Admin/Trainer access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Delete training course (Admin/Trainer only)
 *     tags: [Training]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Course ID
 *     responses:
 *       200:
 *         description: Course deleted
 *       403:
 *         description: Forbidden - Admin/Trainer access required
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

router.get('/courses', auth, trainingController.listCourses);
router.get('/courses/:id', auth, trainingController.getCourse);
router.post('/courses', auth, role(['admin', 'trainer']), trainingController.createCourse);
router.put('/courses/:id', auth, role(['admin', 'trainer']), trainingController.updateCourse);
router.delete('/courses/:id', auth, role(['admin', 'trainer']), trainingController.deleteCourse);

router.post('/enroll', auth, trainingController.enroll);
router.get('/enrollments', auth, trainingController.listEnrollments);
router.put('/progress/:id', auth, trainingController.updateProgress);

module.exports = router; 