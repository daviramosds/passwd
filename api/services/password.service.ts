import { db } from '../db';
import { passwords } from '../db/schema';
import { encrypt, decrypt } from '../utils/crypto';
import { AppError } from '../middlewares/errorHandler';
import { eq, desc, ilike, and, or } from 'drizzle-orm';

export interface CreatePasswordData {
  title: string;
  username?: string;
  email?: string;
  password: string;
  website?: string;
  notes?: string;
  category?: string;
  totp?: string;
  favorite?: boolean;
}

export interface UpdatePasswordData extends Partial<CreatePasswordData> { }

/**
 * Create a new password entry
 */
export async function createPassword(userId: string, data: CreatePasswordData) {
  const encryptedPassword = encrypt(data.password);
  const encryptedTotp = data.totp ? encrypt(data.totp) : undefined;

  const [password] = await db.insert(passwords).values({
    userId,
    title: data.title,
    username: data.username,
    email: data.email,
    password: encryptedPassword,
    website: data.website,
    notes: data.notes,
    category: data.category,
    totp: encryptedTotp,
    favorite: data.favorite || false,
  }).returning();

  return {
    ...password,
    password: data.password, // Return decrypted password
    totp: data.totp, // Return original totp
  };
}

/**
 * Get all passwords for a user
 */
export async function getPasswords(userId: string) {
  const userPasswords = await db.query.passwords.findMany({
    where: eq(passwords.userId, userId),
    orderBy: [desc(passwords.favorite), desc(passwords.updatedAt)],
  });

  return userPasswords.map((pwd) => ({
    ...pwd,
    password: decrypt(pwd.password),
    totp: pwd.totp ? decrypt(pwd.totp) : null,
  }));
}

/**
 * Get a single password by ID
 */
export async function getPasswordById(userId: string, passwordId: string) {
  const password = await db.query.passwords.findFirst({
    where: and(
      eq(passwords.id, passwordId),
      eq(passwords.userId, userId)
    ),
  });

  if (!password) {
    throw new AppError('Password not found', 404);
  }

  return {
    ...password,
    password: decrypt(password.password),
    totp: password.totp ? decrypt(password.totp) : null,
  };
}

/**
 * Update a password entry
 */
export async function updatePassword(
  userId: string,
  passwordId: string,
  data: UpdatePasswordData
) {
  // Verify ownership
  const existingPassword = await db.query.passwords.findFirst({
    where: and(
      eq(passwords.id, passwordId),
      eq(passwords.userId, userId)
    ),
  });

  if (!existingPassword) {
    throw new AppError('Password not found', 404);
  }

  // Encrypt new password if provided
  let newPassword = undefined;
  if (data.password) {
    newPassword = encrypt(data.password);
  }

  // Encrypt new totp if provided
  let newTotp = undefined;
  if (data.totp) {
    newTotp = encrypt(data.totp);
  }

  // Merge updates
  const updateData: any = { ...data };
  if (newPassword) {
    updateData.password = newPassword;
  }
  if (newTotp) {
    updateData.totp = newTotp;
  }

  const [updatedPassword] = await db.update(passwords)
    .set(updateData)
    .where(eq(passwords.id, passwordId))
    .returning();

  return {
    ...updatedPassword,
    password: data.password ? data.password : decrypt(updatedPassword.password),
    totp: data.totp ? data.totp : (updatedPassword.totp ? decrypt(updatedPassword.totp) : null),
  };
}

/**
 * Delete a password entry
 */
export async function deletePassword(userId: string, passwordId: string) {
  // Verify ownership
  const existingPassword = await db.query.passwords.findFirst({
    where: and(
      eq(passwords.id, passwordId),
      eq(passwords.userId, userId)
    ),
  });

  if (!existingPassword) {
    throw new AppError('Password not found', 404);
  }

  await db.delete(passwords).where(eq(passwords.id, passwordId));

  return { message: 'Password deleted successfully' };
}

/**
 * Search passwords
 */
export async function searchPasswords(userId: string, query: string) {
  const searchPattern = `%${query}%`;

  const userPasswords = await db.query.passwords.findMany({
    where: and(
      eq(passwords.userId, userId),
      or(
        ilike(passwords.title, searchPattern),
        ilike(passwords.username, searchPattern),
        ilike(passwords.email, searchPattern),
        ilike(passwords.website, searchPattern),
        ilike(passwords.category, searchPattern)
      )
    ),
    orderBy: [desc(passwords.favorite), desc(passwords.updatedAt)],
  });

  return userPasswords.map((pwd) => ({
    ...pwd,
    password: decrypt(pwd.password),
    totp: pwd.totp ? decrypt(pwd.totp) : null,
  }));
}
