import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtemp,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { csvCell,toCsv } from '../src/csv.mjs';
import { ChangeStore } from '../src/store.mjs';
test('CSV doubles quotes and preserves comma and multiline text',()=>{
  assert.equal(csvCell('a,"b"'),'"a,""b"""');
  assert.equal(csvCell('a\nb'),'"a\nb"');
  assert.equal(toCsv([{category:'configuration',key:'x',before:null,after:'v',status:'added'}]),'category,key,before,after,status\r\n"configuration","x","","v","added"');
});
test('spreadsheet formula-like content is exported as literal text',()=>{
  for(const value of ['=synthetic','+synthetic','-synthetic','@synthetic','  =synthetic','\ttext'])assert.equal(csvCell(value),'"\''+value+'"');
  assert.equal(csvCell('ordinary'),'"ordinary"');
});
test('snapshot failure rolls back all partial rows while prior snapshot survives',async()=>{
  const root=await mkdtemp(join(tmpdir(),'change-tracker-atomic-'));
  const store=new ChangeStore(join(root,'test.sqlite'));
  try {
    const baseline=store.add([{category:'configuration',key:'baseline',value:'synthetic'}],['configuration']);
    assert.throws(()=>store.add([{category:'configuration',key:'first',value:'synthetic'},{category:'configuration',key:'invalid',value:null}],['configuration']));
    assert.equal(store.list().length,1);
    assert.equal(store.entries(baseline).length,1);
    assert.equal(store.db.prepare('SELECT COUNT(*) AS total FROM entries').get().total,1);
  } finally {store.close();await rm(root,{recursive:true,force:true});}
});
