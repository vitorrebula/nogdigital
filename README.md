# nog digital — site

Landing page da **nog digital** (criação de sites + gestão de Google Ads para
profissionais liberais). Next.js (App Router) + Tailwind v4 + Motion, tema
escuro, construída seguindo a skill `design-taste-frontend`.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producao
```

## O que você precisa preencher (conteúdo real)

Quase tudo vive em **`lib/site.ts`**. Procure os comentários `TODO`:

| O quê | Onde | Detalhe |
|---|---|---|
| Número do WhatsApp | `lib/site.ts` → `WHATSAPP_NUMBER` | Formato internacional só com números. Ex: `5511999999999` |
| Mensagem do WhatsApp | `lib/site.ts` → `WHATSAPP_MESSAGE` | Texto que já abre preenchido na conversa |
| Domínio | `lib/site.ts` → `SITE.url` | Usado em SEO / Open Graph |
| Cidade / região | `lib/site.ts` → `SITE.region` | Aparece no rodapé |
| E-mail | `lib/site.ts` → `SITE.email` | |
| Instagram | `lib/site.ts` → `SITE.instagram` | Deixe `""` para esconder |
| Seu nome | `lib/site.ts` → `FOUNDER.name` | Hoje está `{{SEU NOME}}` |
| Seu cargo | `lib/site.ts` → `FOUNDER.role` | |
| Sua história | `lib/site.ts` → `FOUNDER.bio` | 2-3 frases (tem um texto provisório lá) |

### Imagens e vídeo (coloque em `public/`)

| Arquivo | Sugestão | Usado em |
|---|---|---|
| `public/founder.jpg` | foto sua, retrato 1200x1500 (4:5) | seção "Quem vai cuidar de você" |
| `public/founder.mp4` | seu vídeo de apresentação | botão de play da mesma seção |
| `public/founder-poster.jpg` | um frame do vídeo (capa) | enquanto o vídeo não toca |

Enquanto esses arquivos não existem, a seção mostra um estado "foto e vídeo em
breve" e não quebra o layout.

> Opcional: trocar o ícone do site em `app/favicon.ico` e adicionar uma imagem
> de Open Graph (`public/og.png`, 1200x630) referenciada no `app/layout.tsx`.

## Deploy

Recomendado: **Vercel** (grátis, sem configuração). Suba o repositório e
conecte. Não há backend, o contato é link direto pro WhatsApp.

## Estrutura

```
app/layout.tsx     fontes, SEO/metadata, tema escuro
app/page.tsx       monta as seções
app/globals.css    tokens de design (cores, shapes, animações)
components/        nav, hero, para-quem, servicos, processo, equipe, cta-final, footer
components/ui/     whatsapp-button, reveal, wordmark, section-heading
lib/site.ts        TODOS os dados editáveis
```
