'use strict';
const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const os=require('node:os');const path=require('node:path');const {auditMarkdown,extractLinks,headings,slugHeading}=require('../src/audit');
function fixture(fn){const root=fs.mkdtempSync(path.join(os.tmpdir(),'md-audit-'));try{fn(root);}finally{fs.rmSync(root,{recursive:true,force:true});}}
test('extracts inline, image and reference links',()=>{const x=extractLinks('[site](./a.md) ![img](pic.png) [guide][g]\n\n[g]: ./guide.md');assert.deepEqual(x.map(v=>v.target),['./a.md','pic.png','./guide.md']);});
test('ignores code fences and comments',()=>assert.deepEqual(extractLinks('<!-- [x](bad.md) -->\n```md\n[x](bad.md)\n```'),[]));
test('creates duplicate heading slugs',()=>{assert.equal(slugHeading('Hello, World!'),'hello-world');assert.deepEqual([...headings('# Hello\n# Hello')],['hello','hello-1']);});
test('accepts valid file and anchor',()=>fixture(root=>{fs.writeFileSync(path.join(root,'index.md'),'[guide](guide.md#setup)');fs.writeFileSync(path.join(root,'guide.md'),'# Setup');const r=auditMarkdown(path.join(root,'index.md'),{root});assert.equal(r.checked,1);assert.deepEqual(r.issues,[]);}));
test('reports missing file and anchor',()=>fixture(root=>{fs.writeFileSync(path.join(root,'index.md'),'[missing](no.md) [bad](ok.md#absent)');fs.writeFileSync(path.join(root,'ok.md'),'# Present');assert.equal(auditMarkdown(path.join(root,'index.md'),{root}).issues.length,2);}));
test('blocks paths outside audit root',()=>fixture(root=>{const f=path.join(root,'index.md');fs.writeFileSync(f,'[outside](../secret.md)');assert.match(auditMarkdown(f,{root}).issues[0].reason,/escapes/);}));
test('ignores external and mail URLs',()=>fixture(root=>{const f=path.join(root,'index.md');fs.writeFileSync(f,'[web](https://example.com) [mail](mailto:a@example.com)');assert.deepEqual(auditMarkdown(f,{root}).issues,[]);}));
test('reports malformed URL encoding',()=>fixture(root=>{const f=path.join(root,'index.md');fs.writeFileSync(f,'[bad](bad%ZZ.md)');assert.match(auditMarkdown(f,{root}).issues[0].reason,/encoding/);}));
