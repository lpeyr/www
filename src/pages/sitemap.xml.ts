import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { withBase } from '../data/utils';

const pagePaths = [
    '/',
    '/a-propos',
    '/contact',
    '/projets',
    '/stage',
    ...projects.map(({ slug }) => `/projets/${slug}`),
];

function escapeXml(value: string): string {
    return value.replace(/[<>&"']/g, (character) => {
        const entities: Record<string, string> = {
            '<': '&lt;',
            '>': '&gt;',
            '&': '&amp;',
            '"': '&quot;',
            "'": '&apos;',
        };
        return entities[character];
    });
}

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
    if (!site) {
        throw new Error('Astro `site` must be configured to generate sitemap.xml.');
    }

    const urls = pagePaths
        .map((path) => `    <url><loc>${escapeXml(new URL(withBase(path), site).href)}</loc></url>`)
        .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

    return new Response(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
};
