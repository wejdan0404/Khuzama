-- طُبِّق على arqoyakjeadkaufhwzim في 2026-12-08 باسم block_prohibited_products (بموافقة في المحادثة)، واجتاز اختبار سجلات test ثم حُذفت.
-- مانع منتجات الحمار والخنزير: أي منتج مطابق يدخل أو يُعدَّل يُجبر على 'retired' (لا يظهر في التطبيق).
-- لا يوقف دفعات الاستيراد ولا يحذف. الحدّ: يعتمد على الاسم والماركة والمكوّنات المسجّلة فقط؛
-- لا يكشف كولاجين أو جيلاتين مجهول المصدر، ولا «pig» وحدها (بسبب أسماء مثل Peppa Pig).

create or replace function public.khuzama_is_prohibited(t text)
returns boolean language sql immutable set search_path = '' as $$
  select coalesce(t, '') operator(pg_catalog.~*) '(\mdonkey|donkeys|\m[âa]nesse\M|lait d.[âa]ne\M|latte d.asina|equus[ _-]asinus|eselsmilch|eselmilch|ezelinn?enmelk|leche de burra|leite de burra|e[sş]ek s[üu]t|\masses.? milk|حليب (ال)?(حمار|حمير|اتان|أتان)|\mporcine|\mpork\M|\mlard\M|suillus|sus[ _-]scrofa|schweine(fett|schmalz)|manos de cerdo|grasa de cerdo|\mcochon\M|خنزير)'
$$;

create or replace function public.khuzama_block_product()
returns trigger language plpgsql set search_path = '' as $$
declare brand text;
begin
  select b.name into brand from public.brands b where b.id = new.brand_id;
  if public.khuzama_is_prohibited(concat_ws(' ', new.name, new.name_ar, brand, pg_catalog.array_to_string(new.ingredients_tags, ' '))) then
    new.visibility := 'retired';
    if coalesce(new.notes, '') not like '%[blocked: prohibited]%' then
      new.notes := concat_ws(' ', new.notes, '[blocked: prohibited]');
    end if;
  elsif coalesce(new.notes, '') like '%[blocked: prohibited]%' then
    new.visibility := 'retired';  -- منع بسبب المكوّنات: لا يُعاد نشره إلا بإزالة الوسم يدوياً
  end if;
  return new;
end $$;

create or replace function public.khuzama_block_formula()
returns trigger language plpgsql set search_path = '' as $$
begin
  if public.khuzama_is_prohibited(new.inci_raw) then
    update public.products
       set visibility = 'retired',
           notes = case when coalesce(notes, '') like '%[blocked: prohibited]%' then notes
                        else concat_ws(' ', notes, '[blocked: prohibited]') end
     where id = new.product_id;
  end if;
  return new;
end $$;

drop trigger if exists khuzama_block_product on public.products;
create trigger khuzama_block_product before insert or update on public.products
  for each row execute function public.khuzama_block_product();

drop trigger if exists khuzama_block_formula on public.formulas;
create trigger khuzama_block_formula after insert or update of inci_raw on public.formulas
  for each row execute function public.khuzama_block_formula();

-- التراجع:
--   drop trigger khuzama_block_product on public.products;
--   drop trigger khuzama_block_formula on public.formulas;
--   drop function public.khuzama_block_product(), public.khuzama_block_formula(), public.khuzama_is_prohibited(text);
