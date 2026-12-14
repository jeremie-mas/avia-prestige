-- ============================================================
--  Avia Prestige : base de contenus pour la page /admin
--  À coller dans Supabase → SQL Editor → New query → Run.
--  AVANT de lancer : remplacez ton-email@exemple.com (en bas)
--  par l'adresse du compte admin créé dans Authentication → Users.
-- ============================================================

-- 1. Contenus du site : une ligne par section (general, hero, faq, articles…)
create table if not exists public.contenus (
  cle        text primary key,
  valeur     jsonb not null,
  maj        timestamptz not null default now(),
  maj_par    text
);

-- 2. Liste des personnes autorisées à modifier le site
create table if not exists public.admins (
  email text primary key
);

create or replace function public.est_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 3. Sécurité : tout le monde peut lire, seuls les admins écrivent
alter table public.contenus enable row level security;
alter table public.admins   enable row level security;

drop policy if exists "lecture publique" on public.contenus;
create policy "lecture publique" on public.contenus for select using (true);

drop policy if exists "ecriture admin" on public.contenus;
create policy "ecriture admin" on public.contenus for all to authenticated
  using (public.est_admin()) with check (public.est_admin());

drop policy if exists "admin se voit" on public.admins;
create policy "admin se voit" on public.admins for select to authenticated
  using (lower(email) = lower(auth.jwt() ->> 'email'));

-- 4. Stockage des photos : dossier public « medias »
insert into storage.buckets (id, name, public)
values ('medias', 'medias', true)
on conflict (id) do update set public = true;

drop policy if exists "medias lecture" on storage.objects;
create policy "medias lecture" on storage.objects for select
  using (bucket_id = 'medias');

drop policy if exists "medias ajout admin" on storage.objects;
create policy "medias ajout admin" on storage.objects for insert to authenticated
  with check (bucket_id = 'medias' and public.est_admin());

drop policy if exists "medias modif admin" on storage.objects;
create policy "medias modif admin" on storage.objects for update to authenticated
  using (bucket_id = 'medias' and public.est_admin());

drop policy if exists "medias suppression admin" on storage.objects;
create policy "medias suppression admin" on storage.objects for delete to authenticated
  using (bucket_id = 'medias' and public.est_admin());

-- 5. Votre compte admin (à remplacer par votre adresse)
insert into public.admins (email) values ('ton-email@exemple.com')
on conflict do nothing;
