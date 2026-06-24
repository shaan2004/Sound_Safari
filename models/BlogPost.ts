import '../lib/polyfill';
import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  courseCategory: 'phonics-reading' | 'spelling-rules' | 'public-speaking' | 'all-in-one-crash-course';
  searchIntent: 'informational' | 'transactional' | 'navigational';
  publishDate: Date;
  readTime: number;
  featuredImage?: string; // Base64 string (< 1MB)
  h1: string;
  intro: string;
  content: string; // Rich HTML content
  ctaText: string;
  ctaLink: string;
  status: 'Draft' | 'Published';
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema: Schema<IBlogPost> = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    courseCategory: {
      type: String,
      enum: ['phonics-reading', 'spelling-rules', 'public-speaking', 'all-in-one-crash-course'],
      required: true,
    },
    searchIntent: {
      type: String,
      enum: ['informational', 'transactional', 'navigational'],
      required: true,
    },
    publishDate: { type: Date, default: Date.now },
    readTime: { type: Number, required: true, default: 5 },
    featuredImage: { type: String },
    h1: { type: String, required: true },
    intro: { type: String, required: true },
    content: { type: String, required: true },
    ctaText: { type: String, required: true },
    ctaLink: { type: String, required: true },
    status: { type: String, enum: ['Draft', 'Published'], default: 'Draft' },
  },
  {
    timestamps: true,
  }
);

BlogPostSchema.index({ status: 1, publishDate: -1 });

export const BlogPost: Model<IBlogPost> = mongoose.models.BlogPost || mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);
