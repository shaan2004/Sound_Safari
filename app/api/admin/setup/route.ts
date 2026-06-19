import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import { Admin } from '@/models/Admin';

export async function GET() {
  try {
    await dbConnect();
    
    // Check if an admin already exists to prevent overriding
    const existingAdmin = await Admin.findOne();
    if (existingAdmin) {
      return NextResponse.json({ success: false, message: 'Admin already configured.' }, { status: 400 });
    }

    // Hash the password securely (Cost factor: 12)
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash('SoundSafariAdmin2026!', saltRounds);

    const admin = await Admin.create({
      username: 'admin',
      passwordHash,
    });

    return NextResponse.json({ success: true, message: 'Admin created successfully.', username: admin.username });
  } catch (error: any) {
    console.error('Setup Error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
