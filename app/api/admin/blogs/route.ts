import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_dev_key_safari_123';

// Helper to verify admin
function verifyAdmin() {
  const token = cookies().get('admin_session')?.value;
  if (!token) return false;
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch (err) {
    return false;
  }
}

export async function GET() {
  if (!verifyAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const blogs = await BlogPost.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, blogs });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!verifyAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const data = await request.json();
    
    // Check image size if base64 provided
    if (data.featuredImage && data.featuredImage.startsWith('data:image')) {
      // Calculate approximate size of base64 string
      const sizeInBytes = Buffer.byteLength(data.featuredImage, 'utf8');
      if (sizeInBytes > 1024 * 1024) { // 1MB limit
        return NextResponse.json({ success: false, error: 'Image exceeds 1MB limit' }, { status: 400 });
      }
    }

    await dbConnect();
    
    // Ensure slug is unique
    const existing = await BlogPost.findOne({ slug: data.slug });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Slug already exists' }, { status: 400 });
    }

    const newBlog = await BlogPost.create(data);
    
    // Clear Next.js cache so new blogs appear instantly
    const { revalidatePath } = require('next/cache');
    revalidatePath('/blog');
    revalidatePath('/', 'layout');

    return NextResponse.json({ success: true, blog: newBlog });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to create blog' }, { status: 500 });
  }
}
