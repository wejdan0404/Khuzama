-- مقترح (غير مطبَّق على الإنتاج): بحث الكتالوج مع فلتر القسم على الخادم وترتيب ثابت.
-- لماذا: 0006 يقطع المطابقات عند 300 قبل استبعاد غير المنشور وبلا ترتيب، ثم يرجع 20،
-- والواجهة تطبّق فلتر الوجه/الشعر/الجسم على هذه الـ20 فقط. مثال (9 ديسمبر 2026، استعلام قراءة فقط):
-- 26,399 منتجًا منشورًا؛ «cream» يطابق 3,067 منشورًا ويرجع منها 20.
-- التطبيق: دالة جديدة باسم مختلف حتى لا يتعطل التطبيق المنشور؛ الواجهة تنتقل لها بعد تطبيقها.
create or replace function public.khuzama_catalog_search_v2(q text default null, dom text default null, lim int default 20, off int default 0)
returns table (id uuid, name text, brand text, domain text, category text, barcode text, ingredients text[], source text, source_url text, verification text)
language sql stable security definer set search_path = public, extensions as $$
  with pat as (select '%' || trim(coalesce(q,'')) || '%' as p, trim(coalesce(q,'')) as t),
  hits as (
    (select p.id from products p, pat where length(pat.t) >= 2 and p.visibility = 'published'
       and (dom is null or p.domain = dom) and p.name ilike pat.p limit 2000)
    union
    (select p.id from products p join brands b on b.id = p.brand_id, pat where length(pat.t) >= 2 and p.visibility = 'published'
       and (dom is null or p.domain = dom) and b.name ilike pat.p limit 2000)
  )
  select p.id, p.name, b.name, p.domain, p.category, p.barcode, p.ingredients_tags, s.name, p.source_url, p.verification_status
  from hits h
  join products p on p.id = h.id
  left join brands b on b.id = p.brand_id
  left join data_sources s on s.id = p.source_id, pat
  order by (p.name ilike pat.t || '%') desc, (cardinality(p.ingredients_tags) > 0) desc, length(p.name), p.id
  limit least(greatest(coalesce(lim,20),1),50) offset greatest(coalesce(off,0),0);
$$;
revoke all on function public.khuzama_catalog_search_v2(text,text,int,int) from public;
grant execute on function public.khuzama_catalog_search_v2(text,text,int,int) to anon, authenticated;
