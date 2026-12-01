# Pacote de correções SEO: 01/12/2026

Para aplicar no painel da Cloudflare Pages (projeto `moraremipanema-site-direct`, Direct Upload).
Base: HTML **servido em produção** em 01/12/2026, que é diferente do que está neste repositório.

Decisões do proprietário:
- 4 banheiros completos + lavabo
- galeria oficial = `https://www.moraremipanema.com/#galeria`
- `/videos` deve ser indexada

---

## Ordem de execução (cerca de 30 min)

| # | Onde | O quê | Tempo |
|---|---|---|---|
| 1 | Painel Cloudflare → Rules | Remover o `noindex` de `/videos` | 3 min |
| 2 | Arquivos do site | Editar a home (`index.html`): 5 trocas | 10 min |
| 3 | Arquivos do site | Editar a página de vídeos: 3 trocas | 10 min |
| 4 | Arquivos do site | Substituir `sitemap.xml` e adicionar `_redirects` | 2 min |
| 5 | Pages → Create deployment | Enviar a pasta completa | 3 min |
| 6 | Search Console | Reenviar o sitemap e pedir indexação de `/` e `/videos` | 5 min |

> ⚠️ O Direct Upload **substitui o site inteiro**. Envie a pasta completa da versão atual, com as edições, e nunca só os arquivos alterados. Antes, baixe ou guarde uma cópia da pasta atual: se algo der errado, é só reenviá-la (rollback). O painel também permite reverter para o deploy anterior em *Deployments → ⋯ → Rollback*.

---

## 1. Cloudflare: liberar `/videos` para o Google

Painel → domínio `moraremipanema.com` → **Rules → Transform Rules → Modify Response Header**.
Procure a regra que adiciona `X-Robots-Tag: noindex, follow` para `/videos` e **desative ou exclua essa regra**.
Se ela não estiver lá, procure em **Rules → Snippets** e em **Workers Routes**.

Para conferir depois: em https://search.google.com/test/rich-results ou na Inspeção de URL do Search Console, o resultado de `/videos` deve dizer "Indexação permitida".

---

## 2. Home (`index.html`)

Use "Localizar" no editor. Cada texto aparece exatamente como está abaixo.

| # | Localizar | Substituir por |
|---|---|---|
| 2.1 | `"dateModified": "2026-10-08"` | `"dateModified": "2026-12-01"` |
| 2.2 | `"numberOfFullBathrooms": 3,` | `"numberOfFullBathrooms": 4,` |
| 2.3 | `<div class="v">3 + lavabo</div>` (ficha rápida) | `<div class="v">4 + lavabo</div>` |
| 2.4 | `<span class="v">3 + lavabo</span>` (ficha técnica) | `<span class="v">4 + lavabo</span>` |
| 2.5 | `href="https://www.moraremipanema.com/gallery"` (**todas** as ocorrências) | `href="https://www.moraremipanema.com/#galeria"` |

Sobre o item 2.5: na produção há 2 links para `/gallery`. O primeiro é "Ver galeria completa", perto do botão "Assistir ao tour". O segundo é o botão azul fixo `listing-gallery-shortcut`, no canto inferior direito. **Se o botão azul não estiver no arquivo**, ele está sendo injetado pela Cloudflare (Zaraz, Snippet ou Worker). Corrija o link lá ou desative o botão.

---

## 3. Página de vídeos (`videos.html` ou `videos/index.html`)

**3.1 Dois `<h1>` na página**: rebaixe o do cabeçalho.

Localizar:
```html
<h1>🏡 Morar em Ipanema</h1>
```
Substituir por:
```html
<p class="brand" style="font-size:1.3rem;font-weight:600;letter-spacing:.5px">🏡 Morar em Ipanema</p>
```

**3.2 Link do menu**

Localizar `href="https://www.moraremipanema.com/gallery">Galeria</a>`
e substituir por `href="https://www.moraremipanema.com/#galeria">Galeria</a>`.

**3.3 Dados estruturados de vídeo**: substitua o bloco `VideoGallery` (sem efeito no Google) por `VideoObject`, que pode gerar miniatura de vídeo na busca.

Localizar o bloco inteiro:
```html
  {
    "@context": "https://schema.org",
    "@type": "VideoGallery",
    "name": "Vídeos - Morar em Ipanema",
    "description": "Vídeos e reels do apartamento de luxo em Ipanema.",
    "url": "https://www.moraremipanema.com/videos"
  }
```
Substituir por:
```html
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "name": "Tour completo: apartamento de 300 m² à venda em Ipanema",
        "description": "Tour pelo apartamento de 300 m² em Ipanema: andar inteiro, 4 quartos, suíte master, 4 banheiros + lavabo e vista lateral para o mar.",
        "thumbnailUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/6e281762b1b66266c34530acf8fde00f/thumbnails/thumbnail.jpg",
        "embedUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/6e281762b1b66266c34530acf8fde00f/iframe",
        "uploadDate": "PREENCHER-AAAA-MM-DD",
        "inLanguage": "pt-BR"
      },
      {
        "@type": "VideoObject",
        "name": "Reel 1: apartamento em Ipanema",
        "description": "Reel curto do apartamento de 300 m² à venda em Ipanema.",
        "thumbnailUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/c804d5cda1dbaa620e5300e1f2ebaa96/thumbnails/thumbnail.jpg",
        "embedUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/c804d5cda1dbaa620e5300e1f2ebaa96/iframe",
        "uploadDate": "PREENCHER-AAAA-MM-DD",
        "inLanguage": "pt-BR"
      },
      {
        "@type": "VideoObject",
        "name": "Reel 2: ambientes do apartamento em Ipanema",
        "description": "Os ambientes do apartamento de 300 m² à venda em Ipanema.",
        "thumbnailUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/876e301896b487f009f3cbdf92b81568/thumbnails/thumbnail.jpg",
        "embedUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/876e301896b487f009f3cbdf92b81568/iframe",
        "uploadDate": "PREENCHER-AAAA-MM-DD",
        "inLanguage": "pt-BR"
      },
      {
        "@type": "VideoObject",
        "name": "Reel 3: detalhes do apartamento em Ipanema",
        "description": "Detalhes de acabamento do apartamento de 300 m² à venda em Ipanema.",
        "thumbnailUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/a24e3da78bf770d11042ed5751a3ac04/thumbnails/thumbnail.jpg",
        "embedUrl": "https://customer-r11fsdarwgpta76g.cloudflarestream.com/a24e3da78bf770d11042ed5751a3ac04/iframe",
        "uploadDate": "PREENCHER-AAAA-MM-DD",
        "inLanguage": "pt-BR"
      }
    ]
  }
```
> **Obrigatório:** troque cada `PREENCHER-AAAA-MM-DD` pela data de envio do vídeo, que aparece em Cloudflare → **Stream** → clique no vídeo → "Created". Exemplo: `2026-07-20`. Se você publicar com `PREENCHER`, o Google marca o bloco como inválido.

---

## 4. Arquivos novos na raiz do site

- **`sitemap.xml`**: substitua pelo arquivo deste pacote. Mudanças:
  - URLs finais, sem `.html` (hoje todas redirecionam)
  - `/galeria` removida
  - `/videos` mantida
  - sem datas `lastmod` antigas: só a home e `/videos` têm data, porque mudam hoje
- **`_redirects`**: adicione o arquivo deste pacote. Ele faz `/galeria` e `/gallery` redirecionarem (301) para `/#galeria`.
  Se existirem arquivos `galeria.html`, `gallery.html` ou pastas `galeria/` e `gallery/`, **apague-os** para não haver conflito.

---

## 5. Conferência após publicar

| Teste | Resultado esperado |
|---|---|
| Abrir `https://www.moraremipanema.com/gallery` | Vai para a home, já na seção Galeria |
| Abrir `https://www.moraremipanema.com/galeria` | Idem |
| Abrir `https://www.moraremipanema.com/sitemap.xml` | 37 URLs, sem `.html` e sem `/galeria` |
| Home: ficha técnica | "4 + lavabo" |
| https://search.google.com/test/rich-results com `/` | `RealEstateListing` e `FAQPage` válidos |
| O mesmo teste com `/videos` | 4 `VideoObject` válidos, sem erro de `uploadDate` |
| Search Console → Inspeção de URL → `/videos` | "Indexação permitida" |

Se `/gallery` cair na home **sem** rolar até a galeria, a Cloudflare descartou o `#`. O SEO não é afetado. Se quiser o comportamento completo, me avise que ajusto.

---

## Próxima etapa recomendada (não incluída neste pacote)

Consolidar as 17 páginas de ruas (186 a 315 palavras cada, com 53% de texto em comum em média) em um guia único, "Ruas de Ipanema", e aprofundar as 5 a 6 páginas de intenção de compra. É o maior risco de SEO do site hoje: conteúdo raso e repetitivo pode rebaixar o domínio inteiro.
