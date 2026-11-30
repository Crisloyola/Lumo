-- Tablas que usa la web de Lumo. Ejecuta este archivo en Supabase > SQL Editor.
-- La web solo puede INSERTAR (rol anon). Nadie puede leer estos datos con la
-- clave pública; revísalos desde el panel de Supabase o con la service_role.

-- 1. Acceso anticipado / testers de Google Play
create table if not exists public.waitlist (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  email         text not null check (char_length(email) between 5 and 254),
  business_type text check (char_length(business_type) <= 40),
  constraint waitlist_email_unique unique (email)
);

-- 2. Solicitudes de eliminación de cuenta (requisito de Google Play)
create table if not exists public.deletion_requests (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email      text not null check (char_length(email) between 5 and 254),
  reason     text check (char_length(reason) <= 1000),
  status     text not null default 'pendiente' check (status in ('pendiente', 'completada', 'rechazada')),
  done_at    timestamptz
);

-- 3. Libro de Reclamaciones virtual (Código de Protección y Defensa del Consumidor)
create table if not exists public.complaints (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  code             text not null unique,
  kind             text not null check (kind in ('reclamo', 'queja')),
  full_name        text not null check (char_length(full_name) <= 120),
  doc_type         text not null check (doc_type in ('DNI', 'CE', 'Pasaporte', 'RUC')),
  doc_number       text not null check (char_length(doc_number) <= 20),
  address          text not null check (char_length(address) <= 200),
  phone            text check (char_length(phone) <= 20),
  email            text not null check (char_length(email) <= 254),
  guardian         text check (char_length(guardian) <= 120),
  item_type        text not null check (item_type in ('producto', 'servicio')),
  item_description text not null check (char_length(item_description) <= 300),
  amount           numeric(10, 2),
  detail           text not null check (char_length(detail) <= 3000),
  request          text not null check (char_length(request) <= 2000),
  response         text,
  responded_at     timestamptz
);

alter table public.waitlist          enable row level security;
alter table public.deletion_requests enable row level security;
alter table public.complaints        enable row level security;

drop policy if exists "web inserta waitlist" on public.waitlist;
create policy "web inserta waitlist" on public.waitlist
  for insert to anon with check (true);

drop policy if exists "web inserta deletion" on public.deletion_requests;
create policy "web inserta deletion" on public.deletion_requests
  for insert to anon with check (status = 'pendiente' and done_at is null);

drop policy if exists "web inserta reclamo" on public.complaints;
create policy "web inserta reclamo" on public.complaints
  for insert to anon with check (response is null and responded_at is null);

grant insert on public.waitlist, public.deletion_requests, public.complaints to anon;
