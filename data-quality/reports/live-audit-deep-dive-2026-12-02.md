# Khuzama — second live read-only audit, 2026-12-02

Connected Supabase project: `arqoyakjeadkaufhwzim`. This report supplements `live-audit-2026-12-02.md`. Only SELECT statements; no production writes.

## Source concentration
- 31,130 of 31,179 products (99.84%) have source ID `1d06d33e-4e85-40bd-82d3-9790f29f31bd`.
- That ID resolves to **Open Beauty Facts** in `public.data_sources`; the database records ODbL/DbCL data licenses and CC BY-SA image rights *where specified*. The metadata is not independent evidence that every image is licensed or attributable.

## Taxonomy review candidates
- `en:perfumes`: 625
- `en:makeup`: 473
- `en:toothpastes`: 283
- Total 1,381 rows bearing these category values. Treat as review candidates, not delete/hide commands.
- `category IS NULL`: 9,996 and all 9,996 currently have no `product_type_id`.
- `en:cosmetic-products`: 1,917 and all untyped.
- `en:open-beauty-facts`: 1,274 and all untyped.
- `nl:Verzorging`: 1,034 and all untyped.
- `en:shampoos`: 534 and all typed.
- `Shampoos`: 514, 19 untyped. Inconsistent category labeling warrants alias normalization, not blind overwrites.

## Formulations
- 14,672 `public.formulas` rows.
- All 14,672 have nonblank `inci_raw`.
- 14,672 distinct product IDs (one formula row per linked product in current data).
- Zero formulas with `verification_status='verified'`.
- **Zero orphan formulas** from a left join on `public.products.id`.
- 6,766 formulas with `reference_image_url` (presence only).

## Source audits
- 1,641 `public.product_source_audits` rows; their `product_id` is text.
- Zero of those product IDs match UUID string shape. Do not join directly to `public.products.id::text` or assume missing foreign keys; inspect source-specific ID semantics first.

## Priorities
1. Resolve 25,897 missing functional types through reviewed taxonomy aliases and source evidence.
2. Review 1,381 potentially out-of-scope categories before app publication.
3. Audit Open Beauty Facts licensing, attribution and image URL reachability separately.
4. Validate ingredient links and provenance before changing verification status.
5. Add reproducible SQL and a reviewed execution environment for Python checks.

All findings are read-only and do not certify images, ingredients or product identity.
