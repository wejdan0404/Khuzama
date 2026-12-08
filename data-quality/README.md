# Khuzama Data Quality Toolkit (read-only)

This directory adds a safe first iteration of reproducible data quality checks for the existing Supabase `public.products` export. It **does not** connect to Supabase, change schemas, write products, fetch or redistribute vendor data, download images, or call INCI Beauty.

## Run locally

```bash
python -m pip install -r data-quality/requirements.txt
python data-quality/quality.py products.csv --json report.json
python -m pytest -q data-quality/test_quality.py
```

Export only columns required for a given check from Supabase using an authorized path; do not commit product dumps, API secrets, or restricted images. Git-ignore local exports and reports.

## Tool choices

- **Pandera**: schema validation library included as an optional foundation for further typed staging checks. No automatic staging approvals.
- **Splink**: optional dependency (documented, not run) for *probabilistic candidate* duplicate matching. Proposed matches must be manually reviewed; barcode-only identity is insufficient.
- **Great Expectations / GX Core**: optional dependency (documented, not run) for production expectations. Do not install GX and Soda simultaneously without assessing maintenance and need.
- **Built-in CSV audit**: live executable script used now to identify missing fields, invalid URL schemes, image-license metadata gaps, repeated barcode candidates, and missing functional product types.

## Quality gates before publication

1. Stable product identity: brand + verified manufacturer identifier + formulation/version + size + market where applicable.
2. Provenance and permitted rights for source data **and images**; image URL or license text alone isn't enough to establish rights.
3. Ingredient matching only when traceable and independently checked; no fabricated INCI or regulatory classifications.
4. Match against the **14 approved Khuzama categories** and women-relevant / unisex usage; do not auto-delete legacy records.
5. Batch-size limits; pre/post validation; review on ambiguous identity; no automatic upsert without approved ownership and lease.

## Missing audits to implement next

Actual image HTTP status, dimensions, format, duplicates and permission evidence (with bounded requests and no redistribution); source-specific terms of use; validated image attribution; identity evaluation with Splink; integrity of product/formulation links; type taxonomy confidence. These require a documented run environment, data access and legal review before activation.
