import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { BlogPost } from '@/models/BlogPost';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await dbConnect();
    
    // Extract slug and clean trailing image extensions if present
    const slugClean = params.slug.replace(/\.(png|jpg|jpeg|webp)$/i, '');
    
    const blog = await BlogPost.findOne({ slug: slugClean }, 'featuredImage').lean();
    
    if (!blog || !blog.featuredImage) {
      // Fallback: 1x1 transparent GIF
      const transparentGif = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
      return new Response(transparentGif, {
        headers: {
          'Content-Type': 'image/gif',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // Match data URL pattern: data:image/png;base64,...
    const match = blog.featuredImage.match(/^data:(image\/[a-z-+.]+);base64,(.+)$/i);
    if (!match) {
      // If it's already a URL (e.g. external link or path), redirect to it
      try {
        const url = new URL(blog.featuredImage);
        return NextResponse.redirect(url);
      } catch {
        return NextResponse.redirect(new URL(blog.featuredImage, request.url));
      }
    }

    const contentType = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');

    return new Response(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err: any) {
    console.error('Error serving blog image:', err);
    return new Response('Error loading image', { status: 500 });
  }
}
export const dynamic = 'force-dynamic';
