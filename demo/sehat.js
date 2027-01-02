/* Minum dan peregangan: panelnya di tab Rutin, ajakannya muncul di notch. Lama di depan laptop dikabari aplikasi tiap 30 detik. */
const nm=(d=', ')=>S.kar.nama?d+S.kar.nama:'',hariIni=()=>new Date().toLocaleDateString('en-CA'),menit=n=>n*60000,mulaiNyala=Date.now();
const lamaJ=m=>{const j=Math.floor(m/60),s=Math.round(m%60);return[j&&j+' jam',(s||!j)&&s+' menit'].filter(Boolean).join(' ')},jamTeks=m=>String(Math.floor(m/30)/2).replace('.',',')+' jam';
const JEDA_M=[[0,'Mati'],[30,'30 mnt'],[60,'1 jam'],[120,'2 jam'],[180,'3 jam']],JEDA_R=[[0,'Mati'],[60,'1 jam'],[90,'1,5 jam'],[120,'2 jam'],[180,'3 jam']];
let sejak=Date.now(),tundaM=0,tundaR=0,regangAkhir=0;

/* ---- ajakan di notch ---- */
let ta,ajakKini=null;const sibukN=()=>['buka','kabar','hud','ajak'].some(c=>N.classList.contains(c));
function ajak(o){if(sibukN())return false;ajakKini=o;$('#aj').textContent=o.j;$('#ai').textContent=o.i;$('#ag').innerHTML=o.g||'';$('#ag').className=o.kelas||'';$('#ab').replaceChildren(...(o.t||[]).map(([n,f,u])=>el('button',{className:u?'aksi':'klr',textContent:n,onclick:()=>{selesaiAjak();f?.()}})));
 $('#pita').replaceChildren(...(o.raya?Array.from({length:22},(_,i)=>{const p=el('i');p.style.cssText='left:'+(4+i*4.300)+'%;--w:'+['var(--a)','var(--pink)','var(--biru)','var(--jingga)'][i%4]+';--d:'+(i*7%10*.07).toFixed(2)+'s;--p:'+((i*13%9-4)*7)+'px';return p}):[]));
 o.siap?.();N.classList.toggle('raya',!!o.raya);mata(false);clearTimeout(tm);N.classList.add('ajak');bentuk(true);hitungAjak(o.lama||20000);return true}
const hitungAjak=t=>{clearTimeout(ta);ta=setTimeout(()=>{const o=ajakKini;selesaiAjak();o?.lewat?.()},t)};
function selesaiAjak(){clearTimeout(ta);ajakKini=null;N.classList.remove('ajak','raya');bentuk(true);const n=antreK.shift();if(n)setTimeout(()=>kabar(...n),600)}
/* kepotong volume atau notch dibuka: ajakannya belum dianggap selesai, nanti muncul lagi */
function batalAjak(){if(!ajakKini)return;clearTimeout(ta);ajakKini=null;N.classList.remove('ajak','raya')}

/* ---- minum ---- */
const M=()=>{const m=S.minum;return{...m,n:m.tgl===hariIni()?m.n:0}},simpanM=p=>{S.minum={...M(),tgl:hariIni(),...p};if('n'in p)catat('m',p.n,true);ceruk.kirim('simpan',{minum:S.minum});gambarMinum()};
const liter=n=>(n*250).toLocaleString('id-ID')+' ml',GELAS='<svg viewBox="0 0 60 70" aria-hidden="true"><defs><clipPath id="IDK"><path d="M9 6h42l-5 54a5 5 0 0 1-5 4.500H19a5 5 0 0 1-5-4.500Z"/></clipPath></defs><g clip-path="url(#IDK)"><rect class="gl" width="60" height="70"/><g class="air"><path d="M-60 6q7.500-6 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0V80H-60Z"/></g></g><path class="bb" d="M9 6h42l-5 54a5 5 0 0 1-5 4.500H19a5 5 0 0 1-5-4.500Z"/></svg>';let noG=0;const gelas=()=>GELAS.replaceAll('IDK','gk'+ ++noG);
function minum(d){const m=M(),n=Math.max(0,Math.min(40,m.n+d));if(n===m.n)return;simpanM(d>0?{n,akhir:Date.now()}:{n});tundaM=0;
 if(d>0&&n===m.target)rayakan();else if(d>0&&!N.classList.contains('buka'))setTimeout(()=>kabar('Mantap'+nm(),n<m.target?'Kurang '+(m.target-n)+' gelas lagi hari ini':'Udah '+n+' gelas hari ini'),500)}
function rayakan(){const m=M();N.classList.remove('buka','kabar');clearTimeout(km);segar();ajak({j:'Selamat'+nm()+'!',i:'Target '+m.target+' gelas hari ini tercapai. Badan kamu pasti senang.',g:'<span data-cicak></span>',raya:true,lama:8000});gambarKar()}
function gambarMinum(){const m=M(),k=m.target-m.n;$('#mg').style.setProperty('--isi',Math.min(1,m.n/m.target));$('#mn').textContent=m.n+'/'+m.target;$('#mj').textContent=k>0?m.n?'Kurang '+k+' gelas lagi':'Belum minum hari ini':'Target hari ini tercapai';$('#mi').textContent=liter(m.n)+' dari '+liter(m.target)+', 1 gelas 250 ml';$('#mk').disabled=!m.n;$('#mt').textContent=m.target+' gelas';$('#mt-').disabled=m.target<=1;$('#mt\\+').disabled=m.target>=20;isi($('#mjd'),JEDA_M,m.jeda,v=>simpanM({jeda:v,akhir:Date.now()}))}
$('#mp').onclick=()=>minum(1);$('#mk').onclick=()=>minum(-1);$('#mt-').onclick=()=>simpanM({target:Math.max(1,M().target-1)});$('#mt\\+').onclick=()=>simpanM({target:Math.min(20,M().target+1)});

/* ---- peregangan ---- */
const GERAK=[['leher','Leher','Miringkan kepala ke kanan, lalu ke kiri. Tahan sebentar di tiap sisi.'],['bahu','Bahu','Angkat bahu ke arah telinga, tahan, lalu lepas pelan.'],['tangan','Tangan','Kaitkan jari di atas kepala, lalu dorong ke atas.'],['pinggang','Pinggang','Satu tangan ke atas, condongkan badan ke samping. Lalu ganti sisi.'],['mata','Mata','Lihat sesuatu yang jauh, lirik kanan kiri, sambil berkedip pelan.']],LAMA_G=20;
/* satu badan, kulit dan rambut mengikuti karakter pemakai. Tiap gerakan = beberapa pose lengkap; leher, badan, dan lengan dihitung dari pose yang sama, jadi sambungannya tidak pernah lepas.
   m = condong badan, k = miring kepala, b = bahu naik [kiri, kanan], n = kepala naik turun, L/R = lengan [siku1, siku2, tangan]; 'P' di depan = titik tetap, tidak ikut condong */
const TURUN=[[27,116,23,132,27,154],[85,116,89,132,85,154]],POSE={
 leher:[{},{m:-2,k:19,b:[-1.5,1]},{m:2,k:-19,b:[1,-1.5]}],
 bahu:[{},{b:[10,10],n:2.5},{b:[-1.5,-1.5],n:-.5}],
 tangan:[{L:[8,92,6,46,50,24],R:[104,92,106,46,62,24],b:[3,3]},{L:[21,76,20,38,51,11],R:[91,76,92,38,61,11],b:[7,7],n:-1.5}],
 pinggang:[{},{m:3,b:[4,0],L:[20,98,8,84,2,62],R:['P',97,118,104,124,83,138]},{m:13,k:5,b:[8,-1],L:[19,78,22,28,66,16],R:['P',103,116,110,128,84,139]},{m:-3,b:[0,4],R:[92,98,104,84,110,62],L:['P',15,118,8,124,29,138]},{m:-13,k:-5,b:[-1,8],R:[93,78,90,28,46,16],L:['P',9,116,2,128,28,139]}],
 mata:[{},{k:2.5,n:.3,x:2.3},{k:-2.5,n:.3,x:-2.3}]},UTAMA={leher:1,bahu:1,tangan:1,pinggang:2,mata:0};
/* jadwal: [lama putaran (detik), [waktu, pose], ...]. Pose yang sama berurutan = lagi ditahan, dan waktu itu tidak ada yang digambar ulang */
const JADWAL={leher:[6.4,[0,0],[.5,0],[1.6,1],[2.7,1],[4.3,2],[5.4,2],[6.4,0]],bahu:[4.2,[0,0],[.5,0],[1.6,1],[2.6,1],[3.1,2],[3.7,0],[4.2,0]],tangan:[5,[0,0],[.5,0],[2,1],[3.6,1],[4.7,0],[5,0]],pinggang:[10.4,[0,0],[.3,0],[1.1,1],[2,2],[3.6,2],[4.4,1],[5.2,0],[5.5,0],[6.3,3],[7.2,4],[8.8,4],[9.6,3],[10.4,0]],mata:[6.6,[0,0],[.5,0],[1.3,1],[2.7,1],[3.9,2],[5.3,2],[6.2,0],[6.6,0]]},KEDIP=[.2,2.3,2.55,4.9];
const putar=(x,y,d,cx,cy)=>{const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]},campur=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>campur(v,b[i],t)):a+(b-a)*t;
/* semua pose dibikin sama bentuknya [m, k, [bahu], n, x, [lengan kiri], [lengan kanan]] biar bisa dicampur */
const rataP=({m=0,k=0,b=[0,0],n=0,x=0,L=TURUN[0],R=TURUN[1]})=>[m,k,b,n,x,...[L,R].map(a=>a[0]==='P'?a.slice(1):[0,2,4].flatMap(i=>putar(a[i],a[i+1],m,56,150)))],POSE_R=Object.fromEntries(Object.entries(POSE).map(([g,l])=>[g,l.map(rataP)]));
function bentukP([m,k,[bl,br],n,x,L,R]){const r1=v=>Math.round(v*100)/100,P=(x,y)=>putar(x,y,m,56,150).map(r1).join(' '),G=(x,y,d)=>'translate('+r1(x)+' '+r1(y)+')'+(d?' rotate('+r1(d)+')':''),lengan=(a,x,y)=>'M'+P(x,y)+'C'+a.map(r1).join(' ');
 const [hx,hy]=putar(56,84+n,m,56,150),[lx,ly]=putar(56,67+n,k,56,84+n);
 return{badan:'M34 156Q36 130 '+P(31,114-bl*.5)+'Q'+P(23,97-bl)+' '+P(38,92.5-bl*.85)+'Q'+P(45.5,90.5-bl*.35)+' '+P(47.5,85.5)+'Q'+P(56,95)+' '+P(64.5,85.5)+'Q'+P(66.5,90.5-br*.35)+' '+P(74,92.5-br*.85)+'Q'+P(89,97-br)+' '+P(81,114-br*.5)+'Q76 130 78 156Z',
  leher:'M'+P(56,97)+'Q'+P(56,83)+' '+P(lx,ly),kepala:G(hx,hy,m+k)+' translate(-56 -84)',kiri:lengan(L,35,104-bl),kanan:lengan(R,77,104-br),tkiri:G(L[4],L[5]),tkanan:G(R[4],R[5]),jari:G((L[4]+R[4])/2,L[5]),lirik:G(x,0)}}
/* bergerak cuma selama notch kelihatan: dimulai dari animationstart di .org, berhenti sendiri waktu notch menutup atau gambarnya diganti */
function hidupkan(sv){if(sv.hidup)return;sv.hidup=true;const g=sv.dataset.g,[lama,...J]=JADWAL[g],PR=POSE_R[g],mulai=performance.now(),kd=sv.querySelectorAll('.kd'),el=[...sv.querySelectorAll('[data-p]')].map(e=>[e,e.dataset.p,e.tagName==='path'?'d':'transform','']);let akhirM=null;
 (function langkah(){if(!sv.isConnected||document.hidden||!N.matches('.buka,.ajak')||!sv.checkVisibility()){sv.hidup=false;kd.forEach(e=>e.removeAttribute('transform'));return}
  const s=(performance.now()-mulai)/1000%lama,i=J.findIndex(([w],i)=>s<(J[i+1]?.[0]??lama)),[w0,p0]=J[i],[w1,p1]=J[i+1]||[lama,p0],u=p0===p1?0:(s-w0)/(w1-w0),h=u*u*(3-2*u),B=bentukP(campur(PR[p0],PR[p1],h));
  for(const x of el){const v=B[x[1]];if(v!==x[3]){x[0].setAttribute(x[2],v);x[3]=v}}
  const m=KEDIP.some(w=>s>=w&&s<w+.13);if(m!==akhirM){akhirM=m;kd.forEach(e=>e.setAttribute('transform',m?'translate(0 47.7) scale(1 .1)':''))}
  /* lagi ditahan: tidur sampai ada yang perlu digambar lagi */const nanti=p0!==p1?.033:Math.max(.02,Math.min(w1,...KEDIP.flatMap(w=>[w,w+.13]).filter(w=>w>s))-s+.004);setTimeout(langkah,nanti*1000)})()}
document.addEventListener('animationstart',e=>{if(e.animationName==='orang')hidupkan(e.target)});
function orang(g){const k=S.kar,cck=k.j==='cicak',kl=cck?'#f0c8a0':KULIT[k.c]||'#f0c8a0',hj=k.j==='wanita'&&k.rw==='hijab',rb=hj?W_HIJAB[k.h]:cck?'#3a2a20':W_RAMBUT[k.w]||'#3a2a20',pj=k.j==='wanita'&&!hj,BJ='var(--bj)',u=bentukP(POSE_R[g][UTAMA[g]]);
 const D=(n,x)=>'<path data-p="'+n+'" d="'+u[n]+'" '+x+'/>',T=(n,isi)=>'<g data-p="'+n+'" transform="'+u[n]+'">'+isi+'</g>',gr=(w,c,x='')=>'fill="none" stroke="'+c+'" stroke-width="'+w+'" '+x;
 const BL='color-mix(in srgb,'+BJ+' 95.5%,#000)',lengan=n=>g==='mata'?'':D(n,gr(10.5,kl,'stroke-linecap="round" pathLength="100" stroke-dasharray="100 200" stroke-dashoffset="-18"'))+(g!=='pinggang'?'':T('t'+n,'<circle r="6.3" fill="'+kl+'"/>'))+D(n,gr(14.5,BL,'pathLength="100" stroke-dasharray="'+(/* hijab: lengan panjang sampai pergelangan */hj?g==='tangan'?84:g==='pinggang'?88:100:g==='tangan'||g==='pinggang'?30:44)+' 200"'));
 const mt=x=>'<g class="kd"><ellipse cx="'+x+'" cy="53" rx="'+(g==='mata'?5.2:0)+'" ry="4.6" fill="#fff"/><g data-p="lirik"><circle cx="'+x+'" cy="53" r="2.7" fill="#2b221d"/><circle cx="'+(x+.9)+'" cy="52" r=".8" fill="#fff"/></g></g><path d="M'+(x-4)+' 46.3q4-2.3 8 0" '+gr(1.5,hj?'#3a2a20':rb,'stroke-linecap="round" opacity=".8"')+'/>';
 const blk=hj?'<path d="M30 52a26 27 0 0 1 52 0q1 22-7 34H37q-8-12-7-34Z" fill="'+rb+'"/>':pj?'<path d="M31 50a25 25 0 0 1 50 0q1 24 5 42-30 9-60 0 4-18 5-42Z" fill="'+rb+'"/>':'';
 const muka=(hj?'<path d="M31 50a25 24 0 0 1 50 0q1 22-9 33-16 7-32 0-10-11-9-33Z" fill="'+rb+'"/><ellipse cx="56" cy="55" rx="18" ry="19" fill="'+kl+'"/>':'<circle cx="34.5" cy="55" r="4" fill="'+kl+'"/><circle cx="77.5" cy="55" r="4" fill="'+kl+'"/><path d="M34.5 51a21.5 21.5 0 0 1 43 0q0 12-7 18-7.5 6-14.5 6t-14.5-6q-7-6-7-18Z" fill="'+kl+'"/><path d="M33.5 53Q31 26 56 26T78.5 53Q75 41 63 39 49 46 38 42q-3 4-4.5 11Z" fill="'+rb+'"/>')+mt(48)+mt(64)+'<path d="M51.5 63q4.5 3.8 9 0" '+gr(1.9,'#a0524a','stroke-linecap="round"')+'/><circle cx="42.5" cy="61" r="3.2" fill="#e88" opacity=".35"/><circle cx="69.5" cy="61" r="3.2" fill="#e88" opacity=".35"/>';
 const isi=(blk?T('kepala',blk):'')+D('leher',gr(hj?24:15,hj?rb:kl))+(hj?'':D('leher',gr(15,'#000','opacity=".13" pathLength="100" stroke-dasharray="0 38 100"')))+D('badan','fill="'+BJ+'"')+(hj?T('kepala','<path d="M33 72q23-6 46 0 5 20-7 31-16 8-32 0-12-11-7-31Z" fill="'+rb+'"/>'):'')+lengan('kiri')+lengan('kanan')+(g==='tangan'?T('jari','<rect x="-11" y="-7" width="22" height="13" rx="6.5" fill="'+kl+'"/><path d="M-4.5-6v5M0-6.5v5.5M4.5-6v5" stroke="#000" stroke-opacity=".2" stroke-width="1.2" stroke-linecap="round"/>'):'')+T('kepala',muka);
 return'<svg class="org o-'+g+'" data-g="'+g+'" viewBox="0 0 112 146" aria-hidden="true">'+(g==='mata'?'<g transform="translate(-39.2 -34) scale(1.7)">'+isi+'</g>':isi)+'</svg>'}
let gk=0,sisaG=0,jalanG=false,tgk;
function gambarRegang(gb){const[g,n,d]=GERAK[gk];if(gb||$('#rg').dataset.g!==g+JSON.stringify(S.kar)){$('#rg').innerHTML=orang(g);$('#rg').dataset.g=g+JSON.stringify(S.kar)}$('#rj').textContent=n;$('#ri').textContent=d;$('#rgo').textContent=jalanG?'Berhenti':'Mulai';$('#rl').hidden=!jalanG;$('#rl').textContent=gk<GERAK.length-1?'Lewati':'Selesai';
 $('#rs').textContent=jalanG?sisaG+' detik':lamaJ((Date.now()-sejak)/60000)+' di laptop';isi($('#rc'),GERAK.map(([,n],i)=>[i,n]),gk,v=>{gk=v;sisaG=LAMA_G;gambarRegang()});isi($('#rjd'),JEDA_R,S.regang.jeda,v=>{S.regang.jeda=v;ceruk.kirim('simpan',{regang:{jeda:v}});gambarRegang()});$('#rb').style.width=jalanG?(1-sisaG/LAMA_G)*100+'%':'0'}
function berhentiG(){clearInterval(tgk);jalanG=false;gk=0;gambarRegang()}
function beresG(){berhentiG();catat('r',1);regangAkhir=Date.now();tundaR=0;N.classList.remove('buka');segar();bentuk(true);setTimeout(()=>kabar('Mantap'+nm()+', beres!','Badan lebih enteng, yuk lanjut lagi'),450)}
const lanjutG=()=>{if(gk<GERAK.length-1){gk++;sisaG=LAMA_G;gambarRegang()}else beresG()};
function mulaiG(){jalanG=true;sisaG=LAMA_G;clearInterval(tgk);tgk=setInterval(()=>{if(--sisaG<=0)lanjutG();else gambarRegang()},1000);gambarRegang()}
$('#rgo').onclick=()=>jalanG?berhentiG():(mulaiG());$('#rl').onclick=lanjutG;
const bukaRutin=i=>{pilih('fokus');$$('#p-fokus .kel button')[i].click();tahan=Date.now()+8000;buka()};

/* ---- kapan mengajak ---- */
function cekSehat(diam=0){if(!S||document.hidden||jalan()||jalanG||sibukN()||diam>=300)return;const n=Date.now(),R=S.regang,m=M();
 const lamaR=n-Math.max(sejak,regangAkhir);if(R.jeda&&lamaR>=menit(R.jeda)&&n>=tundaR){const g=GERAK[Math.floor(n/60000)%3][0];ajak({j:'Stretching dulu sebentar'+nm(),i:'Kamu sudah lihat laptop lebih dari '+jamTeks((n-Math.max(sejak,regangAkhir))/60000)+'. Sebelum lanjut, yuk peregangan dikit.',g:orang(g),kelas:'or',lama:25000,t:[['Nanti',()=>{tundaR=Date.now()+menit(10)}],['Yuk, mulai',()=>{gk=0;bukaRutin(2);mulaiG()},1]],lewat:()=>{tundaR=Date.now()+menit(10)}});return}
 if(m.jeda&&m.n<m.target&&n-Math.max(m.akhir||0,mulaiNyala)>=menit(m.jeda)&&n>=tundaM)ajak({j:'Waktunya minum'+nm(),i:m.n?'Baru '+m.n+' dari '+m.target+' gelas hari ini. Yuk, segelas dulu.':'Hari ini belum minum. Yuk, mulai dari segelas.',g:gelas(),kelas:'gls',t:[['Nanti',()=>{tundaM=Date.now()+menit(15)}],['Sudah minum',()=>minum(1),1]],lewat:()=>{tundaM=Date.now()+menit(Math.min(30,m.jeda))}});if(ajakKini)$('#ag').style.setProperty('--isi',Math.max(.15,m.n/m.target))}
$('#mg').insertAdjacentHTML('afterbegin',gelas());
const gambarSehat=()=>{gambarMinum();gambarRegang()};

/* ---- baterai: penuh, tinggal 20%, dan tinggal 10%; masing-masing sekali sampai keadaannya berubah ---- */
let jarB=null,sudahP=null,rendahB=101,tungguB=null,tb2;
const gambarBat=(n,c)=>'<svg viewBox="0 0 60 34" aria-hidden="true" style="color:var(--'+c+')"><rect x="3" y="5" width="47" height="24" rx="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M55 13v8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><rect x="8" y="10" width="'+Math.max(4,n/100*37)+'" height="14" rx="3.500" fill="currentColor"/></svg>';
function cekBat(){return;if(!S||!batL||jarB&&!jarB.ada)return;const n=batL.n,colok=jarB?jarB.colok:batL.isi,isiB=jarB?jarB.isi:batL.isi,penuh=colok&&(n>=100||!isiB&&n>=95);
 /* penuh cuma dikabari kalau tadinya belum penuh, jadi laptop yang selalu dicolok tidak diingatkan terus */if(!colok)sudahP=false;else if(!penuh){if(sudahP===null)sudahP=false}else{if(sudahP===false)tungguB='penuh';sudahP=true}
 if(colok){rendahB=101;if(tungguB==='rendah')tungguB=null;if(ajakKini?.bat==='rendah')selesaiAjak()}else{if(tungguB==='penuh')tungguB=null;if(ajakKini?.bat==='penuh')selesaiAjak();if(n>25)rendahB=101;const b=n<=10?10:n<=20?20:0;if(b&&b<rendahB){rendahB=b;tungguB='rendah'}}
 kabarBat()}
function kabarBat(){clearTimeout(tb2);if(!tungguB)return;const n=batL.n,p=tungguB==='penuh';if(!document.hidden&&ajak(p?{bat:'penuh',j:'Baterai udah penuh'+nm(),i:'Chargernya boleh dicabut sekarang.',g:gambarBat(100,'hijau'),kelas:'btr hj',lama:12000,t:[['Oke',null,1]]}:{bat:'rendah',j:'Baterai tinggal '+n+'%'+nm(),i:n<=10?'Colok charger sekarang, biar laptopnya nggak mati.':'Colok charger dulu, yuk.',g:gambarBat(n,'merah'),kelas:'btr mr',lama:n<=10?20000:12000,t:[['Oke',null,1]]}))tungguB=null;else tb2=setTimeout(kabarBat,5000)}
