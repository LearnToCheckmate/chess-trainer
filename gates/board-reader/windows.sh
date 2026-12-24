#!/bin/bash
# gates/board-reader/windows.sh [write] - compiles windows.c to WebAssembly (clang with its wasm target, wasm-ld) and says whether reader.src.js holds it; write puts it there.
cd "$(dirname "$0")" || exit 2
command -v clang >/dev/null && command -v wasm-ld >/dev/null || { echo "windows: no clang with wasm-ld here"; exit 2; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
clang --target=wasm32 -O3 -msimd128 -ffast-math -fno-builtin -nostdlib -Wall -Wl,--no-entry -Wl,--strip-all -Wl,--export=__heap_base -Wl,-z,stack-size=4096 -o "$T/w.wasm" windows.c || exit 1
B=$(base64 -w0 "$T/w.wasm"); N=$(stat -c %s "$T/w.wasm")
H=$(sed -n "s/^  var WINDOWS = '\([^']*\)'.*/\1/p" reader.src.js)
if [ "$1" = write ]; then sed -i "s#^  var WINDOWS = '[^']*'#  var WINDOWS = '$B'#" reader.src.js; echo "windows: $N bytes written into reader.src.js"; exit 0; fi
if [ "$H" = "$B" ]; then echo "windows: reader.src.js holds this very file, $N bytes compiled"; else echo "windows: reader.src.js holds something else (compiled here: $N bytes)"; exit 1; fi
