-- Supabase SQL Editor-la idha run pannanum (oru vaati mattum)
create table if not exists public.app_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;

create policy "own state select" on public.app_state
  for select using (auth.uid() = user_id);
create policy "own state insert" on public.app_state
  for insert with check (auth.uid() = user_id);
create policy "own state update" on public.app_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own state delete" on public.app_state
  for delete using (auth.uid() = user_id);

-- Realtime sync-ku
alter publication supabase_realtime add table public.app_state;

-- Live price table: Groww Cloud script ezhudhum, website padikkum
create table if not exists public.live_prices (
  symbol text primary key,
  price numeric not null,
  updated_at timestamptz not null default now()
);

alter table public.live_prices enable row level security;

create policy "live prices public read" on public.live_prices
  for select using (true);

alter publication supabase_realtime add table public.live_prices;
