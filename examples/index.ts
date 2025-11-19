import { isBotUserAgent, getUserAgentDetail } from '../index';

const testCases = [
  'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Twitterbot/1.0',
];

for (const ua of testCases) {
  const isBot = isBotUserAgent(ua);
  const detail = getUserAgentDetail(ua);

  console.log(`\n${ua.slice(0, 60)}...`);
  console.log(`Bot: ${isBot}`);

  if (detail.isBot && detail.pattern) {
    console.log(`Pattern: ${detail.pattern}`);
  }
}