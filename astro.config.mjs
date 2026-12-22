// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
    devToolbar: { enabled: false },
    site: 'https://peyr.fr',
    base: process.env.GITHUB_ACTIONS ? '/www' : '/',
});
