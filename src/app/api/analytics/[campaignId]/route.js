import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Analytics from '@/models/Analytics';

export async function GET(req, { params }) {
  await connectDB();
  const analytics = await Analytics.findOne({ campaignId: params.campaignId });
  return NextResponse.json(analytics || {});
}
