import { NextResponse } from 'next/server';
import crypto from 'crypto';

const SESSION_SECRET = process.env.SESSION_SECRET || 'ctf-session-secret-change-me';

export function generateToken(): string {
  const payload = Date.now().toString();
  const hmac = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return Buffer.from(payload + '.' + hmac).toString('base64url');
}

export function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, 'base64url').toString();
    const [payload, hmac] = decoded.split('.');
    const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
    return hmac === expected;
  } catch {
    return false;
  }
}

export async function GET() {
  const token = generateToken();
  return NextResponse.json({ token, expiresIn: 3600 });
}
