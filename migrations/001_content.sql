create table if not exists site_documents (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists demo_requests (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  contact_name text not null,
  phone text not null,
  email text not null default '',
  industry text not null default '',
  message text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists demo_requests_created_at_idx on demo_requests (created_at desc);
