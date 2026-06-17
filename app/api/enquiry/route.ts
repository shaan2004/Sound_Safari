import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Attach administrative meta tags
    const record = {
      id: `ENQ_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      ...data,
    };

    // Save record to local enquiries.json backup file
    const filePath = path.join(process.cwd(), 'enquiries.json');
    
    let currentLogs = [];
    try {
      const rawContent = await fs.readFile(filePath, 'utf-8');
      currentLogs = JSON.parse(rawContent);
    } catch (err) {
      // File doesn't exist yet, initialize empty list
    }

    currentLogs.push(record);
    
    // Write back
    await fs.writeFile(filePath, JSON.stringify(currentLogs, null, 2), 'utf-8');

    return NextResponse.json(
      { success: true, message: 'Enquiry successfully logged!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Log Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error: Failed to write logs.' },
      { status: 500 }
    );
  }
}
