create table if not exists media_files (
  id uuid primary key default gen_random_uuid(),
  slot text not null,
  mime text not null,
  width integer not null,
  height integer not null,
  bytes bytea not null,
  created_at timestamptz not null default now()
);

create index if not exists media_files_slot_idx on media_files (slot, created_at desc);

create table if not exists form_challenges (
  id uuid primary key default gen_random_uuid(),
  answer_hash text not null,
  expires_at timestamptz not null
);

create table if not exists form_events (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  ok boolean not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists form_events_created_at_idx on form_events (created_at desc);

create table if not exists form_limits (
  bucket text primary key,
  hits integer not null default 0,
  window_started_at timestamptz not null default now()
);

alter table demo_requests add column if not exists kind text not null default 'demo';
alter table demo_requests add column if not exists notify_status text not null default 'skipped';
alter table demo_requests add column if not exists download_token text not null default '';
