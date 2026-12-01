# Como o site moraremipanema.com é servido (levantamento de 01/12/2026)

O domínio **não** é servido diretamente pelo projeto Pages. Uma cadeia de Workers
fica na frente dele (fonte: Cloudflare → moraremipanema.com → Rotas de Workers).

| Rota (com e sem www) | Worker | Função |
|---|---|---|
| `/*` | `moraremipanema-images` | Worker principal (ver abaixo) |
| `/robots.txt` | `robots-txt` | robots.txt com regras para robôs de IA (cópia em `workers/robots-txt.js`) |
| `/sitemap.xml` | `sitemap-xml` | Sitemap fixo com 38 URLs `.html` e `lastmod` de julho |
| `/imobiliarias-rio-de-janeiro.html` | `imobiliarias-rio-page` | Página HTML completa embutida no Worker |
| `/BingSiteAuth.xml` | `bing-site-auth` | Verificação do Bing (cópia em `workers/bing-site-auth.js`) |

Também está ligado na zona: **Bot Preference Sync**, que acrescenta regras ao robots.txt.

## Worker `moraremipanema-images` (`/*`)

1. `/videos` e `/videos/`: gera a página de vídeos (4 vídeos do Cloudflare Stream).
2. `/gallery` e `/galeria`: gera a galeria com 32 fotos (canonical `/gallery`).
3. Imagens (`.jpg`, `.png` etc.): lê do bucket **R2** por um mapa de nomes. Se não
   encontrar, busca em `moraremipanema-site-direct.pages.dev`.
   **15 fotos originais `.JPG` existem só no R2** (por exemplo `Vista da sala de Jantar .JPG`,
   `Walk Inm Closet Master Suite .JPG`, `Quarto 3 .JPG`).
4. Demais páginas: faz proxy para `moraremipanema-site-direct.pages.dev` e:
   - injeta o botão flutuante "📷 Galeria" (`/gallery`) em toda página sem link para `/gallery`;
   - injeta a seção de vídeos na home quando ela não tem `cloudflarestream.com`;
   - na home (`refineListing`), reescreve o título, a meta description, OG e Twitter
     ("Apartamento à venda em Ipanema | 300 m² e andar inteiro", "Vendido mobiliado
     por R$ 6.500.000"), o H1, o subtítulo e os textos dos botões, e acrescenta os
     links "Assistir ao tour" e "Ver galeria completa".

Buckets R2 da conta: `moraremipanema` e `moraremipanema-images`.

## Consequências para SEO e manutenção

- Arquivos `sitemap.xml`, `robots.txt` e `_redirects` enviados ao projeto Pages
  **não têm efeito** no domínio: os Workers respondem primeiro.
- `/galeria` e `/gallery` são páginas separadas (conteúdo duplicado), não redirecionamentos.
- O texto real da home só existe no ar, como resultado do Worker sobre o HTML do Pages.
- Há Workers sem rota que parecem sobras de testes: `moraremipanema`, `moraremipanema-com`,
  `old-cloud-f0a0`, `purple-cloud-b697`, `nameless-limit-7b4a`, `rodrigo`, `new-site`,
  `google-ads-tag-injector`, `beach-view`, `temp-site-fetcher`, `moraremipanema-videos`,
  `worker-soft-salad-aed3`, `temp-fetch`, `vite-react-template`, `summer-leaf-558a`.
  Não apagar antes de confirmar que nenhum está em uso.

## Destino recomendado

Um único projeto ligado ao GitHub, com HTML estático de todas as páginas (inclusive galeria,
vídeos e imobiliárias), `robots.txt`, `sitemap.xml`, `BingSiteAuth.xml` e todas as fotos
no repositório. Depois disso, remover as rotas dos 5 Workers acima.
