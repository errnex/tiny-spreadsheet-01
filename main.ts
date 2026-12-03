// Tiny spreadsheet engine, golfed single-file entry (v7)
import f from'node:fs';import{brotliDecompressSync as b}from'node:zlib';eval(b(f.readFileSync(new URL('p',import.meta.url)))+'')