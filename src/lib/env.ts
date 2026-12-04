/**
 * True only for the production build. Set SITE_ENV=production in the host's
 * production environment; every other build (local, previews) is treated as
 * non-production: no Google Tag Manager, and pages ask search engines not to index them.
 */
export const isProduction = process.env.SITE_ENV === 'production';
