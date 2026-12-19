import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// Single pass, Set lookups. Header is kept verbatim and never added
// to the seen set, so a data row equal to it is still kept once.
// Splitting only on \\n preserves any \\r as part of the whole row.
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
mkdirSync('/output',{recursive:true});
for(const file of readdirSync('/input')){
if(!file.endsWith('.in'))continue;
const lines=readFileSync('/input/'+file,'utf8').split('\\n');
if(lines[lines.length-1]==='')lines.pop(); // ignore trailing empty line
const seen=new Set(),out=lines.length?[lines[0]]:[];
for(let i=1;i<lines.length;i++){
const row=lines[i];
if(!seen.has(row)){seen.add(row);out.push(row);}
}
writeFileSync('/output/'+file.slice(0,-3)+'.out',out.length?out.join('\\n')+'\\n':'');
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
