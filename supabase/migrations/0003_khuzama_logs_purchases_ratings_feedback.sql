-- خُزامى: السجلات والمشتريات والتقييمات والملاحظات. كل جدول لصاحبه فقط.

-- سجل تعليم الخطوات: صف لكل (خطوة، فترة، يوم)
create table if not exists public.khuzama_step_logs (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  step_key text not null,
  done boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, day, step_key)
);

-- قائمة المشتريات
create table if not exists public.khuzama_purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  catalog_product_ref text,
  label text not null check (char_length(label) <= 200),
  bought boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- تقييم المستخدمة الشخصي لمنتج (لا يُعرض لغيرها ولا يُجمَّع)
create table if not exists public.khuzama_ratings (
  user_id uuid not null references auth.users(id) on delete cascade,
  catalog_product_ref text not null,
  verdict text not null check (verdict in ('good', 'ok', 'bad')),
  note text check (char_length(note) <= 500),
  updated_at timestamptz not null default now(),
  primary key (user_id, catalog_product_ref)
);

-- الملاحظات: الضيفة والمسجّلة يرسلان، ولا أحد يقرأ من الواجهة إلا صاحبتها
create table if not exists public.khuzama_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  category text not null check (category in ('problem', 'idea', 'content', 'other')),
  body text not null check (char_length(body) between 1 and 500),
  app_version text check (char_length(app_version) <= 40),
  device text check (char_length(device) <= 200),
  created_at timestamptz not null default now()
);

alter table public.khuzama_step_logs enable row level security;
alter table public.khuzama_purchases enable row level security;
alter table public.khuzama_ratings enable row level security;
alter table public.khuzama_feedback enable row level security;

create policy "own logs" on public.khuzama_step_logs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own purchases" on public.khuzama_purchases for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own ratings" on public.khuzama_ratings for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- الملاحظات: إدراج فقط. المسجّلة تربطها بحسابها، والضيفة بلا معرّف.
create policy "send feedback as user" on public.khuzama_feedback for insert to authenticated
  with check (user_id = auth.uid() or user_id is null);
create policy "send feedback as guest" on public.khuzama_feedback for insert to anon
  with check (user_id is null);
create policy "read own feedback" on public.khuzama_feedback for select to authenticated
  using (user_id = auth.uid());

revoke all on public.khuzama_step_logs, public.khuzama_purchases, public.khuzama_ratings from anon;
revoke all on public.khuzama_feedback from anon;
grant insert on public.khuzama_feedback to anon;
grant select, insert on public.khuzama_feedback to authenticated;
revoke update, delete on public.khuzama_feedback from authenticated;
