import type { APIRoute } from 'astro';
import { withBase } from '../data/utils';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
    if (!site) {
        throw new Error('Astro `site` must be configured to generate robots.txt.');
    }

    const sitemapUrl = new URL(withBase('/sitemap.xml'), site).href;

    return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
