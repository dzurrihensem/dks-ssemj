/* Pembaca pangkalan data dan takwim. Setiap fail ditukar kepada helaian {nama, baris:[[sel]]}, kemudian dihuraikan. */
const BACA=(()=>{
'use strict';
const KAT=['ub','kp','sp','rs'], kemas=s=>String(s??'').replace(/[\u00a0\s]+/g,' ').trim(), AT=s=>kemas(s).toUpperCase();
/* Nama guru dieja berbeza antara senarai (MOHD / MUHAMAD, BT / BINTI). Kunci ini menyamakannya. */
function kunci(n){
  n=AT(n).replace('@',' ').replace(/^(EN|PN|CIK|TN|DR|PUAN|ENCIK|TUAN)\.? /,'').replace(/\bHJH?\b\.?/g,'').replace(/\b(MOHD|MD|MOHAMAD|MUHAMAD|MOHAMMAD|MUHAMMAD|MUHAMMED)\b/g,'M').replace(/\b(BINTI|BIN|BTE?|BT|A\/L|A\/P|ANAK)\b/g,'');
  return n.replace(/[^A-Z]/g,'').replace(/(.)\1+/g,'$1');
}
function jarak(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q.push(Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1])));p=q}return p[b.length]}
function padan(n,L){const k=kunci(n);if(!k)return'';let m='',d=k.length<8?1:3;for(const x of L){const j=jarak(k,kunci(x));if(j<d){d=j;m=x}}return m}
const ku=u=>AT(u).replace(/&/g,'DAN').replace(/\bPERTUBUHAN\b/g,'').replace(/[^A-Z0-9]/g,'');

const LAJUR=[['ub',/BERUNIFORM/],['rs',/RUMAH/],['sp',/SUKAN|PERMAINAN/],['kp',/KELAB|PERSATUAN/]];
function kepala(b){ /* baris tajuk senarai murid */
  const c={};b.forEach((v,i)=>{const t=AT(v);if(!t||t.length>60)return;
    if(c.n===undefined&&/^NAMA( (PENUH|MURID|PELAJAR))*( MURID)?$/.test(t))c.n=i;else if(/^KELAS/.test(t))c.kls=i;else if(/^(TINGKATAN|TING\.?)$/.test(t))c.t=i;
    else for(const [k,r] of LAJUR)if(r.test(t)){if(c[k]===undefined)c[k]=i;break}});
  return c.n!==undefined&&(KAT.some(k=>c[k]!==undefined)||c.kls!==undefined||c.t!==undefined)?c:null;
}
const PERKATAAN={SATU:1,DUA:2,TIGA:3,EMPAT:4,LIMA:5};
const ting=s=>{s=AT(s);const m=/(?:TINGKATAN|TING\.?|^T|KELAS)\s*([1-5])\b/.exec(s)||/^([1-5])\b/.exec(s);if(m)return+m[1];for(const w in PERKATAAN)if(new RegExp('\\b'+w+'\\b').test(s))return PERKATAAN[w];return 0};

function kenal(H){
  for(const h of H)for(const b of h.baris.slice(0,40)){
    const t=b.map(AT);
    if(t.includes('NAMA GURU')&&t.some(x=>/^UNIT/.test(x)))return'penasihat';
    if(t.includes('NAMA GURU')&&t.some(x=>/^(BIDANG|EMAIL|LOGIN)$/.test(x)))return'warga';
    if(kepala(b))return'murid';
  }
  return'';
}
function murid(H){
  const L=[],masalah=[];
  for(const h of H){
    if(h.sembunyi)continue;let c=null,tH=ting(h.nama),kH=/^[1-5]\s+\S/.test(kemas(h.nama))?AT(h.nama):'';
    for(const b of h.baris){
      const k=kepala(b);if(k){c=k;continue}
      if(!c){for(const v of b){const m=/TINGKATAN\s+([1-5])\b/.exec(AT(v));if(m)tH=+m[1]}continue}
      const mentah=AT(b[c.n]);if(!/[A-Z]{2}.*[A-Z]/.test(mentah)||/^(JUMLAH|NAMA|CATATAN|BIL)\b/.test(mentah))continue;
      const n=mentah.replace(/\s*\(?\bPIND?AH\b\)?.*$/,'').trim(),m={n,keluar:n!==mentah};
      let kls=c.kls!==undefined?AT(b[c.kls]):kH,t=(c.t!==undefined&&ting(b[c.t]))||ting(kls)||tH;
      if(kls&&!/^[1-5]/.test(kls)&&t&&!/TINGKATAN/.test(kls))kls=t+' '+kls;if(/^[1-5]$/.test(kls))kls='';
      if(!t){masalah.push(n);continue}
      m.t=t;m.kls=kls;for(const x of KAT)m[x]=c[x]===undefined?'':AT(b[c[x]]).replace(/^[-–.]+$|^TIADA$/,'');
      const ada=L.find(x=>x.n===n&&x.t===t);if(ada){ada.semak='Nama ini muncul dua kali dalam fail. Baris kedua: '+KAT.map(x=>m[x]).filter(Boolean).join(', ');continue}
      L.push(m);
    }
  }
  return{senarai:L,masalah};
}
function penasihat(H){
  const L=[];for(const h of H){let c=null;for(const b of h.baris){const t=b.map(AT);if(t.includes('NAMA GURU')){c=t.some(x=>/^UNIT/.test(x))?{n:t.indexOf('NAMA GURU'),u:t.findIndex(x=>/^UNIT/.test(x)),k:t.indexOf('KATEGORI'),g:t.indexOf('GELARAN'),j:t.indexOf('JAWATAN')}:null;continue}
    if(!c||!t[c.n]||!t[c.u])continue;const kt=c.k<0?h.nama:t[c.k],k=LAJUR.find(x=>x[1].test(AT(kt)))?.[0],j=c.j<0?'':t[c.j];
    L.push({k,u:t[c.u],n:((c.g<0?'':kemas(b[c.g])+' ')+t[c.n]).trim(),j:/^KETUA/.test(j)?1:/^PENOLONG/.test(j)?2:3})}}
  return L.filter(x=>x.k);
}
/* Hanya nama, bidang dan jawatan diambil. Kata laluan, telefon dan e-mel dalam fail tidak dibaca. */
function warga(H){
  const o={};for(const h of H){let c=null;for(const b of h.baris){const t=b.map(AT);if(t.includes('NAMA GURU')){c={n:t.indexOf('NAMA GURU'),b:t.indexOf('BIDANG'),j:t.indexOf('JAWATAN')};continue}if(c&&t[c.n])o[t[c.n]]={b:c.b<0?'':t[c.b]||'',j:c.j<0?'':t[c.j]||''}}}
  return o;
}
/* Untuk versi laman web sahaja: pasangan nama dan login bagi mencipta akaun. Hasilnya tidak pernah disimpan. */
function login(H){const L=[];for(const h of H){let c=null;for(const b of h.baris){const t=b.map(AT);if(t.includes('NAMA GURU')&&t.includes('LOGIN')){c={n:t.indexOf('NAMA GURU'),l:t.indexOf('LOGIN'),j:t.indexOf('JAWATAN'),b:t.indexOf('BIDANG')};continue}if(c&&t[c.n]&&kemas(b[c.l]))L.push({n:t[c.n],l:kemas(b[c.l]),j:c.j<0?'':t[c.j]||'',b:c.b<0?'':t[c.b]||''})}}return L}

const BLN={JAN:1,FEB:2,MAC:3,MAR:3,APR:4,MEI:5,MAY:5,JUN:6,JUL:7,OGO:8,AUG:8,SEP:9,OKT:10,OCT:10,NOV:11,DIS:12,DEC:12};
const bln=s=>BLN[(/\b(JAN|FEB|MAC|MAR|APR|MEI|MAY|JUN|JUL|OGO|AUG|SEP|OKT|OCT|NOV|DIS|DEC)/.exec(AT(s))||[])[1]]||0;
const pad=n=>String(n).padStart(2,'0'), T=(y,m,d)=>{const x=new Date(y,m-1,d);return x.getMonth()===m-1&&d>0?`${y}-${pad(m)}-${pad(d)}`:''};
const esok=s=>{const [y,m,d]=s.split('-').map(Number),x=new Date(y,m-1,d+1);return`${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
function tarikh(v,y,m){
  if(v instanceof Date)return[T(v.getFullYear(),v.getMonth()+1,v.getDate())];
  const s=AT(v);let r;
  if(r=/^(\d{4})-(\d\d)-(\d\d)/.exec(s))return[T(+r[1],+r[2],+r[3])];
  if(r=/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d\d)\b/.exec(s))return[T(r[3].length===2?2000+ +r[3]:+r[3],+r[2],+r[1])];
  if(r=/^(\d{1,2})(?:\s*([A-Z]{3,9}))?\s*(?:-|–|HINGGA)\s*(\d{1,2})\s*([A-Z]{3,9})\.?(?:\s+(\d{4}))?/.exec(s)){const b=bln(r[4]),a=r[2]?bln(r[2]):b,yy=+r[5]||y;if(a&&b)return[T(yy,a,+r[1]),T(yy,b,+r[3])]}
  if(r=/^(\d{1,2})\s*([A-Z]{3,9})\b\.?(?:\s+(\d{4}))?/.exec(s)){const b=bln(r[2]);if(b)return[T(+r[3]||y,b,+r[1])]}
  if(m&&(r=/^(\d{1,2})(?:\.0)?$/.exec(s)))return[T(y,m,+r[1])];
  return[''];
}
function tahun(H){const n={};let tj='';for(const h of H)for(const b of [[h.nama],...h.baris])for(const v of b){const s=v instanceof Date?String(v.getFullYear()):AT(v);tj||=(/(?:TAKWIM|KOKURIKULUM|DATABASE|DATA)\D{0,40}(20[2-4]\d)/.exec(s)||[])[1]||'';for(const m of s.matchAll(/\b20[2-4]\d\b/g))n[m[0]]=(n[m[0]]||0)+1}return+tj||+(Object.entries(n).sort((a,b)=>b[1]-a[1])[0]||[0])[0]||0}
const kat=t=>{t=t.toLowerCase();return/beruniform/.test(t)?'ub':/rumah sukan|kejohanan|sukantara/.test(t)?'rs':/kelab|persatuan/.test(t)?'kp':/permainan/.test(t)?'sp':''};
const KOKO=/KOKURIKULUM|RUMAH SUKAN|KEJOHANAN|SUKANTARA|BERUNIFORM|PERKHEMAHAN|PAJSK|SEGAK|KELAB|PERSATUAN|PERMAINAN|OLAHRAGA|MERENTAS DESA|KEM /;
function pecah(v){ /* satu sel boleh mengandungi beberapa aktiviti, satu setiap baris */
  const o=[];for(let s of String(v??'').replace(/\r/g,'').split('\n')){s=kemas(s);if(!s)continue;const b=/^[-–•*]/.test(s);s=s.replace(/^[-–•*]\s*/,'');
    if(o.length&&!b&&(/^[a-z(&/]/.test(s)||/^(Badan Beruniform|Kelab|Sukan (&|dan) Permainan|Persatuan|kali|Bil\b|peringkat)/i.test(s)||/^(‘|"|Rumah Sukan$)/.test(s)||/(&|\/|dan|-)$/.test(o[o.length-1])||(/^[A-Z][a-z]+$/.test(o[o.length-1])&&o[o.length-1]!=='Outing')))o[o.length-1]+=' '+s;else o.push(s)}
  return o.filter(s=>/[A-Za-z]{3}/.test(s)&&!/^#REF/.test(s)).map(s=>s.replace(/Bil ?\.? ?(\d+) ?\/ ?(\d{4})/i,(m,a,b)=>`Bil ${a}/${b}`));
}
function takwim(H,yPaksa){
  let y=yPaksa||tahun(H)||new Date().getFullYear();const y0=y,A=[];let guna=0;
  const add=(d,h,t,j)=>{if(!d)return;const p=A.findLast?A.findLast(a=>a.t===t&&a.j===j):[...A].reverse().find(a=>a.t===t&&a.j===j);if(p){const e=p.h||p.d;if(e>=(h||d))return;if(esok(e)===d){p.h=h||d;return}}A.push({d,h:h||'',t,j,k:j==='cuti'?'':kat(t)})};
  for(const h of H){
    if(h.sembunyi)continue;let c=null,mB=bln(h.nama);
    for(const b of h.baris){
      const t=b.map(AT),iT=t.findIndex(x=>/^TARIKH/.test(x)),iK=t.indexOf('KOKURIKULUM'),terisi=t.filter(Boolean);
      if(iT>=0){c={t:iT,b:t.indexOf('BULAN'),y:t.indexOf('TAHUN'),k:iK,a:t.findIndex(x=>/^(AKTIVITI|PROGRAM|PERKARA|ACARA)/.test(x)),m:t.findIndex(x=>/^MASA/.test(x)),l:t.findIndex(x=>/^TEMPAT/.test(x))};if(iK>=0)guna=1;continue}
      if(c&&iK>=0&&t.includes('KURIKULUM')){c.k=iK;guna=1;continue}
      if(terisi.length&&terisi.length<=2&&bln(terisi[0])&&!/\d{1,2}\s/.test(terisi[0])){mB=bln(terisi[0]);continue}
      if(!c)continue;
      if(c.y>=0&&!yPaksa){const q=/^20[2-4]\d/.exec(t[c.y]);if(q)y=+q[0]}let m=mB;if(c.b>=0&&t[c.b])m=mB=bln(t[c.b])||mB;
      let i=c.t,[d,e]=tarikh(b[i],y,m);if(!d){i=b.findIndex(v=>/^\d{1,2}\s*[A-Za-z]{3,9}\.?$/.test(kemas(v))&&bln(v));if(i>=0)[d,e]=tarikh(b[i],y,m)}
      if(!d)continue;
      const cuti=new Set();b.forEach(v=>{const q=/\bCUTI (UMUM|TAMBAHAN|PENGGAL|PERTENGAHAN|GANTI|AKHIR|PERAYAAN|SEKOLAH|PERISTIWA)[\s\S]*/.exec(AT(v));if(q)cuti.add(kemas(q[0].replace(/(20\d\d)? ?KB [A-Z ]+$/,'$1').replace(' (HARI KEDUA)','')))});
      [...cuti].slice(0,1).forEach(q=>add(d,e,q,'cuti'));
      const sel=c.k>=0?[b[c.k]]:c.a>=0?[b[c.a]]:b.filter((v,j)=>j!==i&&KOKO.test(AT(v)));
      for(const v of sel)for(const s of pecah(v))if(!/\bCUTI\b/.test(AT(s))&&!/^(ISNIN|SELASA|RABU|KHAMIS|JUMAAT|SABTU|AHAD)$/.test(AT(s)))add(d,e,s,'koko');
    }
  }
  A.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  return{tahun:y0,senarai:A,lajur:!!guna};
}

/* ID tetap daripada tajuk dan tarikh asal, supaya pindaan tarikh kekal apabila takwim yang sama dimuat naik semula */
function idAcara(a){let h=2166136261;for(const c of a.d+'|'+AT(a.t)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return'tk'+a.d.slice(2,4)+'-'+(h>>>0).toString(36)}

/* ---- Tukar fail kepada helaian ---- */
const muat={};const skrip=u=>muat[u]??=new Promise((o,x)=>{const s=document.createElement('script');s.src=u;s.onload=o;s.onerror=()=>{delete muat[u];x(new Error('Komponen pembaca fail tidak dapat dimuatkan. Semak sambungan internet.'))};document.head.append(s)});
function jadual(html){ /* jadual HTML (daripada docx) kepada grid, dengan colspan dan rowspan */
  const D=new DOMParser().parseFromString(html,'text/html'),H=[];let sb=[];
  for(const e of D.body.children){if(e.tagName!=='TABLE'){const t=kemas(e.textContent);if(t)sb.push([t]);continue}
    const G=[],R=[...e.rows];R.forEach((r,i)=>{G[i]??=[];let j=0;for(const c of r.cells){while(G[i][j]!==undefined)j++;c.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));const t=[...(c.children.length?c.children:[c])].map(p=>p.textContent).join('\n').trim();for(let a=0;a<(c.rowSpan||1);a++)for(let b=0;b<(c.colSpan||1);b++)(G[i+a]??=[])[j+b]=a||b?'':t;j+=c.colSpan||1}});
    H.push({nama:'',baris:[...sb,...G.map(r=>Array.from(r,v=>v??''))]});sb=[]}
  return H;
}
async function pdf(b){
  await skrip('https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js');await skrip('https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js');
  const P=window.pdfjsLib,O=P.OPS,doc=await P.getDocument({data:b,isEvalSupported:false}).promise,H=[];let adaTeks=0;
  for(let n=1;n<=Math.min(doc.numPages,80);n++){
    const pg=await doc.getPage(n),I=(await pg.getTextContent()).items.filter(i=>i.str.trim()),ops=await pg.getOperatorList(),X=[],Y=[];adaTeks+=I.length;
    let M=[1,0,0,1,0,0];const st=[],seg=(x1,y1,x2,y2)=>{const f=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],[a,c]=f(x1,y1),[d,e]=f(x2,y2);if(Math.abs(c-e)<2.5&&Math.abs(a-d)>12)Y.push([(c+e)/2,Math.min(a,d),Math.max(a,d)]);else if(Math.abs(a-d)<2.5&&Math.abs(c-e)>5)X.push((a+d)/2)};
    ops.fnArray.forEach((f,i)=>{const a=ops.argsArray[i];if(f===O.save)st.push(M);else if(f===O.restore)M=st.pop()||M;else if(f===O.transform){const [p,q,r,s,t,u]=a;M=[M[0]*p+M[2]*q,M[1]*p+M[3]*q,M[0]*r+M[2]*s,M[1]*r+M[3]*s,M[0]*t+M[2]*u+M[4],M[1]*t+M[3]*u+M[5]]}
      else if(f===O.constructPath){const [o,c]=a;let k=0,x=0,y=0;for(const q of o){if(q===O.rectangle){const [rx,ry,w,h]=c.slice(k,k+=4);seg(rx,ry,rx+w,ry);seg(rx,ry+h,rx+w,ry+h);seg(rx,ry,rx,ry+h);seg(rx+w,ry,rx+w,ry+h)}else if(q===O.moveTo){x=c[k++];y=c[k++]}else if(q===O.lineTo){const u=c[k++],v=c[k++];seg(x,y,u,v);x=u;y=v}else if(q===O.curveTo)k+=6;else if(q===O.curveTo2||q===O.curveTo3)k+=4}}});
    const kel=(L,g)=>{const o=[];[...L].sort((a,b)=>a-b).forEach(v=>{if(!o.length||v-o[o.length-1]>g)o.push(v)});return o};
    const ys=kel(Y.map(v=>v[0]),3.5),xs=kel(X,5),teks=L=>{const o=[];L.sort((a,b)=>b.y-a.y||a.x-b.x).forEach(i=>{const l=o[o.length-1];if(l&&Math.abs(l.y-i.y)<3)l.s+=(i.x-l.e>1.2?' ':'')+i.s,l.e=i.e;else o.push({y:i.y,s:i.s,e:i.e})});return o.map(l=>l.s).join(' ').replace(/(Permainan|Beruniform|Persatuan|\d{4}) (?=-?(LDP|Latihan|Perkhemahan|Perjumpaan|Perhimpunan|Mesyuarat|Taklimat|Bengkel)\b)/g,'$1\n')};
    const J=I.map(i=>({s:i.str,x:i.transform[4],e:i.transform[4]+i.width,y:i.transform[5]}));
    if(ys.length>2&&xs.length>2){const G=ys.map(()=>xs.map(()=>[])),lu=[];for(const i of J){const r=ys.findIndex((v,k)=>i.y+2>=v&&i.y+2<(ys[k+1]??-1)),c=xs.findIndex((v,k)=>i.x+3>=v&&i.x+3<(xs[k+1]??1e9));(r<0||c<0?lu:G[r][c]).push(i)}H.push({nama:'',baris:[[teks(lu)],...G.reverse().map(r=>r.map(teks))]})}
    else{const o={};J.forEach(i=>(o[Math.round(i.y/3)]??=[]).push(i));H.push({nama:'',baris:Object.keys(o).sort((a,b)=>b-a).map(k=>{const r=[];o[k].sort((a,b)=>a.x-b.x).forEach((i,q,z)=>{if(q&&i.x-z[q-1].e<9)r[r.length-1]+=' '+i.s;else r.push(i.s)});return r})})}
  }
  if(!adaTeks)throw new Error('PDF ini ialah imbasan gambar, jadi teksnya tidak boleh dibaca. Guna fail Word, Excel atau PDF asal.');
  return H;
}
async function fail(buf,nama=''){
  const b=new Uint8Array(buf);if(!b.length)throw new Error('Fail kosong.');
  if(b[0]===0x25&&b[1]===0x50)return pdf(b);
  if(b[0]===0xD0&&b[1]===0xCF&&/\.docx?$/i.test(nama))throw new Error('Fail .doc lama tidak disokong. Simpan semula sebagai .docx.');
  if(b[0]===0x50&&b[1]===0x4B){let hj='';for(let i=Math.max(0,b.length-60000);i<b.length;i++)hj+=String.fromCharCode(b[i]);
    if(hj.includes('word/document')){await skrip('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js');return jadual((await window.mammoth.convertToHtml({arrayBuffer:b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},{convertImage:window.mammoth.images.imgElement(async()=>({src:''}))})).value)}}
  else if(b[0]!==0xD0){const s=new TextDecoder().decode(b.slice(0,300));if(/^\s*</.test(s))throw new Error('Fail ini halaman web, bukan pangkalan data. Semak pautan atau muat turun fail dahulu.')}
  await skrip('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');const X=window.XLSX,w=X.read(b,{type:'array',cellDates:false,dense:false});
  return w.SheetNames.map((n,i)=>{const s=w.Sheets[n];return{nama:n,sembunyi:!!w.Workbook?.Sheets?.[i]?.Hidden,baris:X.utils.sheet_to_json(s,{header:1,raw:false,defval:'',blankrows:false,dateNF:'yyyy-mm-dd'})}});
}
return{login,skrip,idAcara,fail,kenal,murid,penasihat,warga,takwim,tahun,padan,kunci,ku,pecah,tarikh};
})();
