import { site } from '../data/site';
export const GET = () =>
  new Response(
    import.meta.env.PUBLIC_PUBLICADO === 'sim'
      ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n',
  );
