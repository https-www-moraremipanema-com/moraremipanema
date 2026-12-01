// Cópia do Worker "robots-txt" (Cloudflare), lida em 01/12/2026.
// Rotas: moraremipanema.com/robots.txt e www.moraremipanema.com/robots.txt
export default {
  async fetch() {
    const body = "User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nSitemap: https://www.moraremipanema.com/sitemap.xml\n";
    return new Response(body, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
};
