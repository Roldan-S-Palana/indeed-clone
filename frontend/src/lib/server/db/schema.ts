import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const user = sqliteTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	role: text('role').notNull().default('jobseeker'), // 'employer' or 'jobseeker'
	age: integer('age'),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull()
});

export const session = sqliteTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id').notNull().references(() => user.id),
	expiresAt: integer('expires_at', { mode: 'timestamp' }).notNull()
});

export const job = sqliteTable('job', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	title: text('title').notNull(),
	description: text('description').notNull(),
	company: text('company').notNull(),
	salary: text('salary'),
	location: text('location').notNull(),
	requirements: text('requirements'),
	employerId: text('employer_id').references(() => user.id),
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`)
});

export const application = sqliteTable('application', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: text('user_id').references(() => user.id),
	jobId: integer('job_id').references(() => job.id),
	resume: text('resume'), // store file path or content
	coverLetter: text('cover_letter'),
	status: text('status').notNull().default('pending'),
	appliedAt: integer('applied_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`)
});

export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
export type Job = typeof job.$inferSelect;
export type Application = typeof application.$inferSelect;
