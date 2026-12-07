-- 2026-12-07: منتجات حليب الحمار اللي الإشارة فيها في اسم الماركة (Bell'Anesse، savon au lait d'ânesse) — 4 منتجات.
update public.products p set visibility='retired',
  notes=trim(coalesce(p.notes,'')||' [2026-12-07] retired: donkey milk (brand) (owner decision)'), updated_at=now()
from public.brands b where b.id=p.brand_id and p.visibility='published' and b.name ~* '(anesse|donkey|asina|burra|حمار)';
