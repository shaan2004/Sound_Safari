import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_dev_key_safari_123';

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

export async function GET(request: Request, { params }: { params: { id: string } }) {
  if (!verifyAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const blog = await BlogPost.findById(params.id).lean();
    if (!blog) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, blog });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to fetch blog' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  if (!verifyAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const data = await request.json();
    
    // Check image size if base64 provided
    if (data.featuredImage && data.featuredImage.startsWith('data:image')) {
      const sizeInBytes = Buffer.byteLength(data.featuredImage, 'utf8');
      if (sizeInBytes > 1024 * 1024) { // 1MB limit
        return NextResponse.json({ success: false, error: 'Image exceeds 1MB limit' }, { status: 400 });
      }
    }

    await dbConnect();

    // Ensure slug uniqueness if changed
    if (data.slug) {
      const existing = await BlogPost.findOne({ slug: data.slug, _id: { $ne: params.id } });
      if (existing) {
        return NextResponse.json({ success: false, error: 'Slug already exists' }, { status: 400 });
      }
    }

    const updatedBlog = await BlogPost.findByIdAndUpdate(params.id, data, { new: true });

    if (!updatedBlog) {
      return NextResponse.json({ success: false, error: 'Blog not found' }, { status: 404 });
    }
    
    // Clear Next.js cache so updates appear instantly
    const { revalidatePath } = require('next/cache');
    revalidatePath('/blog');
    revalidatePath(`/blog/${updatedBlog.slug}`);
    revalidatePath('/', 'layout');

    return NextResponse.json({ success: true, blog: updatedBlog });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to update blog' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  if (!verifyAdmin()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    await BlogPost.findByIdAndDelete(params.id);
    
    // Clear Next.js cache
    const { revalidatePath } = require('next/cache');
    revalidatePath('/blog');
    revalidatePath('/', 'layout');

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to delete blog' }, { status: 500 });
  }
}
