-- قرار المالك 2026-12-07: إخفاء كل منتج فيه حليب الحمار من الكتالوج (37 منتجًا عند التطبيق).
update public.products p
set visibility = 'retired',
    notes = trim(coalesce(p.notes,'') || ' [2026-12-07] retired: contains donkey milk (owner decision)'),
    updated_at = now()
where p.visibility = 'published' and (
  p.name ~* '(donkey|[âa]nesse|d.asina|eselsmilch|ezelinnenmelk|leche de burra|حليب الحمار|حليب حمار|asses?.? milk|equus asinus)'
  or array_to_string(p.ingredients_tags,' ') ~* '(donkey|[âa]nesse|asina|eselsmilch|ezelinnenmelk|equus-asinus|ass-milk)'
);
