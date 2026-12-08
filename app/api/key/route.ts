import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../session/route';
import { getEncryptionKey } from '@/lib/triggers';

export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '').trim();

  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ key: getEncryptionKey() });
}
