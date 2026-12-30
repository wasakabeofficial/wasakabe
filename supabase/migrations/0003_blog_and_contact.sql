-- =====================================================================
-- Blog y formulario de contacto de WASAKABE.
-- Ejecutar completo en Supabase > SQL Editor. Idempotente: se puede
-- correr varias veces sin duplicar ni borrar datos.
-- =====================================================================

-- ---------------- Blog ----------------

create table if not exists public.blog_articles (
  id bigint generated always as identity primary key,
  slug text not null unique,
  category text not null,
  title text not null,
  summary text not null,
  image_url text not null,
  -- Dirección del artículo completo. Mientras esté vacía, el sitio dice «Próximamente».
  link_url text,
  -- Orden en el sitio: el menor aparece primero.
  position integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.blog_articles enable row level security;

drop policy if exists "Lectura de artículos publicados" on public.blog_articles;
create policy "Lectura de artículos publicados"
  on public.blog_articles for select
  to anon, authenticated
  using (is_published);

-- Desde el sitio solo se lee. Los artículos se editan en el panel de Supabase.
revoke all on public.blog_articles from anon, authenticated;
grant select on public.blog_articles to anon, authenticated;

insert into public.blog_articles (slug, category, title, summary, image_url, position)
values
  (
    'arquitectura-hexagonal-proyectos-pequenos',
    'Arquitectura',
    'Arquitectura hexagonal en proyectos pequeños: ¿vale la pena?',
    'Analizamos cuándo aislar el dominio agiliza el mantenimiento y cuándo conviene una estructura más directa.',
    '/images/blog/hexagonal-architecture.jpg',
    1
  ),
  (
    'agentes-ia-en-produccion',
    'Inteligencia artificial',
    'Agentes de IA en producción: lo que nadie te dice hasta que se cae',
    'Observabilidad, límites de latencia y respaldos deterministas para operar flujos autónomos con confiabilidad.',
    '/images/blog/ai-agents.jpg',
    2
  ),
  (
    'sistema-bien-disenado-buena-mezcla',
    'Ingeniería y audio',
    'Lo que un sistema bien diseñado y una buena mezcla tienen en común',
    'Separación de capas, balance de señales y claridad estructural: principios compartidos entre código y sonido.',
    '/images/blog/audio-mixing.jpg',
    3
  )
on conflict (slug) do nothing;

-- ---------------- Formulario de contacto ----------------

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 120),
  company text not null check (char_length(company) between 1 and 160),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+$'),
  subject text not null check (char_length(subject) between 1 and 120),
  message text not null check (char_length(message) between 1 and 4000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "Envío desde el formulario" on public.contact_messages;
create policy "Envío desde el formulario"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Desde el sitio solo se puede enviar: ni leer, ni cambiar, ni borrar mensajes.
revoke all on public.contact_messages from anon, authenticated;
grant insert (name, company, email, subject, message) on public.contact_messages to anon, authenticated;

-- Para que la API vea las tablas nuevas de inmediato.
notify pgrst, 'reload schema';
