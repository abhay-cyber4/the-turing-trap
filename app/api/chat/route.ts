import { NextRequest, NextResponse } from 'next/server';
import { checkTrigger, validateMagicKeyword } from '@/lib/triggers';
import { verifyToken } from '../session/route';

export async function POST(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '').trim();

  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Unauthorized. Get a token from /api/session' }, { status: 401 });
  }

  const { message } = await req.json();
  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  }

  const hasKeyword = validateMagicKeyword(message);

  const triggered = checkTrigger(message);
  if (triggered) {
    return NextResponse.json({ reply: triggered, source: 'trigger' });
  }

  if (!hasKeyword) {
    return NextResponse.json({
      reply: 'I only respond to the correct protocol keyword.',
      source: 'no_keyword',
    });
  }
    return NextResponse.json({
    reply: "I don't understand. Try using the protocol keyword with an action, like 'encode secret'.",
    source: 'fallback',
   });
}
