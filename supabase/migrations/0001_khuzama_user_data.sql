-- خُزامى: بيانات المستخدم المسجّل فقط.
-- المشروع نفسه (arqoyakjeadkaufhwzim) فيه جداول الكتالوج (products, formulas, ...).
-- لذلك كل جداول التطبيق تبدأ بـ khuzama_ حتى لا تتعارض مع الكتالوج.
-- الضيف لا تُرسل بياناته هنا أبداً: تبقى على جهازه.

-- 1) الملف الشخصي: صف واحد لكل حساب
create table if not exists public.khuzama_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2) إجابات العناية: مفتاح لكل سؤال، القيمة JSON
--    تحتوي على بيانات قد تُعدّ صحية، لذلك لا تُقرأ إلا بصاحبها.
create table if not exists public.khuzama_answers (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_key text not null,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_key)
);

-- 3) الروتين: صف واحد لكل مستخدم (البيانات كاملة في JSON)
create table if not exists public.khuzama_routines (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4) منتجاتي: يشير إلى منتج من الكتالوج بمعرّفه النصي
--    لا توجد علاقة مفتاح أجنبي لأن معرّفات الكتالوج قد لا تكون UUID بالضرورة.
create table if not exists public.khuzama_my_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  catalog_product_ref text not null,
  status text not null default 'owned'
    check (status in ('owned', 'opened', 'finished', 'out')),
  added_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, catalog_product_ref)
);

-- 5) الموافقات: كل موافقة لها نوع ونسخة من النص الذي وافق عليه المستخدم
create table if not exists public.khuzama_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('store_answers', 'terms', 'privacy')),
  policy_version text not null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz
);

-- ============ الموافقة الفعّالة ============
-- تعيد true إذا كانت آخر موافقة من هذا النوع للمستخدم الحالي غير مسحوبة.
create or replace function public.khuzama_has_consent(p_kind text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select c.revoked_at is null
       from public.khuzama_consents c
      where c.user_id = auth.uid() and c.kind = p_kind
      order by c.granted_at desc
      limit 1),
    false
  );
$$;

revoke all on function public.khuzama_has_consent(text) from public, anon;
grant execute on function public.khuzama_has_consent(text) to authenticated;

-- ============ الصلاحيات (RLS) ============
alter table public.khuzama_profiles enable row level security;
alter table public.khuzama_answers enable row level security;
alter table public.khuzama_routines enable row level security;
alter table public.khuzama_my_products enable row level security;
alter table public.khuzama_consents enable row level security;

-- كل مستخدم يقرأ ويكتب صفوفه فقط
create policy "own profile" on public.khuzama_profiles
  for all using (id = auth.uid()) with check (id = auth.uid());

-- الإجابات: القراءة والحذف للصاحب، والكتابة فقط بموافقة فعّالة على حفظ الإجابات
create policy "read own answers" on public.khuzama_answers
  for select using (user_id = auth.uid());

create policy "delete own answers" on public.khuzama_answers
  for delete using (user_id = auth.uid());

create policy "insert answers with consent" on public.khuzama_answers
  for insert with check (user_id = auth.uid() and public.khuzama_has_consent('store_answers'));

create policy "update answers with consent" on public.khuzama_answers
  for update using (user_id = auth.uid())
  with check (user_id = auth.uid() and public.khuzama_has_consent('store_answers'));

create policy "own routine" on public.khuzama_routines
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "own products" on public.khuzama_my_products
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "own consents" on public.khuzama_consents
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- لا صلاحيات للمجهولين على جداول المستخدم
revoke all on public.khuzama_profiles, public.khuzama_answers,
  public.khuzama_routines, public.khuzama_my_products,
  public.khuzama_consents from anon;

-- ============ حذف الحساب ============
-- يُستدعى من التطبيق بعد تأكيد برمز. يحذف بيانات المستخدم وحسابه.
-- الجداول تُحذف بالتتابع عبر on delete cascade من auth.users.
create or replace function public.khuzama_delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.khuzama_delete_my_account() from public, anon;
grant execute on function public.khuzama_delete_my_account() to authenticated;
