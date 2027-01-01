#!/usr/bin/env bash
# Biên dịch lại controller.c thành src/fwcore.js sau khi sửa firmware. Cần Python, Node 20+ và mạng ở lần đầu.
set -euo pipefail
cd "$(dirname "$0")"; FW=../../firmware/esp-idf/main; OUT=.build; mkdir -p $OUT
python3 -m ziglang version >/dev/null 2>&1 || python3 -m pip install ziglang
[ -d $OUT/node_modules/binaryen ] || npm install --prefix $OUT binaryen
B=$OUT/node_modules/.bin
python3 -m ziglang cc -target wasm32-wasi -mexec-model=reactor -Os -DNDEBUG -DBATTERY_SENSE_DIVIDER=1 -I$FW/include $FW/src/controller.c shim.c -o $OUT/fw.wasm -Wl,--strip-all -Wl,-z,stack-size=65536
$B/wasm-opt $OUT/fw.wasm --enable-bulk-memory --enable-nontrapping-float-to-int --enable-sign-ext --enable-mutable-globals --llvm-memory-copy-fill-lowering --llvm-nontrapping-fptoint-lowering --signext-lowering -O2 -o $OUT/fw2.wasm
$B/wasm2js $OUT/fw2.wasm -O2 -o $OUT/fw.mjs
{ echo "// Sinh tự động từ firmware/esp-idf/main/src/controller.c bằng firmware-sim/build.sh. Không sửa tay."; cat $OUT/fw.mjs; } > ../src/fwcore.js
echo "Đã cập nhật src/fwcore.js"
