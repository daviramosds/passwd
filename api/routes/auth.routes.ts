import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();

/**
 * POST /api/auth/signup
 * Register a new user
 */
router.post(
  '/signup',
  authController.signUpValidation,
  authController.signUp
);

/**
 * POST /api/auth/signin
 * Sign in a user
 */
router.post(
  '/signin',
  authController.signInValidation,
  authController.signIn
);

/**
 * GET /api/auth/profile
 * Get current user profile (protected)
 */
router.get(
  '/profile',
  authenticate,
  authController.getProfile
);

export default router;
