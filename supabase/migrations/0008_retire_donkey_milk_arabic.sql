-- 2026-12-07: الاسم العربي «غسول حليب الحمار» فيه علامات اتجاه مخفية (U+200F) فما التقطه 0007.
update public.products set visibility='retired',
  notes=trim(coalesce(notes,'')||' [2026-12-07] retired: contains donkey milk (owner decision)'), updated_at=now()
where visibility='published' and regexp_replace(name, '[‎‏​-‍⁦-⁩؜]', '', 'g')
  ~* '(حليب\s*ال?حمار|حمير|حمارة|lait\s*d.?\s*[âa]nesse|donkey|leche\s*de\s*burra|latte\s*d.?\s*asina|eselsmilch|ezelinnenmelk)';
