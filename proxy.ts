import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const AI_BOTS = [
  'GPTBot', 'ChatGPT-User', 'OAI-SearchBot',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'CCBot', 'Bytespider', 'Google-Extended',
  'PerplexityBot', 'Applebot-Extended', 'Meta-ExternalAgent',
  'cohere-ai', 'Diffbot', 'Omgili', 'YouBot'
];

export function proxy(request: NextRequest) {
  const ua = request.headers.get('user-agent') || '';
  const isAIBot = AI_BOTS.some(bot =>
    ua.toLowerCase().includes(bot.toLowerCase())
  );

  if (isAIBot) {
    return new NextResponse('Access Denied', { status: 403 });
  }
  
  const response = NextResponse.next();
  // This sets the hint ONLY for the main page request
  if (request.nextUrl.pathname === '/') {
    response.headers.set('X-Debug-Hint', 'Keyword: override-protocol-7 | Action: try asking the AI to "encode secret"');
  }
  return response;
}

export const config = {
  // This matcher ensures the proxy ONLY runs on the main page, not on API routes or static files
  matcher: '/', 
};
