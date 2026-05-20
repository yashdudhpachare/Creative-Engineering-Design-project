#!/bin/bash
# Copy project to ~/Projects and push (avoids Downloads permission errors)
set -e
SRC="/Users/ydudhpa/Downloads/Portfolio Website V1/CED Project"
DEST="$HOME/Projects/kr-flower-market-ced"

mkdir -p "$HOME/Projects"
rsync -a --delete \
  --exclude node_modules \
  --exclude .next \
  "$SRC/" "$DEST/"

cd "$DEST"
echo "Pushing from: $(pwd)"
git push -u origin main

echo ""
echo "Done. Repo: https://github.com/yashdudhpachare/Creative-Engineering-Design-project"
