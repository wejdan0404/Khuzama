-- تصنيف نوع المنتج من اسمه (9 ديسمبر 2026)
-- يلمس فقط المنتجات المنشورة اللي ما لها نوع. الحالة 'suggested' والأساس 'name_rule' حتى تنعرف وتنراجع.
-- قبل التطبيق (قراءة فقط): 4,887 من 26,399 منشور لها نوع. القاعدة تصنّف ~11,000 تقريبًا (شامبو 2,241، مزيل عرق 1,034، مرطب 963، غسول جسم 962، بلسم 723، غسول وجه 634، واقي شمس 565، سيروم 539 …).
-- تُحفظ نسخة احتياطية في khz_backup.products_type_20261209، والتراجع في 0008_rollback.sql.

alter table public.products drop constraint products_product_type_classification_basis_check;
alter table public.products add constraint products_product_type_classification_basis_check
  check (product_type_classification_basis = any (array['source_category_exact','manual_review','name_rule']));

create schema if not exists khz_backup;
revoke all on schema khz_backup from anon, authenticated;

create table khz_backup.products_type_20261209 as
select id, product_type_id, product_type_classification_status, product_type_classification_basis
from public.products where visibility = 'published' and product_type_id is null;

with c as (
select p.id, case
 when p.name ~* 'micellar' then 'micellar_water'
 when p.name ~* 'make ?up remover|démaquillant' then 'makeup_remover'
 when p.name ~* 'lip ?balm|baume (à|a) l[eè]vres|lip care' then 'lip_balm'
 when p.name ~* 'deodorant|d[ée]odorant|anti-?perspirant|antitranspirant|\mdeo\M' then 'deodorant'
 when p.name ~* 'dry shampoo' then 'shampoo'
 when p.name ~* 'anti-?dandruff.*shampoo|shampoo.*anti-?dandruff' then 'medicated_shampoo'
 when p.name ~* 'shampoo|shampooing|champ[uú]' then 'shampoo'
 when p.name ~* 'conditioner|apr[eè]s-?shampooing|balsam' then 'conditioner'
 when p.name ~* 'hair ?mask|masque cheveux|haarmaske' then 'hair_mask'
 when p.name ~* 'hair ?oil|huile cheveux' then 'hair_oil'
 when p.name ~* 'hair ?serum' then 'hair_serum'
 when p.name ~* 'hair ?spray|hairspray|laque' then 'hair_spray'
 when p.name ~* 'hair ?gel|styling gel' then 'hair_gel'
 when p.name ~* 'mousse' and p.domain='hair' then 'hair_mousse'
 when p.name ~* 'leave-?in' then 'leave_in'
 when p.name ~* 'hand ?wash|hand ?soap|savon mains' then 'hand_wash'
 when p.name ~* 'body ?wash|shower ?gel|shower ?cream|gel douche|douche|duschgel|bath ?foam' then 'body_cleanser'
 when p.name ~* 'face ?wash|facial ?wash|facial ?cleanser|face ?cleanser|cleansing ?(gel|foam|milk|oil|balm)|foaming ?cleanser|\mcleanser\M|nettoyant' then 'cleanser'
 when p.name ~* 'body ?scrub|body ?exfoliat' then 'body_exfoliant'
 when p.name ~* 'scrub|exfoliat|peeling|gommage' then 'exfoliant'
 when p.name ~* 'lip' then null
 when p.name ~* 'sunscreen|sun ?cream|sun ?lotion|sun ?block|sunblock|\mspf\M|solaire|sonnenschutz|protector solar' then 'sunscreen'
 when p.name ~* 'hand ?cream|cr[eè]me mains|handcreme' then 'hand_cream'
 when p.name ~* 'foot ?cream|cr[eè]me pieds' then 'foot_cream'
 when p.name ~* 'body ?butter' then 'body_butter'
 when p.name ~* 'body ?oil|huile corps' then 'body_oil'
 when p.name ~* 'body ?lotion|lait corps|bodylotion' then 'body_lotion'
 when p.name ~* 'body ?cream|cr[eè]me corps|bodycreme' then 'body_cream'
 when p.name ~* 'eye ?cream|contour des yeux|eye ?contour' then 'eye_cream'
 when p.name ~* 'eye ?gel' then 'eye_gel'
 when p.name ~* 'serum|s[ée]rum' then 'serum'
 when p.name ~* 'toner|tonique|\mtonic\M' then 'toner'
 when p.name ~* 'essence' then 'essence'
 when p.name ~* 'sheet ?mask|face ?mask|clay ?mask|masque visage|\mmask\M' then 'mask'
 when p.name ~* 'moisturi[sz]|day ?cream|night ?cream|face ?cream|cr[eè]me (de )?(jour|nuit|visage)|hydrating cream' then 'moisturizer'
 end as slug
from public.products p where p.visibility = 'published' and p.product_type_id is null)
update public.products p
set product_type_id = t.id,
    product_type_classification_status = 'suggested',
    product_type_classification_basis = 'name_rule'
from c join public.product_types t on t.slug = c.slug
where p.id = c.id and c.slug is not null;

-- للتأكد بعد التشغيل:
-- select count(*) from public.products where product_type_classification_basis = 'name_rule';
