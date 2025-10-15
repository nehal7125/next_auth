import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/db';
import { Post } from '@/app/models/Post';
import jwt from 'jsonwebtoken';

export async function GET(req: NextRequest) {
	await connectToDatabase();
	const token = req.cookies.get('token')?.value;
	let filter: any = { published: true };
	if (token) {
		try {
			const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string };
			filter = { authorId: decoded.sub };
		} catch {}
	}
	const posts = await Post.find(filter).sort({ createdAt: -1 }).lean();
	return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
	await connectToDatabase();

	const token = req.cookies.get('token')?.value;
	if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string };
		const body = await req.json();
		const { title, slug, content, tags, published } = body;
		if (!title || !slug || !content) {
			return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
		}
		const post = await Post.create({ title, slug, content, tags: Array.isArray(tags) ? tags : (typeof tags === 'string' ? tags.split(',').map((t: string) => t.trim()).filter(Boolean) : []), published: !!published, authorId: decoded.sub });
		return NextResponse.json({ post }, { status: 201 });
	} catch (e) {
		return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
	}
}
