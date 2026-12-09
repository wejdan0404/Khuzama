-- تراجع عن 0008: يرجّع المنتجات المصنّفة بالاسم لحالتها قبل التصنيف
update public.products p
set product_type_id = b.product_type_id,
    product_type_classification_status = b.product_type_classification_status,
    product_type_classification_basis = b.product_type_classification_basis
from khz_backup.products_type_20261209 b
where p.id = b.id and p.product_type_classification_basis = 'name_rule';
