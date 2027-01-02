{
'use strict';
/* DKS_WEB wujud hanya pada versi laman web (Firebase); dalam Claude ia tiada */
const WEB=self.DKS_WEB||null,urlAset=id=>WEB?WEB.aset(id):'/_blob/'+id,adaDrive=()=>!WEB||WEB.drive;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KAT={kp:'Kelab & persatuan',ub:'Badan beruniform',rs:'Rumah sukan',sp:'Sukan & permainan'};
const KK=Object.keys(KAT), T5=[1,2,3,4,5];
const PERANAN={pkko:'PK Kokurikulum',pengetua:'Pengetua',guru:'Guru',tiada:'Tiada akses tindakan'};
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'], HARI=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const WARNA={HIJAU:'#2e8b57',BIRU:'#2f6fd0',KUNING:'#e3b505',MERAH:'#d3232a'};

/* ---------- Data ---------- */
let db=null, user=null, dl=null;
const S={ikon:{},sesi:2026,sesiL:[2026],tetap:{},warga:{},umum:{},perA:{},guruA:{},unitA:{},tkw:{},saya:null,pemilik:false,murid:{},unit:{},guru:{},gps:null,takwim:{},akt:{},jad:{},buku:{},bdrive:{},folder:{},bukuR:{},fBaru:[],ulas:{},lap:{},lapSedia:false,moh:{},capai:{},per:{},daf:{},kep:{},mak:{},eff:{},sejarah:{},sedia:false};
const U={at:'umum',buka:false,v:'utama',kat:'kp',mf:{q:'',t:'',kl:'',k:'',u:'',s:'aktif'},had:50,pilih:new Set(),st:'tunggu',ak:'bulan',akK:'',bln:null,hari:null,gq:''};
const subs={};

const ic=(n,k='i')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true">${{
utama:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',murid:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 010 6.400M18 14.500c2 .8 3.200 2.700 3.500 5.500"/>',
unit:'<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',tukar:'<path d="M4 8h15l-4-4M20 16H5l4 4"/>',aktiviti:'<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 2.500V6M16 2.500V6"/>',
capai:'<path d="M7 4h10v6a5 5 0 01-10 0zM7 6H3.500c0 3 1.500 5 3.800 5M17 6h3.500c0 3-1.500 5-3.800 5M12 15v5M8 20.500h8"/>',guru:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.500 3.600-7 8-7s7.400 2.500 8 7"/>',
buku:'<path d="M5 4.500A1.500 1.500 0 016.500 3H19v15H6.500A1.500 1.500 0 005 19.500zM5 19.500A1.500 1.500 0 006.500 21H19M9 7.500h6M9 11h6"/>',admin:'<path d="M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6z"/><path d="M9 12l2.200 2.200L15.200 10"/>',mak:'<path d="M4 10v4h3l7 4V6l-7 4zM17.500 9.500a3.500 3.500 0 010 5"/>',kunci:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',tetapan:'<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
tutorial:'<circle cx="12" cy="12" r="9"/><path d="M10 8.500l5.500 3.500-5.500 3.500z"/>',
pajsk:'<path d="M12 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-6M10 14L20 4M15 4h5v5"/>',
menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',lagi:'<circle cx="5" cy="12" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="19" cy="12" r="1.200"/>',loceng:'<path d="M6 10a6 6 0 0112 0c0 6 2.500 7 2.500 7h-17S6 16 6 10zM10 20.500a2.200 2.200 0 004 0"/>',
cari:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',kiri:'<path d="M15 5l-7 7 7 7"/>',kanan:'<path d="M9 5l7 7-7 7"/>',panah:'<path d="M4 12h16M14 6l6 6-6 6"/>',tambah:'<path d="M12 5v14M5 12h14"/>',naik:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',turun:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'}[n]}</svg>`;
const NAV=[['utama','Dashboard'],['murid','Murid'],['unit','Unit kokurikulum'],['tukar','Pertukaran unit'],['aktiviti','Aktiviti'],['buku','Buku & fail'],['capai','Pencapaian'],['guru','Guru'],['tetapan','Akses saya'],['admin','Admin']];
/* Sistem PAJSK sekolah, dibuka dalam tab baharu */
const PAJSK='https://pajsk.cikgustem.com/access',pautanP=(kelas='',gaya='')=>`<a class="${kelas}" style="text-decoration:none;color:inherit;${gaya}" href="${PAJSK}" target="_blank" rel="noopener" title="Sistem PAJSK, dibuka dalam tab baharu" aria-label="Sistem PAJSK, dibuka dalam tab baharu">${ic('pajsk')}`;
const nav=()=>NAV.filter(([v])=>v!=='admin'||S.pemilik);
/* Video tutorial: dimainkan dari Google Drive dalam tetingkap DKS; fail video tidak disimpan di laman ini. Admin boleh menukarnya di Admin → Sekolah. */
const VIDEO='https://drive.google.com/file/d/1yeqY7RjVb3_qhiQQGOk-QPhIpYueYyRr/view';
const sahV=u=>/^https:\/\/((drive|docs)\.google\.com|((www|m)\.)?youtube\.com|youtu\.be)\/\S+$/.test(String(u||'').trim()),pautanV=()=>sahV(S.tetap.video)?S.tetap.video.trim():VIDEO;
const benamV=u=>{let m=/google\.com\/(?:file\/d\/|.*[?&]id=)([\w-]{20,})/.exec(u);if(m)return`https://drive.google.com/file/d/${m[1]}/preview?autoplay=1`;m=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/.exec(u);return m?`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`:''};
const pautanT=(kelas='',gaya='',id='')=>`<button class="${kelas}"${id?` id="${id}"`:''}${gaya?` style="${gaya}"`:''} data-a="tutorial" title="Tutorial" aria-label="Tonton video tutorial">${ic('tutorial')}`;
const tutV=()=>{const d=$('#tut'),u=pautanV(),b=benamV(u);if(!b)return void open(u,'_blank','noopener');d.innerHTML=`<div class="tk"><h2 id="tutT">Tutorial DKS</h2><button class="ib" data-a="tutupTut" aria-label="Tutup" title="Tutup">${ic('x')}</button></div><div class="vid"><span>Memuatkan video…</span><iframe src="${esc(b)}" title="Video tutorial penggunaan DKS" allow="autoplay; fullscreen; encrypted-media; picture-in-picture"></iframe></div><p>Jika video belum bermula, tekan butang main. Tidak keluar? <a href="${esc(u)}" target="_blank" rel="noopener">Buka di ${/google/.test(u)?'Google Drive':'YouTube'}</a>.</p>`;d.onclose=()=>{d.innerHTML=''};d.onclick=e=>{if(e.target===d)d.close()};d.showModal()};
/* Sesi 2026 disimpan di laluan asal; sesi lain di bawah tahun/<sesi>. */
const akar=y=>y===2026?'':`tahun/${y}/`,pM=(t,y=S.sesi)=>`${akar(y)}murid/t${t}`,pR=(n,y=S.sesi)=>`${akar(y)}rujukan/${n}`;

const KECIL={BIN:'bin',BINTI:'binti',BINTII:'binti',DAN:'dan','A/P':'a/p','A/L':'a/l',ANAK:'anak'}, TETAP=/^(STEM|KB|GKMP|HEM|UBK|FYESTA|MSSD|PIBG|KPM|PAJSK|LDP|SEGAK|YDP|SSEMJ|II)$/;
const tc=s=>String(s??'').split(' ').map(w=>KECIL[w]||(TETAP.test(w)?w:w.toLowerCase().replace(/(^|[-.(/])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()))).join(' ');
const nU=u=>u?tc(u.replace(/ \((HIJAU|BIRU|KUNING|MERAH)\)$/,'')):'';
/* Lencana ikon unit dan kategori; warna mengikut kategori, rumah sukan mengikut warna rumah */
const katU=u=>KK.find(k=>(S.unit[k]||[]).includes(u))||'kp';
const idIkon=(u,k)=>{const v=S.ikon[k+'-'+BACA.ku(u).toLowerCase()];return/^[\w-]{8,64}$/.test(v||'')?v:''};
const lencana=(u,k,c='')=>{const ik=u&&idIkon(u,k||katU(u));if(ik)return`<span class="ci gb1 ${c}"><img src="${urlAset(ik)}" alt=""></span>`;const m=/\((HIJAU|BIRU|KUNING|MERAH)\)$/.exec(u||'');return`<span class="ci k-${k||katU(u)} ${c}"${m?` style="background:${WARNA[m[1]]};color:${m[1]==='KUNING'?'#1c1d22':'#fff'}"`:''}>${IKON.svg(IKON.nama(u,k||katU(u)))}</span>`};
const lencanaK=(k,c='')=>`<span class="ci k-${k} ${c}">${IKON.svg(k)}</span>`;
const segKat=(a,v,L=KK)=>`<div class="seg kat" role="group">${L.map(k=>`<button data-a="${a}" data-x="${k}" aria-pressed="${k===v}">${IKON.svg(k)}${KAT[k].replace('&','&amp;')}</button>`).join('')}</div>`;
const hU=u=>u?`<span class="hu">${lencana(u,'','kc')}<span>${esc(nU(u))}</span></span>`:'<span class="tag">Belum ada unit</span>';
const pad=n=>String(n).padStart(2,'0'), iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`, dari=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const hariIni=()=>iso(new Date());
const tk=s=>{if(!s)return'';const d=/^\d{4}-\d\d-\d\d$/.test(s)?dari(s):new Date(s);return isNaN(d)?'':`${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`};
const tm=s=>{const d=new Date(s);return isNaN(d)?'':tk(s)+', '+d.toLocaleTimeString('ms-MY',{hour:'numeric',minute:'2-digit'})};
const jd=a=>a.j==='cuti'||a.t===a.t.toUpperCase()?tc(a.t):a.t;

/* Keahlian sebenar = data asal + semua keputusan "sah" PK Ko mengikut turutan masa. */
const tempoh=(p,pada)=>(p.pkko||[]).some(t=>pada>=t.dari&&(!t.hingga||pada<=t.hingga));
function kira(){
  const LG=Object.keys(senaraiGuru());S.per={};for(const [u,p] of Object.entries(S.perA))S.per[u]={...p,guru:BACA.padan(p.nama,LG)||(LG.includes(p.guru)?p.guru:'')};
  S.kepOk={};S.sejarah={};S.eff={};
  for(const [id,m] of Object.entries(S.murid))S.eff[id]={kp:m.kp||'',ub:m.ub||'',rs:m.rs||'',sp:m.sp||''};
  const L=[];
  for(const [u,r] of Object.entries(S.kep))for(const [id,k] of Object.entries(r))if(S.per[u]&&tempoh(S.per[u],k.pada||''))L.push([id,k]);
  L.sort((a,b)=>a[1].pada<b[1].pada?-1:1);
  for(const [id,k] of L){if(S.kepOk[id])continue;S.kepOk[id]=k;
    if(k.hasil==='sah'&&S.eff[k.murid]&&KAT[k.kat]){S.eff[k.murid][k.kat]=k.ke;(S.sejarah[k.murid]??=[]).push({...k,id})}}
}
const aktif=()=>Object.entries(S.murid).filter(([,m])=>!m.keluar);
const ahli=(k,u)=>aktif().filter(([id])=>S.eff[id][k]===u);
/* Kalendar = takwim asal + pindaan admin (aktiviti/*) + pindaan PK Ko (jadual/<uid>/rekod/*). Pindaan terbaru mengatasi; takwim asal tidak diubah. */
const semuaAkt=()=>{const P={},ambil=(i,a)=>{if((S.takwim[i]||!/^tk/.test(i))&&(!P[i]||(a.pada||'')>=(P[i].pada||'')))P[i]=a};
  for(const [i,a] of Object.entries(S.akt))ambil(i,a);
  for(const [u,r] of Object.entries(S.jad))for(const [i,a] of Object.entries(r))if(S.per[u]&&tempoh(S.per[u],a.pada||''))ambil(i,a);
  return Object.entries({...S.takwim,...P}).filter(([,a])=>!a.padam&&a.d).map(([id,a])=>({...a,id,ubah:!!P[id]&&!P[id].asal&&!!S.takwim[id]})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0)};
const bolehJadual=()=>S.pemilik||peranan()==='pkko';
const tulisJadual=(id,a)=>(S.pemilik?db.doc('aktiviti/'+id):db.doc(`jadual/${S.saya}/rekod/${id}`)).set({...a,pada:new Date().toISOString(),oleh:sayaP()?.nama||'Admin'});
const idBaru=()=>'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* Bulan mula: bulan ini jika masih ada aktiviti, jika tidak bulan aktiviti seterusnya */
const blnMula=()=>{const h=hariIni(),n=semuaAkt().find(a=>a.j!=='cuti'&&(a.h||a.d)>=h);return(n&&n.d>h?n.d:h).slice(0,7)};
const penasihat=(k,u)=>Object.entries(S.guru[k+'|'+u]||{}).filter(([,j])=>j).sort((a,b)=>a[1]-b[1]);
const sayaP=()=>S.per[S.saya]||null, peranan=()=>sayaP()?.peranan||'';
const bolehMohon=()=>['pkko','pengetua','guru'].includes(peranan());
const bolehTulis=()=>S.pemilik||bolehMohon();
const pkko=()=>Object.entries(S.per).find(([,p])=>p.peranan==='pkko');

/* Status satu permohonan */
function status(id){
  const p=S.moh[id], k=S.kepOk[id];
  if(!p)return null;
  const r={p,k,hasil:k?k.hasil:p.batal?'batal':'tunggu'};
  const peg=S.per[p.oleh]||{};
  const jumpa=f=>{for(const [u,rek] of Object.entries(S.mak))if(rek[id]&&S.per[u]&&f(S.per[u]))return{nama:S.per[u].nama,pada:rek[id].pada};return null};
  r.pengetua=peg.peranan==='pengetua'?{nama:peg.nama,pada:p.pada,nota:'Pemohon'}:jumpa(x=>x.peranan==='pengetua');
  const L=S.guru[p.kat+'|'+p.dari]||{};
  r.gp=peg.guru&&L[peg.guru]?{nama:peg.nama,pada:p.pada,nota:'Pemohon ialah guru penasihat unit asal'}:jumpa(x=>x.guru&&L[x.guru]);
  if(k?.luar?.pengetua&&!r.pengetua)r.pengetua={nota:k.luar.pengetua,pada:k.pada,luar:1};
  if(k?.luar?.gp&&!r.gp)r.gp={nota:k.luar.gp,pada:k.pada,luar:1};
  r.lapuk=r.hasil==='tunggu'&&S.eff[p.murid]&&S.eff[p.murid][p.kat]!==p.dari;
  return r;
}
const semuaMoh=()=>Object.keys(S.moh).filter(id=>(S.moh[id].sesi||2026)===S.sesi).map(id=>({id,...status(id)})).sort((a,b)=>a.p.pada<b.p.pada?1:-1);
/* Permohonan yang menunggu tindakan pengguna ini */
function untukSaya(){
  const me=sayaP(); if(!me)return[];
  return semuaMoh().filter(r=>r.hasil==='tunggu'&&(me.peranan==='pkko'||(me.peranan==='pengetua'&&!r.pengetua)||(me.guru&&(S.guru[r.p.kat+'|'+r.p.dari]||{})[me.guru]&&!r.gp)));
}

/* ---------- Bantuan UI ---------- */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;try{if(t.matches(':popover-open'))t.hidePopover();t.showPopover()}catch{}clearTimeout(tt);tt=setTimeout(()=>{try{t.hidePopover()}catch{}},4200)};
const tulis=async(f,ok)=>{try{await f();if(ok)toast(ok);return true}catch(e){console.error(e);toast(e?.code==='invalid_argument'?'Tidak disimpan: akses anda pada halaman ini tidak membenarkannya.':'Tidak dapat disimpan. Semak sambungan dan cuba lagi.');return false}};
const opsyen=(L,v,f=x=>x)=>L.map(x=>`<option value="${esc(x)}"${x===v?' selected':''}>${esc(f(x))}</option>`).join('');
const seg=(a,L,v,k='')=>`<div class="seg ${k}" role="group">${L.map(([x,n])=>`<button data-a="${a}" data-x="${x}" aria-pressed="${x===v}">${n}</button>`).join('')}</div>`;
const isi=(id,h)=>{const e=document.getElementById(id);if(e)e.innerHTML=h};
async function muatTurun(nama,data){if(!dl)return toast('Muat turun tidak tersedia pada paparan ini.');try{await dl.save({filename:nama,data})}catch(e){console.warn(e)}}
function csv(nama,L){const c=x=>{x=String(x??'');if(/^[=+\-@]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'};muatTurun(nama,'\ufeff'+L.map(r=>r.map(c).join(',')).join('\r\n'))}
const csvMurid=(nama,ids)=>csv(nama,[['BIL','NAMA','TINGKATAN','KELAS','UNIT BERUNIFORM','KELAB DAN PERSATUAN','SUKAN DAN PERMAINAN','RUMAH SUKAN'],...ids.map((id,i)=>{const m=S.murid[id],e=S.eff[id];return[i+1,m.n,m.t,m.kls||'',e.ub,e.kp,e.sp,e.rs]})]);
const susun=L=>L.sort((a,b)=>a[1].t-b[1].t||(a[1].n<b[1].n?-1:1));

const sekolah=()=>S.tetap.nama||'Sekolah Seni Malaysia Johor';
const imej=(id,asal)=>/^[\w-]{8,64}$/.test(id||'')?urlAset(id)||asal:asal;
function menu(){
  const b=untukSaya().length;
  $('#sisi').innerHTML=`<div class="logo"><img src="${imej(S.tetap.logo,'lambang.png')}" alt="Logo ${esc(sekolah())}"><span class="l">${esc(sekolah()).replace(/^(\S+ \S+) /,'$1<br>')}</span></div>`+nav().map(([v,n])=>`<button data-a="ke" data-x="${v}" title="${n}" aria-label="${n}"${U.v===v?' aria-current="page"':''}>${ic(v)}<span class="l">${n.replace('&','&amp;')}</span>${v==='tukar'&&b?`<span class="bil">${b}</span>`:''}</button>${v==='capai'?pautanP()+'<span class="l">Sistem PAJSK</span></a>':''}${WEB&&v==='guru'?pautanT()+'<span class="l">Tutorial</span></button>':''}`).join('');
  const lagi=!['utama','murid','tukar','aktiviti'].includes(U.v);
  $('#bawah').innerHTML=[['utama','Utama'],['murid','Murid'],['tukar','Tukar'],['aktiviti','Aktiviti']].map(([v,n])=>`<button data-a="ke" data-x="${v}"${U.v===v?' aria-current="page"':''}>${ic(v)}${n}${v==='tukar'&&b?`<span class="bil">${b}</span>`:''}</button>`).join('')+`<button data-a="lagi"${lagi?' aria-current="page"':''}>${ic('lagi')}Lagi</button>`;
  $('#loceng').innerHTML=ic('loceng')+(b?`<span class="bil">${b}</span>`:'');
}

/* ---------- Paparan ---------- */
const V={};
V.utama={rangka:()=>`<div id="hero"></div><div class="pad"><div id="angka"></div><div id="uMak"></div><div id="uCal"></div><div class="d2"><section class="kad"><div class="kt"><h2>Penglibatan murid</h2><button class="btn t" data-a="ke" data-x="unit">Semua unit</button></div><div id="uKat"></div><div id="uBar"></div></section><section class="kad" id="uSem"></section></div></div>`,
isi(){
  isi('hero',`<img src="${imej(S.tetap.gambar,'sekolah.jpg')}" alt="Gambar ${esc(sekolah())}"><div><p>${esc(sekolah())}</p><h1>${esc(S.tetap.tajuk||'Dashboard Kokurikulum').replace(' ','<br>')}</h1><p>${esc(S.tetap.moto||'Pengurusan, pemantauan dan pencapaian')} · Sesi ${S.sesi}</p>${WEB?pautanT('btn','color:#1c1e25','hTut')+'Tonton tutorial</button>':''}</div>`);
  const mk=makAktif();isi('uMak',mk.length?`<div class="kad"><div class="kt"><h2>Makluman</h2>${mk.length>3?`<button class="btn t" data-a="makSemua">Semua ${mk.length}</button>`:''}</div>${mk.slice(0,3).map(barisMak).join('')}</div>`:'');
  const M=aktif(),A=semuaAkt(),h=hariIni(),dep=A.filter(a=>a.j!=='cuti'&&(a.h||a.d)>=h),tun=semuaMoh().filter(r=>r.hasil==='tunggu').length;
  const ub=KK.reduce((n,k)=>n+(S.unit[k]||[]).filter(u=>ahli(k,u).length).length,0);
  isi('angka',[['murid',M.length,'murid aktif'],['unit',ub,'unit mempunyai ahli'],['aktiviti',dep.length,'aktiviti akan datang'],['tukar',tun,'pertukaran menunggu sah']].map(([v,n,t])=>`<button class="kad" data-a="ke" data-x="${v}"><span class="ci k-${{murid:'kp',unit:'ub',aktiviti:'sp',tukar:'rs'}[v]}">${ic(v)}</span><span><b>${n}</b><span class="sub">${t}</span></span></button>`).join(''));
  isi('uKat',segKat('kat',U.kat));
  const k=U.kat,L=(S.unit[k]||[]).map(u=>[u,ahli(k,u)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length),mx=Math.max(1,...L.map(x=>x[1].length)),n=L.reduce((s,x)=>s+x[1].length,0);
  isi('uBar',`<p class="besar"><b class="num">${M.length?(n/M.length*100).toFixed(1).replace(/\.0$/,''):0}%</b><span class="sub">${n} daripada ${M.length} murid mempunyai unit</span></p>`+L.map(([u,a])=>`<button class="palang k-${k}" data-a="unit" data-x="${esc(k+'|'+u)}" data-tip="${esc(nU(u)+'\n'+T5.map(t=>`Tingkatan ${t}   ${a.filter(x=>x[1].t===t).length}`).join('\n'))}"><span>${hU(u)}</span><span class="pl"><i style="width:${a.length/mx*100}%"></i></span><b>${a.length}</b></button>`).join(''));
  takwimU(A,h,dep);
  const tiada=KK.map(k=>[k,M.filter(([id])=>!S.eff[id][k]).length]).filter(x=>x[1]),sm=M.filter(x=>x[1].semak).length;
  isi('uSem',tiada.length||sm?`<div class="kt"><h2>Data perlu dilengkapkan</h2></div>`+tiada.map(([k,n])=>`<button class="baris" style="grid-template-columns:minmax(0,1fr) auto" data-a="tiada" data-x="${k}"><span class="hu">${lencanaK(k,'kc')}<span>Belum ada ${KAT[k].toLowerCase().replace('&','&amp;')}</span></span><b class="num">${n}</b></button>`).join('')+(sm?`<button class="baris" style="grid-template-columns:minmax(0,1fr) auto" data-a="tiada" data-x="semak"><span>Nama berganda dalam fail asal</span><b class="num">${sm}</b></button>`:''):`<div class="kt"><h2>Data murid</h2></div><p class="sub">Semua murid aktif sudah mempunyai unit dalam setiap kategori.</p>`);
}};
/* Takwim dashboard: bulan ringkas, acara hari dipilih, akan datang dan jumlah bulan */
const KAK=[...KK,'am'],NAK={...KAT,am:'Umum'},kAkt=a=>KAT[a.k]?a.k:'am';
function takwimU(A,h,dep){
  U.bln??=blnMula();const [y,m]=U.bln.split('-').map(Number),T=A.filter(a=>a.j!=='cuti'),Y=T.filter(a=>a.d.startsWith(y+'-')),f=U.tk||'',F=x=>!f||kAkt(x)===f,B=T.filter(a=>F(a)&&a.d<=U.bln+'-31'&&(a.h||a.d)>=U.bln+'-01');
  const hp=U.hari&&U.hari.startsWith(U.bln)?U.hari:h.startsWith(U.bln)?h:B[0]?(B[0].d<U.bln+'-01'?U.bln+'-01':B[0].d):U.bln+'-01',H=A.filter(a=>(a.j==='cuti'||F(a))&&a.d<=hp&&(a.h||a.d)>=hp),DD=dep.filter(F).slice(0,12),b=bolehJadual();
  const jum=KAK.map(k=>[k,B.filter(a=>kAkt(a)===k).length]).filter(x=>x[1]),mx=Math.max(1,...jum.map(x=>x[1])),g=$('#uCal .sk')?.scrollTop;
  isi('uCal',`<div class="tkep"><span class="ci k-kp">${ic('aktiviti')}</span><h2>Takwim Kokurikulum ${y}</h2><span class="tag a num">${Y.length} acara</span><button class="btn t" data-a="ke" data-x="aktiviti">Kalendar penuh</button></div>
<div class="cip" role="group" aria-label="Tapis kategori"><button data-a="tkF" data-x="" aria-pressed="${!f}">Semua</button>${KAK.map(k=>[k,Y.filter(a=>kAkt(a)===k).length]).filter(x=>x[1]||x[0]===f).map(([k,n])=>`<button class="k-${k}" data-a="tkF" data-x="${k}" aria-pressed="${f===k}">${IKON.svg(k)}${NAK[k].replace('&','&amp;')} <span class="num">${n}</span></button>`).join('')}</div>
<div class="d3"><section class="kad"><div class="kt"><h3>${BLN[m-1]} ${y}</h3><span class="aksi" style="gap:2px"><button class="btn t" data-a="bln" data-x="0">Hari ini</button><button class="ikon" data-a="bln" data-x="-1" aria-label="Bulan sebelumnya">${ic('kiri')}</button><button class="ikon" data-a="bln" data-x="1" aria-label="Bulan berikutnya">${ic('kanan')}</button></span></div>
<div class="cal ring">${kal(A,(d,n,L)=>{const E=L.filter(a=>a.j!=='cuti'&&F(a)),c=L.some(a=>a.j==='cuti');return`<button data-a="hari" data-x="${d}" aria-pressed="${d===hp}" aria-label="${tk(d)}${E.length?', '+E.length+' acara':''}${c?', cuti':''}" class="${c?'cuti ':''}${d===h?'kini':''}"><span>${n}</span><span class="tt2">${E.slice(0,3).map(a=>`<i class="k-${kAkt(a)}"></i>`).join('')}${E.length>3?`<small>+${E.length-3}</small>`:''}</span></button>`})}</div>
<div class="leg">${KAK.filter(k=>Y.some(a=>kAkt(a)===k)).map(k=>`<span><i class="k-${k}"></i>${NAK[k].replace('&','&amp;')}</span>`).join('')}</div></section>
<section class="kad"><div class="kt"><h3>${HARI[dari(hp).getDay()]}, ${tk(hp)}</h3>${b?`<button class="btn t" data-a="aktTarikh" data-x="${hp}">${ic('tambah')}Tambah</button>`:`<span class="tag a num">${H.length}</span>`}</div><div class="sk">${H.map(a=>`<button class="ac k-${kAkt(a)} ${a.j==='cuti'?'cuti':''}" data-a="akt" data-x="${esc(a.id)}">${a.j==='cuti'?`<span class="ci k-am">${ic('aktiviti')}</span>`:lencanaK(kAkt(a))}<span><span class="kecil sub">${a.j==='cuti'?'Cuti':NAK[kAkt(a)].replace('&','&amp;')}${a.h&&a.h!==a.d?' · hingga '+tk(a.h):''}</span><b>${esc(jd(a))}</b>${a.m||a.l?`<span class="kecil sub">${[a.m,a.l].filter(Boolean).map(esc).join(' · ')}</span>`:''}</span></button>`).join('')||`<div class="tiada">${ic('aktiviti')}<p>Tiada acara pada tarikh ini.</p></div>`}</div></section>
<div class="d1"><section class="kad"><div class="kt"><h3>Akan datang</h3></div><div class="sk pd2">${DD.map(a=>{const d=dari(a.d);return`<button class="ad2" data-a="tkPergi" data-x="${a.d}"><span class="tk2 k-${kAkt(a)}"><b>${d.getDate()}</b>${BLN[d.getMonth()].slice(0,3)}</span><span>${esc(jd(a))}<span class="kecil sub">${NAK[kAkt(a)].replace('&','&amp;')}</span></span></button>`}).join('')||'<p class="sub">Tiada aktiviti akan datang.</p>'}</div></section>
<section class="kad"><div class="kt"><h3>${BLN[m-1]}</h3><span><b class="num" style="font-size:24px">${B.length}</b> <span class="sub">acara</span></span></div>${jum.map(([k,n])=>`<div class="jm k-${k}"><span>${NAK[k].replace('&','&amp;')}</span><span class="pl"><i style="width:${n/mx*100}%"></i></span><b class="num">${n}</b></div>`).join('')||'<p class="sub">Tiada acara bulan ini.</p>'}</section></div></div>`);
}
const kepBln=t=>{const [y,m]=U.bln.split('-').map(Number);return`<div class="kt"><h2>${t?t+', ':''}${BLN[m-1]} ${y}</h2><span class="aksi" style="gap:0">${t&&bolehJadual()&&innerWidth>760?`<button class="btn t" data-a="aktBaru">${ic('tambah')}Tambah</button>`:''}<button class="btn t" data-a="bln" data-x="0">Hari ini</button><button class="ikon" data-a="bln" data-x="-1" aria-label="Bulan sebelumnya">${ic('kiri')}</button><button class="ikon" data-a="bln" data-x="1" aria-label="Bulan berikutnya">${ic('kanan')}</button></span></div>`};
const kalPenuh=A=>{const h=hariIni(),b=bolehJadual();return`<div class="cal bulan">${kal(A,(d,n,L)=>`<div class="h ${L.some(a=>a.j==='cuti')?'cuti':''}" data-hari="${d}">${b?`<button class="no ${d===h?'kini':''}" data-a="aktTarikh" data-x="${d}" aria-label="Tambah aktiviti pada ${tk(d)}" title="Tambah aktiviti">${n}</button>`:`<span class="${d===h?'kini':''}">${n}</span>`}${L.map(a=>`<button class="ev k-${kAkt(a)} ${a.j==='cuti'?'c':''}" data-a="akt" data-x="${esc(a.id)}"${b&&a.j!=='cuti'?' draggable="true"':''} title="${esc(jd(a))}">${esc(jd(a).replace(/^Perjumpaan Kokurikulum Bil (\d+)\/20\d\d (Badan Beruniform|Kelab & Persatuan|Sukan & Permainan)/,'$2, Bil $1').replace('Kokurikulum ','').replace(/\/20\d\d/,''))}</button>`).join('')}</div>`)}</div>`};
function kal(A,f){
  const [y,m]=U.bln.split('-').map(Number),mula=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();let s=HARI.map(h=>`<small>${h[0]}</small>`).join('')+'<span class="h"></span>'.repeat(mula);
  for(let i=1;i<=n;i++){const d=`${y}-${pad(m)}-${pad(i)}`;s+=f(d,i,A.filter(a=>a.d<=d&&(a.h||a.d)>=d))}
  return s+'<span class="h"></span>'.repeat((7-(mula+n)%7)%7);
}
const barisAkt=a=>{const d=dari(a.d);return`<button class="baris agenda ${a.j==='cuti'?'cuti':''}" data-a="akt" data-x="${esc(a.id)}"><span class="tk2 k-${kAkt(a)}"><b>${d.getDate()}</b>${BLN[d.getMonth()].slice(0,3)}</span><span><span style="display:block;line-height:1.35">${esc(jd(a))}</span><span class="sub kecil">${[a.asalD&&a.asalD!==a.d?'Ditunda dari '+tk(a.asalD):'',HARI[d.getDay()],a.h&&a.h!==a.d?'hingga '+tk(a.h):'',a.m,a.l,KAT[a.k]].filter(Boolean).map(esc).join(' · ')}</span></span></button>`};

/* Makluman umum daripada admin */
const makUrut=()=>Object.entries(S.umum).map(([id,m])=>({id,...m})).sort((a,b)=>(b.penting?1:0)-(a.penting?1:0)||(a.pada<b.pada?1:-1));
const makAktif=()=>{const h=hariIni();return makUrut().filter(m=>(!m.d||m.d<=h)&&(!m.h||m.h>=h))};
const barisMak=m=>`<button class="baris mak ${m.penting?'pt':''}" data-a="mak" data-x="${esc(m.id)}">${ic('mak')}<span><b style="font-weight:600">${esc(m.t)}</b>${m.penting?' <span class="tag g">Penting</span>':''}<span class="sub kecil mk1">${esc(m.c)}</span></span><span class="sub kecil num">${tk(m.pada)}</span></button>`;

V.murid={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Murid</h1><div class="aksi">${S.pemilik?`<button class="btn" data-a="muridBaru">${ic('tambah')}Tambah murid</button>`:''}<button class="btn" data-a="csvMurid">${ic('turun')}Muat turun CSV</button></div></div>
<div class="tapis"><input id="mq" type="search" placeholder="Cari nama murid" aria-label="Cari nama murid" value="${esc(U.mf.q)}"><select id="mt" aria-label="Tingkatan"><option value="">Semua tingkatan</option>${T5.map(t=>`<option value="${t}"${U.mf.t==t?' selected':''}>Tingkatan ${t}</option>`).join('')}</select><select id="mkl" aria-label="Kelas"></select>
<select id="mk" aria-label="Kategori"><option value="">Semua kategori</option>${KK.map(k=>`<option value="${k}"${U.mf.k===k?' selected':''}>${esc(KAT[k])}</option>`).join('')}</select><select id="mu" aria-label="Unit"></select>
<select id="ms" aria-label="Status">${[['aktif','Murid aktif'],['semak','Perlu disemak'],['keluar','Telah pindah sekolah']].map(([v,n])=>`<option value="${v}"${U.mf.s===v?' selected':''}>${n}</option>`).join('')}</select></div><p class="sub kecil" id="mn"></p><div class="scroll" id="ml"></div><div id="pilihW"></div></div>`,
isi(){
  const f=U.mf;$('#mu').hidden=!f.k;const KL=[...new Set(Object.values(S.murid).filter(m=>m.kls&&!m.keluar&&(!f.t||m.t==f.t)).map(m=>m.kls))].sort();$('#mkl').hidden=!KL.length;isi('mkl','<option value="">Semua kelas</option>'+opsyen(KL,f.kl,tc));isi('mu',`<option value="">Semua unit</option><option value="-"${f.u==='-'?' selected':''}>Belum ada unit</option>`+opsyen(S.unit[f.k]||[],f.u,nU));
  const L=tapisMurid();
  isi('mn',`${L.length} murid`);
  isi('ml',L.length?`<table class="md"><thead><tr><th style="width:36px"></th><th>Nama</th><th>Tingkatan</th>${KK.map(k=>`<th><span class="hu">${IKON.svg(k)}<span>${esc(KAT[k])}</span></span></th>`).join('')}</tr></thead><tbody>${L.slice(0,U.had).map(([id,m])=>`<tr data-a="muridB" data-x="${id}"><td><input type="checkbox" data-a="pilih" data-x="${id}" aria-label="Pilih ${esc(tc(m.n))}"${U.pilih.has(id)?' checked':''}${m.keluar?' disabled':''}></td><td><button style="font-weight:550" data-a="muridB" data-x="${id}">${esc(tc(m.n))}</button>${m.semak?' <span class="tag a">Semak</span>':''}</td><td>${m.kls?esc(tc(m.kls)):m.t}</td>${KK.map(k=>`<td>${hU(S.eff[id][k])}</td>`).join('')}</tr>`).join('')}</tbody></table>${L.length>U.had?`<button class="btn" style="margin-top:14px" data-a="had">Tunjuk ${Math.min(50,L.length-U.had)} lagi</button>`:''}`:'<p class="kosong">Tiada murid sepadan dengan tapisan ini.</p>');
  const n=U.pilih.size;isi('pilihW',n?`<div id="pilih"><b>${n} murid dipilih</b><button class="btn t" data-a="pilihX">Kosongkan</button>${S.pemilik?'<button class="btn" data-a="tetap">Isi unit kosong</button>':''}<button class="btn p" data-a="mohon">Mohon pertukaran</button></div>`:'');
}};
function tapisMurid(){const f=U.mf,q=f.q.trim().toUpperCase();return susun(Object.entries(S.murid).filter(([id,m])=>(f.s==='keluar'?m.keluar:!m.keluar)&&(f.s!=='semak'||m.semak||KK.some(k=>!S.eff[id][k]))&&(!f.t||m.t==f.t)&&(!f.kl||m.kls===f.kl)&&(!q||m.n.includes(q))&&(!f.k||!f.u||(f.u==='-'?!S.eff[id][f.k]:S.eff[id][f.k]===f.u))))}

V.unit={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Unit kokurikulum</h1><div id="nKat"></div></div><div id="nl"></div></div>`,
isi(){isi('nKat',segKat('kat',U.kat));
  const k=U.kat,L=(S.unit[k]||[]).map(u=>[u,ahli(k,u)]).sort((a,b)=>b[1].length-a[1].length);
  isi('nl',`<div class="ku">${L.map(([u,a])=>{const g=penasihat(k,u),mx=Math.max(1,...T5.map(t=>a.filter(x=>x[1].t===t).length));return`<button class="kad k-${k}" data-a="unit" data-x="${esc(k+'|'+u)}"><span class="ka">${lencana(u,k,'bs')}<b class="num">${a.length}<small>ahli</small></b></span><span><b class="nmU">${esc(nU(u))}</b><span class="sub kecil">${g.length?esc(tc(g[0][0]))+(g.length>1?` dan ${g.length-1} guru lain`:''):'Tiada guru penasihat direkodkan'}</span></span><span class="tb" aria-label="Ahli mengikut tingkatan">${T5.map(t=>{const n=a.filter(x=>x[1].t===t).length;return`<span><i style="height:${Math.round(n/mx*26)+2}px"></i>T${t}<em class="num">${n}</em></span>`}).join('')}</span></button>`}).join('')}</div>`)}};

V.tukar={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Pertukaran unit</h1><button class="btn p" data-a="mohon">${ic('tambah')}Mohon pertukaran</button></div><div id="tInfo"></div><div id="tSeg"></div><div id="tl" style="margin-top:12px"></div></div>`,
isi(){
  isi('tInfo',!pkko()?`<div class="nota" style="margin-bottom:16px"><b>PK Kokurikulum${jwt('pkko')?', '+esc(tc(jwt('pkko')))+',':''} belum mendaftar dalam sistem.</b> Tiada pertukaran boleh disahkan sehingga akaunnya didaftarkan di Akses saya dan diluluskan oleh admin.</div>`:'');
  const R=semuaMoh(),n=s=>R.filter(r=>s==='saya'?0:r.hasil===s).length,sy=untukSaya();
  isi('tSeg',seg('st',[...(sy.length?[['saya',`Tindakan saya ${sy.length}`]]:[]),['tunggu',`Menunggu ${n('tunggu')}`],['sah',`Disahkan ${n('sah')}`],['tolak',`Ditolak ${n('tolak')}`],['batal',`Dibatalkan ${n('batal')}`]],U.st));
  const L=U.st==='saya'?sy:R.filter(r=>r.hasil===U.st);
  isi('tl',L.map(r=>`<button class="baris tk" data-a="notis" data-x="${esc(r.id)}"><span><b style="font-weight:600;display:block">${esc(tc(S.murid[r.p.murid]?.n||r.p.nama))}</b><span class="sub kecil">Tingkatan ${esc(S.murid[r.p.murid]?.t||'')} · ${tk(r.p.pada)}</span></span><span>${esc(nU(r.p.dari))} <span class="sub">ke</span> <b style="font-weight:600">${esc(nU(r.p.ke))}</b></span><span class="dots" data-tip="Pengetua, guru penasihat asal, PK Ko"><i class="${r.pengetua?'ok':''}"></i><i class="${r.gp?'ok':''}"></i><i class="${r.hasil==='sah'?'ok':''}"></i></span>${labelS(r)}</button>`).join('')||`<p class="kosong">${U.st==='tunggu'?'Tiada permohonan menunggu. Guru memulakan pertukaran dengan “Mohon pertukaran”; notis kemudian sampai kepada Pengetua, guru penasihat unit asal dan PK Ko.':'Tiada rekod dalam senarai ini.'}</p>`);
}};
const perananJ=j=>/^PENGETUA$/.test(j)?'pengetua':/(PENOLONG KANAN|GPK|PK)\s*(KO\b|KOKO|KOKURIKULUM)/.test(j)?'pkko':'guru',jwt=p=>Object.keys(S.warga).find(n=>perananJ(S.warga[n].j)===p)||'';
/* Peranan dikira semula daripada jawatan dalam pangkalan data guru, bukan daripada apa yang dihantar pemohon */
const kiraDaf=q=>{if(!q)return q;const L=Object.keys(S.warga),n=L.includes(q.nama)?q.nama:BACA.padan(q.nama||'',L);return{...q,nama:n||q.nama,peranan:n?perananJ(S.warga[n].j):'guru',guru:BACA.padan(n||q.nama||'',Object.keys(senaraiGuru()))||''}};
const labelS=r=>`<span class="tag ${r.hasil==='sah'?'a':r.hasil==='tunggu'?'':'g'}">${{sah:'Disahkan',tolak:'Ditolak',batal:'Dibatalkan',tunggu:'Menunggu'}[r.hasil]}</span>`;

V.aktiviti={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Aktiviti</h1>${bolehJadual()?`<button class="btn p" data-a="aktBaru">${ic('tambah')}Tambah aktiviti</button>`:''}</div><div class="tapis" style="justify-content:space-between"><span id="aSeg"></span><select id="ak" aria-label="Kategori aktiviti"><option value="">Semua kategori</option>${KK.map(k=>`<option value="${k}"${U.akK===k?' selected':''}>${esc(KAT[k])}</option>`).join('')}</select></div><div id="al"></div></div>`,
isi(){
  U.bln??=blnMula();const A=semuaAkt().filter(a=>!U.akK||a.k===U.akK||a.j==='cuti'),b0=U.bln+'-01',b1=U.bln+'-31',B=A.filter(a=>a.d<=b1&&(a.h||a.d)>=b0);
  isi('aSeg',seg('ak',[['bulan','Bulan'],['agenda','Agenda']],U.ak));
  isi('al',kepBln('')+(U.ak==='bulan'?(bolehJadual()?'<p class="sub kecil seretN">Seret aktiviti ke tarikh lain untuk menunda, atau tekan nombor tarikh untuk menambah.</p>':'')+kalPenuh(A)+`<div class="agM" style="margin-top:18px">${B.filter(a=>a.j!=='cuti').map(barisAkt).join('')}</div>`:B.map(barisAkt).join('')||'<p class="kosong">Tiada aktiviti dalam bulan ini.</p>'));
}};

V.capai={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Pencapaian</h1><span class="aksi">${pautanP('btn')}Buka PAJSK</a>${bolehTulis()?`<button class="btn p" data-a="capBaru">${ic('tambah')}Rekod pencapaian</button>`:''}</span></div><h2>Gred purata sekolah (GPS) kokurikulum</h2><p class="sub" style="margin:4px 0 14px">Nilai lebih rendah lebih baik. Bulatan kosong ialah sasaran 2026.</p><div id="gps"></div><h2>Rekod pertandingan dan anugerah</h2><div id="cl" style="margin-top:8px"></div></div>`,
isi(){
  const g=S.gps;isi('gps',g?g.baris.map(b=>{const v=[...b.v,b.s],lo=Math.min(...v),hi=Math.max(...v),W=innerWidth<=760?165:240,bw=i=>i>0&&i<3&&v[i]<v[i-1]&&v[i]<v[i+1],x=i=>16+i*(W-34)/3,yy=n=>28+(hi-n)/((hi-lo)||1)*50;
    return`<figure style="margin:0"><figcaption style="font-weight:600">${esc(b.n)}</figcaption><svg viewBox="0 0 ${W} 120" role="img" aria-label="${esc(b.n+': '+g.tahun.map((t,i)=>t+' '+b.v[i].toFixed(2)).join(', ')+', sasaran '+g.sasaran+' '+b.s.toFixed(2))}"><polyline points="${b.v.map((n,i)=>x(i)+','+yy(n)).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="2"/><path d="M${x(2)} ${yy(b.v[2])}L${x(3)} ${yy(b.s)}" stroke="var(--acc)" stroke-width="1.500" stroke-dasharray="3 4"/>${v.map((n,i)=>`<circle cx="${x(i)}" cy="${yy(n)}" r="4.500" fill="${i<3?'var(--acc)':'#fff'}" stroke="${i<3?'#fff':'var(--acc)'}" stroke-width="2"/><text x="${x(i)}" y="${yy(n)+(bw(i)?20:-11)}" text-anchor="middle" style="fill:var(--ink);font-weight:600">${n.toFixed(2)}</text><text x="${x(i)}" y="114" text-anchor="middle">${[...g.tahun,g.sasaran][i]}</text>`).join('')}</svg></figure>`}).join(''):'');
  const L=Object.entries(S.capai).sort((a,b)=>a[1].d<b[1].d?1:-1);
  isi('cl',L.map(([id,c])=>`<button class="baris ug" data-a="cap" data-x="${esc(id)}"><span><b style="font-weight:600;display:block">${esc(c.t)}</b><span class="sub kecil">${tk(c.d)}</span></span><span class="sub">${[c.u&&nU(c.u.split('|')[1]),c.murid?.length&&c.murid.length+' murid'].filter(Boolean).map(esc).join(' · ')}</span><span><b style="font-weight:600">${esc(c.r)}</b> <span class="tag">${esc(c.p)}</span></span></button>`).join('')||'<p class="kosong">Belum ada rekod pertandingan. Tambah rekod pertama supaya pencapaian murid dan unit terkumpul di sini.</p>');
}};

V.guru={rangka:()=>`<div class="pad"><div class="tajuk"><h1>Guru</h1></div><div class="tapis"><input id="gq" type="search" placeholder="Cari nama atau jawatan" aria-label="Cari nama atau jawatan guru" value="${esc(U.gq)}"></div><div class="scroll" id="gl"></div></div>`,
isi(){const G=senaraiGuru(),LG=Object.keys(G),guna=new Set(),W=Object.entries(S.warga).map(([n,w])=>{const g=BACA.padan(n,LG);if(g)guna.add(g);return{n,j:w.j||w.b,r:G[g]||[]}});
  LG.filter(g=>!guna.has(g)).forEach(g=>W.push({n:g.replace(/^(En|Pn|Cik)\.? /i,''),j:'',r:G[g],luar:Object.keys(S.warga).length>0}));
  const q=U.gq.toUpperCase(),L=W.filter(x=>x.n.includes(q)||x.j.includes(q)).sort((a,b)=>a.n<b.n?-1:1);
  isi('gl',`<p class="sub kecil">${L.length} guru. Tanda K ialah Ketua Guru Penasihat dan P penolong ketua.</p><table class="gt"><thead><tr><th>Nama</th><th>Badan beruniform</th><th>Kelab &amp; persatuan</th><th>Sukan &amp; permainan</th></tr></thead><tbody>${L.map(({n,j,r,luar})=>`<tr><td style="min-width:190px"><span style="font-weight:550">${esc(tc(n))}</span><span class="sub kecil" style="display:block">${luar?'Tiada dalam pangkalan data guru':esc(tc(j))}</span></td>${['ub','kp','sp'].map(k=>`<td data-l="${esc(KAT[k])}" style="min-width:140px">${r.filter(x=>x[0]===k).map(x=>`${hU(x[1])}${x[2]<3?` <span class="tag a">${x[2]===1?'K':'P'}</span>`:''}`).join('<br>')||'<span class="sub">Tiada</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table>`)}};
function senaraiGuru(){const G={};for(const [ku,g] of Object.entries(S.guru)){const [k,u]=ku.split('|');for(const [n,j] of Object.entries(g))if(j)(G[n]??=[]).push([k,u,j])}return G}

V.tetapan={rangka:()=>`<div class="pad" style="max-width:860px"><div class="tajuk"><h1>Akses saya</h1></div><div id="sl"></div></div>`,
isi(){const me=sayaP(),d=S.daf[S.saya];
  isi('sl',`<p style="margin:0 0 14px">${me&&me.peranan!=='tiada'?`<b>${esc(tc(me.nama))}</b>, ${PERANAN[me.peranan]}${me.guru?'. '+unitGuru(me.guru):''}.`:d?`Pendaftaran atas nama <b>${esc(tc(d.nama))}</b> (${esc(PERANAN[d.peranan])}) sedang menunggu kelulusan admin.`:'Anda boleh melihat data. Untuk memohon, memaklumkan atau mengesahkan pertukaran, pilih nama anda daripada senarai guru dahulu.'}</p>${WEB&&!S.pemilik?'':`<button class="btn ${me||d?'':'p'}" data-a="daftar">${me||d?'Ubah pendaftaran':'Pilih nama saya'}</button>`}${WEB?` <button class="btn" data-a="logKeluar">Log keluar</button>`:''}<h2 style="margin-top:36px">Cara pertukaran dikawal</h2><p class="sub" style="margin-top:6px;max-width:66ch">Kalendar hanya boleh diubah oleh admin dan PK Ko. Keahlian murid hanya berubah melalui keputusan yang ditulis oleh akaun PK Ko sendiri. Makluman Pengetua dan guru penasihat juga hanya boleh ditulis oleh akaun masing-masing. Jika seseorang dimaklumkan di luar sistem, PK Ko mencatat cara makluman itu dalam notis.</p>`)}};
const unitGuru=g=>{const r=(senaraiGuru()[g]||[]).map(x=>esc(nU(x[1])));return r.length?'Guru penasihat '+r.join(', '):'Tiada lantikan guru penasihat'};

/* ---------- Dialog ---------- */
const dlg=$('#dlg');let D=null;
function buka(jenis,x){D={jenis,x};const [t,h]=B[jenis](x);dlg.innerHTML=`<div class="kep"><h2 id="dlgT">${t}</h2><button class="ikon" data-a="tutup" aria-label="Tutup">${ic('x')}</button></div><div class="isi">${h}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;B[jenis].siap?.(x)}
const tutup=()=>{D=null;dlg.close()};dlg.addEventListener('close',()=>D=null);dlg.addEventListener('click',e=>{if(e.target===dlg)tutup()});
const B={};
B.lagi=()=>['Lagi',nav().filter(([v])=>!['utama','murid','tukar','aktiviti'].includes(v)).map(([v,n])=>`<button class="btn" style="justify-content:flex-start" data-a="ke" data-x="${v}">${ic(v)}${n.replace('&','&amp;')}</button>${v==='capai'?pautanP('btn','justify-content:flex-start')+'Sistem PAJSK</a>':''}${WEB&&v==='guru'?pautanT('btn','justify-content:flex-start')+'Tutorial</button>':''}`).join('')];

B.murid=id=>{const m=S.murid[id],e=S.eff[id],sj=S.sejarah[id]||[],tg=k=>semuaMoh().find(r=>r.hasil==='tunggu'&&r.p.murid===id&&r.p.kat===k);
  return[esc(tc(m.n)),`<p class="sub">Tingkatan ${m.t}${m.kls?', kelas '+esc(tc(m.kls)):''}${m.keluar?' · Telah pindah sekolah':''}</p>${m.semak?`<p class="nota">${esc(m.semak)}. Sila semak unit yang betul.</p>`:''}<div>${KK.map(k=>{const r=tg(k);return`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span><span class="sub kecil" style="display:block;margin-bottom:3px">${esc(KAT[k])}</span>${hU(e[k])}</span>${m.keluar?'':r?`<button class="btn t" data-a="notis" data-x="${esc(r.id)}">Menunggu sah</button>`:e[k]?`<button class="btn" data-a="mohonSatu" data-x="${id}|${k}">Tukar</button>`:S.pemilik?`<button class="btn" data-a="tetapSatu" data-x="${id}|${k}">Isi unit</button>`:''}</div>`}).join('')}</div>${sj.length?`<div><h3>Sejarah pertukaran</h3>${sj.map(k=>`<button class="baris" data-a="notis" data-x="${esc(k.id)}"><span>${esc(nU(k.dari))} ke <b style="font-weight:600">${esc(nU(k.ke))}</b></span><span class="sub kecil">Disahkan PK Ko pada ${tk(k.pada)}</span></button>`).join('')}</div>`:''}${S.pemilik?`<div class="aksi">${m.semak?`<button class="btn" data-a="semakOk" data-x="${id}">Data sudah disemak</button>`:''}<button class="btn" data-a="keluar" data-x="${id}">${m.keluar?'Tandakan aktif semula':'Tandakan pindah sekolah'}</button></div>`:''}`]};
B.muridBaru=()=>['Tambah murid',`<label class="f">Nama penuh<input id="fn" autocomplete="off"></label><div class="dua"><label class="f">Tingkatan<select id="ft">${T5.map(t=>`<option>${t}</option>`).join('')}</select></label><label class="f">Kelas (pilihan)<input id="fk"></label></div>${KK.map(k=>`<label class="f">${esc(KAT[k])}<select id="f_${k}"><option value="">Belum ditetapkan</option>${opsyen(S.unit[k]||[],'',nU)}</select></label>`).join('')}<p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanMurid">Simpan murid</button>`];
B.unit=x=>{const [k,u]=x.split('|'),A=susun(ahli(k,u)),g=penasihat(k,u);
  return[`<span class="hu">${lencana(u,k)}<span>${esc(nU(u))}</span></span>`,`<p class="sub">${esc(KAT[k])} · ${A.length} ahli</p><div><h3>Guru penasihat</h3>${g.map(([n,j])=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(tc(n))}<span class="sub kecil" style="display:block">${['','Ketua Guru Penasihat','Penolong Ketua Guru Penasihat','Guru Penasihat'][j]}</span></span>${S.pemilik?`<button class="btn t" data-a="gBuang" data-x="${esc(x+'|'+n)}">Buang</button>`:''}</div>`).join('')||'<p class="sub">Tiada guru penasihat direkodkan untuk unit ini.</p>'}${S.pemilik?`<div class="dua" style="margin-top:12px"><label class="f">Tambah guru<input id="gn" list="gL" placeholder="Nama guru"><datalist id="gL">${(Object.keys(S.warga).length?Object.keys(S.warga):Object.keys(senaraiGuru())).map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label><label class="f">Jawatan<select id="gj"><option value="3">Guru Penasihat</option><option value="1">Ketua Guru Penasihat</option><option value="2">Penolong Ketua</option></select></label></div><button class="btn" style="margin-top:10px" data-a="gTambah" data-x="${esc(x)}">Tambah guru</button>`:''}</div><div><div class="kt"><h3>Ahli</h3>${A.length?`<button class="btn t" data-a="csvUnit" data-x="${esc(x)}">${ic('turun')}CSV</button>`:''}</div>${T5.map(t=>{const L=A.filter(a=>a[1].t===t);return L.length?`<p class="sub kecil" style="margin-top:12px">Tingkatan ${t} · ${L.length} murid</p>`+L.map(([id,m])=>`<button class="baris" data-a="muridB" data-x="${id}">${esc(tc(m.n))}</button>`).join(''):''}).join('')||'<p class="sub">Belum ada ahli.</p>'}</div>`]};

/* Permohonan pertukaran */
B.mohon=x=>{x.murid=x.murid.filter(id=>S.murid[id]&&!S.murid[id].keluar);x.kat||='kp';
  return['Mohon pertukaran unit',`<div><label class="f">Murid<input id="pq" type="search" placeholder="Taip nama untuk menambah murid" autocomplete="off"></label><div id="ph"></div><div id="pm"></div></div><label class="f">Kategori<select id="pk">${KK.map(k=>`<option value="${k}"${x.kat===k?' selected':''}>${esc(KAT[k])}</option>`).join('')}</select></label><label class="f">Pindah ke unit<select id="pu"></select></label><label class="f">Sebab pertukaran<textarea id="ps"></textarea></label><div class="nota" id="pn"></div><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="hantar">Hantar notis permohonan</button>`]};
B.mohon.siap=x=>lukisMohon();
function lukisMohon(){const x=D.x,k=x.kat;
  isi('pm',x.murid.map(id=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(tc(S.murid[id].n))}<span class="sub kecil" style="display:block">Sekarang: ${S.eff[id][k]?esc(nU(S.eff[id][k])):'belum ada unit'}</span></span><button class="ikon" data-a="pBuang" data-x="${id}" aria-label="Buang ${esc(tc(S.murid[id].n))}">${ic('x')}</button></div>`).join(''));
  const v=$('#pu').value;isi('pu','<option value="">Pilih unit baharu</option>'+opsyen(S.unit[k]||[],v,nU));
  const g=[...new Set(x.murid.flatMap(id=>penasihat(k,S.eff[id][k]).map(a=>a[0])))];
  isi('pn',`<b>Notis akan sampai kepada</b><br>Pengetua, PK Kokurikulum${g.length?` dan guru penasihat unit asal: ${g.map(n=>esc(tc(n))).join(', ')}`:' dan guru penasihat unit asal'}. Murid hanya berpindah selepas PK Ko menekan Sah.`)}

B.notis=id=>{const r=status(id);if(!r)return['Notis','<p>Rekod tidak ditemui.</p>'];const p=r.p,m=S.murid[p.murid]||{n:p.nama},me=sayaP()||{},gp=penasihat(p.kat,p.dari),tg=r.hasil==='tunggu',PK=me.peranan==='pkko';
  const li=(ok,t,s,x)=>`<li><span class="bul ${ok}">${ok?ic(ok==='x'?'x':'ok'):''}</span><span><b style="font-weight:600">${t}</b><span class="sub kecil" style="display:block">${s}</span>${x||''}</span></li>`;
  const ket=(a,b)=>a?(a.luar?`Dimaklumkan di luar sistem: ${esc(a.nota)}`:`${esc(tc(a.nama||''))} maklum pada ${tm(a.pada)}${a.nota?'. '+esc(a.nota):''}`):b;
  const bM=(s)=>`<button class="btn p" style="margin-top:8px" data-a="maklum" data-x="${esc(id)}">Saya maklum${s}</button>`;
  let a='';
  if(tg&&PK)a=r.lapuk?'<p class="nota">Unit murid sudah berubah sejak notis ini dibuat, jadi ia tidak boleh disahkan. Tolak notis ini dan minta permohonan baharu.</p>':'';
  if(tg&&PK){a+=(!r.lapuk&&(!r.pengetua||!r.gp)?`<div class="nota" style="display:grid;gap:12px"><span>Butang Sah aktif apabila semua pihak sudah maklum. Jika mereka dimaklumkan di luar sistem, catat caranya di sini.</span>${!r.pengetua?'<label class="f">Pengetua dimaklumkan melalui<input id="lp" placeholder="Contoh: mesyuarat 30 Disember"></label>':''}${!r.gp?`<label class="f">${gp.length?'Guru penasihat unit asal':'Penyelaras unit asal'} dimaklumkan melalui<input id="lg" placeholder="Contoh: WhatsApp kepada Pn Aniza"></label>`:''}</div>`:'')+`<label class="f">Catatan PK Ko (wajib jika menolak)<textarea id="nc"></textarea></label><p class="ralat" id="fe" hidden></p><div class="aksi"><button class="btn p" id="bSah" data-a="sah" data-x="${esc(id)}">${ic('ok')}Sah pertukaran</button><button class="btn" data-a="tolak" data-x="${esc(id)}">Tolak</button></div>`}
  return['Notis pertukaran unit',`<div><p class="sub kecil">Rujukan ${esc(id)} · ${tm(p.pada)}</p><p style="font-size:20px;font-weight:650;line-height:1.3;margin-top:4px">${esc(tc(m.n))}</p><p class="sub">Tingkatan ${esc(m.t||'')} · ${esc(KAT[p.kat])}</p></div><div class="tukar"><span><span class="sub kecil">Unit asal</span><b>${hU(p.dari)}</b></span>${ic('panah')}<span><span class="sub kecil">Unit baharu</span><b>${hU(p.ke)}</b></span></div><div><h3>Sebab</h3><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(p.sebab)}</p><p class="sub kecil" style="margin-top:4px">Dipohon oleh ${esc(tc(p.namaOleh))}</p></div><ol class="langkah">${li(r.pengetua?'ok':'','Makluman Pengetua',ket(r.pengetua,'Belum maklum'),tg&&!r.pengetua&&me.peranan==='pengetua'?bM(''):'')}${li(r.gp?'ok':'','Makluman guru penasihat unit asal',ket(r.gp,gp.length?'Belum maklum: '+gp.map(x=>esc(tc(x[0]))).join(', '):'Tiada guru penasihat direkodkan untuk unit ini'),tg&&!r.gp&&me.guru&&(S.guru[p.kat+'|'+p.dari]||{})[me.guru]?bM(' sebagai guru penasihat'):'')}${li(r.hasil==='sah'?'ok':r.hasil==='tolak'?'x':'','Pengesahan PK Kokurikulum',r.k?`${r.k.hasil==='sah'?'Disahkan':'Ditolak'} oleh ${esc(tc(r.k.nama))} pada ${tm(r.k.pada)}${r.k.nota?'. '+esc(r.k.nota):''}`:r.hasil==='batal'?'Permohonan dibatalkan oleh pemohon':'Menunggu pengesahan')}</ol>${a}<div class="aksi">${dl?`<button class="btn" data-a="pdf" data-x="${esc(id)}">${ic('turun')}Muat turun notis PDF</button>`:''}${tg&&p.oleh===S.saya?`<button class="btn" data-a="batal" data-x="${esc(id)}">Batalkan permohonan</button>`:''}</div>`]};
B.notis.siap=()=>semakSah();
function semakSah(){const b=$('#bSah');if(!b||D?.jenis!=='notis')return;const r=status(D.x);b.disabled=r.lapuk||(!r.pengetua&&!$('#lp')?.value.trim())||(!r.gp&&!$('#lg')?.value.trim())}

B.tetap=x=>['Isi unit yang kosong',`<p class="sub">Untuk ${x.length===1?esc(tc(S.murid[x[0]].n)):x.length+' murid'}. Hanya kategori yang masih kosong akan diisi. Murid yang sudah ada unit mesti melalui notis pertukaran.</p><label class="f">Kategori<select id="tk">${KK.map(k=>`<option value="${k}"${D.kat===k?' selected':''}>${esc(KAT[k])} (${x.filter(id=>!S.eff[id][k]).length} kosong)</option>`).join('')}</select></label><label class="f">Unit<select id="tu"></select></label><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanTetap">Simpan unit</button>`];
B.tetap.siap=x=>{const s=$('#tk');s.value=KK.slice().sort((a,b)=>x.filter(i=>!S.eff[i][b]).length-x.filter(i=>!S.eff[i][a]).length)[0];lukisTetap()};
const lukisTetap=()=>isi('tu','<option value="">Pilih unit</option>'+opsyen(S.unit[$('#tk').value]||[],'',nU));

const medanUnit=v=>`<select id="fu"><option value="">Tiada unit khusus</option>${KK.map(k=>`<optgroup label="${esc(KAT[k])}">${(S.unit[k]||[]).map(u=>`<option value="${esc(k+'|'+u)}"${v===k+'|'+u?' selected':''}>${esc(nU(u))}</option>`).join('')}</optgroup>`).join('')}</select>`;
B.akt=id=>{const a=semuaAkt().find(x=>x.id===id);if(!a)return['Aktiviti','<p>Aktiviti ini telah dipadam.</p>'];
  return[a.j==='cuti'?'Cuti':'Aktiviti',`<p style="font-size:20px;font-weight:650;line-height:1.3">${esc(jd(a))}</p><p>${HARI[dari(a.d).getDay()]}, ${tk(a.d)}${a.h&&a.h!==a.d?' hingga '+tk(a.h):''}${a.m?', '+esc(a.m):''}</p>${[['Tempat',a.l],['Kategori',KAT[a.k]],['Unit',a.u&&nU(a.u.split('|')[1])],['Catatan',a.c]].filter(x=>x[1]).map(([t,v])=>`<div><span class="sub kecil">${t}</span><p style="white-space:pre-wrap">${esc(v)}</p></div>`).join('')}${a.asalD&&a.asalD!==a.d?`<p class="nota"><b>Ditunda daripada ${tk(a.asalD)}.</b>${a.sebab?'<br>'+esc(a.sebab):''}</p>`:''}${a.oleh?`<p class="sub kecil">Dikemas kini oleh ${esc(tc(a.oleh))} pada ${tm(a.pada)}</p>`:''}${bolehJadual()?`<div class="aksi"><button class="btn p" data-a="aktTunda" data-x="${esc(id)}">Tunda atau tukar tarikh</button><button class="btn" data-a="aktUbah" data-x="${esc(id)}">Ubah butiran</button>${a.ubah?`<button class="btn" data-a="aktAsal" data-x="${esc(id)}">Kembali kepada takwim asal</button>`:''}<button class="btn" data-a="aktPadam" data-x="${esc(id)}">Padam</button></div>`:''}`]};
B.aktTunda=x=>{const a=semuaAkt().find(z=>z.id===x.id);if(!a)return['Tukar tarikh','<p>Aktiviti ini telah dipadam.</p>'];const ke=x.ke||a.d,beza=a.h?Math.round((dari(a.h)-dari(a.d))/864e5):0,t=dari(ke);t.setDate(t.getDate()+beza);
  return['Tunda atau tukar tarikh',`<div><p style="font-size:18px;font-weight:650;line-height:1.3">${esc(jd(a))}</p><p class="sub">Sekarang: ${HARI[dari(a.d).getDay()]}, ${tk(a.d)}${a.h?' hingga '+tk(a.h):''}</p></div><div class="dua"><label class="f">Tarikh baharu<input id="nd" type="date" value="${ke}"></label><label class="f">Hingga (pilihan)<input id="nh" type="date" value="${a.h?iso(t):''}"></label></div><label class="f">Sebab (pilihan)<input id="nsb" placeholder="Contoh: bertembung dengan program sekolah" value="${esc(a.sebab||'')}"></label><p class="sub kecil">Kalendar semua pengguna berubah serta-merta. Dokumen takwim asal tidak berubah.</p><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanTunda" data-x="${esc(a.id)}">Simpan tarikh baharu</button>`]};
B.aktUbah=id=>{const a=id?semuaAkt().find(x=>x.id===id)||{}:{d:U.hari||(U.bln>hariIni().slice(0,7)?U.bln+'-01':hariIni())};
  return[id?'Ubah aktiviti':'Tambah aktiviti',`<label class="f">Nama aktiviti<input id="ft" value="${esc(a.t||'')}"></label><div class="dua"><label class="f">Tarikh mula<input id="fd" type="date" value="${esc(a.d||'')}"></label><label class="f">Tarikh tamat (pilihan)<input id="fh" type="date" value="${esc(a.h||'')}"></label><label class="f">Masa (pilihan)<input id="fm" placeholder="2.00 petang" value="${esc(a.m||'')}"></label><label class="f">Tempat (pilihan)<input id="fl" value="${esc(a.l||'')}"></label></div><label class="f">Kategori<select id="fkat"><option value="">Umum</option>${KK.map(k=>`<option value="${k}"${a.k===k?' selected':''}>${esc(KAT[k])}</option>`).join('')}</select></label><label class="f">Unit${medanUnit(a.u)}</label><label class="f">Catatan (pilihan)<textarea id="fc">${esc(a.c||'')}</textarea></label><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanAkt" data-x="${esc(id||'')}">Simpan aktiviti</button>`]};
B.cap=id=>{const c=S.capai[id];if(!c)return['Pencapaian','<p>Rekod ini telah dipadam.</p>'];return['Pencapaian',`<p style="font-size:20px;font-weight:650;line-height:1.3">${esc(c.t)}</p><p><b>${esc(c.r)}</b> · Peringkat ${esc(c.p)} · ${tk(c.d)}</p>${c.u?`<p>${hU(c.u.split('|')[1])}</p>`:''}${c.murid?.length?`<div><h3>Murid terlibat</h3>${c.murid.map(i=>`<button class="baris" data-a="muridB" data-x="${esc(i)}">${esc(tc(S.murid[i]?.n||'Murid tidak ditemui'))}</button>`).join('')}</div>`:''}${bolehTulis()?`<div class="aksi"><button class="btn" data-a="capPadam" data-x="${esc(id)}">Padam rekod</button></div>`:''}`]};
B.capBaru=x=>['Rekod pencapaian',`<label class="f">Nama pertandingan atau anugerah<input id="ft"></label><div class="dua"><label class="f">Tarikh<input id="fd" type="date" value="${hariIni()}"></label><label class="f">Peringkat<select id="fp">${opsyen(['Sekolah','Daerah','Negeri','Kebangsaan','Antarabangsa'],'')}</select></label></div><label class="f">Keputusan<input id="fr" placeholder="Johan, Naib johan, Penyertaan"></label><label class="f">Unit${medanUnit('')}</label><div><label class="f">Murid terlibat (pilihan)<input id="pq" type="search" placeholder="Taip nama murid" autocomplete="off"></label><div id="ph"></div><div id="pm"></div></div><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanCap">Simpan rekod</button>`];
B.capBaru.siap=()=>lukisPilih();
const lukisPilih=()=>isi('pm',D.x.murid.map(id=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(tc(S.murid[id].n))}</span><button class="ikon" data-a="pBuang" data-x="${id}" aria-label="Buang">${ic('x')}</button></div>`).join(''));
B.daftar=()=>{const p=S.daf[S.saya]||sayaP()||{},L=Object.keys(S.warga).sort();return['Pilih nama saya',`<label class="f">Nama dalam pangkalan data guru<select id="dn"><option value="">Pilih nama</option>${opsyen(L,L.includes(p.nama)?p.nama:BACA.padan(p.nama||'',L),tc)}</select></label><div class="nota" id="dk"></div><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanDaftar">${S.pemilik?'Simpan':'Hantar kepada admin'}</button>`]};
B.daftar.siap=()=>{const n=$('#dn').value,g=BACA.padan(n,Object.keys(senaraiGuru()));$('#dk').innerHTML=n?`<b>${PERANAN[perananJ(S.warga[n].j)]}</b><br>${g?unitGuru(g):'Tiada lantikan guru penasihat'}.`:'Peranan anda ditentukan oleh jawatan dalam pangkalan data guru.'};
B.sahkan=x=>[x.t,`<p>${x.m}</p><div class="aksi"><button class="btn p" data-a="ya">${x.b}</button><button class="btn" data-a="tutup">Kembali</button></div>`];
const salah=m=>{const e=$('#fe');e.textContent=m;e.hidden=false;e.scrollIntoView({block:'nearest'})}, val=id=>$('#'+id)?.value.trim()||'';

/* Lantik peranan; tempoh PK Ko direkodkan supaya pengesahan lama kekal sah. */
async function lantik(u,p){
  const kini=new Date().toISOString(),lama=pkko(),tamat=q=>(q.pkko||[]).map(t=>t.hingga?t:{...t,hingga:kini});
  if(p.peranan==='pkko'&&lama&&lama[0]!==u)await db.doc('peranan/'+lama[0]).set({...lama[1],peranan:'guru',pkko:tamat(lama[1]),pada:kini});
  const sb=S.per[u]||{};let t=sb.pkko||[];
  if(p.peranan==='pkko'){if(sb.peranan!=='pkko')t=[...tamat(sb),{dari:kini}]}else t=tamat(sb);
  await db.doc('peranan/'+u).set({nama:p.nama,peranan:p.peranan,guru:p.guru||'',pkko:t,pada:kini});
}

/* ---------- Tindakan ---------- */
let sibuk=false;
const A={
tutorial:()=>{if(dlg.open)tutup();tutV()},tutupTut:()=>$('#tut').close(),
ke:x=>{if(dlg.open)tutup();if(location.hash!=='#'+x)location.hash=x;else pergi(x)},
lagi:()=>buka('lagi'),tutup,loceng:()=>{U.st=untukSaya().length?'saya':'tunggu';A.ke('tukar');V.tukar.isi()},
kat:x=>{U.kat=x;V[U.v].isi()},st:x=>{U.st=x;V.tukar.isi()},ak:x=>{U.ak=x;V.aktiviti.isi()},had:()=>{U.had+=50;V.murid.isi()},
bln:x=>{if(x==='0')U.bln=hariIni().slice(0,7);else{U.bln??=blnMula();const [y,m]=U.bln.split('-').map(Number);U.bln=iso(new Date(y,m-1+ +x,1)).slice(0,7)}U.hari=null;V[U.v].isi()},
hari:x=>{U.hari=x;V.utama.isi();$(`#uCal [data-a=hari][data-x="${x}"]`)?.focus({preventScroll:true})},tkF:x=>{U.tk=x;V.utama.isi()},tkPergi:x=>{U.bln=x.slice(0,7);U.hari=x;V.utama.isi()},
tiada:x=>{U.mf=x==='semak'?{q:'',t:'',kl:'',k:'',u:'',s:'semak'}:{q:'',t:'',kl:'',k:x,u:'-',s:'aktif'};U.had=50;A.ke('murid')},
unit:x=>buka('unit',x),muridB:x=>buka('murid',x),akt:x=>buka('akt',x),cap:x=>buka('cap',x),notis:x=>buka('notis',x),muridBaru:()=>buka('muridBaru'),aktBaru:()=>buka('aktUbah',''),aktTarikh:x=>{buka('aktUbah','');$('#fd').value=x},aktTunda:x=>buka('aktTunda',{id:x}),aktUbah:x=>buka('aktUbah',x),capBaru:()=>buka('capBaru',{murid:[]}),daftar:()=>buka('daftar'),
pilih:(x,e)=>{e.checked?U.pilih.add(x):U.pilih.delete(x);V.murid.isi()},pilihX:()=>{U.pilih.clear();V.murid.isi()},
csvMurid:()=>csvMurid('DKS_murid.csv',tapisMurid().map(x=>x[0])),csvUnit:x=>{const [k,u]=x.split('|');csvMurid('DKS_'+u.replace(/[^A-Z0-9]+/g,'_')+'.csv',susun(ahli(k,u)).map(a=>a[0]))},
mohon:()=>mulaMohon([...U.pilih],U.mf.k),mohonSatu:x=>{const [i,k]=x.split('|');mulaMohon([i],k)},
tetap:()=>buka('tetap',[...U.pilih]),tetapSatu:x=>{const [i,k]=x.split('|');buka('tetap',[i]);$('#tk').value=k;lukisTetap()},
pTambah:x=>{if(!D.x.murid.includes(x))D.x.murid.push(x);$('#pq').value='';isi('ph','');D.jenis==='mohon'?lukisMohon():lukisPilih()},pBuang:x=>{D.x.murid=D.x.murid.filter(i=>i!==x);D.jenis==='mohon'?lukisMohon():lukisPilih()},
async hantar(){
  const x=D.x,ke=val('pu'),sebab=val('ps');if(!x.murid.length)return salah('Tambah sekurang-kurangnya seorang murid.');if(!ke)return salah('Pilih unit baharu.');if(!sebab)return salah('Nyatakan sebab pertukaran.');
  const tg=semuaMoh().filter(r=>r.hasil==='tunggu'),bm=[];
  for(const id of x.murid){const n=tc(S.murid[id].n),d=S.eff[id][x.kat];if(!d)bm.push(n+' belum ada unit dalam kategori ini; minta pentadbir mengisinya.');else if(d===ke)bm.push(n+' sudah berada dalam unit itu.');else if(tg.some(r=>r.p.murid===id&&r.p.kat===x.kat))bm.push(n+' sudah ada permohonan yang menunggu.')}
  if(bm.length)return salah(bm.join(' '));
  const t=new Date(),me=sayaP();
  const ok=await tulis(async()=>{for(const id of [...x.murid]){const r='DKS-'+iso(t).replace(/-/g,'').slice(2)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%32]).join('');
    await db.doc('permohonan/'+r).set({murid:id,nama:S.murid[id].n,kat:x.kat,dari:S.eff[id][x.kat],ke,sebab,sesi:S.sesi,oleh:S.saya,namaOleh:me.nama,pada:new Date().toISOString()});x.murid=x.murid.filter(i=>i!==id);U.pilih.delete(id)}},'Notis dihantar. Menunggu makluman dan pengesahan PK Ko.');
  if(ok){U.st='tunggu';A.ke('tukar')}else lukisMohon()},
async maklum(x){await tulis(()=>db.doc(`makluman/${S.saya}/rekod/${x}`).set({pada:new Date().toISOString()}),'Makluman direkodkan.');segar()},
sah:x=>putus(x,'sah'),tolak:x=>{if(!val('nc'))return salah('Tulis sebab penolakan dalam catatan.');return putus(x,'tolak')},
batal:x=>{buka('sahkan',{t:'Batalkan permohonan?',m:'Notis ini akan ditutup dan murid kekal dalam unit asal.',b:'Batalkan permohonan',f:()=>tulis(()=>db.doc('permohonan/'+x).update({batal:true}),'Permohonan dibatalkan.')})},
ya:async()=>{const f=D.x.f;if(await f())tutup()},
async simpanTetap(){const k=val('tk'),u=val('tu'),L=D.x.filter(id=>!S.eff[id][k]);if(!u)return salah('Pilih unit.');if(!L.length)return salah('Semua murid ini sudah ada unit dalam kategori tersebut.');
  const g={};L.forEach(id=>(g[S.murid[id].t]??={})[id]={[k]:u});if(await tulis(async()=>{for(const [t,s] of Object.entries(g))await db.doc(pM(t)).update({senarai:s})},`${L.length} murid ditempatkan dalam ${nU(u)}.`)){U.pilih.clear();tutup();segar()}},
async simpanMurid(){const n=val('fn').replace(/\s+/g,' ').toUpperCase(),t=val('ft');if(!n)return salah('Isi nama murid.');if(Object.values(S.murid).some(m=>m.n===n&&m.t==t))return salah('Nama ini sudah wujud dalam tingkatan tersebut.');
  const m={n,kls:val('fk').toUpperCase()};KK.forEach(k=>m[k]=val('f_'+k));if(await tulis(()=>db.doc(pM(t)).update({senarai:{[`${S.sesi}t${t}-${Date.now().toString(36)}`]:m}}),'Murid ditambah.'))tutup()},
async keluar(x){const m=S.murid[x];await tulis(()=>db.doc(pM(m.t)).update({senarai:{[x]:{keluar:!m.keluar}}}),'Status murid dikemas kini.');tutup()},
async semakOk(x){await tulis(()=>db.doc(pM(S.murid[x].t)).update({senarai:{[x]:{semak:''}}}),'Ditandakan sudah disemak.');tutup()},
async gTambah(x){const n=val('gn').replace(/\s+/g,' ').toUpperCase();if(!n)return toast('Isi nama guru.');await tulis(()=>db.doc(pR('guru')).update({lantikan:{[x]:{[n]:+val('gj')}}}),'Guru ditambah.');buka('unit',x)},
async gBuang(x){const i=x.lastIndexOf('|');await tulis(()=>db.doc(pR('guru')).update({lantikan:{[x.slice(0,i)]:{[x.slice(i+1)]:0}}}),'Guru dibuang daripada unit.');buka('unit',x.slice(0,i))},
async simpanAkt(x){const t=val('ft'),d=val('fd'),h=val('fh');if(!t)return salah('Isi nama aktiviti.');if(!d)return salah('Pilih tarikh mula.');if(h&&h<d)return salah('Tarikh tamat mesti selepas tarikh mula.');
  const o=x&&semuaAkt().find(a=>a.id===x),a={t,d,h:h===d?'':h,m:val('fm'),l:val('fl'),k:val('fkat')||val('fu').split('|')[0],u:val('fu'),c:val('fc'),j:o?.j||'koko'};
  if(o){const b=S.takwim[x]?.d||o.asalD||o.d;if(b!==d)a.asalD=b;if(o.sebab&&a.asalD)a.sebab=o.sebab}
  if(await tulis(()=>tulisJadual(x||idBaru(),a),'Aktiviti disimpan.')){U.bln=d.slice(0,7);U.hari=null;tutup();segar()}},
async simpanTunda(x){const o=semuaAkt().find(a=>a.id===x),d=val('nd'),h=val('nh');if(!o)return salah('Aktiviti ini telah dipadam.');if(!d)return salah('Pilih tarikh baharu.');if(h&&h<d)return salah('Tarikh tamat mesti selepas tarikh mula.');if(d===o.d&&(h||'')===(o.h||''))return salah('Tarikh masih sama.');
  const {id,ubah,pada,oleh,asalD,sebab,asal,...a}=o,b=S.takwim[x]?.d||asalD||o.d;a.d=d;a.h=h===d?'':h;if(b!==d){a.asalD=b;a.sebab=val('nsb')}
  if(await tulis(()=>tulisJadual(x,a),`Dipindahkan ke ${tk(d)}.`)){U.bln=d.slice(0,7);U.hari=null;tutup();segar()}},
aktAsal:x=>buka('sahkan',{t:'Kembali kepada takwim asal?',m:`${esc(jd(S.takwim[x]))} akan dipaparkan semula pada ${tk(S.takwim[x].d)} seperti dalam takwim sekolah.`,b:'Kembalikan',f:()=>tulis(()=>tulisJadual(x,{...S.takwim[x],asal:true}),'Dikembalikan kepada tarikh asal.')}),
aktPadam:x=>buka('sahkan',{t:'Padam aktiviti?',m:esc(jd(semuaAkt().find(a=>a.id===x)||{t:''}))+' akan dibuang daripada kalendar semua pengguna. Dokumen takwim asal tidak berubah.',b:'Padam aktiviti',f:()=>tulis(()=>tulisJadual(x,{padam:true}),'Aktiviti dipadam.')}),
async simpanCap(){const c={t:val('ft'),d:val('fd'),p:val('fp'),r:val('fr'),u:val('fu'),murid:D.x.murid};if(!c.t||!c.d||!c.r)return salah('Isi nama, tarikh dan keputusan.');if(await tulis(()=>db.collection('pencapaian').doc().set(c),'Pencapaian direkodkan.'))tutup()},
capPadam:x=>buka('sahkan',{t:'Padam rekod?',m:'Rekod pencapaian ini akan dibuang untuk semua pengguna.',b:'Padam rekod',f:()=>tulis(()=>db.doc('pencapaian/'+x).delete(),'Rekod dipadam.')}),
async simpanDaftar(){const n=val('dn');if(!n)return salah('Pilih nama anda.');const p={nama:n,peranan:perananJ(S.warga[n].j),guru:BACA.padan(n,Object.keys(senaraiGuru()))||''};
  if(await tulis(async()=>{if(S.pemilik)await lantik(S.saya,p);else await db.doc('daftar/'+S.saya).set({...p,pada:new Date().toISOString()})},S.pemilik?'Peranan anda disimpan.':'Pendaftaran dihantar kepada pentadbir.'))tutup()},
lulus:x=>{const q=kiraDaf(S.daf[x]),l=pkko();buka('sahkan',{t:'Beri akses?',m:`${esc(tc(q.nama))} akan mendapat peranan ${esc(PERANAN[q.peranan])}.${q.peranan==='pkko'&&l&&l[0]!==x?` ${esc(l[1].nama)} tidak lagi boleh mengesahkan pertukaran.`:''}`,b:'Luluskan',f:()=>tulis(()=>lantik(x,q),'Akses diberikan.')})},
beriSemula:x=>{const p=S.per[x];tulis(()=>lantik(x,kiraDaf({nama:p.nama})),`Akses ${tc(p.nama)} diberi semula.`)},
tarik:x=>buka('sahkan',{t:'Tarik akses?',m:`${esc(tc(S.per[x].nama))} tidak lagi boleh memohon, memaklumkan atau mengesahkan. Rekod lama kekal.`,b:'Tarik akses',f:()=>tulis(()=>lantik(x,{...S.per[x],peranan:'tiada'}),'Akses ditarik.')}),
pdf:x=>pdfNotis(x)
};
function mulaMohon(L,k){if(!bolehMohon()){toast(S.pemilik?'Pilih nama anda dahulu.':'Pendaftaran anda perlu diluluskan sebelum memohon.');A.ke('tetapan');return}buka('mohon',{murid:L,kat:k||''})}
async function putus(id,hasil){const r=status(id),p=r.p,b={};if(r.hasil!=='tunggu')return;
  if(!r.pengetua&&val('lp'))b.pengetua=val('lp');if(!r.gp&&val('lg'))b.gp=val('lg');
  if(hasil==='sah'&&(peranan()!=='pkko'||r.lapuk||(!r.pengetua&&!b.pengetua)||(!r.gp&&!b.gp)))return;
  await tulis(()=>db.doc(`keputusan/${S.saya}/rekod/${id}`).set({hasil,murid:p.murid,kat:p.kat,dari:p.dari,ke:p.ke,pada:new Date().toISOString(),nama:sayaP().nama,nota:val('nc'),luar:b}),hasil==='sah'?`Disahkan. ${tc(p.nama)} kini dalam ${nU(p.ke)}.`:'Permohonan ditolak.');segar();if(D?.jenis==='notis')buka('notis',id)}

async function pdfNotis(id){
  try{if(!window.jspdf)await new Promise((o,x)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=o;s.onerror=x;document.head.append(s)})}catch{return toast('Penjana PDF tidak dapat dimuatkan.')}
  const r=status(id),p=r.p,m=S.murid[p.murid]||{},d=new window.jspdf.jsPDF();let y=24;
  const w=(t,o={})=>{d.setFont('helvetica',o.b?'bold':'normal').setFontSize(o.s||11);for(const l of d.splitTextToSize(String(t),o.w||166)){if(y>275){d.addPage();y=22}d.text(l,o.x||22,y);y+=(o.s||11)*.5}y+=o.g??2};
  const b=(a,t)=>{const y0=y;d.setFont('helvetica','bold').setFontSize(11);d.text(a,22,y0);w(t,{x:68,w:120,g:3})};
  const f=(a,t)=>a?(a.luar?'Dimaklumkan di luar sistem: '+a.nota:`${a.nama} maklum pada ${tm(a.pada)}`):t;
  w(sekolah().toUpperCase(),{b:1,s:14,g:1});w('Notis Pertukaran Unit Kokurikulum Murid',{s:12,g:3});d.line(22,y,188,y);y+=9;
  b('Rujukan',id);b('Tarikh mohon',tk(p.pada));b('Nama murid',m.n||p.nama);b('Tingkatan',(m.t||'')+(m.kls?' ('+m.kls+')':''));b('Kategori',KAT[p.kat]);b('Unit asal',p.dari);b('Unit baharu',p.ke);b('Sebab',p.sebab);b('Pemohon',p.namaOleh);y+=4;
  w('Makluman dan pengesahan',{b:1,s:12,g:3});b('Pengetua',f(r.pengetua,'Belum maklum'));b('Guru penasihat asal',f(r.gp,'Belum maklum'));
  b('PK Kokurikulum',r.k?`${r.k.hasil==='sah'?'DISAHKAN':'DITOLAK'} oleh ${r.k.nama} pada ${tm(r.k.pada)}${r.k.nota?'. Catatan: '+r.k.nota:''}`:r.hasil==='batal'?'Permohonan dibatalkan':'BELUM DISAHKAN. Murid kekal dalam unit asal.');
  y+=6;w('Dijana oleh Dashboard Koku SSEMJ (DKS).',{s:9});
  muatTurun(id+'.pdf',d.output('blob'));
}

document.addEventListener('click',async e=>{
  if(!e.target.closest('#cari'))$('#hasil').hidden=true;
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=A[b.dataset.a];if(!f||sibuk)return;
  if(b.closest('#hasil')){$('#hasil').hidden=true;$('#cariSemua').value=''}
  const r=f(b.dataset.x,b);if(r?.then){sibuk=true;b.setAttribute('aria-busy','true');try{await r}finally{sibuk=false;b.removeAttribute('aria-busy')}}
});
const cadang=(q,ada=[])=>q.length<2?[]:susun(aktif().filter(([id,m])=>m.n.includes(q)&&!ada.includes(id))).slice(0,6);
document.addEventListener('input',e=>{const t=e.target,v=t.value;if(dlg.contains(t)&&$('#fe'))$('#fe').hidden=true;
  if(t.id==='mq'){U.mf.q=v;U.had=50;V.murid.isi()}else if(t.id==='gq'){U.gq=v;V.guru.isi()}
  else if(t.id==='pq')isi('ph',cadang(v.trim().toUpperCase(),D.x.murid).map(([id,m])=>`<button class="baris" data-a="pTambah" data-x="${id}">${esc(tc(m.n))}<span class="sub kecil">Tingkatan ${m.t}</span></button>`).join(''));
  else if(t.id==='lp'||t.id==='lg')semakSah();
  else if(t.id==='cariSemua'){const q=v.trim().toUpperCase(),h=$('#hasil');if(q.length<2){h.hidden=true;return}
    const u=KK.flatMap(k=>(S.unit[k]||[]).filter(x=>x.includes(q)).map(x=>[k,x])).slice(0,4),a=semuaAkt().filter(x=>x.j!=='cuti'&&x.t.toUpperCase().includes(q)).slice(0,4);
    h.innerHTML=cadang(q).map(([id,m])=>`<button data-a="muridB" data-x="${id}">${esc(tc(m.n))}<span class="sub kecil" style="display:block">Murid, tingkatan ${m.t}</span></button>`).join('')+u.map(([k,x])=>`<button data-a="unit" data-x="${esc(k+'|'+x)}">${hU(x)}<span class="sub kecil" style="display:block">${esc(KAT[k])}</span></button>`).join('')+a.map(x=>`<button data-a="akt" data-x="${esc(x.id)}">${esc(x.t)}<span class="sub kecil" style="display:block">${tk(x.d)}</span></button>`).join('')||'<p class="sub" style="padding:10px 12px">Tiada padanan.</p>';h.hidden=false}
});
document.addEventListener('change',e=>{const t=e.target,v=t.value,m={mt:'t',mkl:'kl',mk:'k',mu:'u',ms:'s'}[t.id];
  if(m){U.mf[m]=v;if(m==='k')U.mf.u='';if(m==='t')U.mf.kl='';U.had=50;V.murid.isi()}else if(t.id==='ak'){U.akK=v;V.aktiviti.isi()}else if(t.id==='pk'){D.x.kat=v;$('#pu').value='';lukisMohon()}else if(t.id==='tk')lukisTetap();else if(t.id==='dn')B.daftar.siap();else if(t.id==='afail')bacaMuat(t);else if(t.id==='alogo'||t.id==='agambar')naikImej(t)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#hasil').hidden=true});
let sr='';document.addEventListener('dragstart',e=>{const b=e.target.closest?.('.ev[draggable]');if(!b)return;sr=b.dataset.x;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',sr)});
const lepas=()=>$$('.h.sini').forEach(x=>x.classList.remove('sini'));
document.addEventListener('dragover',e=>{const h=sr&&e.target.closest?.('[data-hari]');if(!h)return;e.preventDefault();if(!h.classList.contains('sini')){lepas();h.classList.add('sini')}});
document.addEventListener('drop',e=>{const h=sr&&e.target.closest?.('[data-hari]');if(!h)return;e.preventDefault();const id=sr,a=semuaAkt().find(x=>x.id===id);lepas();sr='';if(a&&a.d!==h.dataset.hari)buka('aktTunda',{id,ke:h.dataset.hari})});
document.addEventListener('dragend',()=>{sr='';lepas()});
matchMedia('(max-width:760px)').addEventListener('change',()=>S.sedia&&V[U.v].isi());
const tip=$('#tip'),tun=e=>{const b=e.target.closest?.('[data-tip]');if(!b){tip.hidden=true;return}tip.textContent=b.dataset.tip;tip.hidden=false;const r=b.getBoundingClientRect(),x=e.clientX||r.left+r.width/2,y=e.clientY||r.bottom;tip.style.left=Math.min(x+14,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=Math.min(y+14,innerHeight-tip.offsetHeight-8)+'px'};
document.addEventListener('pointermove',e=>e.pointerType==='mouse'&&tun(e));document.addEventListener('focusin',e=>e.target.matches(':focus-visible')&&tun(e));document.addEventListener('focusout',()=>tip.hidden=true);

/* ---------- Admin ---------- */
const TAB=[['umum','Makluman'],['data','Sesi & data'],['takwim','Takwim'],['orang','Pengguna'],['ikon','Ikon unit'],['sekolah','Sekolah']];
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const terbit=async(p,garam,iter)=>{const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(garam),iterations:iter},k,256))};
const kotak=(terima,nota)=>`<div class="muat"><label class="btn p" for="afail">${ic('naik')}Pilih fail</label><input id="afail" type="file" accept="${terima}"><span class="sub">atau</span><input id="apaut" type="url" placeholder="Tampal pautan Google Drive, Sheets atau Docs" aria-label="Pautan Google"><button class="btn" data-a="pautan">Baca pautan</button></div><p class="sub kecil" style="margin-top:8px">${nota}</p><p id="amsg" role="status" style="margin-top:10px"></p>`;
V.admin={rangka(){
  if(!S.pemilik)return'';
  if(WEB)U.buka=true;
  if(!U.buka)return`<div class="pad"><form class="kunci" id="fkunci"><span class="bk">${ic('kunci')}</span><h1>Admin DKS</h1><p class="sub">Masukkan kata laluan admin.</p><label class="f">Kata laluan<input id="kl" type="password" autocomplete="current-password"></label><p class="ralat" id="kle" hidden></p><button class="btn p" type="submit">Buka</button></form></div>`;
  const t=S.tetap;
  return`<div class="pad"><div class="tajuk"><h1>Admin</h1>${WEB?'':`<button class="btn" data-a="kunciSemula">${ic('kunci')}Kunci</button>`}</div>${seg('at',TAB.map(([k,n])=>[k,n.replace('&','&amp;')]),U.at)}<div class="ad">${{
  umum:()=>`<div class="kt"><div><h2>Makluman kepada guru</h2><p class="sub">Terpapar di bahagian atas dashboard semua pengguna.</p></div><button class="btn p" data-a="makBaru">${ic('tambah')}Tulis makluman</button></div><div id="adL"></div>`,
  data:()=>`<h2>Muat naik pangkalan data</h2><p class="sub" style="margin:4px 0 14px;max-width:70ch">Sistem mengenal sendiri sama ada fail itu senarai murid, senarai guru penasihat atau pangkalan data guru. Anda melihat pratonton sebelum apa-apa disimpan.</p>${kotak('.xlsx,.xls,.csv,.docx','Excel, CSV atau Word. Senarai murid perlu lajur NAMA dan sekurang-kurangnya KELAS atau satu lajur unit.')}<h2 style="margin-top:36px">Sesi</h2><div id="adL"></div>`,
  takwim:()=>`<h2>Muat naik takwim</h2><p class="sub" style="margin:4px 0 14px;max-width:70ch">Hanya lajur KOKURIKULUM diambil. Fail atau dokumen asal tidak diubah, dan aktiviti yang ditambah atau ditunda dalam DKS dikekalkan.</p>${kotak('.xlsx,.xls,.csv,.docx,.pdf','Excel, Word atau PDF. PDF imbasan gambar tidak boleh dibaca.')}<h2 style="margin-top:36px">Takwim dalam sistem</h2><div id="adL"></div>`,
  orang:()=>WEB?`<h2>Pengguna sistem</h2><p class="sub" style="margin:4px 0 10px">Guru log masuk dengan LOGIN daripada sheet guru dan muncul di sini selepas log masuk kali pertama. Peranan mengikut jawatan dalam DKS.</p><div id="adL"></div>`:`<h2>Pengguna sistem</h2><p class="sub" style="margin:4px 0 10px">Semak nama akaun Claude sebelum meluluskan. Hanya seorang PK Ko boleh aktif pada satu masa.</p><div id="adL"></div><h2 style="margin-top:36px">Menjemput guru</h2><ol style="padding-left:20px;margin:8px 0;max-width:66ch"><li>Tekan Share di bahagian atas halaman dan jemput guru dengan akses Contributor.</li><li>Guru membuka halaman ini dan memilih namanya di Akses saya.</li><li>Peranan ditentukan oleh jawatan dalam pangkalan data guru. Anda meluluskannya di sini.</li></ol>`,
  ikon:()=>`<h2>Ikon unit kokurikulum</h2><p class="sub" style="margin:4px 0 14px;max-width:72ch">Muat naik logo rasmi setiap unit. Logo menggantikan ikon asal di seluruh DKS untuk semua pengguna. PNG berlatar lut sinar paling kemas; JPG, WebP dan SVG juga boleh.</p><div class="muat"><label class="btn p" for="ikB">${ic('naik')}Muat naik beberapa logo</label><input id="ikB" type="file" multiple accept="${JENIS_IK}"><span class="sub kecil">Namakan fail mengikut unit, contohnya Pengakap.png atau KRS.png, dan DKS memadankannya sendiri.</span></div><p id="ikM" role="status" style="margin-top:10px"></p><div id="adL"></div>`,
  sekolah:()=>`<h2>Logo dan gambar</h2><div class="dua" style="margin-top:12px"><div class="gbr"><div class="g1"><img id="pl" alt="Logo semasa"></div><div class="aksi"><label class="btn" for="alogo">Tukar logo</label><input id="alogo" type="file" accept="image/png,image/jpeg,image/webp"><button class="btn t" data-a="asal" data-x="logo">Guna logo asal</button></div></div><div class="gbr"><div class="g1"><img id="pg" alt="Gambar dashboard semasa"></div><div class="aksi"><label class="btn" for="agambar">Tukar gambar</label><input id="agambar" type="file" accept="image/png,image/jpeg,image/webp"><button class="btn t" data-a="asal" data-x="gambar">Guna gambar asal</button></div></div></div><div style="display:grid;gap:14px;max-width:560px;margin-top:32px"><h2>Teks dashboard</h2><label class="f">Nama sekolah<input id="tn" value="${esc(sekolah())}"></label><label class="f">Tajuk<input id="tt" value="${esc(t.tajuk||'Dashboard Kokurikulum')}"></label><label class="f">Baris bawah tajuk<input id="tm" value="${esc(t.moto||'Pengurusan, pemantauan dan pencapaian')}"></label>${WEB?`<label class="f">Pautan video tutorial<input id="tv" type="url" inputmode="url" value="${esc(pautanV())}"><span class="sub kecil" style="font-weight:400">Google Drive atau YouTube. Tetapkan perkongsian kepada sesiapa yang ada pautan.</span></label>`:''}<button class="btn p" data-a="simpanTeks">Simpan teks</button><h2 style="margin-top:18px">Kata laluan admin</h2><label class="f">Kata laluan baharu<input id="k1" type="password" autocomplete="new-password"></label><label class="f">Ulang kata laluan baharu<input id="k2" type="password" autocomplete="new-password"></label><button class="btn" data-a="tukarKunci">Tukar kata laluan</button></div>`}[U.at]()}</div></div>`},
async isi(){
  if(!U.buka){$('#fkunci')?.addEventListener('submit',bukaKunci);return}
  const T=U.at;
  if(T==='umum')isi('adL',makUrut().map(m=>{const h=hariIni(),s=m.h&&m.h<h?'Tamat':m.d&&m.d>h?'Bermula '+tk(m.d):'Dipaparkan';return`<button class="baris" style="grid-template-columns:minmax(0,1fr) auto" data-a="mak" data-x="${esc(m.id)}"><span><b style="font-weight:600">${esc(m.t)}</b>${m.penting?' <span class="tag g">Penting</span>':''}<span class="sub kecil" style="display:block">${tk(m.pada)}${m.h?' · hingga '+tk(m.h):''}</span></span><span class="tag ${s==='Dipaparkan'?'a':''}">${s}</span></button>`}).join('')||'<p class="kosong">Belum ada makluman. Makluman pertama anda akan muncul di dashboard sebaik sahaja disimpan.</p>');
  if(T==='data')isi('adL',[...S.sesiL].sort((a,b)=>b-a).map(y=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span><b style="font-weight:600">Sesi ${y}</b><span class="sub kecil" style="display:block">${y===S.sesi?`${aktif().length} murid aktif, ${Object.keys(senaraiGuru()).length} guru penasihat`:'Disimpan sebagai arkib'}</span></span>${y===S.sesi?'<span class="tag a">Sesi aktif</span>':`<button class="btn" data-a="aktifkan" data-x="${y}">Jadikan aktif</button>`}</div>`).join('')+`<p class="sub" style="margin-top:14px">Pangkalan data guru: ${Object.keys(S.warga).length} nama. Pengetua: ${esc(tc(jwt('pengetua'))||'tiada')}. PK Ko: ${esc(tc(jwt('pkko'))||'tiada')}.</p>`);
  if(T==='takwim')isi('adL',Object.entries(S.tkw).sort((a,b)=>b[0]-a[0]).map(([y,t])=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span><b style="font-weight:600">Takwim ${esc(y)}</b><span class="sub kecil" style="display:block">${t.n} acara${t.pada?' · dikemas kini '+tk(t.pada):''}${t.sumber?' · '+esc(t.sumber):''}</span></span><button class="btn" data-a="lihatTkw" data-x="${esc(y)}">Lihat kalendar</button></div>`).join('')||'<p class="kosong">Belum ada takwim.</p>');
  if(T==='orang'&&WEB){const lg=WEB.log();return isi('adL',Object.entries(S.per).sort((x,y)=>(lg[y[0]]?.terakhir||'').localeCompare(lg[x[0]]?.terakhir||'')||(x[1].nama<y[1].nama?-1:1)).map(([u,p])=>{const l=lg[u],mati=p.peranan==='tiada';return`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span><b style="font-weight:600">${esc(tc(p.nama))}</b>${mati?' <span class="tag">Akses ditarik</span>':p.peranan!=='guru'?` <span class="tag a">${esc(PERANAN[p.peranan])}</span>`:''}<span class="sub kecil" style="display:block">${l?`Terakhir masuk ${tm(l.terakhir)} · ${l.kali} kali`:'Belum pernah log masuk'}</span></span>${mati?`<button class="btn" data-a="beriSemula" data-x="${esc(u)}">Beri semula</button>`:`<button class="btn" data-a="tarik" data-x="${esc(u)}">Tarik akses</button>`}</div>`}).join('')||'<p class="kosong">Belum ada guru yang log masuk.</p>')}
  if(T==='orang'){const id=[...new Set([...Object.keys(S.daf),...Object.keys(S.per)])];let N={};try{N=await user.profiles(id)||{}}catch{}
    isi('adL',id.map(u=>{const p=S.per[u],q=kiraDaf(S.daf[u]),beza=q&&(!p||q.pada>(p.pada||''));return`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span><b style="font-weight:600">${esc(tc((beza?q:p).nama))}</b>${u===S.saya?' <span class="tag">Anda</span>':''}<span class="sub kecil" style="display:block">Akaun Claude: ${esc(N[u]?.name||'nama tidak dipaparkan')} · ${beza?'memohon '+esc(PERANAN[q.peranan]):esc(PERANAN[p.peranan])}</span></span><span class="aksi">${beza?`<button class="btn p" data-a="lulus" data-x="${esc(u)}">Luluskan</button>`:''}${p&&p.peranan!=='tiada'?`<button class="btn" data-a="tarik" data-x="${esc(u)}">Tarik akses</button>`:''}</span></div>`}).join('')||'<p class="kosong">Belum ada pendaftaran.</p>')}
  if(T==='ikon'){const K=['kp','ub','sp'];isi('adL',K.map(k=>{const L=S.unit[k]||[],n=L.filter(u=>idIkon(u,k)).length;return`<section style="margin-top:26px"><div class="kt"><h2 class="hu">${lencanaK(k)}<span>${KAT[k].replace('&','&amp;')}</span></h2><span class="sub kecil num">${n} daripada ${L.length} ada logo</span></div><div class="iku">${L.map((u,i)=>{const ada=idIkon(u,k),id=`ik_${k}_${i}`;return`<div class="kad">${lencana(u,k,'bs')}<div><b>${esc(nU(u))}</b><span class="sub kecil">${ada?'Logo dimuat naik':'Ikon asal'}</span><span class="aksi"><label class="btn" for="${id}">${ada?'Tukar':'Muat naik'}</label><input id="${id}" type="file" class="ikF" data-x="${esc(k+'|'+u)}" aria-label="Logo ${esc(nU(u))}" accept="${JENIS_IK}">${ada?`<button class="btn t" data-a="ikBuang" data-x="${esc(k+'|'+u)}">Guna ikon asal</button>`:''}</span></div></div>`}).join('')}</div></section>`}).join(''))}
  if(T==='sekolah'){$('#pl').src=imej(S.tetap.logo,'lambang.png');$('#pg').src=imej(S.tetap.gambar,'sekolah.jpg')}
}};
let cuba=0;
async function bukaKunci(e){e.preventDefault();const s=m=>{const x=$('#kle');x.textContent=m;x.hidden=false},p=$('#kl').value;if(!p)return s('Masukkan kata laluan.');
  try{const d=(await db.doc('rahsia/admin').get()).data();if(!d)return s('Tetapan kata laluan tidak ditemui. Muat semula halaman.');
    if(cuba>2)await new Promise(o=>setTimeout(o,1500));
    if(await terbit(p,d.garam,d.iter)!==d.hash){cuba++;return s('Kata laluan tidak betul.')}
    cuba=0;U.buka=true;pergi('admin')}catch(x){console.error(x);s('Tidak dapat menyemak kata laluan. Cuba lagi.')}}

const pesan=(m,ralat)=>{const e=$('#amsg');if(e){e.textContent=m;e.className=ralat?'ralat':'sub'}};
async function bacaMuat(inp){const f=inp.files[0];inp.value='';if(!f)return;if(f.size>25e6)return pesan('Fail melebihi 25 MB.',1);pesan('Membaca '+f.name+'…');try{proses(await BACA.fail(await f.arrayBuffer(),f.name),f.name)}catch(e){console.error(e);pesan(e.message&&!/undefined|null/.test(e.message)?e.message:'Fail ini tidak dapat dibaca.',1)}}
const X_='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',W_='application/vnd.openxmlformats-officedocument.wordprocessingml.document';
async function bacaPautan(){
  const u=val('apaut'),id=(/\/d\/([\w-]{20,})/.exec(u)||/[?&]id=([\w-]{20,})/.exec(u)||[])[1];if(!id)return pesan('Tampal pautan Google Drive, Sheets atau Docs yang lengkap.',1);
  pesan('Membuka pautan melalui Google Drive anda…');const mcp=await self.claude?.use('mcp').catch(()=>null);if(!mcp)return pesan('Sambungan Google Drive tidak tersedia pada paparan ini. Muat turun fail dan gunakan Pilih fail.',1);
  let r,ralat;for(const m of /document\/d/.test(u)?[W_]:/spreadsheets/.test(u)?[X_]:[X_,W_]){try{r=await mcp.callTool('Google Drive','download_file_content',{fileId:id,exportMimeType:m});break}catch(e){ralat=e;if(e.code!=='tool_error')break}}
  if(!r){console.error(ralat);return pesan({needs_reauth:'Sambungan Google Drive anda perlu disambung semula dalam tetapan Claude.',server_not_connected:'Google Drive belum disambungkan pada akaun Claude ini.',consent_required:'Benarkan halaman ini menggunakan Google Drive, kemudian cuba lagi.',approval_required:'Benarkan halaman ini menggunakan Google Drive, kemudian cuba lagi.',response_too_large:'Fail terlalu besar untuk dibaca melalui pautan. Muat turun dan gunakan Pilih fail.',tool_error:'Google Drive tidak dapat membuka fail itu. Semak bahawa akaun anda mempunyai akses.'}[ralat?.code]||'Pautan tidak dapat dibaca sekarang. Muat turun fail dan gunakan Pilih fail.',1)}
  let b64='';const cari=(o,d=0)=>{if(b64||!o||d>5)return;if(typeof o==='string'){const s=o.replace(/\s/g,'');if(s.length>200&&/^[A-Za-z0-9+/_-]+=*$/.test(s))b64=s;else if(/^\s*[{[]/.test(o))try{cari(JSON.parse(o),d+1)}catch{}}else if(typeof o==='object')for(const v of Object.values(o))cari(v,d+1)};cari(r.content);cari(r.payload);
  if(!b64)return pesan('Google Drive tidak menghantar kandungan fail. Muat turun fail dan gunakan Pilih fail.',1);
  try{const s=atob(b64.replace(/-/g,'+').replace(/_/g,'/')),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);proses(await BACA.fail(b),'Pautan Google')}catch(e){console.error(e);pesan(e.message||'Fail ini tidak dapat dibaca.',1)}
}
async function proses(H,nama){
  if(U.v!=='admin')return;
  if(U.at==='takwim'){const t=BACA.takwim(H);if(!t.senarai.length)return pesan('Tiada aktiviti ditemui. Takwim perlu jadual dengan lajur TARIKH dan KOKURIKULUM atau AKTIVITI.',1);pesan('');return buka('praTkw',{...t,nama})}
  const j=BACA.kenal(H);if(!j)return pesan('Jenis data tidak dikenali. Senarai murid perlu lajur NAMA dan KELAS atau unit; data guru perlu lajur NAMA GURU.',1);
  pesan('');
  if(j==='warga')return buka('praWarga',{w:BACA.warga(H),nama});
  if(j==='penasihat')return buka('praGP',{L:BACA.penasihat(H),nama});
  const r=BACA.murid(H);if(!r.senarai.length)return pesan('Tiada nama murid ditemui dalam fail itu.',1);
  const y=+(/20[2-4]\d/.exec(nama)||[])[0]||BACA.tahun(H)||S.sesi+1,x={L:r.senarai,masalah:r.masalah,nama,y,peta:{}};
  for(const m of x.L)for(const k of KK){const u=m[k];if(!u||x.peta[k+'|'+u]!==undefined)continue;x.peta[k+'|'+u]=cariUnit(k,u)}
  x.lama=await muridSesi(y);buka('praMurid',x);
}
/* Nama unit dalam fail dipadankan dengan nama rasmi; '' bermaksud tidak dikenali */
function cariUnit(k,u){const L=S.unit[k]||[],q=BACA.ku(u),a=L.find(x=>BACA.ku(x)===q)||L.find(x=>BACA.ku(x.replace(/ \(.*/,''))===q)||L.find(x=>/\((.*)\)$/.exec(x)?.[1]===u);return a||''}
async function muridSesi(y){if(y===S.sesi)return S.murid;if(!S.sesiL.includes(y))return{};const o={};(await db.collection(akar(y)+'murid').get()).docs.forEach(d=>{const x=d.data();for(const [i,m] of Object.entries(x.senarai||{}))o[i]={...m,t:x.ting}});return o}
function susunMurid(x,bawa){
  const o={},dulu={},lama={},st={jum:0,t:[0,0,0,0,0,0],kosong:{},bawa:0,baharu:0,tukar:0,hilang:0};KK.forEach(k=>st.kosong[k]=0);
  for(const [id,m] of Object.entries(x.lama))(lama[m.n]??=[]).push([id,m]);
  if(x.y!==S.sesi)for(const [id,m] of aktif())dulu[m.n]=S.eff[id];
  const no={},guna=new Set();
  for(const a of x.L){
    const q=(lama[a.n]||[]).filter(z=>!guna.has(z[0])),b=q.find(z=>z[1].t===a.t)||q[0];if(!b&&a.keluar&&x.y!==S.sesi)continue;
    let id=b?.[0];if(!id){do{no[a.t]=(no[a.t]||0)+1;id=`${x.y}t${a.t}-${pad(no[a.t]).padStart(3,'0')}`}while(x.lama[id]);st.baharu++}guna.add(id);
    const m={n:a.n,kls:a.kls||'',t:a.t};if(a.keluar)m.keluar=true;if(a.semak)m.semak=a.semak;
    for(const k of KK){let u=a[k]?(x.peta[k+'|'+a[k]]||a[k]):'';if(!u&&b)u=b[1][k]||'';if(!u&&bawa&&dulu[a.n]?.[k]&&!a.keluar){u=dulu[a.n][k];st.bawa++}m[k]=u;if(!a.keluar&&!u)st.kosong[k]++;if(b&&!a.keluar&&(b[1][k]||'')!==u)st.tukar++}
    if(!a.keluar){st.jum++;st.t[a.t]++}o[id]=m}
  for(const [id,m] of Object.entries(x.lama))if(!guna.has(id)){o[id]={...m,keluar:true};if(!m.keluar)st.hilang++}
  return[o,st];
}
const baris2=(a,b)=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span>${a}</span><b class="num">${b}</b></div>`;
B.praMurid=x=>{const tak=Object.entries(x.peta).filter(([,v])=>!v);
  return['Pratonton pangkalan data murid',`<p class="sub">${esc(x.nama)}</p><label class="f">Untuk sesi tahun<input id="py" type="number" min="2020" max="2049" value="${x.y}"></label><label class="cek"><input type="checkbox" id="pc" checked><span>Isi unit yang kosong dengan unit murid itu dalam sesi ${S.sesi}</span></label><label class="cek"><input type="checkbox" id="pa" checked><span>Jadikan sesi ini aktif di dashboard</span></label><div id="ps2"></div>${tak.length?`<div><h3>Nama unit yang tidak dikenali</h3><p class="sub kecil" style="margin-bottom:8px">Padankan dengan unit rasmi, atau kekalkan sebagai unit baharu.</p>${tak.map(([ku],i)=>{const [k,u]=ku.split('|');return`<label class="f" style="margin-bottom:12px">${esc(u)} (${esc(KAT[k])})<select id="pt${i}" class="peta" data-k="${esc(ku)}"><option value="">Kekalkan sebagai unit baharu</option>${opsyen(S.unit[k]||[],'',nU)}</select></label>`}).join('')}</div>`:''}${x.masalah.length?`<p class="nota"><b>${x.masalah.length} nama ditinggalkan</b> kerana tingkatannya tidak dapat ditentukan: ${x.masalah.slice(0,5).map(n=>esc(tc(n))).join(', ')}${x.masalah.length>5?' dan lain-lain':''}.</p>`:''}<p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanDB">Simpan pangkalan data</button>`]};
B.praMurid.siap=()=>lukisPra();
function lukisPra(){const x=D.x,[,s]=susunMurid(x,$('#pc').checked),ada=S.sesiL.includes(x.y);
  isi('ps2',`<p class="besar" style="margin-top:0"><b class="num">${s.jum}</b><span class="sub">murid aktif untuk sesi ${x.y}</span></p>${T5.map(t=>baris2('Tingkatan '+t,s.t[t])).join('')}${s.bawa?baris2(`Unit dibawa daripada sesi ${S.sesi}`,s.bawa):''}${KK.filter(k=>s.kosong[k]).map(k=>baris2('Masih belum ada '+esc(KAT[k].toLowerCase()),s.kosong[k])).join('')}${ada?`<div class="nota" style="margin-top:14px"><b>Sesi ${x.y} sudah wujud dan akan dikemas kini.</b><br>${s.baharu} murid baharu, ${s.tukar} perubahan unit, ${s.hilang} murid tiada dalam fail dan akan ditandakan pindah. Pertukaran yang sudah disahkan PK Ko dikekalkan.</div>`:''}`)}
B.praGP=x=>{const tak=[...new Set(x.L.filter(a=>!cariUnit(a.k,a.u)).map(a=>a.u))],W=Object.keys(S.warga),G=[...new Set(x.L.map(a=>a.n))],lu=W.length?G.filter(n=>!BACA.padan(n,W)):[];
  return['Pratonton guru penasihat',`<p class="sub">${esc(x.nama)}</p><p>${x.L.length} lantikan untuk ${G.length} guru. Senarai ini menggantikan semua lantikan sesi ${S.sesi}.</p>${tak.length?`<p class="nota"><b>Unit baharu akan ditambah:</b> ${tak.map(u=>esc(nU(u))).join(', ')}</p>`:''}${lu.length?`<p class="nota"><b>Tiada dalam pangkalan data guru:</b> ${lu.map(n=>esc(tc(n))).join(', ')}</p>`:''}<button class="btn p" data-a="simpanGP">Ganti senarai guru penasihat</button>`]};
B.praWarga=x=>{const N=Object.keys(x.w),c=p=>N.filter(n=>perananJ(x.w[n].j)===p),lu=Object.keys(senaraiGuru()).filter(g=>!BACA.padan(g,N));
  return['Pratonton pangkalan data guru',`<p class="sub">${esc(x.nama)}</p><p>${N.length} nama. Hanya nama, bidang dan jawatan disimpan. Kata laluan, nombor telefon dan e-mel tidak diambil.</p>${baris2('Pengetua',esc(c('pengetua').map(tc).join(', ')||'Tiada'))}${baris2('PK Kokurikulum',esc(c('pkko').map(tc).join(', ')||'Tiada'))}${lu.length?`<p class="nota"><b>Guru penasihat yang tiada dalam fail ini:</b> ${lu.map(n=>esc(tc(n))).join(', ')}</p>`:''}<button class="btn p" data-a="simpanWarga">Simpan pangkalan data guru</button>`]};
B.praTkw=x=>{const K=x.senarai.filter(a=>a.j!=='cuti').length,lama=S.tkw[x.tahun];let b='';
  return[`Pratonton takwim ${x.tahun}`,`<p class="sub">${esc(x.nama)}</p><p>${K} aktiviti ${x.lajur?'daripada lajur KOKURIKULUM':'kokurikulum'}. Nyahtanda yang tidak diperlukan.</p>${x.senarai.length>K?`<label class="cek"><input type="checkbox" id="tcuti"><span>Sertakan juga ${x.senarai.length-K} tempoh cuti sekolah</span></label>`:''}${lama?`<p class="nota">Takwim ${x.tahun} yang ada (${lama.n} acara) akan diganti. Aktiviti tambahan dikekalkan, begitu juga tundaan bagi acara yang tarikh asal dan tajuknya tidak berubah.</p>`:''}<button class="btn p" data-a="simpanTkw">Simpan takwim ${x.tahun}</button><div>${x.senarai.map((a,i)=>{const d=dari(a.d),h=BLN[d.getMonth()]+' '+d.getFullYear(),j=h!==b?`<h3 style="margin-top:18px">${b=h}</h3>`:'';return j+`<label class="cek baris" style="grid-template-columns:24px 62px minmax(0,1fr)"><input type="checkbox" class="tk1${a.j==='cuti'?' ct':''}" value="${i}"${a.j==='cuti'?'':' checked'}><span class="num sub">${d.getDate()}${a.h?'–'+dari(a.h).getDate():''} ${BLN[d.getMonth()].slice(0,3)}</span><span class="${a.j==='cuti'?'sub':''}">${esc(jd(a))}</span></label>`}).join('')}</div>`]};
B.mak=id=>{const m=S.umum[id];if(!m)return['Makluman','<p>Makluman ini telah dipadam.</p>'];return['Makluman',`<div><p style="font-size:22px;font-weight:650;line-height:1.25">${esc(m.t)}</p><p class="sub kecil" style="margin-top:4px">${tk(m.pada)}${m.oleh?' · '+esc(tc(m.oleh)):''}${m.penting?' · Penting':''}</p></div><p style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px">${esc(m.c)}</p>${/^https:\/\//.test(m.l||'')?`<p><a href="${esc(m.l)}" target="_blank" rel="noopener" style="color:var(--acc);overflow-wrap:anywhere">${esc(m.l)}</a></p>`:''}${S.pemilik&&U.buka?`<div class="aksi"><button class="btn" data-a="makUbah" data-x="${esc(id)}">Ubah</button><button class="btn" data-a="makPadam" data-x="${esc(id)}">Padam</button></div>`:''}`]};
B.makSemua=()=>['Semua makluman',makAktif().map(barisMak).join('')];
B.makUbah=id=>{const m=S.umum[id]||{};return[id?'Ubah makluman':'Tulis makluman',`<label class="f">Tajuk<input id="mj" value="${esc(m.t||'')}" maxlength="140"></label><label class="f">Isi<textarea id="mc" style="min-height:160px">${esc(m.c||'')}</textarea></label><label class="f">Pautan (pilihan)<input id="mlk" type="url" placeholder="https://" value="${esc(m.l||'')}"></label><div class="dua"><label class="f">Papar mulai (pilihan)<input id="md" type="date" value="${esc(m.d||'')}"></label><label class="f">Papar hingga (pilihan)<input id="mh" type="date" value="${esc(m.h||'')}"></label></div><label class="cek"><input type="checkbox" id="mp"${m.penting?' checked':''}><span>Tandakan penting dan letak paling atas</span></label><p class="ralat" id="fe" hidden></p><button class="btn p" data-a="simpanMak" data-x="${esc(id||'')}">${id?'Simpan makluman':'Paparkan kepada guru'}</button>`]};
/* Logo unit: dikecilkan kepada 256 px dan dipusatkan; SVG dihantar terus */
const JENIS_IK='image/png,image/jpeg,image/webp,image/svg+xml',kIk=(k,u)=>k+'-'+BACA.ku(u).toLowerCase();
async function kecilIkon(f){if(f.type==='image/svg+xml')return f;const g=await createImageBitmap(f),s=Math.min(1,256/Math.max(g.width,g.height)),w=Math.max(1,Math.round(g.width*s)),h=Math.max(1,Math.round(g.height*s)),t=Math.max(w,h),c=document.createElement('canvas');c.width=c.height=t;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(g,(t-w)/2,(t-h)/2,w,h);return new Promise((o,e)=>c.toBlob(b=>b?o(b):e(new Error('kosong')),'image/png'))}
function padanIkon(nama){const n=BACA.ku(nama.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').replace(/\b(LOGO|IKON|ICON|SSEMJ)\b/gi,' '));if(!n)return null;const al=Object.entries(ALIAS).find(([z])=>z===n)?.[1];let b=null;for(const k of KB3)for(const u of S.unit[k]||[]){const v=BACA.ku(u),p=v.replace(/^(KELAB|PERSATUAN)/,'');const s=v===n||al===u?3:p===n?2:n.length>3&&(v.includes(n)||n.includes(p))?1:0;if(s&&(!b||s>b.s||s===b.s&&b.s>1&&0))b={k,u,s,dua:false};else if(s&&b&&s===b.s&&b.u!==u)b.dua=true}return b&&!b.dua?b:null}
async function naikIkon(L,tak=[]){const as=await self.claude?.use('assets').catch(()=>null);if(!as)return toast('Muat naik gambar tidak tersedia pada paparan ini.');const peta={...S.ikon},lama=[],baru=[],gagal=[];let n=0;const m=t=>isi('ikM',esc(t));
  for(const {f,k,u} of L){m(`Memuat naik ${++n} daripada ${L.length}: ${nU(u)}…`);try{if(f.size>10e6)throw new Error('besar');const r=await as.upload(await kecilIkon(f)),q=kIk(k,u);if(peta[q])lama.push(peta[q]);peta[q]=r.id;baru.push(r.id)}catch(e){console.warn(e);gagal.push(nU(u))}}
  if(baru.length){if(await tulis(()=>db.doc('rujukan/ikon').set({peta}),baru.length===1?'Logo unit disimpan.':baru.length+' logo unit disimpan.'))lama.forEach(i=>as.delete(i).catch(()=>{}));else{baru.forEach(i=>as.delete(i).catch(()=>{}));return m('')}}
  m([gagal.length?'Tidak dapat dibaca: '+gagal.join(', ')+'. Guna PNG, JPG, WebP atau SVG di bawah 10 MB.':'',tak.length?`Tidak sepadan dengan mana-mana unit: ${tak.join(', ')}. Muat naik terus pada kad unitnya.`:''].filter(Boolean).join(' '))}
document.addEventListener('change',e=>{const t=e.target;if(t.classList?.contains('ikF')){const f=t.files[0],[k,u]=t.dataset.x.split('|');t.value='';if(f)naikIkon([{f,k,u}])}else if(t.id==='ikB'){const P=new Map(),tak=[];for(const f of t.files){const p=padanIkon(f.name);if(p)P.set(kIk(p.k,p.u),{f,...p});else tak.push(f.name)}t.value='';naikIkon([...P.values()],tak)}});
async function naikImej(inp){const f=inp.files[0],k=inp.id==='alogo'?'logo':'gambar';inp.value='';if(!f)return;const as=await self.claude?.use('assets').catch(()=>null);if(!as)return toast('Muat naik gambar tidak tersedia pada paparan ini.');
  let b;try{const g=await createImageBitmap(f),mx=k==='logo'?512:1800,s=Math.min(1,mx/Math.max(g.width,g.height)),c=document.createElement('canvas');c.width=Math.round(g.width*s);c.height=Math.round(g.height*s);c.getContext('2d').drawImage(g,0,0,c.width,c.height);b=await new Promise(o=>c.toBlob(o,k==='logo'?'image/png':'image/jpeg',.86))}catch{return toast('Gambar ini tidak dapat dibaca. Guna PNG atau JPG.')}
  const lama=S.tetap[k];if(await tulis(async()=>{const r=await as.upload(b);await db.doc('rujukan/tetapan').set({...S.tetap,[k]:r.id})},k==='logo'?'Logo ditukar.':'Gambar dashboard ditukar.')&&lama)as.delete(lama).catch(()=>{});}
Object.assign(A,{
at:x=>{U.at=x;pergi('admin')},
async ikBuang(x){const [k,u]=x.split('|'),peta={...S.ikon},l=peta[kIk(k,u)];delete peta[kIk(k,u)];if(await tulis(()=>db.doc('rujukan/ikon').set({peta}),'Ikon asal digunakan semula.')&&l){const as=await self.claude?.use('assets').catch(()=>null);as?.delete(l).catch(()=>{})}},kunciSemula:()=>{U.buka=false;pergi('admin')},pautan:()=>bacaPautan(),
mak:x=>buka('mak',x),makSemua:()=>buka('makSemua'),makBaru:()=>buka('makUbah',''),makUbah:x=>buka('makUbah',x),
async simpanMak(x){const m={t:val('mj'),c:val('mc'),l:val('mlk'),d:val('md'),h:val('mh'),penting:$('#mp').checked,pada:S.umum[x]?.pada||new Date().toISOString(),oleh:sayaP()?.nama||''};if(!m.t||!m.c)return salah('Isi tajuk dan isi makluman.');if(m.l&&!/^https:\/\//.test(m.l))return salah('Pautan mesti bermula dengan https://');if(m.d&&m.h&&m.h<m.d)return salah('Tarikh tamat mesti selepas tarikh mula.');
  if(await tulis(()=>(x?db.doc('pengumuman/'+x):db.collection('pengumuman').doc()).set(m),x?'Makluman dikemas kini.':'Makluman kini terpapar di dashboard.'))tutup()},
makPadam:x=>buka('sahkan',{t:'Padam makluman?',m:'Makluman ini akan hilang daripada dashboard semua pengguna.',b:'Padam makluman',f:()=>tulis(()=>db.doc('pengumuman/'+x).delete(),'Makluman dipadam.')}),
aktifkan:x=>buka('sahkan',{t:`Aktifkan sesi ${x}?`,m:`Dashboard semua pengguna akan memaparkan murid, unit dan guru penasihat sesi ${x}. Sesi ${S.sesi} kekal sebagai arkib.`,b:'Jadikan aktif',f:()=>tulis(()=>db.doc('rujukan/sesi').set({aktif:+x,senarai:S.sesiL}),`Sesi ${x} kini aktif.`)}),
lihatTkw:x=>{U.bln=x+'-'+(hariIni().slice(0,4)===x?hariIni().slice(5,7):'01');A.ke('aktiviti')},
async simpanDB(){const x=D.x,y=x.y;if(!(y>=2020&&y<2050))return salah('Isi tahun sesi yang betul.');const akt=$('#pa').checked,bawa=$('#pc').checked;$$('.peta',dlg).forEach(s=>x.peta[s.dataset.k]=s.value||s.dataset.k.split('|').slice(1).join('|'));
  const [o,st]=susunMurid(x,bawa),unit={},ada=S.sesiL.includes(y);KK.forEach(k=>unit[k]=[...new Set([...(S.unit[k]||[]),...Object.values(o).map(m=>m[k]).filter(Boolean)])].sort());
  const ok=await tulis(async()=>{for(const t of T5){const s={};for(const [i,m] of Object.entries(o))if(m.t===t){const {t:_,...z}=m;s[i]=z}await db.doc(pM(t,y)).set({ting:t,senarai:s})}
    await db.doc(pR('unit',y)).set({unit,sesi:y});if(!ada)await db.doc(pR('guru',y)).set({lantikan:S.guru});
    await db.doc('rujukan/sesi').set({aktif:akt?y:S.sesi,senarai:[...new Set([...S.sesiL,y])]})},`Sesi ${y} disimpan dengan ${st.jum} murid.`);
  if(ok)tutup()},
async simpanGP(){const g={},unit={};KK.forEach(k=>unit[k]=[...(S.unit[k]||[])]);for(const a of D.x.L){const u=cariUnit(a.k,a.u)||a.u;if(!unit[a.k].includes(u))unit[a.k].push(u);(g[a.k+'|'+u]??={})[a.n]=a.j}
  if(await tulis(async()=>{await db.doc(pR('unit')).set({unit,sesi:S.sesi});await db.doc(pR('guru')).set({lantikan:g})},'Senarai guru penasihat diganti.'))tutup()},
async simpanWarga(){if(await tulis(()=>db.doc('rujukan/warga').set({senarai:D.x.w}),'Pangkalan data guru disimpan.'))tutup()},
async simpanTkw(){const x=D.x,s={};$$('.tk1:checked',dlg).forEach(e=>{const a=x.senarai[+e.value];s[BACA.idAcara(a)]=a});if(!Object.keys(s).length)return toast('Tandakan sekurang-kurangnya satu acara.');
  if(await tulis(()=>db.doc('rujukan/'+(S.tkw[x.tahun]?.k||'takwim-'+x.tahun)).set({tahun:x.tahun,senarai:s,pada:new Date().toISOString(),sumber:x.nama}),`Takwim ${x.tahun} dijana semula.`))tutup()},
async simpanTeks(){const n=val('tn');if(!n)return toast('Isi nama sekolah.');const vd=$('#tv')?val('tv'):S.tetap.video||'';if($('#tv')&&vd&&!sahV(vd))return toast('Pautan video mesti daripada Google Drive atau YouTube.');await tulis(()=>db.doc('rujukan/tetapan').set({...S.tetap,video:vd===VIDEO?'':vd,nama:n,tajuk:val('tt'),moto:val('tm')}),'Teks dashboard disimpan.')},
logKeluar:()=>WEB?.keluar(),
asal:x=>tulis(()=>db.doc('rujukan/tetapan').set({...S.tetap,[x]:''}),'Imej asal digunakan semula.'),
async tukarKunci(){const a=$('#k1').value;if(a.length<8)return toast('Kata laluan perlu sekurang-kurangnya 8 aksara.');if(a!==$('#k2').value)return toast('Dua kata laluan itu tidak sama.');
  await tulis(async()=>{if(WEB)return WEB.tukarLaluan(a);const garam=hex(crypto.getRandomValues(new Uint8Array(16))),iter=210000;await db.doc('rahsia/admin').set({garam,iter,hash:await terbit(a,garam,iter)})},'Kata laluan admin ditukar.');$('#k1').value=$('#k2').value=''}
});
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='tcuti')return $$('.ct',dlg).forEach(c=>c.checked=t.checked);if(D?.jenis!=='praMurid')return;const x=D.x;if(t.id==='py'){x.y=+t.value;x.lama=await muridSesi(x.y);if(D?.x===x)lukisPra()}else if(t.id==='pc')lukisPra();else if(t.classList.contains('peta')){x.peta[t.dataset.k]=t.value;lukisPra()}});

/* ---------- Buku Laporan Aktiviti Kokurikulum (BLAK) ---------- */
const KB3=['ub','kp','sp'],GARIS='_'.repeat(172),HIJAU_='92D050',MERAH_='FF0000';
const AJK=['Pengerusi','Naib Pengerusi','Setiausaha','Pen. Setiausaha','Bendahari','Pen. Bendahari','AJK Tingkatan 5','AJK Tingkatan 4','AJK Tingkatan 3','AJK Tingkatan 2','AJK Tingkatan 1'];
const KBAT=[['tema','Tema'],['tajuk','Tajuk'],['masalah','Masalah'],['alt','Cadangan / alternatif'],['selesai','Cadangan penyelesaian'],['lapor','Laporan & persembahan']];
const ULAS=['Memuaskan','Baik, teruskan usaha murni cikgu','Ambil berat tentang kehadiran ahli','Tahniah! Teruskan kecemerlangan unit','Pelbagai aktiviti yang menarik','Syabas! Kejayaan yang membanggakan'];
const thnBuku=()=>U.by||=Math.max(S.sesi,...Object.keys(S.tkw).map(Number));
const kB=(k,u)=>k+'-'+BACA.ku(u).toLowerCase(), idB=(k,u,y=thnBuku())=>y+'-'+kB(k,u);
const bolehBuku=(k,u)=>S.pemilik||peranan()==='pkko'||!!(sayaP()?.guru&&(S.guru[k+'|'+u]||{})[sayaP().guru]);
const unitSaya=()=>{const g=sayaP()?.guru;return g?KB3.flatMap(k=>(S.unit[k]||[]).filter(u=>(S.guru[k+'|'+u]||{})[g]).map(u=>[k,u])):[]};
/* Tarikh perjumpaan datang daripada kalendar, jadi tundaan PK Ko terus masuk ke dalam buku */
function jumpa(k,y){const o={};for(const a of semuaAkt()){const m=/^Perjumpaan Kokurikulum Bil (\d+)\/(20\d\d)/i.exec(a.t);if(m&&+m[2]===y&&(a.k===k||!a.k&&+m[1]===1))o[+m[1]]??=a.d}const n=Math.max(12,...Object.keys(o).map(Number));return Array.from({length:n},(_,i)=>({n:i+1,d:o[i+1]||''}))}
const rancangan=(b,k,y)=>jumpa(k,y).map((j,i)=>{const r=b?.ranc?.[i]||{};return{n:j.n,akt:r.akt||(j.n===1?'Mesyuarat Agung Tahunan':''),d:r.d||j.d,guru:r.guru||''}});
const ahliBuku=(k,u,y)=>susun(ahli(k,u)).filter(([,m])=>S.sesi>=y||m.t<5);
const minitSiap=b=>!!(b?.minit?.d&&b.minit.tmp), cartaIsi=b=>(b?.minit?.a||[]).filter(Boolean).length, cartaSiap=b=>!!(b?.minit?.a?.[0]&&b.minit.a[2]&&b.minit.a[4]);
/* Senarai guru penasihat untuk buku dan fail; ketua boleh ditukar bagi tahun itu dalam Carta organisasi */
const penasihatB=(id,k,u)=>{const G=penasihat(k,u),q=S.buku[id]?.ketua;return q&&G.some(g=>g[0]===q)?G.map(([n,j])=>[n,n===q?1:j===1?3:j]).sort((x,y)=>x[1]-y[1]):G};
const ketuaU=(id,k,u)=>penasihatB(id,k,u).find(g=>g[1]===1)?.[0]||'';
const kbatSiap=b=>[1,2].filter(i=>b?.kbat?.[i]?.tajuk).length;
const ulasan=(id,n)=>{let r=null;for(const [u,L] of Object.entries(S.ulas)){const x=L[id+'__'+n];if(x&&S.per[u]&&tempoh(S.per[u],x.pada||'')&&(!r||x.pada>r.pada))r=x}return r};
const pdk=d=>{if(!d)return'';const x=dari(d);return x.getDate()+'/'+(x.getMonth()+1)}, atas=s=>String(s||'').toUpperCase();
/* Disemak oleh: guru penasihat unit yang dipilih. Laporan lama guna nama pengisi hanya jika dia guru penasihat unit itu. */
const semakOleh=(l,k,u)=>l?.semak??(l?.oleh&&penasihat(k,u).find(g=>tanpaG(g[0])===tanpaG(l.oleh))?.[0]||'');
function konteks(id,k,u,y,laps){
  const b=S.buku[id]||{},R=rancangan(b,k,y),N=R.length,G=penasihatB(id,k,u).map(x=>x[0]),mn=b.minit||{},a=mn.a||[],L=Object.entries(laps).map(([n,l])=>[+n,l]).sort((p,q)=>p[0]-q[0]),siap=L.length;
  const nama=new Set(S.sesi===y?ahliBuku(k,u,y).map(x=>x[1].n):[]);L.forEach(([,l])=>Object.keys(l.hadir||{}).forEach(n=>nama.add(n)));
  const isiB=(A,min,f)=>{const o=A.map(f);while(o.length<min)o.push(f(null,o.length));return o},ld=n=>laps[n]?.d||R[n-1].d,h=hariIni(),lalu=R.filter(r=>r.d&&r.d<=h).length;
  const st=(ok,t)=>[ok?HIJAU_:MERAH_,t],s={2:st(R.every(r=>r.akt),R.every(r=>r.akt)?'Lengkap':'Belum dikemaskini'),3:st(siap&&siap>=lalu,`${siap}/${N} perjumpaan`),4:st(siap&&siap>=lalu,`${siap}/${N} perjumpaan`),5:st(minitSiap(b)&&cartaSiap(b),minitSiap(b)&&cartaSiap(b)?'Lengkap':'Tidak lengkap'),6:st(kbatSiap(b)===2,`${kbatSiap(b)}/2 laporan`),7:st(siap&&siap>=lalu,`${siap}/${N} laporan`)};
  const gs=G.length?'SEMUA GURU PENASIHAT':'',nm=u.replace(/ \(.*\)$/,''),pk=(pkko()?.[1].nama||jwt('pkko')||'').toUpperCase(),c={
    thn:y,unit:nm,jenis:{ub:'UNIT',kp:/^PERSATUAN/.test(u)?'PERSATUAN':'KELAB',sp:'UNIT'}[k],sekolah:atas(sekolah()),ketua:G[0]||'GURU PENASIHAT',pk,stu:atas(a[2]),nk:N,kw:Math.floor(6670/N),
    ranc:isiB(R,14,r=>r?{bil:r.n,akt:r.akt,tkh:r.d?tk(r.d):'',guru:r.guru||(r.akt?gs:'')}:{bil:'',akt:'',tkh:'',guru:''}),kol:R.map(r=>({n:r.n,d:pdk(ld(r.n))})),
    hg:isiB(G,8,(g,i)=>({bil:i===undefined?'':(g?G.indexOf(g):i)+1,nama:g||'',sel:R.map(r=>{const l=laps[r.n];return!g||!l?'':(l.guru||{})[g]===undefined?'':(l.guru[g]===''?'/':'X')})})),
    ha:isiB([...nama],20,(n,i)=>({bil:(n?[...nama].indexOf(n):i)+1,nama:n||'',sel:R.map(r=>{const v=n&&laps[r.n]?.hadir?.[n];return v===1?'/':v===0?'X':''})})),
    mTkh:mn.d?atas(tk(mn.d)):'',mTmp:mn.tmp||'',mMasa:mn.masa||'',mAlu:mn.alu||'',mYuran:mn.yuran||'',mAkt:R.filter(r=>r.akt).length>1?R.filter(r=>r.akt).map(r=>`${r.n}. ${r.akt}`).join('\n'):'',mLain:mn.lain||'',mTamat:mn.tamat||'........'};
  AJK.forEach((_,i)=>c['a'+i]=atas(a[i]));for(const i in s){c['c'+i]=s[i][0];c['s'+i]=s[i][1]}
  for(const i of[1,2]){const q=b.kbat?.[i]||{};KBAT.forEach(([f])=>c['k'+i+f]=q[f]||'');c['k'+i+'bil']=q.bil||'';c['k'+i+'tkh']=pdk(q.d);c['k'+i+'kum']=q.jenis==='kumpulan'?'/':'';c['k'+i+'ind']=q.jenis==='individu'?'/':''}
  c.lap=R.map(r=>{const l=laps[r.n]||{},hd=Object.values(l.hadir||{}),ada=hd.filter(v=>v===1).length,ul=ulasan(id,r.n),pr=[],hadir=Object.entries(l.guru||{}).filter(x=>x[1]==='').map(x=>x[0]),tak=Object.entries(l.guru||{}).filter(x=>x[1]!=='');
    for(let i=0;i<Math.max(4,Math.ceil(hadir.length/2));i++)pr.push({x:hadir[i*2]||'',y:hadir[i*2+1]||''});
    const o={n:r.n,tarikh:l.d||r.d?tk(l.d||r.d):'',masa:l.masa||'',tempat:l.tempat||'',gh:pr,gt:isiB(tak,2,t=>({x:t?t[0]:'',y:t?t[1]:''})),h:hd.length?ada:'       ',j:hd.length||'       ',p:hd.length?`${ada}/${hd.length} × 100 = ${Math.round(ada/hd.length*1000)/10} %`:'      /      × 100 =        %',tajuk:l.tajuk?'Tajuk : '+l.tajuk:GARIS,obj:l.obj||GARIS,lap:l.lap||GARIS,pik:l.pik||GARIS,stuN:a[2]&&l.d?'\n'+atas(a[2]):'',gpN:semakOleh(l,k,u)?'\n'+tanpaG(semakOleh(l,k,u)):'',pkN:ul?`\n${atas(ul.nama)}\nDisahkan ${pdk(iso(new Date(ul.pada)))}/${new Date(ul.pada).getFullYear()}`:''};
    ULAS.forEach((_,i)=>o['u'+(i+1)]=ul?.u?.[i]?'/':'');return o});
  return c;
}
const namaFail=(u,y,j='buku')=>`${j==='fail'?'FAIL PENGURUSAN':'BUKU LAPORAN AKTIVITI'} KOKURIKULUM ${y} - ${u.replace(/[^\p{L}\d ]/gu,'').trim()}.docx`;
const lapBuku=async id=>id===U.bk?.id?S.lap:obj(await db.collection(`buku/${id}/laporan`).get());
const jana=async(id,k,u,y,j='buku')=>j==='fail'?BLAK.docx(konteksF(id,k,u,y),'fail'):BLAK.docx(konteks(id,k,u,y,await lapBuku(id)));

/* ---------- Fail Pengurusan Kokurikulum ---------- */
const JD=['buku','fail'],JN={buku:'Buku',fail:'Fail pengurusan'},TITIK='........................',SKP='SSEMJ.600-3/1/1(1)';
const tanpaG=s=>atas(s).replace(/^(EN|PN|PUAN|ENCIK|CIK|TN|TUAN|DR)\.? +/,''),barisT=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const hariKerja=(d,n)=>{const x=dari(d),l=n<0?-1:1;for(let i=Math.abs(n);i;){x.setDate(x.getDate()+l);if(x.getDay()%6)i--}return iso(x)};
const TSURAT=[['d1','Permohonan penubuhan',-2],['d2','Kelulusan penubuhan',-1],['d3','Permohonan pengesahan',1],['d4','Pengesahan dan pendaftaran',2],['d5','Penurunan kuasa',3]];
const OBJ0=n=>`Supaya ahli dapat menganggotai ${n} dengan lebih terpimpin dalam menimba ilmu dan kemahiran serta memupuk semangat bertanggungjawab dan disiplin diri.\nAhli-ahli ${n} akan seberapa daya berusaha untuk mencapai tahap yang paling tinggi dalam aktiviti yang diceburi terutamanya melalui pertandingan-pertandingan yang diikutinya.`;
const DIDIK0='Ceramah\nKursus Kecekapan\nKursus Kecerdasan',BANGSA=['Melayu','Cina','India','Lain-lain'];
const namaS=(k,u)=>(k==='sp'?'Kelab Sukan ':'')+nU(u);
function dataF(id,k,u,y){const b=S.buku[id]||{},f=b.fail||{},G=penasihatB(id,k,u).map(([n,j])=>[tanpaG(n),j]),dm=b.minit?.d||jumpa(k,y)[0].d,t={};TSURAT.forEach(([i,,n])=>t[i]=f[i]||(dm?hariKerja(dm,n):''));
  return{b,f,G,dm,t,png:f.png||G.find(g=>g[1]===1)?.[0]||'',pns:f.pns||G.find(g=>g[1]===2)?.[0]||'',stu:f.stu||'',obj:f.obj||OBJ0(namaS(k,u)),u1:f.u1||'',u2:f.u2||'',u3:f.u3??DIDIK0,en:f.en||{}}}
const jumEn=x=>(x||[]).reduce((p,v)=>p+(+v||0),0);
function semakF(id,k,u,y){const x=dataF(id,k,u,y),{b,f,G}=x,a=b.minit?.a||[],R=rancangan(b,k,y),A=S.sesi===y?ahliBuku(k,u,y).length:0,n=R.filter(r=>r.akt).length,st=(ok,t)=>({ok:!!ok,t}),kur=(...L)=>{const m=L.filter(z=>!z[0]).map(z=>z[1]);return st(!m.length,m.length?'Belum ada '+m.join(', '):'Lengkap')};
  return[['Takwim kokurikulum',st(semuaAkt().some(e=>e.d.startsWith(y)),'Daripada kalendar DKS')],['Prosedur tetap penubuhan',st(1,'Tiada pindaan')],['Perlembagaan',kur([f.no,'no. pendaftaran'],[x.png,'pengerusi'],[x.pns,'guru penasihat'],[b.minit?.yuran,'yuran']),'f1'],['Surat penubuhan',kur([f.no,'no. pendaftaran'],[x.stu,'setiausaha'],[b.minit?.tmp,'minit mesyuarat agung']),'f1'],['Senarai aktiviti utama',kur([x.u1,'program'],[x.u2,'aktiviti']),'f2'],['Senarai ahli '+y,st(A,A?A+' ahli':'Senarai murid '+y+' belum dimuat naik')],['Senarai guru penasihat '+y,st(G.length,G.length?G.length+' guru':'Tiada guru direkodkan')],['Surat penurunan kuasa',kur([f.no,'no. pendaftaran'],[a[0],'nama pengerusi murid']),'carta'],['Rancangan aktiviti '+y,st(n===R.length,n+' daripada '+R.length+' aktiviti dirancang'),'ranc'],['Struktur organisasi',kur([G.some(g=>g[1]===1),'ketua guru penasihat'],[cartaSiap(b),'jawatankuasa murid'],[Object.values(x.en).some(jumEn),'enrolmen']),'carta']]}
function warnaA(e){const t=atas(e.t);if(/PERHIMPUNAN/.test(t)){for(const [r,w,p] of[[/KRS|REMAJA/,'385623',1],[/BSMM|PBSM|SABIT/,'FF0000',1],[/PENGAKAP/,'62C0D6'],[/PPIM?\b|PUTERI/,'FF74ED'],[/KASPA|PERTAHANAN/,'ED7D31',1]])if(r.test(t))return[w,p?'FFFFFF':'000000']}
  return[/^CUTI|\bCUTI (UMUM|SEMPENA|PENGGAL)/.test(t)?'BFBFBF':/MSSD|MSSJ|KEJOHANAN/.test(t)?'FFC000':{ub:'92D050',sp:'FFFF00',rs:'FFFF00',kp:'BDD6EE'}[e.k]||'FFFFFF','000000']}
function konteksF(id,k,u,y){
  const x=dataF(id,k,u,y),{b,f,G,t,dm}=x,mn=b.minit||{},a=mn.a||[],nm=u.replace(/ \(.*\)$/,''),U_=namaS(k,u),A=ahliBuku(k,u,y).map(z=>z[1]),R=rancangan(b,k,y),gs=G.length?'SEMUA GURU PENASIHAT':'',tt=s=>s||TITIK,td=d=>d?tk(d):TITIK,pg=pengetuaN();
  const isiB=(L,min,g)=>{const o=L.map(g);while(o.length<min)o.push(g(null,o.length));return o},nom=(s,min)=>isiB(barisT(s),min,(v,i)=>({n:i+1,v:v||"................................"}));
  const c={thn:y,U:U_,UB:nm,Kel:{ub:'Unit',kp:/^PERSATUAN/.test(u)?'Persatuan':'Kelab',sp:'Sukan / Permainan'}[k],jns:{ub:'pasukan pakaian seragam',kp:/^PERSATUAN/.test(u)?'persatuan':'kelab',sp:'kelab sukan'}[k],sek:sekolah(),sekB:atas(sekolah()),no:tt(f.no),pgt:pg,png:tt(x.png),pns:tt(x.pns),pns1:tt(x.pns),stu:tt(tanpaG(x.stu)),
    yuran:mn.yuran?(/^RM/i.test(mn.yuran)?mn.yuran:'RM '+mn.yuran):'RM ............',jam:tt(mn.masa),tmp:tt(mn.tmp),dm:td(dm),D4:atas(td(t.d4)),obj:nom(x.obj,1),u1:nom(x.u1,3),u2:nom(x.u2,5),u3:nom(x.u3,1),
    ahli:isiB(S.sesi===y?A:[],40,(m,i)=>({bil:i+1,nama:m?m.n:'',kls:m?m.kls||m.t:''})),gr:isiB(G,8,(g,i)=>({bil:i+1,nama:g?g[0]:'',jwt:g?{1:'KETUA',2:'PENOLONG KETUA'}[g[1]]||'GURU PENASIHAT':''})),gs:isiB(G,5,(g,i)=>({bil:i+1,nama:g?g[0]:'',jt:g?.[1]===1?' (KETUA GURU PENASIHAT)':g?.[1]===2?' (PENOLONG KETUA)':''})),
    ranc:isiB(R,14,r=>r?{bil:r.n,akt:r.akt,tkh:r.d?tk(r.d):'',guru:r.guru||(r.akt?gs:'')}:{bil:'',akt:'',tkh:'',guru:''})};
  for(const i in t)c[i]=td(t[i]);
  AJK.forEach((_,i)=>{const n=atas(a[i]);c['a'+i]=n||(i===0||i===2?TITIK:'');const ks=mn.kls?.[i]||(n&&S.sesi===y?A.find(m=>atas(m.n)===n)?.kls:'')||'';c['k'+i]=tc(ks.replace(/^TINGKATAN /,''))||(i?'':'............');c['ja'+i]=n;c['jk'+i]=ks});
  const pr={},E=semuaAkt().filter(e=>e.d.startsWith(y+'-')).sort((p,q)=>p.d<q.d?-1:1);E.forEach(e=>(pr[+e.d.slice(5,7)]||=[]).push(e));const pn=d=>{const z=dari(d);return z.getDate()+' '+['JAN','FEB','MAC','APR','MEI','JUN','JUL','OGOS','SEP','OKT','NOV','DIS'][z.getMonth()]};
  c.bulanan=Object.entries(pr).map(([m,L])=>({bulan:atas(BLN[m-1]),acara:L.map(e=>{const [w,tw]=warnaA(e);return{m:pn(e.d),a:e.h&&e.h!==e.d?pn(e.h):'',h:atas(HARI[dari(e.d).getDay()]),t:atas(e.t),w,tw}})}));
  const ada=Object.values(x.en).some(jumEn),J=Array(11).fill(0);for(let i=0;i<5;i++){const v=[...Array(8)].map((_,j)=>+(x.en['t'+(i+1)]?.[j])||0),l=v[0]+v[2]+v[4]+v[6],p=v[1]+v[3]+v[5]+v[7];[...v,l,p,l+p].forEach((n,j)=>{J[j]+=n;c[`e${i}_${j}`]=ada?n:''})}J.forEach((n,j)=>c['e5_'+j]=ada?n:'');
  semakF(id,k,u,y).forEach(([,s],i)=>{c['c'+(i+1)]=s.ok?HIJAU_:MERAH_;c['s'+(i+1)]=s.t});
  return c;
}
const pengetuaN=()=>tanpaG(jwt('pengetua')||TITIK);

function pilihBuku(k,u){const id=idB(k,u);U.bk={id,k,u};subs.lap?.();S.lap={};S.lapSedia=false;subs.lap=db.collection(`buku/${id}/laporan`).onSnapshot(s=>{S.lap=obj(s);S.lapSedia=true;segar()},gagal)}
const kD=(id,j)=>j==='fail'?id+'__fail':id,ubahB=(b,j)=>j==='fail'?b?.diubahF:b?.diubah;
const belumDrive=(id,j='buku')=>{const u=ubahB(S.buku[id],j),d=S.bdrive[kD(id,j)];return!!u&&(!d?.pada||d.pada<u)};
/* Salinan yang dibuat dengan templat lama ditawarkan melalui butang, tidak diganti sendiri */
const VT={buku:1,fail:2},lamaT=(id,j)=>{const d=S.bdrive[kD(id,j)];return!!d&&(d.v||1)<VT[j]};
const tunggakan=(y,semua)=>semuaBuku(y).filter(b=>b.f).flatMap(b=>JD.filter(j=>belumDrive(b.id,j)||semua&&lamaT(b.id,j)).map(j=>({...b,j})));
const semuaBuku=(y=thnBuku())=>KB3.flatMap(k=>(S.unit[k]||[]).map(u=>({k,u,id:idB(k,u,y),y,f:y===S.folderT?S.folder[kB(k,u)]:null})));

V.buku={rangka:()=>`<div class="pad"><div id="bkH"></div><div id="bkI"></div></div>`,
isi(){
  const y=thnBuku(),sy=unitSaya();
  if(S.pemilik&&adaDrive()&&!fSudah)semakFolder(true);
  if(!U.bk){
    U.bkK??=sy.length?'saya':'ub';const L=U.bkK==='saya'?sy.map(([k,u])=>({k,u,id:idB(k,u)})):semuaBuku().filter(b=>b.k===U.bkK),tg=S.pemilik?tunggakan(y,true):[],Y=[...new Set([...S.sesiL,...Object.keys(S.tkw).map(Number)])].sort();
    isi('bkH',`<div class="tajuk"><h1>Buku &amp; fail ${y}</h1><span class="aksi">${Y.length>1?`<select id="by" aria-label="Tahun buku" style="width:auto">${Y.map(v=>`<option${v===y?' selected':''}>${v}</option>`).join('')}</select>`:''}${S.pemilik&&adaDrive()&&tg.length?`<button class="btn p" data-a="driveSemua">Kemas kini ${tg.length} dokumen dalam Drive</button>`:''}${S.pemilik&&adaDrive()?'<button class="btn" data-a="semakF">Semak folder Drive</button>':''}</span></div>${S.pemilik&&S.fBaru.length?`<div class="nota" style="margin-bottom:16px"><b>Folder baharu dijumpai dalam Drive</b>${S.fBaru.map(f=>`<div class="baris" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(f.n)}<span class="sub kecil" style="display:block">${esc(KAT[f.k])}${padanF(f)?' · padan dengan '+esc(nU(padanF(f))):' · unit baharu'}</span></span><span class="aksi"><button class="btn p" data-a="folder" data-x="${esc(f.id)}">Sambungkan</button><button class="btn" data-a="abaiF" data-x="${esc(f.id)}">Abaikan</button></span></div>`).join('')}</div>`:''}<div class="seg kat" role="group">${[...(sy.length?['saya']:[]),...KB3].map(k=>`<button data-a="bkK" data-x="${k}" aria-pressed="${U.bkK===k}">${k==='saya'?ic('guru')+'Unit saya':IKON.svg(k)+KAT[k].replace('&','&amp;')}</button>`).join('')}</div>`);
    isi('bkI',`<div style="margin-top:12px">${L.map(b=>{const d=S.buku[b.id]||{},N=jumpa(b.k,y).length,n=Object.keys(d.siap||{}).length;return`<button class="baris bk1" data-a="buku" data-x="${esc(b.k+'|'+b.u)}"><span class="hu">${lencana(b.u,b.k)}<b style="font-weight:600">${esc(nU(b.u))}</b></span><span class="kecil sub">Rancangan ${rancangan(d,b.k,y).filter(r=>r.akt).length}/${N} · Minit ${minitSiap(d)?'siap':'belum'} · KBAT ${kbatSiap(d)}/2 · Fail ${semakF(b.id,b.k,b.u,y).filter(x=>x[1].ok).length}/10</span><span class="lj"><i><u style="width:${n/N*100}%"></u></i><b class="num">${n}/${N}</b></span></button>`}).join('')||'<p class="kosong">Tiada unit.</p>'}</div>`);return}
  const {id,k,u}=U.bk,b=S.buku[id]||{},R=rancangan(b,k,y),e=bolehBuku(k,u),f=y===S.folderT?S.folder[kB(k,u)]:null,J=U.bkT||='buku',d=S.bdrive[kD(id,J)],h=hariIni(),G=penasihat(k,u);
  isi('bkH',`<div class="tajuk"><div><button class="btn t" style="padding-left:0" data-a="bukuSemua">${ic('kiri')}Semua unit</button><div class="hu" style="gap:14px">${lencana(u,k,'bs')}<h1>${esc(nU(u))}</h1></div><p class="sub" style="margin-top:8px">${J==='fail'?'Fail pengurusan':'Buku laporan'} ${y} · ${G.length?(ketuaU(id,k,u)?'Ketua: '+esc(tc(ketuaU(id,k,u)))+' · ':'')+G.length+' guru penasihat':'Tiada guru penasihat direkodkan'}</p></div><div class="aksi"><button class="btn p" data-a="lihat">${ic('buku')}Lihat ${J}</button><button class="btn" data-a="muatBuku">${ic('turun')}Muat turun ${J}</button>${(S.pemilik||WEB&&e)&&f&&adaDrive()?`<button class="btn" data-a="keDrive" data-x="${esc(k+'|'+u)}">Simpan ke Drive</button>`:''}${f?`<a class="btn" style="text-decoration:none;color:inherit" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/${esc(f.fid)}">Folder ${y}</a>`:''}</div></div>${f?`<p class="sub kecil" style="margin:-6px 0 14px">${d?`Salinan Drive dikemas kini ${tm(d.pada)}${belumDrive(id,J)?'. Ada data baharu yang belum masuk ke Drive'+(WEB?'; ia disimpan sendiri dalam seminit selagi DKS terbuka':''):''}.`:'Belum disimpan ke Drive.'}</p>`:'<p class="nota" style="margin-bottom:16px">Unit ini belum ada folder dalam Google Drive. Buku dan fail masih boleh diisi dan dimuat turun.</p>'}${S.sesi!==y?`<p class="nota" style="margin-bottom:16px">Senarai murid ${y} belum dimuat naik. Untuk sementara, borang kehadiran menggunakan ahli sesi ${S.sesi} (Tingkatan 1 hingga 4).</p>`:''}${seg('bkT',[['buku','Buku laporan'],['fail','Fail pengurusan']],J)}`);
  const bh=(a,x,t,s,ok)=>`<button class="baris" style="grid-template-columns:28px minmax(0,1fr)" data-a="${a}" data-x="${x}"><span class="bul ${ok?'ok':''}">${ok?ic('ok'):''}</span><span><b style="font-weight:600">${t}</b><span class="sub kecil" style="display:block">${s}</span></span></button>`;
  if(J==='fail'){const Q=semakF(id,k,u,y),F=dataF(id,k,u,y),n=Object.values(F.en).reduce((p,v)=>p+jumEn(v),0),bs=([t,s,b])=>b?bh(b,'',t,esc(s.t),s.ok):`<div class="baris" style="grid-template-columns:28px minmax(0,1fr)"><span class="bul ${s.ok?'ok':''}">${s.ok?ic('ok'):''}</span><span><b style="font-weight:600">${t}</b><span class="sub kecil" style="display:block">${esc(s.t)}</span></span></div>`;
    isi('bkI',`<div id="grid" class="gb"><section><div class="kt"><h2>Senarai semak</h2><span class="num sub">${Q.filter(x=>x[1].ok).length}/10</span></div>${Q.map(bs).join('')}<div class="kt" style="margin-top:28px"><h2>Carta organisasi</h2></div>${cartaH(id,k,u,y)}</section><section><div class="kt"><h2>Isi maklumat</h2></div>${bh('f1','','Pendaftaran dan surat',F.f.no?esc(F.f.no):'No. pendaftaran, penandatangan, tarikh surat',F.f.no&&F.stu)}${bh('f2','','Objektif dan aktiviti utama',F.u2?barisT(F.u2).length+' aktiviti utama':'Belum diisi',F.u1&&F.u2)}${bh('f3','','Enrolmen ahli',n?n+' ahli':'Belum diisi',n)}${bh('carta','','Carta organisasi',cartaIsi(b)?cartaIsi(b)+' daripada '+AJK.length+' jawatan diisi':'Boleh diisi selepas mesyuarat agung',cartaSiap(b))}${bh('minit','','Minit mesyuarat agung',minitSiap(b)?tk(b.minit.d)+', '+esc(b.minit.tmp):'Belum lengkap',minitSiap(b))}${bh('ranc','','Rancangan aktiviti',R.filter(r=>r.akt).length+' daripada '+R.length+' aktiviti dirancang',R.every(r=>r.akt))}<p class="sub kecil" style="margin-top:14px">Minit dan rancangan dikongsi dengan buku laporan, jadi isi sekali sahaja. No. IC, alamat dan telefon tidak disimpan dalam DKS; ruang itu dibiarkan kosong untuk diisi dalam fail.</p></section></div>`);return}
  isi('bkI',`<div id="grid" class="gb"><section><div class="kt"><h2>Laporan perjumpaan</h2></div>${S.lapSedia?R.map(r=>{const l=S.lap[r.n],v=Object.values(l?.hadir||{}),t=l?.d||r.d,ul=ulasan(id,r.n);return`<button class="baris bl" data-a="lapor" data-x="${r.n}"><span class="tkh"><b>${r.n}</b>Bil</span><span><b style="font-weight:600;display:block">${esc(l?.tajuk||r.akt||'Tajuk belum dirancang')}</b><span class="sub kecil">${t?HARI[dari(t).getDay()]+', '+tk(t):'Tarikh belum ditetapkan'}${v.length?` · kehadiran ${Math.round(v.filter(x=>x===1).length/v.length*100)}%`:''}</span></span><span class="tag ${ul?'a':l?'':t&&t<=h?'g':''}">${ul?'Disahkan':l?'Diisi':t&&t<=h?'Perlu diisi':'Belum tiba'}</span></button>`}).join(''):'<p class="sub">Memuatkan laporan…</p>'}</section><section><div class="kt"><h2>Kandungan buku</h2></div>${bh('ranc','','Rancangan aktiviti',R.filter(r=>r.akt).length+' daripada '+R.length+' aktiviti dirancang',R.every(r=>r.akt))}${bh('carta','','Carta organisasi',cartaIsi(b)?cartaIsi(b)+' daripada '+AJK.length+' jawatan diisi':'Boleh diisi selepas mesyuarat agung',cartaSiap(b))}${bh('minit','','Minit mesyuarat agung',minitSiap(b)?tk(b.minit.d)+', '+esc(b.minit.tmp):'Belum lengkap',minitSiap(b))}${[1,2].map(i=>bh('kbat',i,'Laporan KBAT '+i,esc(b.kbat?.[i]?.tajuk||'Belum diisi'),b.kbat?.[i]?.tajuk)).join('')}<p class="sub kecil" style="margin-top:14px">Senarai semak, rekod kehadiran guru dan rekod kehadiran ahli dalam buku diisi sendiri daripada laporan perjumpaan.</p></section></div>`);
}};
B.f1=()=>{const {id,k,u}=U.bk,x=dataF(id,k,u,thnBuku());return['Pendaftaran dan surat',`<label class="f">No. pendaftaran<input id="fN" placeholder="SSEMJ.600-3/" value="${esc(x.f.no||'')}"></label><datalist id="dG">${x.G.map(g=>`<option value="${esc(g[0])}">`).join('')}</datalist><h3>Penandatangan</h3><label class="f">Pengerusi dalam perlembagaan<input id="fP" list="dG" value="${esc(x.png)}"></label><label class="f">Guru penasihat<input id="fG" list="dG" value="${esc(x.pns)}"></label><label class="f">Setiausaha jawatankuasa penaja<input id="fS" list="dG" value="${esc(x.stu)}"></label><h3>Tarikh surat</h3><p class="sub">Dicadangkan daripada tarikh mesyuarat agung${x.dm?', '+tk(x.dm):''}, ikut hari persekolahan. Ubah jika berbeza.</p><div class="dua">${TSURAT.map(([i,t])=>`<label class="f">${t}<input id="f_${i}" type="date" value="${esc(x.t[i])}"></label>`).join('')}</div>${butangB('simpanF1','','Simpan maklumat')}`]};
B.f2=()=>{const {id,k,u}=U.bk,x=dataF(id,k,u,thnBuku()),ta=(i,t,v,h)=>`<label class="f">${t}<textarea id="${i}" style="min-height:${h}px" placeholder="Satu perkara setiap baris">${esc(v)}</textarea></label>`;return['Objektif dan aktiviti utama',`<p class="sub">Tulis satu perkara setiap baris. Nombor dimasukkan sendiri.</p>${ta('f_o','Objektif penubuhan',x.obj,150)}${ta('f_1','Program',x.u1,90)}${ta('f_2','Aktiviti utama',x.u2,150)}${ta('f_3','Aktiviti kependidikan',x.u3,90)}${butangB('simpanF2','','Simpan senarai')}`]};
B.f3=()=>{const {id,k,u}=U.bk,y=thnBuku(),x=dataF(id,k,u,y),M=S.sesi===y?ahliBuku(k,u,y):[];return['Enrolmen ahli',`<p class="sub">Bilangan ahli mengikut tingkatan, bangsa dan jantina. DKS tidak menyimpan bangsa murid, jadi angka ini perlu diisi.</p><div class="enr"><table><thead><tr><th rowspan="2">Ting.</th>${BANGSA.map(b=>`<th colspan="2">${b}</th>`).join('')}<th rowspan="2">Jumlah</th></tr><tr>${BANGSA.map(()=>'<th>L</th><th>P</th>').join('')}</tr></thead><tbody>${T5.map(t=>`<tr><th>${t}</th>${[...Array(8)].map((_,j)=>`<td><input class="ex num" id="en${t}_${j}" type="number" min="0" max="99" inputmode="numeric" aria-label="Tingkatan ${t}, ${BANGSA[j>>1]} ${j%2?'perempuan':'lelaki'}" value="${x.en['t'+t]?.[j]||''}"></td>`).join('')}<td class="num"><b id="ej${t}"></b>${M.length?`<span class="sub kecil"> / ${M.filter(m=>m[1].t===t).length}</span>`:''}</td></tr>`).join('')}</tbody></table></div>${M.length?'<p class="sub kecil">Angka selepas garis miring ialah bilangan ahli dalam DKS.</p>':''}${butangB('simpanF3','','Simpan enrolmen')}`]};
const kiraEn=()=>T5.forEach(t=>isi('ej'+t,String([...Array(8)].reduce((p,_,j)=>p+(+$(`#en${t}_${j}`).value||0),0))));B.f3.siap=kiraEn;
const butangB=(a,x,t)=>bolehBuku(U.bk.k,U.bk.u)?`<p class="ralat" id="fe" hidden></p><button class="btn p" data-a="${a}" data-x="${x}">${t}</button>`:'<p class="nota">Hanya guru penasihat unit ini, PK Ko dan admin boleh mengubah buku dan fail ini.</p>';
B.ranc=()=>{const {id,k,u}=U.bk,R=rancangan(S.buku[id],k,thnBuku());return['Rancangan aktiviti',`<p class="sub">Tarikh diambil daripada kalendar kokurikulum. Isi tarikh hanya jika unit ini berjumpa pada hari lain.</p>${R.map((r,i)=>`<div class="rc"><b class="num">${r.n}</b><input id="ra${i}" value="${esc(r.akt)}" placeholder="Nama aktiviti" aria-label="Aktiviti ${r.n}"><input id="rd${i}" type="date" value="${esc(r.d)}" aria-label="Tarikh ${r.n}"></div>`).join('')}${butangB('simpanRanc','','Simpan rancangan')}`]};
/* Tempat dan masa dipilih daripada senarai supaya data sekata */
const TEMPAT=['STUDIO ORKESTRA','KANTIN SSEMJ','DEWAN TERBUKA','SURAU SSEMJ','DEWAN MAKAN','STUDIO SERAMIK','STUDIO TARI 1','STUDIO BLACK BOX','BILIK KAUNSELING','PADANG SEKOLAH','DATARAN SENI','GELANGGANG BOLA TAMPAR','STUDIO KOMUNIKASI VISUAL','GELANGGANG WOODBALL'];
const jamT=m=>{const h=Math.floor(m/60),n=pad(m%60);return`${h%12||12}.${n} ${h<12?'pagi':h<14?'tengah hari':h<19?'petang':'malam'}`};
const JAM=Array.from({length:61},(_,i)=>420+i*15), bacaJam=s=>{const m=/(\d{1,2})[.:](\d\d)\s*(pagi|tengah ?hari|petang|malam|am|pm)?/i.exec(s||'');if(!m)return'';let h=+m[1];const w=(m[3]||'').toLowerCase();if(h<12&&(w?!/pagi|am/.test(w):h<7))h+=12;const v=h*60+ +m[2];return JAM.includes(v)?v:''};
const pecahMasa=s=>{const L=String(s||'').split(/\s+hingga\s+|\s*[-–]\s*/i),t=bacaJam(L[1]);let m=bacaJam(L[0]);if(L.length>1&&!/[a-z]/i.test(L[0])&&t!==''&&m!==''&&m>=t)m='';return[m,t]};
const pilihJam=(id,v,l)=>`<select id="${id}" aria-label="${l}"><option value="">Pilih jam</option>${JAM.map(m=>`<option value="${m}"${m===v?' selected':''}>${jamT(m)}</option>`).join('')}</select>`;
const medanMasa=(id,s)=>{const [m,t]=pecahMasa(s);return`<div class="f"><span>Masa</span><div class="ms" id="${id}" data-asal="${esc(s||'')}">${pilihJam(id+'1',m,'Masa mula')}<span class="sub">hingga</span>${pilihJam(id+'2',t,'Masa tamat')}</div></div>`};
const medanTempat=(id,s)=>{const v=atas(s).trim(),ada=TEMPAT.includes(v),lain=v&&!ada;return`<div class="f"><label class="f">Tempat<select id="${id}" class="tp"><option value="">Pilih tempat</option>${TEMPAT.map(t=>`<option${t===v?' selected':''}>${t}</option>`).join('')}<option value="_"${lain?' selected':''}>LAIN-LAIN (NYATAKAN)</option></select></label><input id="${id}L" aria-label="Nyatakan tempat" placeholder="Nyatakan tempat" value="${esc(lain?s:'')}"${lain?'':' hidden'}></div>`};
/* Pulangkan teks, atau null jika pilihan belum sah (mesej sudah dipaparkan) */
const ambilMasa=id=>{const m=val(id+'1'),t=val(id+'2');if(!m&&!t)return $('#'+id).dataset.asal||'';if(!m||!t)return salah(m?'Pilih masa tamat.':'Pilih masa mula.'),null;if(+t<=+m)return salah('Masa tamat mesti selepas masa mula.'),null;return jamT(+m)+' hingga '+jamT(+t)};
const ambilTempat=id=>{const v=val(id);if(v!=='_')return v;const l=atas(val(id+'L'));return l||(salah('Nyatakan tempat.'),null)};
/* Elemen sisipan PIKeBM: beberapa pilihan, disimpan sebagai teks dipisahkan koma */
const PIK=['Bicara Spontan','Pengucapan Awam','Bercerita Kreatif','Syarahan Mini','Debat Mini','Forum Remaja','Pantun Bersahut','Bicara Berirama','Simulasi Temu Bual','Lakonan dan Dialog','Pengacaraan Majlis','Ulasan Berita','Bina Ayat dan Kosa Kata','Peribahasa dan Simpulan Bahasa','Teka dan Huraikan','Jual Beli Secara Simulasi','Pembentangan Berkumpulan','Cerita Berdasarkan Gambar','Kuiz Bahasa Melayu','Nyanyian dan Lirik Kreatif'];
const medanPik=s=>{const L=String(s||'').split(/\s*,\s*|\n/).map(x=>x.trim()).filter(Boolean),ada=new Set(),lain=[];L.forEach(x=>{const i=PIK.findIndex(p=>p.toLowerCase()===x.toLowerCase());i<0?lain.push(x):ada.add(i)});
  return`<div class="f"><span>Elemen sisipan PIKeBM</span><details class="pd"><summary id="pkR"></summary><div class="pl2">${PIK.map((t,i)=>`<label class="cek"><input type="checkbox" class="px" value="${esc(t)}"${ada.has(i)?' checked':''}><span>${i+1}. ${t}</span></label>`).join('')}<label class="cek"><input type="checkbox" class="px" id="pkX" value=""${lain.length?' checked':''}><span>Lain-lain (nyatakan)</span></label></div></details><input id="pkL" aria-label="Nyatakan elemen PIKeBM lain" placeholder="Nyatakan elemen lain" value="${esc(lain.join(', '))}"${lain.length?'':' hidden'}></div>`};
const ringkasPik=()=>{if(!$('#pkR'))return;const L=$$('.px',dlg).filter(x=>x.checked).map(x=>x.value||'Lain-lain');$('#pkR').textContent=L.length?L.join(', '):'Pilih satu atau lebih'};
const ambilPik=()=>{const L=$$('.px',dlg).filter(x=>x.checked&&x.value).map(x=>x.value);if($('#pkX').checked){const v=val('pkL');if(!v)return salah('Nyatakan elemen PIKeBM lain.'),null;L.push(v)}return L.join(', ')};
const klsM=(m,y)=>S.sesi===y&&m.kls||'TINGKATAN '+(m.t+(y-S.sesi));
function cartaH(id,k,u,y){const b=S.buku[id]||{},a=b.minit?.a||[],q=b.minit?.kls||[],kt=(i,t)=>`<div class="ko${a[i]?'':' ks'}"><span>${t}</span><b>${esc(a[i]?tc(a[i]):'Belum diisi')}</b>${a[i]&&q[i]?`<small>${esc(tc(q[i]))}</small>`:''}</div>`,g=ketuaU(id,k,u);
  return`<div class="cr"><div class="kb"><div class="ko kg${g?'':' ks'}"><span>Ketua Guru Penasihat</span><b>${esc(g?tc(g):'Belum ditetapkan')}</b></div></div><div class="kb">${kt(0,'Pengerusi')}</div><div class="kb">${kt(1,'Naib Pengerusi')}</div><div class="kb k4">${[2,3,4,5].map(i=>kt(i,AJK[i])).join('')}</div><div class="kb k5">${[6,7,8,9,10].map(i=>kt(i,'AJK Ting. '+(11-i))).join('')}</div></div>`}
B.carta=()=>{const {id,k,u}=U.bk,y=thnBuku(),b=S.buku[id]||{},m=b.minit||{},G=penasihat(k,u),M=ahliBuku(k,u,y).map(([,x])=>({n:x.n,t:x.t+(y-S.sesi),kls:klsM(x,y)})),boss=S.pemilik||peranan()==='pkko',dm=m.d||jumpa(k,y)[0].d,e=bolehBuku(k,u);D.m=M;
  const brs=(t,i)=>{const v=m.a?.[i]||'',tg=i>5?11-i:0,L=tg?M.filter(x=>x.t===tg):M,ada=L.some(x=>atas(x.n)===atas(v)),lain=v&&!ada;return`<div class="cb"><label class="f">${t}<select id="ca${i}" class="cp"><option value="">${tg&&!L.length?'Tiada ahli Tingkatan '+tg+' dalam senarai':'Pilih murid'}</option>${(tg?[tg]:[...new Set(L.map(x=>x.t))].sort((p,q)=>q-p)).map(tt=>{const o=L.filter(x=>x.t===tt);return o.length?`<optgroup label="Tingkatan ${tt}">${o.map(x=>`<option value="${esc(x.n)}"${ada&&atas(x.n)===atas(v)?' selected':''}>${esc(tc(x.n))}</option>`).join('')}</optgroup>`:''}).join('')}<option value="_"${lain?' selected':''}>Lain-lain (taip nama)</option></select></label><label class="f">Kelas<input id="ck${i}" value="${esc(m.kls?.[i]||(v?M.find(x=>atas(x.n)===atas(v))?.kls||'':''))}"></label><input id="ca${i}L" class="cl" aria-label="Nama ${t}" placeholder="Nama penuh murid" value="${esc(lain?v:'')}"${lain?'':' hidden'}></div>`};
  return['Carta organisasi',`<p class="sub">Isi selepas mesyuarat agung tahunan${dm?' ('+tk(dm)+')':''}. Nama di sini masuk ke Struktur organisasi, surat penurunan kuasa dan minit mesyuarat.</p>${S.sesi!==y?`<p class="nota">Senarai murid ${y} belum dimuat naik. Pilihan ini ialah ahli sesi ${S.sesi} dengan tingkatan dinaikkan. Semak kelas ${y}, dan taip nama ahli Tingkatan 1 yang baharu.</p>`:''}<fieldset class="fs"${e?'':' disabled'}><h3>Guru penasihat</h3><label class="f">Ketua Guru Penasihat<select id="cg"${boss?'':' disabled'}><option value="">${G.length?'Pilih ketua':'Tiada guru penasihat direkodkan'}</option>${opsyen(G.map(g=>g[0]),ketuaU(id,k,u),tc)}</select></label>${boss?'':'<p class="sub kecil" style="margin-top:-10px">Ketua ditetapkan oleh PK Kokurikulum atau admin.</p>'}<h3>Jawatankuasa murid</h3>${AJK.map(brs).join('')}</fieldset>${butangB('simpanCarta','','Simpan carta')}`]};
B.minit=()=>{const {id,k}=U.bk,m=S.buku[id]?.minit||{},j=jumpa(k,thnBuku())[0].d;return['Minit mesyuarat agung',`<label class="f">Tarikh<input id="nD" type="date" value="${esc(m.d||j)}"></label>${medanMasa('nM',m.masa)}${medanTempat('nT',m.tmp)}<label class="f">Kata-kata aluan<textarea id="nA">${esc(m.alu||'')}</textarea></label><p class="sub">Ahli jawatankuasa murid diisi dalam Carta organisasi (${cartaIsi(S.buku[id])} daripada ${AJK.length} jawatan diisi).</p><div class="dua"><label class="f">Yuran tahunan<input id="nY" placeholder="RM0.00" value="${esc(m.yuran||'')}"></label><label class="f">Ditangguhkan pada jam${pilihJam('nZ',bacaJam(m.tamat),'Ditangguhkan pada jam')}</label></div><label class="f">Hal-hal lain<textarea id="nL">${esc(m.lain||'')}</textarea></label><p class="sub kecil">Perancangan aktiviti tahunan dalam minit diambil daripada Rancangan aktiviti.</p>${butangB('simpanMinit','','Simpan minit')}`]};
B.kbat=i=>{const q=S.buku[U.bk.id]?.kbat?.[i]||{},R=rancangan(S.buku[U.bk.id],U.bk.k,thnBuku());return['Laporan KBAT '+i,`<div class="dua"><label class="f">Perjumpaan<select id="qb"><option value="">Pilih</option>${R.map(r=>`<option value="${r.n}"${+q.bil===r.n?' selected':''}>Bil ${r.n}${r.d?', '+tk(r.d):''}</option>`).join('')}</select></label><label class="f">Jenis projek<select id="qj"><option value="kumpulan"${q.jenis!=='individu'?' selected':''}>Kumpulan</option><option value="individu"${q.jenis==='individu'?' selected':''}>Individu</option></select></label></div>${KBAT.map(([f,t])=>`<label class="f">${esc(t)}${/tema|tajuk/.test(f)?`<input id="q_${f}" value="${esc(q[f]||'')}">`:`<textarea id="q_${f}">${esc(q[f]||'')}</textarea>`}</label>`).join('')}${butangB('simpanKbat',i,'Simpan laporan KBAT')}`]};
B.lapor=x=>{const n=+x,{id,k,u}=U.bk,y=thnBuku(),l=S.lap[n]||{},r=rancangan(S.buku[id],k,y)[n-1],ak=Object.values(S.lap).sort((a,b)=>a.pada<b.pada?1:-1)[0]||{},G=[...new Set([...penasihat(k,u).map(a=>a[0]),...Object.keys(l.guru||{})])],M=ahliBuku(k,u,y).map(([,m])=>({n:m.n,t:m.t})),e=bolehBuku(k,u),ul=ulasan(id,n);
  for(const nm of Object.keys(l.hadir||{}))if(!M.some(m=>m.n===nm))M.push({n:nm,t:0});D.g=G;D.m=M;
  return[`Laporan perjumpaan Bil ${n}`,`<fieldset class="fs"${e?'':' disabled'}><label class="f">Tarikh<input id="ld" type="date" value="${esc(l.d||r.d)}"></label>${medanMasa('lm',l.masa||ak.masa)}${medanTempat('lt',l.tempat||ak.tempat)}
<div><h3>Guru penasihat yang hadir</h3>${G.map((g,i)=>{const v=l.guru?.[g],ada=v===undefined||v==='';return`<div class="gk"><label class="cek"><input type="checkbox" id="lg${i}" class="gx"${ada?' checked':''}><span>${esc(tc(g))}</span></label><input id="ls${i}" placeholder="Sebab tidak hadir" aria-label="Sebab ${esc(tc(g))} tidak hadir" value="${esc(ada?'':v)}"${ada?' hidden':''}></div>`}).join('')||'<p class="sub">Tiada guru penasihat direkodkan untuk unit ini.</p>'}</div>
<div><div class="kt"><h3>Kehadiran ahli: <span class="num" id="lk"></span></h3><button type="button" class="btn t" data-a="hadirSemua">Tanda semua</button></div>${M.length?M.map((m,i)=>`${i===0||M[i-1].t!==m.t?`<p class="sub kecil" style="margin-top:10px">${m.t?'Tingkatan '+m.t:'Tiada dalam senarai semasa'}</p>`:''}<label class="cek"><input type="checkbox" id="lh${i}" class="hx"${(l.hadir?.[m.n]??1)?' checked':''}><span>${esc(tc(m.n))}</span></label>`).join(''):'<p class="sub">Unit ini belum ada ahli.</p>'}</div>
<label class="f">Tajuk aktiviti<input id="lj" value="${esc(l.tajuk||r.akt)}"></label><label class="f">Objektif aktiviti<textarea id="lo" placeholder="Satu objektif setiap baris">${esc(l.obj||'')}</textarea></label><label class="f">Laporan aktiviti<textarea id="ll" style="min-height:140px">${esc(l.lap||'')}</textarea></label>${medanPik(l.pik)}<label class="f">Disemak oleh<select id="lsm"><option value="">${G.length?'Pilih guru penasihat':'Tiada guru penasihat direkodkan'}</option>${opsyen([...new Set([...penasihat(k,u).map(a=>a[0]),...(l.semak?[l.semak]:[])])],S.lap[n]?semakOleh(l,k,u):penasihat(k,u).find(g=>g[0]===sayaP()?.guru)?.[0]||semakOleh(ak,k,u),tc)}</select></label><p class="sub kecil" style="margin-top:-10px">Nama ini masuk ke ruang Disemak Oleh dalam buku. Ruang Disahkan Oleh diisi apabila PK Kokurikulum mengesahkan laporan.</p></fieldset>${butangB('simpanLapor',n,'Simpan laporan')}
${ul||peranan()==='pkko'&&S.lap[n]?`<div class="nota"><h3>Ulasan PK Kokurikulum</h3>${peranan()==='pkko'?ULAS.map((t,i)=>`<label class="cek"><input type="checkbox" id="lu${i}"${ul?.u?.[i]?' checked':''}><span>${t}</span></label>`).join('')+`<button class="btn" style="margin-top:8px" data-a="ulas" data-x="${n}">${ul?'Kemas kini ulasan':'Sahkan laporan'}</button>`:ULAS.filter((_,i)=>ul.u[i]).map(t=>`<p>${t}</p>`).join('')}${ul?`<p class="sub kecil" style="margin-top:8px">Disahkan oleh ${esc(tc(ul.nama))} pada ${tm(ul.pada)}</p>`:''}</div>`:''}`]};
B.lapor.siap=()=>{kiraHadir();ringkasPik()};
const kiraHadir=()=>{const h=$$('.hx',dlg),a=h.filter(x=>x.checked).length;isi('lk',h.length?`${a}/${h.length} (${Math.round(a/h.length*100)}%)`:'0')};
const simpanBuku=(id,k,u,p)=>{const w=new Date().toISOString(),x={...p,...(p.fail?{}:{diubah:w}),...(p.fail||p.minit||p.ranc?{diubahF:w}:{})},r=db.doc('buku/'+id);return S.buku[id]?r.update(x):r.set({tahun:thnBuku(),k,u,...x})};
/* Salinan dalam Google Drive: buku baharu dimuat naik dahulu, kemudian salinan lama dibuang ke tong sampah. */
/* Versi laman web: skrip Google mengemas kini fail yang sama dalam folder unit */
const kod64=bl=>new Promise((o,x)=>{const r=new FileReader();r.onload=()=>o(r.result.split(',')[1]);r.onerror=x;r.readAsDataURL(bl)});
async function keDriveWeb(b,senyap,j){const pada=new Date().toISOString();try{await WEB.simpanDrive({kd:kD(b.id,j),nama:namaFail(b.u,b.y,j),isi:await kod64(await jana(b.id,b.k,b.u,b.y,j)),pada,v:VT[j],baharu:!S.buku[b.id]});return true}
  catch(e){console.error(e);if(!senyap)toast({akses:'Akaun ini tiada kebenaran menyimpan ke Drive. Log masuk semula, kemudian cuba lagi.',folder:'Unit ini belum disambungkan kepada folder Drive.'}[e.code]||JN[j]+' tidak dapat disimpan ke Drive. Data dalam DKS selamat; cuba lagi atau muat turun.');return false}}
async function keDrive(b,senyap,j=b.j||'buku'){
  if(WEB)return keDriveWeb(b,senyap,j);
  const mcp=await self.claude?.use('mcp').catch(()=>null);if(!mcp){if(!senyap)toast('Sambungan Google Drive tidak tersedia pada paparan ini.');return false}
  const pada=new Date().toISOString(),kd=kD(b.id,j),lama=S.bdrive[kd];
  try{const bl=await jana(b.id,b.k,b.u,b.y,j),b64=await new Promise((o,x)=>{const r=new FileReader();r.onload=()=>o(r.result.split(',')[1]);r.onerror=x;r.readAsDataURL(bl)});
    const r=await mcp.callTool('Google Drive','create_file',{title:namaFail(b.u,b.y,j),parentId:b.f.fid,base64Content:b64,contentMimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',disableConversionToGoogleType:true});
    let p=r.payload;if(typeof p==='string')try{p=JSON.parse(p)}catch{}const fid=p?.id||p?.file?.id||(/"id"\s*:\s*"([\w-]{20,})"/.exec(JSON.stringify(r.content||'').replace(/\\"/g,'"'))||[])[1];if(!fid)throw new Error('tiada id');
    await db.doc('bukuDrive/'+kd).set({id:fid,pada,lama:lama?.id||'',v:VT[j]});
    if(lama?.id)await mcp.callTool('Google Drive','trash_file',{fileId:lama.id}).catch(e=>console.warn(e));
    return true}catch(e){console.error(e);if(!senyap)toast({needs_reauth:'Sambungan Google Drive perlu disambung semula dalam tetapan Claude.',server_not_connected:'Google Drive belum disambungkan pada akaun Claude ini.',consent_required:'Benarkan halaman ini menggunakan Google Drive, kemudian cuba lagi.',approval_required:'Google Drive perlu kebenaran anda. Benarkan, kemudian cuba lagi.'}[e.code]||JN[j]+' tidak dapat disimpan ke Drive. Data dalam DKS selamat; cuba lagi atau muat turun.');return false}
}
/* Folder unit baharu dalam tiga folder induk Drive dikesan apabila admin membuka Buku laporan */
const muatan=r=>{let p=r?.payload;if(typeof p==='string')try{p=JSON.parse(p)}catch{}return p||{}};
async function anakFolder(mcp,id){const o=[];let t='';for(let i=0;i<20;i++){const p=muatan(await mcp.callTool('Google Drive','search_files',{query:`parentId = '${id}' and mimeType = 'application/vnd.google-apps.folder'`,excludeContentSnippets:true,pageSize:50,...(t?{pageToken:t}:{})}));o.push(...(p.files||[]));t=p.nextPageToken;if(!t)break}return o}
const sambF=async()=>WEB?WEB.mcpF():await self.claude?.use('mcp').catch(()=>null);
let fJalan=false,fSudah=false;
async function semakFolder(senyap){if(!S.pemilik||fJalan||!S.bukuR.induk)return;fJalan=true;fSudah=true;try{const mcp=await sambF();if(!mcp){if(!senyap)toast('Sambungan Google Drive tidak tersedia pada paparan ini.');return}
    const ada=new Set([...Object.values(S.folder).map(f=>f.p),...(S.bukuR.abai||[])]),B_=[];for(const k of KB3)for(const f of await anakFolder(mcp,S.bukuR.induk[k]))if(!f.trashed&&!ada.has(f.id)&&!B_.some(x=>x.id===f.id))B_.push({k,id:f.id,n:f.title});
    S.fBaru=B_;if(!senyap)toast(B_.length?`${B_.length} folder baharu dijumpai.`:'Tiada folder baharu dalam Drive.');if(U.v==='buku')V.buku.isi()}
  catch(e){console.error(e);if(!senyap)toast('Folder Drive tidak dapat disemak sekarang. Cuba lagi.')}finally{fJalan=false}}
const ALIAS={KASPA:'KADET SEKOLAH PERTAHANAN AWAM',PBSM:'BADAN BULAN SABIT MERAH',BSMM:'BADAN BULAN SABIT MERAH',PPI:'PERGERAKAN PUTERI ISLAM MALAYSIA',PPIM:'PERGERAKAN PUTERI ISLAM MALAYSIA',KRS:'KADET REMAJA SEKOLAH',PRS:'PEMBIMBING RAKAN SEBAYA',PSSGM:'PERSATUAN SENI SILAT GAYONG MALAYSIA'};
const namaF=n=>n.toUpperCase().replace(/^\s*\d+\s*[.)-]?\s*/,'').replace(/\|/g,'/').replace(/\s+/g,' ').trim(), padanF=f=>{const n=namaF(f.n),u=cariUnit(f.k,ALIAS[n]||n);return u&&!S.folder[kB(f.k,u)]?u:''};
B.folder=id=>{const f=S.fBaru.find(x=>x.id===id);if(!f)return['Folder Drive','<p>Folder ini sudah disambungkan.</p>'];const u=padanF(f),L=(S.unit[f.k]||[]).filter(x=>!S.folder[kB(f.k,x)]);
  return['Sambungkan folder Drive',`<p><b>${esc(f.n)}</b><br><span class="sub">Folder ${esc(KAT[f.k].toLowerCase())}</span></p><label class="f">Unit dalam DKS<select id="fdU"><option value="">Tambah unit baharu: ${esc(nU(namaF(f.n)))}</option>${opsyen(L,u,nU)}</select></label><p class="sub">DKS akan menggunakan subfolder ${S.folderT} di dalamnya, atau menciptanya jika belum ada, dan meletakkan buku laporan dan fail pengurusan unit ini di situ.</p><button class="btn p" data-a="sambungF" data-x="${esc(id)}">Sambungkan</button>`]};
Object.assign(A,{
folder:x=>buka('folder',x),semakF:()=>semakFolder(false),
abaiF:x=>tulis(async()=>{await db.doc('rujukan/buku').update({abai:[...(S.bukuR.abai||[]),x]});S.fBaru=S.fBaru.filter(f=>f.id!==x)},'Folder diabaikan.').then(segar),
async sambungF(id){const f=S.fBaru.find(x=>x.id===id),y=S.folderT;if(!f)return;const u=val('fdU')||cariUnit(f.k,namaF(f.n))||namaF(f.n);if(!u)return toast('Nama folder ini tidak boleh digunakan sebagai nama unit.');if(S.folder[kB(f.k,u)])return toast(nU(u)+' sudah ada folder.');
  const mcp=await sambF();if(!mcp)return toast('Sambungan Google Drive tidak tersedia pada paparan ini.');
  let fid;try{fid=(await anakFolder(mcp,id)).find(x=>x.title.trim()===String(y)&&!x.trashed)?.id||muatan(await mcp.callTool('Google Drive','create_file',{title:String(y),parentId:id,contentMimeType:'application/vnd.google-apps.folder'})).id}catch(e){console.error(e)}
  if(!fid)return toast('Subfolder '+y+' tidak dapat dibuka atau dicipta. Cuba lagi.');const e={fid,n:f.n,p:id};
  if(!await tulis(async()=>{if(!(S.unit[f.k]||[]).includes(u))await db.doc(pR('unit')).update({unit:{[f.k]:[...(S.unit[f.k]||[]),u].sort()}});await db.doc('rujukan/buku').update({folder:{[kB(f.k,u)]:e}})}))return;
  S.fBaru=S.fBaru.filter(x=>x.id!==id);tutup();toast(`Menyediakan buku ${nU(u)}…`);const w={k:f.k,u,id:idB(f.k,u,y),y,f:e},ok=await keDrive(w)&&await keDrive(w,false,'fail');if(ok)toast(`${nU(u)} kini ada dalam DKS, dengan buku dan fail ${y} dalam foldernya.`);segar()}
});
/* Selepas data berubah, akaun admin menyelaras salinan Drive sendiri selagi DKS terbuka. */
let jDrive,dGagal=false,dJalan=false;
/* Laman web: guru menghantar buku unitnya sendiri, admin menghantar apa-apa yang tertinggal */
function autoDrive(){if(!S.pemilik&&!WEB||!adaDrive()||dGagal||dJalan||WEB&&!S.saya)return;clearTimeout(jDrive);const L=[...new Set(S.sesiL.concat(Object.keys(S.tkw).map(Number)))].flatMap(y=>tunggakan(y)).filter(b=>bolehBuku(b.k,b.u));if(!L.length)return;
  jDrive=setTimeout(async()=>{dJalan=true;let n=0;for(const b of L){if(WEB&&!belumDrive(b.id,b.j))continue;if(await keDrive(b,true))n++;else{dGagal=true;if(WEB)setTimeout(()=>{dGagal=false;autoDrive()},3e5);break}}dJalan=false;if(n)toast(n===1?`${JN[L[0].j]} ${nU(L[0].u)} dalam Drive dikemas kini.`:`${n} dokumen dalam Drive dikemas kini.`)},WEB&&S.pemilik?25000:8000)}
Object.assign(A,{
bkK:x=>{U.bkK=x;V.buku.isi()},buku:x=>{const [k,u]=x.split('|');pilihBuku(k,u);V.buku.isi();scrollTo(0,0)},bukuSemua:()=>{U.bk=null;V.buku.isi()},
bkT:x=>{U.bkT=x;V.buku.isi()},f1:()=>buka('f1'),f2:()=>buka('f2'),f3:()=>buka('f3'),
async simpanF1(){const {id,k,u}=U.bk,x=dataF(id,k,u,thnBuku()),f={no:val('fN'),png:val('fP')===(x.G.find(g=>g[1]===1)?.[0]||'')?'':val('fP'),pns:val('fG')===(x.G.find(g=>g[1]===2)?.[0]||'')?'':val('fG'),stu:val('fS')};for(const [i,,n] of TSURAT){const v=val('f_'+i);f[i]=x.dm&&v===hariKerja(x.dm,n)?'':v}if(await tulis(()=>simpanBuku(id,k,u,{fail:f}),'Maklumat disimpan.'))tutup()},
async simpanF2(){const {id,k,u}=U.bk,o=val('f_o');if(await tulis(()=>simpanBuku(id,k,u,{fail:{obj:o===OBJ0(namaS(k,u))?'':o,u1:val('f_1'),u2:val('f_2'),u3:val('f_3')}}),'Senarai disimpan.'))tutup()},
async simpanF3(){const {id,k,u}=U.bk,en={};T5.forEach(t=>en['t'+t]=[...Array(8)].map((_,j)=>+val(`en${t}_${j}`)||0));if(await tulis(()=>simpanBuku(id,k,u,{fail:{en}}),'Enrolmen disimpan.'))tutup()},
ranc:()=>buka('ranc'),minit:()=>buka('minit'),kbat:x=>buka('kbat',x),lapor:x=>buka('lapor',x),
hadirSemua:()=>{const h=$$('.hx',dlg),s=!h.every(x=>x.checked);h.forEach(x=>x.checked=s);kiraHadir()},
async lihat(){const {id,k,u}=U.bk,y=thnBuku(),j=U.bkT,w=$('#lihat'),t=JN[j]==='Buku'?'Buku laporan':JN[j];
  w.innerHTML=`<div class="kep"><div style="min-width:0"><h2 id="lhT">${t} ${y}</h2><p class="sub kecil">${esc(nU(u))}</p></div><span class="aksi"><button class="btn" data-a="muatBuku">${ic('turun')}Muat turun</button><button class="ikon" data-a="tutupLihat" aria-label="Tutup">${ic('x')}</button></span></div><div id="lhK"><p class="sub" id="lhS" role="status">Menyediakan ${j}…</p><div id="lhD"></div></div>`;w.showModal();
  try{const b=await jana(id,k,u,y,j);await BACA.skrip('docx-preview.min.js');const h=$('#lhD');if(!h)return;const sr=h.attachShadow({mode:'open'}),gy=document.createElement('div'),bd=document.createElement('div');sr.append(gy,bd);
    await window.docx.renderAsync(b,bd,gy,{inWrapper:true,useBase64URL:true,ignoreLastRenderedPageBreak:true});
    const s=document.createElement('style');s.textContent='.docx-wrapper{background:none!important;padding:0!important;gap:16px}.docx-wrapper>section.docx{box-shadow:0 1px 3px #1c1d2226!important;margin-bottom:16px!important}';sr.append(s);
    muatSkala();$('#lhS')?.remove()}catch(e){console.error(e);const s=$('#lhS');if(s)s.textContent='Paparan tidak dapat dibuka. Cuba lagi, atau muat turun fail.'}},
tutupLihat:()=>$('#lihat').close(),
async muatBuku(){const {id,k,u}=U.bk,y=thnBuku(),j=U.bkT;try{const b=await jana(id,k,u,y,j);await muatTurun(namaFail(u,y,j),b)}catch(e){console.error(e);toast(JN[j]+' tidak dapat dijana. Cuba lagi.')}},
async keDrive(x){const [k,u]=x.split('|'),b=semuaBuku().find(z=>z.k===k&&z.u===u);toast('Menyimpan ke Drive…');dGagal=false;if(await keDrive(b,false,U.bkT))toast(JN[U.bkT]+' disimpan ke folder Drive.')},
async driveSemua(){dGagal=false;let n=0;const L=tunggakan(thnBuku(),true);for(const b of L){toast(`Menyimpan ${nU(b.u)}…`);if(!await keDrive(b))return;n++}toast(n+' dokumen dikemas kini dalam Drive.')},
async simpanRanc(){const {id,k,u}=U.bk,J=jumpa(k,thnBuku()),ranc=J.map((j,i)=>{const d=val('rd'+i);return{akt:val('ra'+i),d:d===j.d?'':d}});if(await tulis(()=>simpanBuku(id,k,u,{ranc}),'Rancangan disimpan.'))tutup()},
carta:()=>buka('carta'),
async simpanCarta(){const {id,k,u}=U.bk,a=[],kls=[],ada={};for(const [i,t] of AJK.entries()){let v=val('ca'+i);if(v==='_'){v=val(`ca${i}L`);if(!v)return salah(`Taip nama ${t}, atau pilih semula.`)}v=atas(v).trim();if(v&&ada[v])return salah(`${tc(v)} dipilih untuk dua jawatan: ${ada[v]} dan ${t}.`);if(v)ada[v]=t;a.push(v);kls.push(v?atas(val('ck'+i)):'')}
  const q=$('#cg'),p={minit:{...(S.buku[id]?.minit||{}),a,kls}};if(!q.disabled&&q.value!==ketuaU(id,k,u))p.ketua=q.value;if(await tulis(()=>simpanBuku(id,k,u,p),'Carta organisasi disimpan.'))tutup()},
async simpanMinit(){const {id,k,u}=U.bk,masa=ambilMasa('nM');if(masa===null)return;const tmp=ambilTempat('nT');if(tmp===null)return;const m={d:val('nD'),masa,tmp,alu:val('nA'),yuran:val('nY'),tamat:val('nZ')?jamT(+val('nZ')):S.buku[id]?.minit?.tamat&&bacaJam(S.buku[id].minit.tamat)===''?S.buku[id].minit.tamat:'',lain:val('nL')};if(!m.d)return salah('Isi tarikh mesyuarat.');if(await tulis(()=>simpanBuku(id,k,u,{minit:{...(S.buku[id]?.minit||{}),...m}}),'Minit disimpan.'))tutup()},
async simpanKbat(i){const {id,k,u}=U.bk,q={bil:val('qb'),jenis:val('qj')};KBAT.forEach(([f])=>q[f]=val('q_'+f));if(!q.tajuk)return salah('Isi tajuk.');q.d=q.bil?rancangan(S.buku[id],k,thnBuku())[q.bil-1].d:'';if(await tulis(()=>simpanBuku(id,k,u,{kbat:{[i]:q}}),'Laporan KBAT disimpan.'))tutup()},
async simpanLapor(n){const {id,k,u}=U.bk,masa=ambilMasa('lm');if(masa===null)return;const tempat=ambilTempat('lt');if(tempat===null)return;const pik=ambilPik();if(pik===null)return;const l={d:val('ld'),masa,tempat,tajuk:val('lj'),obj:val('lo'),lap:val('ll'),pik,guru:{},hadir:{},oleh:sayaP()?.nama||'',semak:val('lsm'),pada:new Date().toISOString()};
  if(!l.d)return salah('Isi tarikh perjumpaan.');if(!l.tajuk)return salah('Isi tajuk aktiviti.');
  for(const [i,g] of D.g.entries()){const ada=$('#lg'+i).checked,s=val('ls'+i);if(!ada&&!s)return salah(`Nyatakan sebab ${tc(g)} tidak hadir.`);l.guru[g]=ada?'':s}
  D.m.forEach((m,i)=>l.hadir[m.n]=$('#lh'+i).checked?1:0);const v=Object.values(l.hadir);
  if(await tulis(async()=>{await db.doc(`buku/${id}/laporan/${n}`).set(l);await simpanBuku(id,k,u,{siap:{[n]:v.length?Math.round(v.filter(x=>x).length/v.length*100):0}})},`Laporan Bil ${n} disimpan.`))tutup()},
async ulas(n){const {id,k,u}=U.bk,x=ULAS.map((_,i)=>$('#lu'+i).checked);if(!x.some(Boolean))return toast('Tandakan sekurang-kurangnya satu ulasan.');if(await tulis(async()=>{await db.doc(`keputusan/${S.saya}/ulasan/${id}__${n}`).set({u:x,pada:new Date().toISOString(),nama:sayaP().nama});await simpanBuku(id,k,u,{})},`Laporan Bil ${n} disahkan.`))tutup()}
});
document.addEventListener('input',e=>{if(e.target.classList.contains('ex'))kiraEn()});
/* Muka surat dikecilkan supaya muat pada skrin telefon */
function muatSkala(){const h=$('#lhD'),bd=h?.shadowRoot?.children[1];if(!bd)return;bd.style.zoom=1;const lebar=Math.max(0,...[...bd.querySelectorAll('section.docx')].map(x=>x.offsetWidth));if(lebar)bd.style.zoom=Math.min(1,h.clientWidth/lebar)}
addEventListener('resize',muatSkala);$('#lihat').addEventListener('close',e=>e.target.innerHTML='');
document.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('cp')){const i=t.id.slice(2),s=$(`#ca${i}L`);s.hidden=t.value!=='_';$('#ck'+i).value=D?.m?.find(x=>x.n===t.value)?.kls||'';if(!s.hidden)s.focus()}else if(t.classList.contains('px')){ringkasPik();if(t.id==='pkX'){const s=$('#pkL');s.hidden=!t.checked;if(t.checked)s.focus()}}else if(t.classList.contains('tp')){const s=$('#'+t.id+'L');s.hidden=t.value!=='_';if(!s.hidden)s.focus()}else if(t.id==='by'){U.by=+t.value;V.buku.isi()}else if(t.classList.contains('hx'))kiraHadir();else if(t.classList.contains('gx')){const s=$('#ls'+t.id.slice(2));s.hidden=t.checked;if(!t.checked)s.focus()}});

/* ---------- Mula ---------- */
function pergi(v){U.v=V[v]&&(v!=='admin'||S.pemilik)?v:'utama';if(!S.sedia)return;menu();$('#main').innerHTML=V[U.v].rangka();V[U.v].isi();scrollTo(0,0)}
addEventListener('hashchange',()=>pergi(location.hash.slice(1)));
let jad;function segar(){clearTimeout(jad);jad=setTimeout(()=>{if(!S.sedia)return;kira();menu();V[U.v].isi();
  if(D?.jenis==='notis'&&!dlg.contains(document.activeElement?.closest?.('input,textarea'))){const s=['lp','lg','nc'].map(i=>[i,val(i)]);buka('notis',D.x);s.forEach(([i,v])=>{if(v&&$('#'+i))$('#'+i).value=v});semakSah()}else if(D&&['murid','akt','cap','mak'].includes(D.jenis))buka(D.jenis,D.x);
  langgan();autoDrive()},30)}
const gagal=e=>{console.error(e);if(!S.sedia)$('#main').innerHTML='<div class="pad kosong">Data tidak dapat dibuka. Muat semula halaman, atau minta pentadbir sistem menyemak akses anda.</div>';else toast('Sambungan data terputus. Muat semula halaman untuk data terkini.')};
const obj=s=>Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));
/* Baca keputusan PK Ko (semasa dan terdahulu) serta makluman pihak yang berkaitan sahaja. */
function langgan(){
  for(const [u,p] of Object.entries(S.per)){
    if(p.pkko?.length&&!subs['k'+u]){subs['k'+u]=db.collection(`keputusan/${u}/rekod`).onSnapshot(s=>{S.kep[u]=obj(s);segar()},gagal);subs['u'+u]=db.collection(`keputusan/${u}/ulasan`).onSnapshot(s=>{S.ulas[u]=obj(s);segar()},gagal);subs['j'+u]=db.collection(`jadual/${u}/rekod`).onSnapshot(s=>{S.jad[u]=obj(s);segar()},gagal)}
    if((p.peranan==='pengetua'||(p.guru&&Object.values(S.moh).some(m=>(S.guru[m.kat+'|'+m.dari]||{})[p.guru])))&&!subs['m'+u]&&Object.keys(subs).length<48)subs['m'+u]=db.collection(`makluman/${u}/rekod`).onSnapshot(s=>{S.mak[u]=obj(s);segar()},gagal);
  }
}
async function mula(simpan){
  if(simpan?.v)U.v=simpan.v;else if(V[location.hash.slice(1)])U.v=location.hash.slice(1);if(U.v==='admin')U.v='utama';
  try{if(localStorage.dksSisi==='1')$('#app').classList.add('luas')}catch{}
  $('#btnSisi').innerHTML=ic('menu');$('#cari').insertAdjacentHTML('afterbegin',ic('cari'));$('#btnSisi').onclick=()=>{if(innerWidth<=760)return buka('lagi');const l=$('#app').classList.toggle('luas');try{localStorage.dksSisi=l?'1':'0'}catch{}};menu();
  const guna=async n=>{try{return await self.claude?.use(n)??null}catch{return null}};
  [db,user]=await Promise.all([guna('db'),guna('user')]);guna('downloads').then(x=>dl=x);
  if(!db){$('#main').innerHTML='<div class="pad kosong">DKS perlu dibuka dengan akaun Claude yang telah dijemput. Log masuk, kemudian buka semula pautan ini.</div>';return}
  S.saya=await user?.id()||null;S.pemilik=await user?.isOwner()??false;
  const perlu=new Set(['murid','rujukan','peranan']);
  const lambat=setTimeout(()=>{if(!S.sedia)$('#main').innerHTML='<div class="pad kosong">Data belum dapat dicapai. Halaman ini akan terus mencuba.</div>'},10000);
  let henti=[],kini=0;
  /* Murid, unit dan guru penasihat mengikut sesi aktif */
  function pasang(y){
    if(y===2026){S.unit=S.unitA;S.guru=S.guruA}
    if(y===kini)return;henti.forEach(f=>f());henti=[];kini=S.sesi=y;U.pilih.clear();
    if(y!==2026)henti.push(db.collection(akar(y)+'rujukan').onSnapshot(s=>{const o=obj(s);S.unit=o.unit?.unit||{};S.guru=o.guru?.lantikan||{};segar()},gagal));
    henti.push(dgr('murid',s=>{S.murid={};for(const d of s.docs){const x=d.data();for(const [i,m] of Object.entries(x.senarai||{}))S.murid[i]={...m,t:x.ting}}},akar(y)+'murid'));
  }
  const dgr=(n,f,laluan)=>db.collection(laluan||n).onSnapshot(s=>{f(s);if(!s.metadata?.fromCache||s.docs.length)perlu.delete(n);
    if(!S.sedia&&!perlu.size){clearTimeout(lambat);
      if(!Object.keys(S.murid).length){$('#main').innerHTML='<div class="pad kosong">Tiada data untuk dipaparkan. Pentadbir sistem perlu memberi anda akses Contributor.</div>';perlu.add(n);return}
      S.sedia=true;kira();langgan();pergi(U.v);if(simpan?.bk){pilihBuku(simpan.bk.k,simpan.bk.u);V[U.v].isi()}if(simpan?.d)setTimeout(()=>{buka(simpan.d.jenis,simpan.d.x);for(const [i,v] of simpan.f){const e=$('#'+i);if(!e)continue;if(e.type==='checkbox')e.checked=v;else e.value=v}$$('.gx',dlg).forEach(t=>$('#ls'+t.id.slice(2)).hidden=t.checked);if(D?.jenis==='lapor')kiraHadir();semakSah()},simpan.bk?700:0)}
    else segar()},gagal);
    dgr('rujukan',s=>{const o=obj(s);S.unitA=o.unit?.unit||{};S.guruA=o.guru?.lantikan||{};S.gps=o.gps||null;S.warga=o.warga?.senarai||{};S.tetap=o.tetapan||{};S.ikon=o.ikon?.peta||{};S.folder=o.buku?.folder||{};S.folderT=o.buku?.tahun||2027;S.bukuR=o.buku||{};S.sesiL=o.sesi?.senarai||[2026];
    S.tkw=Object.fromEntries(Object.entries(o).filter(([k])=>/^takwim/.test(k)).map(([k,v])=>[v.tahun,{k,n:Object.keys(v.senarai).length,pada:v.pada,sumber:v.sumber}]));S.takwim=Object.assign({},...Object.entries(o).filter(([k])=>/^takwim/.test(k)).map(([,v])=>v.senarai));pasang(o.sesi?.aktif||2026)});
  dgr('pengumuman',s=>S.umum=obj(s));dgr('buku',s=>S.buku=obj(s));dgr('bukuDrive',s=>S.bdrive=obj(s));
  dgr('peranan',s=>S.perA=obj(s));dgr('daftar',s=>S.daf=obj(s));dgr('permohonan',s=>S.moh=obj(s));dgr('aktiviti',s=>S.akt=obj(s));dgr('pencapaian',s=>S.capai=obj(s));
}
addEventListener('dks-aset',()=>segar());
const hot=self.claude?.hot;
hot?.snapshot?.(()=>({v:U.v,d:D&&['mohon','aktUbah','aktTunda','capBaru','muridBaru','daftar','notis','ranc','minit','kbat','lapor'].includes(D.jenis)?D:null,f:$$('input,select,textarea',dlg).filter(e=>e.id&&!/file|password/.test(e.type)).map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]),bk:U.bk}));
hot?.ready?hot.ready(mula):mula(hot?.data);
}
