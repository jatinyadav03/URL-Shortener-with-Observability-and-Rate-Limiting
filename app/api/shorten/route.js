import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Url from '@/models/Url';
import { checkRateLimit } from '@/lib/rate-limit';
import { generateShortCode, isValidUrl } from '@/lib/utils';

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.ip || '127.0.0.1';
    
    // Rate limit: 10 requests per minute
    const rateLimit = checkRateLimit(ip, 10, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    const body = await req.json();
    const { originalUrl, customCode } = body;

    if (!originalUrl || !isValidUrl(originalUrl)) {
      return NextResponse.json({ error: 'Please provide a valid URL' }, { status: 400 });
    }

    await dbConnect();

    let shortCode = customCode;

    if (shortCode) {
      if (shortCode.length < 3 || shortCode.length > 30 || !/^[a-zA-Z0-9_-]+$/.test(shortCode)) {
        return NextResponse.json({ error: 'Custom code must be 3-30 characters long and contain only letters, numbers, dashes, and underscores.' }, { status: 400 });
      }

      const existing = await Url.findOne({ shortCode });
      if (existing) {
        return NextResponse.json({ error: 'Custom code is already in use.' }, { status: 409 });
      }
    } else {
      const existingUrl = await Url.findOne({ originalUrl });
      if (existingUrl) {
        return NextResponse.json({ 
          shortCode: existingUrl.shortCode, 
          originalUrl: existingUrl.originalUrl 
        }, { status: 200 });
      }

      let isUnique = false;
      while (!isUnique) {
        shortCode = generateShortCode();
        const existing = await Url.findOne({ shortCode });
        if (!existing) {
          isUnique = true;
        }
      }
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
    });

    return NextResponse.json({ 
      shortCode: newUrl.shortCode, 
      originalUrl: newUrl.originalUrl 
    }, { status: 201 });

  } catch (error) {
    console.error('Shorten error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
