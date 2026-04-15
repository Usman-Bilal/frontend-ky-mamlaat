#!/usr/bin/env python3
"""
OCR test utility: image path -> structured JSON via Tesseract.

Requires the Tesseract binary installed on your system (not just pip packages):
  macOS:  brew install tesseract
  Ubuntu: sudo apt install tesseract-ocr

Usage:
  python extract.py /path/to/image.png
  python extract.py ./scan.jpg -o result.json
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path

try:
    import pytesseract
    from PIL import Image
except ImportError:
    print(
        "Missing Python deps. Run: pip install -r requirements.txt",
        file=sys.stderr,
    )
    sys.exit(1)


def _ensure_tesseract() -> None:
    binary = shutil.which("tesseract")
    if not binary:
        raise RuntimeError(
            "Tesseract binary not found in PATH. Install it:\n"
            "  macOS:  brew install tesseract\n"
            "  Ubuntu: sudo apt install tesseract-ocr\n"
            "  Windows: https://github.com/UB-Mannheim/tesseract/wiki"
        )
    pytesseract.pytesseract.tesseract_cmd = binary


def extract_to_structured(image_path: str, lang: str = "eng") -> dict:
    """
    Run Tesseract on an image and return a structured dict suitable for JSON.
    """
    _ensure_tesseract()

    path = Path(image_path).expanduser().resolve()
    if not path.is_file():
        raise FileNotFoundError(f"Not a file: {path}")

    img = Image.open(path)
    if img.mode not in ("RGB", "L"):
        img = img.convert("RGB")

    full_text = pytesseract.image_to_string(img, lang=lang).strip()
    data = pytesseract.image_to_data(img, lang=lang, output_type=pytesseract.Output.DICT)

    words: list[dict] = []
    confidences: list[int] = []

    n = len(data["text"])
    for i in range(n):
        text = (data["text"][i] or "").strip()
        if not text:
            continue
        try:
            conf = int(data["conf"][i])
        except (ValueError, TypeError):
            conf = -1
        if conf >= 0:
            confidences.append(conf)

        words.append(
            {
                "text": text,
                "confidence": conf,
                "bbox": {
                    "left": int(data["left"][i]),
                    "top": int(data["top"][i]),
                    "width": int(data["width"][i]),
                    "height": int(data["height"][i]),
                },
                "line_num": int(data["line_num"][i]),
                "block_num": int(data["block_num"][i]),
                "par_num": int(data["par_num"][i]),
            }
        )

    lines_raw = [ln.strip() for ln in full_text.splitlines()]
    lines = [{"line_number": i + 1, "text": ln} for i, ln in enumerate(lines_raw) if ln]

    return {
        "source_path": str(path),
        "language": lang,
        "full_text": full_text,
        "lines": lines,
        "words": words,
        "stats": {
            "line_count": len(lines),
            "word_count": len(words),
            "mean_confidence": round(sum(confidences) / len(confidences), 2)
            if confidences
            else None,
        },
    }


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Extract text from an image with Tesseract -> structured JSON.",
    )
    parser.add_argument("image_path", help="Path to image (PNG, JPG, TIFF, etc.)")
    parser.add_argument(
        "-o",
        "--output",
        help="Optional path to write JSON (UTF-8). Still prints to stdout.",
    )
    parser.add_argument(
        "-l",
        "--lang",
        default="eng",
        help="Tesseract language code (default: eng). E.g. eng+fra for multiple.",
    )
    args = parser.parse_args()

    try:
        result = extract_to_structured(args.image_path, lang=args.lang)
    except Exception as e:
        payload = {"ok": False, "error": str(e)}
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        sys.exit(1)

    out = json.dumps({"ok": True, **result}, indent=2, ensure_ascii=False)
    print(out)
    if args.output:
        Path(args.output).write_text(out, encoding="utf-8")


if __name__ == "__main__":
    main()
