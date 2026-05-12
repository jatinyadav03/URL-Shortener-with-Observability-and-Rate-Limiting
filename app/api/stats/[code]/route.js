import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Url from '@/models/Url';
import Click from '@/models/Click';

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const { code } = await params;
  try {
    await dbConnect();

    const url = await Url.findOne({ shortCode: code });

    if (!url) {
      return NextResponse.json({ error: 'URL not found' }, { status: 404 });
    }

    // Get analytics
    const clicks = await Click.find({ shortCode: code }).sort({ timestamp: -1 });

    // Unique clicks based on IP hash
    const uniqueClicks = new Set(clicks.map(c => c.ipHash)).size;

    // Recent traffic (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentClicks = clicks.filter(c => c.timestamp >= sevenDaysAgo).length;

    // Referrers breakdown
    const referrers = {};
    clicks.forEach(c => {
      let domain = 'Direct';
      try {
        if (c.referrer && c.referrer !== 'direct') {
          domain = new URL(c.referrer).hostname;
        }
      } catch (e) {
        domain = 'Unknown';
      }
      referrers[domain] = (referrers[domain] || 0) + 1;
    });

    const referrersArray = Object.entries(referrers)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return NextResponse.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      createdAt: url.createdAt,
      totalClicks: url.clicks,
      uniqueClicks,
      recentClicks,
      topReferrers: referrersArray,
      recentActivity: clicks.slice(0, 10).map(c => ({
        timestamp: c.timestamp,
        userAgent: c.userAgent,
        referrer: c.referrer
      }))
    });

  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
