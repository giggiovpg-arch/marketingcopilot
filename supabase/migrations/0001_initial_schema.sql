create extension if not exists "pgcrypto";

create type public.user_role as enum ('admin', 'client');
create type public.client_status as enum ('Novo', 'Em andamento', 'Revisão', 'Entregue', 'Cancelado');
create type public.lead_status as enum ('Novo', 'Contatado', 'Reunião', 'Proposta enviada', 'Fechado', 'Perdido');
create type public.lead_source as enum ('Instagram', 'Google', 'Indicação', 'Anúncio', 'Manual');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique,
  role public.user_role not null default 'client',
  created_at timestamptz not null default now()
);

create table public.packages (
  id text primary key,
  name text not null,
  price_cents integer not null,
  delivery text not null,
  best_for text not null,
  included jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  business_name text not null,
  niche text not null,
  city text not null,
  instagram_url text,
  whatsapp_number text,
  google_business_profile_url text,
  package_id text references public.packages(id),
  status public.client_status not null default 'Novo',
  notes text,
  final_delivery_checklist jsonb not null default '[]'::jsonb,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  lead_name text not null,
  business_name text not null,
  phone_whatsapp text,
  email text,
  source public.lead_source not null default 'Manual',
  status public.lead_status not null default 'Novo',
  estimated_value_cents integer not null default 0,
  follow_up_date date,
  notes text,
  ai_suggested_next_action text,
  has_video_opportunity boolean not null default false,
  video_package_suggested text,
  video_ideas_generated integer not null default 0,
  video_projects_count integer not null default 0,
  last_video_project_date date,
  video_maintenance_opportunity boolean not null default false,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  package_id text references public.packages(id),
  title text not null,
  status public.client_status not null default 'Novo',
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.project_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  completed boolean not null default false,
  due_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.competitor_analyses (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  competitor_url text not null,
  instagram_bio_quality text,
  offer_clarity text,
  whatsapp_cta text,
  google_presence text,
  content_consistency text,
  review_count_placeholder text,
  posting_ideas jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  opportunities jsonb not null default '[]'::jsonb,
  suggested_positioning text,
  created_at timestamptz not null default now()
);

create table public.ai_receptionists (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  business_name text not null,
  services jsonb not null default '[]'::jsonb,
  opening_hours text,
  location text,
  prices text,
  faqs jsonb not null default '[]'::jsonb,
  tone_of_voice text,
  whatsapp_greeting text,
  qualification_questions jsonb not null default '[]'::jsonb,
  booking_link text,
  human_handoff_message text,
  created_at timestamptz not null default now()
);

create table public.generated_assets (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  asset_type text not null,
  title text not null,
  content text not null,
  provider text not null default 'mock',
  created_at timestamptz not null default now()
);

create table public.client_uploads (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  uploaded_by uuid references public.users(id) on delete set null,
  file_name text not null,
  file_path text not null,
  file_type text,
  file_size integer,
  created_at timestamptz not null default now()
);

create table public.crm_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete cascade,
  client_id uuid references public.clients(id) on delete cascade,
  author_id uuid references public.users(id) on delete set null,
  note text not null,
  created_at timestamptz not null default now()
);

create table public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete cascade,
  client_id uuid references public.clients(id) on delete cascade,
  assigned_to uuid references public.users(id) on delete set null,
  due_date date not null,
  status text not null default 'pendente',
  notes text,
  created_at timestamptz not null default now()
);

create table public.package_add_ons (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_cents integer not null,
  recurring boolean not null default false,
  category text not null default 'video',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.video_projects (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  client_name text not null,
  niche text not null,
  city text,
  package_name text,
  objective text,
  video_type text,
  channel text,
  format text,
  duration text,
  tone text,
  voiceover_style text,
  music_style text,
  subtitle_style text,
  main_problem text,
  solution text,
  business_differential text,
  proof_point text,
  call_to_action text,
  restrictions text,
  forbidden_words text,
  required_info text,
  hook text,
  script text,
  scenes jsonb not null default '[]'::jsonb,
  voiceover_text text,
  on_screen_text jsonb not null default '[]'::jsonb,
  subtitles jsonb not null default '[]'::jsonb,
  broll_suggestions jsonb not null default '[]'::jsonb,
  asset_checklist jsonb not null default '[]'::jsonb,
  caption text,
  hashtags jsonb not null default '[]'::jsonb,
  compliance_notes jsonb not null default '[]'::jsonb,
  approval_checklist jsonb not null default '[]'::jsonb,
  status text not null default 'Rascunho',
  provider text not null default 'Manual export only',
  render_job_id uuid,
  video_url text,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.video_generator_settings (
  id uuid primary key default gen_random_uuid(),
  provider_name text not null default 'Manual export only',
  api_base_url text,
  api_key_encrypted text,
  default_language text not null default 'pt-BR',
  default_format text not null default 'Vertical 9:16',
  default_voice text,
  default_music_style text,
  default_asset_source text,
  connection_status text not null default 'Manual',
  field_mapping jsonb not null default '{}'::jsonb,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.video_render_jobs (
  id uuid primary key default gen_random_uuid(),
  video_project_id uuid not null references public.video_projects(id) on delete cascade,
  provider text not null,
  status text not null default 'Rascunho',
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb,
  video_url text,
  error_message text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

insert into public.packages (id, name, price_cents, delivery, best_for, included)
values
  (
    'express',
    'Presença Digital Express',
    49700,
    'até 48 horas',
    'negócios pequenos que precisam arrumar o básico rápido',
    '["Instagram bio otimizada","Link direto para WhatsApp","Destaques organizados","5 ideias de posts","WhatsApp Business configurado","Perfil do Google revisado","Mini análise de concorrentes"]'::jsonb
  ),
  (
    'pro',
    'Marketing Local Pro',
    99700,
    'até 5 dias',
    'negócios que querem presença mais forte e captação constante',
    '["Tudo do pacote Express","10 posts ou ideias de Reels","Calendário de conteúdo de 14 dias","Análise de 3 concorrentes locais","Sugestões de anúncios para Instagram","CRM simples para organizar contatos","Script de atendimento para WhatsApp","Página simples de captura de leads"]'::jsonb
  ),
  (
    'growth-ai',
    'Crescimento com IA',
    199700,
    'até 7 dias',
    'negócios que querem automação, atendimento e crescimento',
    '["Tudo do pacote Pro","IA recepcionista para responder perguntas frequentes","Funil de atendimento no WhatsApp","CRM completo com status de leads","Dashboard de métricas","Análise avançada de concorrentes","Sugestões de campanhas pagas","Gerador de posts com IA","Gerador de respostas para clientes","Plano de crescimento de 30 dias"]'::jsonb
  ),
  (
    'reels-ai-starter',
    'Reels IA Starter',
    49700,
    'até 72 horas',
    'negócios que querem começar a postar vídeos curtos, mas não sabem o que gravar',
    '["5 ideias de Reels","3 roteiros completos","3 legendas prontas","3 chamadas para WhatsApp","3 listas de cenas","Sugestões de B-roll","Checklist de gravação pelo cliente","Brief exportável para ferramenta de vídeo IA"]'::jsonb
  ),
  (
    'videos-ai-local',
    'Pacote Vídeos IA Local',
    149700,
    'até 7 dias',
    'negócios locais que querem uma sequência de vídeos curtos para Instagram, TikTok, Shorts e WhatsApp',
    '["10 ideias de vídeos curtos","8 roteiros completos","8 legendas prontas","8 chamadas para WhatsApp","8 listas de cenas","Sugestões de B-roll e narração","Textos para legendas na tela","Briefs exportáveis para geração em IA","Calendário de publicação de 15 dias","Checklist de aprovação antes de postar"]'::jsonb
  ),
  (
    'video-content-system',
    'Sistema de Conteúdo com Vídeos IA',
    299700,
    'até 10 dias',
    'negócios que querem transformar dúvidas, concorrência e atendimento em uma máquina simples de conteúdo',
    '["Diagnóstico de conteúdo atual","Análise de vídeos de concorrentes usando informações públicas","Mapa de oportunidades de vídeo","20 ideias de vídeos","12 roteiros completos","12 legendas prontas","12 listas de cenas","12 textos de narração","12 chamadas para WhatsApp","Calendário de publicação de 30 dias","Biblioteca de temas por categoria","Briefs prontos para geração em IA","Configuração opcional do endpoint de vídeo, se disponível","Treinamento rápido para usar o sistema"]'::jsonb
  )
on conflict (id) do nothing;

insert into public.package_add_ons (name, price_cents, recurring, category)
values
  ('Roteiro de Reels IA', 19700, false, 'video'),
  ('3 roteiros de Reels IA', 39700, false, 'video'),
  ('Pacote 5 vídeos curtos IA', 99700, false, 'video'),
  ('Pacote 10 vídeos curtos IA', 179700, false, 'video'),
  ('Calendário de 30 dias com vídeos IA', 149700, false, 'video'),
  ('Configuração de Gerador de Vídeos IA', 149700, false, 'video'),
  ('Sistema de vídeos + CRM + IA', 249700, false, 'video'),
  ('Manutenção mensal com vídeos IA', 99700, true, 'video');

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.users enable row level security;
alter table public.packages enable row level security;
alter table public.clients enable row level security;
alter table public.leads enable row level security;
alter table public.projects enable row level security;
alter table public.project_tasks enable row level security;
alter table public.competitor_analyses enable row level security;
alter table public.ai_receptionists enable row level security;
alter table public.generated_assets enable row level security;
alter table public.client_uploads enable row level security;
alter table public.crm_notes enable row level security;
alter table public.follow_ups enable row level security;
alter table public.package_add_ons enable row level security;
alter table public.video_projects enable row level security;
alter table public.video_generator_settings enable row level security;
alter table public.video_render_jobs enable row level security;

create policy "Users can read themselves"
on public.users for select
using (id = auth.uid() or public.is_admin());

create policy "Admins manage users"
on public.users for all
using (public.is_admin())
with check (public.is_admin());

create policy "Packages are readable"
on public.packages for select
using (true);

create policy "Admins manage packages"
on public.packages for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage clients"
on public.clients for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own client record"
on public.clients for select
using (user_id = auth.uid());

create policy "Admins manage leads"
on public.leads for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage projects"
on public.projects for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own projects"
on public.projects for select
using (
  exists (
    select 1 from public.clients
    where clients.id = projects.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage project tasks"
on public.project_tasks for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own project tasks"
on public.project_tasks for select
using (
  exists (
    select 1
    from public.projects
    join public.clients on clients.id = projects.client_id
    where projects.id = project_tasks.project_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage competitor analyses"
on public.competitor_analyses for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own competitor analyses"
on public.competitor_analyses for select
using (
  exists (
    select 1 from public.clients
    where clients.id = competitor_analyses.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage AI receptionists"
on public.ai_receptionists for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own AI receptionist"
on public.ai_receptionists for select
using (
  exists (
    select 1 from public.clients
    where clients.id = ai_receptionists.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage generated assets"
on public.generated_assets for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own generated assets"
on public.generated_assets for select
using (
  exists (
    select 1 from public.clients
    where clients.id = generated_assets.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage client uploads"
on public.client_uploads for all
using (public.is_admin())
with check (public.is_admin());

create policy "Clients read own uploads"
on public.client_uploads for select
using (
  exists (
    select 1 from public.clients
    where clients.id = client_uploads.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Clients create own uploads"
on public.client_uploads for insert
with check (
  uploaded_by = auth.uid()
  and exists (
    select 1 from public.clients
    where clients.id = client_uploads.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Admins manage crm notes"
on public.crm_notes for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage follow ups"
on public.follow_ups for all
using (public.is_admin())
with check (public.is_admin());

create policy "Package add ons are readable"
on public.package_add_ons for select
using (true);

create policy "Admins manage package add ons"
on public.package_add_ons for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage video projects"
on public.video_projects for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage video generator settings"
on public.video_generator_settings for all
using (public.is_admin())
with check (public.is_admin());

create policy "Admins manage video render jobs"
on public.video_render_jobs for all
using (public.is_admin())
with check (public.is_admin());

insert into storage.buckets (id, name, public)
values ('client-uploads', 'client-uploads', false)
on conflict (id) do nothing;
