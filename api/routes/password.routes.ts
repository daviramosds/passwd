import { Router } from 'express';
import * as passwordController from '../controllers/password.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

// All password routes require authentication
router.use(authenticate);

/**
 * POST /api/passwords
 * Create a new password entry
 */
router.post(
  '/',
  passwordController.createPasswordValidation,
  passwordController.createPassword
);

/**
 * GET /api/passwords
 * Get all passwords for the authenticated user
 */
router.get('/', passwordController.getPasswords);

/**
 * GET /api/passwords/search?q=query
 * Search passwords
 */
router.get('/search', passwordController.searchPasswords);

/**
 * GET /api/passwords/:id
 * Get a single password by ID
 */
router.get('/:id', passwordController.getPasswordById);

/**
 * PUT /api/passwords/:id
 * Update a password entry
 */
router.put('/:id', passwordController.updatePassword);

/**
 * DELETE /api/passwords/:id
 * Delete a password entry
 */
router.delete('/:id', passwordController.deletePassword);

export default router;
