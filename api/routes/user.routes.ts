import { Router } from 'express';
import { authenticate } from '../middlewares/auth';
import { updateProfile, updatePassword } from '../controllers/user.controller';

const router = Router();

// Protected routes
router.put('/profile', authenticate, updateProfile);
router.put('/password', authenticate, updatePassword);

export default router;
