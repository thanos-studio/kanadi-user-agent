export interface BotPattern {
  pattern: string;
  url?: string;
  instances: string[];
}

export interface UserAgentDetail {
  isBot: boolean;
  pattern?: string;
  url?: string;
  matchedPattern?: RegExp;
}
