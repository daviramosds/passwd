import { Router } from 'express';
import * as passwordController from '../controllers/password.controller';
import { authenticate } from '../middlewares/auth';

const router: Router = Router();

// All password routes require authentication
router.use(authenticate);

/**
 * @swagger
 * /api/passwords:
 *   post:
 *     summary: Create a new password entry
 *     tags: [Passwords]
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
 *               - password
 *             properties:
 *               title:
 *                 type: string
 *                 example: Gmail Account
 *               username:
 *                 type: string
 *                 example: john.doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: MySecurePassword123
 *               website:
 *                 type: string
 *                 format: uri
 *                 example: https://gmail.com
 *               notes:
 *                 type: string
 *                 example: Personal email account
 *               category:
 *                 type: string
 *                 example: Email
 *               favorite:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Password entry created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Password'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
  '/',
  passwordController.createPasswordValidation,
  passwordController.createPassword
);

/**
 * @swagger
 * /api/passwords:
 *   get:
 *     summary: Get all passwords for the authenticated user
 *     tags: [Passwords]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of passwords retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Password'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', passwordController.getPasswords);

/**
 * @swagger
 * /api/passwords/search:
 *   get:
 *     summary: Search passwords
 *     tags: [Passwords]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query
 *         example: gmail
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Password'
 *       400:
 *         description: Missing search query
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/search', passwordController.searchPasswords);

/**
 * @swagger
 * /api/passwords/{id}:
 *   get:
 *     summary: Get a single password by ID
 *     tags: [Passwords]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Password entry ID
 *     responses:
 *       200:
 *         description: Password entry retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Password'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Password not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', passwordController.getPasswordById);

/**
 * @swagger
 * /api/passwords/{id}:
 *   put:
 *     summary: Update a password entry
 *     tags: [Passwords]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Password entry ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *               website:
 *                 type: string
 *                 format: uri
 *               notes:
 *                 type: string
 *               category:
 *                 type: string
 *               favorite:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Password entry updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Password'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Password not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', passwordController.updatePassword);

/**
 * @swagger
 * /api/passwords/{id}:
 *   delete:
 *     summary: Delete a password entry
 *     tags: [Passwords]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Password entry ID
 *     responses:
 *       200:
 *         description: Password entry deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Password deleted successfully
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Password not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', passwordController.deletePassword);

export default router;
