import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/db';
import { Admin } from '@/models/Admin';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_dev_key_safari_123';

// Simple in-memory rate limiting to prevent brute-force
const rateLimitMap = new Map<string, { count: number; lastAttempt: number }>();

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    
    // Rate Limiting Logic (Max 5 attempts per 15 minutes)
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; 
    const record = rateLimitMap.get(ip);
    
    if (record) {
      if (now - record.lastAttempt < windowMs) {
        if (record.count >= 5) {
          return NextResponse.json({ success: false, message: 'Too many login attempts. Please try again in 15 minutes.' }, { status: 429 });
        }
        record.count++;
      } else {
        record.count = 1; // Reset after window
      }
      record.lastAttempt = now;
    } else {
      rateLimitMap.set(ip, { count: 1, lastAttempt: now });
    }

    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ success: false, message: 'Username and password are required.' }, { status: 400 });
    }

    await dbConnect();

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return NextResponse.json({ success: false, message: 'Invalid credentials.' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ success: false, message: 'Invalid credentials.' }, { status: 401 });
    }

    // Reset rate limit on success
    rateLimitMap.delete(ip);

    // Create JWT
    const token = jwt.sign({ username: admin.username, role: 'admin' }, JWT_SECRET, {
      expiresIn: '8h',
    });

    const response = NextResponse.json({ success: true, message: 'Login successful' }, { status: 200 });
    
    // Set cookie
    response.cookies.set({
      name: 'admin_session',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 8 * 60 * 60, // 8 hours
    });

    return response;
  } catch (error) {
    console.error('Login Error:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
