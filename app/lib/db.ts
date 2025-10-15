import mongoose from 'mongoose';

const MONGODB_URI = (process.env.MONGODB_URI as string) || 'mongodb+srv://nehal_db_user:Z3VyNy6BBZlvsOgC@cluster0.p0grogd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

if (!MONGODB_URI) {
	throw new Error('Missing MONGODB_URI env var');
}

let cached = (global as any).mongoose as { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

if (!cached) {
	cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectToDatabase(): Promise<typeof mongoose> {
	if (cached.conn) return cached.conn;

	if (!cached.promise) {
		cached.promise = mongoose
			.connect(MONGODB_URI, {
				dbName: 'blog_app',
			})
			.then((mongooseInstance) => mongooseInstance);
	}

	cached.conn = await cached.promise;
	return cached.conn;
}
