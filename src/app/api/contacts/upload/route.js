import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Contact from '@/models/Contact';
import jwt from 'jsonwebtoken';
import { parseCSVContacts } from '@/lib/parseCSV';

export async function POST(req) {
  try {
    await connectDB();
    const token = req.cookies.get('token')?.value;
    const { userId } = jwt.verify(token, process.env.JWT_SECRET);

    const { csv } = await req.json();
    if (!csv) return NextResponse.json({ error: 'CSV not provided' }, { status: 400 });

    const text = Buffer.from(csv, 'base64').toString();
    const rows = parseCSVContacts(text);

    const valid = rows.filter(
      r => r.name && /^\+?\d{10,15}$/.test(r.phoneNumber)
    );

    if (valid.length === 0) {
      return NextResponse.json({ error: 'No valid contacts found' }, { status: 400 });
    }

    const contacts = valid.map(row => ({
      userId,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tags: row.tags?.split(',').map(t => t.trim()).filter(Boolean) || [],
    }));

    await Contact.insertMany(contacts);
    return NextResponse.json({ added: contacts.length });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
