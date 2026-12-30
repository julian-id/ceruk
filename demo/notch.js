const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],B=document.body,N=$('#notch');
let S,main={ada:false},LR={status:'mati',baris:[]},klip=[],APL=[],auto=false;
const el=(t,p={},...a)=>{const e=document.createElement(t);for(const k in p)k in e?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...a);return e};
const svg=d=>'<svg viewBox="0 0 18 18" class="i"><path d="'+d+'"/></svg>';
const T=[['rumah','Beranda','M3 8l6-5 6 5v7H3Z'],['lirik','Lirik','M7 13V4l8-2v9M7 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0M15 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0'],['fokus','Fokus','M9 5v4l2.500 2M9 2a7 7 0 1 0 0 14A7 7 0 0 0 9 2'],['sholat','Sholat','M14.500 11.500A6.500 6.500 0 1 1 8 3a5.200 5.200 0 0 0 6.500 8.500ZM13.500 3v3M12 4.500h3'],['klip','Klip','M6 3H4v13h10V3h-2M6 2h6v3H6Z'],['rak','Rak file','M2 5h5l1.500 2H16v8H2Z'],['karakter','Karakter','M9 9.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 16q0-4.500 6.500-4.500t6.500 4.500'],['dock','Dock','M2 4h14v10H2ZM5 11.500h8'],['setelan','Setelan','M2 5h7M13 5h3M2 13h3M9 13h7M11 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M7 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4']];
T.slice().reverse().forEach(([id,n,d])=>{const b=el('button',{title:n,'aria-label':n,onclick:()=>pilih(id)});b.setAttribute('role','tab');b.dataset.t=id;b.innerHTML=svg(d)+'<span>'+n+'</span>';$('.tabs').prepend(b)});
function pilih(id){N.dataset.tab=id;$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===id));$$('.isi').forEach(p=>p.classList.toggle('on',p.id==='p-'+id));if(id==='dock')daftarApl();if(id==='sholat'&&S)bukaSub(S.ibadah.agama?'':'agama');segar();if(S&&N.classList.contains('buka'))bentuk(true)}

/* ukuran area yang bisa diklik: sisanya tembus ke jendela di belakang */
const TINGGI=()=>['karakter','dock','setelan'].includes(N.dataset.tab)?N.dataset.tab==='karakter'?226:240:N.dataset.tab==='sholat'?N.classList.contains('luas')?240:S.ibadah.agama==='tanpa'?172:190:172;
let umpet=false;
let tb;function bentuk(besarDulu){clearTimeout(tb);const sm=umpet&&!['buka','kabar','lirik','hud'].some(c=>N.classList.contains(c))&&!akhir,dulu=B.classList.contains('umpet');B.classList.toggle('umpet',sm);if(sm){tb=setTimeout(()=>ceruk.kirim('bentuk',[{x:innerWidth/2-75,y:0,width:150,height:5}]),dulu?0:420);return}
 const W=innerWidth,atas=S.bentuk==='island'?6:0,buka=N.classList.contains('buka'),kabar=N.classList.contains('kabar'),lr=N.classList.contains('lirik');
 const hd=N.classList.contains('hud'),dua=N.classList.contains('dua'),w=buka?428:hd?dua?298:278:kabar?308:lr?378:218,h=(buka?TINGGI()+2:hd?dua?76:40:kabar?56:31)+atas,kirim=()=>ceruk.kirim('bentuk',[{x:(W-w)/2,y:0,width:w,height:h}]);
 if(besarDulu)ceruk.kirim('bentuk',[{x:0,y:0,width:W,height:innerHeight}]);tb=setTimeout(kirim,besarDulu?460:0)}

let tm,km;const buka=()=>{clearTimeout(tm);clearTimeout(km);N.classList.remove('kabar');N.classList.add('buka');mata(false);segar();bentuk(true)};
const mengetik=()=>document.activeElement?.tagName==='INPUT'&&document.activeElement.type!=='range';
const tutup=(t=350)=>{clearTimeout(tm);tm=setTimeout(()=>{document.activeElement?.blur();N.classList.remove('buka');segar();bentuk(true)},t)};
N.onpointerenter=()=>{clearTimeout(tm);if(N.classList.contains('hud'))return clearTimeout(th);if(!N.classList.contains('buka'))tm=setTimeout(buka,140)};
$('#gagang').onpointerenter=N.onpointerenter;
document.documentElement.onpointerleave=()=>{if(N.classList.contains('buka')){if(!mengetik())tutup()}else clearTimeout(tm)};
N.onpointerleave=()=>{if(N.classList.contains('hud'))return tutupHud(900);if(N.classList.contains('buka')&&!mengetik())tutup()};
document.addEventListener('pointerdown',e=>{if(!N.contains(e.target))tutup(0);else if(!N.classList.contains('buka')&&!N.classList.contains('hud'))buka()});
addEventListener('blur',()=>{if(N.classList.contains('buka')&&!N.matches(':hover'))tutup()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tutup(0)});
function mata(t){KAR.tidur(t);$$('.tidur').forEach(e=>e.style.display=t?'':'none');$$('.buka-mata').forEach(e=>e.style.display=t?'none':'')}
/* volume & kecerahan */
let th;const IKS=n=>'M3 7h2.500L9 4v10l-3.500-3H3Z'+(n===null?'M12 7l4 4M16 7l-4 4':n>0?'M11.500 6.500q2 2.500 0 5'+(n>50?'M13.500 4.500q3.500 4.500 0 9':''):'');
const tutupHud=t=>{clearTimeout(th);th=setTimeout(()=>{if(N.matches(':hover')&&N.classList.contains('dua')||document.activeElement?.closest?.('.hb:active'))return tutupHud(900);N.classList.remove('hud','dua');bentuk(true);const n=antreK.shift();if(n)setTimeout(()=>kabar(...n),600)},t)};
function hud({j,panel,kini}){$$('.hb').forEach(w=>{const k=w.dataset.h,x=kini[k];w.classList.toggle('on',!!x&&(panel||N.classList.contains('dua')||k===j));if(!x)return;const i=w.querySelector('input');if(!i.matches(':active'))i.value=x.n;i.style.setProperty('--v',i.value+'%');w.querySelector('.num').textContent=i.value+'%';w.classList.toggle('bisu',x.bisu);if(k==='suara')w.querySelector('path').setAttribute('d',IKS(x.bisu?null:x.n))});
 if(N.classList.contains('buka')){if(!panel)return;N.classList.remove('buka');segar()}
 clearTimeout(km);clearTimeout(tm);N.classList.remove('kabar');const baru=!N.classList.contains('hud')||panel&&!N.classList.contains('dua');N.classList.add('hud');if(panel)N.classList.add('dua');if(baru)bentuk(true);tutupHud(N.classList.contains('dua')?4000:1600)}
$$('.hb').forEach(w=>{let t=0,a;const k=w.dataset.h,i=w.querySelector('input');i.oninput=()=>{i.style.setProperty('--v',i.value+'%');w.querySelector('.num').textContent=i.value+'%';clearTimeout(a);const f=()=>{t=Date.now();ceruk.kirim('hud',k,+i.value)};Date.now()-t>60?f():a=setTimeout(f,60);tutupHud(2500)}});
$('.hb button').onclick=()=>ceruk.kirim('hud','bisu');
const antreK=[];function kabar(j,i,t){if(['buka','kabar','hud'].some(c=>N.classList.contains(c))){if(antreK.length<3)antreK.push([j,i,t]);return}
 $('#kj').textContent=j;$('#ki').textContent=i;mata(!!t);N.classList.add('kabar');bentuk(true);clearTimeout(km);km=setTimeout(()=>{N.classList.remove('kabar');mata(false);bentuk(true);const n=antreK.shift();if(n)setTimeout(()=>kabar(...n),600)},4500)}

/* karakter */
function gambarKar(){const flat=S.kar.g==='datar'&&S.kar.j!=='cicak';$$('[data-cicak]').forEach(w=>{w.innerHTML=flat?gambarSvg(S.kar):'<canvas class="cicak d3'+(S.kar.j==='cicak'?'':' orang')+'" aria-hidden="true"></canvas>'});if(!flat)buatKar(S.kar);else ceruk.kirim('muka','data:image/svg+xml,'+encodeURIComponent(gambarSvg(S.kar).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')))}
addEventListener('karakter',()=>ceruk.kirim('muka',KAR.muka()));
const ubahKar=p=>{Object.assign(S.kar,p);ceruk.kirim('simpan',{kar:S.kar});panelKar();gambarKar();if(N.classList.contains('buka'))bentuk(true)};
const isi=(w,arr,kini,f,warna)=>{const i=[...w.children].indexOf(document.activeElement);w.replaceChildren(...arr.map(([v,n])=>{const b=el('button',{onclick:()=>f(v)});b.setAttribute('aria-pressed',v===kini);if(warna){b.className='bw';b.style.background=warna[v];b.title=n;b.setAttribute('aria-label',n)}else b.textContent=n;return b}));if(i>=0)w.children[i]?.focus({preventScroll:true})};
function panelKar(){const k=S.kar,org=k.j!=='cicak',rk=k.j==='pria'?'rp':'rw',hj=k.j==='wanita'&&k.rw==='hijab',g=x=>$('[data-g='+x+']');$$('[data-org]').forEach(e=>e.hidden=!org);$('#lw').textContent=hj?'Warna hijab':'Warna';
 isi(g('j'),[['cicak','Cicak'],['pria','Pria'],['wanita','Wanita']],k.j,v=>ubahKar({j:v}));isi(g('g'),[['3d','Anime'],['datar','Datar']],k.g,v=>ubahKar({g:v}));
 if(org){isi(g('r'),RAMBUT[k.j],k[rk],v=>ubahKar({[rk]:v}));const W=hj?W_HIJAB:W_RAMBUT,wk=hj?'h':'w';isi(g('w'),W.map((x,i)=>[i,NAMAW[x]]),k[wk],v=>ubahKar({[wk]:v}),W);isi(g('k'),[['tanpa','Tanpa'],['bulat','Bulat'],['kotak','Kotak']],k.k,v=>ubahKar({k:v}));isi(g('c'),KULIT.map((x,i)=>[i,'Warna kulit '+(i+1)]),k.c,v=>ubahKar({c:v}),KULIT)}
 isi(g('s'),[['notch','Nyala'],['mati','Mati']],k.s==='mati'?'mati':'notch',v=>ubahKar({s:v}))}
$('#nama').oninput=e=>{S.kar.nama=e.target.value.trim();ceruk.kirim('simpan',{kar:S.kar})};$('#nama').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
const sapa=()=>{if(S.kar.s!=='mati')kabar(...salam(S.kar))};$('#sapa').onclick=()=>{N.classList.remove('buka');antreK.length=0;kabar(...salam(S.kar))};

/* sholat */
let terakhirPas='',sub='';const lima=$('#lima');
/* sub: '' jadwal, 'agama' pilih agama, 'kota' cari tempat */
function bukaSub(x){sub=x;const g=S.ibadah.agama,ag=sub==='agama',kt=sub==='kota',j=!sub&&g!=='tanpa';N.classList.toggle('luas',!!sub);$('#agm').hidden=!ag;$('#kota').hidden=$('#cr2').hidden=!kt;lima.hidden=$('#hb').hidden=!j;$('#agama').setAttribute('aria-expanded',ag);$('#tempat').setAttribute('aria-expanded',kt);$('#tempat').hidden=!g||g==='tanpa';$('#agama').hidden=!g;$('#sp').textContent='';if(ag)gambarAgama();if(kt)gambarKota();ibadah();if(N.classList.contains('buka')&&N.dataset.tab==='sholat')bentuk(true)}
const gantiAgama=v=>{const pertama=!S.ibadah.agama;S.ibadah.agama=v;ceruk.kirim('simpan',{ibadah:{agama:v}});tabIbadah();bukaSub('');if(pertama&&kenalan){kenalan=false;pilih('karakter')}};let kenalan=false;
function gambarAgama(){$('#agm').replaceChildren(...Object.entries(AGAMA).map(([k,x])=>{const b=el('button',{onclick:()=>gantiAgama(k)});b.setAttribute('aria-pressed',k===S.ibadah.agama);b.innerHTML=svg(x.i)+'<span>'+x.n+'</span>';return b}))}
function tabIbadah(){const g=S.ibadah.agama,x=AGAMA[g]||AGAMA.tanpa,n=x.tab||'Ibadah',b=$('.tabs [data-t=sholat]'),i=AGAMA[g]&&g!=='tanpa'?x.i:AGAMA.kepercayaan.i;b.title=n;b.setAttribute('aria-label',n);b.innerHTML=svg(i)+'<span>'+n+'</span>';$('#agama').innerHTML=svg(x.i)+'<span>'+(g==='tanpa'?'Pilih agama':x.n)+'</span>'}
/* satu kotak jadwal; selain jadwal sholat, jamnya bisa diklik buat diubah */
function selIbadah(x,i,s,tetap){const kini=i===s.k?'kini':'';if(tetap)return el('div',{className:kini,title:x.l},el('small',{textContent:x.n}),pukul(x.m));
 const mg=x.h!==null,b=el('button',{className:kini,title:x.l+(mg?' tiap '+HARI_N[x.h]:'')+'. Klik buat ubah jam',onclick:()=>ubahJam(i)},el('small',{textContent:x.n+(mg?' '+HARI_N[x.h].slice(0,3):'')}),x.m<0?'–':pukul(x.m));return b}
function ubahJam(i){const g=S.ibadah.agama,J=jamIbadah(g,S.ibadah.jam),x=J[i];let h=x.h,batal=false;const f=el('input',{value:x.m<0?'':pukul(x.m),maxLength:5,placeholder:'mati','aria-label':'Jam '+x.l,autocomplete:'off'}),d=el('div',{className:'ubah'});
 const lbl=h===null?el('small',{textContent:x.n}):el('button',{title:'Ganti hari','aria-label':'Ganti hari',textContent:HARI_N[h],onpointerdown:e=>e.preventDefault(),onclick:()=>{h=(h+1)%7;lbl.textContent=HARI_N[h]}});d.append(lbl,f);
 const beres=()=>{if(!d.isConnected)return;const q=f.value.trim(),m=/^(\d{1,2})(?:[.:\s]?(\d{2}))?$/.exec(q),ok=m&&+m[1]<24&&+(m[2]||0)<60;if(!batal&&(ok||!q)){J[i].m=ok?+m[1]*60+ +(m[2]||0):-1;J[i].h=h;S.ibadah.jam={...S.ibadah.jam,[g]:J.map(y=>[y.m,y.h??0])};ceruk.kirim('simpan',{ibadah:{jam:S.ibadah.jam}})}const salah=!batal&&q&&!ok;d.remove();$('#sp').textContent='';ibadah();if(salah)$('#hb').hidden=true,$('#sp').textContent='Tulis jamnya kayak 18.30, atau kosongkan buat matiin.'};
 f.onkeydown=e=>{if(e.key==='Enter')beres();if(e.key==='Escape'){e.stopPropagation();batal=true;beres()}};f.onblur=()=>setTimeout(()=>{if(document.activeElement!==f)beres()},0);$('#sp').textContent=h===null?'Enter buat simpan. Kosongkan buat matiin.':'Klik nama harinya buat ganti hari. Enter buat simpan.';$('#hb').hidden=true;lima.children[i].replaceWith(d);f.focus();f.select()}
function ibadah(){if(lima.querySelector('.ubah'))return;const g=S.ibadah.agama;$('#st').textContent=S.lok.n;
 if(!g||g==='tanpa'){$('#sb').textContent=sub==='agama'?'Jadwalnya nanti ngikut pilihan kamu':'Bisa dimunculin lagi kapan aja';$('#sn').textContent=sub==='agama'?'Pilih agama kamu':'Jadwal disembunyikan';return}
 const s=ibadahKini(S);$('#sb').textContent=s.k<0?'Semua jam dimatikan':lamanya(s.sisa);$('#sn').textContent=s.k<0?'Klik jam buat isi':s.n+' '+s.jam;
 lima.style.gridTemplateColumns='repeat('+s.J.length+',1fr)';if(!sub){lima.replaceChildren(...s.J.map((x,i)=>selIbadah(x,i,s,g==='islam')));const H=hariBesar(g,s.hari),luar=g==='islam'&&S.lok.cc!=='ID';$('#hb').hidden=false;$('#hb').replaceChildren(el('span',{textContent:tulisHari(H.b,s.hari),title:H.b[2]?'Hasil hitungan, bisa beda sehari dari penetapan resmi':''}),el('span',{textContent:H.r?tulisHari(H.r,s.hari):luar?'Cocokkan sama masjid setempat':''}))}
 const p=s.pas&&s.pas.n+s.pas.m+new Date().toDateString();if(p&&p!==terakhirPas){terakhirPas=p;if(S.ingat)kabar('Waktunya '+s.pas.n,'Jam '+pukul(s.pas.m)+(g==='islam'?' di '+S.lok.n.replace(/^Dekat /,'sekitar '):''))}}
const setLok=x=>{S.lok={z:'',cc:'ID',...x};ceruk.kirim('simpan',{lok:S.lok});$('#cariK').value='';bukaSub('')};
$('#tempat').onclick=()=>bukaSub(sub==='kota'?'':'kota');$('#agama').onclick=()=>bukaSub(sub==='agama'&&S.ibadah.agama?'':'agama');
/* GPS cuma memberi titik; negaranya ditebak dari zona waktu laptop buat memilih cara hitung */
const ZONA={'Asia/Kuala_Lumpur':'MY','Asia/Kuching':'MY','Asia/Singapore':'SG','Asia/Brunei':'BN','Asia/Riyadh':'SA','Asia/Qatar':'QA','Asia/Dubai':'AE','Asia/Kuwait':'KW','Africa/Cairo':'EG','Europe/Istanbul':'TR','Asia/Karachi':'PK','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Dhaka':'BD','Asia/Kabul':'AF','Africa/Algiers':'DZ','Africa/Tunis':'TN','Africa/Casablanca':'MA','Europe/Paris':'FR','Europe/Moscow':'RU','America/New_York':'US','America/Chicago':'US','America/Denver':'US','America/Los_Angeles':'US','America/Toronto':'CA','America/Vancouver':'CA'};
async function cariLok(diam){if(!diam)$('#sp').textContent='Mencari lokasi kamu…';const p=await ceruk.tanya('lokasi');if(!p){if(!diam)$('#sp').textContent='Lokasi belum bisa dibaca. Nyalakan Location di Setelan Windows, atau cari kotanya di atas.';return}
 const jar=k=>Math.hypot((k[1]-p.lat)*111,(k[2]-p.lng)*111*Math.cos(p.lat*Math.PI/180)),d=KOTA.reduce((x,y)=>jar(y)<jar(x)?y:x),z=Intl.DateTimeFormat().resolvedOptions().timeZone,id=/^Asia\/(Jakarta|Pontianak|Makassar|Jayapura)$/.test(z);setLok({n:jar(d)<60?'Dekat '+d[0]:'Lokasi kamu',lat:p.lat,lng:p.lng,tz:-new Date().getTimezoneOffset()/60,z,cc:id?'ID':ZONA[z]||'',oto:true})}
$('#gps').onclick=()=>cariLok();
/* cari tempat: daftar bawaan dulu, terus seluruh dunia lewat internet */
let tk,nomorK=0;const rata=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function gambarKota(){const q=$('#cariK').value.trim(),w=$('#kota'),no=++nomorK;clearTimeout(tk);w.classList.toggle('daftarK',!!q);w.scrollTop=0;const pilihK=k=>setLok({n:k[0],lat:k[1],lng:k[2],tz:k[3],oto:false}),cocok=KOTA.filter(k=>rata(k[0]).includes(rata(q))).sort((a,b)=>a[0].localeCompare(b[0]));
 if(!q)return w.replaceChildren(...cocok.map(k=>el('button',{textContent:k[0],onclick:()=>pilihK(k)})));
 const brs=(n,d,f)=>el('button',{onclick:f,title:n+(d?', '+d:'')},el('span',{textContent:n}),el('small',{textContent:d})),lokal=cocok.slice(0,3).map(k=>brs(k[0],'Indonesia',()=>pilihK(k))),pesan=t=>el('p',{textContent:t});
 if(q.length<2)return w.replaceChildren(...lokal);w.replaceChildren(...lokal,pesan('Mencari…'));
 tk=setTimeout(async()=>{const h=await ceruk.tanya('tempat',q).catch(()=>null);if(no!==nomorK||sub!=='kota')return;const dekat=x=>cocok.slice(0,3).some(k=>Math.abs(k[1]-x.lat)<.2&&Math.abs(k[2]-x.lng)<.2&&rata(x.n).includes(rata(k[0])));
  const luar=(h||[]).filter(x=>!dekat(x)).map(x=>brs(x.n,x.d,()=>setLok({n:x.n,lat:x.lat,lng:x.lng,tz:7,z:x.z,cc:x.cc,oto:false})));w.replaceChildren(...lokal,...luar,...(h===null?[pesan('Pencarian butuh internet. Cek koneksi kamu, terus coba lagi.')]:lokal.length+luar.length?[]:[pesan('Nggak ketemu. Coba nama kota terdekat.')]))},350)}
$('#cariK').oninput=gambarKota;$('#cariK').onkeydown=e=>{if(e.key==='Enter')$('#kota button')?.click();if(e.key==='Escape'){e.stopPropagation();bukaSub('')}};

/* lagu & lirik */
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const posisi=()=>{if(!main.ada)return 0;const p=main.pos+(main.main&&main.saat?Math.max(0,Date.now()-main.saat)/1000:0);return main.dur?Math.min(p,main.dur):p};
function lagu(){const a=main.ada&&!!main.judul;B.classList.toggle('main',a&&main.main);$('#lagu').style.display=a?'':'none';$('#sepi').style.display=a?'none':'';$('#sampul').style.display=a&&main.sampul?'':'none';if(a){if(main.sampul)$('#sampul').src=main.sampul;$('#lj').textContent=main.judul;$('#la').textContent=main.artis||'';$('#play').innerHTML='<svg viewBox="0 0 18 18" class="i" fill="currentColor"><path d="'+(main.main?'M6 4v10M12 4v10':'M5 3l10 6-10 6Z')+'"/></svg>';$('#pd').textContent=main.dur?mmss(main.dur):''}}
$$('[data-m]').forEach(b=>b.onclick=()=>ceruk.kirim('media',b.dataset.m));
let tl,brs=-1;function barisKini(){const p=posisi()+(LR.geser||0)+.15;let i=-1;while(i+1<LR.baris.length&&LR.baris[i+1][0]<=p)i++;return[i,p]}
function lirikJalan(){clearTimeout(tl);const a=LR.status==='ada'&&main.ada,[i,p]=a?barisKini():[-1,0],t=a&&main.main&&i>=0?LR.baris[i][1]:'';
 $('#lk').textContent=t;const l=!!t;if(l!==N.classList.contains('lirik')){N.classList.toggle('lirik',l);bentuk(true)}
 if(N.classList.contains('buka')&&N.dataset.tab==='lirik')panelLirik(i);
 if(a&&main.main&&i+1<LR.baris.length)tl=setTimeout(lirikJalan,Math.max(60,(LR.baris[i+1][0]-p)*1000+20))}
function panelLirik(i){const w=$('#bl'),k=$('#kl');k.style.display=LR.status==='ada'?'':'none';$('#gs').textContent=LR.geser?(LR.geser>0?'+':'')+String(LR.geser).replace('.',',')+' dtk':'pas';$('[data-l=ganti]').style.display=LR.n>1?'':'none';
 if(LR.status==='ada'){w.replaceChildren(...[-1,0,1,2].map(d=>{const b=LR.baris[Math.max(i,0)+d];return el('p',{className:d===0&&i>=0?'kini':'',textContent:b?b[1]||'♪':' '})}));return}
 const x={mati:['Lirik belum dinyalakan','Judul dan artis lagu bakal dikirim ke lrclib.net buat nyari liriknya.','Nyalakan lirik',()=>ceruk.kirim('simpan',{lirik:true})],kosong:['Belum ada lagu yang diputar','Putar lagu di laptop ini, liriknya nyusul di sini.'],cari:['Mencari lirik…',main.judul||''],tidak:['Liriknya nggak ketemu',main.judul||''],gagal:['Lirik belum bisa diambil','Cek koneksi internet kamu.','Coba lagi',()=>ceruk.kirim('lirik','ulang')]}[LR.status]||['',''];
 const d=el('div',{className:'kosong'},el('b',{textContent:x[0]}),el('span',{textContent:x[1]}));if(x[2])d.append(el('button',{className:'aksi',textContent:x[2],onclick:x[3]}));w.replaceChildren(d)}
$$('[data-l]').forEach(b=>b.onclick=()=>ceruk.kirim('lirik',b.dataset.l==='ganti'?'ganti':+b.dataset.l));

/* fokus */
let dur=25,sisa=1500,akhir=0,sesi=0,tf;const jalan=()=>akhir>0;
function fokus(){clearTimeout(tf);if(jalan()){sisa=Math.max(0,Math.round((akhir-Date.now())/1000));if(!sisa){akhir=0;sesi++;sisa=dur*60;kabar('Fokus selesai',dur+' menit beres. Istirahat dulu, yuk')}else tf=setTimeout(fokus,(akhir-Date.now())%1000+15)}
 $('#ft').textContent=mmss(sisa);$('#cr').style.strokeDashoffset=440*(1-sisa/(dur*60));$('#sisa').textContent=jalan()?mmss(sisa):'';$('#fgo').textContent=jalan()?'Jeda':'Mulai';$('#fs').textContent=sesi?sesi+' sesi selesai':'Belum ada sesi selesai';$$('#durasi button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===dur))}
$('#fgo').onclick=()=>{akhir=jalan()?0:Date.now()+sisa*1000;fokus();bentuk()};$$('#durasi button').forEach(b=>b.onclick=()=>{dur=+b.dataset.d;sisa=dur*60;akhir=0;fokus()});

/* klip & rak */
function gambarKlip(){const w=$('#p-klip');if(!klip.length)return w.replaceChildren(el('div',{className:'kosong'},el('b',{textContent:S.klip?'Belum ada salinan':'Riwayat salinan dimatikan'}),el('span',{textContent:S.klip?'Teks yang kamu salin bakal muncul di sini.':'Nyalakan lagi lewat Setelan.'})));
 w.replaceChildren(...klip.map((t,i)=>{const s=el('small',{textContent:'Salin'}),b=el('button',{className:'baris',onclick:()=>{ceruk.kirim('salin',i);s.textContent='Tersalin'}});b.innerHTML=svg(/^https?:\/\//.test(t)?'M7.500 10.500a3 3 0 0 0 4.300 0l3-3a3 3 0 0 0-4.300-4.300l-1 1M10.500 7.500a3 3 0 0 0-4.300 0l-3 3a3 3 0 0 0 4.300 4.300l1-1':'M3 4h12M3 9h12M3 14h7');b.append(el('span',{className:'tx',textContent:t.replace(/\s+/g,' ').slice(0,200)}),s);return b}),el('button',{className:'kecilb',style:'flex:none;align-self:center',textContent:'Hapus semua',onclick:()=>ceruk.kirim('hapusKlip')}))}
let rak=[];function gambarRak(){$('#taruh').replaceChildren(...(rak.length?rak.map((f,i)=>{const d=el('div',{className:'file',draggable:true,title:f.n+'\nKlik dua kali buat buka foldernya'},el('i',{textContent:(f.n.includes('.')?f.n.split('.').pop():'File').slice(0,4).toUpperCase()}),el('span',{textContent:f.n}),el('button',{textContent:'×','aria-label':'Keluarkan '+f.n,onclick:()=>{rak.splice(i,1);gambarRak()}}));d.ondragstart=e=>{e.preventDefault();ceruk.kirim('seret',f.p)};d.ondblclick=()=>ceruk.kirim('bukaFile',f.p);return d}):[el('div',{className:'kosong'},el('b',{textContent:'Taruh file di sini'}),el('span',{textContent:'Seret file ke notch buat dititip sebentar, terus seret lagi ke mana aja. File aslinya nggak pindah.'}))]))}
document.addEventListener('dragenter',e=>{if(e.dataTransfer?.types.includes('Files')){clearTimeout(tm);if(!N.classList.contains('buka'))buka();pilih('rak');$('#taruh').classList.add('atas')}});
document.addEventListener('dragover',e=>e.preventDefault());document.addEventListener('dragleave',e=>{if(!e.relatedTarget){$('#taruh').classList.remove('atas');tutup(900)}});
document.addEventListener('drop',e=>{e.preventDefault();clearTimeout(tm);$('#taruh').classList.remove('atas');for(const f of e.dataTransfer.files){const p=ceruk.jalur(f);if(p&&!rak.some(x=>x.p===p))rak.push({p,n:f.name})}gambarRak()});

/* dock & setelan */
const IKON=[['kaca','Kaca'],['warna','Logo asli'],['minimalis','Minimalis'],['satu','Satu warna'],['pastel','Pastel'],['garis','Garis'],['neon','Neon'],['timbul','Timbul']];
const simpanApps=a=>{S.dock.apps=a;ceruk.kirim('simpan',{dock:{apps:a}});daftarApl()};
/* isi dock: kotak per aplikasi; tombol geser dan hapus muncul saat disorot */
const tmb=(d,l,f,mati)=>{const b=el('button',{'aria-label':l,title:l,onclick:f,disabled:!!mati});b.innerHTML=svg(d);return b};let cariBuka=false;
const kotakApl=(x,...a)=>{const i=el('i',{textContent:x.n[0]}),d=el('div',{className:'ka',title:x.n},i,el('span',{textContent:x.n}),el('div',{className:'atur'},...a));ceruk.tanya('logo',x.id).then(u=>{if(u)i.replaceChildren(el('img',{src:u,alt:'',draggable:false}))}).catch(()=>{});return d};
async function daftarApl(){if(!APL.length)APL=await ceruk.tanya('apl');const q=$('#cari').value.trim().toLowerCase(),ap=S.dock.apps||[],w=$('#la2');$('#car').hidden=!cariBuka;w.classList.toggle('cari',cariBuka);
 if(cariBuka){const h=APL.filter(x=>x.n.toLowerCase().includes(q)).slice(0,40);w.replaceChildren(...(h.length?h.map(x=>{const ada=ap.some(y=>y.id===x.id);return el('div',{className:'baris'},el('span',{className:'tx',textContent:x.n}),ada?tmb('M4 9h10','Hapus '+x.n+' dari dock',()=>simpanApps(ap.filter(y=>y.id!==x.id))):tmb('M9 4v10M4 9h10','Tambah '+x.n+' ke dock',()=>simpanApps([...ap,{id:x.id,n:x.n,exe:x.exe}]),ap.length>=20))}):[el('small',{textContent:'Nggak ada aplikasi dengan nama itu.'})]));return}
 const geser=(i,d)=>{const a=[...ap];[a[i],a[i+d]]=[a[i+d],a[i]];simpanApps(a)},plus=el('button',{className:'ka tambah',onclick:()=>{cariBuka=true;daftarApl();$('#cari').focus()}});plus.innerHTML=svg('M9 4v10M4 9h10')+'<span>Tambah</span>';
 w.replaceChildren(...ap.map((x,i)=>kotakApl(x,tmb('M11 4 6 9l5 5','Geser '+x.n+' ke kiri',()=>geser(i,-1),!i),tmb('M5 5l8 8M13 5l-8 8','Hapus '+x.n+' dari dock',()=>simpanApps(ap.filter((_,j)=>j!==i))),tmb('M7 4l5 5-5 5','Geser '+x.n+' ke kanan',()=>geser(i,1),i===ap.length-1))),...(ap.length<20?[plus]:[]))}
$('#cari').oninput=daftarApl;$('#carix').onclick=()=>{cariBuka=false;$('#cari').value='';daftarApl()};
$('#gi').onclick=()=>{const w=$('[data-d=ikon]'),y=w.hidden;w.hidden=!y;$('#la2').hidden=y;$('#gi').setAttribute('aria-expanded',y);if(y&&cariBuka)$('#carix').onclick()};
const tarik=r=>r.style.setProperty('--v',(r.value-r.min)/(r.max-r.min)*100+'%');
let tuk;$('#uk').oninput=e=>{const r=e.target,v=+r.value;tarik(r);r.nextSibling.textContent=v;clearTimeout(tuk);tuk=setTimeout(()=>ceruk.kirim('simpan',{dock:{ukuran:v}}),40)};
/* tiap tab setelan dibagi per kelompok */
$$('.kelompok').forEach(p=>{const k=[...p.querySelectorAll('.kel button')],s=[...p.querySelectorAll('.sub')],pil=n=>{k.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});s.forEach((x,i)=>x.classList.toggle('on',i===n))};k.forEach((b,i)=>{b.onclick=()=>pil(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+k.length)%k.length;pil(n);k[n].focus()}}});pil(0)});

/* pengatur warna: siap pakai, warna bebas, dan tembus pandang */
const SIAP=[['#0b0d0c','Hitam'],['#2a2d31','Abu gelap'],['#14264a','Biru'],['#12403f','Hijau laut'],['#3a1f52','Ungu'],['#5b1a2b','Marun'],['#f3f1ea','Putih'],['#f6cfd8','Merah muda']];
const MUDA=[['#8a1f4a','Pink'],['#8a4513','Persik'],['#7a6410','Kuning'],['#2f6b2a','Hijau'],['#12403f','Toska'],['#14264a','Biru'],['#3a1f52','Ungu'],['#2a2d31','Abu']];
const simpanW=(q,o)=>ceruk.kirim('simpan',q==='dock'?{dock:o}:o),DASAR={malam:'#0b0d0c',laut:'#0a2233',pandan:'#12321f',bata:'#5a2015',kertas:'#fbfaf6'};
$$('[data-wr]').forEach(w=>{const q=w.dataset.wr,c=k=>w.querySelector('.'+k),gy=c('gaya'),pw=c('warna'),h=c('rona'),g=c('terang'),o=c('tembus'),L=$('[data-l='+q+']');let tk;
 const kirim=x=>{clearTimeout(tk);tk=setTimeout(()=>simpanW(q,x),40)},latar=()=>{g.style.background='linear-gradient(90deg,#000,'+WARNA.hsl(+h.value,.5,.5)+',#fff)'},buka=y=>{w.classList.toggle('sendirian',y);pw.lastChild?.setAttribute('aria-expanded',y)};
 h.oninput=g.oninput=()=>{kirim({warna:WARNA.hsl(+h.value,.5,g.value/100)});latar()};o.oninput=()=>{tarik(o);o.nextSibling.textContent=o.value+'%';kirim({tembus:+o.value})};
 w.segar=()=>{const x=q==='dock'?S.dock:S,ps=x.latar==='pastel',wn=ps?MUDA:SIAP,kini=x.warna||(ps?null:DASAR[S.tema]);w.classList.toggle('pastel',ps);
  isi(gy,[['warna','Warna'],['kaca','Kaca'],['pastel','Pastel']],x.latar,v=>v!==x.latar&&simpanW(q,{latar:v,tembus:(q==='dock'?{warna:14,kaca:40,pastel:10}:{warna:0,kaca:25,pastel:0})[v]}));
  const fokus=pw.lastChild&&document.activeElement===pw.lastChild;isi(pw,wn,kini,v=>{buka(false);simpanW(q,{warna:v})},Object.fromEntries(wn.map(([c])=>[c,ps?WARNA.pastel(c,S.tema):c])));const s=el('button',{className:'bw pelangi',title:'Warna sendiri','aria-label':'Warna sendiri',onclick:()=>buka(!w.classList.contains('sendirian'))});s.setAttribute('aria-pressed',!!x.warna&&!wn.some(([c])=>c===x.warna));s.setAttribute('aria-expanded',w.classList.contains('sendirian'));pw.append(s);if(fokus)s.focus({preventScroll:true});
  if(document.activeElement!==h&&document.activeElement!==g){const[a,,l]=WARNA.keHsl(x.warna||DASAR[S.tema]);h.value=a;g.value=l*100}if(document.activeElement!==o)o.value=x.tembus;tarik(o);o.nextSibling.textContent=o.value+'%';latar();
  WARNA.dock(L,ps?x:{...x,warna:x.warna||DASAR[S.tema]},S.tema);if(q==='dock'){L.dataset.b=x.bentuk;L.style.setProperty('--uk',x.ukuran/34)}else L.dataset.b=S.bentuk}});
function panelSetel(){$$('[data-wr]').forEach(w=>w.segar());if(document.activeElement!==$('#uk')){$('#uk').value=S.dock.ukuran;tarik($('#uk'));$('#uk').nextSibling.textContent=S.dock.ukuran}isi($('[data-d=bentuk]'),[['biasa','Biasa'],['pil','Pil'],['penuh','Penuh']],S.dock.bentuk,v=>ceruk.kirim('simpan',{dock:{bentuk:v}}));const SB=[['selalu','Jangan'],['ketutup','Ketutup'],['diam','Nganggur']];isi($('[data-d=sembunyi]'),SB,S.dock.sembunyi,v=>ceruk.kirim('simpan',{dock:{sembunyi:v}}));isi($('#sbn'),SB,S.sembunyi,v=>ceruk.kirim('simpan',{sembunyi:v}));isi($('[data-d=ikon]'),IKON,S.dock.ikon,v=>ceruk.kirim('simpan',{dock:{ikon:v}}));$('#gi').textContent=(IKON.find(([v])=>v===S.dock.ikon)||IKON[0])[1];for(const w of [$('#sbn'),$('[data-d=sembunyi]')]){w.children[1].title='Sembunyi kalau ada jendela yang nutupin';w.children[2].title='Sembunyi kalau lagi nggak dipakai'}
 const W={malam:'#0b0d0c',laut:'#0a2233',pandan:'#12321f',bata:'#5a2015',kertas:'#fbfaf6'};isi($('#tema'),Object.keys(W).map(k=>[k,k[0].toUpperCase()+k.slice(1)]),S.tema,v=>ceruk.kirim('simpan',{tema:v,warna:null,dock:{warna:null}}),W);isi($('#btk'),[['notch','Notch'],['island','Island']],S.bentuk,v=>ceruk.kirim('simpan',{bentuk:v}));
 $$('[data-s]').forEach(b=>{const p=b.dataset.s.split('.'),v=p[1]?S[p[0]][p[1]]:S[p[0]];b.setAttribute('role','switch');b.setAttribute('aria-checked',!!v);b.onclick=()=>ceruk.kirim('simpan',p[1]?{[p[0]]:{[p[1]]:!v}}:{[p[0]]:!v})});$('#auto').setAttribute('role','switch');$('#auto').setAttribute('aria-checked',auto)}
$('#auto').onclick=()=>{auto=!auto;ceruk.kirim('autostart',auto);panelSetel()};$('#keluar').onclick=()=>ceruk.kirim('keluar');

/* jam: sekali per menit; garis lagu cuma jalan saat notch terbuka */
let tj;function jam(){clearTimeout(tj);const d=new Date();$$('[data-jam]').forEach(e=>e.textContent=String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0'));$('#tgl').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'});ibadah();tj=setTimeout(jam,60000-Date.now()%60000+30)}
let tg;function segar(){clearInterval(tg);if(!S)return;const g=()=>{const p=posisi();$('#pr').style.width=main.dur?p/main.dur*100+'%':'0';$('#pt').textContent=mmss(p)};g();if(N.classList.contains('buka')){if(N.dataset.tab==='rumah'&&main.main)tg=setInterval(g,1000);if(N.dataset.tab==='lirik')lirikJalan(),panelLirik(barisKini()[0])}}
let sudah15=false;navigator.getBattery?.().then(b=>{const f=()=>{const p=Math.round(b.level*100);$('#bat').textContent='Baterai '+p+'%'+(b.charging?', ngecas':'');if(p<=15&&!b.charging){if(!sudah15){sudah15=true;kabar('Baterai tinggal '+p+'%','Colok charger dulu, yuk',true)}}else if(b.charging||p>20)sudah15=false};f();b.onlevelchange=b.onchargingchange=f});

function terap(baru){const lama=S;S=baru;B.dataset.tema=S.tema;WARNA.dock(B,S,S.tema);B.classList.toggle('bening',S.tembus>20);B.classList.toggle('cerah',WARNA.terang(getComputedStyle(B).getPropertyValue('--n').trim())>.18);B.style.setProperty('--pk',100-S.tembus*.65+'%');B.classList.toggle('island',S.bentuk==='island');if(!lama||JSON.stringify(lama.kar)!==JSON.stringify(S.kar)){panelKar();gambarKar()}if(document.activeElement!==$('#nama'))$('#nama').value=S.kar.nama;panelSetel();if(lama?.ibadah.agama!==S.ibadah.agama)tabIbadah();ibadah();gambarKlip();if(N.dataset.tab==='dock'&&!mengetik())daftarApl();bentuk(N.classList.contains('buka'))}
ceruk.pada('setelan',terap);ceruk.pada('media',m=>{main=m;lagu();lirikJalan();segar()});ceruk.pada('lirik',l=>{LR=l;lirikJalan();if(N.dataset.tab==='lirik')panelLirik(barisKini()[0])});ceruk.pada('klip',k=>{klip=k;gambarKlip()});
ceruk.pada('hud',hud);
/* EQ: tiap batang satu pita suara (bass, tengah, treble) */
const batang=$$('.eq i');ceruk.pada('eq',v=>batang.forEach((x,i)=>{x.style.transform=v?'scaleY('+(.18+.082*v[i]).toFixed(2)+')':''}));
let eqL=null;const cekEq=()=>{const y=B.classList.contains('main')&&!B.classList.contains('umpet')&&!['buka','kabar','hud'].some(c=>N.classList.contains(c));if(y!==eqL)ceruk.kirim('eq',eqL=y)};const mataEq=new MutationObserver(cekEq);for(const x of [B,N])mataEq.observe(x,{attributes:true,attributeFilter:['class']});
ceruk.pada('umpet',u=>{umpet=u;if(S)bentuk(true)});let tahan=0;N.addEventListener('pointerenter',()=>{tahan=0});ceruk.pada('pergi',()=>{if(N.classList.contains('buka')&&Date.now()>tahan&&!mengetik())tutup(0)});ceruk.pada('tab',t=>{tahan=Date.now()+8000;pilih(t);buka()});ceruk.pada('ukur',()=>bentuk(N.classList.contains('buka')));ceruk.pada('bangun',()=>{jam();fokus();lirikJalan()});
ceruk.tanya('awal').then(a=>{main=a.media;umpet=a.umpet.notch;LR=a.lirik;klip=a.klip;auto=a.autostart;S=a.S;N.dataset.tab='rumah';S=null;terap(a.S);pilih('rumah');gambarRak();lagu();lirikJalan();fokus();jam();if(a.baru){setTimeout(()=>kabar('Selamat datang di Ceruk','Arahkan kursor ke sini buat buka'),1200);/* pilih agama dulu, terus isi nama dan karakter */setTimeout(()=>{tahan=Date.now()+12000;kenalan=true;pilih('sholat');buka()},6500)}else setTimeout(sapa,1200);if(a.S.lok.oto)cariLok(true)});
