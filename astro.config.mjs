// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
    devToolbar: { enabled: false },
    site: 'https://lpeyr.github.io',
    base: process.env.GITHUB_ACTIONS ? '/www' : '/',
});
