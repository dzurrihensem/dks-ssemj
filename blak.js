/* Penjana dokumen kokurikulum. blak.json (buku laporan) dan fail.json (fail pengurusan) ialah templat sekolah yang dipecahkan kepada bahagian docx.
   {{nama}} diganti dengan nilai; <!--R:nama-->…<!--/R:nama--> diulang bagi setiap baris dalam senarai. */
const BLAK=(()=>{
'use strict';
const X=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">');
function isi(t,c){
  t=t.replace(/<!--R:(\w+)-->([\s\S]*?)<!--\/R:\1-->/g,(m,n,b)=>(c[n]||[]).map(o=>isi(b,{...c,...(typeof o==='object'?o:{v:o})})).join(''));
  return t.replace(/\{\{(\w+)\}\}/g,(m,n)=>n in c?X(c[n]):m);
}
const T={};const templat=async n=>T[n]||=await(await fetch(n+'.json')).json();
async function docx(c,n='blak'){
  await BACA.skrip('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');const t=await templat(n),z=new window.JSZip();
  z.file('[Content_Types].xml',t.teks['[Content_Types].xml']);
  for(const [n,s] of Object.entries(t.teks))if(n!=='[Content_Types].xml')z.file(n,isi(s,c));
  for(const [n,b] of Object.entries(t.biner))z.file(n,b,{base64:true});
  return z.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
return{docx,isi};
})();
