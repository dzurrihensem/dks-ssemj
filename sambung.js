/* DKS versi laman web: menyambung aplikasi kepada Firebase (log masuk Google + Firestore).
   Fail ini memberi app.js antara muka yang sama seperti dalam Claude: db, user, assets, downloads. */
(()=>{
'use strict';
const V='13.5.1',G=n=>import(`https://www.gstatic.com/firebasejs/${V}/firebase-${n}.js`),cfg=self.DKS_FIREBASE||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let F,A,fs,auth,aku=null,admin=false,aset={},sedia;const siap=new Promise(o=>sedia=o);
const KOSONG='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
self.DKS_WEB={drive:false,aset:id=>aset[id]||KOSONG,emel:()=>aku?.email||'',keluar:async()=>{await A.signOut(auth);location.reload()}};

/* ---------- Skrin log masuk ---------- */
const g=document.createElement('div');g.id='gerbang';document.body.append(g);
const papar=(t,h)=>{g.hidden=false;g.innerHTML=`<div class="gk1"><img src="lambang.png" alt="Lambang Sekolah Seni Malaysia Johor"><h1>${t}</h1>${h}<p class="ralat" id="gr" role="alert" hidden></p></div>`};
const ralat=m=>{const e=document.getElementById('gr');if(e){e.textContent=m;e.hidden=!m}};
const el=id=>document.getElementById(id),akaun=()=>`<p class="sub kecil">Log masuk sebagai ${esc(aku.email)}. <button class="btn t" id="gx" style="min-height:0;padding:0 4px">Tukar akaun</button></p>`,pasangTukar=()=>el('gx').onclick=()=>self.DKS_WEB.keluar();
const MSJ={'auth/popup-blocked':'Pelayar menyekat tetingkap log masuk. Benarkan pop-up untuk laman ini, kemudian cuba lagi.','auth/popup-closed-by-user':'Log masuk dibatalkan. Tekan butang sekali lagi.','auth/cancelled-popup-request':'','auth/unauthorized-domain':'Alamat laman ini belum dibenarkan dalam Firebase (Authentication, Settings, Authorized domains).','auth/operation-not-allowed':'Log masuk Google belum dihidupkan dalam Firebase (Authentication, Sign-in method).','auth/network-request-failed':'Tiada sambungan internet. Cuba lagi.'};
function skrinMasuk(){papar('Dashboard Koku SSEMJ','<p class="sub">Sistem pengurusan kokurikulum Sekolah Seni Malaysia Johor. Log masuk dengan akaun Google sekolah (DELIMa) anda.</p><button class="btn p" id="gm">Log masuk dengan Google</button><p class="sub kecil">Hanya guru yang diluluskan oleh admin boleh melihat data.</p>');
  el('gm').onclick=async()=>{ralat('');const p=new A.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});try{await A.signInWithPopup(auth,p)}catch(e){console.error(e);ralat(MSJ[e.code]??'Log masuk tidak berjaya. Cuba lagi.')}}}
async function skrinDaftar(){let L=[];try{const w=await F.getDoc(F.doc(fs,'rujukan/warga'));L=Object.keys(w.data()?.senarai||{}).sort()}catch{}
  papar('Daftar akses',`<p class="sub">Pilih nama anda sekali sahaja. Admin akan meluluskannya.</p>${L.length?`<label class="f">Nama<select id="gn"><option value="">Pilih nama</option>${L.map(n=>`<option>${esc(n)}</option>`).join('')}</select></label>`:'<label class="f">Nama penuh<input id="gn" autocomplete="name" maxlength="100"></label>'}<button class="btn p" id="gd">Hantar kepada admin</button>${akaun()}`);pasangTukar();
  el('gd').onclick=async()=>{const n=el('gn').value.trim().toUpperCase();if(n.length<4)return ralat('Pilih atau isi nama penuh anda.');ralat('');try{await F.setDoc(F.doc(fs,'daftar',aku.uid),{nama:n,emel:aku.email,peranan:'guru',guru:'',pada:new Date().toISOString()});skrinTunggu(n)}catch(e){console.error(e);ralat('Pendaftaran tidak dapat dihantar. Cuba lagi.')}}}
function skrinTunggu(n){papar('Menunggu kelulusan',`<p class="sub">Pendaftaran atas nama <b>${esc(n)}</b> telah dihantar. DKS akan terbuka sendiri sebaik sahaja admin meluluskannya.</p><button class="btn" id="gu">Betulkan nama</button>${akaun()}`);pasangTukar();el('gu').onclick=skrinDaftar}
/* Kali pertama: admin memuatkan fail data daripada DKS versi Claude */
function skrinData(){papar('Muatkan data DKS',`<p class="sub">Pangkalan data masih kosong. Pilih fail <b>dks_data.json</b>. Langkah ini dibuat sekali sahaja.</p><label class="btn p" for="gf">Pilih fail data</label><input id="gf" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"><p id="gs" role="status" class="sub"></p>${akaun()}`);pasangTukar();
  el('gf').onchange=async e=>{ralat('');try{const x=JSON.parse(await e.target.files[0].text()),D=Object.entries(x.docs||{});if(x.jenis!=='dks'||!D.length)throw{salah:1};
    /* rujukan/unit ditulis terakhir: ia menandakan data sudah lengkap */
    D.sort(([p],[q])=>(p==='rujukan/unit')-(q==='rujukan/unit'));let n=0;for(const [p,d] of D){await F.setDoc(F.doc(fs,p),d);el('gs').textContent=`Memuatkan ${++n} daripada ${D.length}…`}buka()}catch(r){console.error(r);ralat(r.salah||r instanceof SyntaxError?'Fail ini bukan fail data DKS.':'Data tidak dapat disimpan. Semak peraturan Firestore, kemudian cuba lagi.')}}}
let dibuka=false;
function buka(){if(dibuka)return;dibuka=true;F.onSnapshot(F.collection(fs,'aset'),s=>{s.docChanges().forEach(c=>{if(c.type==='removed')delete aset[c.doc.id];else aset[c.doc.id]=c.doc.data().data});dispatchEvent(new Event('dks-aset'))},console.warn);g.hidden=true;g.innerHTML='';sedia(true)}

/* ---------- Antara muka pangkalan data ---------- */
const satu=d=>({id:d.id,exists:d.exists(),data:()=>d.data(),metadata:d.metadata}),banyak=s=>({docs:s.docs.map(satu),metadata:s.metadata});
const dok=r=>({id:r.id,get:async()=>satu(await F.getDoc(r)),set:d=>F.setDoc(r,d),delete:()=>F.deleteDoc(r),
  /* Seperti dalam Claude: gabung hingga ke dalam, dan gagal jika dokumen tiada */
  update:async d=>{if(!(await F.getDoc(r)).exists())throw{code:'not_found'};await F.setDoc(r,d,{merge:true})},onSnapshot:(f,e)=>F.onSnapshot(r,s=>f(satu(s)),e)});
const kol=c=>({doc:i=>dok(i?F.doc(c,i):F.doc(c)),get:async()=>banyak(await F.getDocs(c)),onSnapshot:(f,e)=>F.onSnapshot(c,s=>f(banyak(s)),e)});
const NS={
db:{doc:p=>dok(F.doc(fs,p)),collection:p=>kol(F.collection(fs,p))},
user:{id:async()=>aku.uid,isOwner:async()=>admin,profiles:async ids=>{const o={};const s=await F.getDocs(F.collection(fs,'daftar'));s.docs.forEach(d=>o[d.id]={name:d.data().emel||''});o[aku.uid]={name:aku.email};return o}},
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
    let pertama=true;
    henti=F.onSnapshot(F.doc(fs,'peranan',u.uid),async s=>{const p=s.data()?.peranan;if(p&&p!=='tiada')return buka();if(dibuka)return location.reload();
      if(p==='tiada')return papar('Akses telah ditarik',`<p class="sub">Hubungi admin DKS jika ini satu kesilapan.</p>${akaun()}`),pasangTukar();
      if(!pertama)return;pertama=false;let d;try{d=(await F.getDoc(F.doc(fs,'daftar',u.uid))).data()}catch{}d?skrinTunggu(d.nama):skrinDaftar()},e=>{console.error(e);papar('Akses tidak dapat disemak',`<p class="sub">Muat semula halaman. Jika masih gagal, hubungi admin DKS.</p>${akaun()}`);pasangTukar()});
  });
})();
})();
