-- إعادة كتابة البحث ليستخدم فهارس النص (كان يتجاوز مهلة الاستعلام أحيانًا للمستخدمين غير المسجّلين).
create or replace function public.khuzama_catalog_search(q text default null, bc text default null, lim int default 20)
returns table (id uuid, name text, brand text, domain text, category text, barcode text, ingredients text[], source text, source_url text, verification text)
language sql stable security definer set search_path = public, extensions as $$
  with pat as (select '%' || trim(coalesce(q,'')) || '%' as p),
  hits as (
    select p.id from products p where bc is not null and p.barcode = regexp_replace(bc, '\D', '', 'g')
    union
    (select p.id from products p, pat where bc is null and length(trim(coalesce(q,''))) >= 2 and p.name ilike pat.p limit 300)
    union
    (select p.id from products p join brands b on b.id = p.brand_id, pat where bc is null and length(trim(coalesce(q,''))) >= 2 and b.name ilike pat.p limit 300)
  )
  select p.id, p.name, b.name, p.domain, p.category, p.barcode, p.ingredients_tags, s.name, p.source_url, p.verification_status
  from hits h
  join products p on p.id = h.id
  left join brands b on b.id = p.brand_id
  left join data_sources s on s.id = p.source_id
  where p.visibility = 'published'
  order by (cardinality(p.ingredients_tags) > 0) desc, length(p.name)
  limit least(greatest(coalesce(lim,20),1),20);
$$;
revoke all on function public.khuzama_catalog_search(text,text,int) from public;
grant execute on function public.khuzama_catalog_search(text,text,int) to anon, authenticated;
