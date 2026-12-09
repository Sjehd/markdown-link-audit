#!/usr/bin/env node
'use strict';
const path=require('node:path');
const {auditMarkdown,walk}=require('../src/audit');
function main(args){const json=args.includes('--json'),pos=args.filter(x=>!x.startsWith('--')),root=path.resolve(pos[0]||'.'),files=pos.length>1?pos.slice(1).map(x=>path.resolve(root,x)):walk(root);if(!files.length){process.stderr.write('No Markdown files found.\n');return 2;}const results=files.map(file=>{try{return auditMarkdown(file,{root});}catch(error){return{file,checked:0,issues:[{file,target:'',reason:error.message}]};}}),issues=results.flatMap(r=>r.issues);if(json)process.stdout.write(JSON.stringify({files:results.length,checked:results.reduce((n,r)=>n+r.checked,0),issues},null,2)+'\n');else{for(const issue of issues)process.stdout.write('X '+path.relative(root,issue.file)+': '+issue.target+' - '+issue.reason+'\n');process.stdout.write('Checked '+results.reduce((n,r)=>n+r.checked,0)+' links in '+results.length+' files; '+issues.length+' issue(s).\n');}return issues.length?1:0;}
if(require.main===module){try{process.exitCode=main(process.argv.slice(2));}catch(e){process.stderr.write(e.message+'\n');process.exitCode=2;}}
module.exports={main};
