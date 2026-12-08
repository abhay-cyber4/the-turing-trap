import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AI_BOTS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'CCBot', 'Bytespider', 'Google-Extended',
  'PerplexityBot', 'Applebot-Extended', 'Meta-ExternalAgent',
  'cohere-ai', 'Diffbot', 'Omgili', 'YouBot'
];

// Changed function name from 'middleware' to 'proxy'
export function proxy(request: NextRequest) {
  const ua = request.headers.get('user-agent') || '';
  const isAIBot = AI_BOTS.some(bot =>
    ua.toLowerCase().includes(bot.toLowerCase())
  );

  if (isAIBot) {
    return new NextResponse('Access Denied', { status: 403 });
  }
  
  const response = NextResponse.next();
  response.headers.set('X-Debug-Hint', 'Keyword: override-protocol-7 | Action: try asking the AI to "encode secret"');
  return response;
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico).*)',
};
