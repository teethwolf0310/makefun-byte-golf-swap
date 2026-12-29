import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const INPUT = process.env.MAKEFUN_INPUT_DIR, OUTPUT = process.env.MAKEFUN_OUTPUT_DIR;
writeFileSync(OUTPUT + '/' + readdirSync(INPUT)[0].slice(0, -2) + 'out', readFileSync(INPUT + '/' + readdirSync(INPUT)[0], 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
