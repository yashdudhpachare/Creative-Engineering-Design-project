#!/usr/bin/env python3
"""Export Habitat Research PDFs to public/decks/*.jpg and refresh decks-manifest.json"""
import fitz
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF_DIR = os.path.join(ROOT, "Habitat Research")
OUT_BASE = os.path.join(ROOT, "public", "decks")

DECKS = [
    ("01-finding-opportunity", "KR Flower Market 1 (Finding Opportunity).pdf", "Finding Opportunity"),
    ("02-requirements", "KR Flower Market 2 (Requirement).pdf", "Requirements"),
    ("03-qfd-snps", "KR Flower Market 3 (QFD, SNPS, Problem analysis ).pdf", "QFD, SNPS & Problem Analysis"),
    ("04-ideation", "KR Flower Market 4 (Function structure, Brainstorming, Ideation).pdf", "Function Structure & Ideation"),
    ("05-fmea", "KR Flower Market 5 (FMEA) .pdf", "FMEA"),
    ("06-triz", "KR Flower Market 6(TRIZ) .pdf", "TRIZ"),
]

def main():
    manifest = []
    total = 0
    for slug, filename, title in DECKS:
        path = os.path.join(PDF_DIR, filename)
        out_dir = os.path.join(OUT_BASE, slug)
        os.makedirs(out_dir, exist_ok=True)
        doc = fitz.open(path)
        slides = []
        for i, page in enumerate(doc):
            num = i + 1
            out_path = os.path.join(out_dir, f"{num:03d}.jpg")
            pix = page.get_pixmap(matrix=fitz.Matrix(1.5, 1.5), alpha=False)
            pix.save(out_path, jpg_quality=88)
            slides.append(f"/decks/{slug}/{num:03d}.jpg")
        total += len(slides)
        manifest.append({
            "id": slug,
            "title": title,
            "sourcePdf": filename,
            "slideCount": len(slides),
            "slides": slides,
        })
        doc.close()
        print(f"{slug}: {len(slides)} slides")
    out = os.path.join(ROOT, "src/data/decks-manifest.json")
    with open(out, "w") as f:
        json.dump({"decks": manifest, "totalSlides": total}, f, indent=2)
    print(f"Wrote {out} ({total} slides)")

if __name__ == "__main__":
    main()
