#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const lines = input.split('\n');
console.log(lines.length, words(input), input.length);
function words(s) { return s.split(/\s+/).filter(w => w).length; }
