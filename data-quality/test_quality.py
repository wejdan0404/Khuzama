import pandas as pd
from quality import analyze

def test_missing_images_and_license():
    df = pd.DataFrame([
        {"id":"a","name":"A","barcode":"123","image_url":"https://example.org/a.jpg","image_license":"","source_url":"https://example.org/a"},
        {"id":"b","name":"B","barcode":"123","image_url":"","image_license":"","source_url":""},
    ])
    result=analyze(df)
    assert result["rows"] == 2
    assert result["missing_fields"]["image_url"] == 1
    assert result["images_missing_license_metadata"]["image_url"] == 1
    assert result["duplicate_barcode_candidate_groups"] == 1

def test_different_rows_not_claimed_unique_verified():
    result=analyze(pd.DataFrame([{"id":"a","name":"A"},{"id":"b","name":"B"}]))
    assert result["unique_verified_products"] is None
