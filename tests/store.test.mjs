import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {openStore} from '../server/store.mjs';

test('account and match history survive restart, each settlement and purchase is credited once',async()=>{
  const dir=mkdtempSync(path.join(tmpdir(),'qm-store-')),file=path.join(dir,'store.sqlite');
  let s=openStore(file);
  try{
    const id=s.guest('Lân'),other=s.guest('Đèn'),players=[{id,name:'Lân'},{id:other,name:'Đèn'}];
    const oldToken=s.session(id);assert.equal(s.fromToken(oldToken),id);
    await s.register(id,'lan_do','test-pass-123','Lân');assert.equal(s.fromToken(oldToken),undefined);
    const match={mapId:'dinh',score:[3,2],winner:0};
    for(let n=0;n<3;n++)s.finish('match-'+n,match,players,'goal',1);
    s.finish('match-2',match,players,'goal',1);assert.equal(s.user(id).xp,120);assert.equal(s.user(id).coins,109);
    assert.ok(s.profile(id).inventory.includes('kim'));assert.equal(s.history(id).length,3);
    s.shop(id,'ngoc',true);s.shop(id,'ngoc',true);assert.equal(s.user(id).coins,69);
    assert.throws(()=>s.shop(id,'bang',true));assert.equal(s.user(id).coins,69);
    s.db.close();s=openStore(file);
    assert.equal(await s.login('lan_do','test-pass-123'),id);assert.equal(s.profile(id).equipped.coat,'ngoc');
    assert.equal(s.history(other).length,3);assert.equal(s.history(other)[0].scored,2);
    await assert.rejects(s.login('lan_do','wrong'));assert.equal(s.user(id).level,2);
    const practice={owner:id,localId:'d12796a1-cc51-44bf-900c-e86ee61cfc95',mapId:'noel',score:[3,1],winner:0,playedAt:new Date().toISOString()};
    s.botResult(id,practice);s.botResult(id,practice);assert.throws(()=>s.botResult(other,practice));
    assert.equal(s.history(id).filter(m=>m.mode==='bot').length,1);assert.equal(s.user(id).coins,69);
  }finally{s.db.close();rmSync(dir,{recursive:true,force:true});}
});

