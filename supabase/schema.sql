create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  home text not null,
  away text not null,
  home_flag text,
  away_flag text,
  kickoff timestamptz not null,
  close_at timestamptz not null,
  home_score int,
  away_score int,
  winner_name text,
  winner_apartment text,
  created_at timestamptz default now()
);
create table if not exists predictions (
  id uuid primary key default gen_random_uuid(),
  match_id uuid references matches(id) on delete cascade,
  full_name text not null,
  phone text not null,
  apartment text not null,
  home_score int not null,
  away_score int not null,
  created_at timestamptz default now(),
  unique(match_id, phone, apartment)
);
