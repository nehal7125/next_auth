import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/db';
import { Post } from '@/app/models/Post';

export async function GET(_: NextRequest, { params }: { params: { slug: string } }) {
	await connectToDatabase();
	const post = await Post.findOne({ slug: params.slug, published: true }).lean();
	if (!post) return NextResponse.json({ message: 'Not found' }, { status: 404 });
	return NextResponse.json({ post });
}
