-- Khuzama live quality audit: READ ONLY. No writes, DDL or external requests.
-- Run with a role authorized to read public.products, public.formulas and public.data_sources.
-- Compare these results with the dated reports before modifying anything.
SELECT count(*) AS product_rows,
       count(*) FILTER (WHERE image_url IS NULL OR btrim(image_url)='') AS missing_main_image,
       count(*) FILTER (WHERE ingredient_image_url IS NULL OR btrim(ingredient_image_url)='') AS missing_ingredient_image,
       count(*) FILTER (WHERE image_url IS NOT NULL AND btrim(image_url)<>'' AND
                             (image_attribution IS NULL OR btrim(image_attribution)='')) AS main_image_without_attribution,
       count(*) FILTER (WHERE ingredient_image_url IS NOT NULL AND btrim(ingredient_image_url)<>'' AND
                             (image_license IS NULL OR btrim(image_license)='')) AS ingredient_image_without_license_metadata,
       count(*) FILTER (WHERE product_type_id IS NULL) AS missing_functional_type,
       count(*) FILTER (WHERE category IS NULL OR btrim(category)='') AS missing_category,
       count(*) FILTER (WHERE brand_id IS NULL) AS missing_brand,
       count(*) FILTER (WHERE last_verified_at IS NULL) AS missing_verification_date,
       count(*) FILTER (WHERE verification_status='verified') AS verified_rows
FROM public.products;

-- Group category aliases for review, without changing source values.
SELECT lower(regexp_replace(regexp_replace(btrim(category), '^[a-z]{2}:', '', 'i'), '[ _-]+', ' ', 'g')) AS normalized_category_candidate,
       count(*) AS product_rows,
       count(distinct category) AS distinct_original_labels,
       count(*) FILTER (WHERE product_type_id IS NULL) AS untyped
FROM public.products
WHERE category IS NOT NULL AND btrim(category)<>''
GROUP BY 1 HAVING count(distinct category)>1
ORDER BY product_rows DESC LIMIT 50;

-- Review out-of-scope category candidates, not deletion instructions.
SELECT category, count(*) AS candidate_rows
FROM public.products
WHERE lower(category) IN ('en:perfumes','en:makeup','en:toothpastes','toothpastes','en:mouthwash')
GROUP BY category ORDER BY candidate_rows DESC;

-- Check formulation referential integrity.
SELECT count(*) AS formulas,
       count(*) FILTER (WHERE p.id IS NULL) AS orphan_formulas,
       count(*) FILTER (WHERE f.inci_raw IS NULL OR btrim(f.inci_raw)='') AS empty_inci,
       count(*) FILTER (WHERE f.verification_status='verified') AS verified_formulas
FROM public.formulas f LEFT JOIN public.products p ON p.id=f.product_id;

-- Check exact duplicate barcodes; near-duplicate product names require a separate review.
SELECT count(*) AS repeated_barcode_groups
FROM (SELECT barcode FROM public.products
      WHERE barcode IS NOT NULL AND btrim(barcode)<>''
      GROUP BY barcode HAVING count(*)>1) duplicates;
