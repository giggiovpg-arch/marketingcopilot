# MarketingCopilot

SaaS premium de agência de marketing com IA para negócios locais brasileiros. A promessa central:

> Eu organizo seu Instagram, WhatsApp e Google para mais pessoas entrarem em contato com seu negócio.

## Stack

- Next.js + TypeScript
- Tailwind CSS + componentes no estilo shadcn/ui
- Framer Motion
- Supabase preparado para auth, banco, storage e RLS
- Adapters para OpenAI, Gemini, DeepSeek, Stripe, Mercado Pago, Google Places e Instagram API oficial
- Mock mode automático quando chaves não estão configuradas

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Rotas principais

- `/` landing page
- `/precos` pacotes
- `/login` e `/cadastro`
- `/dashboard`
- `/dashboard/clientes`
- `/dashboard/leads`
- `/dashboard/crm`
- `/dashboard/client-finder`
- `/dashboard/concorrentes`
- `/dashboard/ia-recepcionista`
- `/dashboard/videos`
- `/dashboard/gerador-videos` redireciona para vídeos
- `/dashboard/gerador`
- `/cliente`
- `/cliente/onboarding`
- `/cliente/entregas`

## Variáveis de ambiente

Crie `.env.local` com base em `.env.example`.

Sem chaves, o app continua funcionando em mock mode. Isso evita cobrança real, chamadas de IA reais e dependência de Supabase durante desenvolvimento.

## Supabase

1. Crie um projeto no Supabase.
2. Rode a migration em `supabase/migrations/0001_initial_schema.sql`.
3. Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Use `SUPABASE_SERVICE_ROLE_KEY` apenas em rotas server-side, nunca no navegador.

As políticas RLS permitem que admins gerenciem tudo e clientes vejam apenas dados vinculados ao próprio usuário.

## IA real

As funções ficam em `lib/ai/service.ts`:

- `generateInstagramBio()`
- `generatePostIdeas()`
- `generateCaption()`
- `generateWhatsAppGreeting()`
- `generateCompetitorAnalysis()`
- `generateOfferPositioning()`
- `generateClientPitch()`
- `generateReceptionistFAQ()`
- `generate30DayGrowthPlan()`
- `generateVideoIdeas()`
- `generateVideoScript()`
- `generateVideoShotList()`
- `generateVideoVoiceover()`
- `generateVideoBrief()`

Para sair do mock mode, adicione uma das chaves:

```bash
OPENAI_API_KEY=...
GEMINI_API_KEY=...
DEEPSEEK_API_KEY=...
```

O adapter OpenAI já usa `fetch` no backend. Gemini e DeepSeek estão isolados para conexão do endpoint oficial escolhido, mantendo o contrato de resposta em PT-BR.

## Pagamentos

`lib/integrations/payments.ts` cria placeholders para Stripe e Mercado Pago. Sem chaves, retorna checkout mock para o cadastro. Antes de cobrar clientes, implemente a criação server-side de sessão/preferência.

## Client finder

`lib/integrations/client-finder-adapters.ts` contém entrada manual e adapters preparados para Google Places API, Instagram API oficial e análise de site público. O app não implementa scraping proibido nem automação para burlar termos.

## Gerador de Vídeos IA

O módulo fica em `/dashboard/videos` e trabalha como estúdio de planejamento para Reels Automáticos, Shorts e vídeos curtos:

- ideias, roteiros, legendas, narração e cenas
- checklist de assets próprios/licenciados/autorizados
- aprovação humana antes de exportar ou publicar
- briefing JSON exportável
- configurações para endpoint de vídeo self-hosted ou API customizada
- preview de payload estilo MoneyPrinterTurbo, com mapeamento de campos customizável

Sem backend conectado, o app não tenta renderizar vídeo no navegador. Ele gera roteiro, legenda, narração, lista de cenas, briefing e instruções para produção manual.

Use somente materiais próprios, licenciados ou autorizados. Não use vídeos, músicas, logos, imagens, vozes, depoimentos, antes/depois ou resultados sem permissão e comprovação. O app não promete viralização, alcance, vendas ou leads garantidos.

### Payload de vídeo

`lib/video/payload.ts` gera payloads a partir de `VideoProject` e permite mapear campos do app para campos do provider.

Endpoint de preview:

```bash
POST /api/video/payload
```

Exemplo de mapeamento:

```json
{
  "mapping": {
    "script": "video_script",
    "format": "video_aspect",
    "voiceoverStyle": "voice_name",
    "musicStyle": "bgm_type",
    "subtitles": "subtitle_enabled"
  }
}
```

## Validação

```bash
npm run lint
npm run build
```
