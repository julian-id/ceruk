/* Minum dan peregangan: panelnya di tab Rutin, ajakannya muncul di notch. Lama di depan laptop dikabari aplikasi tiap 30 detik. */
const nm=(d=', ')=>S.kar.nama?d+S.kar.nama:'',hariIni=()=>new Date().toLocaleDateString('en-CA'),menit=n=>n*60000,mulaiNyala=Date.now();
const lamaJ=m=>{const j=Math.floor(m/60),s=Math.round(m%60);return[j&&j+' jam',(s||!j)&&s+' menit'].filter(Boolean).join(' ')},jamTeks=m=>String(Math.floor(m/30)/2).replace('.',',')+' jam';
const JEDA_M=[[0,'Mati'],[30,'30 mnt'],[60,'1 jam'],[120,'2 jam'],[180,'3 jam']],JEDA_R=[[0,'Mati'],[60,'1 jam'],[90,'1,5 jam'],[120,'2 jam'],[180,'3 jam']];
let sejak=Date.now(),tundaM=0,tundaR=0,regangAkhir=0;

/* ---- ajakan di notch ---- */
let ta,ajakKini=null;const sibukN=()=>['buka','kabar','hud','ajak'].some(c=>N.classList.contains(c));
function ajak(o){if(sibukN())return false;ajakKini=o;$('#aj').textContent=o.j;$('#ai').textContent=o.i;$('#ag').innerHTML=o.g||'';$('#ag').className=o.kelas||'';$('#ab').replaceChildren(...(o.t||[]).map(([n,f,u])=>el('button',{className:u?'aksi':'klr',textContent:n,onclick:()=>{selesaiAjak();f?.()}})));
 $('#pita').replaceChildren(...(o.raya?Array.from({length:22},(_,i)=>{const p=el('i');p.style.cssText='left:'+(4+i*4.300)+'%;--w:'+['var(--a)','var(--pink)','var(--biru)','var(--jingga)'][i%4]+';--d:'+(i*7%10*.07).toFixed(2)+'s;--p:'+((i*13%9-4)*7)+'px';return p}):[]));
 N.classList.toggle('raya',!!o.raya);mata(false);clearTimeout(tm);N.classList.add('ajak');bentuk(true);hitungAjak(o.lama||20000);return true}
const hitungAjak=t=>{clearTimeout(ta);ta=setTimeout(()=>{const o=ajakKini;selesaiAjak();o?.lewat?.()},t)};
function selesaiAjak(){clearTimeout(ta);ajakKini=null;N.classList.remove('ajak','raya');bentuk(true);const n=antreK.shift();if(n)setTimeout(()=>kabar(...n),600)}
/* kepotong volume atau notch dibuka: ajakannya belum dianggap selesai, nanti muncul lagi */
function batalAjak(){if(!ajakKini)return;clearTimeout(ta);ajakKini=null;N.classList.remove('ajak','raya')}

/* ---- minum ---- */
const M=()=>{const m=S.minum;return{...m,n:m.tgl===hariIni()?m.n:0}},simpanM=p=>{S.minum={...M(),tgl:hariIni(),...p};ceruk.kirim('simpan',{minum:S.minum});gambarMinum()};
const liter=n=>(n*250).toLocaleString('id-ID')+' ml',GELAS='<svg viewBox="0 0 60 70" aria-hidden="true"><defs><clipPath id="IDK"><path d="M9 6h42l-5 54a5 5 0 0 1-5 4.500H19a5 5 0 0 1-5-4.500Z"/></clipPath></defs><g clip-path="url(#IDK)"><rect class="gl" width="60" height="70"/><g class="air"><path d="M-60 6q7.500-6 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0V80H-60Z"/></g></g><path class="bb" d="M9 6h42l-5 54a5 5 0 0 1-5 4.500H19a5 5 0 0 1-5-4.500Z"/></svg>';let noG=0;const gelas=()=>GELAS.replaceAll('IDK','gk'+ ++noG);
function minum(d){const m=M(),n=Math.max(0,Math.min(40,m.n+d));if(n===m.n)return;simpanM(d>0?{n,akhir:Date.now()}:{n});tundaM=0;
 if(d>0&&n===m.target)rayakan();else if(d>0&&!N.classList.contains('buka'))setTimeout(()=>kabar('Mantap'+nm(),n<m.target?'Kurang '+(m.target-n)+' gelas lagi hari ini':'Udah '+n+' gelas hari ini'),500)}
function rayakan(){const m=M();N.classList.remove('buka','kabar');clearTimeout(km);segar();ajak({j:'Selamat'+nm()+'!',i:'Target '+m.target+' gelas hari ini tercapai. Badan kamu pasti senang.',g:'<span data-cicak></span>',raya:true,lama:8000});gambarKar()}
function gambarMinum(){const m=M(),k=m.target-m.n;$('#mg').style.setProperty('--isi',Math.min(1,m.n/m.target));$('#mn').textContent=m.n+'/'+m.target;$('#mj').textContent=k>0?m.n?'Kurang '+k+' gelas lagi':'Belum minum hari ini':'Target hari ini tercapai';$('#mi').textContent=liter(m.n)+' dari '+liter(m.target)+', 1 gelas 250 ml';$('#mk').disabled=!m.n;$('#mt').textContent=m.target+' gelas';$('#mt-').disabled=m.target<=1;$('#mt\\+').disabled=m.target>=20;isi($('#mjd'),JEDA_M,m.jeda,v=>simpanM({jeda:v,akhir:Date.now()}))}
$('#mp').onclick=()=>minum(1);$('#mk').onclick=()=>minum(-1);$('#mt-').onclick=()=>simpanM({target:Math.max(1,M().target-1)});$('#mt\\+').onclick=()=>simpanM({target:Math.min(20,M().target+1)});

/* ---- peregangan ---- */
const GERAK=[['leher','Leher','Miringkan kepala ke kanan, lalu ke kiri. Tahan sebentar di tiap sisi.'],['bahu','Bahu','Angkat bahu ke arah telinga, tahan, lalu lepas pelan.'],['tangan','Tangan','Kaitkan jari di atas kepala, lalu dorong ke atas.'],['pinggang','Pinggang','Satu tangan ke atas, condongkan badan ke samping. Lalu ganti sisi.'],['mata','Mata','Lihat sesuatu yang jauh, lirik kanan kiri, sambil berkedip pelan.']],LAMA_G=20;
/* satu badan dengan kulit dan rambut mengikuti karakter pemakai; yang bergerak cuma bagian yang dilatih */
function orang(g){const k=S.kar,kl=k.j==='cicak'?'#f0c8a0':KULIT[k.c]||'#f0c8a0',hj=k.j==='wanita'&&k.rw==='hijab',rb=hj?W_HIJAB[k.h]:k.j==='cicak'?'#3a2a20':W_RAMBUT[k.w]||'#3a2a20',pj=k.j==='wanita'&&!hj,L=(d,w,c)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>',BJ='var(--bj)';
 const lengan=(d,tx,ty)=>L(d,12,BJ)+'<circle cx="'+tx+'" cy="'+ty+'" r="6" fill="'+kl+'"/>',kiri=lengan('M37 98Q26 112 27 128',27,132),kanan=lengan('M75 98Q86 112 85 128',85,132);
 const mt=x=>'<g class="kd"><ellipse cx="'+x+'" cy="53" rx="'+(g==='mata'?5:0)+'" ry="4.500" fill="#fff"/><circle class="bm" cx="'+x+'" cy="53" r="2.600" fill="#2b221d"/></g>';
 const kpl='<g class="kpl">'+(hj?'<path d="M30 52a26 27 0 0 1 52 0q2 24-8 32H38q-10-8-8-32Z" fill="'+rb+'"/>':pj?'<path d="M31 50a25 25 0 0 1 50 0q1 20 3 32H28q2-12 3-32Z" fill="'+rb+'"/>':'')+'<rect x="50" y="68" width="12" height="17" rx="6" fill="'+kl+'"/>'+(hj?'<circle cx="56" cy="54" r="18.500" fill="'+kl+'"/>':'<circle cx="34.500" cy="55" r="4" fill="'+kl+'"/><circle cx="77.500" cy="55" r="4" fill="'+kl+'"/><circle cx="56" cy="52" r="21.500" fill="'+kl+'"/><path d="M33.500 52Q32 27 56 27T78.500 52Q74 40 62 39 48 46 38 42q-3 4-4.500 10Z" fill="'+rb+'"/>')+mt(48)+mt(64)+'<path d="M51 62q5 4 10 0" fill="none" stroke="#a0524a" stroke-width="2" stroke-linecap="round"/><circle cx="42.500" cy="60" r="3" fill="#e88" opacity=".35"/><circle cx="69.500" cy="60" r="3" fill="#e88" opacity=".35"/></g>',bdn='<path d="M31 146v-40q0-20 19-22h12q19 2 19 22v40Z" fill="'+BJ+'"/><path d="M49 84q7 8 14 0" fill="'+kl+'"/>';
 const isiO={leher:'<g>'+bdn+kiri+kanan+'</g>'+kpl,bahu:'<g class="bdn">'+bdn+kiri+kanan+'</g>'+kpl,tangan:bdn+kpl+'<g class="atas">'+L('M37 98Q14 58 50 18',11,BJ)+L('M75 98Q98 58 62 18',11,BJ)+'<rect x="46" y="10" width="20" height="12" rx="6" fill="'+kl+'"/></g>',pinggang:'<g class="sisi"><g class="cdg">'+bdn+L('M75 98Q95 112 80 128',11,BJ)+kpl+lengan('M37 98Q14 50 58 17',62,16)+'</g></g>',mata:'<g transform="translate(-39.200 -34) scale(1.700)">'+bdn+kpl+'</g>'}[g];
 return'<svg class="org o-'+g+'" viewBox="0 0 112 146" aria-hidden="true">'+isiO+'</svg>'}
let gk=0,sisaG=0,jalanG=false,tgk;
function gambarRegang(gb){const[g,n,d]=GERAK[gk];if(gb||$('#rg').dataset.g!==g+JSON.stringify(S.kar)){$('#rg').innerHTML=orang(g);$('#rg').dataset.g=g+JSON.stringify(S.kar)}$('#rg').classList.toggle('balik',jalanG&&sisaG<=LAMA_G/2);$('#rj').textContent=n;$('#ri').textContent=d;$('#rgo').textContent=jalanG?'Berhenti':'Mulai';$('#rl').hidden=!jalanG;$('#rl').textContent=gk<GERAK.length-1?'Lewati':'Selesai';
 $('#rs').textContent=jalanG?sisaG+' detik':lamaJ((Date.now()-sejak)/60000)+' di laptop';isi($('#rc'),GERAK.map(([,n],i)=>[i,n]),gk,v=>{gk=v;sisaG=LAMA_G;gambarRegang()});isi($('#rjd'),JEDA_R,S.regang.jeda,v=>{S.regang.jeda=v;ceruk.kirim('simpan',{regang:{jeda:v}});gambarRegang()});$('#rb').style.width=jalanG?(1-sisaG/LAMA_G)*100+'%':'0'}
function berhentiG(){clearInterval(tgk);jalanG=false;gk=0;gambarRegang()}
function beresG(){berhentiG();regangAkhir=Date.now();tundaR=0;N.classList.remove('buka');segar();bentuk(true);setTimeout(()=>kabar('Mantap'+nm()+', beres!','Badan lebih enteng, yuk lanjut lagi'),450)}
const lanjutG=()=>{if(gk<GERAK.length-1){gk++;sisaG=LAMA_G;gambarRegang()}else beresG()};
function mulaiG(){jalanG=true;sisaG=LAMA_G;clearInterval(tgk);tgk=setInterval(()=>{if(--sisaG<=0)lanjutG();else gambarRegang()},1000);gambarRegang()}
$('#rgo').onclick=()=>jalanG?berhentiG():(mulaiG());$('#rl').onclick=lanjutG;
const bukaRutin=i=>{pilih('fokus');$$('#p-fokus .kel button')[i].click();tahan=Date.now()+8000;buka()};

/* ---- kapan mengajak ---- */
function cekSehat(diam=0){if(!S||document.hidden||jalan()||jalanG||sibukN()||diam>=300)return;const n=Date.now(),R=S.regang,m=M();
 const lamaR=n-Math.max(sejak,regangAkhir);if(R.jeda&&lamaR>=menit(R.jeda)&&n>=tundaR){const g=GERAK[Math.floor(n/60000)%3][0];ajak({j:'Stretching dulu sebentar'+nm(),i:'Kamu sudah lihat laptop lebih dari '+jamTeks((n-Math.max(sejak,regangAkhir))/60000)+'. Sebelum lanjut, yuk peregangan dikit.',g:orang(g),kelas:'or',lama:25000,t:[['Nanti',()=>{tundaR=Date.now()+menit(10)}],['Yuk, mulai',()=>{gk=0;bukaRutin(2);mulaiG()},1]],lewat:()=>{tundaR=Date.now()+menit(10)}});return}
 if(m.jeda&&m.n<m.target&&n-Math.max(m.akhir||0,mulaiNyala)>=menit(m.jeda)&&n>=tundaM)ajak({j:'Waktunya minum'+nm(),i:m.n?'Baru '+m.n+' dari '+m.target+' gelas hari ini. Yuk, segelas dulu.':'Hari ini belum minum. Yuk, mulai dari segelas.',g:gelas(),kelas:'gls',t:[['Nanti',()=>{tundaM=Date.now()+menit(15)}],['Sudah minum',()=>minum(1),1]],lewat:()=>{tundaM=Date.now()+menit(Math.min(30,m.jeda))}});if(ajakKini)$('#ag').style.setProperty('--isi',Math.max(.15,m.n/m.target))}
$('#mg').insertAdjacentHTML('afterbegin',gelas());
ceruk.pada('layar',x=>{sejak=x.sejak;if(S&&N.classList.contains('buka')&&N.dataset.tab==='fokus'&&!jalanG){gambarRegang();gambarMinum()}cekSehat(x.diam)});
const gambarSehat=()=>{gambarMinum();gambarRegang()};

/* ---- baterai: penuh, tinggal 20%, dan tinggal 10%; masing-masing sekali sampai keadaannya berubah ---- */
let jarB=null,sudahP=null,rendahB=101,tungguB=null,tb2;
const gambarBat=(n,c)=>'<svg viewBox="0 0 60 34" aria-hidden="true" style="color:var(--'+c+')"><rect x="3" y="5" width="47" height="24" rx="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M55 13v8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><rect x="8" y="10" width="'+Math.max(4,n/100*37)+'" height="14" rx="3.500" fill="currentColor"/></svg>';
function cekBat(){return;if(!S||!batL||jarB&&!jarB.ada)return;const n=batL.n,colok=jarB?jarB.colok:batL.isi,isiB=jarB?jarB.isi:batL.isi,penuh=colok&&(n>=100||!isiB&&n>=95);
 /* penuh cuma dikabari kalau tadinya belum penuh, jadi laptop yang selalu dicolok tidak diingatkan terus */if(!colok)sudahP=false;else if(!penuh){if(sudahP===null)sudahP=false}else{if(sudahP===false)tungguB='penuh';sudahP=true}
 if(colok){rendahB=101;if(tungguB==='rendah')tungguB=null;if(ajakKini?.bat==='rendah')selesaiAjak()}else{if(tungguB==='penuh')tungguB=null;if(ajakKini?.bat==='penuh')selesaiAjak();if(n>25)rendahB=101;const b=n<=10?10:n<=20?20:0;if(b&&b<rendahB){rendahB=b;tungguB='rendah'}}
 kabarBat()}
function kabarBat(){clearTimeout(tb2);if(!tungguB)return;const n=batL.n,p=tungguB==='penuh';if(!document.hidden&&ajak(p?{bat:'penuh',j:'Baterai udah penuh'+nm(),i:'Chargernya boleh dicabut sekarang.',g:gambarBat(100,'hijau'),kelas:'btr hj',lama:12000,t:[['Oke',null,1]]}:{bat:'rendah',j:'Baterai tinggal '+n+'%'+nm(),i:n<=10?'Colok charger sekarang, biar laptopnya nggak mati.':'Colok charger dulu, yuk.',g:gambarBat(n,'merah'),kelas:'btr mr',lama:n<=10?20000:12000,t:[['Oke',null,1]]}))tungguB=null;else tb2=setTimeout(kabarBat,5000)}
