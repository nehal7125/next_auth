import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPost extends Document {
	title: string;
	slug: string;
	content: string;
	authorId: string;
	tags: string[];
	published: boolean;
	createdAt: Date;
	updatedAt: Date;
}

const PostSchema = new Schema<IPost>(
	{
		title: { type: String, required: true, trim: true },
		slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
		content: { type: String, required: true },
		authorId: { type: String, required: true },
		tags: { type: [String], default: [] },
		published: { type: Boolean, default: false },
	},
	{ timestamps: true }
);

export const Post: Model<IPost> = mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);
