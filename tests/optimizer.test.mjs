import test from 'node:test';
import assert from 'node:assert/strict';
import { optimizeOrder } from '../assets/js/optimizer.js';
const suppliers=[
 {id:'a',name:'A',enabled:true,freeShippingType:'amount',freeShippingThreshold:100,shippingFee:20,minimumOrder:0,color:'#000'},
 {id:'b',name:'B',enabled:true,freeShippingType:'amount',freeShippingThreshold:100,shippingFee:20,minimumOrder:0,color:'#111'}
];
const line=(id,prices,qty=1)=>({id,reference:id,qty,product:{name:id,packSize:1,prices}});
test('exclut un fournisseur incomplet du panier unique',()=>{const out=optimizeOrder([line('P1',{a:10,b:1}),line('P2',{a:10,b:null})],suppliers);const single=out.scenarios.find(x=>x.id==='single');assert.equal(single.supplierPlans.length,1);assert.equal(single.supplierPlans[0].supplier.id,'a');assert.equal(single.merchandise,20)});
test('intègre les frais de port au choix',()=>{const out=optimizeOrder([line('P1',{a:60,b:61}),line('P2',{a:60,b:61})],suppliers);const best=out.scenarios.find(x=>x.id==='absolute');assert.equal(best.supplierPlans[0].supplier.id,'a');assert.equal(best.total,120)});
test('le compromis peut réduire le nombre de commandes',()=>{const lines=[line('P1',{a:10,b:9}),line('P2',{a:9,b:10})];const noFees=suppliers.map(x=>({...x,freeShippingThreshold:0,shippingFee:0}));const out=optimizeOrder(lines,noFees,{supplierPenalty:5});assert.equal(out.scenarios.find(x=>x.id==='absolute').supplierCount,2);assert.equal(out.scenarios.find(x=>x.id==='balanced').supplierCount,1)});
test('signale une référence sans aucun prix',()=>{const out=optimizeOrder([line('P1',{a:null,b:null})],suppliers);assert.equal(out.scenarios.length,0)});



test('effectue des déplacements groupés pour atteindre un franco',()=>{const ss=[{id:'a',name:'A',enabled:true,freeShippingType:'amount',freeShippingThreshold:0,shippingFee:0,minimumOrder:0},{id:'b',name:'B',enabled:true,freeShippingType:'amount',freeShippingThreshold:100,shippingFee:50,minimumOrder:0}];const lines=[line('P1',{a:40,b:35}),line('P2',{a:40,b:35}),line('P3',{a:40,b:35})];const out=optimizeOrder(lines,ss);const best=out.scenarios.find(x=>x.id==='absolute');assert.equal(best.supplierPlans.length,1);assert.equal(best.supplierPlans[0].supplier.id,'b');assert.equal(best.total,105)});
