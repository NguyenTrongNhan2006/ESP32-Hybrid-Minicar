// Sinh tự động từ firmware/esp-idf/main/src/controller.c (repo ESP32-Hybrid-Minicar, commit 0372add), build BATTERY_SENSE_DIVIDER=1.
// C -> WebAssembly -> JavaScript. Không sửa tay file này.

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 65536, "U3VjY2VzcwBJbGxlZ2FsIGJ5dGUgc2VxdWVuY2UARG9tYWluIGVycm9yAFJlc3VsdCBub3QgcmVwcmVzZW50YWJsZQBOb3QgYSB0dHkAUGVybWlzc2lvbiBkZW5pZWQAT3BlcmF0aW9uIG5vdCBwZXJtaXR0ZWQATm8gc3VjaCBmaWxlIG9yIGRpcmVjdG9yeQBObyBzdWNoIHByb2Nlc3MARmlsZSBleGlzdHMAVmFsdWUgdG9vIGxhcmdlIGZvciBkYXRhIHR5cGUATm8gc3BhY2UgbGVmdCBvbiBkZXZpY2UAT3V0IG9mIG1lbW9yeQBSZXNvdXJjZSBidXN5AEludGVycnVwdGVkIHN5c3RlbSBjYWxsAFJlc291cmNlIHRlbXBvcmFyaWx5IHVuYXZhaWxhYmxlAEludmFsaWQgc2VlawBDcm9zcy1kZXZpY2UgbGluawBSZWFkLW9ubHkgZmlsZSBzeXN0ZW0ARGlyZWN0b3J5IG5vdCBlbXB0eQBDb25uZWN0aW9uIHJlc2V0IGJ5IHBlZXIAT3BlcmF0aW9uIHRpbWVkIG91dABDb25uZWN0aW9uIHJlZnVzZWQASG9zdCBpcyB1bnJlYWNoYWJsZQBBZGRyZXNzIGluIHVzZQBCcm9rZW4gcGlwZQBJL08gZXJyb3IATm8gc3VjaCBkZXZpY2Ugb3IgYWRkcmVzcwBObyBzdWNoIGRldmljZQBOb3QgYSBkaXJlY3RvcnkASXMgYSBkaXJlY3RvcnkAVGV4dCBmaWxlIGJ1c3kARXhlYyBmb3JtYXQgZXJyb3IASW52YWxpZCBhcmd1bWVudABBcmd1bWVudCBsaXN0IHRvbyBsb25nAFN5bWJvbGljIGxpbmsgbG9vcABGaWxlbmFtZSB0b28gbG9uZwBUb28gbWFueSBvcGVuIGZpbGVzIGluIHN5c3RlbQBObyBmaWxlIGRlc2NyaXB0b3JzIGF2YWlsYWJsZQBCYWQgZmlsZSBkZXNjcmlwdG9yAE5vIGNoaWxkIHByb2Nlc3MAQmFkIGFkZHJlc3MARmlsZSB0b28gbGFyZ2UAVG9vIG1hbnkgbGlua3MATm8gbG9ja3MgYXZhaWxhYmxlAFJlc291cmNlIGRlYWRsb2NrIHdvdWxkIG9jY3VyAFN0YXRlIG5vdCByZWNvdmVyYWJsZQBQcmV2aW91cyBvd25lciBkaWVkAE9wZXJhdGlvbiBjYW5jZWxlZABGdW5jdGlvbiBub3QgaW1wbGVtZW50ZWQATm8gbWVzc2FnZSBvZiBkZXNpcmVkIHR5cGUASWRlbnRpZmllciByZW1vdmVkAExpbmsgaGFzIGJlZW4gc2V2ZXJlZABQcm90b2NvbCBlcnJvcgBCYWQgbWVzc2FnZQBOb3QgYSBzb2NrZXQARGVzdGluYXRpb24gYWRkcmVzcyByZXF1aXJlZABNZXNzYWdlIHRvbyBsYXJnZQBQcm90b2NvbCB3cm9uZyB0eXBlIGZvciBzb2NrZXQAUHJvdG9jb2wgbm90IGF2YWlsYWJsZQBQcm90b2NvbCBub3Qgc3VwcG9ydGVkAE5vdCBzdXBwb3J0ZWQAQWRkcmVzcyBmYW1pbHkgbm90IHN1cHBvcnRlZCBieSBwcm90b2NvbABBZGRyZXNzIG5vdCBhdmFpbGFibGUATmV0d29yayBpcyBkb3duAE5ldHdvcmsgdW5yZWFjaGFibGUAQ29ubmVjdGlvbiByZXNldCBieSBuZXR3b3JrAENvbm5lY3Rpb24gYWJvcnRlZABObyBidWZmZXIgc3BhY2UgYXZhaWxhYmxlAFNvY2tldCBpcyBjb25uZWN0ZWQAU29ja2V0IG5vdCBjb25uZWN0ZWQAT3BlcmF0aW9uIGFscmVhZHkgaW4gcHJvZ3Jlc3MAT3BlcmF0aW9uIGluIHByb2dyZXNzAFN0YWxlIGZpbGUgaGFuZGxlAFF1b3RhIGV4Y2VlZGVkAE11bHRpaG9wIGF0dGVtcHRlZABDYXBhYmlsaXRpZXMgaW5zdWZmaWNpZW50AAAAdQJOANYB4gS5BBgBjgXtAhYE8gCXAwEDOAWvAYIBTwMvBB4A1AWiABIDHgPCAd4DCACsBQABZALxAWUFNAKMAs8CLQNMBOMFnwL4BBwFCAWxAksFFQJ4AFICPAPxA+QAwwN9BMwAqgN5BSQCbgFtAyIEqwREAPsBrgCDA2AA5QEHBJQEXgQrAFgBOQGSAMIFmwFDAkYB9gUtKyAgIDBYMHgALTBYKzBYIDBYLTB4KzB4IDB4AGRyb3BwZWRfYWZ0ZXJfc3RvcAB1bmtub3duAG5hbgBpbmYAaW52YWxpZF9ieXRlAGludGVybG9ja19taWRfbGluZQBvdmVyc2l6ZWQATE9XX0JBVFRFUlkARVNDTUFYACUwMlgAR0FTU0xFVwBTVEVFUlNMRVcARVNDU0xFVwBUSU1FT1VUAEJPT1QASEFSRFdBUkVfRkFVTFQAREVGQVVMVABTRVQAQkFUAEdBUwBTVEVFUgBQSE9ORV9TVE9QAEhFTFAAUlVOAE5BTgBBUk0AUElORwBSVU5OSU5HAENGRwBJTkYAQ09NTUFORABQSE9ORV9ESVNDT05ORUNURUQAU1RPUFBFRABBUk1FRABBRENfUkVBRF9GQUlMRUQARVNDADQ1Li4xMzUAMC4uMTAwAC4AKG51bGwpAENGRyBFU0NNQVg9JWQgKCVkJSUgZndkKSBFU0NTTEVXPSV1IFNURUVSU0xFVz0ldSBHQVNTTEVXPSV1CgBSRUpFQ1Q6IGFub3RoZXIgc291cmNlIG93bnMgQVJNOyBTVE9QIGZpcnN0CgBSRUpFQ1Q6IGludmFsaWQgY29tbWFuZCBvciBleHRyYSBhcmd1bWVudAoAUlVOTklORzogc2VuZCBQSU5HIG9yIHZhbGlkIGNvbW1hbmQgYmVmb3JlICV1IG1zCgBSRUpFQ1Q6IGJhZCBsaW5lIHdoeT0lcyBsZW49JXUgaGV4PSVzCgBCQVQ9JS4zZiBWJXMgfCAlcyB8IExBU1RfU1RPUD0lcwoAUElORyBPSyB8ICVzCgBSRUpFQ1Q6ICVzIHJlcXVpcmVzIGludGVnZXIgJXMKAFJFSkVDVDogJXMKAFNUT1BQRUQ6ICVzCgBBUk1FRDogb3V0cHV0cyBhdCBzYWZlIGlkbGUKAFJFSkVDVDogc3RhbGUgcGhvbmUgc2VxdWVuY2UKAE9LICVzICVkCgBSRUpFQ1Q6IFNFVCBFU0NNQVggJWQuLiVkfEVTQ1NMRVcgMS4uJXV8U1RFRVJTTEVXIDEuLiV1fEdBU1NMRVcgMS4uJXV8REVGQVVMVAoAUkVBRFk6IEVTUC1JREYgQyB8IFNUT1BQRUQgfCBFU0MgJWQgdXMgfCBLSUxMIHJlbGF5K1JDRVhMIHwgSEVMUAoAUkVKRUNUOiBjb250cm9scyByZXF1aXJlIEFSTSB0aGVuIFJVTgoAUkVKRUNUOiBSVU4gcmVxdWlyZXMgQVJNCgBSRUpFQ1Q6IFNFVCByZXF1aXJlcyBTVE9QUEVECgBSRUpFQ1Q6IEFSTSByZXF1aXJlcyBTVE9QUEVECgBIRUxQOiBBUk0gUlVOIFNUT1AgUElORyBCQVQgQ0ZHIFNFVCB8IFNURUVSIDQ1Li4xMzUgR0FTIDAuLjEwMCBFU0MgMC4uMTAwIChSVU5OSU5HKQoAIAk=");
  base64DecodeToExistingUint8Array(bufferView, 68368, "GQALABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZAAoKGRkZAwoHAAEbCQsYAAAJBgsAAAsABhkAAAAZGRk=");
  base64DecodeToExistingUint8Array(bufferView, 68449, "DgAAAAAAAAAAGQALDRkZGQANAAACAAkOAAAACQAOAAAO");
  base64DecodeToExistingUint8Array(bufferView, 68507, "DA==");
  base64DecodeToExistingUint8Array(bufferView, 68519, "EwAAAAATAAAAAAkMAAAAAAAMAAAM");
  base64DecodeToExistingUint8Array(bufferView, 68565, "EA==");
  base64DecodeToExistingUint8Array(bufferView, 68577, "DwAAAAQPAAAAAAkQAAAAAAAQAAAQ");
  base64DecodeToExistingUint8Array(bufferView, 68623, "Eg==");
  base64DecodeToExistingUint8Array(bufferView, 68635, "EQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoa");
  base64DecodeToExistingUint8Array(bufferView, 68690, "GgAAABoaGgAAAAAAAAk=");
  base64DecodeToExistingUint8Array(bufferView, 68739, "FA==");
  base64DecodeToExistingUint8Array(bufferView, 68751, "FwAAAAAXAAAAAAkUAAAAAAAUAAAU");
  base64DecodeToExistingUint8Array(bufferView, 68797, "Fg==");
  base64DecodeToExistingUint8Array(bufferView, 68809, "FQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVG");
  base64DecodeToExistingUint8Array(bufferView, 68860, "AQAAAP////8BAAAAAQAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 68880, "TgcBAFoAAACkBgAAAQAAAAQAAAAEAAAA2gYBAN4I");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
  function wasm2js_scratch_store_f64(value) {
    f64ScratchView[0] = value;
  }
      function wasm2js_trap() { throw new Error('abort'); }

function asmFunc(imports) {
 var buffer = new ArrayBuffer(131072);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 65536;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0() {
  if (HEAP32[17228]) {
   wasm2js_trap()
  }
  HEAP32[17228] = 1;
 }
 
 function $1($0_1) {
  var $1_1 = 0;
  $1_1 = HEAP32[$0_1 + 60 >> 2];
  HEAP32[$0_1 + 60 >> 2] = $1_1 - 1 | $1_1;
  $1_1 = HEAP32[$0_1 >> 2];
  if ($1_1 & 8) {
   HEAP32[$0_1 >> 2] = $1_1 | 32;
   return -1;
  }
  HEAP32[$0_1 + 4 >> 2] = 0;
  HEAP32[$0_1 + 8 >> 2] = 0;
  $1_1 = HEAP32[$0_1 + 40 >> 2];
  HEAP32[$0_1 + 24 >> 2] = $1_1;
  HEAP32[$0_1 + 20 >> 2] = $1_1;
  HEAP32[$0_1 + 16 >> 2] = HEAP32[$0_1 + 44 >> 2] + $1_1;
  return 0;
 }
 
 function $2($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $3_1 = HEAP32[$2_1 + 16 >> 2];
   if (!$3_1) {
    if ($1($2_1)) {
     break block
    }
    $3_1 = HEAP32[$2_1 + 16 >> 2];
   }
   $4_1 = HEAP32[$2_1 + 20 >> 2];
   if ($1_1 >>> 0 > $3_1 - $4_1 >>> 0) {
    FUNCTION_TABLE[HEAP32[$2_1 + 32 >> 2]]($2_1, $0_1, $1_1) | 0;
    return;
   }
   block1 : {
    if (HEAP32[$2_1 + 64 >> 2] < 0) {
     break block1
    }
    if (!$1_1) {
     break block1
    }
    $5_1 = $0_1 + $1_1 | 0;
    $3_1 = 0;
    block2 : {
     while (1) {
      if (HEAPU8[($3_1 + $5_1 | 0) - 1 | 0] == 10) {
       break block2
      }
      $3_1 = $3_1 - 1 | 0;
      if ($3_1 + $1_1 | 0) {
       continue
      }
      break;
     };
     break block1;
    }
    $1_1 = $1_1 + $3_1 | 0;
    if (FUNCTION_TABLE[HEAP32[$2_1 + 32 >> 2]]($2_1, $0_1, $1_1) >>> 0 < $1_1 >>> 0) {
     break block
    }
    $0_1 = $0_1 + $1_1 | 0;
    $1_1 = 0 - $3_1 | 0;
    $4_1 = HEAP32[$2_1 + 20 >> 2];
   }
   if ($1_1) {
    $48($4_1, $0_1, $1_1)
   }
   HEAP32[$2_1 + 20 >> 2] = $1_1 + HEAP32[$2_1 + 20 >> 2];
  }
 }
 
 function $3($0_1, $1_1) {
  var wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  (wasm2js_i32$0 = $0_1, wasm2js_i32$1 = $4($1_1)), HEAP32[wasm2js_i32$0 + 4 >> 2] = wasm2js_i32$1;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $4($0_1) {
  var $1_1 = 0, $2_1 = 0;
  while (1) {
   $2_1 = $0_1 + $1_1 | 0;
   $1_1 = $1_1 + 1 | 0;
   if (HEAPU8[$2_1 | 0]) {
    continue
   }
   break;
  };
  return $1_1 - 1 | 0;
 }
 
 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  block2 : {
   block : {
    if (($0_1 | 0) == ($1_1 | 0)) {
     break block
    }
    block1 : {
     while (1) {
      $4_1 = HEAPU8[$0_1 + $3_1 | 0];
      $2_1 = HEAPU8[$1_1 + $3_1 | 0];
      if (($4_1 | 0) == ($2_1 | 0)) {
       $2_1 = 0;
       if (!$4_1) {
        break block1
       }
       if (($3_1 | 0) == -1) {
        break block1
       }
       $3_1 = $3_1 + 1 | 0;
       continue;
      }
      break;
     };
     if (($3_1 | 0) == -1) {
      break block
     }
     $2_1 = $2_1 >>> 0 > $4_1 >>> 0 ? -1 : 1;
    }
    break block2;
   }
   $2_1 = 0;
  }
  return $2_1;
 }
 
 function $6($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $1_1 = global$0 - 32 | 0;
  global$0 = $1_1;
  $3($1_1 + 16 | 0, $0_1);
  $3($1_1 + 8 | 0, 68353);
  $7_1 = $1_1 + 24 | 0;
  $4_1 = HEAP32[$1_1 + 16 >> 2];
  $8_1 = HEAP32[$1_1 + 8 >> 2];
  $9_1 = HEAP32[$1_1 + 12 >> 2];
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $2_1 = $5_1 + 8 | 0;
  block : {
   $3_1 = HEAP32[$1_1 + 20 >> 2];
   if (!$3_1) {
    HEAP32[$2_1 >> 2] = 0;
    HEAP32[$2_1 + 4 >> 2] = 0;
    break block;
   }
   $10_1 = $3_1;
   $11_1 = $4_1;
   while (1) {
    block1 : {
     if (($6_1 | 0) != ($10_1 | 0)) {
      $12_1 = HEAPU8[$6_1 + $11_1 | 0];
      $3_1 = $9_1;
      $4_1 = $8_1;
      while (1) {
       if (!$3_1) {
        break block1
       }
       $3_1 = $3_1 - 1 | 0;
       $13_1 = HEAPU8[$4_1 | 0];
       $4_1 = $4_1 + 1 | 0;
       if (($12_1 | 0) != ($13_1 | 0)) {
        continue
       }
       break;
      };
      HEAP8[$2_1 + 4 | 0] = 1;
      HEAP32[$2_1 >> 2] = $6_1;
      break block;
     }
     HEAP32[$2_1 >> 2] = 0;
     HEAP32[$2_1 + 4 >> 2] = 0;
     break block;
    }
    $6_1 = $6_1 + 1 | 0;
    continue;
   };
  }
  $2_1 = HEAP32[$5_1 + 12 >> 2];
  HEAP32[$7_1 >> 2] = HEAP32[$5_1 + 8 >> 2];
  HEAP32[$7_1 + 4 >> 2] = $2_1;
  global$0 = $5_1 + 16 | 0;
  global$0 = $1_1 + 32 | 0;
  return HEAP8[$1_1 + 28 | 0] & 1 ? HEAP32[$1_1 + 24 >> 2] + $0_1 | 0 : 0;
 }
 
 function $7($0_1, $1_1) {
  var $2_1 = 0;
  if (!$0_1) {
   return 0
  }
  if ($0_1) {
   block : {
    if ($1_1 >>> 0 <= 127) {
     HEAP8[$0_1 | 0] = $1_1;
     $0_1 = 1;
     break block;
    }
    $2_1 = HEAP32[17236];
    if (!$2_1) {
     HEAP32[17236] = 68920;
     $2_1 = 68920;
    }
    block1 : {
     if (!HEAP32[$2_1 >> 2]) {
      if (($1_1 & -128) != 57216) {
       HEAP32[17229] = 25;
       break block1;
      }
      HEAP8[$0_1 | 0] = $1_1;
      $0_1 = 1;
      break block;
     }
     if ($1_1 >>> 0 <= 2047) {
      HEAP8[$0_1 + 1 | 0] = $1_1 & 63 | 128;
      HEAP8[$0_1 | 0] = $1_1 >>> 6 | 192;
      $0_1 = 2;
      break block;
     }
     if (!(($1_1 & -8192) != 57344 & $1_1 >>> 0 >= 55296)) {
      HEAP8[$0_1 + 2 | 0] = $1_1 & 63 | 128;
      HEAP8[$0_1 | 0] = $1_1 >>> 12 | 224;
      HEAP8[$0_1 + 1 | 0] = $1_1 >>> 6 & 63 | 128;
      $0_1 = 3;
      break block;
     }
     if ($1_1 - 65536 >>> 0 <= 1048575) {
      HEAP8[$0_1 + 3 | 0] = $1_1 & 63 | 128;
      HEAP8[$0_1 | 0] = $1_1 >>> 18 | 240;
      HEAP8[$0_1 + 2 | 0] = $1_1 >>> 6 & 63 | 128;
      HEAP8[$0_1 + 1 | 0] = $1_1 >>> 12 & 63 | 128;
      $0_1 = 4;
      break block;
     }
     HEAP32[17229] = 25;
    }
    $0_1 = -1;
   }
  } else {
   $0_1 = 1
  }
  return $0_1;
 }
 
 function $8($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $6_1 = global$0 - 8128 | 0;
  global$0 = $6_1;
  $35_1 = $6_1 + 448 | 0;
  $40_1 = $6_1 + 492 | 0;
  $41_1 = $6_1 + 409 | 0;
  $42_1 = $6_1 + 407 | 0;
  $43_1 = $6_1 + 447 | 0;
  $44_1 = $6_1 + 447 | 0;
  $39_1 = $6_1 + 448 | 8;
  $38_1 = $6_1 + 448 | 9;
  $45_1 = $6_1 + 446 | 0;
  $31_1 = $6_1 + 408 | 0;
  block11 : {
   block16 : {
    label8 : while (1) {
     $5_1 = 0;
     label1 : while (1) {
      block : {
       $7_1 = $1_1;
       if (($28_1 ^ 2147483647) < ($5_1 | 0)) {
        break block
       }
       $28_1 = $5_1 + $28_1 | 0;
       block41 : {
        block42 : {
         block55 : {
          block82 : {
           block74 : {
            block18 : {
             block9 : {
              block10 : {
               $5_1 = HEAPU8[$7_1 | 0];
               if ($5_1) {
                while (1) {
                 block1 : {
                  $5_1 = $5_1 & 255;
                  block2 : {
                   if ($5_1) {
                    if (($5_1 | 0) != 37) {
                     break block1
                    }
                    $5_1 = $1_1;
                    while (1) {
                     if (HEAPU8[$1_1 + 1 | 0] != 37) {
                      break block2
                     }
                     $5_1 = $5_1 + 1 | 0;
                     $1_1 = $1_1 + 2 | 0;
                     if (HEAPU8[$1_1 | 0] == 37) {
                      continue
                     }
                     break;
                    };
                    break block2;
                   }
                   $5_1 = $1_1;
                  }
                  $5_1 = $5_1 - $7_1 | 0;
                  $9_1 = $28_1 ^ 2147483647;
                  if (($5_1 | 0) > ($9_1 | 0)) {
                   break block
                  }
                  block3 : {
                   if (!$0_1) {
                    break block3
                   }
                   if (HEAPU8[$0_1 | 0] & 32) {
                    break block3
                   }
                   $2($7_1, $5_1, $0_1);
                  }
                  if ($5_1) {
                   continue label1
                  }
                  $8_1 = $1_1 + 1 | 0;
                  $11_1 = -1;
                  $10_1 = HEAP8[$1_1 + 1 | 0];
                  $5_1 = $10_1 - 48 | 0;
                  block4 : {
                   if ($5_1 >>> 0 > 9) {
                    break block4
                   }
                   if (HEAPU8[$1_1 + 2 | 0] != 36) {
                    break block4
                   }
                   $8_1 = $1_1 + 3 | 0;
                   $10_1 = HEAP8[$1_1 + 3 | 0];
                   $36_1 = 1;
                   $11_1 = $5_1;
                  }
                  $12_1 = 0;
                  $1_1 = $10_1 - 32 | 0;
                  block5 : {
                   if ($1_1 >>> 0 > 31) {
                    $1_1 = $8_1;
                    break block5;
                   }
                   $5_1 = 1 << $1_1;
                   if (!($5_1 & 75913)) {
                    $1_1 = $8_1;
                    break block5;
                   }
                   $8_1 = $8_1 + 1 | 0;
                   while (1) {
                    $12_1 = $5_1 | $12_1;
                    $1_1 = $8_1;
                    $10_1 = HEAP8[$8_1 | 0];
                    $5_1 = $10_1 - 32 | 0;
                    if ($5_1 >>> 0 >= 32) {
                     break block5
                    }
                    $8_1 = $8_1 + 1 | 0;
                    $5_1 = 1 << $5_1;
                    if ($5_1 & 75913) {
                     continue
                    }
                    break;
                   };
                  }
                  if (($10_1 | 0) == 42) {
                   block8 : {
                    block6 : {
                     $5_1 = HEAP8[$1_1 + 1 | 0] - 48 | 0;
                     if ($5_1 >>> 0 > 9) {
                      break block6
                     }
                     if (HEAPU8[$1_1 + 2 | 0] != 36) {
                      break block6
                     }
                     $1_1 = $1_1 + 3 | 0;
                     $36_1 = 1;
                     block7 : {
                      if (!$0_1) {
                       HEAP32[($5_1 << 2) + $4_1 >> 2] = 10;
                       $5_1 = 0;
                       break block7;
                      }
                      $5_1 = HEAP32[($5_1 << 4) + $3_1 >> 2];
                     }
                     break block8;
                    }
                    if ($36_1) {
                     break block9
                    }
                    $1_1 = $1_1 + 1 | 0;
                    if (!$0_1) {
                     $36_1 = 0;
                     $20_1 = 0;
                     break block10;
                    }
                    $5_1 = HEAP32[$2_1 >> 2];
                    HEAP32[$2_1 >> 2] = $5_1 + 4;
                    $36_1 = 0;
                    $5_1 = HEAP32[$5_1 >> 2];
                   }
                   $20_1 = $5_1;
                   if (($20_1 | 0) >= 0) {
                    break block10
                   }
                   $20_1 = 0 - $20_1 | 0;
                   $12_1 = $12_1 | 8192;
                   break block10;
                  }
                  $20_1 = 0;
                  $8_1 = $10_1 - 48 | 0;
                  if ($8_1 >>> 0 > 9) {
                   break block10
                  }
                  $5_1 = $1_1;
                  while (1) {
                   if ($20_1 >>> 0 <= 214748364) {
                    $1_1 = Math_imul($20_1, 10);
                    $10_1 = ($1_1 ^ 2147483647) >>> 0 < $8_1 >>> 0;
                    $20_1 = $10_1 ? -1 : $1_1 + $8_1 | 0;
                    $8_1 = HEAP8[$5_1 + 1 | 0];
                    $1_1 = $5_1 + 1 | 0;
                    $5_1 = $1_1;
                    $8_1 = $8_1 - 48 | 0;
                    if ($8_1 >>> 0 < 10) {
                     continue
                    }
                    if ($10_1) {
                     break block
                    }
                    break block10;
                   }
                   $1_1 = HEAP8[$5_1 + 1 | 0];
                   $20_1 = -1;
                   $5_1 = $5_1 + 1 | 0;
                   $8_1 = $1_1 - 48 | 0;
                   if ($8_1 >>> 0 < 10) {
                    continue
                   }
                   break;
                  };
                  break block;
                 }
                 $1_1 = $1_1 + 1 | 0;
                 $5_1 = HEAPU8[$1_1 | 0];
                 continue;
                }
               }
               if ($0_1) {
                break block11
               }
               if (!$36_1) {
                $28_1 = 0;
                break block11;
               }
               block12 : {
                $1_1 = HEAP32[$4_1 + 4 >> 2];
                if (!$1_1) {
                 $1_1 = 1;
                 break block12;
                }
                $9($3_1 + 16 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 8 >> 2];
                if (!$1_1) {
                 $1_1 = 2;
                 break block12;
                }
                $9($3_1 + 32 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 12 >> 2];
                if (!$1_1) {
                 $1_1 = 3;
                 break block12;
                }
                $9($3_1 + 48 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 16 >> 2];
                if (!$1_1) {
                 $1_1 = 4;
                 break block12;
                }
                $9($3_1 - -64 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 20 >> 2];
                if (!$1_1) {
                 $1_1 = 5;
                 break block12;
                }
                $9($3_1 + 80 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 24 >> 2];
                if (!$1_1) {
                 $1_1 = 6;
                 break block12;
                }
                $9($3_1 + 96 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 28 >> 2];
                if (!$1_1) {
                 $1_1 = 7;
                 break block12;
                }
                $9($3_1 + 112 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 32 >> 2];
                if (!$1_1) {
                 $1_1 = 8;
                 break block12;
                }
                $9($3_1 + 128 | 0, $1_1, $2_1);
                $1_1 = HEAP32[$4_1 + 36 >> 2];
                if (!$1_1) {
                 $1_1 = 9;
                 break block12;
                }
                $9($3_1 + 144 | 0, $1_1, $2_1);
                $28_1 = 1;
                break block11;
               }
               $1_1 = $1_1 << 2;
               while (1) {
                if (HEAP32[$1_1 + $4_1 >> 2]) {
                 break block9
                }
                $1_1 = $1_1 + 4 | 0;
                if (($1_1 | 0) != 40) {
                 continue
                }
                break;
               };
               $28_1 = 1;
               break block11;
              }
              $5_1 = 0;
              block13 : {
               if (HEAPU8[$1_1 | 0] != 46) {
                $10_1 = -1;
                $23_1 = 0;
                break block13;
               }
               $8_1 = HEAP8[$1_1 + 1 | 0];
               if (($8_1 | 0) == 42) {
                block14 : {
                 $8_1 = HEAP8[$1_1 + 2 | 0] - 48 | 0;
                 if ($8_1 >>> 0 > 9) {
                  break block14
                 }
                 if (HEAPU8[$1_1 + 3 | 0] != 36) {
                  break block14
                 }
                 if (!$0_1) {
                  HEAP32[($8_1 << 2) + $4_1 >> 2] = 10;
                  $10_1 = 0;
                  $1_1 = $1_1 + 4 | 0;
                  $23_1 = 1;
                  break block13;
                 }
                 $1_1 = $1_1 + 4 | 0;
                 $10_1 = HEAP32[($8_1 << 4) + $3_1 >> 2];
                 $23_1 = ($10_1 | 0) >= 0;
                 break block13;
                }
                if ($36_1) {
                 break block9
                }
                $1_1 = $1_1 + 2 | 0;
                if (!$0_1) {
                 $10_1 = 0;
                 $23_1 = 1;
                 break block13;
                }
                $8_1 = HEAP32[$2_1 >> 2];
                HEAP32[$2_1 >> 2] = $8_1 + 4;
                $10_1 = HEAP32[$8_1 >> 2];
                $23_1 = ($10_1 | 0) >= 0;
                break block13;
               }
               $1_1 = $1_1 + 1 | 0;
               $17_1 = $8_1 - 48 | 0;
               if ($17_1 >>> 0 > 9) {
                $23_1 = 1;
                $10_1 = 0;
                break block13;
               }
               $8_1 = 0;
               while (1) {
                $10_1 = -1;
                $23_1 = 1;
                if ($8_1 >>> 0 <= 214748364) {
                 $8_1 = Math_imul($8_1, 10);
                 $10_1 = ($8_1 ^ 2147483647) >>> 0 < $17_1 >>> 0 ? -1 : $17_1 + $8_1 | 0;
                }
                $8_1 = $10_1;
                $1_1 = $1_1 + 1 | 0;
                $17_1 = HEAP8[$1_1 | 0] - 48 | 0;
                if ($17_1 >>> 0 < 10) {
                 continue
                }
                break;
               };
              }
              while (1) {
               $8_1 = $5_1;
               $5_1 = HEAP8[$1_1 | 0];
               if ($5_1 - 123 >>> 0 < 4294967238) {
                break block9
               }
               $1_1 = $1_1 + 1 | 0;
               $5_1 = HEAPU8[($5_1 + Math_imul($8_1, 58) | 0) + 68303 | 0];
               if (($5_1 - 1 & 255) >>> 0 < 8) {
                continue
               }
               break;
              };
              block15 : {
               if (($5_1 | 0) != 27) {
                if (!$5_1) {
                 break block9
                }
                if (($11_1 | 0) >= 0) {
                 if (!$0_1) {
                  HEAP32[($11_1 << 2) + $4_1 >> 2] = $5_1;
                  continue label8;
                 }
                 $5_1 = ($11_1 << 4) + $3_1 | 0;
                 $18_1 = HEAP32[$5_1 + 8 >> 2];
                 $19_1 = HEAP32[$5_1 + 12 >> 2];
                 HEAP32[$6_1 + 424 >> 2] = $18_1;
                 HEAP32[$6_1 + 428 >> 2] = $19_1;
                 $18_1 = HEAP32[$5_1 + 4 >> 2];
                 HEAP32[$6_1 + 416 >> 2] = HEAP32[$5_1 >> 2];
                 HEAP32[$6_1 + 420 >> 2] = $18_1;
                 break block15;
                }
                if (!$0_1) {
                 $28_1 = 0;
                 break block11;
                }
                $9($6_1 + 416 | 0, $5_1, $2_1);
                break block15;
               }
               if (($11_1 | 0) >= 0) {
                break block9
               }
               $5_1 = 0;
               if (!$0_1) {
                continue
               }
              }
              $11_1 = HEAP32[$0_1 >> 2];
              if ($11_1 & 32) {
               break block16
              }
              $17_1 = $12_1 & -65537;
              $25_1 = $12_1 & 8192 ? $17_1 : $12_1;
              block17 : {
               block48 : {
                block47 : {
                 block46 : {
                  block20 : {
                   block19 : {
                    block43 : {
                     block28 : {
                      block24 : {
                       block22 : {
                        block38 : {
                         block30 : {
                          block23 : {
                           block26 : {
                            block21 : {
                             block27 : {
                              block25 : {
                               block29 : {
                                $12_1 = HEAPU8[$1_1 - 1 | 0];
                                $5_1 = $12_1 << 24 >> 24;
                                $29_1 = $8_1 ? (($12_1 & 15) == 3 ? $5_1 & -45 : $5_1) : $5_1;
                                switch ($29_1 - 65 | 0) {
                                case 0:
                                case 4:
                                case 5:
                                case 6:
                                case 32:
                                case 36:
                                case 37:
                                case 38:
                                 break block17;
                                case 2:
                                 break block19;
                                case 18:
                                 break block20;
                                case 23:
                                case 55:
                                 break block21;
                                case 34:
                                 break block22;
                                case 35:
                                case 40:
                                 break block23;
                                case 44:
                                 break block24;
                                case 45:
                                 break block25;
                                case 46:
                                 break block26;
                                case 47:
                                 break block27;
                                case 50:
                                 break block28;
                                case 52:
                                 break block29;
                                default:
                                 break block18;
                                };
                               }
                               $11_1 = 0;
                               $15_1 = HEAP32[$6_1 + 416 >> 2];
                               $16_1 = HEAP32[$6_1 + 420 >> 2];
                               $21_1 = 67242;
                               break block30;
                              }
                              $5_1 = 0;
                              block37 : {
                               switch ($8_1 | 0) {
                               case 0:
                                HEAP32[HEAP32[$6_1 + 416 >> 2] >> 2] = $28_1;
                                continue;
                               case 1:
                                HEAP32[HEAP32[$6_1 + 416 >> 2] >> 2] = $28_1;
                                continue;
                               case 2:
                                $18_1 = HEAP32[$6_1 + 416 >> 2];
                                HEAP32[$18_1 >> 2] = $28_1;
                                HEAP32[$18_1 + 4 >> 2] = $28_1 >> 31;
                                continue;
                               case 3:
                                HEAP16[HEAP32[$6_1 + 416 >> 2] >> 1] = $28_1;
                                continue;
                               case 4:
                                HEAP8[HEAP32[$6_1 + 416 >> 2]] = $28_1;
                                continue;
                               case 6:
                                HEAP32[HEAP32[$6_1 + 416 >> 2] >> 2] = $28_1;
                                continue;
                               case 7:
                                break block37;
                               default:
                                continue;
                               };
                              }
                              $18_1 = HEAP32[$6_1 + 416 >> 2];
                              HEAP32[$18_1 >> 2] = $28_1;
                              HEAP32[$18_1 + 4 >> 2] = $28_1 >> 31;
                              continue;
                             }
                             $10_1 = $10_1 >>> 0 <= 8 ? 8 : $10_1;
                             $25_1 = $25_1 | 8;
                             $29_1 = 120;
                            }
                            $11_1 = 0;
                            $21_1 = 67242;
                            $14_1 = HEAP32[$6_1 + 416 >> 2];
                            $13_1 = HEAP32[$6_1 + 420 >> 2];
                            if (!($14_1 | $13_1)) {
                             $7_1 = $31_1;
                             break block38;
                            }
                            $5_1 = $29_1 & 32;
                            $7_1 = $31_1;
                            while (1) {
                             $7_1 = $7_1 - 1 | 0;
                             HEAP8[$7_1 | 0] = $5_1 | HEAPU8[($14_1 & 15) + 68832 | 0];
                             $14_1 = ($13_1 & 15) << 28 | $14_1 >>> 4;
                             $13_1 = $13_1 >>> 4 | 0;
                             if ($14_1 | $13_1) {
                              continue
                             }
                             break;
                            };
                            if (!($25_1 & 8)) {
                             break block38
                            }
                            $21_1 = ($29_1 >>> 4 | 0) + 67242 | 0;
                            $11_1 = 2;
                            break block38;
                           }
                           $7_1 = $31_1;
                           $19_1 = HEAP32[$6_1 + 420 >> 2];
                           $13_1 = $19_1;
                           $14_1 = HEAP32[$6_1 + 416 >> 2];
                           if ($14_1 | $13_1) {
                            while (1) {
                             $7_1 = $7_1 - 1 | 0;
                             HEAP8[$7_1 | 0] = $14_1 & 7 | 48;
                             $14_1 = ($13_1 & 7) << 29 | $14_1 >>> 3;
                             $13_1 = $13_1 >>> 3 | 0;
                             if ($14_1 | $13_1) {
                              continue
                             }
                             break;
                            }
                           }
                           $11_1 = 0;
                           $21_1 = 67242;
                           if (!($25_1 & 8)) {
                            break block38
                           }
                           $5_1 = $41_1 - $7_1 | 0;
                           $10_1 = ($5_1 | 0) < ($10_1 | 0) ? $10_1 : $5_1;
                           break block38;
                          }
                          $19_1 = HEAP32[$6_1 + 420 >> 2];
                          $16_1 = $19_1;
                          $15_1 = HEAP32[$6_1 + 416 >> 2];
                          if (($16_1 | 0) < 0) {
                           $19_1 = $15_1;
                           $15_1 = 0 - $15_1 | 0;
                           $24_1 = 0 - ((($19_1 | 0) != 0) + $16_1 | 0) | 0;
                           $16_1 = $24_1;
                           HEAP32[$6_1 + 416 >> 2] = $15_1;
                           HEAP32[$6_1 + 420 >> 2] = $16_1;
                           $11_1 = 1;
                           $21_1 = 67242;
                           break block30;
                          }
                          if ($25_1 & 2048) {
                           $11_1 = 1;
                           $21_1 = 67243;
                           break block30;
                          }
                          $11_1 = $25_1 & 1;
                          $21_1 = $11_1 ? 67244 : 67242;
                         }
                         block39 : {
                          if (!$16_1) {
                           $7_1 = $31_1;
                           break block39;
                          }
                          $7_1 = $31_1;
                          while (1) {
                           $14_1 = $15_1;
                           $13_1 = $16_1;
                           $15_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($14_1, $13_1, 10);
                           $16_1 = i64toi32_i32$HIGH_BITS;
                           $22_1 = __wasm_i64_mul($15_1, $16_1, 10, 0);
                           $7_1 = $7_1 - 1 | 0;
                           HEAP8[$7_1 | 0] = $14_1 - $22_1 | 48;
                           if ($13_1 >>> 0 > 9) {
                            continue
                           }
                           break;
                          };
                         }
                         if (!($15_1 | $16_1)) {
                          break block38
                         }
                         $5_1 = $15_1;
                         while (1) {
                          $7_1 = $7_1 - 1 | 0;
                          $8_1 = ($5_1 >>> 0) / 10 | 0;
                          HEAP8[$7_1 | 0] = $5_1 - Math_imul($8_1, 10) | 48;
                          $12_1 = $5_1 >>> 0 > 9;
                          $5_1 = $8_1;
                          if ($12_1) {
                           continue
                          }
                          break;
                         };
                        }
                        if (($10_1 | 0) < 0 & $23_1) {
                         break block
                        }
                        $17_1 = $23_1 ? $25_1 & -65537 : $25_1;
                        $22_1 = HEAP32[$6_1 + 420 >> 2];
                        $13_1 = $22_1;
                        block40 : {
                         $14_1 = HEAP32[$6_1 + 416 >> 2];
                         if ($14_1 | $13_1) {
                          break block40
                         }
                         $12_1 = 0;
                         if ($10_1) {
                          break block40
                         }
                         $7_1 = $31_1;
                         $5_1 = $7_1;
                         break block41;
                        }
                        $5_1 = !($13_1 | $14_1) + ($31_1 - $7_1 | 0) | 0;
                        $12_1 = ($5_1 | 0) < ($10_1 | 0) ? $10_1 : $5_1;
                        $5_1 = $31_1;
                        break block41;
                       }
                       $5_1 = HEAPU8[$6_1 + 416 | 0];
                       break block42;
                      }
                      $5_1 = HEAP32[17229];
                      if (!HEAP32[17236]) {
                       HEAP32[17236] = 68920
                      }
                      $7_1 = HEAPU16[(($5_1 >>> 0 <= 76 ? $5_1 : 0) << 1) + 67088 >> 1] + 65536 | 0;
                      break block43;
                     }
                     $5_1 = HEAP32[$6_1 + 416 >> 2];
                     $7_1 = $5_1 ? $5_1 : 67579;
                    }
                    $8_1 = $10_1 >>> 0 >= 2147483647 ? 2147483647 : $10_1;
                    $5_1 = 0;
                    while (1) {
                     block45 : {
                      block44 : {
                       if (($5_1 | 0) != ($8_1 | 0)) {
                        if (HEAPU8[$5_1 + $7_1 | 0]) {
                         break block44
                        }
                       } else {
                        $5_1 = $8_1
                       }
                       break block45;
                      }
                      $5_1 = $5_1 + 1 | 0;
                      continue;
                     }
                     break;
                    };
                    $12_1 = $5_1;
                    $5_1 = $7_1 + $5_1 | 0;
                    $11_1 = 0;
                    $21_1 = 67242;
                    if (($10_1 | 0) >= 0) {
                     break block41
                    }
                    if (!HEAPU8[$5_1 | 0]) {
                     break block41
                    }
                    break block;
                   }
                   $14_1 = HEAP32[$6_1 + 416 >> 2];
                   if ($14_1 | HEAP32[$6_1 + 420 >> 2]) {
                    break block46
                   }
                   $5_1 = 0;
                   break block42;
                  }
                  $8_1 = HEAP32[$6_1 + 416 >> 2];
                  if ($10_1) {
                   break block47
                  }
                  $5_1 = 0;
                  $10($0_1, 32, $20_1, 0, $25_1);
                  break block48;
                 }
                 HEAP32[$6_1 + 380 >> 2] = 0;
                 HEAP32[$6_1 + 376 >> 2] = $14_1;
                 HEAP32[$6_1 + 416 >> 2] = $6_1 + 376;
                 $10_1 = -1;
                 $8_1 = $6_1 + 376 | 0;
                }
                $5_1 = 0;
                $7_1 = $8_1;
                while (1) {
                 block49 : {
                  $9_1 = HEAP32[$7_1 >> 2];
                  if (!$9_1) {
                   break block49
                  }
                  $9_1 = $7($6_1 + 372 | 0, $9_1);
                  if (($9_1 | 0) < 0) {
                   break block16
                  }
                  if ($10_1 - $5_1 >>> 0 < $9_1 >>> 0) {
                   break block49
                  }
                  $7_1 = $7_1 + 4 | 0;
                  $5_1 = $5_1 + $9_1 | 0;
                  if ($10_1 >>> 0 > $5_1 >>> 0) {
                   continue
                  }
                 }
                 break;
                };
                if (($5_1 | 0) < 0) {
                 break block
                }
                $10($0_1, 32, $20_1, $5_1, $25_1);
                if (!$5_1) {
                 $5_1 = 0;
                 break block48;
                }
                $7_1 = 0;
                while (1) {
                 $9_1 = HEAP32[$8_1 >> 2];
                 if (!$9_1) {
                  break block48
                 }
                 $9_1 = $7($6_1 + 372 | 0, $9_1);
                 $7_1 = $7_1 + $9_1 | 0;
                 if ($5_1 >>> 0 < $7_1 >>> 0) {
                  break block48
                 }
                 if (!(HEAPU8[$0_1 | 0] & 32)) {
                  $2($6_1 + 372 | 0, $9_1, $0_1)
                 }
                 $8_1 = $8_1 + 4 | 0;
                 if ($5_1 >>> 0 > $7_1 >>> 0) {
                  continue
                 }
                 break;
                };
               }
               $10($0_1, 32, $20_1, $5_1, $25_1 ^ 8192);
               $5_1 = ($5_1 | 0) < ($20_1 | 0) ? $20_1 : $5_1;
               continue;
              }
              $7_1 = ($10_1 | 0) < 0;
              if ($7_1 & $23_1) {
               break block
              }
              $15_1 = HEAP32[$6_1 + 416 >> 2];
              $16_1 = HEAP32[$6_1 + 420 >> 2];
              $14_1 = HEAP32[$6_1 + 424 >> 2];
              $13_1 = HEAP32[$6_1 + 428 >> 2];
              HEAP32[$6_1 + 492 >> 2] = 0;
              $18_1 = $14_1;
              block50 : {
               if (($13_1 | 0) < 0) {
                $13_1 = $13_1 ^ -2147483648;
                $32_1 = 1;
                $37_1 = 67252;
                $33_1 = 0;
                break block50;
               }
               if ($25_1 & 2048) {
                $32_1 = 1;
                $37_1 = 67255;
                $33_1 = 0;
                break block50;
               }
               $32_1 = $25_1 & 1;
               $37_1 = $32_1 ? 67258 : 67253;
               $33_1 = !$32_1;
              }
              $5_1 = $45($15_1, $16_1, $14_1, $13_1, 0, 0, 0, 2147418112);
              $22_1 = $16_1;
              if (!(!$44($15_1, $16_1, $14_1, $13_1, 0, 0, 0, 2147418112) & ($5_1 | 0) != 0)) {
               $9_1 = $44($15_1, $16_1, $14_1, $13_1, $15_1, $16_1, $14_1, $13_1);
               $7_1 = $32_1 + 3 | 0;
               block51 : {
                if ($25_1 & 8192) {
                 break block51
                }
                if ($7_1 >>> 0 >= $20_1 >>> 0) {
                 break block51
                }
                $5_1 = $20_1 - $7_1 | 0;
                $8_1 = $5_1 >>> 0 < 256;
                $12_1 = $8_1 ? $5_1 : 256;
                if ($12_1) {
                 $49($6_1 + 7872 | 0, 32, $12_1)
                }
                if (!$8_1) {
                 while (1) {
                  if (!(HEAPU8[$0_1 | 0] & 32)) {
                   $2($6_1 + 7872 | 0, 256, $0_1)
                  }
                  $5_1 = $5_1 - 256 | 0;
                  if ($5_1 >>> 0 > 255) {
                   continue
                  }
                  break;
                 };
                 $11_1 = HEAP32[$0_1 >> 2];
                }
                if ($11_1 & 32) {
                 break block51
                }
                $2($6_1 + 7872 | 0, $5_1, $0_1);
                $11_1 = HEAP32[$0_1 >> 2];
               }
               if (!($11_1 & 32)) {
                $2($37_1, $32_1, $0_1);
                $11_1 = HEAP32[$0_1 >> 2];
               }
               if (!($11_1 & 32)) {
                $5_1 = $29_1 & 32;
                $2($9_1 ? ($5_1 ? 67298 : 67472) : $5_1 ? 67302 : 67497, 3, $0_1);
               }
               block52 : {
                if (($25_1 & 73728) != 8192) {
                 break block52
                }
                if ($7_1 >>> 0 >= $20_1 >>> 0) {
                 break block52
                }
                $5_1 = $20_1 - $7_1 | 0;
                $9_1 = $5_1 >>> 0 < 256;
                $8_1 = $9_1 ? $5_1 : 256;
                if ($8_1) {
                 $49($6_1 + 7872 | 0, 32, $8_1)
                }
                if (!$9_1) {
                 while (1) {
                  if (!(HEAPU8[$0_1 | 0] & 32)) {
                   $2($6_1 + 7872 | 0, 256, $0_1)
                  }
                  $5_1 = $5_1 - 256 | 0;
                  if ($5_1 >>> 0 > 255) {
                   continue
                  }
                  break;
                 }
                }
                if (HEAPU8[$0_1 | 0] & 32) {
                 break block52
                }
                $2($6_1 + 7872 | 0, $5_1, $0_1);
               }
               $5_1 = $7_1 >>> 0 < $20_1 >>> 0 ? $20_1 : $7_1;
               continue;
              }
              $11_1 = $6_1 + 352 | 0;
              $21_1 = $6_1 + 492 | 0;
              $5_1 = 0;
              $9_1 = global$0 - 16 | 0;
              global$0 = $9_1;
              block53 : {
               if ($44($15_1, $16_1, $14_1, $13_1, $15_1, $22_1, $14_1, $13_1)) {
                break block53
               }
               $17_1 = $13_1 >>> 16 | 0;
               $8_1 = $17_1 & 32767;
               if (($8_1 | 0) == 32767) {
                break block53
               }
               if (!$8_1) {
                if (!($14_1 | $15_1 | ($13_1 & 65535 | $16_1))) {
                 break block53
                }
                $26_1 = $18_1 << 16 | $16_1 >>> 16;
                $24_1 = $13_1 << 16 | $18_1 >>> 16;
                $22_1 = Math_clz32($24_1);
                $8_1 = ($22_1 | 0) == 32 ? Math_clz32($26_1) + 32 | 0 : $22_1;
                $22_1 = Math_clz32($16_1 << 16 | $15_1 >>> 16);
                $5_1 = $24_1 | $26_1 ? $8_1 : (($22_1 | 0) == 32 ? Math_clz32($15_1 << 16) + 32 | 0 : $22_1) - -64 | 0;
                $47($9_1, $15_1, $16_1, $14_1, $13_1, $5_1 + 1 & 127);
                $8_1 = ($5_1 & 127) >>> 0 < 111;
                $15_1 = $8_1 ? HEAP32[$9_1 >> 2] : 0;
                $16_1 = $8_1 ? HEAP32[$9_1 + 4 >> 2] : 0;
                $5_1 = -16382 - $5_1 | 0;
                $14_1 = $8_1 ? HEAP32[$9_1 + 8 >> 2] : 0;
                $13_1 = $13_1 & -2147483648 | ($8_1 ? HEAP32[$9_1 + 12 >> 2] & 65535 : 0) | 1073610752;
                break block53;
               }
               $13_1 = $13_1 & -2147418113 | 1073610752;
               $5_1 = ($17_1 & 32767) - 16382 | 0;
              }
              HEAP32[$21_1 >> 2] = $5_1;
              HEAP32[$11_1 + 8 >> 2] = $14_1;
              HEAP32[$11_1 + 12 >> 2] = $13_1;
              HEAP32[$11_1 >> 2] = $15_1;
              HEAP32[$11_1 + 4 >> 2] = $16_1;
              global$0 = $9_1 + 16 | 0;
              $14_1 = HEAP32[$6_1 + 352 >> 2];
              $13_1 = HEAP32[$6_1 + 356 >> 2];
              $15_1 = HEAP32[$6_1 + 360 >> 2];
              $16_1 = HEAP32[$6_1 + 364 >> 2];
              $43($6_1 + 336 | 0, $14_1, $13_1, $15_1, $16_1, $14_1, $13_1, $15_1, $16_1);
              block56 : {
               block54 : {
                $14_1 = HEAP32[$6_1 + 336 >> 2];
                $13_1 = HEAP32[$6_1 + 340 >> 2];
                $15_1 = HEAP32[$6_1 + 344 >> 2];
                $16_1 = HEAP32[$6_1 + 348 >> 2];
                if ($45($14_1, $13_1, $15_1, $16_1, 0, 0, 0, 0)) {
                 $5_1 = HEAP32[$6_1 + 492 >> 2];
                 HEAP32[$6_1 + 492 >> 2] = $5_1 - 1;
                 $30_1 = $29_1 | 32;
                 if (($30_1 | 0) != 97) {
                  break block54
                 }
                 break block55;
                }
                $30_1 = $29_1 | 32;
                if (($30_1 | 0) == 97) {
                 break block55
                }
                $8_1 = HEAP32[$6_1 + 492 >> 2];
                $11_1 = $7_1 ? 6 : $10_1;
                break block56;
               }
               $40($6_1 + 320 | 0, $14_1, $13_1, $15_1, $16_1, 0, 1075511296);
               $8_1 = $5_1 - 29 | 0;
               HEAP32[$6_1 + 492 >> 2] = $8_1;
               $15_1 = HEAP32[$6_1 + 328 >> 2];
               $16_1 = HEAP32[$6_1 + 332 >> 2];
               $14_1 = HEAP32[$6_1 + 320 >> 2];
               $13_1 = HEAP32[$6_1 + 324 >> 2];
               $11_1 = $7_1 ? 6 : $10_1;
              }
              $34_1 = ($8_1 | 0) < 0;
              $21_1 = ($6_1 + 496 | 0) + ($34_1 ? 0 : 6912) | 0;
              $7_1 = $21_1;
              while (1) {
               $5_1 = 0;
               $9_1 = global$0 - 16 | 0;
               global$0 = $9_1;
               block57 : {
                if (($16_1 | 0) < 0) {
                 break block57
                }
                $10_1 = $16_1 >>> 16 | 0;
                $17_1 = $10_1 & 32767;
                if ($17_1 >>> 0 < 16383) {
                 break block57
                }
                $5_1 = -1;
                if ($17_1 - 16415 >>> 0 < 4294967264) {
                 break block57
                }
                $46($9_1, $14_1, $13_1, $15_1, $16_1 & 65535 | 65536, 111 - $10_1 & 127);
                $5_1 = HEAP32[$9_1 >> 2];
               }
               global$0 = $9_1 + 16 | 0;
               HEAP32[$7_1 >> 2] = $5_1;
               $26_1 = 0;
               $24_1 = 0;
               $9_1 = global$0 - 16 | 0;
               global$0 = $9_1;
               $10_1 = $6_1 + 304 | 0;
               if ($5_1) {
                $19_1 = $5_1;
                $5_1 = Math_clz32($5_1) ^ 31;
                $47($9_1, $19_1, 0, 0, 0, 112 - $5_1 | 0);
                $22_1 = 0;
                $19_1 = $22_1 + HEAP32[$9_1 + 8 >> 2] | 0;
                $26_1 = $19_1;
                $24_1 = (HEAP32[$9_1 + 12 >> 2] ^ 65536) + ($5_1 << 16) | 0;
                $24_1 = ($22_1 >>> 0 > $19_1 >>> 0 ? $24_1 + 1 | 0 : $24_1) + 1073676288 | 0;
                $22_1 = HEAP32[$9_1 >> 2];
                $18_1 = HEAP32[$9_1 + 4 >> 2];
               } else {
                $22_1 = 0;
                $18_1 = 0;
               }
               HEAP32[$10_1 >> 2] = $22_1;
               HEAP32[$10_1 + 4 >> 2] = $18_1;
               HEAP32[$10_1 + 8 >> 2] = $26_1;
               HEAP32[$10_1 + 12 >> 2] = $24_1;
               global$0 = $9_1 + 16 | 0;
               $41($6_1 + 288 | 0, $14_1, $13_1, $15_1, $16_1, HEAP32[$6_1 + 304 >> 2], HEAP32[$6_1 + 308 >> 2], HEAP32[$6_1 + 312 >> 2], HEAP32[$6_1 + 316 >> 2]);
               $40($6_1 + 272 | 0, HEAP32[$6_1 + 288 >> 2], HEAP32[$6_1 + 292 >> 2], HEAP32[$6_1 + 296 >> 2], HEAP32[$6_1 + 300 >> 2], 1342177280, 1075633366);
               $7_1 = $7_1 + 4 | 0;
               $14_1 = HEAP32[$6_1 + 272 >> 2];
               $13_1 = HEAP32[$6_1 + 276 >> 2];
               $15_1 = HEAP32[$6_1 + 280 >> 2];
               $16_1 = HEAP32[$6_1 + 284 >> 2];
               if ($45($14_1, $13_1, $15_1, $16_1, 0, 0, 0, 0)) {
                continue
               }
               break;
              };
              block58 : {
               if (($8_1 | 0) <= 0) {
                $5_1 = $7_1;
                $9_1 = $21_1;
                break block58;
               }
               $9_1 = $21_1;
               while (1) {
                $8_1 = $8_1 >>> 0 >= 29 ? 29 : $8_1;
                $5_1 = $7_1 - 4 | 0;
                block59 : {
                 if ($9_1 >>> 0 > $5_1 >>> 0) {
                  break block59
                 }
                 $26_1 = $8_1;
                 $14_1 = 0;
                 $13_1 = 0;
                 while (1) {
                  $24_1 = HEAP32[$5_1 >> 2];
                  $22_1 = $26_1 & 31;
                  if (($26_1 & 63) >>> 0 >= 32) {
                   $18_1 = $24_1 << $22_1;
                   $19_1 = 0;
                  } else {
                   $18_1 = (1 << $22_1) - 1 & $24_1 >>> 32 - $22_1;
                   $19_1 = $24_1 << $22_1;
                  }
                  $22_1 = $19_1 + $14_1 | 0;
                  $15_1 = $22_1;
                  $19_1 = $13_1 + $18_1 | 0;
                  $16_1 = $14_1 >>> 0 > $15_1 >>> 0 ? $19_1 + 1 | 0 : $19_1;
                  $14_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($15_1, $16_1, 1e9);
                  $13_1 = i64toi32_i32$HIGH_BITS;
                  (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = $15_1 - __wasm_i64_mul($14_1, $13_1, 1e9, 0) | 0), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
                  $5_1 = $5_1 - 4 | 0;
                  if ($9_1 >>> 0 <= $5_1 >>> 0) {
                   continue
                  }
                  break;
                 };
                 if (!$16_1 & $15_1 >>> 0 < 1e9) {
                  break block59
                 }
                 $9_1 = $9_1 - 4 | 0;
                 HEAP32[$9_1 >> 2] = $14_1;
                }
                while (1) {
                 $5_1 = $7_1;
                 if ($5_1 >>> 0 > $9_1 >>> 0) {
                  $7_1 = $5_1 - 4 | 0;
                  if (!HEAP32[$7_1 >> 2]) {
                   continue
                  }
                 }
                 break;
                };
                $8_1 = HEAP32[$6_1 + 492 >> 2] - $8_1 | 0;
                HEAP32[$6_1 + 492 >> 2] = $8_1;
                $7_1 = $5_1;
                if (($8_1 | 0) > 0) {
                 continue
                }
                break;
               };
              }
              if (($8_1 | 0) < 0) {
               $27_1 = (($11_1 + 45 >>> 0) / 9 | 0) + 1 | 0;
               $18_1 = ($30_1 | 0) == 102;
               while (1) {
                $7_1 = 0 - $8_1 | 0;
                $10_1 = $7_1 >>> 0 >= 9 ? 9 : $7_1;
                block60 : {
                 if ($5_1 >>> 0 <= $9_1 >>> 0) {
                  $7_1 = HEAP32[$9_1 >> 2] ? 0 : 4;
                  break block60;
                 }
                 $17_1 = 1e9 >>> $10_1 | 0;
                 $23_1 = -1 << $10_1 ^ -1;
                 $8_1 = 0;
                 $7_1 = $9_1;
                 while (1) {
                  $12_1 = HEAP32[$7_1 >> 2];
                  HEAP32[$7_1 >> 2] = $8_1 + ($12_1 >>> $10_1 | 0);
                  $8_1 = Math_imul($17_1, $12_1 & $23_1);
                  $7_1 = $7_1 + 4 | 0;
                  if ($5_1 >>> 0 > $7_1 >>> 0) {
                   continue
                  }
                  break;
                 };
                 $7_1 = HEAP32[$9_1 >> 2] ? 0 : 4;
                 if (!$8_1) {
                  break block60
                 }
                 HEAP32[$5_1 >> 2] = $8_1;
                 $5_1 = $5_1 + 4 | 0;
                }
                $8_1 = $10_1 + HEAP32[$6_1 + 492 >> 2] | 0;
                HEAP32[$6_1 + 492 >> 2] = $8_1;
                $9_1 = $7_1 + $9_1 | 0;
                $7_1 = $18_1 ? $21_1 : $9_1;
                $5_1 = ($27_1 | 0) < $5_1 - $7_1 >> 2 ? $7_1 + ($27_1 << 2) | 0 : $5_1;
                if (($8_1 | 0) < 0) {
                 continue
                }
                break;
               };
              }
              $12_1 = 0;
              block61 : {
               if ($5_1 >>> 0 <= $9_1 >>> 0) {
                break block61
               }
               $12_1 = Math_imul($21_1 - $9_1 >> 2, 9);
               $8_1 = HEAP32[$9_1 >> 2];
               if ($8_1 >>> 0 < 10) {
                break block61
               }
               $7_1 = 10;
               while (1) {
                $12_1 = $12_1 + 1 | 0;
                $7_1 = Math_imul($7_1, 10);
                if ($7_1 >>> 0 <= $8_1 >>> 0) {
                 continue
                }
                break;
               };
              }
              $23_1 = ($30_1 | 0) == 103;
              $7_1 = ($11_1 - (($30_1 | 0) != 102 ? $12_1 : 0) | 0) - ($23_1 & ($11_1 | 0) != 0) | 0;
              if (($7_1 | 0) < (Math_imul($5_1 - $21_1 >> 2, 9) - 9 | 0)) {
               $30_1 = $34_1 ? -65532 : -58620;
               $8_1 = $7_1 + 147456 | 0;
               $10_1 = ($8_1 | 0) / 9 | 0;
               $34_1 = $10_1 << 2;
               $17_1 = ($30_1 + ($6_1 + 496 | 0) | 0) + $34_1 | 0;
               $7_1 = 10;
               $10_1 = $8_1 - Math_imul($10_1, 9) | 0;
               block62 : {
                if (($10_1 | 0) > 7) {
                 break block62
                }
                $27_1 = 8 - $10_1 | 0;
                $8_1 = $27_1 & 7;
                if ($10_1 - 1 >>> 0 >= 7) {
                 $10_1 = $27_1 & -8;
                 while (1) {
                  $7_1 = Math_imul($7_1, 1e8);
                  $10_1 = $10_1 - 8 | 0;
                  if ($10_1) {
                   continue
                  }
                  break;
                 };
                 if (!$8_1) {
                  break block62
                 }
                }
                while (1) {
                 $7_1 = Math_imul($7_1, 10);
                 $8_1 = $8_1 - 1 | 0;
                 if ($8_1) {
                  continue
                 }
                 break;
                };
               }
               $8_1 = HEAP32[$17_1 >> 2];
               $18_1 = ($8_1 >>> 0) / ($7_1 >>> 0) | 0;
               $10_1 = $8_1 - Math_imul($7_1, $18_1) | 0;
               $27_1 = $17_1 + 4 | 0;
               block63 : {
                if (!$10_1 & ($5_1 | 0) == ($27_1 | 0)) {
                 break block63
                }
                block64 : {
                 if (!($18_1 & 1)) {
                  $13_1 = 1081081856;
                  $15_1 = 0;
                  if (($7_1 | 0) != 1e9) {
                   break block64
                  }
                  if ($9_1 >>> 0 >= $17_1 >>> 0) {
                   break block64
                  }
                  if (!(HEAP8[$17_1 - 4 | 0] & 1)) {
                   break block64
                  }
                 }
                 $13_1 = 1081081856;
                 $15_1 = 1;
                }
                $26_1 = 0;
                $19_1 = ($5_1 | 0) == ($27_1 | 0) ? 1073676288 : 1073709056;
                $27_1 = $7_1 >>> 1 | 0;
                $24_1 = $10_1 >>> 0 < $27_1 >>> 0 ? 1073610752 : ($27_1 | 0) != ($10_1 | 0) ? 1073709056 : $19_1;
                block65 : {
                 if ($33_1) {
                  break block65
                 }
                 if (HEAPU8[$37_1 | 0] != 45) {
                  break block65
                 }
                 $24_1 = $24_1 | -2147483648;
                 $13_1 = -1066401792;
                }
                $8_1 = $8_1 - $10_1 | 0;
                HEAP32[$17_1 >> 2] = $8_1;
                $43($6_1 + 256 | 0, $15_1, 0, 0, $13_1, 0, 0, $26_1, $24_1);
                if (!$45(HEAP32[$6_1 + 256 >> 2], HEAP32[$6_1 + 260 >> 2], HEAP32[$6_1 + 264 >> 2], HEAP32[$6_1 + 268 >> 2], $15_1, 0, 0, $13_1)) {
                 break block63
                }
                $7_1 = $7_1 + $8_1 | 0;
                HEAP32[$17_1 >> 2] = $7_1;
                if ($7_1 >>> 0 >= 1e9) {
                 $7_1 = ($30_1 + $34_1 | 0) + $40_1 | 0;
                 while (1) {
                  HEAP32[$7_1 + 4 >> 2] = 0;
                  if ($7_1 >>> 0 < $9_1 >>> 0) {
                   $9_1 = $9_1 - 4 | 0;
                   HEAP32[$9_1 >> 2] = 0;
                  }
                  $8_1 = HEAP32[$7_1 >> 2] + 1 | 0;
                  HEAP32[$7_1 >> 2] = $8_1;
                  $7_1 = $7_1 - 4 | 0;
                  if ($8_1 >>> 0 > 999999999) {
                   continue
                  }
                  break;
                 };
                 $17_1 = $7_1 + 4 | 0;
                }
                $12_1 = Math_imul($21_1 - $9_1 >> 2, 9);
                $8_1 = HEAP32[$9_1 >> 2];
                if ($8_1 >>> 0 < 10) {
                 break block63
                }
                $7_1 = 10;
                while (1) {
                 $12_1 = $12_1 + 1 | 0;
                 $7_1 = Math_imul($7_1, 10);
                 if ($7_1 >>> 0 <= $8_1 >>> 0) {
                  continue
                 }
                 break;
                };
               }
               $7_1 = $17_1 + 4 | 0;
               $5_1 = $5_1 >>> 0 > $7_1 >>> 0 ? $7_1 : $5_1;
              }
              $7_1 = $5_1 - $21_1 | 0;
              while (1) {
               block66 : {
                $8_1 = $7_1;
                $17_1 = $5_1;
                $10_1 = $9_1 >>> 0 >= $5_1 >>> 0;
                if ($10_1) {
                 break block66
                }
                $7_1 = $7_1 - 4 | 0;
                $5_1 = $5_1 - 4 | 0;
                if (!HEAP32[$5_1 >> 2]) {
                 continue
                }
               }
               break;
              };
              block67 : {
               if (!$23_1) {
                $27_1 = $25_1 & 8;
                break block67;
               }
               $5_1 = $11_1 ? $11_1 : 1;
               $7_1 = ($12_1 | 0) < ($5_1 | 0) & ($12_1 | 0) > -5;
               $11_1 = ($7_1 ? $12_1 ^ -1 : -1) + $5_1 | 0;
               $29_1 = $29_1 + ($7_1 ? -1 : -2) | 0;
               $27_1 = $25_1 & 8;
               if ($27_1) {
                break block67
               }
               $5_1 = -9;
               block68 : {
                if ($10_1) {
                 break block68
                }
                $10_1 = HEAP32[$17_1 - 4 >> 2];
                if (!$10_1) {
                 break block68
                }
                $5_1 = 0;
                if (($10_1 >>> 0) % 10 | 0) {
                 break block68
                }
                $7_1 = 10;
                while (1) {
                 $5_1 = $5_1 - 1 | 0;
                 $7_1 = Math_imul($7_1, 10);
                 if (!(($10_1 >>> 0) % ($7_1 >>> 0) | 0)) {
                  continue
                 }
                 break;
                };
               }
               $7_1 = Math_imul($8_1 >> 2, 9);
               if (($29_1 & -33) == 70) {
                $27_1 = 0;
                $5_1 = ($5_1 + $7_1 | 0) - 9 | 0;
                $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
                $11_1 = ($5_1 | 0) > ($11_1 | 0) ? $11_1 : $5_1;
                break block67;
               }
               $27_1 = 0;
               $5_1 = ($5_1 + ($7_1 + $12_1 | 0) | 0) - 9 | 0;
               $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
               $11_1 = ($5_1 | 0) > ($11_1 | 0) ? $11_1 : $5_1;
              }
              $30_1 = $11_1 | $27_1;
              if ((($30_1 ? 2147483645 : 2147483646) | 0) < ($11_1 | 0)) {
               break block
              }
              $18_1 = ((($30_1 | 0) != 0) + $11_1 | 0) + 1 | 0;
              $34_1 = ($29_1 & -33) != 70;
              block69 : {
               if (!$34_1) {
                if (($18_1 ^ 2147483647) < ($12_1 | 0)) {
                 break block
                }
                $5_1 = ($12_1 | 0) > 0 ? $12_1 : 0;
                break block69;
               }
               block70 : {
                if (!$12_1) {
                 $8_1 = $35_1;
                 $7_1 = $8_1;
                 break block70;
                }
                $5_1 = $12_1 >> 31;
                $5_1 = ($5_1 ^ $12_1) - $5_1 | 0;
                $8_1 = $35_1;
                $7_1 = $8_1;
                while (1) {
                 $7_1 = $7_1 - 1 | 0;
                 $10_1 = ($5_1 >>> 0) / 10 | 0;
                 HEAP8[$7_1 | 0] = $5_1 - Math_imul($10_1, 10) | 48;
                 $8_1 = $8_1 - 1 | 0;
                 $23_1 = $5_1 >>> 0 > 9;
                 $5_1 = $10_1;
                 if ($23_1) {
                  continue
                 }
                 break;
                };
               }
               block71 : {
                if (($35_1 - $8_1 | 0) > 1) {
                 break block71
                }
                $7_1 = ($45_1 - $8_1 | 0) + $7_1 | 0;
                $5_1 = ($8_1 - $6_1 | 0) - 446 | 0;
                if (!$5_1) {
                 break block71
                }
                $49($7_1, 48, $5_1);
               }
               $33_1 = $7_1 - 2 | 0;
               HEAP8[$33_1 | 0] = $29_1;
               HEAP8[$7_1 - 1 | 0] = ($12_1 | 0) < 0 ? 45 : 43;
               $5_1 = $35_1 - $33_1 | 0;
               if (($5_1 | 0) > ($18_1 ^ 2147483647)) {
                break block
               }
              }
              $5_1 = $5_1 + $18_1 | 0;
              if (($5_1 | 0) > ($32_1 ^ 2147483647)) {
               break block
              }
              $23_1 = $5_1 + $32_1 | 0;
              $25_1 = $25_1 & 73728;
              block72 : {
               if ($25_1) {
                break block72
               }
               if (($20_1 | 0) <= ($23_1 | 0)) {
                break block72
               }
               $5_1 = $20_1 - $23_1 | 0;
               $7_1 = $5_1 >>> 0 < 256;
               $8_1 = $7_1 ? $5_1 : 256;
               if ($8_1) {
                $49($6_1 + 7872 | 0, 32, $8_1)
               }
               if (!$7_1) {
                while (1) {
                 if (!(HEAPU8[$0_1 | 0] & 32)) {
                  $2($6_1 + 7872 | 0, 256, $0_1)
                 }
                 $5_1 = $5_1 - 256 | 0;
                 if ($5_1 >>> 0 > 255) {
                  continue
                 }
                 break;
                }
               }
               if (HEAPU8[$0_1 | 0] & 32) {
                break block72
               }
               $2($6_1 + 7872 | 0, $5_1, $0_1);
              }
              if (!(HEAPU8[$0_1 | 0] & 32)) {
               $2($37_1, $32_1, $0_1)
              }
              block73 : {
               if (($25_1 | 0) != 65536) {
                break block73
               }
               if (($20_1 | 0) <= ($23_1 | 0)) {
                break block73
               }
               $5_1 = $20_1 - $23_1 | 0;
               $7_1 = $5_1 >>> 0 < 256;
               $8_1 = $7_1 ? $5_1 : 256;
               if ($8_1) {
                $49($6_1 + 7872 | 0, 48, $8_1)
               }
               if (!$7_1) {
                while (1) {
                 if (!(HEAPU8[$0_1 | 0] & 32)) {
                  $2($6_1 + 7872 | 0, 256, $0_1)
                 }
                 $5_1 = $5_1 - 256 | 0;
                 if ($5_1 >>> 0 > 255) {
                  continue
                 }
                 break;
                }
               }
               if (HEAPU8[$0_1 | 0] & 32) {
                break block73
               }
               $2($6_1 + 7872 | 0, $5_1, $0_1);
              }
              if ($34_1) {
               break block74
              }
              $12_1 = $9_1 >>> 0 > $21_1 >>> 0 ? $21_1 : $9_1;
              $10_1 = $12_1;
              while (1) {
               block75 : {
                block76 : {
                 $5_1 = HEAP32[$10_1 >> 2];
                 block77 : {
                  if ($5_1) {
                   $7_1 = 8;
                   while (1) {
                    $9_1 = ($5_1 >>> 0) / 10 | 0;
                    HEAP8[$7_1 + ($6_1 + 448 | 0) | 0] = $5_1 - Math_imul($9_1, 10) | 48;
                    $7_1 = $7_1 - 1 | 0;
                    $8_1 = $5_1 >>> 0 > 9;
                    $5_1 = $9_1;
                    if ($8_1) {
                     continue
                    }
                    break;
                   };
                   $9_1 = $7_1 + 1 | 0;
                   $5_1 = $9_1 + ($6_1 + 448 | 0) | 0;
                   if (($10_1 | 0) != ($12_1 | 0)) {
                    if (($7_1 + 2 | 0) < 2) {
                     break block75
                    }
                    break block76;
                   }
                   if (($7_1 | 0) != 8) {
                    break block75
                   }
                   break block77;
                  }
                  $9_1 = 9;
                  if (($10_1 | 0) != ($12_1 | 0)) {
                   break block76
                  }
                 }
                 HEAP8[$6_1 + 456 | 0] = 48;
                 $5_1 = $39_1;
                 break block75;
                }
                $5_1 = $9_1 + $44_1 | 0;
                $5_1 = $5_1 >>> 0 > $6_1 + 448 >>> 0 ? $6_1 + 448 | 0 : $5_1;
                $7_1 = (($6_1 + 448 | 0) + $9_1 | 0) - $5_1 | 0;
                if (!$7_1) {
                 break block75
                }
                $49($5_1, 48, $7_1);
               }
               if (!(HEAPU8[$0_1 | 0] & 32)) {
                $2($5_1, $38_1 - $5_1 | 0, $0_1)
               }
               $10_1 = $10_1 + 4 | 0;
               if ($21_1 >>> 0 >= $10_1 >>> 0) {
                continue
               }
               break;
              };
              block78 : {
               if (!$30_1) {
                break block78
               }
               if (HEAPU8[$0_1 | 0] & 32) {
                break block78
               }
               $2(67577, 1, $0_1);
              }
              block79 : {
               if (($11_1 | 0) <= 0) {
                $5_1 = $11_1;
                break block79;
               }
               if ($10_1 >>> 0 >= $17_1 >>> 0) {
                $5_1 = $11_1;
                break block79;
               }
               while (1) {
                $5_1 = HEAP32[$10_1 >> 2];
                block81 : {
                 block80 : {
                  if (!$5_1) {
                   $7_1 = $38_1;
                   $9_1 = $7_1;
                   break block80;
                  }
                  $9_1 = $38_1;
                  $7_1 = $9_1;
                  while (1) {
                   $7_1 = $7_1 - 1 | 0;
                   $8_1 = ($5_1 >>> 0) / 10 | 0;
                   HEAP8[$7_1 | 0] = $5_1 - Math_imul($8_1, 10) | 48;
                   $9_1 = $9_1 - 1 | 0;
                   $12_1 = $5_1 >>> 0 > 9;
                   $5_1 = $8_1;
                   if ($12_1) {
                    continue
                   }
                   break;
                  };
                  if ($6_1 + 448 >>> 0 >= $7_1 >>> 0) {
                   break block81
                  }
                 }
                 $7_1 = (($6_1 + 448 | 0) + $7_1 | 0) - $9_1 | 0;
                 $5_1 = $9_1 - ($6_1 + 448 | 0) | 0;
                 if (!$5_1) {
                  break block81
                 }
                 $49($7_1, 48, $5_1);
                }
                if (!(HEAPU8[$0_1 | 0] & 32)) {
                 $2($7_1, $11_1 >>> 0 >= 9 ? 9 : $11_1, $0_1)
                }
                $5_1 = $11_1 - 9 | 0;
                $10_1 = $10_1 + 4 | 0;
                if ($17_1 >>> 0 <= $10_1 >>> 0) {
                 break block79
                }
                $7_1 = ($11_1 | 0) > 9;
                $11_1 = $5_1;
                if ($7_1) {
                 continue
                }
                break;
               };
              }
              $10($0_1, 48, $5_1 + 9 | 0, 9, 0);
              break block82;
             }
             HEAP32[17229] = 28;
             break block16;
            }
            $11_1 = 0;
            $21_1 = 67242;
            $5_1 = $31_1;
            $17_1 = $25_1;
            $12_1 = $10_1;
            break block41;
           }
           block83 : {
            if (($11_1 | 0) < 0) {
             break block83
            }
            $17_1 = $9_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $9_1 + 4 | 0;
            $10_1 = $9_1;
            while (1) {
             $5_1 = HEAP32[$10_1 >> 2];
             block84 : {
              if ($5_1) {
               $7_1 = $38_1;
               while (1) {
                $7_1 = $7_1 - 1 | 0;
                $8_1 = ($5_1 >>> 0) / 10 | 0;
                HEAP8[$7_1 | 0] = $5_1 - Math_imul($8_1, 10) | 48;
                $12_1 = $5_1 >>> 0 < 10;
                $5_1 = $8_1;
                if (!$12_1) {
                 continue
                }
                break;
               };
               break block84;
              }
              HEAP8[$6_1 + 456 | 0] = 48;
              $7_1 = $39_1;
             }
             block85 : {
              if (($9_1 | 0) != ($10_1 | 0)) {
               if ($6_1 + 448 >>> 0 >= $7_1 >>> 0) {
                break block85
               }
               $5_1 = $7_1 - ($6_1 + 448 | 0) | 0;
               if ($5_1) {
                $49($6_1 + 448 | 0, 48, $5_1)
               }
               $7_1 = $6_1 + 448 | 0;
               break block85;
              }
              if (!(HEAPU8[$0_1 | 0] & 32)) {
               $2($7_1, 1, $0_1)
              }
              $7_1 = $7_1 + 1 | 0;
              if (!($11_1 | $27_1)) {
               break block85
              }
              if (HEAPU8[$0_1 | 0] & 32) {
               break block85
              }
              $2(67577, 1, $0_1);
             }
             $5_1 = $38_1 - $7_1 | 0;
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $2($7_1, ($5_1 | 0) < ($11_1 | 0) ? $5_1 : $11_1, $0_1)
             }
             $11_1 = $11_1 - $5_1 | 0;
             $10_1 = $10_1 + 4 | 0;
             if ($17_1 >>> 0 <= $10_1 >>> 0) {
              break block83
             }
             if (($11_1 | 0) >= 0) {
              continue
             }
             break;
            };
           }
           $10($0_1, 48, $11_1 + 18 | 0, 18, 0);
           if (HEAPU8[$0_1 | 0] & 32) {
            break block82
           }
           $2($33_1, $35_1 - $33_1 | 0, $0_1);
          }
          block86 : {
           if (($25_1 | 0) != 8192) {
            break block86
           }
           if (($20_1 | 0) <= ($23_1 | 0)) {
            break block86
           }
           $5_1 = $20_1 - $23_1 | 0;
           $7_1 = $5_1 >>> 0 < 256;
           $9_1 = $7_1 ? $5_1 : 256;
           if ($9_1) {
            $49($6_1 + 7872 | 0, 32, $9_1)
           }
           if (!$7_1) {
            while (1) {
             if (!(HEAPU8[$0_1 | 0] & 32)) {
              $2($6_1 + 7872 | 0, 256, $0_1)
             }
             $5_1 = $5_1 - 256 | 0;
             if ($5_1 >>> 0 > 255) {
              continue
             }
             break;
            }
           }
           if (HEAPU8[$0_1 | 0] & 32) {
            break block86
           }
           $2($6_1 + 7872 | 0, $5_1, $0_1);
          }
          $5_1 = ($20_1 | 0) > ($23_1 | 0) ? $20_1 : $23_1;
          continue;
         }
         $11_1 = ($29_1 << 26 >> 31 & 9) + $37_1 | 0;
         block87 : {
          if ($10_1 >>> 0 > 26) {
           break block87
          }
          $5_1 = 27 - $10_1 | 0;
          $7_1 = $5_1 & 7;
          block88 : {
           if (!$7_1) {
            $26_1 = 0;
            $24_1 = 1073938432;
            $22_1 = 0;
            $19_1 = 0;
            break block88;
           }
           $5_1 = $10_1 - 27 | 0;
           $26_1 = 0;
           $24_1 = 1073938432;
           $22_1 = 0;
           $19_1 = 0;
           while (1) {
            $40($6_1 + 240 | 0, $22_1, $19_1, $26_1, $24_1, 0, 1073938432);
            $5_1 = $5_1 + 1 | 0;
            $26_1 = HEAP32[$6_1 + 248 >> 2];
            $24_1 = HEAP32[$6_1 + 252 >> 2];
            $22_1 = HEAP32[$6_1 + 240 >> 2];
            $19_1 = HEAP32[$6_1 + 244 >> 2];
            $7_1 = $7_1 - 1 | 0;
            if ($7_1) {
             continue
            }
            break;
           };
           $5_1 = 0 - $5_1 | 0;
          }
          if ($10_1 >>> 0 <= 19) {
           while (1) {
            $40($6_1 + 224 | 0, $22_1, $19_1, $26_1, $24_1, 0, 1073938432);
            $40($6_1 + 208 | 0, HEAP32[$6_1 + 224 >> 2], HEAP32[$6_1 + 228 >> 2], HEAP32[$6_1 + 232 >> 2], HEAP32[$6_1 + 236 >> 2], 0, 1073938432);
            $40($6_1 + 192 | 0, HEAP32[$6_1 + 208 >> 2], HEAP32[$6_1 + 212 >> 2], HEAP32[$6_1 + 216 >> 2], HEAP32[$6_1 + 220 >> 2], 0, 1073938432);
            $40($6_1 + 176 | 0, HEAP32[$6_1 + 192 >> 2], HEAP32[$6_1 + 196 >> 2], HEAP32[$6_1 + 200 >> 2], HEAP32[$6_1 + 204 >> 2], 0, 1073938432);
            $40($6_1 + 160 | 0, HEAP32[$6_1 + 176 >> 2], HEAP32[$6_1 + 180 >> 2], HEAP32[$6_1 + 184 >> 2], HEAP32[$6_1 + 188 >> 2], 0, 1073938432);
            $40($6_1 + 144 | 0, HEAP32[$6_1 + 160 >> 2], HEAP32[$6_1 + 164 >> 2], HEAP32[$6_1 + 168 >> 2], HEAP32[$6_1 + 172 >> 2], 0, 1073938432);
            $40($6_1 + 128 | 0, HEAP32[$6_1 + 144 >> 2], HEAP32[$6_1 + 148 >> 2], HEAP32[$6_1 + 152 >> 2], HEAP32[$6_1 + 156 >> 2], 0, 1073938432);
            $40($6_1 + 112 | 0, HEAP32[$6_1 + 128 >> 2], HEAP32[$6_1 + 132 >> 2], HEAP32[$6_1 + 136 >> 2], HEAP32[$6_1 + 140 >> 2], 0, 1073938432);
            $26_1 = HEAP32[$6_1 + 120 >> 2];
            $24_1 = HEAP32[$6_1 + 124 >> 2];
            $22_1 = HEAP32[$6_1 + 112 >> 2];
            $19_1 = HEAP32[$6_1 + 116 >> 2];
            $5_1 = $5_1 - 8 | 0;
            if ($5_1) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$11_1 | 0] == 45) {
           $41($6_1 - -64 | 0, $14_1, $13_1, $15_1, $16_1 ^ -2147483648, $22_1, $19_1, $26_1, $24_1);
           $43($6_1 + 48 | 0, $22_1, $19_1, $26_1, $24_1, HEAP32[$6_1 + 64 >> 2], HEAP32[$6_1 + 68 >> 2], HEAP32[$6_1 + 72 >> 2], HEAP32[$6_1 + 76 >> 2]);
           $15_1 = HEAP32[$6_1 + 56 >> 2];
           $16_1 = HEAP32[$6_1 + 60 >> 2] ^ -2147483648;
           $14_1 = HEAP32[$6_1 + 48 >> 2];
           $13_1 = HEAP32[$6_1 + 52 >> 2];
           break block87;
          }
          $43($6_1 + 96 | 0, $14_1, $13_1, $15_1, $16_1, $22_1, $19_1, $26_1, $24_1);
          $41($6_1 + 80 | 0, HEAP32[$6_1 + 96 >> 2], HEAP32[$6_1 + 100 >> 2], HEAP32[$6_1 + 104 >> 2], HEAP32[$6_1 + 108 >> 2], $22_1, $19_1, $26_1, $24_1);
          $15_1 = HEAP32[$6_1 + 88 >> 2];
          $16_1 = HEAP32[$6_1 + 92 >> 2];
          $14_1 = HEAP32[$6_1 + 80 >> 2];
          $13_1 = HEAP32[$6_1 + 84 >> 2];
         }
         $12_1 = HEAP32[$6_1 + 492 >> 2];
         block89 : {
          if ($12_1) {
           $5_1 = $12_1 >> 31;
           $5_1 = ($5_1 ^ $12_1) - $5_1 | 0;
           $7_1 = $35_1;
           while (1) {
            $7_1 = $7_1 - 1 | 0;
            $9_1 = ($5_1 >>> 0) / 10 | 0;
            HEAP8[$7_1 | 0] = $5_1 - Math_imul($9_1, 10) | 48;
            $8_1 = $5_1 >>> 0 < 10;
            $5_1 = $9_1;
            if (!$8_1) {
             continue
            }
            break;
           };
           break block89;
          }
          HEAP8[$6_1 + 447 | 0] = 48;
          $7_1 = $43_1;
         }
         $17_1 = $32_1 | 2;
         $8_1 = $29_1 & 32;
         $23_1 = $7_1 - 2 | 0;
         HEAP8[$23_1 | 0] = $29_1 + 15;
         HEAP8[$7_1 - 1 | 0] = ($12_1 | 0) < 0 ? 45 : 43;
         $12_1 = !($25_1 & 8) & ($10_1 | 0) <= 0;
         $7_1 = $6_1 + 448 | 0;
         while (1) {
          $5_1 = $7_1;
          $9_1 = global$0 - 16 | 0;
          global$0 = $9_1;
          $7_1 = $16_1 >>> 16 | 0;
          $21_1 = $7_1 & 32767;
          $18_1 = 0;
          block90 : {
           if ($21_1 >>> 0 < 16383) {
            break block90
           }
           $18_1 = $16_1 >> 31 ^ 2147483647;
           if ($21_1 - 16414 >>> 0 <= 4294967264) {
            break block90
           }
           $46($9_1, $14_1, $13_1, $15_1, $16_1 & 65535 | 65536, 111 - $7_1 & 127);
           $7_1 = HEAP32[$9_1 >> 2];
           $18_1 = 0 - $7_1 | 0;
           $19_1 = $16_1;
           if (($16_1 | 0) > 0) {
            $19_1 = 1
           } else {
            $19_1 = ($19_1 | 0) >= 0
           }
           $18_1 = $19_1 ? $7_1 : $18_1;
          }
          global$0 = $9_1 + 16 | 0;
          $7_1 = $18_1;
          HEAP8[$5_1 | 0] = $8_1 | HEAPU8[$7_1 + 68832 | 0];
          $26_1 = 0;
          $24_1 = 0;
          $21_1 = global$0 - 16 | 0;
          global$0 = $21_1;
          $27_1 = $6_1 + 32 | 0;
          if ($7_1) {
           $9_1 = $7_1 >> 31;
           $9_1 = ($9_1 ^ $7_1) - $9_1 | 0;
           $19_1 = $9_1;
           $9_1 = Math_clz32($9_1) ^ 31;
           $47($21_1, $19_1, 0, 0, 0, 112 - $9_1 | 0);
           $18_1 = 0;
           $19_1 = $18_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $26_1 = $19_1;
           $24_1 = (HEAP32[$21_1 + 12 >> 2] ^ 65536) + ($9_1 << 16) | 0;
           $24_1 = ($18_1 >>> 0 > $19_1 >>> 0 ? $24_1 + 1 | 0 : $24_1) + 1073676288 | (($7_1 | 0) < 0 ? -2147483648 : 0);
           $22_1 = HEAP32[$21_1 >> 2];
           $19_1 = HEAP32[$21_1 + 4 >> 2];
          } else {
           $22_1 = 0;
           $19_1 = 0;
          }
          $18_1 = $27_1;
          HEAP32[$18_1 >> 2] = $22_1;
          HEAP32[$18_1 + 4 >> 2] = $19_1;
          HEAP32[$18_1 + 8 >> 2] = $26_1;
          HEAP32[$18_1 + 12 >> 2] = $24_1;
          global$0 = $21_1 + 16 | 0;
          $41($6_1 + 16 | 0, $14_1, $13_1, $15_1, $16_1, HEAP32[$6_1 + 32 >> 2], HEAP32[$6_1 + 36 >> 2], HEAP32[$6_1 + 40 >> 2], HEAP32[$6_1 + 44 >> 2]);
          $40($6_1, HEAP32[$6_1 + 16 >> 2], HEAP32[$6_1 + 20 >> 2], HEAP32[$6_1 + 24 >> 2], HEAP32[$6_1 + 28 >> 2], 0, 1073938432);
          $14_1 = HEAP32[$6_1 >> 2];
          $13_1 = HEAP32[$6_1 + 4 >> 2];
          $15_1 = HEAP32[$6_1 + 8 >> 2];
          $16_1 = HEAP32[$6_1 + 12 >> 2];
          $9_1 = $45($14_1, $13_1, $15_1, $16_1, 0, 0, 0, 0);
          $7_1 = $5_1 + 1 | 0;
          block91 : {
           if (($7_1 - ($6_1 + 448 | 0) | 0) != 1) {
            break block91
           }
           if (!$9_1 & $12_1) {
            break block91
           }
           HEAP8[$5_1 + 1 | 0] = 46;
           $7_1 = $5_1 + 2 | 0;
          }
          if ($45($14_1, $13_1, $15_1, $16_1, 0, 0, 0, 0)) {
           continue
          }
          break;
         };
         $21_1 = $35_1 - $23_1 | 0;
         $5_1 = $17_1 + $21_1 | 0;
         if ((2147483645 - $5_1 | 0) < ($10_1 | 0)) {
          break block
         }
         $9_1 = $7_1 - ($6_1 + 448 | 0) | 0;
         $12_1 = $10_1 ? (($10_1 | 0) > ($9_1 - 2 | 0) ? $10_1 + 2 | 0 : $9_1) : $9_1;
         $7_1 = $5_1 + $12_1 | 0;
         $8_1 = $25_1 & 73728;
         block92 : {
          if ($8_1) {
           break block92
          }
          if (($7_1 | 0) >= ($20_1 | 0)) {
           break block92
          }
          $5_1 = $20_1 - $7_1 | 0;
          $10_1 = $5_1 >>> 0 < 256;
          $25_1 = $10_1 ? $5_1 : 256;
          if ($25_1) {
           $49($6_1 + 7872 | 0, 32, $25_1)
          }
          if (!$10_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $2($6_1 + 7872 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break block92
          }
          $2($6_1 + 7872 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $2($11_1, $17_1, $0_1)
         }
         block93 : {
          if (($8_1 | 0) != 65536) {
           break block93
          }
          if (($7_1 | 0) >= ($20_1 | 0)) {
           break block93
          }
          $5_1 = $20_1 - $7_1 | 0;
          $10_1 = $5_1 >>> 0 < 256;
          $17_1 = $10_1 ? $5_1 : 256;
          if ($17_1) {
           $49($6_1 + 7872 | 0, 48, $17_1)
          }
          if (!$10_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $2($6_1 + 7872 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break block93
          }
          $2($6_1 + 7872 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $2($6_1 + 448 | 0, $9_1, $0_1)
         }
         $5_1 = $12_1 - $9_1 | 0;
         block94 : {
          if (($5_1 | 0) <= 0) {
           break block94
          }
          $9_1 = $5_1 >>> 0 < 256;
          $12_1 = $9_1 ? $5_1 : 256;
          if ($12_1) {
           $49($6_1 + 7872 | 0, 48, $12_1)
          }
          if (!$9_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $2($6_1 + 7872 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break block94
          }
          $2($6_1 + 7872 | 0, $5_1, $0_1);
         }
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $2($23_1, $21_1, $0_1)
         }
         block95 : {
          if (($8_1 | 0) != 8192) {
           break block95
          }
          if (($7_1 | 0) >= ($20_1 | 0)) {
           break block95
          }
          $5_1 = $20_1 - $7_1 | 0;
          $9_1 = $5_1 >>> 0 < 256;
          $8_1 = $9_1 ? $5_1 : 256;
          if ($8_1) {
           $49($6_1 + 7872 | 0, 32, $8_1)
          }
          if (!$9_1) {
           while (1) {
            if (!(HEAPU8[$0_1 | 0] & 32)) {
             $2($6_1 + 7872 | 0, 256, $0_1)
            }
            $5_1 = $5_1 - 256 | 0;
            if ($5_1 >>> 0 > 255) {
             continue
            }
            break;
           }
          }
          if (HEAPU8[$0_1 | 0] & 32) {
           break block95
          }
          $2($6_1 + 7872 | 0, $5_1, $0_1);
         }
         $5_1 = ($7_1 | 0) < ($20_1 | 0) ? $20_1 : $7_1;
         continue;
        }
        HEAP8[$6_1 + 407 | 0] = $5_1;
        $11_1 = 0;
        $21_1 = 67242;
        $12_1 = 1;
        $7_1 = $42_1;
        $5_1 = $31_1;
       }
       $10_1 = $5_1 - $7_1 | 0;
       $23_1 = ($10_1 | 0) < ($12_1 | 0) ? $12_1 : $10_1;
       if (($23_1 | 0) > ($11_1 ^ 2147483647)) {
        break block
       }
       $8_1 = $11_1 + $23_1 | 0;
       $5_1 = ($8_1 | 0) < ($20_1 | 0) ? $20_1 : $8_1;
       if ($9_1 >>> 0 < $5_1 >>> 0) {
        break block
       }
       $17_1 = $17_1 & 73728;
       block96 : {
        if ($17_1) {
         break block96
        }
        if (($8_1 | 0) >= ($20_1 | 0)) {
         break block96
        }
        $9_1 = $5_1 - $8_1 | 0;
        $25_1 = $9_1 >>> 0 < 256;
        $27_1 = $25_1 ? $9_1 : 256;
        if ($27_1) {
         $49($6_1 + 496 | 0, 32, $27_1)
        }
        if (!$25_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $2($6_1 + 496 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break block96
        }
        $2($6_1 + 496 | 0, $9_1, $0_1);
       }
       if (!(HEAPU8[$0_1 | 0] & 32)) {
        $2($21_1, $11_1, $0_1)
       }
       block97 : {
        if (($17_1 | 0) != 65536) {
         break block97
        }
        if (($8_1 | 0) >= ($20_1 | 0)) {
         break block97
        }
        $9_1 = $5_1 - $8_1 | 0;
        $11_1 = $9_1 >>> 0 < 256;
        $21_1 = $11_1 ? $9_1 : 256;
        if ($21_1) {
         $49($6_1 + 496 | 0, 48, $21_1)
        }
        if (!$11_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $2($6_1 + 496 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break block97
        }
        $2($6_1 + 496 | 0, $9_1, $0_1);
       }
       block98 : {
        if (($10_1 | 0) >= ($12_1 | 0)) {
         break block98
        }
        $9_1 = $23_1 - $10_1 | 0;
        $12_1 = $9_1 >>> 0 < 256;
        $23_1 = $12_1 ? $9_1 : 256;
        if ($23_1) {
         $49($6_1 + 496 | 0, 48, $23_1)
        }
        if (!$12_1) {
         while (1) {
          if (!(HEAPU8[$0_1 | 0] & 32)) {
           $2($6_1 + 496 | 0, 256, $0_1)
          }
          $9_1 = $9_1 - 256 | 0;
          if ($9_1 >>> 0 > 255) {
           continue
          }
          break;
         }
        }
        if (HEAPU8[$0_1 | 0] & 32) {
         break block98
        }
        $2($6_1 + 496 | 0, $9_1, $0_1);
       }
       if (!(HEAPU8[$0_1 | 0] & 32)) {
        $2($7_1, $10_1, $0_1)
       }
       if (($17_1 | 0) != 8192) {
        continue
       }
       if (($8_1 | 0) >= ($20_1 | 0)) {
        continue
       }
       $7_1 = $5_1 - $8_1 | 0;
       $9_1 = $7_1 >>> 0 < 256;
       $8_1 = $9_1 ? $7_1 : 256;
       if ($8_1) {
        $49($6_1 + 496 | 0, 32, $8_1)
       }
       if (!$9_1) {
        while (1) {
         if (!(HEAPU8[$0_1 | 0] & 32)) {
          $2($6_1 + 496 | 0, 256, $0_1)
         }
         $7_1 = $7_1 - 256 | 0;
         if ($7_1 >>> 0 > 255) {
          continue
         }
         break;
        }
       }
       if (HEAPU8[$0_1 | 0] & 32) {
        continue
       }
       $2($6_1 + 496 | 0, $7_1, $0_1);
       continue;
      }
      break;
     };
     break;
    };
    HEAP32[17229] = 61;
   }
   $28_1 = -1;
  }
  global$0 = $6_1 + 8128 | 0;
  return $28_1;
 }
 
 function $9($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0.0, $14_1 = 0;
  $11_1 = global$0 - 16 | 0;
  global$0 = $11_1;
  block18 : {
   block17 : {
    switch ($1_1 - 9 | 0) {
    case 0:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
     break block18;
    case 1:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = HEAP32[$1_1 >> 2];
     $3_1 = $4_1 >> 31;
     $1_1 = $4_1;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = $1_1;
     HEAP32[$4_1 + 4 >> 2] = $3_1;
     break block18;
    case 2:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$3_1 + 4 >> 2] = 0;
     break block18;
    case 4:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = HEAP32[$1_1 >> 2];
     $3_1 = $4_1 >> 31;
     $1_1 = $4_1;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = $1_1;
     HEAP32[$4_1 + 4 >> 2] = $3_1;
     break block18;
    case 5:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$3_1 + 4 >> 2] = 0;
     break block18;
    case 3:
     $1_1 = HEAP32[$2_1 >> 2] + 7 & -8;
     HEAP32[$2_1 >> 2] = $1_1 + 8;
     $3_1 = HEAP32[$1_1 + 4 >> 2];
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$4_1 + 4 >> 2] = $3_1;
     break block18;
    case 6:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $3_1 = HEAP16[$1_1 >> 1];
     $4_1 = $3_1 >> 31;
     $1_1 = $3_1;
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = $1_1;
     HEAP32[$3_1 + 4 >> 2] = $4_1;
     break block18;
    case 7:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAPU16[$1_1 >> 1];
     HEAP32[$4_1 + 4 >> 2] = 0;
     break block18;
    case 8:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $3_1 = HEAP8[$1_1 | 0];
     $4_1 = $3_1 >> 31;
     $1_1 = $3_1;
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = $1_1;
     HEAP32[$3_1 + 4 >> 2] = $4_1;
     break block18;
    case 9:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAPU8[$1_1 | 0];
     HEAP32[$4_1 + 4 >> 2] = 0;
     break block18;
    case 10:
     $1_1 = HEAP32[$2_1 >> 2] + 7 & -8;
     HEAP32[$2_1 >> 2] = $1_1 + 8;
     $4_1 = HEAP32[$1_1 + 4 >> 2];
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$3_1 + 4 >> 2] = $4_1;
     break block18;
    case 11:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$4_1 + 4 >> 2] = 0;
     break block18;
    case 12:
     $1_1 = HEAP32[$2_1 >> 2] + 7 & -8;
     HEAP32[$2_1 >> 2] = $1_1 + 8;
     $4_1 = HEAP32[$1_1 + 4 >> 2];
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$3_1 + 4 >> 2] = $4_1;
     break block18;
    case 13:
     $1_1 = HEAP32[$2_1 >> 2] + 7 & -8;
     HEAP32[$2_1 >> 2] = $1_1 + 8;
     $3_1 = HEAP32[$1_1 + 4 >> 2];
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$4_1 + 4 >> 2] = $3_1;
     break block18;
    case 14:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $3_1 = HEAP32[$1_1 >> 2];
     $4_1 = $3_1 >> 31;
     $1_1 = $3_1;
     $3_1 = $0_1;
     HEAP32[$3_1 >> 2] = $1_1;
     HEAP32[$3_1 + 4 >> 2] = $4_1;
     break block18;
    case 15:
     $1_1 = HEAP32[$2_1 >> 2];
     HEAP32[$2_1 >> 2] = $1_1 + 4;
     $4_1 = $0_1;
     HEAP32[$4_1 >> 2] = HEAP32[$1_1 >> 2];
     HEAP32[$4_1 + 4 >> 2] = 0;
     break block18;
    case 16:
     $1_1 = HEAP32[$2_1 >> 2] + 7 & -8;
     HEAP32[$2_1 >> 2] = $1_1 + 8;
     $13_1 = HEAPF64[$1_1 >> 3];
     $1_1 = global$0 - 16 | 0;
     global$0 = $1_1;
     wasm2js_scratch_store_f64(+$13_1);
     $3_1 = wasm2js_scratch_load_i32(1) | 0;
     $8_1 = wasm2js_scratch_load_i32(0) | 0;
     $2_1 = $8_1;
     $14_1 = $3_1;
     $4_1 = $3_1 & 2147483647;
     $9_1 = $4_1;
     $3_1 = $2_1;
     $6_1 = $4_1 - (($3_1 >>> 0 < $7_1 >>> 0) - -1048576 | 0) | 0;
     $3_1 = 2145386495;
     block19 : {
      if (($3_1 | 0) == ($6_1 | 0) | $3_1 >>> 0 > $6_1 >>> 0) {
       $7_1 = $8_1;
       $3_1 = 60;
       $2_1 = 28;
       if (($3_1 & 63) >>> 0 >= 32) {
        $6_1 = $7_1 << $2_1;
        $10_1 = 0;
       } else {
        $6_1 = (1 << $2_1) - 1 & $7_1 >>> 32 - $2_1 | $4_1 << $2_1;
        $10_1 = $7_1 << $2_1;
       }
       $12_1 = $6_1;
       $6_1 = $9_1;
       $4_1 = $8_1;
       $3_1 = 4;
       $2_1 = 4;
       if (($3_1 & 63) >>> 0 >= 32) {
        $7_1 = 0;
        $6_1 = $6_1 >>> $2_1 | 0;
       } else {
        $7_1 = $6_1 >>> $2_1 | 0;
        $6_1 = ((1 << $2_1) - 1 & $6_1) << 32 - $2_1 | $4_1 >>> $2_1;
       }
       $5_1 = $7_1 + 1006632960 | 0;
       $3_1 = 0;
       $2_1 = $6_1 + $3_1 | 0;
       $5_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
       break block19;
      }
      $5_1 = $9_1;
      $6_1 = 2146435072;
      if (($5_1 | 0) == ($6_1 | 0) | $5_1 >>> 0 > $6_1 >>> 0) {
       $7_1 = $5_1;
       $3_1 = $8_1;
       $6_1 = 60;
       $4_1 = 28;
       if (($6_1 & 63) >>> 0 >= 32) {
        $5_1 = $3_1 << $4_1;
        $10_1 = 0;
       } else {
        $5_1 = (1 << $4_1) - 1 & $3_1 >>> 32 - $4_1 | $7_1 << $4_1;
        $10_1 = $3_1 << $4_1;
       }
       $12_1 = $5_1;
       $5_1 = $9_1;
       $7_1 = $8_1;
       $6_1 = 4;
       $4_1 = 4;
       if (($6_1 & 63) >>> 0 >= 32) {
        $3_1 = 0;
        $2_1 = $5_1 >>> $4_1 | 0;
       } else {
        $3_1 = $5_1 >>> $4_1 | 0;
        $2_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $7_1 >>> $4_1;
       }
       $5_1 = $3_1 | 2147418112;
       break block19;
      }
      $2_1 = 0;
      $5_1 = 0;
      if (!($8_1 | $9_1)) {
       break block19
      }
      $5_1 = $8_1;
      $7_1 = $9_1;
      $6_1 = Math_clz32($7_1);
      $2_1 = ($6_1 | 0) == 32 ? Math_clz32($5_1) + 32 | 0 : $6_1;
      $47($1_1, $5_1, $7_1, 0, 0, $2_1 + 49 | 0);
      $10_1 = HEAP32[$1_1 >> 2];
      $12_1 = HEAP32[$1_1 + 4 >> 2];
      $8_1 = HEAP32[$1_1 + 12 >> 2] ^ 65536;
      $3_1 = 0;
      $7_1 = 15361 - ($2_1 + 117 & 127) | 0;
      $6_1 = 48;
      $4_1 = 16;
      if (($6_1 & 63) >>> 0 >= 32) {
       $5_1 = $7_1 << $4_1;
       $2_1 = 0;
      } else {
       $5_1 = (1 << $4_1) - 1 & $7_1 >>> 32 - $4_1 | $3_1 << $4_1;
       $2_1 = $7_1 << $4_1;
      }
      $2_1 = $2_1 | HEAP32[$1_1 + 8 >> 2];
      $5_1 = $5_1 | $8_1;
     }
     $3_1 = $11_1;
     HEAP32[$3_1 >> 2] = $10_1;
     HEAP32[$3_1 + 4 >> 2] = $12_1;
     HEAP32[$3_1 + 8 >> 2] = $2_1;
     HEAP32[$3_1 + 12 >> 2] = $14_1 & -2147483648 | $5_1;
     global$0 = $1_1 + 16 | 0;
     $7_1 = HEAP32[$3_1 + 12 >> 2];
     HEAP32[$0_1 + 8 >> 2] = HEAP32[$3_1 + 8 >> 2];
     HEAP32[$0_1 + 12 >> 2] = $7_1;
     $5_1 = HEAP32[$3_1 + 4 >> 2];
     HEAP32[$0_1 >> 2] = HEAP32[$3_1 >> 2];
     HEAP32[$0_1 + 4 >> 2] = $5_1;
     break block18;
    case 17:
     break block17;
    default:
     break block18;
    };
   }
   $1_1 = HEAP32[$2_1 >> 2] + 15 & -16;
   HEAP32[$2_1 >> 2] = $1_1 + 16;
   $3_1 = $1_1;
   $1_1 = HEAP32[$1_1 >> 2];
   $7_1 = HEAP32[$3_1 + 4 >> 2];
   HEAP32[$0_1 >> 2] = $1_1;
   HEAP32[$0_1 + 4 >> 2] = $7_1;
   $5_1 = HEAP32[$3_1 + 12 >> 2];
   HEAP32[$0_1 + 8 >> 2] = HEAP32[$3_1 + 8 >> 2];
   HEAP32[$0_1 + 12 >> 2] = $5_1;
  }
  global$0 = $11_1 + 16 | 0;
 }
 
 function $10($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 256 | 0;
  global$0 = $5_1;
  block : {
   if (($2_1 | 0) <= ($3_1 | 0)) {
    break block
   }
   if ($4_1 & 73728) {
    break block
   }
   $3_1 = $2_1 - $3_1 | 0;
   $2_1 = $3_1 >>> 0 < 256;
   $4_1 = $2_1 ? $3_1 : 256;
   if ($4_1) {
    $49($5_1, $1_1, $4_1)
   }
   if (!$2_1) {
    while (1) {
     if (!(HEAPU8[$0_1 | 0] & 32)) {
      $2($5_1, 256, $0_1)
     }
     $3_1 = $3_1 - 256 | 0;
     if ($3_1 >>> 0 > 255) {
      continue
     }
     break;
    }
   }
   if (HEAPU8[$0_1 | 0] & 32) {
    break block
   }
   $2($5_1, $3_1, $0_1);
  }
  global$0 = $5_1 + 256 | 0;
 }
 
 function $11($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = HEAP32[$0_1 + 68 >> 2];
  $6_1 = HEAP32[$3_1 >> 2];
  $4_1 = HEAP32[$3_1 + 4 >> 2];
  $7_1 = HEAP32[$0_1 + 24 >> 2];
  $5_1 = HEAP32[$0_1 + 20 >> 2] - $7_1 | 0;
  $5_1 = $4_1 >>> 0 < $5_1 >>> 0 ? $4_1 : $5_1;
  if ($5_1) {
   if ($5_1) {
    $48($6_1, $7_1, $5_1)
   }
   $6_1 = $5_1 + HEAP32[$3_1 >> 2] | 0;
   HEAP32[$3_1 >> 2] = $6_1;
   $4_1 = HEAP32[$3_1 + 4 >> 2] - $5_1 | 0;
   HEAP32[$3_1 + 4 >> 2] = $4_1;
  }
  $4_1 = $2_1 >>> 0 > $4_1 >>> 0 ? $4_1 : $2_1;
  if ($4_1) {
   if ($4_1) {
    $48($6_1, $1_1, $4_1)
   }
   $6_1 = $4_1 + HEAP32[$3_1 >> 2] | 0;
   HEAP32[$3_1 >> 2] = $6_1;
   HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] - $4_1;
  }
  HEAP8[$6_1 | 0] = 0;
  $3_1 = HEAP32[$0_1 + 40 >> 2];
  HEAP32[$0_1 + 24 >> 2] = $3_1;
  HEAP32[$0_1 + 20 >> 2] = $3_1;
  return $2_1 | 0;
 }
 
 function $12() {
  $20(0);
  HEAP32[17221] = 90;
  HEAP32[17289] = 500;
  HEAP32[17290] = 500;
  HEAP32[17291] = 1500;
  HEAP32[17292] = 1500;
  HEAP32[17293] = 1500;
  HEAP32[17294] = 1500;
  HEAP32[17251] = 0;
  HEAP32[17250] = 0;
  $22(19, 500);
  $22(23, HEAP32[17291]);
  $22(26, 1e3);
  $22(18, HEAP32[17293]);
  $21(25, HEAP32[17237] == 1);
  $21(33, HEAP32[17237] == 2);
  $21(32, !HEAP32[17237]);
 }
 
 function $13($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $5_1 = HEAP32[17328];
  $4_1 = !HEAP32[17287] | $5_1 - HEAP32[17238] >>> 0 > 19;
  block : {
   if (!($4_1 | $0_1)) {
    break block
   }
   $0_1 = 3;
   while (1) {
    $2_1 = HEAP32[17227];
    if ($2_1 >>> 0 <= 3100) {
     HEAP32[($3_1 + 4 | 0) + ($1_1 << 2) >> 2] = (Math_imul($2_1, 122e3) + 11e3 >>> 0) / 22e3;
     $1_1 = $1_1 + 1 | 0;
    }
    $0_1 = $0_1 - 1 | 0;
    if ($0_1) {
     continue
    }
    break;
   };
   block4 : {
    block2 : {
     switch ($1_1 - 2 | 0) {
     case 0:
      $0_1 = HEAP32[$3_1 + 4 >> 2];
      $1_1 = HEAP32[$3_1 + 8 >> 2];
      $0_1 = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
      break block4;
     default:
      HEAP8[68990] = 0;
      HEAP32[17249] = 0;
      HEAP32[17284] = 0;
      HEAP32[17285] = 0;
      HEAP32[17286] = 0;
      HEAP32[17287] = 0;
      HEAP8[69152] = 0;
      HEAP8[69153] = 0;
      break block;
     case 1:
      break block2;
     };
    }
    $2_1 = HEAP32[$3_1 + 12 >> 2];
    $0_1 = HEAP32[$3_1 + 4 >> 2];
    $1_1 = HEAP32[$3_1 + 8 >> 2];
    $6_1 = $0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1;
    $0_1 = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
    $0_1 = $0_1 >>> 0 < $2_1 >>> 0 ? ($2_1 >>> 0 < $6_1 >>> 0 ? $2_1 : $6_1) : $0_1;
   }
   HEAP8[68990] = 1;
   HEAP32[17284] = $0_1;
   if (!$4_1) {
    break block
   }
   HEAP32[17238] = $5_1;
   $2_1 = 16;
   $1_1 = HEAP32[17287];
   block5 : {
    if (($1_1 | 0) == 16) {
     $1_1 = HEAP32[17286];
     $4_1 = HEAP32[17285] - HEAP32[($1_1 << 2) + 69184 >> 2] | 0;
     break block5;
    }
    $2_1 = $1_1 + 1 | 0;
    HEAP32[17287] = $2_1;
    $1_1 = HEAP32[17286];
    $4_1 = HEAP32[17285];
   }
   $4_1 = $4_1 + $0_1 | 0;
   HEAP32[17285] = $4_1;
   HEAP32[($1_1 << 2) + 69184 >> 2] = $0_1;
   HEAP32[17286] = $1_1 + 1 & 15;
   $0_1 = ($4_1 >>> 0) / ($2_1 >>> 0) | 0;
   HEAP32[17249] = $0_1;
   block6 : {
    if (HEAP32[17237] != 2) {
     break block6
    }
    if ($0_1 >>> 0 > 9599) {
     break block6
    }
    if (!HEAPU8[69153]) {
     HEAP32[17312] = $5_1;
     HEAP8[69153] = 1;
     break block;
    }
    if ($5_1 - HEAP32[17312] >>> 0 < 500) {
     break block
    }
    HEAP8[69152] = 1;
    break block;
   }
   HEAP8[69153] = 0;
   HEAP8[69152] = 0;
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $6_1 = global$0 - 144 | 0;
  global$0 = $6_1;
  HEAP32[$6_1 + 12 >> 2] = $1_1;
  $4_1 = global$0 - 128 | 0;
  global$0 = $4_1;
  $2_1 = $6_1 + 16 | 0;
  HEAP32[$4_1 + 116 >> 2] = $2_1;
  HEAP32[$4_1 + 120 >> 2] = 127;
  $49($4_1, 0, 112);
  HEAP8[$2_1 | 0] = 0;
  HEAP32[$4_1 + 64 >> 2] = -1;
  HEAP32[$4_1 + 32 >> 2] = 1;
  HEAP32[$4_1 + 68 >> 2] = $4_1 + 116;
  HEAP32[$4_1 + 40 >> 2] = $4_1 + 127;
  $2_1 = $4_1;
  $3_1 = global$0 - 288 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 284 >> 2] = $1_1;
  HEAP32[$3_1 + 272 >> 2] = 0;
  HEAP32[$3_1 + 276 >> 2] = 0;
  HEAP32[$3_1 + 264 >> 2] = 0;
  HEAP32[$3_1 + 268 >> 2] = 0;
  HEAP32[$3_1 + 256 >> 2] = 0;
  HEAP32[$3_1 + 260 >> 2] = 0;
  HEAP32[$3_1 + 248 >> 2] = 0;
  HEAP32[$3_1 + 252 >> 2] = 0;
  HEAP32[$3_1 + 240 >> 2] = 0;
  HEAP32[$3_1 + 244 >> 2] = 0;
  HEAP32[$3_1 + 280 >> 2] = $1_1;
  if (($8(0, $0_1, $3_1 + 280 | 0, $3_1 + 80 | 0, $3_1 + 240 | 0) | 0) < 0) {
   $2_1 = -1
  } else {
   $7_1 = HEAP32[$2_1 >> 2];
   HEAP32[$2_1 >> 2] = $7_1 & -33;
   block2 : {
    block1 : {
     block : {
      if (!HEAP32[$2_1 + 44 >> 2]) {
       HEAP32[$2_1 + 44 >> 2] = 80;
       HEAP32[$2_1 + 24 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = 0;
       HEAP32[$2_1 + 20 >> 2] = 0;
       $5_1 = HEAP32[$2_1 + 40 >> 2];
       HEAP32[$2_1 + 40 >> 2] = $3_1;
       break block;
      }
      if (HEAP32[$2_1 + 16 >> 2]) {
       break block1
      }
     }
     $1_1 = -1;
     if ($1($2_1)) {
      break block2
     }
    }
    $1_1 = $8($2_1, $0_1, $3_1 + 280 | 0, $3_1 + 80 | 0, $3_1 + 240 | 0);
   }
   $0_1 = $7_1 & 32;
   if ($5_1) {
    FUNCTION_TABLE[HEAP32[$2_1 + 32 >> 2]]($2_1, 0, 0) | 0;
    HEAP32[$2_1 + 44 >> 2] = 0;
    HEAP32[$2_1 + 40 >> 2] = $5_1;
    HEAP32[$2_1 + 24 >> 2] = 0;
    $5_1 = HEAP32[$2_1 + 20 >> 2];
    HEAP32[$2_1 + 16 >> 2] = 0;
    HEAP32[$2_1 + 20 >> 2] = 0;
    $1_1 = $5_1 ? $1_1 : -1;
   }
   $5_1 = HEAP32[$2_1 >> 2];
   HEAP32[$2_1 >> 2] = $0_1 | $5_1;
   $2_1 = $5_1 & 32 ? -1 : $1_1;
  }
  global$0 = $3_1 + 288 | 0;
  global$0 = $4_1 + 128 | 0;
  $1_1 = $2_1;
  if ($2_1 - 1 >>> 0 <= 126) {
   $0_1 = $2_1 + 1 | 0;
   if ($0_1) {
    $48(69008, $6_1 + 16 | 0, $0_1)
   }
   $0_1 = $6_1 + 16 | 0;
   $1_1 = $1_1 >>> 0 >= 511 ? 511 : $1_1;
   if ($1_1) {
    $48(69664, $0_1, $1_1)
   }
   HEAP8[$1_1 + 69664 | 0] = 0;
   HEAP32[17544] = HEAP32[17544] + 1;
  }
  global$0 = $6_1 + 144 | 0;
 }
 
 function $15() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0;
  HEAP8[68989] = 1;
  $13(0);
  $0_1 = $16();
  $1_1 = HEAP32[17237];
  block1 : {
   block : {
    if ($0_1) {
     if ($1_1) {
      break block
     }
     $2_1 = $0_1;
     if ($5(HEAP32[17220], $0_1)) {
      break block
     }
     break block1;
    }
    if (($1_1 | 0) != 2) {
     break block1
    }
    $0_1 = 67398;
    if (HEAP32[17328] - HEAP32[17239] >>> 0 < 500) {
     break block1
    }
   }
   $17($0_1);
   $2_1 = $0_1;
  }
  return $2_1;
 }
 
 function $16() {
  var $0_1 = 0, $1_1 = 0;
  if (HEAP32[17329]) {
   return 67456
  }
  if (HEAPU8[68989] != 1) {
   return 67411
  }
  if (!HEAPU8[68990]) {
   return 67542
  }
  block1 : {
   block : {
    if (HEAP32[17237] == 2) {
     if (!HEAPU8[69152]) {
      break block
     }
     break block1;
    }
    $0_1 = HEAP32[17249];
    $1_1 = HEAP32[17284];
    if (($0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1) >>> 0 < 10200) {
     break block1
    }
   }
   return 0;
  }
  return 67348;
 }
 
 function $17($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[17220] = $0_1;
  HEAP32[17242] = HEAP32[17242] + 1;
  HEAP32[17243] = 0;
  HEAP32[17246] = 0;
  HEAP32[17237] = 0;
  $12();
  $2_1 = HEAP32[17240];
  $3_1 = HEAPU8[68965];
  block : {
   if ($3_1) {
    break block
   }
   if (!$2_1) {
    break block
   }
   HEAP32[17226] = 67319;
  }
  HEAP8[68965] = ($2_1 | 0) != 0 | $3_1;
  HEAP32[17240] = 0;
  (wasm2js_i32$0 = 68964, wasm2js_i32$1 = ($23() | 0) != 0), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
  HEAP32[$1_1 >> 2] = $0_1;
  $14(67916, $1_1);
  global$0 = $1_1 + 16 | 0;
 }
 
 function $18() {
  var $0_1 = 0;
  HEAP8[68988] = 1;
  $0_1 = HEAP32[17245];
  block : {
   if (!$0_1) {
    break block
   }
   if (($0_1 | 0) != HEAP32[17246]) {
    break block
   }
   HEAP32[17243] = HEAP32[17244];
  }
  if (HEAP32[17237] == 2) {
   HEAP32[17239] = HEAP32[17328]
  }
 }
 
 function $19($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  block : {
   if (!$0_1) {
    break block
   }
   $5_1 = HEAPU8[$0_1 | 0];
   if (!$5_1) {
    break block
   }
   $0_1 = $0_1 + 1 | 0;
   while (1) {
    if (($5_1 - 58 & 255) >>> 0 < 246) {
     break block
    }
    if (!$3_1) {
     break block
    }
    $6_1 = Math_imul($6_1, 10) + ($5_1 - 48 & 255) | 0;
    if ($2_1 >>> 0 < $6_1 >>> 0) {
     break block
    }
    $3_1 = $3_1 - 1 | 0;
    $5_1 = HEAPU8[$0_1 | 0];
    $0_1 = $0_1 + 1 | 0;
    if ($5_1) {
     continue
    }
    break;
   };
   if ($1_1 >>> 0 > $6_1 >>> 0) {
    break block
   }
   HEAP32[$4_1 >> 2] = $6_1;
   $7_1 = 1;
  }
  return $7_1;
 }
 
 function $20($0_1) {
  HEAP32[17330] = $0_1;
 }
 
 function $21($0_1, $1_1) {
  if ($0_1 >>> 0 <= 39) {
   HEAP32[($0_1 << 2) + 69328 >> 2] = $1_1
  }
 }
 
 function $22($0_1, $1_1) {
  if ($0_1 >>> 0 <= 39) {
   HEAP32[($0_1 << 2) + 69488 >> 2] = $1_1
  }
 }
 
 function $23() {
  return 0 - HEAP32[17412] | 0;
 }
 
 function $24($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0;
  HEAP32[17328] = $0_1;
  HEAP32[17329] = 0;
  HEAP32[17412] = 0;
  HEAP32[17330] = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[17220] = 67406;
  HEAP32[17237] = 0;
  HEAP32[17238] = 0;
  HEAP32[17239] = 0;
  HEAP32[17249] = 0;
  HEAP32[17284] = 0;
  HEAP32[17285] = 0;
  HEAP32[17286] = 0;
  HEAP32[17287] = 0;
  HEAP8[69152] = 0;
  HEAP8[69153] = 0;
  HEAP32[17240] = 0;
  HEAP8[68964] = 0;
  HEAP8[68965] = 0;
  HEAP32[17242] = 0;
  HEAP32[17243] = 0;
  HEAP32[17244] = 0;
  HEAP32[17245] = 0;
  HEAP32[17246] = 0;
  HEAP8[68988] = 0;
  HEAP8[68989] = 1;
  HEAP8[68990] = 0;
  $1_1 = HEAP32[17328];
  HEAP32[17222] = 1700;
  HEAP32[17248] = $1_1;
  HEAP32[17223] = 1;
  HEAP32[17224] = 4;
  HEAP32[17225] = 4;
  $12();
  $13(1);
  HEAP32[$0_1 >> 2] = 1500;
  $14(68077, $0_1);
  $15();
  global$0 = $0_1 + 16 | 0;
 }
 
 function $25($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  HEAP32[17328] = $0_1;
  $0_1 = 0;
  $4_1 = global$0 + -64 | 0;
  global$0 = $4_1;
  $15();
  while (1) {
   block : {
    $2_1 = $0_1;
    if (!$23()) {
     break block
    }
    $15();
    HEAP32[17412] = HEAP32[17412] + 1;
    $1_1 = HEAPU8[69252];
    if ($1_1 >>> 0 <= 7) {
     HEAP8[$1_1 + 69253 | 0] = 0;
     HEAP8[69252] = $1_1 + 1;
    }
    $1_1 = HEAPU16[34631];
    if (($1_1 | 0) != 65535) {
     HEAP16[34631] = $1_1 + 1
    }
    block1 : {
     if (HEAPU8[68964] == 1) {
      HEAP32[17226] = 67271;
      HEAP8[68965] = 1;
      if ($23()) {
       break block1
      }
      HEAP8[68964] = 0;
      break block1;
     }
     if (HEAP8[68965] & 1) {
      break block1
     }
     $1_1 = HEAP32[17240];
     HEAP8[68965] = 1;
     HEAP32[17226] = $1_1 >>> 0 > 46 ? 67338 : 67306;
     HEAP32[17240] = 0;
    }
    $0_1 = $2_1 + 1 | 0;
    if (($2_1 & 255) >>> 0 < 31) {
     continue
    }
   }
   break;
  };
  $15();
  $0_1 = HEAP32[17328];
  $1_1 = HEAP32[17248];
  block2 : {
   if (($0_1 | 0) == ($1_1 | 0)) {
    break block2
   }
   HEAP32[17248] = $0_1;
   if (HEAP32[17237] != 2) {
    break block2
   }
   $5_1 = HEAP32[17223];
   $6_1 = HEAP32[17225];
   $0_1 = $0_1 - $1_1 | 0;
   $3_1 = $0_1 >>> 0 >= 50 ? 50 : $0_1;
   $2_1 = Math_imul($3_1, HEAP32[17224]);
   $1_1 = HEAP32[17294];
   $0_1 = HEAP32[17293];
   block4 : {
    block3 : {
     if (($1_1 | 0) > ($0_1 | 0)) {
      $1_1 = ($2_1 | 0) < ($1_1 - $0_1 | 0) ? $0_1 + $2_1 | 0 : $1_1;
      break block3;
     }
     if (($0_1 | 0) <= ($1_1 | 0)) {
      break block4
     }
     $1_1 = ($2_1 | 0) < ($0_1 - $1_1 | 0) ? $0_1 - $2_1 | 0 : $1_1;
    }
    if (($1_1 | 0) == ($0_1 | 0)) {
     break block4
    }
    HEAP32[17293] = $1_1;
    $22(18, $1_1);
   }
   $2_1 = Math_imul($3_1, $6_1);
   $1_1 = HEAP32[17290];
   $0_1 = HEAP32[17289];
   block6 : {
    block5 : {
     if (($1_1 | 0) > ($0_1 | 0)) {
      $1_1 = ($2_1 | 0) < ($1_1 - $0_1 | 0) ? $0_1 + $2_1 | 0 : $1_1;
      break block5;
     }
     if (($0_1 | 0) <= ($1_1 | 0)) {
      break block6
     }
     $1_1 = ($2_1 | 0) < ($0_1 - $1_1 | 0) ? $0_1 - $2_1 | 0 : $1_1;
    }
    if (($1_1 | 0) == ($0_1 | 0)) {
     break block6
    }
    HEAP32[17289] = $1_1;
    $22(19, $1_1);
   }
   $1_1 = HEAP32[17292];
   $0_1 = HEAP32[17291];
   block7 : {
    if (($1_1 | 0) > ($0_1 | 0)) {
     $3_1 = Math_imul($3_1, $5_1);
     $2_1 = ($3_1 | 0) < ($1_1 - $0_1 | 0);
     break block7;
    }
    if (($0_1 | 0) <= ($1_1 | 0)) {
     break block2
    }
    $3_1 = -2e3;
    $2_1 = ($0_1 - $1_1 | 0) > 2e3;
   }
   $1_1 = $2_1 ? $0_1 + $3_1 | 0 : $1_1;
   if (($0_1 | 0) == ($1_1 | 0)) {
    break block2
   }
   HEAP32[17291] = $1_1;
   $22(23, $1_1);
  }
  global$0 = $4_1 - -64 | 0;
 }
 
 function $26() {
  return 70192;
 }
 
 function $27() {
  return 69664;
 }
 
 function $28() {
  return HEAP32[17544];
 }
 
 function $29($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $6_1 = global$0 - 48 | 0;
  global$0 = $6_1;
  $4_1 = $4(70192);
  block : {
   if ($4_1 - 48 >>> 0 < 4294967249) {
    break block
   }
   while (1) {
    $3_1 = HEAPU8[$2_1 + 70192 | 0];
    if ($3_1 >>> 0 > 126) {
     break block
    }
    if (($3_1 | 0) != 9 & $3_1 >>> 0 < 32) {
     break block
    }
    $2_1 = $2_1 + 1 | 0;
    if (($2_1 | 0) != ($4_1 | 0)) {
     continue
    }
    break;
   };
   $2_1 = $4_1 + 1 | 0;
   if ($2_1) {
    $48($6_1, 70192, $2_1)
   }
   HEAP32[17244] = $1_1;
   HEAP32[17245] = $0_1;
   $0_1 = $6_1;
   $4_1 = global$0 - 112 | 0;
   global$0 = $4_1;
   HEAP8[68988] = 0;
   while (1) {
    $1_1 = HEAPU8[$0_1 | 0];
    if (!(($1_1 | 0) != 32 & ($1_1 | 0) != 9)) {
     $0_1 = $0_1 + 1 | 0;
     continue;
    }
    break;
   };
   $1_1 = $4($0_1);
   block1 : {
    if (!$1_1) {
     break block1
    }
    $1_1 = $1_1 - 1 | 0;
    while (1) {
     block2 : {
      $3_1 = $0_1 + $1_1 | 0;
      $2_1 = HEAPU8[$3_1 | 0];
      if (($2_1 | 0) == 9) {
       break block2
      }
      if (($2_1 | 0) == 32) {
       break block2
      }
      $3_1 = HEAPU8[$0_1 | 0];
      if ($3_1) {
       $1_1 = $0_1;
       while (1) {
        $2_1 = $3_1 & 255;
        HEAP8[$1_1 | 0] = (($2_1 - 97 & 255) >>> 0 < 26 ? 32 : 0) ^ $2_1;
        $1_1 = $1_1 + 1 | 0;
        $3_1 = HEAPU8[$1_1 | 0];
        if ($3_1) {
         continue
        }
        break;
       };
      }
      $1_1 = 0;
      block3 : {
       $3_1 = $6($0_1);
       if (!$3_1) {
        break block3
       }
       HEAP8[$3_1 | 0] = 0;
       $1_1 = $3_1 + 1 | 0;
       while (1) {
        $3_1 = HEAPU8[$1_1 | 0];
        if (($3_1 | 0) != 32 & ($3_1 | 0) != 9) {
         break block3
        }
        $1_1 = $1_1 + 1 | 0;
        continue;
       };
      }
      $2_1 = HEAP32[17237];
      $13(1);
      $5_1 = $15();
      $3_1 = HEAP32[17237];
      if ($3_1 ? 0 : $2_1) {
       break block1
      }
      $2_1 = $5($0_1, 67458);
      block4 : {
       if ($1_1) {
        break block4
       }
       if ($2_1) {
        break block4
       }
       $17(67501);
       HEAP8[68988] = 1;
       break block1;
      }
      block5 : {
       if ($3_1) {
        $2_1 = HEAP32[17246];
        if (($2_1 | 0) == HEAP32[17245]) {
         break block5
        }
        $14(67647, 0);
        break block1;
       }
       $2_1 = HEAP32[17245];
      }
      block6 : {
       if (!$2_1) {
        break block6
       }
       $2_1 = HEAP32[17244];
       if ($2_1) {
        if (!$3_1) {
         break block6
        }
        if (HEAPU32[17243] < $2_1 >>> 0) {
         break block6
        }
       }
       $14(67958, 0);
       break block1;
      }
      $2_1 = $5($0_1, 67438);
      block7 : {
       if ($1_1) {
        break block7
       }
       if ($2_1) {
        break block7
       }
       $18();
       HEAP32[$4_1 + 16 >> 2] = HEAP32[17220];
       HEAP32[$4_1 + 8 >> 2] = 68355;
       HEAPF64[$4_1 >> 3] = +HEAPU32[17249] / 1.0e3;
       $0_1 = HEAP32[17237];
       HEAP32[$4_1 + 12 >> 2] = ($0_1 | 0) == 1 ? 67536 : ($0_1 | 0) == 2 ? 67485 : 67528;
       $14(67824, $4_1);
       break block1;
      }
      $2_1 = $5($0_1, 67480);
      block8 : {
       if ($1_1) {
        break block8
       }
       if ($2_1) {
        break block8
       }
       $18();
       $0_1 = HEAP32[17237];
       HEAP32[$4_1 + 32 >> 2] = ($0_1 | 0) == 1 ? 67536 : ($0_1 | 0) == 2 ? 67485 : 67528;
       $14(67858, $4_1 + 32 | 0);
       break block1;
      }
      block11 : {
       block10 : {
        block9 : {
         if ($5($0_1, 67476)) {
          if (!($5($0_1, 67468) | $1_1)) {
           break block9
          }
          $2_1 = $5($0_1, 67463);
          if ($1_1) {
           break block10
          }
          if ($2_1) {
           break block10
          }
          $18();
          $14(68268, 0);
          break block1;
         }
         if ($1_1) {
          break block11
         }
        }
        block12 : {
         if (!$5_1) {
          $5_1 = $16();
          if (!$5_1) {
           break block12
          }
         }
         HEAP32[$4_1 + 64 >> 2] = $5_1;
         $14(67904, $4_1 - -64 | 0);
         break block1;
        }
        $1_1 = HEAP32[17237];
        if (!$5($0_1, 67476)) {
         if ($1_1) {
          $14(68238, 0);
          break block1;
         }
         HEAP32[17237] = 1;
         HEAP32[17246] = HEAP32[17245];
         HEAP32[17243] = 0;
         $12();
         $18();
         $14(67929, 0);
         break block1;
        }
        if (($1_1 | 0) != 1) {
         $14(68182, 0);
         break block1;
        }
        HEAP32[17237] = 2;
        $12();
        $20(1);
        $22(26, 1500);
        $18();
        HEAP32[$4_1 + 48 >> 2] = 500;
        $14(67735, $4_1 + 48 | 0);
        break block1;
       }
       $2_1 = $5($0_1, 67493);
       if ($1_1) {
        break block11
       }
       if ($2_1) {
        break block11
       }
       $18();
       $0_1 = global$0 - 32 | 0;
       global$0 = $0_1;
       HEAP32[$0_1 + 16 >> 2] = HEAP32[17225];
       $1_1 = HEAP32[17222];
       HEAP32[$0_1 >> 2] = $1_1;
       HEAP32[$0_1 + 8 >> 2] = HEAP32[17223];
       HEAP32[$0_1 + 12 >> 2] = HEAP32[17224];
       HEAP32[$0_1 + 4 >> 2] = (Math_imul($1_1, 100) - 15e4 | 0) / 500;
       $14(67586, $0_1);
       global$0 = $0_1 + 32 | 0;
       break block1;
      }
      if (!$5($0_1, 67434)) {
       $0_1 = global$0 + -64 | 0;
       global$0 = $0_1;
       block21 : {
        block16 : {
         block15 : {
          block20 : {
           block18 : {
            block19 : {
             block17 : {
              block14 : {
               block13 : {
                if ($1_1) {
                 $2_1 = $6($1_1);
                 if (!$2_1) {
                  break block13
                 }
                 HEAP8[$2_1 | 0] = 0;
                 $2_1 = $2_1 + 1 | 0;
                 while (1) {
                  $3_1 = HEAPU8[$2_1 | 0];
                  if (($3_1 | 0) != 32 & ($3_1 | 0) != 9) {
                   break block14
                  }
                  $2_1 = $2_1 + 1 | 0;
                  continue;
                 };
                }
                if (HEAP32[17237]) {
                 break block15
                }
                break block16;
               }
               $2_1 = 0;
               if (!HEAP32[17237]) {
                break block17
               }
               break block15;
              }
              if (HEAP32[17237]) {
               break block15
              }
              HEAP32[$0_1 + 60 >> 2] = 0;
              if ($5($1_1, 67426)) {
               break block18
              }
              if (!$3_1) {
               break block19
              }
              break block18;
             }
             HEAP32[$0_1 + 60 >> 2] = 0;
             if ($5($1_1, 67426)) {
              break block18
             }
            }
            HEAP32[17223] = 1;
            HEAP32[17222] = 1700;
            HEAP32[17224] = 4;
            HEAP32[17225] = 4;
            break block20;
           }
           if (!$5($1_1, 67360)) {
            if (!$19($2_1, 1550, 2e3, 4, $0_1 + 60 | 0)) {
             break block16
            }
            HEAP32[17222] = HEAP32[$0_1 + 60 >> 2];
            break block20;
           }
           if (!$5($1_1, 67390)) {
            if (!$19($2_1, 1, 20, 3, $0_1 + 60 | 0)) {
             break block16
            }
            HEAP32[17223] = HEAP32[$0_1 + 60 >> 2];
            break block20;
           }
           if (!$5($1_1, 67380)) {
            if (!$19($2_1, 1, 40, 3, $0_1 + 60 | 0)) {
             break block16
            }
            HEAP32[17224] = HEAP32[$0_1 + 60 >> 2];
            break block20;
           }
           if ($5($1_1, 67372)) {
            break block16
           }
           if (!$19($2_1, 1, 40, 3, $0_1 + 60 | 0)) {
            break block16
           }
           HEAP32[17225] = HEAP32[$0_1 + 60 >> 2];
          }
          $18();
          HEAP32[$0_1 + 48 >> 2] = HEAP32[17225];
          $2_1 = HEAP32[17222];
          HEAP32[$0_1 + 32 >> 2] = $2_1;
          HEAP32[$0_1 + 40 >> 2] = HEAP32[17223];
          HEAP32[$0_1 + 44 >> 2] = HEAP32[17224];
          HEAP32[$0_1 + 36 >> 2] = (Math_imul($2_1, 100) - 15e4 | 0) / 500;
          $14(67586, $0_1 + 32 | 0);
          break block21;
         }
         $14(68208, 0);
         break block21;
        }
        HEAP32[$0_1 + 16 >> 2] = 40;
        HEAP32[$0_1 + 8 >> 2] = 20;
        HEAP32[$0_1 + 12 >> 2] = 40;
        HEAP32[$0_1 >> 2] = 1550;
        HEAP32[$0_1 + 4 >> 2] = 2e3;
        $14(67998, $0_1);
       }
       global$0 = $0_1 - -64 | 0;
       break block1;
      }
      $2_1 = $5($0_1, 67446);
      $5_1 = $5($0_1, 67442);
      $7_1 = $5($0_1, 67558);
      block23 : {
       block22 : {
        if (!$2_1) {
         break block22
        }
        if (!$5_1) {
         break block22
        }
        if ($7_1) {
         break block23
        }
       }
       HEAP32[$4_1 + 108 >> 2] = 0;
       if (!$19($1_1, $2_1 ? 0 : 45, $2_1 ? 100 : 135, 3, $4_1 + 108 | 0)) {
        HEAP32[$4_1 + 96 >> 2] = $0_1;
        HEAP32[$4_1 + 100 >> 2] = $2_1 ? 67570 : 67562;
        $14(67872, $4_1 + 96 | 0);
        break block1;
       }
       if (($3_1 | 0) != 2) {
        $14(68143, 0);
        break block1;
       }
       $1_1 = HEAP32[$4_1 + 108 >> 2];
       if (!$2_1) {
        HEAP32[17221] = $1_1;
        HEAP32[17294] = ((Math_imul($1_1, 2e3) >>> 0) / 180 | 0) + 500;
       }
       if (!$5_1) {
        HEAP32[17250] = $1_1;
        HEAP32[17290] = ((Math_imul((Math_imul($1_1, 135) | 0) / 100 | 0, 2e3) >>> 0) / 180 | 0) + 500;
       }
       if (!$7_1) {
        HEAP32[17251] = $1_1;
        HEAP32[17292] = ((Math_imul($1_1, HEAP32[17222] - 1500 | 0) | 0) / 100 | 0) + 1500;
       }
       $18();
       HEAP32[$4_1 + 84 >> 2] = $1_1;
       HEAP32[$4_1 + 80 >> 2] = $0_1;
       $14(67988, $4_1 + 80 | 0);
       break block1;
      }
      $14(67692, 0);
      break block1;
     }
     HEAP8[$3_1 | 0] = 0;
     $1_1 = $1_1 - 1 | 0;
     if (($1_1 | 0) != -1) {
      continue
     }
     break;
    };
   }
   global$0 = $4_1 + 112 | 0;
   $15();
   $5_1 = HEAPU8[68988];
  }
  global$0 = $6_1 + 48 | 0;
  return $5_1 & 1;
 }
 
 function $30() {
  var $0_1 = 0, $1_1 = 0, $2_1 = 0;
  $1_1 = $4(70192) + 1 | 0;
  if ($1_1) {
   while (1) {
    HEAP8[$0_1 + 70256 | 0] = HEAPU8[$0_1 + 70192 | 0];
    $0_1 = $0_1 + 1 | 0;
    if ($1_1 >>> 0 > $0_1 >>> 0) {
     continue
    }
    break;
   }
  }
  $0_1 = 70256;
  $1_1 = HEAP32[$0_1 >> 2] ^ 1313818704;
  $2_1 = HEAP32[$0_1 + 4 >> 2] ^ 1414750021;
  $0_1 = 70259;
  $17((HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24)) ^ 1398752590 | $1_1 | ((HEAPU8[$0_1 + 4 | 0] | HEAPU8[$0_1 + 5 | 0] << 8 | (HEAPU8[$0_1 + 6 | 0] << 16 | HEAPU8[$0_1 + 7 | 0] << 24)) ^ 5263188 | $2_1) ? 67509 : 67452);
 }
 
 function $31($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[17227] = $0_1;
 }
 
 function $32($0_1) {
  $0_1 = $0_1 | 0;
  HEAP32[17329] = $0_1;
 }
 
 function $33() {
  return HEAP32[17330];
 }
 
 function $34($0_1) {
  $0_1 = $0_1 | 0;
  return HEAP32[($0_1 << 2) + 69488 >> 2];
 }
 
 function $35($0_1) {
  $0_1 = $0_1 | 0;
  return HEAP32[($0_1 << 2) + 69328 >> 2];
 }
 
 function $36() {
  var $0_1 = 0;
  $0_1 = global$0 - 176 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = HEAP32[17237];
  HEAP32[$0_1 + 4 >> 2] = HEAP32[17249];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[17246];
  HEAP32[$0_1 + 12 >> 2] = HEAP32[17242];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[17221];
  HEAP32[$0_1 + 20 >> 2] = HEAP32[17250];
  HEAP32[$0_1 + 24 >> 2] = HEAP32[17251];
  HEAP32[$0_1 + 28 >> 2] = HEAP32[17220];
  HEAP32[$0_1 + 32 >> 2] = HEAP32[17222];
  HEAP32[$0_1 + 36 >> 2] = HEAP32[17223];
  HEAP32[$0_1 + 40 >> 2] = HEAP32[17224];
  HEAP32[$0_1 + 44 >> 2] = HEAP32[17225];
  $48($0_1 + 48 | 0, 69008, 128);
  $48(70320, $0_1, 176);
  global$0 = $0_1 + 176 | 0;
 }
 
 function $37($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0;
  block11 : {
   switch ($0_1 | 0) {
   case 0:
    return HEAP32[17580];
   case 1:
    return HEAP32[17581];
   case 2:
    return HEAP32[17582];
   case 3:
    return HEAP32[17583];
   case 4:
    return HEAP32[17584];
   case 5:
    return HEAP32[17585];
   case 6:
    return HEAP32[17586];
   case 7:
    return HEAP32[17588];
   case 8:
    return HEAP32[17589];
   case 9:
    return HEAP32[17590];
   case 10:
    $1_1 = HEAP32[17591];
    break;
   default:
    break block11;
   };
  }
  return $1_1 | 0;
 }
 
 function $38() {
  return HEAP32[17587];
 }
 
 function $39($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $2_1 = $0_1;
  $3_1 = HEAP32[$2_1 >> 2];
  $7_1 = $3_1;
  $6_1 = HEAP32[$2_1 + 8 >> 2];
  $4_1 = HEAP32[$2_1 + 12 >> 2];
  $1_1 = Math_clz32($4_1);
  $8_1 = ($1_1 | 0) == 32 ? Math_clz32($6_1) + 32 | 0 : $1_1;
  $2_1 = HEAP32[$2_1 + 4 >> 2];
  $1_1 = Math_clz32($2_1);
  $3_1 = ($1_1 | 0) == 32 ? Math_clz32($3_1) + 32 | 0 : $1_1;
  $1_1 = -64;
  $3_1 = $3_1 - $1_1 | 0;
  $1_1 = $4_1;
  $4_1 = ($6_1 | $4_1 ? $8_1 : $3_1) - 15 | 0;
  $47($5_1, $7_1, $2_1, $6_1, $1_1, $4_1 & 127);
  $2_1 = $5_1;
  $3_1 = HEAP32[$2_1 >> 2];
  $1_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  $3_1 = HEAP32[$2_1 + 12 >> 2];
  $1_1 = $0_1;
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 8 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $3_1;
  global$0 = $2_1 + 16 | 0;
  return 1 - ($4_1 & 255) | 0;
 }
 
 function $40($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1) {
  var $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0;
  $15_1 = global$0 - 128 | 0;
  global$0 = $15_1;
  $12_1 = $15_1;
  $21_1 = $5_1;
  HEAP32[$12_1 + 88 >> 2] = $5_1;
  $20_1 = $6_1 & 65535;
  HEAP32[$12_1 + 92 >> 2] = $20_1;
  HEAP32[$12_1 + 80 >> 2] = 0;
  HEAP32[$12_1 + 84 >> 2] = 0;
  $10_1 = $12_1;
  HEAP32[$10_1 + 72 >> 2] = $3_1;
  $7_1 = $4_1;
  HEAP32[$10_1 + 76 >> 2] = $7_1 & 65535;
  HEAP32[$10_1 + 64 >> 2] = $1_1;
  HEAP32[$10_1 + 68 >> 2] = $2_1;
  $17_1 = ($6_1 ^ $7_1) & -2147483648;
  $10_1 = $3_1;
  $8_1 = 48;
  $9_1 = 16;
  block1 : {
   block3 : {
    block : {
     if (($8_1 & 63) >>> 0 >= 32) {
      $11_1 = $7_1 >>> $9_1 | 0
     } else {
      $11_1 = ((1 << $9_1) - 1 & $7_1) << 32 - $9_1 | $10_1 >>> $9_1
     }
     $27_1 = $11_1 & 32767;
     $11_1 = $27_1 - 32767 >>> 0 >= 4294934530;
     $12_1 = $6_1;
     $7_1 = $5_1;
     if (($8_1 & 63) >>> 0 >= 32) {
      $8_1 = $12_1 >>> $9_1 | 0
     } else {
      $8_1 = ((1 << $9_1) - 1 & $12_1) << 32 - $9_1 | $7_1 >>> $9_1
     }
     $18_1 = $8_1 & 32767;
     if ($11_1 & $18_1 - 32767 >>> 0 >= 4294934530) {
      break block
     }
     $7_1 = $4_1 & 2147483647;
     $13_1 = $7_1;
     $19_1 = $3_1;
     $12_1 = 2147418112;
     if (!(!$3_1 & ($7_1 | 0) == 2147418112 ? !($1_1 | $2_1) : 0 | $7_1 >>> 0 < $12_1 >>> 0)) {
      $30_1 = $3_1;
      $17_1 = $4_1 | 32768;
      break block1;
     }
     $12_1 = $6_1 & 2147483647;
     $4_1 = $12_1;
     $3_1 = $5_1;
     $10_1 = $3_1;
     $8_1 = 2147418112;
     if (!(!$10_1 & ($12_1 | 0) == 2147418112 | (0 | $8_1 >>> 0 > $12_1 >>> 0))) {
      $30_1 = $10_1;
      $17_1 = $6_1 | 32768;
      $1_1 = 0;
      $2_1 = 0;
      break block1;
     }
     block4 : {
      block6 : {
       block5 : {
        block2 : {
         if (!($1_1 | $19_1 | ($2_1 | $13_1 ^ 2147418112))) {
          if ($3_1 | $4_1) {
           break block2
          }
          $17_1 = 2147450880;
          break block3;
         }
         if (!($4_1 ^ 2147418112 | $3_1)) {
          break block4
         }
         if (!($1_1 | $19_1 | ($2_1 | $13_1))) {
          break block3
         }
         $1_1 = 0;
         $2_1 = 0;
         if (!($3_1 | $4_1)) {
          break block1
         }
         $12_1 = $13_1;
         $8_1 = 65536;
         if (0 | $8_1 >>> 0 > $12_1 >>> 0) {
          break block5
         }
         break block6;
        }
        $17_1 = $17_1 | 2147418112;
        break block3;
       }
       $39_1 = $39($15_1 - -64 | 0);
      }
      $10_1 = 65536;
      $12_1 = $4_1;
      if (($10_1 | 0) == ($12_1 | 0) | $10_1 >>> 0 < $12_1 >>> 0) {
       break block
      }
      $39_1 = $39($15_1 + 80 | 0) + $39_1 | 0;
      $8_1 = $15_1;
      $21_1 = HEAP32[$8_1 + 88 >> 2];
      $20_1 = HEAP32[$8_1 + 92 >> 2];
      $14_1 = HEAP32[$8_1 + 80 >> 2];
      $16_1 = HEAP32[$8_1 + 84 >> 2];
      break block;
     }
     $3_1 = $1_1 | $19_1;
     $4_1 = $2_1 | $13_1;
     $1_1 = 0;
     $2_1 = 0;
     if (!($3_1 | $4_1)) {
      $17_1 = 2147450880;
      break block1;
     }
     $17_1 = $17_1 | 2147418112;
     break block1;
    }
    $12_1 = $15_1;
    $24_1 = HEAP32[$12_1 + 72 >> 2];
    $31_1 = HEAP32[$12_1 + 76 >> 2] | 65536;
    $32_1 = $12_1 + 112 | 0;
    $13_1 = $32_1;
    $8_1 = $16_1;
    $7_1 = $14_1;
    $10_1 = 15;
    $9_1 = 15;
    if (($10_1 & 63) >>> 0 >= 32) {
     $12_1 = $7_1 << $9_1;
     $3_1 = 0;
    } else {
     $12_1 = (1 << $9_1) - 1 & $7_1 >>> 32 - $9_1 | $8_1 << $9_1;
     $3_1 = $7_1 << $9_1;
    }
    $22_1 = $3_1;
    $4_1 = $12_1;
    $5_1 = 0;
    $12_1 = $15_1;
    $1_1 = HEAP32[$12_1 + 64 >> 2];
    $8_1 = HEAP32[$12_1 + 68 >> 2];
    $12_1 = $1_1;
    $10_1 = 32;
    $9_1 = 0;
    if (($10_1 & 63) >>> 0 >= 32) {
     $7_1 = 0;
     $23_1 = $8_1 >>> $9_1 | 0;
    } else {
     $7_1 = $8_1 >>> $9_1 | 0;
     $23_1 = ((1 << $9_1) - 1 & $8_1) << 32 - $9_1 | $12_1 >>> $9_1;
    }
    $33_1 = $7_1;
    $25_1 = __wasm_i64_mul($3_1, $5_1, $23_1, $7_1);
    $5_1 = $25_1;
    $34_1 = i64toi32_i32$HIGH_BITS;
    $6_1 = $34_1;
    $7_1 = $4_1;
    $8_1 = $3_1;
    if (($10_1 & 63) >>> 0 >= 32) {
     $12_1 = 0;
     $3_1 = $7_1 >>> $9_1 | 0;
    } else {
     $12_1 = $7_1 >>> $9_1 | 0;
     $3_1 = ((1 << $9_1) - 1 & $7_1) << 32 - $9_1 | $8_1 >>> $9_1;
    }
    $4_1 = $12_1;
    $2_1 = 0;
    $10_1 = __wasm_i64_mul($3_1, $12_1, $1_1, $2_1);
    $9_1 = $5_1 + $10_1 | 0;
    $11_1 = $6_1 + i64toi32_i32$HIGH_BITS | 0;
    $35_1 = $9_1;
    $11_1 = $9_1 >>> 0 < $10_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $26_1 = $11_1;
    $8_1 = $9_1;
    $10_1 = 32;
    $7_1 = 0;
    if (($10_1 & 63) >>> 0 >= 32) {
     $12_1 = $9_1 << $7_1;
     $5_1 = 0;
    } else {
     $12_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $11_1 << $7_1;
     $5_1 = $8_1 << $7_1;
    }
    $11_1 = $5_1;
    $10_1 = __wasm_i64_mul($1_1, $2_1, $22_1, $28_1);
    $9_1 = $12_1 + i64toi32_i32$HIGH_BITS | 0;
    $7_1 = $10_1 + $11_1 | 0;
    $9_1 = $7_1 >>> 0 < $10_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $11_1 = $13_1;
    HEAP32[$11_1 >> 2] = $7_1;
    $13_1 = $9_1;
    HEAP32[$11_1 + 4 >> 2] = $9_1;
    $9_1 = $12_1;
    $11_1 = $13_1;
    $40_1 = ($9_1 | 0) == ($11_1 | 0) & $5_1 >>> 0 > $7_1 >>> 0 | $9_1 >>> 0 > $11_1 >>> 0;
    $5_1 = $24_1;
    $6_1 = 0;
    $36_1 = __wasm_i64_mul($5_1, $6_1, $22_1, $28_1);
    $12_1 = $36_1;
    $37_1 = i64toi32_i32$HIGH_BITS;
    $9_1 = $37_1;
    $11_1 = __wasm_i64_mul($3_1, $4_1, $23_1, $33_1);
    $7_1 = $9_1 + i64toi32_i32$HIGH_BITS | 0;
    $8_1 = $11_1 + $12_1 | 0;
    $7_1 = $11_1 >>> 0 > $8_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $29_1 = $8_1;
    $38_1 = $7_1;
    $7_1 = $20_1;
    $9_1 = $21_1;
    $11_1 = 15;
    $10_1 = 15;
    if (($11_1 & 63) >>> 0 >= 32) {
     $12_1 = $9_1 << $10_1;
     $13_1 = 0;
    } else {
     $12_1 = (1 << $10_1) - 1 & $9_1 >>> 32 - $10_1 | $7_1 << $10_1;
     $13_1 = $9_1 << $10_1;
    }
    $8_1 = $12_1;
    $12_1 = $16_1;
    $7_1 = $14_1;
    $11_1 = 49;
    $10_1 = 17;
    if (($11_1 & 63) >>> 0 >= 32) {
     $9_1 = 0;
     $11_1 = $12_1 >>> $10_1 | 0;
    } else {
     $9_1 = $12_1 >>> $10_1 | 0;
     $11_1 = ((1 << $10_1) - 1 & $12_1) << 32 - $10_1 | $7_1 >>> $10_1;
    }
    $7_1 = $9_1 | $8_1;
    $14_1 = $11_1 | $13_1;
    $8_1 = $14_1;
    $12_1 = $7_1 | -2147483648;
    $16_1 = $12_1;
    $19_1 = $8_1;
    $13_1 = 0;
    $11_1 = __wasm_i64_mul($8_1, $13_1, $1_1, $2_1);
    $8_1 = $38_1 + i64toi32_i32$HIGH_BITS | 0;
    $10_1 = $11_1 + $29_1 | 0;
    $8_1 = $11_1 >>> 0 > $10_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    $21_1 = $10_1;
    $20_1 = $8_1;
    $9_1 = 0;
    $12_1 = $34_1;
    $8_1 = $26_1;
    $11_1 = ($12_1 | 0) == ($8_1 | 0) & $25_1 >>> 0 > $35_1 >>> 0 | $8_1 >>> 0 < $12_1 >>> 0;
    $12_1 = 32;
    $7_1 = 0;
    if (($12_1 & 63) >>> 0 >= 32) {
     $8_1 = $11_1 << $7_1;
     $25_1 = 0;
    } else {
     $8_1 = (1 << $7_1) - 1 & $11_1 >>> 32 - $7_1 | $9_1 << $7_1;
     $25_1 = $11_1 << $7_1;
    }
    $10_1 = $8_1;
    $8_1 = $26_1;
    $9_1 = $35_1;
    if (($12_1 & 63) >>> 0 >= 32) {
     $11_1 = 0;
     $12_1 = $8_1 >>> $7_1 | 0;
    } else {
     $11_1 = $8_1 >>> $7_1 | 0;
     $12_1 = ((1 << $7_1) - 1 & $8_1) << 32 - $7_1 | $9_1 >>> $7_1;
    }
    $10_1 = $20_1 + ($10_1 | $11_1) | 0;
    $12_1 = $12_1 | $25_1;
    $7_1 = $21_1 + $12_1 | 0;
    $10_1 = $7_1 >>> 0 < $12_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
    $35_1 = $7_1;
    $26_1 = $10_1;
    $10_1 = $31_1;
    $9_1 = $24_1;
    $12_1 = 32;
    $8_1 = 0;
    if (($12_1 & 63) >>> 0 >= 32) {
     $11_1 = 0;
     $24_1 = $10_1 >>> $8_1 | 0;
    } else {
     $11_1 = $10_1 >>> $8_1 | 0;
     $24_1 = ((1 << $8_1) - 1 & $10_1) << 32 - $8_1 | $9_1 >>> $8_1;
    }
    $31_1 = $11_1;
    $42_1 = __wasm_i64_mul($22_1, $28_1, $24_1, $11_1);
    $10_1 = $42_1;
    $43_1 = i64toi32_i32$HIGH_BITS;
    $11_1 = $43_1;
    $12_1 = __wasm_i64_mul($3_1, $4_1, $5_1, $6_1);
    $8_1 = $12_1 + $10_1 | 0;
    $7_1 = $11_1 + i64toi32_i32$HIGH_BITS | 0;
    $25_1 = $8_1;
    $34_1 = $8_1 >>> 0 < $12_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $7_1 = $16_1;
    $11_1 = $14_1;
    $12_1 = 32;
    $9_1 = 0;
    if (($12_1 & 63) >>> 0 >= 32) {
     $10_1 = 0;
     $22_1 = $7_1 >>> $9_1 | 0;
    } else {
     $10_1 = $7_1 >>> $9_1 | 0;
     $22_1 = ((1 << $9_1) - 1 & $7_1) << 32 - $9_1 | $11_1 >>> $9_1;
    }
    $28_1 = $10_1;
    $12_1 = __wasm_i64_mul($1_1, $2_1, $22_1, $10_1);
    $9_1 = $12_1 + $8_1 | 0;
    $8_1 = i64toi32_i32$HIGH_BITS + $34_1 | 0;
    $8_1 = $9_1 >>> 0 < $12_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    $1_1 = $9_1;
    $12_1 = __wasm_i64_mul($19_1, $13_1, $23_1, $33_1);
    $11_1 = $12_1 + $9_1 | 0;
    $2_1 = $8_1;
    $9_1 = $8_1 + i64toi32_i32$HIGH_BITS | 0;
    $14_1 = $11_1;
    $9_1 = $11_1 >>> 0 < $12_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $16_1 = $9_1;
    $8_1 = $11_1;
    $12_1 = 32;
    $7_1 = 0;
    if (($12_1 & 63) >>> 0 >= 32) {
     $10_1 = $8_1 << $7_1;
     $12_1 = 0;
    } else {
     $10_1 = (1 << $7_1) - 1 & $8_1 >>> 32 - $7_1 | $9_1 << $7_1;
     $12_1 = $8_1 << $7_1;
    }
    $11_1 = $10_1 + $26_1 | 0;
    $7_1 = $12_1 + $35_1 | 0;
    $11_1 = $12_1 >>> 0 > $7_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $45_1 = $7_1;
    $12_1 = $7_1;
    $8_1 = $7_1 + $40_1 | 0;
    $40_1 = $11_1;
    $7_1 = $41_1 + $11_1 | 0;
    $10_1 = $32_1;
    HEAP32[$10_1 + 8 >> 2] = $8_1;
    HEAP32[$10_1 + 12 >> 2] = $8_1 >>> 0 < $12_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $32_1 = $15_1 + 96 | 0;
    $41_1 = __wasm_i64_mul($22_1, $28_1, $23_1, $33_1);
    $11_1 = $41_1;
    $44_1 = i64toi32_i32$HIGH_BITS;
    $7_1 = $44_1;
    $12_1 = __wasm_i64_mul($3_1, $4_1, $24_1, $31_1);
    $9_1 = $11_1 + $12_1 | 0;
    $8_1 = $7_1 + i64toi32_i32$HIGH_BITS | 0;
    $8_1 = $9_1 >>> 0 < $12_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    $23_1 = $9_1;
    $12_1 = __wasm_i64_mul($5_1, $6_1, $19_1, $13_1);
    $33_1 = $8_1;
    $9_1 = $8_1 + i64toi32_i32$HIGH_BITS | 0;
    $10_1 = $12_1 + $23_1 | 0;
    $9_1 = $12_1 >>> 0 > $10_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $3_1 = $10_1;
    $12_1 = $10_1;
    $4_1 = $9_1;
    $7_1 = $37_1;
    $9_1 = $38_1;
    $7_1 = ($7_1 | 0) == ($9_1 | 0) & $29_1 >>> 0 < $36_1 >>> 0 | $9_1 >>> 0 < $7_1 >>> 0;
    $8_1 = $20_1;
    $9_1 = ($9_1 | 0) == ($8_1 | 0) & $21_1 >>> 0 < $29_1 >>> 0 | $9_1 >>> 0 > $8_1 >>> 0;
    $10_1 = 0;
    $11_1 = $9_1 + $7_1 | 0;
    $10_1 = $11_1 >>> 0 < $9_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
    $9_1 = $11_1;
    $11_1 = $4_1 + $10_1 | 0;
    $8_1 = $9_1 + $12_1 | 0;
    $11_1 = $9_1 >>> 0 > $8_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $29_1 = $8_1;
    $38_1 = $11_1;
    $36_1 = __wasm_i64_mul($19_1, $13_1, $24_1, $31_1);
    $10_1 = $36_1;
    $37_1 = i64toi32_i32$HIGH_BITS;
    $11_1 = $37_1;
    $9_1 = __wasm_i64_mul($5_1, $6_1, $22_1, $28_1);
    $8_1 = $11_1 + i64toi32_i32$HIGH_BITS | 0;
    $7_1 = $9_1 + $10_1 | 0;
    $8_1 = $9_1 >>> 0 > $7_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    $5_1 = $7_1;
    $6_1 = $8_1;
    $11_1 = $7_1;
    $9_1 = 32;
    $12_1 = 0;
    if (($9_1 & 63) >>> 0 >= 32) {
     $10_1 = $7_1 << $12_1;
     $9_1 = 0;
    } else {
     $10_1 = (1 << $12_1) - 1 & $11_1 >>> 32 - $12_1 | $8_1 << $12_1;
     $9_1 = $11_1 << $12_1;
    }
    $7_1 = $10_1 + $38_1 | 0;
    $12_1 = $9_1 + $29_1 | 0;
    $7_1 = $9_1 >>> 0 > $12_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $19_1 = $12_1;
    $13_1 = $7_1;
    $7_1 = $2_1;
    $8_1 = $16_1;
    $8_1 = ($7_1 | 0) == ($8_1 | 0) & $1_1 >>> 0 > $14_1 >>> 0 | $7_1 >>> 0 > $8_1 >>> 0;
    $10_1 = $34_1;
    $7_1 = $43_1;
    $7_1 = ($10_1 | 0) == ($7_1 | 0) & $25_1 >>> 0 < $42_1 >>> 0 | $7_1 >>> 0 > $10_1 >>> 0;
    $9_1 = $2_1;
    $10_1 = ($9_1 | 0) == ($10_1 | 0) & $1_1 >>> 0 < $25_1 >>> 0 | $9_1 >>> 0 < $10_1 >>> 0;
    $12_1 = 0;
    $11_1 = $7_1 + $10_1 | 0;
    $12_1 = $11_1 >>> 0 < $10_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
    $10_1 = $11_1;
    $9_1 = $8_1 + $10_1 | 0;
    $11_1 = $12_1 + $30_1 | 0;
    $11_1 = $9_1 >>> 0 < $10_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $12_1 = $9_1;
    $10_1 = 32;
    $7_1 = 0;
    if (($10_1 & 63) >>> 0 >= 32) {
     $8_1 = $9_1 << $7_1;
     $2_1 = 0;
    } else {
     $8_1 = (1 << $7_1) - 1 & $12_1 >>> 32 - $7_1 | $11_1 << $7_1;
     $2_1 = $12_1 << $7_1;
    }
    $1_1 = $8_1;
    $8_1 = $16_1;
    $11_1 = $14_1;
    if (($10_1 & 63) >>> 0 >= 32) {
     $12_1 = 0;
     $8_1 = $8_1 >>> $7_1 | 0;
    } else {
     $12_1 = $8_1 >>> $7_1 | 0;
     $8_1 = ((1 << $7_1) - 1 & $8_1) << 32 - $7_1 | $11_1 >>> $7_1;
    }
    $10_1 = $8_1 | $2_1;
    $7_1 = $19_1 + $10_1 | 0;
    $9_1 = $13_1 + ($1_1 | $12_1) | 0;
    $1_1 = $7_1;
    $2_1 = $7_1 >>> 0 < $10_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $12_1 = $26_1;
    $9_1 = $20_1;
    $10_1 = $35_1;
    $8_1 = ($12_1 | 0) == ($9_1 | 0) & $21_1 >>> 0 > $10_1 >>> 0 | $9_1 >>> 0 > $12_1 >>> 0;
    $9_1 = $40_1;
    $11_1 = $12_1;
    $9_1 = ($9_1 | 0) == ($11_1 | 0) & $10_1 >>> 0 > $45_1 >>> 0 | $9_1 >>> 0 < $11_1 >>> 0;
    $7_1 = 0;
    $8_1 = $9_1 + $8_1 | 0;
    $7_1 = $9_1 >>> 0 > $8_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $9_1 = $8_1;
    $11_1 = $9_1 + $1_1 | 0;
    $8_1 = $2_1 + $7_1 | 0;
    $10_1 = $32_1;
    HEAP32[$10_1 >> 2] = $11_1;
    $8_1 = $9_1 >>> 0 > $11_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    HEAP32[$10_1 + 4 >> 2] = $8_1;
    $10_1 = $8_1;
    $8_1 = $2_1;
    $16_1 = ($10_1 | 0) == ($8_1 | 0) & $1_1 >>> 0 > $11_1 >>> 0 | $8_1 >>> 0 > $10_1 >>> 0;
    $20_1 = 0;
    $7_1 = $8_1;
    $8_1 = $13_1;
    $10_1 = $19_1;
    $13_1 = ($7_1 | 0) == ($8_1 | 0) & $1_1 >>> 0 < $10_1 >>> 0 | $7_1 >>> 0 < $8_1 >>> 0;
    $7_1 = $38_1;
    $9_1 = $8_1;
    $8_1 = $29_1;
    $26_1 = ($7_1 | 0) == ($9_1 | 0) & $8_1 >>> 0 > $10_1 >>> 0 | $9_1 >>> 0 < $7_1 >>> 0;
    $19_1 = 0;
    $10_1 = $4_1;
    $9_1 = $7_1;
    $1_1 = ($10_1 | 0) == ($9_1 | 0) & $3_1 >>> 0 > $8_1 >>> 0 | $9_1 >>> 0 < $10_1 >>> 0;
    $2_1 = 0;
    $11_1 = 0;
    $10_1 = $44_1;
    $8_1 = $33_1;
    $9_1 = ($10_1 | 0) == ($8_1 | 0) & $23_1 >>> 0 < $41_1 >>> 0 | $8_1 >>> 0 < $10_1 >>> 0;
    $7_1 = $4_1;
    $8_1 = ($8_1 | 0) == ($7_1 | 0) & $3_1 >>> 0 < $23_1 >>> 0 | $7_1 >>> 0 < $8_1 >>> 0;
    $12_1 = $9_1 + $8_1 | 0;
    $11_1 = $12_1 >>> 0 < $8_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $9_1 = $12_1;
    $8_1 = __wasm_i64_mul($22_1, $28_1, $24_1, $31_1);
    $12_1 = $11_1 + i64toi32_i32$HIGH_BITS | 0;
    $7_1 = $9_1 + $8_1 | 0;
    $12_1 = $8_1 >>> 0 > $7_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
    $8_1 = $7_1;
    $7_1 = $2_1 + $12_1 | 0;
    $10_1 = $1_1 + $8_1 | 0;
    $7_1 = $8_1 >>> 0 > $10_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $3_1 = $10_1;
    $1_1 = $7_1;
    $12_1 = 0;
    $7_1 = $6_1;
    $11_1 = $37_1;
    $8_1 = ($7_1 | 0) == ($11_1 | 0) & $5_1 >>> 0 < $36_1 >>> 0 | $7_1 >>> 0 < $11_1 >>> 0;
    $11_1 = 32;
    $9_1 = 0;
    if (($11_1 & 63) >>> 0 >= 32) {
     $7_1 = $8_1 << $9_1;
     $4_1 = 0;
    } else {
     $7_1 = (1 << $9_1) - 1 & $8_1 >>> 32 - $9_1 | $12_1 << $9_1;
     $4_1 = $8_1 << $9_1;
    }
    $2_1 = $7_1;
    $7_1 = $6_1;
    $12_1 = $5_1;
    if (($11_1 & 63) >>> 0 >= 32) {
     $8_1 = 0;
     $11_1 = $7_1 >>> $9_1 | 0;
    } else {
     $8_1 = $7_1 >>> $9_1 | 0;
     $11_1 = ((1 << $9_1) - 1 & $7_1) << 32 - $9_1 | $12_1 >>> $9_1;
    }
    $10_1 = $1_1 + ($2_1 | $8_1) | 0;
    $11_1 = $4_1 | $11_1;
    $9_1 = $11_1 + $3_1 | 0;
    $10_1 = $9_1 >>> 0 < $11_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
    $11_1 = $9_1;
    $9_1 = $10_1 + $19_1 | 0;
    $7_1 = $11_1 + $26_1 | 0;
    $9_1 = $11_1 >>> 0 > $7_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $11_1 = $7_1;
    $7_1 = $9_1 + $19_1 | 0;
    $8_1 = $11_1 + $13_1 | 0;
    $7_1 = $11_1 >>> 0 > $8_1 >>> 0 ? $7_1 + 1 | 0 : $7_1;
    $11_1 = $8_1;
    $8_1 = $7_1 + $20_1 | 0;
    $12_1 = $11_1 + $16_1 | 0;
    $8_1 = $11_1 >>> 0 > $12_1 >>> 0 ? $8_1 + 1 | 0 : $8_1;
    $9_1 = $32_1;
    HEAP32[$9_1 + 8 >> 2] = $12_1;
    HEAP32[$9_1 + 12 >> 2] = $8_1;
    $18_1 = ($39_1 + ($18_1 + $27_1 | 0) | 0) - 16383 | 0;
    $7_1 = $15_1;
    $3_1 = HEAP32[$7_1 + 96 >> 2];
    $4_1 = HEAP32[$7_1 + 100 >> 2];
    $8_1 = HEAP32[$7_1 + 108 >> 2];
    $2_1 = $8_1;
    $1_1 = HEAP32[$7_1 + 104 >> 2];
    block7 : {
     if (0 | $8_1 & 65536) {
      $18_1 = $18_1 + 1 | 0;
      break block7;
     }
     $11_1 = $15_1;
     $5_1 = HEAP32[$11_1 + 112 >> 2];
     $9_1 = HEAP32[$11_1 + 116 >> 2];
     $6_1 = $9_1;
     $11_1 = $5_1;
     $7_1 = 1;
     $10_1 = 1;
     if (($7_1 & 63) >>> 0 >= 32) {
      $8_1 = $11_1 << $10_1;
      $7_1 = 0;
     } else {
      $8_1 = (1 << $10_1) - 1 & $11_1 >>> 32 - $10_1 | $9_1 << $10_1;
      $7_1 = $11_1 << $10_1;
     }
     $11_1 = $15_1;
     HEAP32[$11_1 + 112 >> 2] = $7_1;
     HEAP32[$11_1 + 116 >> 2] = $8_1;
     $9_1 = $11_1;
     $14_1 = HEAP32[$9_1 + 120 >> 2];
     $8_1 = $14_1;
     $11_1 = HEAP32[$9_1 + 124 >> 2];
     $16_1 = $11_1;
     $9_1 = $8_1;
     $7_1 = 1;
     if (($7_1 & 63) >>> 0 >= 32) {
      $8_1 = $9_1 << $10_1;
      $13_1 = 0;
     } else {
      $8_1 = (1 << $10_1) - 1 & $9_1 >>> 32 - $10_1 | $11_1 << $10_1;
      $13_1 = $9_1 << $10_1;
     }
     $12_1 = $8_1;
     $8_1 = $6_1;
     $11_1 = $5_1;
     $7_1 = 63;
     $10_1 = 31;
     if (($7_1 & 63) >>> 0 >= 32) {
      $9_1 = 0;
      $5_1 = $8_1 >>> $10_1 | 0;
     } else {
      $9_1 = $8_1 >>> $10_1 | 0;
      $5_1 = ((1 << $10_1) - 1 & $8_1) << 32 - $10_1 | $11_1 >>> $10_1;
     }
     $5_1 = $5_1 | $13_1;
     $8_1 = $15_1;
     HEAP32[$8_1 + 120 >> 2] = $5_1;
     HEAP32[$8_1 + 124 >> 2] = $9_1 | $12_1;
     $11_1 = $2_1;
     $9_1 = $1_1;
     $7_1 = 1;
     $10_1 = 1;
     if (($7_1 & 63) >>> 0 >= 32) {
      $8_1 = $9_1 << $10_1;
      $1_1 = 0;
     } else {
      $8_1 = (1 << $10_1) - 1 & $9_1 >>> 32 - $10_1 | $11_1 << $10_1;
      $1_1 = $9_1 << $10_1;
     }
     $2_1 = $8_1;
     $8_1 = $4_1;
     $11_1 = $3_1;
     $7_1 = 63;
     $10_1 = 31;
     if (($7_1 & 63) >>> 0 >= 32) {
      $9_1 = 0;
      $5_1 = $8_1 >>> $10_1 | 0;
     } else {
      $9_1 = $8_1 >>> $10_1 | 0;
      $5_1 = ((1 << $10_1) - 1 & $8_1) << 32 - $10_1 | $11_1 >>> $10_1;
     }
     $1_1 = $5_1 | $1_1;
     $2_1 = $2_1 | $9_1;
     $11_1 = $4_1;
     $9_1 = $3_1;
     $7_1 = 1;
     $10_1 = 1;
     if (($7_1 & 63) >>> 0 >= 32) {
      $8_1 = $9_1 << $10_1;
      $3_1 = 0;
     } else {
      $8_1 = (1 << $10_1) - 1 & $9_1 >>> 32 - $10_1 | $11_1 << $10_1;
      $3_1 = $9_1 << $10_1;
     }
     $4_1 = $8_1;
     $8_1 = $16_1;
     $11_1 = $14_1;
     $7_1 = 63;
     $10_1 = 31;
     if (($7_1 & 63) >>> 0 >= 32) {
      $9_1 = 0;
      $5_1 = $8_1 >>> $10_1 | 0;
     } else {
      $9_1 = $8_1 >>> $10_1 | 0;
      $5_1 = ((1 << $10_1) - 1 & $8_1) << 32 - $10_1 | $11_1 >>> $10_1;
     }
     $3_1 = $5_1 | $3_1;
     $4_1 = $4_1 | $9_1;
    }
    if (($18_1 | 0) > 32766) {
     $17_1 = $17_1 | 2147418112;
     break block3;
    }
    block8 : {
     if (($18_1 | 0) > 0) {
      $2_1 = $2_1 & 65535;
      $9_1 = 0;
      $8_1 = $18_1;
      $7_1 = 48;
      $10_1 = 16;
      if (($7_1 & 63) >>> 0 >= 32) {
       $11_1 = $8_1 << $10_1;
       $5_1 = 0;
      } else {
       $11_1 = (1 << $10_1) - 1 & $8_1 >>> 32 - $10_1 | $9_1 << $10_1;
       $5_1 = $8_1 << $10_1;
      }
      $21_1 = $5_1 | $1_1;
      $20_1 = $2_1 | $11_1;
      $11_1 = $15_1;
      $5_1 = HEAP32[$11_1 + 112 >> 2];
      $6_1 = HEAP32[$11_1 + 116 >> 2];
      $8_1 = HEAP32[$11_1 + 124 >> 2];
      $1_1 = HEAP32[$11_1 + 120 >> 2];
      break block8;
     }
     $27_1 = 1 - $18_1 | 0;
     if ($27_1 >>> 0 > 127) {
      break block3
     }
     $18_1 = $18_1 - 1 & 127;
     $47($15_1 + 32 | 0, $3_1, $4_1, $1_1, $2_1, $18_1);
     $11_1 = $15_1;
     $5_1 = HEAP32[$11_1 + 112 >> 2];
     $6_1 = HEAP32[$11_1 + 116 >> 2];
     $14_1 = HEAP32[$11_1 + 120 >> 2];
     $16_1 = HEAP32[$11_1 + 124 >> 2];
     $46($11_1 + 16 | 0, $5_1, $6_1, $14_1, $16_1, $27_1);
     $46($11_1, $3_1, $4_1, $1_1, $2_1, $27_1);
     $47($11_1 + 48 | 0, $5_1, $6_1, $14_1, $16_1, $18_1);
     $7_1 = $11_1;
     $5_1 = HEAP32[$7_1 + 16 >> 2] | HEAP32[$7_1 + 32 >> 2] | (HEAP32[$7_1 + 56 >> 2] | HEAP32[$7_1 + 48 >> 2] | (HEAP32[$7_1 + 52 >> 2] | HEAP32[$7_1 + 60 >> 2])) != 0;
     $6_1 = HEAP32[$7_1 + 20 >> 2] | HEAP32[$7_1 + 36 >> 2];
     $21_1 = HEAP32[$7_1 + 8 >> 2];
     $20_1 = HEAP32[$7_1 + 12 >> 2];
     $3_1 = HEAP32[$7_1 >> 2];
     $4_1 = HEAP32[$7_1 + 4 >> 2];
     $8_1 = HEAP32[$7_1 + 28 >> 2] | HEAP32[$7_1 + 44 >> 2];
     $1_1 = HEAP32[$7_1 + 24 >> 2] | HEAP32[$7_1 + 40 >> 2];
    }
    $9_1 = $20_1;
    $2_1 = $8_1;
    $7_1 = $8_1;
    $8_1 = -2147483648;
    $11_1 = $1_1;
    $7_1 = !$11_1 & ($7_1 | 0) == -2147483648 ? ($5_1 | $6_1) != 0 : ($7_1 | 0) == ($8_1 | 0) & ($11_1 | 0) != 0 | $7_1 >>> 0 > $8_1 >>> 0;
    $12_1 = $4_1;
    $10_1 = $3_1 + $7_1 | 0;
    $12_1 = $7_1 >>> 0 > $10_1 >>> 0 ? $12_1 + 1 | 0 : $12_1;
    $14_1 = $10_1;
    $8_1 = $4_1;
    $8_1 = ($12_1 | 0) == ($8_1 | 0) & $3_1 >>> 0 > $10_1 >>> 0 | $8_1 >>> 0 > $12_1 >>> 0;
    $11_1 = $8_1 + $21_1 | 0;
    $10_1 = $8_1 >>> 0 > $11_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
    $7_1 = $11_1;
    $3_1 = !($1_1 | $5_1 | ($2_1 ^ -2147483648 | $6_1)) & $14_1;
    $9_1 = $12_1;
    $4_1 = 0;
    $11_1 = $4_1 + $9_1 | 0;
    $8_1 = $14_1;
    $12_1 = $3_1 + $8_1 | 0;
    $11_1 = $12_1 >>> 0 < $8_1 >>> 0 ? $11_1 + 1 | 0 : $11_1;
    $1_1 = $12_1;
    $9_1 = $4_1;
    $2_1 = $11_1;
    $9_1 = ($9_1 | 0) == ($11_1 | 0) & $3_1 >>> 0 > $12_1 >>> 0 | $9_1 >>> 0 > $11_1 >>> 0;
    $7_1 = $9_1 + $7_1 | 0;
    $12_1 = $9_1 >>> 0 > $7_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
    $30_1 = $7_1 | $30_1;
    $17_1 = $12_1 | $17_1;
    break block1;
   }
   $1_1 = 0;
   $2_1 = 0;
  }
  $10_1 = $0_1;
  HEAP32[$10_1 + 8 >> 2] = $30_1;
  HEAP32[$10_1 + 12 >> 2] = $17_1;
  HEAP32[$10_1 >> 2] = $1_1;
  HEAP32[$10_1 + 4 >> 2] = $2_1;
  global$0 = $15_1 + 128 | 0;
 }
 
 function $41($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  $42($9_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1 ^ -2147483648);
  $7_1 = HEAP32[$9_1 + 8 >> 2];
  $8_1 = HEAP32[$9_1 + 12 >> 2];
  $1_1 = HEAP32[$9_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$9_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  HEAP32[$0_1 + 8 >> 2] = $7_1;
  HEAP32[$0_1 + 12 >> 2] = $8_1;
  global$0 = $9_1 + 16 | 0;
 }
 
 function $42($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0;
  $17_1 = global$0 - 96 | 0;
  global$0 = $17_1;
  $19_1 = $7_1;
  $18_1 = $8_1 & 2147483647;
  $9_1 = $4_1 & 2147483647;
  $15_1 = $9_1;
  $14_1 = $3_1;
  $12_1 = $14_1;
  $11_1 = $12_1 - 0 | 0;
  $13_1 = $9_1 - (($10_1 >>> 0 > $12_1 >>> 0) + 2147418112 | 0) | 0;
  block1 : {
   block : {
    $12_1 = -2147418112;
    $16_1 = !($1_1 | $2_1);
    if (!($14_1 | $15_1 ? 0 | $13_1 >>> 0 < $12_1 >>> 0 : $16_1)) {
     $10_1 = $7_1;
     $12_1 = 0;
     $21_1 = $10_1 - $12_1 | 0;
     $13_1 = $21_1;
     $11_1 = $18_1 - (($10_1 >>> 0 < $12_1 >>> 0) + 2147418112 | 0) | 0;
     $9_1 = $13_1;
     $10_1 = -2147418112;
     if (!(!$9_1 & ($11_1 | 0) == -2147418112 ? !($5_1 | $6_1) : 0 | $10_1 >>> 0 > $11_1 >>> 0)) {
      break block
     }
    }
    $10_1 = $14_1;
    $12_1 = $15_1;
    $9_1 = 2147418112;
    if (!(!$10_1 & ($12_1 | 0) == 2147418112 ? $16_1 : 0 | $9_1 >>> 0 > $12_1 >>> 0)) {
     $7_1 = $3_1;
     $8_1 = $4_1 | 32768;
     $5_1 = $1_1;
     $6_1 = $2_1;
     break block1;
    }
    $11_1 = $19_1;
    $10_1 = $18_1;
    if (!(!$11_1 & ($10_1 | 0) == 2147418112 ? !($5_1 | $6_1) : 0 | $9_1 >>> 0 > $10_1 >>> 0)) {
     $8_1 = $8_1 | 32768;
     break block1;
    }
    $11_1 = $1_1;
    if (!($11_1 | $14_1 | ($2_1 | $15_1 ^ 2147418112))) {
     $16_1 = !($5_1 ^ $11_1 | $3_1 ^ $7_1 | ($2_1 ^ $6_1 | $4_1 ^ $8_1 ^ -2147483648));
     $13_1 = $16_1;
     $7_1 = $13_1 ? 0 : $3_1;
     $8_1 = $13_1 ? 2147450880 : $4_1;
     $9_1 = $13_1;
     $5_1 = $9_1 ? 0 : $11_1;
     $6_1 = $9_1 ? 0 : $2_1;
     break block1;
    }
    if (!($5_1 | $19_1 | ($6_1 | $18_1 ^ 2147418112))) {
     break block1
    }
    if (!($1_1 | $14_1 | ($2_1 | $15_1))) {
     if ($5_1 | $19_1 | ($6_1 | $18_1)) {
      break block1
     }
     $5_1 = $1_1 & $5_1;
     $6_1 = $2_1 & $6_1;
     $7_1 = $3_1 & $7_1;
     $8_1 = $4_1 & $8_1;
     break block1;
    }
    if ($5_1 | $19_1 | ($6_1 | $18_1)) {
     break block
    }
    $5_1 = $1_1;
    $6_1 = $2_1;
    $7_1 = $3_1;
    $8_1 = $4_1;
    break block1;
   }
   $12_1 = $2_1;
   $13_1 = $6_1;
   $10_1 = ($12_1 | 0) == ($13_1 | 0) & $1_1 >>> 0 < $5_1 >>> 0 | $13_1 >>> 0 > $12_1 >>> 0;
   $12_1 = $18_1;
   $9_1 = $15_1;
   $11_1 = $14_1;
   $13_1 = $19_1;
   $16_1 = ($11_1 | 0) == ($13_1 | 0) & ($9_1 | 0) == ($12_1 | 0) ? $10_1 : ($12_1 | 0) == ($9_1 | 0) & $11_1 >>> 0 < $13_1 >>> 0 | $9_1 >>> 0 < $12_1 >>> 0;
   $10_1 = $16_1;
   $14_1 = $10_1 ? $1_1 : $5_1;
   $11_1 = $14_1;
   $9_1 = $17_1;
   HEAP32[$9_1 + 80 >> 2] = $11_1;
   $13_1 = $2_1;
   $15_1 = $10_1 ? $13_1 : $6_1;
   HEAP32[$9_1 + 84 >> 2] = $15_1;
   $11_1 = $10_1;
   HEAP32[$9_1 + 64 >> 2] = $11_1 ? $5_1 : $1_1;
   HEAP32[$9_1 + 68 >> 2] = $11_1 ? $6_1 : $13_1;
   $9_1 = $11_1;
   $19_1 = $9_1 ? $3_1 : $7_1;
   $1_1 = $19_1;
   $11_1 = $9_1 ? $4_1 : $8_1;
   $18_1 = $11_1;
   $9_1 = $17_1;
   HEAP32[$9_1 + 88 >> 2] = $1_1;
   $2_1 = $11_1 & 65535;
   HEAP32[$9_1 + 92 >> 2] = $2_1;
   $5_1 = $10_1 ? $7_1 : $3_1;
   $11_1 = $10_1 ? $8_1 : $4_1;
   $6_1 = $11_1;
   $12_1 = $5_1;
   HEAP32[$9_1 + 72 >> 2] = $12_1;
   HEAP32[$9_1 + 76 >> 2] = $11_1 & 65535;
   $10_1 = $18_1;
   $11_1 = $1_1;
   $12_1 = 48;
   $9_1 = 16;
   if (($12_1 & 63) >>> 0 >= 32) {
    $10_1 = $10_1 >>> $9_1 | 0
   } else {
    $10_1 = ((1 << $9_1) - 1 & $10_1) << 32 - $9_1 | $11_1 >>> $9_1
   }
   $20_1 = $10_1 & 32767;
   $13_1 = $6_1;
   $10_1 = $5_1;
   if (($12_1 & 63) >>> 0 >= 32) {
    $5_1 = $13_1 >>> $9_1 | 0
   } else {
    $5_1 = ((1 << $9_1) - 1 & $13_1) << 32 - $9_1 | $10_1 >>> $9_1
   }
   $16_1 = $5_1 & 32767;
   if (!$16_1) {
    $16_1 = $39($17_1 - -64 | 0)
   }
   if (!$20_1) {
    $20_1 = $39($17_1 + 80 | 0);
    $13_1 = $17_1;
    $14_1 = HEAP32[$13_1 + 80 >> 2];
    $15_1 = HEAP32[$13_1 + 84 >> 2];
    $2_1 = HEAP32[$13_1 + 92 >> 2];
    $1_1 = HEAP32[$13_1 + 88 >> 2];
   }
   $13_1 = $17_1;
   $11_1 = HEAP32[$13_1 + 72 >> 2];
   $10_1 = HEAP32[$13_1 + 76 >> 2];
   $13_1 = $11_1;
   $12_1 = 3;
   $9_1 = 3;
   if (($12_1 & 63) >>> 0 >= 32) {
    $11_1 = $11_1 << $9_1;
    $19_1 = 0;
   } else {
    $11_1 = (1 << $9_1) - 1 & $13_1 >>> 32 - $9_1 | $10_1 << $9_1;
    $19_1 = $13_1 << $9_1;
   }
   $18_1 = $11_1;
   $10_1 = $17_1;
   $21_1 = HEAP32[$10_1 + 64 >> 2];
   $11_1 = $21_1;
   $13_1 = HEAP32[$10_1 + 68 >> 2];
   $22_1 = $13_1;
   $10_1 = $11_1;
   $12_1 = 61;
   $9_1 = 29;
   if (($12_1 & 63) >>> 0 >= 32) {
    $11_1 = 0;
    $5_1 = $13_1 >>> $9_1 | 0;
   } else {
    $11_1 = $13_1 >>> $9_1 | 0;
    $5_1 = ((1 << $9_1) - 1 & $13_1) << 32 - $9_1 | $10_1 >>> $9_1;
   }
   $19_1 = $5_1 | $19_1;
   $18_1 = $11_1 | $18_1;
   $10_1 = $2_1;
   $11_1 = $1_1;
   $12_1 = 3;
   $9_1 = 3;
   if (($12_1 & 63) >>> 0 >= 32) {
    $13_1 = $11_1 << $9_1;
    $2_1 = 0;
   } else {
    $13_1 = (1 << $9_1) - 1 & $11_1 >>> 32 - $9_1 | $10_1 << $9_1;
    $2_1 = $11_1 << $9_1;
   }
   $1_1 = $13_1;
   $13_1 = $15_1;
   $10_1 = $14_1;
   $12_1 = 61;
   $9_1 = 29;
   if (($12_1 & 63) >>> 0 >= 32) {
    $11_1 = 0;
    $12_1 = $13_1 >>> $9_1 | 0;
   } else {
    $11_1 = $13_1 >>> $9_1 | 0;
    $12_1 = ((1 << $9_1) - 1 & $13_1) << 32 - $9_1 | $10_1 >>> $9_1;
   }
   $10_1 = $1_1 | $11_1;
   $1_1 = $2_1 | $12_1;
   $2_1 = $10_1 | 524288;
   $7_1 = $3_1 ^ $7_1;
   $8_1 = $4_1 ^ $8_1;
   $11_1 = $15_1;
   $13_1 = $14_1;
   $12_1 = 3;
   $9_1 = 3;
   if (($12_1 & 63) >>> 0 >= 32) {
    $10_1 = $13_1 << $9_1;
    $14_1 = 0;
   } else {
    $10_1 = (1 << $9_1) - 1 & $13_1 >>> 32 - $9_1 | $11_1 << $9_1;
    $14_1 = $13_1 << $9_1;
   }
   $15_1 = $10_1;
   block2 : {
    if (($16_1 | 0) == ($20_1 | 0)) {
     break block2
    }
    $20_1 = $16_1 - $20_1 | 0;
    if ($20_1 >>> 0 > 127) {
     $1_1 = 0;
     $2_1 = 0;
     $14_1 = 1;
     $10_1 = 0;
     break block2;
    }
    $47($17_1 + 48 | 0, $14_1, $15_1, $1_1, $2_1, 0 - $20_1 & 127);
    $46($17_1 + 32 | 0, $14_1, $10_1, $1_1, $2_1, $20_1);
    $11_1 = $17_1;
    $1_1 = HEAP32[$11_1 + 40 >> 2];
    $2_1 = HEAP32[$11_1 + 44 >> 2];
    $10_1 = HEAP32[$11_1 + 36 >> 2];
    $14_1 = HEAP32[$11_1 + 32 >> 2] | (HEAP32[$11_1 + 56 >> 2] | HEAP32[$11_1 + 48 >> 2] | (HEAP32[$11_1 + 52 >> 2] | HEAP32[$11_1 + 60 >> 2])) != 0;
   }
   $15_1 = $10_1;
   $18_1 = $18_1 | 524288;
   $12_1 = $22_1;
   $13_1 = $21_1;
   $11_1 = 3;
   if (($11_1 & 63) >>> 0 >= 32) {
    $10_1 = $13_1 << $9_1;
    $3_1 = 0;
   } else {
    $10_1 = (1 << $9_1) - 1 & $13_1 >>> 32 - $9_1 | $12_1 << $9_1;
    $3_1 = $13_1 << $9_1;
   }
   $4_1 = $10_1;
   $21_1 = 0;
   $22_1 = $6_1 & -2147483648;
   $10_1 = $7_1;
   $11_1 = 0;
   block5 : {
    block4 : {
     block3 : {
      $12_1 = 0;
      $13_1 = $8_1;
      if (($12_1 | 0) > ($13_1 | 0)) {
       $5_1 = 1
      } else {
       $5_1 = $10_1 >>> 0 < $11_1 >>> 0 & ($13_1 | 0) <= ($12_1 | 0)
      }
      if ($5_1) {
       $5_1 = 0;
       $6_1 = 0;
       $7_1 = 0;
       $8_1 = 0;
       if ($1_1 ^ $19_1 | $3_1 ^ $14_1 | ($2_1 ^ $18_1 | $4_1 ^ $15_1)) {
        break block3
       }
       break block1;
      }
      $4_1 = $4_1 + $15_1 | 0;
      $13_1 = $14_1;
      $9_1 = $13_1 + $3_1 | 0;
      $4_1 = $9_1 >>> 0 < $13_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
      $5_1 = $9_1;
      $6_1 = $4_1;
      $12_1 = $15_1;
      $11_1 = ($4_1 | 0) == ($12_1 | 0) & $9_1 >>> 0 < $13_1 >>> 0 | $4_1 >>> 0 < $12_1 >>> 0;
      $3_1 = 0;
      $12_1 = $19_1;
      $10_1 = $1_1 + $12_1 | 0;
      $9_1 = $2_1 + $18_1 | 0;
      $9_1 = $10_1 >>> 0 < $12_1 >>> 0 ? $9_1 + 1 | 0 : $9_1;
      $12_1 = $10_1;
      $10_1 = $3_1 + $9_1 | 0;
      $4_1 = $11_1 + $12_1 | 0;
      $10_1 = $12_1 >>> 0 > $4_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
      $7_1 = $4_1;
      $8_1 = $10_1;
      if (!(0 | $10_1 & 1048576)) {
       break block4
      }
      $2_1 = $13_1 & 1;
      $9_1 = $10_1;
      $11_1 = $4_1;
      $12_1 = 63;
      $13_1 = 31;
      if (($12_1 & 63) >>> 0 >= 32) {
       $10_1 = $11_1 << $13_1;
       $4_1 = 0;
      } else {
       $10_1 = (1 << $13_1) - 1 & $11_1 >>> 32 - $13_1 | $9_1 << $13_1;
       $4_1 = $11_1 << $13_1;
      }
      $1_1 = $10_1;
      $10_1 = $6_1;
      $9_1 = $5_1;
      $12_1 = 1;
      $13_1 = 1;
      if (($12_1 & 63) >>> 0 >= 32) {
       $11_1 = 0;
       $5_1 = $10_1 >>> $13_1 | 0;
      } else {
       $11_1 = $10_1 >>> $13_1 | 0;
       $5_1 = ((1 << $13_1) - 1 & $10_1) << 32 - $13_1 | $9_1 >>> $13_1;
      }
      $5_1 = $2_1 | ($5_1 | $4_1);
      $6_1 = $1_1 | $11_1 | $3_1;
      $16_1 = $16_1 + 1 | 0;
      $10_1 = $8_1;
      $9_1 = $7_1;
      if (($12_1 & 63) >>> 0 >= 32) {
       $11_1 = 0;
       $7_1 = $10_1 >>> $13_1 | 0;
      } else {
       $11_1 = $10_1 >>> $13_1 | 0;
       $7_1 = ((1 << $13_1) - 1 & $10_1) << 32 - $13_1 | $9_1 >>> $13_1;
      }
      $8_1 = $11_1;
      break block4;
     }
     $10_1 = $3_1;
     $12_1 = $14_1;
     $5_1 = $10_1 - $12_1 | 0;
     $6_1 = $4_1 - (($10_1 >>> 0 < $12_1 >>> 0) + $15_1 | 0) | 0;
     $11_1 = $19_1;
     $12_1 = $1_1;
     $1_1 = $11_1 - $12_1 | 0;
     $2_1 = $18_1 - (($11_1 >>> 0 < $12_1 >>> 0) + $2_1 | 0) | 0;
     $12_1 = $1_1;
     $11_1 = $15_1;
     $13_1 = $4_1;
     $11_1 = ($11_1 | 0) == ($13_1 | 0) & $10_1 >>> 0 < $14_1 >>> 0 | $11_1 >>> 0 > $13_1 >>> 0;
     $7_1 = $12_1 - $11_1 | 0;
     $1_1 = $7_1;
     $9_1 = $2_1 - ($11_1 >>> 0 > $12_1 >>> 0) | 0;
     $8_1 = $9_1;
     $4_1 = $1_1;
     $12_1 = 524287;
     if (0 | $9_1 >>> 0 > $12_1 >>> 0) {
      break block4
     }
     $12_1 = Math_clz32($9_1);
     $2_1 = ($12_1 | 0) == 32 ? Math_clz32($4_1) + 32 | 0 : $12_1;
     $12_1 = Math_clz32($6_1);
     $4_1 = ($12_1 | 0) == 32 ? Math_clz32($5_1) + 32 | 0 : $12_1;
     $12_1 = -64;
     $9_1 = $1_1;
     $10_1 = $8_1;
     $3_1 = $9_1 | $10_1 ? $2_1 : $4_1 - $12_1 | 0;
     $20_1 = $3_1 - 12 | 0;
     $47($17_1 + 16 | 0, $5_1, $6_1, $9_1, $10_1, $20_1);
     $16_1 = $16_1 - $20_1 | 0;
     $11_1 = $17_1;
     $7_1 = HEAP32[$11_1 + 24 >> 2];
     $8_1 = HEAP32[$11_1 + 28 >> 2];
     $5_1 = HEAP32[$11_1 + 16 >> 2];
     $6_1 = HEAP32[$11_1 + 20 >> 2];
     break block5;
    }
    if (($16_1 | 0) <= 32766) {
     break block5
    }
    $7_1 = $21_1;
    $8_1 = $22_1 | 2147418112;
    $5_1 = 0;
    $6_1 = 0;
    break block1;
   }
   if (($16_1 | 0) <= 0) {
    $46($17_1, $5_1, $6_1, $7_1, $8_1, 4 - $16_1 | 0);
    $4_1 = $17_1;
    $7_1 = $21_1 | HEAP32[$4_1 + 8 >> 2];
    $8_1 = $22_1 | HEAP32[$4_1 + 12 >> 2];
    $12_1 = $4_1;
    $5_1 = HEAP32[$12_1 >> 2];
    $6_1 = HEAP32[$12_1 + 4 >> 2];
    break block1;
   }
   $4_1 = $8_1;
   $12_1 = $7_1;
   $9_1 = 3;
   $10_1 = 3;
   if (($9_1 & 63) >>> 0 >= 32) {
    $11_1 = 0;
    $1_1 = $4_1 >>> $10_1 | 0;
   } else {
    $11_1 = $4_1 >>> $10_1 | 0;
    $1_1 = ((1 << $10_1) - 1 & $4_1) << 32 - $10_1 | $12_1 >>> $10_1;
   }
   $2_1 = $11_1 & 65535;
   $12_1 = 0;
   $11_1 = $16_1;
   $9_1 = 48;
   $10_1 = 16;
   if (($9_1 & 63) >>> 0 >= 32) {
    $4_1 = $11_1 << $10_1;
    $9_1 = 0;
   } else {
    $4_1 = (1 << $10_1) - 1 & $11_1 >>> 32 - $10_1 | $12_1 << $10_1;
    $9_1 = $11_1 << $10_1;
   }
   $11_1 = $2_1 | $4_1;
   $2_1 = $21_1 | ($1_1 | $9_1);
   $3_1 = $11_1 | $22_1;
   $12_1 = $8_1;
   $11_1 = $7_1;
   $9_1 = 61;
   $10_1 = 29;
   if (($9_1 & 63) >>> 0 >= 32) {
    $4_1 = $11_1 << $10_1;
    $7_1 = 0;
   } else {
    $4_1 = (1 << $10_1) - 1 & $11_1 >>> 32 - $10_1 | $12_1 << $10_1;
    $7_1 = $11_1 << $10_1;
   }
   $1_1 = $4_1;
   $4_1 = $6_1;
   $12_1 = $5_1;
   $9_1 = 3;
   $10_1 = 3;
   if (($9_1 & 63) >>> 0 >= 32) {
    $11_1 = 0;
    $4_1 = $4_1 >>> $10_1 | 0;
   } else {
    $11_1 = $4_1 >>> $10_1 | 0;
    $4_1 = ((1 << $10_1) - 1 & $4_1) << 32 - $10_1 | $12_1 >>> $10_1;
   }
   $14_1 = $4_1 | $7_1;
   $9_1 = $14_1;
   $15_1 = $1_1 | $11_1;
   $13_1 = $15_1;
   $4_1 = 0;
   $6_1 = $4_1;
   $5_1 = $5_1 & 7;
   $12_1 = $5_1;
   $11_1 = 0;
   $11_1 = ($11_1 | 0) == ($4_1 | 0) & $12_1 >>> 0 > 4 | $4_1 >>> 0 > $11_1 >>> 0;
   $10_1 = $11_1 + $9_1 | 0;
   $13_1 = $10_1 >>> 0 < $11_1 >>> 0 ? $13_1 + 1 | 0 : $13_1;
   $7_1 = $10_1;
   $9_1 = $15_1;
   $9_1 = ($9_1 | 0) == ($13_1 | 0) & $10_1 >>> 0 < $14_1 >>> 0 | $9_1 >>> 0 > $13_1 >>> 0;
   $10_1 = $3_1;
   $4_1 = $2_1 + $9_1 | 0;
   $10_1 = $9_1 >>> 0 > $4_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
   $1_1 = $4_1;
   $15_1 = 0;
   $4_1 = $15_1 + $13_1 | 0;
   $9_1 = $7_1;
   $14_1 = $9_1 & (!$6_1 & ($12_1 | 0) == 4);
   $13_1 = $14_1 + $9_1 | 0;
   $5_1 = $13_1;
   $6_1 = $9_1 >>> 0 > $13_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
   $12_1 = $15_1;
   $12_1 = ($6_1 | 0) == ($12_1 | 0) & $13_1 >>> 0 < $14_1 >>> 0 | $6_1 >>> 0 < $12_1 >>> 0;
   $9_1 = $1_1 + $12_1 | 0;
   $7_1 = $9_1;
   $8_1 = $9_1 >>> 0 < $12_1 >>> 0 ? $10_1 + 1 | 0 : $10_1;
  }
  $11_1 = $0_1;
  HEAP32[$11_1 >> 2] = $5_1;
  HEAP32[$11_1 + 4 >> 2] = $6_1;
  HEAP32[$11_1 + 8 >> 2] = $7_1;
  HEAP32[$11_1 + 12 >> 2] = $8_1;
  global$0 = $17_1 + 96 | 0;
 }
 
 function $43($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1) {
  var $9_1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  $42($9_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1);
  $7_1 = HEAP32[$9_1 + 8 >> 2];
  $8_1 = HEAP32[$9_1 + 12 >> 2];
  $1_1 = HEAP32[$9_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$9_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  HEAP32[$0_1 + 8 >> 2] = $7_1;
  HEAP32[$0_1 + 12 >> 2] = $8_1;
  global$0 = $9_1 + 16 | 0;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  $1_1 = ($0_1 | $1_1) != 0;
  $3_1 = $3_1 & 2147483647;
  $0_1 = $2_1;
  $2_1 = 2147418112;
  $2_1 = !$0_1 & ($3_1 | 0) == 2147418112 ? $1_1 : ($2_1 | 0) == ($3_1 | 0) & ($0_1 | 0) != 0 | $2_1 >>> 0 < $3_1 >>> 0;
  $1_1 = ($4_1 | $5_1) != 0;
  $5_1 = $7_1 & 2147483647;
  $0_1 = $6_1;
  $3_1 = 2147418112;
  return $2_1 | (!$0_1 & ($5_1 | 0) == 2147418112 ? $1_1 : ($5_1 | 0) == ($3_1 | 0) & ($0_1 | 0) != 0 | $5_1 >>> 0 > $3_1 >>> 0);
 }
 
 function $45($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $12_1 = global$0 - 16 | 0;
  global$0 = $12_1;
  $14_1 = $12_1 + 8 | 0;
  $9_1 = 68848;
  $10_1 = $3_1 & 2147483647;
  $8_1 = 2147418112;
  block : {
   if (!$2_1 & ($10_1 | 0) == 2147418112 ? $0_1 | $1_1 : ($10_1 | 0) == ($8_1 | 0) & ($2_1 | 0) != 0 | $8_1 >>> 0 < $10_1 >>> 0) {
    break block
   }
   $11_1 = $7_1 & 2147483647;
   if (!(!$6_1 & ($11_1 | 0) == 2147418112 ? !($4_1 | $5_1) : 0 | $8_1 >>> 0 > $11_1 >>> 0)) {
    break block
   }
   if (!($0_1 | $4_1 | ($2_1 | $6_1) | ($11_1 | $10_1 | ($1_1 | $5_1)))) {
    $9_1 = 68856;
    break block;
   }
   $10_1 = $2_1 & $6_1;
   $11_1 = 0;
   block2 : {
    block1 : {
     $9_1 = $3_1 & $7_1;
     $8_1 = 0;
     if (($9_1 | 0) > ($8_1 | 0)) {
      $8_1 = 1
     } else {
      $8_1 = $11_1 >>> 0 <= $10_1 >>> 0 & ($9_1 | 0) >= ($8_1 | 0)
     }
     if ($8_1) {
      $8_1 = $2_1;
      $9_1 = $6_1;
      $13_1 = ($1_1 | 0) == ($5_1 | 0) & $0_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 < $5_1 >>> 0;
      $10_1 = $7_1;
      $11_1 = $3_1;
      if (($10_1 | 0) > ($3_1 | 0)) {
       $8_1 = 1
      } else {
       $8_1 = ($11_1 | 0) <= ($10_1 | 0) & $9_1 >>> 0 > $8_1 >>> 0
      }
      if (!(($2_1 | 0) == ($6_1 | 0) & ($3_1 | 0) == ($7_1 | 0) ? $13_1 : $8_1)) {
       break block1
      }
      break block2;
     }
     $11_1 = $2_1;
     $8_1 = $6_1;
     $13_1 = ($1_1 | 0) == ($5_1 | 0) & $0_1 >>> 0 > $4_1 >>> 0 | $1_1 >>> 0 > $5_1 >>> 0;
     $10_1 = $3_1;
     $9_1 = $7_1;
     if (($3_1 | 0) > ($7_1 | 0)) {
      $8_1 = 1
     } else {
      $8_1 = $8_1 >>> 0 < $11_1 >>> 0 & ($9_1 | 0) <= ($10_1 | 0)
     }
     if (($2_1 | 0) == ($6_1 | 0) & ($3_1 | 0) == ($7_1 | 0) ? $13_1 : $8_1) {
      break block2
     }
     $9_1 = $2_1 ^ $6_1 | $0_1 ^ $4_1 | ($1_1 ^ $5_1 | $3_1 ^ $7_1) ? 68872 : 68856;
     break block;
    }
    $9_1 = $2_1 ^ $6_1 | $0_1 ^ $4_1 | ($1_1 ^ $5_1 | $3_1 ^ $7_1) ? 68872 : 68856;
    break block;
   }
   $9_1 = 68864;
  }
  $0_1 = HEAP32[$9_1 >> 2];
  $11_1 = HEAP32[$9_1 + 4 >> 2];
  $8_1 = $14_1;
  HEAP32[$8_1 >> 2] = $0_1;
  HEAP32[$8_1 + 4 >> 2] = $11_1;
  global$0 = $12_1 + 16 | 0;
  return HEAP8[$12_1 + 12 | 0] & 1 ? HEAP32[$12_1 + 8 >> 2] : 1;
 }
 
 function $46($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  block : {
   if (($5_1 | 0) > 63) {
    $7_1 = $4_1;
    $8_1 = $3_1;
    $6_1 = $5_1 & 31;
    if (($5_1 & 63) >>> 0 >= 32) {
     $1_1 = $7_1 >>> $6_1 | 0
    } else {
     $9_1 = $7_1 >>> $6_1 | 0;
     $1_1 = ((1 << $6_1) - 1 & $7_1) << 32 - $6_1 | $8_1 >>> $6_1;
    }
    $2_1 = $9_1;
    $3_1 = 0;
    $4_1 = 0;
    break block;
   }
   if (!$5_1) {
    break block
   }
   $9_1 = $4_1;
   $7_1 = $3_1;
   $8_1 = 0 - $5_1 | 0;
   $6_1 = $8_1 & 31;
   if (($8_1 & 63) >>> 0 >= 32) {
    $8_1 = $7_1 << $6_1;
    $9_1 = 0;
   } else {
    $8_1 = (1 << $6_1) - 1 & $7_1 >>> 32 - $6_1 | $9_1 << $6_1;
    $9_1 = $7_1 << $6_1;
   }
   $10_1 = $8_1;
   $11_1 = $9_1;
   $8_1 = $2_1;
   $9_1 = $1_1;
   $6_1 = $5_1 & 31;
   if (($5_1 & 63) >>> 0 >= 32) {
    $7_1 = 0;
    $1_1 = $8_1 >>> $6_1 | 0;
   } else {
    $7_1 = $8_1 >>> $6_1 | 0;
    $1_1 = ((1 << $6_1) - 1 & $8_1) << 32 - $6_1 | $9_1 >>> $6_1;
   }
   $1_1 = $11_1 | $1_1;
   $2_1 = $7_1 | $10_1;
   $9_1 = $4_1;
   $7_1 = $3_1;
   $6_1 = $5_1 & 31;
   if (($5_1 & 63) >>> 0 >= 32) {
    $8_1 = 0;
    $3_1 = $9_1 >>> $6_1 | 0;
   } else {
    $8_1 = $9_1 >>> $6_1 | 0;
    $3_1 = ((1 << $6_1) - 1 & $9_1) << 32 - $6_1 | $7_1 >>> $6_1;
   }
   $4_1 = $8_1;
  }
  $7_1 = $0_1;
  HEAP32[$7_1 >> 2] = $1_1;
  HEAP32[$7_1 + 4 >> 2] = $2_1;
  HEAP32[$7_1 + 8 >> 2] = $3_1;
  HEAP32[$7_1 + 12 >> 2] = $4_1;
 }
 
 function $47($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  block : {
   if (($5_1 | 0) > 63) {
    $7_1 = $2_1;
    $8_1 = $1_1;
    $6_1 = $5_1 & 31;
    if (($5_1 & 63) >>> 0 >= 32) {
     $9_1 = $8_1 << $6_1;
     $3_1 = 0;
    } else {
     $9_1 = (1 << $6_1) - 1 & $8_1 >>> 32 - $6_1 | $7_1 << $6_1;
     $3_1 = $8_1 << $6_1;
    }
    $4_1 = $9_1;
    $1_1 = 0;
    $2_1 = 0;
    break block;
   }
   if (!$5_1) {
    break block
   }
   $9_1 = $4_1;
   $7_1 = $3_1;
   $10_1 = $5_1;
   $6_1 = $5_1 & 31;
   if (($5_1 & 63) >>> 0 >= 32) {
    $8_1 = $7_1 << $6_1;
    $3_1 = 0;
   } else {
    $8_1 = (1 << $6_1) - 1 & $7_1 >>> 32 - $6_1 | $9_1 << $6_1;
    $3_1 = $7_1 << $6_1;
   }
   $4_1 = $8_1;
   $8_1 = $2_1;
   $9_1 = $1_1;
   $5_1 = 0 - $5_1 | 0;
   $6_1 = $5_1 & 31;
   if (($5_1 & 63) >>> 0 >= 32) {
    $7_1 = 0;
    $5_1 = $8_1 >>> $6_1 | 0;
   } else {
    $7_1 = $8_1 >>> $6_1 | 0;
    $5_1 = ((1 << $6_1) - 1 & $8_1) << 32 - $6_1 | $9_1 >>> $6_1;
   }
   $3_1 = $5_1 | $3_1;
   $4_1 = $4_1 | $7_1;
   $9_1 = $2_1;
   $7_1 = $1_1;
   $5_1 = $10_1;
   $6_1 = $5_1 & 31;
   if (($5_1 & 63) >>> 0 >= 32) {
    $8_1 = $7_1 << $6_1;
    $1_1 = 0;
   } else {
    $8_1 = (1 << $6_1) - 1 & $7_1 >>> 32 - $6_1 | $9_1 << $6_1;
    $1_1 = $7_1 << $6_1;
   }
   $2_1 = $8_1;
  }
  $7_1 = $0_1;
  HEAP32[$7_1 >> 2] = $1_1;
  HEAP32[$7_1 + 4 >> 2] = $2_1;
  HEAP32[$7_1 + 8 >> 2] = $3_1;
  HEAP32[$7_1 + 12 >> 2] = $4_1;
 }
 
 function $48($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = __wasm_memory_size() << 16;
  if ($3_1 >>> 0 < $0_1 + $2_1 >>> 0 | $3_1 >>> 0 < $1_1 + $2_1 >>> 0) {
   wasm2js_trap()
  }
  if ($0_1 >>> 0 > $1_1 >>> 0) {
   $4_1 = $2_1 - 1 | 0;
   $3_1 = -1;
   $2_1 = -1;
  } else {
   $3_1 = $2_1;
   $2_1 = 1;
  }
  while (1) {
   if (($4_1 | 0) != ($3_1 | 0)) {
    HEAP8[$0_1 + $4_1 | 0] = HEAPU8[$1_1 + $4_1 | 0];
    $4_1 = $2_1 + $4_1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $49($0_1, $1_1, $2_1) {
  if ($0_1 + $2_1 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($2_1) {
    $2_1 = $2_1 - 1 | 0;
    HEAP8[$0_1 + $2_1 | 0] = $1_1;
    continue;
   }
   break;
  };
 }
 
 function _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        label$7 : {
         label$9 : {
          label$11 : {
           $4_1 = $1_1;
           if ($4_1) {
            $6_1 = $2_1;
            if (!$6_1) {
             break label$11
            }
            break label$9;
           }
           i64toi32_i32$HIGH_BITS = 0;
           return ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
          }
          if (!$0_1) {
           break label$7
          }
          break label$6;
         }
         if (!($6_1 & $6_1 - 1)) {
          break label$5
         }
         $4_1 = (Math_clz32($6_1) + 33 | 0) - Math_clz32($4_1) | 0;
         $6_1 = 0 - $4_1 | 0;
         break label$3;
        }
        i64toi32_i32$HIGH_BITS = 0;
        return ($4_1 >>> 0) / 0 | 0;
       }
       $4_1 = 32 - Math_clz32($4_1) | 0;
       if ($4_1 >>> 0 < 31) {
        break label$4
       }
       break label$2;
      }
      if (($6_1 | 0) == 1) {
       break label$1
      }
      $7_1 = $1_1;
      $5_1 = $0_1;
      __inlined_func$__wasm_ctz_i32$2 : {
       if ($6_1) {
        $8_1 = 31 - Math_clz32($6_1 ^ $6_1 - 1) | 0;
        break __inlined_func$__wasm_ctz_i32$2;
       }
       $8_1 = 32;
      }
      $3_1 = $8_1 & 31;
      if (($8_1 & 63) >>> 0 >= 32) {
       $5_1 = $1_1 >>> $3_1 | 0
      } else {
       $9_1 = $7_1 >>> $3_1 | 0;
       $5_1 = ((1 << $3_1) - 1 & $7_1) << 32 - $3_1 | $5_1 >>> $3_1;
      }
      i64toi32_i32$HIGH_BITS = $9_1;
      return $5_1;
     }
     $6_1 = 63 - $4_1 | 0;
     $4_1 = $4_1 + 1 | 0;
    }
    $5_1 = $1_1;
    $7_1 = $0_1;
    $8_1 = $4_1 & 63;
    $3_1 = $8_1 & 31;
    if (($8_1 & 63) >>> 0 >= 32) {
     $10_1 = $1_1 >>> $3_1 | 0
    } else {
     $9_1 = $5_1 >>> $3_1 | 0;
     $10_1 = ((1 << $3_1) - 1 & $5_1) << 32 - $3_1 | $7_1 >>> $3_1;
    }
    $12_1 = $9_1;
    $9_1 = $1_1;
    $5_1 = $0_1;
    $8_1 = $6_1 & 63;
    $3_1 = $8_1 & 31;
    if (($8_1 & 63) >>> 0 >= 32) {
     $7_1 = $0_1 << $3_1;
     $0_1 = 0;
    } else {
     $7_1 = (1 << $3_1) - 1 & $5_1 >>> 32 - $3_1 | $9_1 << $3_1;
     $0_1 = $5_1 << $3_1;
    }
    $1_1 = $7_1;
    if ($4_1) {
     $3_1 = $2_1 - 1 | 0;
     $6_1 = $3_1;
     $3_1 = ($3_1 | 0) == -1 ? -1 : 0;
     while (1) {
      $7_1 = $10_1;
      $9_1 = $12_1 << 1 | $7_1 >>> 31;
      $10_1 = $7_1 << 1 | $1_1 >>> 31;
      $5_1 = $10_1;
      $11_1 = $3_1 - (($6_1 >>> 0 < $5_1 >>> 0) + $9_1 | 0) >> 31;
      $8_1 = $11_1 & $2_1;
      $10_1 = $5_1 - $8_1 | 0;
      $12_1 = $9_1 - ($5_1 >>> 0 < $8_1 >>> 0) | 0;
      $7_1 = $1_1 << 1 | $0_1 >>> 31;
      $0_1 = $13_1 | $0_1 << 1;
      $1_1 = $7_1;
      $11_1 = $11_1 & 1;
      $13_1 = $11_1;
      $4_1 = $4_1 - 1 | 0;
      if ($4_1) {
       continue
      }
      break;
     };
    }
    i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
    return $11_1 | $0_1 << 1;
   }
   $0_1 = 0;
   $1_1 = 0;
  }
  i64toi32_i32$HIGH_BITS = $1_1;
  return $0_1;
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $1_1 = (Math_imul($4_1, $5_1) + Math_imul($1_1, $2_1) | 0) + Math_imul($0_1, $3_1) | 0;
  $2_1 = $2_1 & 65535;
  $0_1 = $0_1 & 65535;
  $3_1 = Math_imul($2_1, $0_1);
  $2_1 = ($3_1 >>> 16 | 0) + Math_imul($2_1, $5_1) | 0;
  $1_1 = $1_1 + ($2_1 >>> 16 | 0) | 0;
  $2_1 = Math_imul($0_1, $4_1) + ($2_1 & 65535) | 0;
  i64toi32_i32$HIGH_BITS = $1_1 + ($2_1 >>> 16 | 0) | 0;
  return $3_1 & 65535 | $2_1 << 16;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $11];
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "_initialize": $0, 
  "boot": $24, 
  "tick": $25, 
  "buf": $26, 
  "txbuf": $27, 
  "txcount": $28, 
  "exec": $29, 
  "stop": $30, 
  "set_adc": $31, 
  "set_estop": $32, 
  "get_relay": $33, 
  "get_pulse": $34, 
  "get_level": $35, 
  "sync": $36, 
  "get": $37, 
  "last_stop": $38
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var _initialize = retasmFunc._initialize;
export var boot = retasmFunc.boot;
export var tick = retasmFunc.tick;
export var buf = retasmFunc.buf;
export var txbuf = retasmFunc.txbuf;
export var txcount = retasmFunc.txcount;
export var exec = retasmFunc.exec;
export var stop = retasmFunc.stop;
export var set_adc = retasmFunc.set_adc;
export var set_estop = retasmFunc.set_estop;
export var get_relay = retasmFunc.get_relay;
export var get_pulse = retasmFunc.get_pulse;
export var get_level = retasmFunc.get_level;
export var sync = retasmFunc.sync;
export var get = retasmFunc.get;
export var last_stop = retasmFunc.last_stop;
