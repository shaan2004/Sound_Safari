import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Enquiry } from '@/models/Enquiry';
import { enquirySchema } from '@/lib/validations';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // 1. Validate data using Zod
    const validationResult = enquirySchema.safeParse(data);
    if (!validationResult.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', details: validationResult.error.format() },
        { status: 400 }
      );
    }

    // 2. Connect to the database
    await dbConnect();

    // 3. Save to MongoDB
    const newEnquiry = await Enquiry.create(validationResult.data);

    return NextResponse.json(
      { success: true, message: 'Enquiry successfully logged!', id: newEnquiry._id },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Log Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error: Failed to save enquiry.' },
      { status: 500 }
    );
  }
}
