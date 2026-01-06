import { pgTable, text, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import crypto from "crypto";

export const users = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("createdAt", { precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updatedAt", { precision: 3, mode: 'string' }).notNull().$onUpdate(() => new Date().toISOString()),
});

export const usersRelations = relations(users, ({ many }) => ({
  passwords: many(passwords),
  sessions: many(sessions),
}));

// URI Match Types (like Bitwarden)
export type UriMatchType = 'default' | 'base-domain' | 'host' | 'starts-with' | 'regex' | 'exact' | 'never';

export interface UriEntry {
  uri: string;
  match: UriMatchType;
}

export const passwords = pgTable("passwords", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  username: text("username"),
  email: text("email"),
  password: text("password").notNull(),
  website: text("website"), // Deprecated: keeping for backward compatibility
  uris: jsonb("uris").$type<UriEntry[]>().default([]), // New: array of URIs with match types
  notes: text("notes"),
  category: text("category"),
  totp: text("totp"), // Encrypted TOTP secret
  favorite: boolean("favorite").default(false).notNull(),

  createdAt: timestamp("createdAt", { precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updatedAt", { precision: 3, mode: 'string' }).notNull().$onUpdate(() => new Date().toISOString()),
});

export const passwordsRelations = relations(passwords, ({ one }) => ({
  user: one(users, {
    fields: [passwords.userId],
    references: [users.id],
  }),
}));

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expiresAt", { precision: 3, mode: 'string' }).notNull(),
  createdAt: timestamp("createdAt", { precision: 3, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
  deviceName: text("deviceName"),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
});

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Password = typeof passwords.$inferSelect;
export type NewPassword = typeof passwords.$inferInsert;
export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
