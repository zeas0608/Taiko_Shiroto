const assert=require('node:assert/strict'),P=require('../opentaiko-reference.js');
assert.equal(P.rows.length,9);assert.deepEqual(P.rows[4],[324,314]);assert.deepEqual(P.panel,{x:211,y:26,w:858,h:528});
assert.equal(P.bar(0).count,0);assert.equal(P.bar(400).count,0);assert.equal(P.bar(520).count,62);assert.deepEqual(P.bar(520).parts[0].src,[0,0,632,21]);
assert.deepEqual(P.card(0).dest,[426,270,143,236]);assert.deepEqual(P.card(3).src,[600,0,143,236]);assert.deepEqual(P.card(4).src,[743,0,137,236]);
let d={slot:5,ura:false,count:0};for(let i=0;i<9;i++)d=P.next(d.slot,d.ura,d.count,1,true);assert.equal(d.slot,5);d=P.next(d.slot,d.ura,d.count,1,true);assert.deepEqual(d,{slot:6,ura:true,count:0});assert.equal(P.next(6,true,0,-1,true).slot,4);assert.equal(P.next(0,false,0,-1,false).slot,0);assert.equal(P.digits('83',1194,57,46,64).length,2);console.log('OpenTaiko source geometry and course navigation PASS');
