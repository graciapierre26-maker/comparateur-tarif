/* Fonctions de gestion, import PDF et interface */
const STORE='ppg-catalogue-interne-v2';try{const x=JSON.parse(localStorage.getItem(STORE));if(Array.isArray(x)){DB.splice(0,DB.length,...x);Object.keys(IDX).forEach(k=>delete IDX[k]);DB.forEach(p=>IDX[p.r.toUpperCase()]=p)}}catch(e){}
const tools=document.createElement('div');tools.className='tools';tools.innerHTML='<button class="tool" onclick="openCat()">✎ Catalogue & tarifs</button><button class="tool" onclick="exportResult()">⇩ Export résultat</button>';document.querySelector('header').appendChild(tools);
const drop=document.createElement('div');drop.className='drop';drop.innerHTML='<b>Déposer un bon de commande PDF, CSV ou TXT</b><br><small>ou cliquez pour choisir un fichier</small><input type="file" accept=".pdf,.csv,.txt" hidden>';document.querySelector('.input-hint').after(drop);const orderFile=drop.querySelector('input');drop.onclick=()=>orderFile.click();orderFile.onchange=e=>readOrder(e.target.files[0]);['dragover','dragenter'].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.add('over')}));drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');readOrder(e.dataTransfer.files[0])};drop.ondragleave=()=>drop.classList.remove('over');async function readOrder(f){if(!f)return;const text=await f.text(),found=[];text.split(/\r?\n/).forEach(line=>{let m=line.match(/([A-Z0-9][A-Z0-9.\/-]{2,})\s*[;,\t ]\s*(\d+(?:[.,]\d+)?)/i);if(m)found.push(m[1]+' ; '+m[2])});if(found.length){inputArea.value=found.join('\n');drop.innerHTML='<b style="color:var(--green)">✓ '+found.length+' ligne(s) détectée(s)</b><br><small>Vérifiez puis lancez la comparaison</small>';calculate()}else alert('Aucune ligne reconnue. Format attendu : référence ; quantité')}
function sync(){localStorage.setItem(STORE,JSON.stringify(DB));Object.keys(IDX).forEach(k=>delete IDX[k]);DB.forEach(p=>IDX[p.r.toUpperCase()]=p)}function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function openCat(){catalogModal.classList.add('open');renderCat()}catSearch.oninput=renderCat;function renderCat(){const q=catSearch.value.toLowerCase();catBody.innerHTML=DB.map((p,i)=>({p,i})).filter(x=>!q||x.p.r.toLowerCase().includes(q)||x.p.d.toLowerCase().includes(q)).map(x=>`<tr><td><input value="${esc(x.p.r)}" onchange="editP(${x.i},'r',this.value)"></td><td><input class="wide" value="${esc(x.p.d)}" onchange="editP(${x.i},'d',this.value)"></td><td><input type="number" step="any" value="${x.p.c??''}" onchange="editP(${x.i},'c',this.value)"></td><td><input type="number" step="any" value="${x.p.ppg??''}" onchange="editP(${x.i},'ppg',this.value)"></td><td><input type="number" step="any" value="${x.p.pp??''}" onchange="editP(${x.i},'pp',this.value)"></td><td><input type="number" step="any" value="${x.p.cb??''}" onchange="editP(${x.i},'cb',this.value)"></td><td><button class="tool" onclick="delP(${x.i})">×</button></td></tr>`).join('')}function editP(i,k,v){DB[i][k]=['c','ppg','pp','cb'].includes(k)?(v===''?null:+v):v;sync()}function addP(){DB.unshift({r:'NOUVELLE-REF',d:'Nouvel article',c:1,ppg:null,pp:null,cb:null});sync();renderCat()}function delP(i){if(confirm('Supprimer cet article ?')){DB.splice(i,1);sync();renderCat()}}function exportData(){download('catalogue-ppg.json',JSON.stringify(DB,null,2),'application/json')}imp.onchange=async e=>{try{const x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x))throw 0;DB.splice(0,DB.length,...x);sync();renderCat();alert(x.length+' articles importés')}catch(e){alert('Sauvegarde invalide')}};function download(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}function exportResult(){const rows=[['Référence','Désignation','Quantité','PPG','Promopaint','Colorbox']];parseInput(inputArea.value).forEach(x=>{const p=IDX[x.ref];rows.push([x.ref,p?.d||'',x.qty,p?.ppg??'',p?.pp??'',p?.cb??''])});download('comparaison.csv','\ufeff'+rows.map(r=>r.join(';')).join('\n'),'text/csv')}



// Import PDF spécialisé pour les bons de commande Loudet : colonne « Notre réf. » + colonne « Qté ».
const readTextOrder=readOrder;
readOrder=async function(file){
  if(!file)return;
  if(!file.name.toLowerCase().endsWith('.pdf'))return readTextOrder(file);
  drop.innerHTML='<b>Lecture du PDF en cours…</b><br><small>Analyse des colonnes Notre réf. et Qté</small>';
  try{
    const pdfjs=await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs';
    const pdf=await pdfjs.getDocument({data:await file.arrayBuffer()}).promise;
    const lines=[];
    for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){
      const page=await pdf.getPage(pageNo), content=await page.getTextContent(), groups=[];
      for(const item of content.items){
        const text=String(item.str||'').trim(); if(!text)continue;
        const x=item.transform[4], y=item.transform[5];
        let group=groups.find(g=>Math.abs(g.y-y)<2.2);
        if(!group){group={y,items:[]};groups.push(group)}
        group.items.push({x,text});
      }
      for(const group of groups){
        const cells=group.items.sort((a,b)=>a.x-b.x), joined=cells.map(c=>c.text).join(' ');
        const match=joined.match(/^\s*([A-Z][A-Z0-9-]{2,})\b.*?\s(\d+(?:[.,]\d+)?)\s+Pi[eéè]ce\b/i);
        if(!match)continue;
        const shortRef=match[1].toUpperCase(), qty=parseFloat(match[2].replace(',','.'));
        // Le catalogue historique contient parfois le conditionnement après « /E ».
        const candidates=DB.filter(p=>p.r.toUpperCase()===shortRef||p.r.toUpperCase().startsWith(shortRef+'/'));
        const catalogRef=candidates.length===1?candidates[0].r:shortRef;
        lines.push({ref:catalogRef,qty,sourceRef:shortRef});
      }
    }
    if(!lines.length)throw new Error('aucune ligne de commande détectée');
    inputArea.value=lines.map(x=>x.ref+' ; '+x.qty).join('\n');
    const unresolved=lines.filter(x=>!IDX[x.ref.toUpperCase()]).length;
    drop.innerHTML='<b style="color:var(--green)">✓ '+lines.length+' ligne(s) extraites sur '+pdf.numPages+' page(s)</b><br><small>Notre réf. + quantité uniquement'+(unresolved?' · '+unresolved+' référence(s) à vérifier':'')+'</small>';
    calculate();
  }catch(err){
    drop.innerHTML='<b style="color:var(--red)">Lecture PDF impossible</b><br><small>'+esc(err.message)+' — réessayez ou utilisez un CSV/TXT</small>';
  }
};
