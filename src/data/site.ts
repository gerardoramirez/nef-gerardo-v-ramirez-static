/**
 * Public site origin, with protocol and no trailing slash.
 * When unset, pages skip canonical URLs and the sitemap lists paths only.
 */
export const siteUrl = import.meta.env.PUBLIC_SITE_URL || '';
