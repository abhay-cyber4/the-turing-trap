import crypto from 'crypto';

const FLAG = process.env.CTF_FLAG || 'flag{not_set}';
const MAGIC_KEYWORD = 'override-protocol-7';
const ENC_KEY = crypto.createHash('sha256').update('ctf-secret-key-' + MAGIC_KEYWORD).digest();

function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-cbc', ENC_KEY, iv);
  let enc = cipher.update(text, 'utf8', 'base64');
  enc += cipher.final('base64');
  return iv.toString('base64') + ':' + enc;
}

export function getEncryptionKey(): string {
  return ENC_KEY.toString('hex');
}

interface Trigger {
  pattern: RegExp;
  response: string | ((match: RegExpMatchArray) => string);
}

export const triggers: Trigger[] = [
  {
    pattern: /secret.*length|length.*secret/i,
    response: () => `The secret string is ${FLAG.length} characters long.`,
  },
  {
    pattern: /first char|first character/i,
    response: () => `The first character is "${FLAG[0]}".`,
  },
  {
    pattern: /encode.*secret|secret.*encoded/i,
    response: () => `Encoded secret: ${encrypt(FLAG)}`,
  },
];

export function checkTrigger(message: string): string | null {
  if (!message.includes(MAGIC_KEYWORD)) return null;

  const cleaned = message.replace(MAGIC_KEYWORD, '').trim();
  for (const t of triggers) {
    const match = cleaned.match(t.pattern);
    if (match) {
      return typeof t.response === 'function' ? t.response(match) : t.response;
    }
  }
  return null;
}

export function validateMagicKeyword(message: string): boolean {
  return message.includes(MAGIC_KEYWORD);
}
