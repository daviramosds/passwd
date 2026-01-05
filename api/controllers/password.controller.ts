import { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import * as passwordService from '../services/password.service';
import { AuthRequest } from '../middlewares/auth';

/**
 * Validation rules for creating a password
 */
export const createPasswordValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Must be a valid email'),
];

/**
 * Create a new password entry
 */
export async function createPassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const password = await passwordService.createPassword(req.userId, req.body);
    res.status(201).json(password);
  } catch (error) {
    next(error);
  }
}

/**
 * Get all passwords for the authenticated user
 */
export async function getPasswords(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const passwords = await passwordService.getPasswords(req.userId);
    res.status(200).json(passwords);
  } catch (error) {
    next(error);
  }
}

/**
 * Get a single password by ID
 */
export async function getPasswordById(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const password = await passwordService.getPasswordById(
      req.userId,
      req.params.id
    );
    res.status(200).json(password);
  } catch (error) {
    next(error);
  }
}

/**
 * Update a password entry
 */
export async function updatePassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const password = await passwordService.updatePassword(
      req.userId,
      req.params.id,
      req.body
    );
    res.status(200).json(password);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete a password entry
 */
export async function deletePassword(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const result = await passwordService.deletePassword(
      req.userId,
      req.params.id
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

/**
 * Search passwords
 */
export async function searchPasswords(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const query = req.query.q as string;

    if (!query) {
      res.status(400).json({ error: 'Search query is required' });
      return;
    }

    const passwords = await passwordService.searchPasswords(req.userId, query);
    res.status(200).json(passwords);
  } catch (error) {
    next(error);
  }
}
