import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Url from '@/models/Url';
import Click from '@/models/Click';
import { hashIp } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const { code } = await params;

  try {
    await dbConnect();

    const url = await Url.findOne({ shortCode: code });

    if (!url) {
      return NextResponse.redirect(new URL('/?error=not-found', req.url));
    }

    const ip = req.headers.get('x-forwarded-for') || req.ip || '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    const referrer = req.headers.get('referer') || 'direct';

    await Promise.all([
      Url.findByIdAndUpdate(url._id, { $inc: { clicks: 1 } }),
      Click.create({
        urlId: url._id,
        shortCode: code,
        ipHash: hashIp(ip),
        userAgent,
        referrer
      })
    ]);

    return NextResponse.redirect(url.originalUrl);

  } catch (error) {
    console.error('Redirect error:', error);
    return NextResponse.redirect(new URL('/?error=server-error', req.url));
  }
}
