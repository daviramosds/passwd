import jwt from 'jsonwebtoken';

export interface JwtPayload {
  userId: string;
  email: string;
}

/**
 * Generates a JWT token for a user
 */
export function generateToken(payload: JwtPayload): string {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  if (!secret) {
    throw new Error('JWT_SECRET is not set in environment variables');
  }

  // Using type assertion to work around @types/jsonwebtoken version issues
  return jwt.sign(payload, secret, { expiresIn } as any);
}

/**
 * Verifies and decodes a JWT token
 */
export function verifyToken(token: string): JwtPayload {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not set in environment variables');
  }

  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

/**
 * Extracts token from Authorization header
 */
export function extractToken(authHeader?: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  return authHeader.substring(7);
}
