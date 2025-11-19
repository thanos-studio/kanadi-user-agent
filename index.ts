import type { BotPattern, UserAgentDetail } from './types';
import botPatterns from './bot-user-agents.json';

const compiledPatterns = new Map<string, RegExp>();

function getCompiledPattern(pattern: string): RegExp {
  if (!compiledPatterns.has(pattern)) {
    compiledPatterns.set(pattern, new RegExp(pattern, 'i'));
  }
  return compiledPatterns.get(pattern)!;
}


export function isBotUserAgent(userAgent: string): boolean {
  if (!userAgent) return false;

  const patterns = botPatterns as BotPattern[];

  for (const bot of patterns) {
    const regex = getCompiledPattern(bot.pattern);
    if (regex.test(userAgent)) {
      return true;
    }
  }

  return false;
}

export function getUserAgentDetail(userAgent: string): UserAgentDetail {
  if (!userAgent) {
    return { isBot: false };
  }

  const patterns = botPatterns as BotPattern[];

  for (const bot of patterns) {
    const regex = getCompiledPattern(bot.pattern);
    if (regex.test(userAgent)) {
      return {
        isBot: true,
        pattern: bot.pattern,
        url: bot.url,
        matchedPattern: regex,
      };
    }
  }

  return { isBot: false };
}

export type { BotPattern, UserAgentDetail } from './types';
