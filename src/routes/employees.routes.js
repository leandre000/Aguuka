const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const multer = require('multer');
const employeeController = require('../controllers/employeeController');

/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management
 */

/**
 * @swagger
 * /employees:
 *   get:
 *     summary: List all employees
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of employees
 *       500:
 *         description: Server error
 *   post:
 *     summary: Create new employee profile
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user
 *               - gender
 *               - address
 *               - position
 *               - emergencyContact
 *             properties:
 *               user:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *               address:
 *                 type: string
 *               position:
 *                 type: string
 *               emergencyContact:
 *                 type: object
 *                 required:
 *                   - name
 *                   - relation
 *                   - phone
 *                 properties:
 *                   name:
 *                     type: string
 *                   relation:
 *                     type: string
 *                   phone:
 *                     type: string
 *               documents:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     type:
 *                       type: string
 *                     fileUrl:
 *                       type: string
 *                     expiryDate:
 *                       type: string
 *                       format: date
 *     responses:
 *       201:
 *         description: Employee created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /employees/{id}:
 *   get:
 *     summary: Get employee profile
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Employee ID
 *     responses:
 *       200:
 *         description: Employee found
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   put:
 *     summary: Update employee info
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Employee ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *               address:
 *                 type: string
 *               position:
 *                 type: string
 *               emergencyContact:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   relation:
 *                     type: string
 *                   phone:
 *                     type: string
 *               documents:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     type:
 *                       type: string
 *                     fileUrl:
 *                       type: string
 *                     expiryDate:
 *                       type: string
 *                       format: date
 *     responses:
 *       200:
 *         description: Employee updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *   delete:
 *     summary: Remove employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Employee ID
 *     responses:
 *       200:
 *         description: Employee deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /employees/{id}/documents:
 *   post:
 *     summary: Upload employee document(s)
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Employee ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               documents:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Documents uploaded
 *       400:
 *         description: No documents uploaded
 *       404:
 *         description: Employee not found
 *       500:
 *         description: Server error
 *   get:
 *     summary: List/download employee documents
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Employee ID
 *     responses:
 *       200:
 *         description: List of documents
 *       404:
 *         description: Employee not found
 *       500:
 *         description: Server error
 */

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// GET / - HR, manager
router.get('/', auth, role(['hr', 'manager']), employeeController.list);

// GET /:id - HR
router.get('/:id', auth, role(['hr']), employeeController.get);

// POST / - HR, manager
router.post('/', auth, role(['hr', 'manager']), employeeController.create);

// PUT /:id - HR, manager
router.put('/:id', auth, role(['hr', 'manager']), employeeController.update);

// DELETE /:id - HR
router.delete('/:id', auth, role(['hr']), employeeController.delete);

// POST /:id/documents - HR, manager
router.post('/:id/documents', auth, role(['hr', 'manager']), upload.array('documents'), employeeController.uploadDocuments);

// GET /:id/documents - HR, manager
router.get('/:id/documents', auth, role(['hr', 'manager']), employeeController.listDocuments);

module.exports = router; 