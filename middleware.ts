import { NextResponse, NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const token = req.cookies.get('token')?.value;

	const isAuthPage = pathname.startsWith('/auth');
	const isProtected = pathname === '/' || pathname.startsWith('/dashboard');

	let isLoggedIn = false;
	if (token) {
		try {
			jwt.verify(token, JWT_SECRET);
			isLoggedIn = true;
		} catch {}
	}

	if (isProtected && !isLoggedIn) {
		const url = req.nextUrl.clone();
		url.pathname = '/auth';
		return NextResponse.redirect(url);
	}

	if (isAuthPage && isLoggedIn) {
		const url = req.nextUrl.clone();
		url.pathname = '/dashboard';
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/', '/dashboard/:path*', '/auth'],
};
