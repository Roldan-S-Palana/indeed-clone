import type { RequestEvent } from '@sveltejs/kit';

export const sessionCookieName = 'auth-session';

export function generateSessionToken() {
	// Disabled for client-side auth
	throw new Error('Server-side auth disabled');
}

export async function createSession(token: string, userId: string) {
	// Disabled for client-side auth
	throw new Error('Server-side auth disabled');
}

export async function validateSessionToken(token: string) {
	// Disabled for client-side auth
	return { session: null, user: null };
}

export type SessionValidationResult = Awaited<ReturnType<typeof validateSessionToken>>;

export async function invalidateSession(sessionId: string) {
	// Disabled for client-side auth
	throw new Error('Server-side auth disabled');
}

export function setSessionTokenCookie(event: RequestEvent, token: string, expiresAt: Date) {
	// Disabled for client-side auth
	throw new Error('Server-side auth disabled');
}

export function deleteSessionTokenCookie(event: RequestEvent) {
	// Disabled for client-side auth
	throw new Error('Server-side auth disabled');
}
