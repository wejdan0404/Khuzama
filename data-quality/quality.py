"""Khuzama read-only CSV data-quality checks. No database write access.

Usage: python data-quality/quality.py path/to/products.csv [--json output.json]
Input schema uses exported public.products column names.
"""
import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
import pandas as pd

HTTP_URL = re.compile(r"^https?://", re.IGNORECASE)
VALIDATION_COLUMNS = {"id", "name", "barcode", "size_text", "market",
                      "image_url", "image_license", "ingredient_image_url",
                      "source_url", "verification_status", "product_type_id"}

def filled(series):
    return series.fillna("").astype(str).str.strip().ne("")

def analyze(df: pd.DataFrame) -> dict:
    if "id" not in df.columns or "name" not in df.columns:
        raise ValueError("Expected exported columns: id, name")
    count = len(df)
    missing = {key: int((~filled(df[key])).sum()) for key in VALIDATION_COLUMNS if key in df}
    ids = df["id"].fillna("").astype(str).str.strip()
    blank_ids = int(ids.eq("").sum())
    duplicate_ids = int(ids[ids.ne("")].duplicated().sum())

    barcodes = df["barcode"].fillna("").astype(str).str.strip() if "barcode" in df else pd.Series(dtype=str)
    groups = defaultdict(list)
    if "barcode" in df:
        for i, code in barcodes.items():
            if code:
                groups[code].append(i)
    candidate_barcodes = sorted(k for k, values in groups.items() if len(values)>1)
    # Same GTIN can refer to several market/size revisions; review instead of merging.
    url_stats = {}
    for field in ("image_url", "ingredient_image_url", "source_url"):
        if field in df:
            populated = df[field].fillna("").astype(str).str.strip()
            url_stats[field] = {"present": int(populated.ne("").sum()),
                                "invalid_scheme": int(((populated.ne("")) & (~populated.str.match(HTTP_URL))).sum())}
    unlicensed = {}
    for field in ("image_url", "ingredient_image_url"):
        if field in df and "image_license" in df:
            unlicensed[field] = int((filled(df[field]) & ~filled(df["image_license"])).sum())

    return {
        "rows": count,
        "blank_product_ids": blank_ids,
        "duplicate_product_ids": duplicate_ids,
        "missing_fields": missing,
        "urls": url_stats,
        "images_missing_license_metadata": unlicensed,
        "duplicate_barcode_candidate_groups": len(candidate_barcodes),
        "duplicate_barcode_candidate_samples": candidate_barcodes[:20],
        "verified_rows": int(df["verification_status"].fillna("").str.casefold().eq("verified").sum()) if "verification_status" in df else None,
        "unique_verified_products": None,
        "unique_verified_products_note": "Cannot establish product identity solely from row/barcode; cross-check brand, formulation, size, market, version and evidence.",
        "warnings": ["Presence of a URL does not prove it resolves or image rights are valid.",
                     "Candidate duplicate groups must be manually investigated; this script never merges records."]
    }

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv", type=Path)
    ap.add_argument("--json", dest="output", type=Path)
    args = ap.parse_args()
    df = pd.read_csv(args.csv, dtype=str, keep_default_na=False)
    report = analyze(df)
    rendered = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(rendered + "\n", encoding="utf-8")
    print(rendered)

if __name__ == "__main__":
    main()
