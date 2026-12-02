# Khuzama — live read-only quality audit (2026-12-02)

Source: Supabase project `arqoyakjeadkaufhwzim`, `public.products`, `public.formulas`, `public.product_source_audits`, `khuzama_pipeline.jobs`. Direct SELECT queries executed in connected Supabase. No writes performed.

## Findings

| Check | Count |
|---|---:|
| Product rows | 31,179 |
| Main image missing | 5,362 |
| Functional product type missing | 25,897 |
| Category missing | 9,996 |
| Brand ID missing | 5,614 |
| Barcode missing | 33 |
| Product name missing | 0 |
| Source URL missing | 0 |
| Invalid source URL scheme (non-HTTP(S)) | 0 |
| Invalid main image URL scheme (non-HTTP(S)) | 0 |
| Main image license metadata missing where image present | 0 |
| Ingredient image license metadata missing where image present | 875 |
| Product verification date missing | 31,179 |
| Product rows with verification_status=verified | 0 |
| Exact duplicate nonblank barcode groups | 0 |
| Formula rows | 14,672 |
| Formula reference image URLs | 6,766 |
| Source audit rows | 1,641 |

## Pipeline status
- `review`: 13
- `discovered`: 6
- `blocked`: 1
- `done`: 1
- `ready`: 0

## Limitations
- HTTP(S) URL format does **not** prove image reachability, dimensions, quality, product match or reuse rights.
- Image-license text presence does **not** prove a valid permission.
- Distinct barcode is not equivalent to distinct product identity, especially across sizes, regions and formulation revisions.
- Source audit `product_id` is text; linking to product UUIDs needs explicit referential validation.
- This is a targeted live audit, **not** a run of the GitHub Python CSV script or all ten SKILL.md agents. The GitHub skills are documentation and are not automatically executable by ChatGPT.
- No production data changed.

## Prioritized follow-up
1. Review functional type taxonomy, especially 25,897 untyped products, without guessing categories.
2. Review provenance and verification workflow before marking products verified.
3. Verify image HTTP status, dimensions, relevance and licensing evidence with bounded rights-compliant requests.
4. Validate source-audit ID joins and formula-to-ingredient integrity.
5. Export approved minimal CSV to run Python checks and test the GitHub Actions workflow.
