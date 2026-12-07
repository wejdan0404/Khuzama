-- بحث الكتالوج للتطبيق: سجلات منشورة فقط، 20 نتيجة كحد أقصى، مع اسم العلامة (جدول العلامات مقفول للقراءة العامة).
create or replace function public.khuzama_catalog_search(q text default null, bc text default null, lim int default 20)
returns table (id uuid, name text, brand text, domain text, category text, barcode text, ingredients text[], source text, source_url text, verification text)
language sql stable security definer set search_path = public as $$
  select p.id, p.name, b.name, p.domain, p.category, p.barcode, p.ingredients_tags, s.name, p.source_url, p.verification_status
  from products p
  left join brands b on b.id = p.brand_id
  left join data_sources s on s.id = p.source_id
  where p.visibility = 'published'
    and (
      (bc is not null and p.barcode = regexp_replace(bc, '\D', '', 'g'))
      or (bc is null and length(trim(coalesce(q,''))) >= 2
          and (p.name ilike '%' || trim(q) || '%' or b.name ilike '%' || trim(q) || '%'))
    )
  order by (cardinality(p.ingredients_tags) > 0) desc, length(p.name)
  limit least(greatest(coalesce(lim,20),1),20);
$$;
revoke all on function public.khuzama_catalog_search(text,text,int) from public;
grant execute on function public.khuzama_catalog_search(text,text,int) to anon, authenticated;

create extension if not exists pg_trgm with schema extensions;
create index if not exists products_name_trgm on public.products using gin (name extensions.gin_trgm_ops);
create index if not exists brands_name_trgm on public.brands using gin (name extensions.gin_trgm_ops);
create index if not exists products_barcode_idx on public.products (barcode);
