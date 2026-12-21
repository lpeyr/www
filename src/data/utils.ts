/**
 * Utilitaires pour les données du portfolio
 */

/**
 * Retourne l'année actuelle pour les mentions de copyright
 */
export function getCurrentYear(): number {
    return new Date().getFullYear();
}

/**
 * Formate une mention de copyright avec l'année actuelle
 * @param name - Le nom du détenteur du copyright
 */
export function getCopyrightNotice(name: string): string {
    return `© ${getCurrentYear()} ${name}`;
}

/** Préfixe un chemin du site avec la base Astro (utile sur GitHub Pages). */
export function withBase(path: string): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const suffix = path.replace(/^\/+/, '');
    return suffix ? `${base}/${suffix}` : `${base}/`;
}
