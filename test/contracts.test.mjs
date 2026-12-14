import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {components} from '../scripts/catalog.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('No canonical source directory; the gallery loads eight elements',()=>{
 assert.equal(existsSync(new URL('../src/',import.meta.url)),false);
 assert.match(read('index.html'),/sable-observatory-ui\.js/);
 for(const slug of components)assert.ok(read('index.html').includes('<sable-'+slug+'>'));
});
for(const slug of components)test(slug+' contains a standalone element, demo and independent MIT package',()=>{
 const meta=JSON.parse(read(slug+'/package.json'));
 assert.equal(meta.name,'@brajesh31-dev/sable-observatory-ui-'+slug);
 assert.equal(meta.exports,'./'+slug+'.js');assert.equal(meta.dependencies,undefined);assert.equal(meta.license,'MIT');
 assert.equal((read(slug+'/'+slug+'.js').match(/customElements\.define\(/g)||[]).length,1);
 assert.match(read(slug+'/LICENSE'),/Brajesh Kumar/);
 assert.ok(read(slug+'/index.html').includes('<sable-'+slug+'>'));
});
test('All custom elements appear once in the manifest',()=>{
 assert.deepEqual(JSON.parse(read('custom-elements.json')).modules.flatMap(m=>m.declarations.map(d=>d.tagName)),components.map(s=>'sable-'+s));
});
