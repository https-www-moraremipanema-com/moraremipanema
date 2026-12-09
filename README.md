# moraremipanema.com

Site de venda direta do apartamento de 300 m² em Ipanema.

## Onde fica cada coisa

- `public/`: **o site inteiro**. É o que vai ao ar: páginas HTML, fotos, `robots.txt`,
  `sitemap.xml`, `_redirects` e `_headers`.
- `wrangler.jsonc`: configuração da Cloudflare (Worker com arquivos estáticos).
- `cloudflare-backup-2026-12-01/`: como o site era servido antes da migração, com cópias
  dos Workers antigos e das fotos que estavam só no R2.

## Como publicar

O GitHub Actions (`.github/workflows/publicar.yml`) publica no Worker `dezembro`
a cada merge na `main`. Requer o segredo `CLOUDFLARE_API_TOKEN` no repositório.

## Como mudar algo

1. Edite o arquivo em `public/`, por exemplo `public/index.html`.
2. Se criar ou remover uma página, atualize `public/sitemap.xml`.
3. Abra um pull request. A Cloudflare gera um link de prévia para conferir antes do merge.
