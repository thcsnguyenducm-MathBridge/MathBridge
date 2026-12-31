-- MathBridge Tân Thành: Supabase starter schema
-- Run only in the Supabase SQL editor for the school's own project.
-- Authentication users are managed by Supabase Auth; never store passwords here.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'student' check (role in ('student','teacher','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  grade smallint not null check (grade between 6 and 9),
  lesson_number smallint not null check (lesson_number > 0),
  status text not null default 'completed' check (status in ('in_progress','completed')),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, grade, lesson_number)
);

create table if not exists public.quiz_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  grade smallint not null check (grade between 6 and 9),
  lesson_number smallint,
  score numeric(5,2) not null check (score between 0 and 100),
  total_questions integer not null check (total_questions > 0),
  correct_answers integer not null check (correct_answers between 0 and total_questions),
  attempted_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;

-- A signed-in user can read and update only their own profile and learning records.
create policy "profiles_read_own" on public.profiles
  for select to authenticated using (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "progress_read_own" on public.lesson_progress
  for select to authenticated using (user_id = auth.uid());
create policy "progress_insert_own" on public.lesson_progress
  for insert to authenticated with check (user_id = auth.uid());
create policy "progress_update_own" on public.lesson_progress
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "quiz_read_own" on public.quiz_attempts
  for select to authenticated using (user_id = auth.uid());
create policy "quiz_insert_own" on public.quiz_attempts
  for insert to authenticated with check (user_id = auth.uid());

-- Intentionally no public/anonymous access and no client-side service-role key.
