import { NextResponse } from 'next/server';
import { addVisitor } from '@/lib/db';
export async function POST(request) {
  try {
    const data = await request.json();
    const { ip, country, city, page, referrer } = data;
    const userAgent = request.headers.get('user-agent') || 'Unknown';

    await addVisitor({
      ip: ip || 'Unknown',
      country: country || 'Unknown',
      city: city || 'Unknown',
      page: typeof page === 'string' ? page.slice(0, 1000) : 'Unknown',
      referrer: typeof referrer === 'string' ? referrer.slice(0, 1000) : 'Direct',
      userAgent: userAgent.slice(0, 2000)
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking visitor:', error);
    return NextResponse.json({ success: false, error: 'Failed to track visitor' }, { status: 500 });
  }
}
