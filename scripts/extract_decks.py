#!/usr/bin/env python3
"""Rasterize the six KR Flower Market PDFs into per-slide JPGs.

Output layout:
  public/decks/01-finding-opportunity/001.jpg ... 038.jpg
  public/decks/02-requirement/001.jpg        ... 016.jpg
  public/decks/03-qfd-snps/001.jpg           ... 047.jpg
  public/decks/04-ideation/001.jpg           ... 047.jpg
  public/decks/05-fmea/001.jpg               ... 013.jpg
  public/decks/06-triz/001.jpg               ... 041.jpg
"""
import os, json, sys
import fitz  # PyMuPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC  = os.path.join(ROOT, "Habitat Research")
OUT  = os.path.join(ROOT, "public", "decks")

# (source-filename, slug) — order matters
DECKS = [
    ("KR Flower Market 1 (Finding Opportunity).pdf",                          "01-finding-opportunity"),
    ("KR Flower Market 2 (Requirement).pdf",                                  "02-requirement"),
    ("KR Flower Market 3 (QFD, SNPS, Problem analysis ).pdf",                 "03-qfd-snps"),
    ("KR Flower Market 4 (Function structure, Brainstorming, Ideation).pdf", "04-ideation"),
    ("KR Flower Market 5 (FMEA) .pdf",                                        "05-fmea"),
    ("KR Flower Market 6(TRIZ) .pdf",                                         "06-triz"),
]

# Render at a width target of ~1600px (good for HD thumbs + 2x).
TARGET_WIDTH = 1600
JPG_QUALITY  = 80

def render_pdf(pdf_path, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    doc = fitz.open(pdf_path)
    n = len(doc)
    pages = []
    for i in range(n):
        page = doc.load_page(i)
        # scale so resulting pixmap is ~TARGET_WIDTH wide
        rect = page.rect
        scale = TARGET_WIDTH / rect.width
        mtx = fitz.Matrix(scale, scale)
        pix = page.get_pixmap(matrix=mtx, alpha=False)
        fname = f"{i+1:03d}.jpg"
        out_path = os.path.join(out_dir, fname)
        pix.save(out_path, jpg_quality=JPG_QUALITY)
        pages.append(fname)
    doc.close()
    return pages

def main():
    manifest = {}
    for pdf_name, slug in DECKS:
        pdf_path = os.path.join(SRC, pdf_name)
        out_dir  = os.path.join(OUT, slug)
        if not os.path.exists(pdf_path):
            print(f"MISSING: {pdf_path}", file=sys.stderr)
            continue
        pages = render_pdf(pdf_path, out_dir)
        manifest[slug] = {
            "source": pdf_name,
            "count":  len(pages),
            "files":  pages,
        }
        print(f"{slug:30s}  {len(pages):3d} slides → {out_dir}")
    # write manifest
    man_path = os.path.join(OUT, "manifest.json")
    with open(man_path, "w") as f:
        json.dump(manifest, f, indent=2)
    print(f"\nManifest → {man_path}")

if __name__ == "__main__":
    main()
