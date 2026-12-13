create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 3 and 30),
  avatar_url text,
  bio text check (char_length(bio) <= 280),
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.creations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  description text check (char_length(description) <= 1000),
  creation_type text not null,
  content jsonb not null default '{}'::jsonb,
  image_url text,
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  creation_id uuid not null references public.creations(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, creation_id)
);

create table public.reactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  creation_id uuid not null references public.creations(id) on delete cascade,
  reaction_type text not null check (reaction_type in ('love', 'sparkle', 'joy')),
  created_at timestamptz not null default now(),
  unique(user_id, creation_id, reaction_type)
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  creation_id uuid not null references public.creations(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 500),
  status text not null default 'visible' check (status in ('visible', 'hidden', 'removed')),
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  creation_id uuid references public.creations(id) on delete cascade,
  comment_id uuid references public.comments(id) on delete cascade,
  reason text not null check (char_length(reason) between 1 and 500),
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'resolved')),
  created_at timestamptz not null default now(),
  check ((creation_id is not null) <> (comment_id is not null))
);

create table public.user_houses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  house_data jsonb not null default '{}'::jsonb,
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  stars integer not null default 0 check (stars >= 0),
  unlocked_items jsonb not null default '[]'::jsonb,
  completed_missions jsonb not null default '[]'::jsonb,
  discovered_surprises jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create table public.user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  language text not null default 'fr' check (language in ('fr', 'en')),
  sound_enabled boolean not null default false,
  snow_intensity text not null default 'medium' check (snow_intensity in ('off', 'light', 'medium', 'heavy')),
  graphics_quality text not null default 'medium' check (graphics_quality in ('low', 'medium', 'high')),
  reduced_motion boolean not null default false,
  show_lynx boolean not null default true,
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create table public.advent_calendar (
  id uuid primary key default gen_random_uuid(),
  day_number integer not null unique check (day_number between 1 and 24),
  title text not null,
  surprise_type text not null,
  surprise_content jsonb not null,
  available_date date not null
);

create table public.admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.profiles(id),
  action text not null,
  target_type text not null,
  target_id uuid,
  created_at timestamptz not null default now()
);

create index creations_visibility_idx on public.creations(visibility, created_at desc);
create index comments_creation_idx on public.comments(creation_id, created_at desc);
create index reports_status_idx on public.reports(status, created_at desc);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$ select exists (
  select 1 from public.profiles
  where id = auth.uid() and is_admin = true
) $$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(nullif(split_part(new.email, '@', 1), ''), 'user_' || substr(new.id::text, 1, 8))
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.creations enable row level security;
alter table public.favorites enable row level security;
alter table public.reactions enable row level security;
alter table public.comments enable row level security;
alter table public.reports enable row level security;
alter table public.user_houses enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_preferences enable row level security;
alter table public.advent_calendar enable row level security;
alter table public.admin_logs enable row level security;

create policy "Public profiles are readable"
on public.profiles for select using (true);

create policy "Users update their own profile"
on public.profiles for update using (id = auth.uid())
with check (id = auth.uid() and is_admin = false);

create policy "Public creations are readable"
on public.creations for select using (visibility = 'public' or user_id = auth.uid() or public.is_admin());

create policy "Users create their own creations"
on public.creations for insert with check (user_id = auth.uid());

create policy "Users update their own creations"
on public.creations for update using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users delete their own creations"
on public.creations for delete using (user_id = auth.uid() or public.is_admin());

create policy "Favorites are private"
on public.favorites for all using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Reactions are readable"
on public.reactions for select using (true);

create policy "Users manage their reactions"
on public.reactions for insert with check (user_id = auth.uid());

create policy "Users delete their reactions"
on public.reactions for delete using (user_id = auth.uid());

create policy "Visible comments are readable"
on public.comments for select using (status = 'visible' or user_id = auth.uid() or public.is_admin());

create policy "Users create comments"
on public.comments for insert with check (user_id = auth.uid());

create policy "Users delete their comments"
on public.comments for delete using (user_id = auth.uid() or public.is_admin());

create policy "Users create reports"
on public.reports for insert with check (reporter_id = auth.uid());

create policy "Users read their reports"
on public.reports for select using (reporter_id = auth.uid() or public.is_admin());

create policy "Admins manage reports"
on public.reports for update using (public.is_admin())
with check (public.is_admin());

create policy "Users manage their house"
on public.user_houses for all using (user_id = auth.uid() or (visibility = 'public'))
with check (user_id = auth.uid());

create policy "Users manage their progress"
on public.user_progress for all using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users manage their preferences"
on public.user_preferences for all using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Advent calendar is readable"
on public.advent_calendar for select using (true);

create policy "Admins read admin logs"
on public.admin_logs for select using (public.is_admin());

create policy "Admins create admin logs"
on public.admin_logs for insert with check (admin_id = auth.uid() and public.is_admin());
