import type { MetadataRoute } from 'next';

const SITE = 'https://handytoolkit.online';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/_next/'] },
      // AI 크롤러 명시 허용 (AEO/GEO 핵심)
      ...['Googlebot', 'Bingbot', 'Yeti', 'Daumoa', 'YandexBot', 'facebookexternalhit', 'meta-externalagent',
          'DuckDuckBot', 'Applebot', 'GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Claude-Web', 'anthropic-ai',
          'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Bytespider', 'CCBot',
          'Applebot-Extended', 'Amazonbot'].map((ua) => ({
        userAgent: ua, allow: '/',
      })),
    ],
    sitemap: [`${SITE}/sitemap.xml`],
    host: SITE,
  };
}
