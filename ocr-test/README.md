# OCR test (Tesseract)

Small standalone folder to try text extraction from images. Output is **structured JSON** (full text, per-line text, per-word boxes + confidence).

## Prerequisites

1. **Tesseract** (system binary), not only Python packages:

   ```bash
   # macOS
   brew install tesseract

   # Ubuntu / Debian
   sudo apt update && sudo apt install -y tesseract-ocr
   ```

2. **Python 3.10+** and dependencies:

   ```bash
   cd ocr-test
   pip install -r requirements.txt
   ```

## Usage

```bash
python extract.py /absolute/or/relative/path/to/image.png
```

Write JSON to a file (still prints to stdout):

```bash
python extract.py ./report.jpg -o out.json
```

Other language pack (if installed), e.g. French:

```bash
python extract.py ./scan.png -l fra
```

## JSON shape

- `ok` — `true` on success
- `source_path` — resolved file path
- `language` — Tesseract lang code used
- `full_text` — entire extracted string
- `lines` — `[{ "line_number", "text" }, ...]`
- `words` — `[{ "text", "confidence", "bbox", "line_num", "block_num", "par_num" }, ...]`
- `stats` — `line_count`, `word_count`, `mean_confidence` (or `null` if no scores)

On failure, `ok` is `false` and `error` explains the problem (e.g. missing Tesseract).
