import prisma from '../config/database';
import { encrypt, decrypt } from '../utils/crypto';
import { AppError } from '../middlewares/errorHandler';

export interface CreatePasswordData {
  title: string;
  username?: string;
  email?: string;
  password: string;
  website?: string;
  notes?: string;
  category?: string;
  favorite?: boolean;
}

export interface UpdatePasswordData extends Partial<CreatePasswordData> { }

/**
 * Create a new password entry
 */
export async function createPassword(userId: string, data: CreatePasswordData) {
  const encryptedPassword = encrypt(data.password);

  const password = await prisma.password.create({
    data: {
      userId,
      title: data.title,
      username: data.username,
      email: data.email,
      password: encryptedPassword,
      website: data.website,
      notes: data.notes,
      category: data.category,
      favorite: data.favorite || false,
    },
  });

  return {
    ...password,
    password: data.password, // Return decrypted password
  };
}

/**
 * Get all passwords for a user
 */
export async function getPasswords(userId: string) {
  const passwords = await prisma.password.findMany({
    where: { userId },
    orderBy: [
      { favorite: 'desc' },
      { updatedAt: 'desc' },
    ],
  });

  return passwords.map((pwd: any) => ({
    ...pwd,
    password: decrypt(pwd.password),
  }));
}

/**
 * Get a single password by ID
 */
export async function getPasswordById(userId: string, passwordId: string) {
  const password = await prisma.password.findFirst({
    where: {
      id: passwordId,
      userId,
    },
  });

  if (!password) {
    throw new AppError('Password not found', 404);
  }

  return {
    ...password,
    password: decrypt(password.password),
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
  const existingPassword = await prisma.password.findFirst({
    where: {
      id: passwordId,
      userId,
    },
  });

  if (!existingPassword) {
    throw new AppError('Password not found', 404);
  }

  const updateData: any = { ...data };

  // Encrypt new password if provided
  if (data.password) {
    updateData.password = encrypt(data.password);
  }

  const updated = await prisma.password.update({
    where: { id: passwordId },
    data: updateData,
  });

  return {
    ...updated,
    password: data.password || decrypt(updated.password),
  };
}

/**
 * Delete a password entry
 */
export async function deletePassword(userId: string, passwordId: string) {
  // Verify ownership
  const password = await prisma.password.findFirst({
    where: {
      id: passwordId,
      userId,
    },
  });

  if (!password) {
    throw new AppError('Password not found', 404);
  }

  await prisma.password.delete({
    where: { id: passwordId },
  });

  return { message: 'Password deleted successfully' };
}

/**
 * Search passwords
 */
export async function searchPasswords(userId: string, query: string) {
  const passwords = await prisma.password.findMany({
    where: {
      userId,
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { username: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
        { website: { contains: query, mode: 'insensitive' } },
        { category: { contains: query, mode: 'insensitive' } },
      ],
    },
    orderBy: [
      { favorite: 'desc' },
      { updatedAt: 'desc' },
    ],
  });

  return passwords.map((pwd: any) => ({
    ...pwd,
    password: decrypt(pwd.password),
  }));
}
