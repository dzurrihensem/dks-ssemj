/* DKS versi laman web: menyambung aplikasi kepada Firebase (log masuk kod sekolah + login guru, dan Firestore).
   Fail ini memberi app.js antara muka yang sama seperti dalam Claude: db, user, assets, downloads. */
(()=>{
'use strict';
const V='13.5.1',G=n=>import(`https://www.gstatic.com/firebasejs/${V}/firebase-${n}.js`),cfg=self.DKS_FIREBASE||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let F,A,fs,auth,aku=null,admin=false,aset={},log={},sedia;const siap=new Promise(o=>sedia=o);
const KOSONG='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
self.DKS_WEB={drive:false,aset:id=>aset[id]||KOSONG,emel:()=>'',log:()=>log,tukarLaluan:async p=>{try{await A.updatePassword(auth.currentUser,p)}catch(e){if(e.code==='auth/requires-recent-login'){alert('Log keluar, log masuk semula, kemudian tukar kata laluan.')}throw e}},keluar:async()=>{await A.signOut(auth);location.reload()}};

/* ---------- Skrin log masuk ---------- */
const g=document.createElement('div');g.id='gerbang';document.body.append(g);
const papar=(t,h)=>{g.hidden=false;g.innerHTML=`<div class="gk1"><img src="lambang.png" alt="Lambang Sekolah Seni Malaysia Johor"><h1>${t}</h1>${h}<p class="ralat" id="gr" role="alert" hidden></p></div>`};
const ralat=m=>{const e=document.getElementById('gr');if(e){e.textContent=m;e.hidden=!m}};
const el=id=>document.getElementById(id);
/* LOGIN disemak oleh Google Apps Script terus daripada sheet guru. Skrip memulangkan akaun Firebase guru itu. */
const MSK={kod:'Kod sekolah tidak betul. Buka semula pautan daripada admin.',login:'Login guru tidak betul.',salah:'Login guru tidak betul.',ganda:'Login ini digunakan oleh lebih daripada seorang guru. Hubungi admin.',ditarik:'Login ini tidak lagi mempunyai akses. Hubungi admin DKS.',sistem:'Sheet guru tidak dapat disemak sekarang. Cuba sebentar lagi.'};
async function semak(kod,login){if(!/^https:\/\/script\.google\.com\//.test(cfg.skrip||''))throw{pesan:'Log masuk guru belum diaktifkan oleh admin.'};let d;try{d=await(await fetch(cfg.skrip,{method:'POST',body:JSON.stringify({kod,login})})).json()}catch(x){console.warn(x);throw{pesan:navigator.onLine?MSK.sistem:MSJ['auth/network-request-failed']}}if(d.ralat||!d.emel)throw{pesan:MSK[d.ralat]||MSK.sistem};return d}
const tukar=()=>`<button class="btn" id="gx">Log keluar</button>`,pasangTukar=()=>el('gx').onclick=()=>self.DKS_WEB.keluar();
const SALAH=['auth/invalid-credential','auth/wrong-password','auth/user-not-found','auth/invalid-email','auth/missing-password'],MSJ={'auth/too-many-requests':'Terlalu banyak cubaan. Tunggu beberapa minit, kemudian cuba lagi.','auth/network-request-failed':'Tiada sambungan internet. Cuba lagi.','auth/user-disabled':'Akaun ini telah dimatikan. Hubungi admin DKS.','auth/operation-not-allowed':'Log masuk belum dihidupkan dalam Firebase (Authentication, Sign-in method, Email/Password).'};
const simpanan={get:()=>{try{return localStorage.dksKod||''}catch{return''}},set:v=>{try{v?localStorage.dksKod=v:delete localStorage.dksKod}catch{}}};
/* Pautan guru: #kod=… mengisi kod sekolah sendiri, kemudian dibuang daripada alamat */
let drPautan=false;const ambilKod=()=>{const m=/^#kod=(.+)$/.exec(location.hash);if(!m)return false;try{simpanan.set(decodeURIComponent(m[1]));drPautan=true}catch{}history.replaceState(null,'',location.pathname+location.search);return true};
ambilKod();addEventListener('hashchange',()=>{if(ambilKod()&&document.getElementById('gb'))skrinMasuk()});
const emelA={get:()=>{try{return localStorage.dksAdmin||''}catch{return''}},set:v=>{try{localStorage.dksAdmin=v}catch{}}};
function skrinMasuk(adm){const kod=simpanan.get();papar(adm===true?'Log masuk admin':'Dashboard Koku SSEMJ',adm===true?'<form id="gb"><label class="f">E-mel admin<input id="ge" type="email" autocomplete="username" autocapitalize="none"></label><label class="f">Kata laluan admin<input id="gp" type="password" autocomplete="current-password"></label><button class="btn p" type="submit">Log masuk</button></form><button class="btn t" id="ga">Kembali ke log masuk guru</button>'
  :`<p class="sub">Sistem pengurusan kokurikulum Sekolah Seni Malaysia Johor.</p><form id="gb"><label class="f"${kod?' hidden':''}>Kod sekolah<input id="gk" type="password" autocomplete="off" value="${esc(kod)}"></label><label class="f">Login guru<input id="gp" type="password" autocomplete="off" autocapitalize="none" spellcheck="false"></label><label class="cek"><input type="checkbox" id="gi"${kod&&!drPautan?' checked':''}><span>Ingat saya pada peranti ini</span></label><button class="btn p" type="submit">Log masuk</button></form><p class="sub kecil">${kod?'':'Kod sekolah diberi oleh admin. '}Jangan tandakan “Ingat saya” pada komputer yang dikongsi.</p>${kod?'<button class="btn t" id="gt">Tukar kod sekolah</button>':''}<button class="btn t" id="ga">Log masuk sebagai admin</button>`);
  if(el('gt'))el('gt').onclick=()=>{simpanan.set('');drPautan=false;skrinMasuk()};el('ga').onclick=()=>skrinMasuk(adm!==true);if(adm===true)el('ge').value=emelA.get();(adm===true?(emelA.get()?el('gp'):el('ge')):kod?el('gp'):el('gk')).focus();
  el('gb').onsubmit=async e=>{e.preventDefault();ralat('');const l=el('gp').value,k=adm===true?'':el('gk').value,b=el('gb').querySelector('[type=submit]');if(!l.trim()||adm!==true&&!k.trim()||adm===true&&!el('ge').value.trim())return ralat(adm===true?'Isi e-mel dan kata laluan.':'Isi kod sekolah dan login guru.');b.disabled=true;b.textContent='Menyemak…';
    try{const ingat=adm!==true&&el('gi').checked;await A.setPersistence(auth,ingat?A.browserLocalPersistence:A.browserSessionPersistence);const s=adm===true?{emel:el('ge').value.trim(),p:l}:await semak(k.trim(),l.trim());await A.signInWithEmailAndPassword(auth,s.emel,s.p);if(adm===true)emelA.set(s.emel);simpanan.set(ingat||drPautan||simpanan.get()===k?k:'')}
    catch(x){console.warn(x.code||x.pesan);b.disabled=false;b.textContent='Log masuk';ralat(x.pesan||(SALAH.includes(x.code)?(adm===true?'E-mel atau kata laluan admin tidak betul.':MSK.sistem):MSJ[x.code]||'Log masuk tidak berjaya. Cuba lagi.'))}}}
/* Kali pertama: admin memuatkan fail data daripada DKS versi Claude */
function skrinData(){papar('Muatkan data DKS',`<p class="sub">Pangkalan data masih kosong. Pilih fail <b>dks_data.json</b>. Langkah ini dibuat sekali sahaja.</p><label class="btn p" for="gf">Pilih fail data</label><input id="gf" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"><p id="gs" role="status" class="sub"></p>${tukar()}`);pasangTukar();
  el('gf').onchange=async e=>{ralat('');try{const x=JSON.parse(await e.target.files[0].text()),D=Object.entries(x.docs||{});if(x.jenis!=='dks'||!D.length)throw{salah:1};
    /* rujukan/unit ditulis terakhir: ia menandakan data sudah lengkap */
    D.sort(([p],[q])=>(p==='rujukan/unit')-(q==='rujukan/unit'));let n=0;for(const [p,d] of D){await F.setDoc(F.doc(fs,p),d);el('gs').textContent=`Memuatkan ${++n} daripada ${D.length}…`}buka()}catch(r){console.error(r);ralat(r.salah||r instanceof SyntaxError?'Fail ini bukan fail data DKS.':'Data tidak dapat disimpan. Semak peraturan Firestore, kemudian cuba lagi.')}}}
let dibuka=false;
function buka(){if(dibuka)return;dibuka=true;F.onSnapshot(F.collection(fs,'aset'),s=>{s.docChanges().forEach(c=>{if(c.type==='removed')delete aset[c.doc.id];else aset[c.doc.id]=c.doc.data().data});dispatchEvent(new Event('dks-aset'))},console.warn);if(admin)F.onSnapshot(F.collection(fs,'log'),s=>{s.docs.forEach(d=>log[d.id]=d.data());dispatchEvent(new Event('dks-aset'))},console.warn);g.hidden=true;g.innerHTML='';sedia(true)}

/* ---------- Antara muka pangkalan data ---------- */
const satu=d=>({id:d.id,exists:d.exists(),data:()=>d.data(),metadata:d.metadata}),banyak=s=>({docs:s.docs.map(satu),metadata:s.metadata});
const dok=r=>({id:r.id,get:async()=>satu(await F.getDoc(r)),set:d=>F.setDoc(r,d),delete:()=>F.deleteDoc(r),
  /* Seperti dalam Claude: gabung hingga ke dalam, dan gagal jika dokumen tiada */
  update:async d=>{if(!(await F.getDoc(r)).exists())throw{code:'not_found'};await F.setDoc(r,d,{merge:true})},onSnapshot:(f,e)=>F.onSnapshot(r,s=>f(satu(s)),e)});
const kol=c=>({doc:i=>dok(i?F.doc(c,i):F.doc(c)),get:async()=>banyak(await F.getDocs(c)),onSnapshot:(f,e)=>F.onSnapshot(c,s=>f(banyak(s)),e)});
const NS={
db:{doc:p=>dok(F.doc(fs,p)),collection:p=>kol(F.collection(fs,p))},
user:{id:async()=>aku.uid,isOwner:async()=>admin,profiles:async()=>({})},
assets:{upload:async b=>{const baca=x=>new Promise((o,e)=>{const r=new FileReader();r.onload=()=>o(r.result);r.onerror=e;r.readAsDataURL(x)});let d=await baca(b);
  /* Satu dokumen Firestore maksimum 1 MB, jadi gambar besar dikecilkan */
  for(let sisi=1600;d.length>9e5&&sisi>=500&&b.type!=='image/svg+xml';sisi-=300){const i=await createImageBitmap(b),s=Math.min(1,sisi/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);d=await baca(await new Promise(o=>c.toBlob(o,'image/webp',.8)))}
  if(d.length>9.5e5)throw new Error('Gambar terlalu besar');const r=F.doc(F.collection(fs,'aset'));await F.setDoc(r,{data:d,pada:new Date().toISOString()});aset[r.id]=d;return{id:r.id}},delete:id=>F.deleteDoc(F.doc(fs,'aset',id))},
downloads:{save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:'text/csv;charset=utf-8'})),x=document.createElement('a');x.href=u;x.download=filename;document.body.append(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}}};
self.claude={use:async n=>{await siap;return NS[n]||null}};

/* ---------- Mula ---------- */
(async()=>{
  if(!cfg.apiKey||/ISI/.test(cfg.apiKey))return papar('Firebase belum disambungkan','<p class="sub">Isi konfigurasi projek Firebase dalam fail <b>konfig.js</b>.</p>');
  papar('Dashboard Koku SSEMJ','<p class="sub">Membuka sistem…</p>');
  try{const app=await G('app');[A,F]=await Promise.all([G('auth'),G('firestore')]);const a=app.initializeApp(cfg);auth=A.getAuth(a);auth.languageCode='ms';fs=F.initializeFirestore(a,{ignoreUndefinedProperties:true})}catch(e){console.error(e);return papar('Tidak dapat dibuka','<p class="sub">Sambungan ke Firebase gagal. Semak internet, kemudian muat semula halaman.</p>')}
  let henti=null;
  A.onAuthStateChanged(auth,async u=>{henti?.();henti=null;if(!u){if(dibuka)return location.reload();return skrinMasuk()}aku=u;
    /* Hanya admin dalam peraturan Firestore boleh membaca akses/admin */
    try{await F.getDoc(F.doc(fs,'akses/admin'));admin=true}catch{admin=false}
    if(admin){try{return(await F.getDoc(F.doc(fs,'rujukan/unit'))).exists()?buka():skrinData()}catch(e){console.error(e);return papar('Data tidak dapat dibuka','<p class="sub">Semak peraturan Firestore, kemudian muat semula halaman.</p>')}}
    let catat=false;
    henti=F.onSnapshot(F.doc(fs,'peranan',u.uid),s=>{const d=s.data(),p=d?.peranan;
      if(p&&p!=='tiada'){if(!catat){catat=true;const k=new Date().toISOString();F.setDoc(F.doc(fs,'log',u.uid),{nama:d.nama,terakhir:k,kali:F.increment(1)},{merge:true}).catch(console.warn)}return buka()}
      if(dibuka)return location.reload();papar('Akses tidak aktif',`<p class="sub">Login ini tidak lagi mempunyai akses. Hubungi admin DKS.</p>${tukar()}`);pasangTukar()},
      e=>{console.error(e);papar('Akses tidak dapat disemak',`<p class="sub">Muat semula halaman. Jika masih gagal, hubungi admin DKS.</p>${tukar()}`);pasangTukar()});
  });
})();
})();
