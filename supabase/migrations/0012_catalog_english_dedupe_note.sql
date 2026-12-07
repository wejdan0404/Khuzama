-- 2026-12-07 (owner decision): Arabic/English catalog only.
-- Applied directly to the DB:
--  * retired non-Latin-script names (220) and foreign names with no brand (806)
--  * translated 10,197 foreign names to English; original kept in source_metadata->>'original_name'
--    data: supabase/data/catalog-english-names-2026-12-07.json ("u" = [id, english], "d" = non-care items retired, 227)
--  * retired 1,643 duplicates (same barcode, or same brand+name; kept the row with image/most ingredients)
-- Undo a translation: update products set name = source_metadata->>'original_name' where source_metadata ? 'original_name';
select 1;
