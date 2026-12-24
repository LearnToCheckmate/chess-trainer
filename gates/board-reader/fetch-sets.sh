#!/bin/bash
# gates/board-reader/fetch-sets.sh <work folder> - SC5 (batch 18, B18). Fetches the piece sets of gates/board-reader/SETS.tsv that are not
# already on this machine or in chess.jsx, each at the commit SETS.tsv names, into <work>/dl. About 10 MB in all (276 small SVG files and
# four fonts). NOTHING IT FETCHES GOES INTO THE REPOSITORY. A file the proxy refuses is named and the script ends 1: do not go round it.
# A file that is there is not fetched again; a fetch lands under a .part name first and takes its own name only when it came whole.
set -u
W=${1:?usage: fetch-sets.sh <work folder>}
D="$W/dl"
mkdir -p "$D" || exit 2
bad=0
LILA=ab2dba6d0846475e49b0a401fee1cc9136a070ed
FA=14c65a3747d0f3b751f15831fc719236aea8729d
FA5=7d3d774145ac38663f6d1effc6def0334b68ab7e
KR=00c15678584f68077a6cccfa382158ccbe365e9c
MD=2424e748e0cc63ab7b9c095a099b9fe239b737c0
TB=8274fc637765c4219ff3c33bbba3a316d6fd7a3c
GF=ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9
GI=82d948812bfe3f269ef8f731dcdb07b08160edc4
JM=5c85612615eb521dde5976b032ac259dd976387c
MM=18baed27e8a2a721f1d60e7e27452166b3e20c1b
MS=10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7
LU=92e9f3192b35c5ef10375626234e68bf29afde52
LA=e07cf1bd2631e14f7d0c56e75ebc4950351927e4
g(){
  local url=$1 to="$D/$2"
  mkdir -p "$(dirname "$to")"
  [ -s "$to" ] && return 0
  local code
  code=$(curl -sS -m 60 -o "$to.part" -w '%{http_code}' "$url")
  if [ "$code" = 200 ]; then mv "$to.part" "$to"; else echo "REFUSED $code $url"; bad=1; fi
}
for set in rhosgfx fantasy celtic kiwen-suwi firi totoy papercut pirouetti pixel mpchess; do
  for p in wK wQ wR wB wN wP bK bQ bR bB bN bP; do g "https://raw.githubusercontent.com/lichess-org/lila/$LILA/public/piece/$set/$p.svg" "lila/$set/$p.svg"; done
done
for p in king queen rook bishop knight pawn; do
  g "https://raw.githubusercontent.com/FortAwesome/Font-Awesome/$FA/svgs/solid/chess-$p.svg" "icons/fa-solid/$p.svg"
  g "https://raw.githubusercontent.com/FortAwesome/Font-Awesome/$FA/svgs/regular/chess-$p.svg" "icons/fa-regular/$p.svg"
  g "https://raw.githubusercontent.com/FortAwesome/Font-Awesome/$FA5/svgs/solid/chess-$p.svg" "icons/fa5-solid/$p.svg"
  g "https://raw.githubusercontent.com/Templarian/MaterialDesign/$MD/svg/chess-$p.svg" "icons/mdi/$p.svg"
  g "https://raw.githubusercontent.com/game-icons/icons/$GI/skoll/chess-$p.svg" "icons/gameicons/$p.svg"
done
for p in king queen rook bishop knight; do
  g "https://raw.githubusercontent.com/tabler/tabler-icons/$TB/icons/outline/chess-$p.svg" "icons/tabler-outline/$p.svg"
  g "https://raw.githubusercontent.com/tabler/tabler-icons/$TB/icons/filled/chess-$p.svg" "icons/tabler-filled/$p.svg"
done
g "https://raw.githubusercontent.com/tabler/tabler-icons/$TB/icons/outline/chess.svg" "icons/tabler-outline/pawn.svg"
g "https://raw.githubusercontent.com/tabler/tabler-icons/$TB/icons/filled/chess.svg" "icons/tabler-filled/pawn.svg"
# Maurizio Monge's four other sets (MIT; his README asks to be named) and the alternatives he keeps beside his three known ones
for set in eyes freak prmi skulls; do
  for p in wk wq wr wb wn wp bk bq br bb bn bp; do g "https://raw.githubusercontent.com/maurimo/chess-art/$MM/fancy/$set/$p.svg" "monge/$set/$p.svg"; done
done
# three icon families: Google's Material Symbols (Apache 2.0; two cuts, outlined and filled, and the second king, bishop and pawn), Lucide (ISC), Line Awesome (MIT)
for p in king queen rook bishop knight pawn king_2 bishop_2 pawn_2; do
  for cut in outlined rounded sharp; do
    g "https://raw.githubusercontent.com/google/material-design-icons/$MS/symbols/web/chess_$p/materialsymbols$cut/chess_${p}_24px.svg" "icons/ms-$cut/$p.svg"
    g "https://raw.githubusercontent.com/google/material-design-icons/$MS/symbols/web/chess_$p/materialsymbols$cut/chess_${p}_fill1_24px.svg" "icons/ms-$cut-fill/$p.svg"
  done
done
for p in king queen rook bishop knight pawn; do
  g "https://raw.githubusercontent.com/lucide-icons/lucide/$LU/icons/chess-$p.svg" "icons/lucide/$p.svg"
  g "https://raw.githubusercontent.com/icons8/line-awesome/$LA/svg/chess-$p-solid.svg" "icons/line-awesome/$p.svg"
done
g "https://raw.githubusercontent.com/google/fonts/$GF/ofl/notosanssymbols2/NotoSansSymbols2-Regular.ttf" "fonts/NotoSansSymbols2-Regular.ttf"
g "https://raw.githubusercontent.com/google/fonts/$GF/ofl/stixtwomath/STIXTwoMath-Regular.ttf" "fonts/STIXTwoMath-Regular.ttf"
g "https://raw.githubusercontent.com/cormullion/juliamono/$JM/JuliaMono-Regular.ttf" "fonts/JuliaMono-Regular.ttf"
g "https://raw.githubusercontent.com/kreativekorp/open-relay/$KR/FairfaxHD/FairfaxHD.ttf" "fonts/FairfaxHD.ttf"
echo "fetch-sets: $(find "$D/lila" "$D/monge" "$D/icons" "$D/fonts" -type f -not -name '*.part' | wc -l) files in $D ($(du -shL "$D" | cut -f1))"
exit $bad
