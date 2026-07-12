import test from 'node:test';
import assert from 'node:assert/strict';
import {extractLoudetPage,readText} from '../assets/js/order-parser.js';
const item=(str,x,y)=>({str,transform:[1,0,0,1,x,y]});
test('extrait Notre réf et quantité en ignorant prix et Votre réf',()=>{const items=[item('N/ref : CF009405',20,700),item('D8131',24,360.9),item('VERNIS PPG 5L',129,362),item('10',553,361.6),item('Piéce',577,361.7),item('107.71',630,361.6),item('Votre réf : D8131/E5',129,352)];const out=extractLoudetPage(items,1);assert.equal(out.orderNumber,'CF009405');assert.deepEqual(out.lines,[{sourceRef:'D8131',qty:10,page:1}])});
test('accepte les variantes Piece, Pièce et Piéce',()=>{for(const unit of ['Piece','Pièce','Piéce']){const out=extractLoudetPage([item('T400',24,100),item('PEINTURE',100,100),item('8',553,100),item(unit,577,100)],2);assert.equal(out.lines[0].qty,8)}});
test('reste indépendant du nombre de pages',()=>{const all=[];for(let page=1;page<=10;page++){const out=extractLoudetPage([item(`T${400+page}`,24,100),item('ARTICLE',100,100),item(String(page),553,100),item('Piéce',577,100)],page);all.push(...out.lines)}assert.equal(all.length,10);assert.equal(all[9].page,10)});
test('lit les lignes CSV/TXT simples',()=>{const out=readText('D8131 ; 10\ntexte inutile\nT400, 8');assert.deepEqual(out.lines.map(x=>[x.sourceRef,x.qty]),[['D8131',10],['T400',8]])});
