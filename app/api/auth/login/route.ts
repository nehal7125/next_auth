import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/db';
import { User } from '@/app/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export async function POST(req: NextRequest) {
	try {
		const { email, password } = await req.json();

		if (!email || !password) {
			return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
		}

		await connectToDatabase();

		const user = await User.findOne({ email });
		if (!user) {
			return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
		}

		const valid = await bcrypt.compare(password, user.passwordHash);
		if (!valid) {
			return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
		}

		const token = jwt.sign(
			{ sub: user._id.toString(), email: user.email },
			JWT_SECRET,
			{ expiresIn: `${process.env.JWT_EXPIRES_IN_DAYS || 7}d` }
		);

		const res = NextResponse.json({ message: 'Logged in', token, user: { id: user._id, name: user.name, email: user.email } });
		res.cookies.set('token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * Number(process.env.JWT_EXPIRES_IN_DAYS || 7) });
		return res;
	} catch (err) {
		console.error(err);
		return NextResponse.json({ message: 'Server error' }, { status: 500 });
	}
}
