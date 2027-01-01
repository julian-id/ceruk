/* Ikon status yang dipakai dock dan panel */
const JALUR={bt:'M5.500 5.500 12 12.300 9 15.500V2.500l3 3.200-6.500 6.800',wifi:['M7.300 13q1.700-1.400 3.400 0','M4.800 10.300q4.200-3.600 8.400 0','M2.200 7.400q6.800-5.800 13.600 0'],coret:'M3 3l12 12'};
const svg=(isi,x='')=>'<svg viewBox="0 0 18 18" aria-hidden="true"'+x+'>'+isi+'</svg>',garis=(d,o=1)=>'<path d="'+d+'"'+(o<1?' opacity="'+o+'"':'')+'/>';
const ikonBt=b=>svg(garis(JALUR.bt,b.nyala?1:.45)+(b.nyala?'':garis(JALUR.coret))),
 ikonWifi=w=>svg(JALUR.wifi.map((d,i)=>garis(d,w.nyala&&w.nama&&w.bar>i+(i?1:0)?1:.35)).join('')+(w.nyala?'':garis(JALUR.coret)));
/* sisa baterai perangkat, kalau perangkatnya mengirim angkanya */const sisaAlat=(b,n)=>{const x=b?.bat?.find(y=>y.n===n);return x?' '+x.b+'%':undefined};
const ketBt=b=>!b.ada?'Nggak ada di laptop ini':!b.nyala?'Mati':b.alat.length?b.alat.map(n=>n+(sisaAlat(b,n)??'')).join(', '):'Belum ada yang nyambung',ketWifi=(w,k)=>!w.ada?'Nggak ada di laptop ini':!w.nyala?'Mati':w.nama||(k?'Pakai kabel':'Belum nyambung');
/* baterai: tiap keadaan punya tanda sendiri di sebelah kanan, jadi tidak cuma beda warna */
const TANDA={cas:'<path d="M23.200 3.500 19.300 9.800h2.900l-1 4.900 4-6.500h-3Z" fill="currentColor" stroke-width=".6"/>',penuh:'<path d="m19.300 9.500 2 2.200 4-5" stroke-width="2"/>',colok:'<path d="M20.800 4.300v2.500M23.800 4.300v2.500M19.500 6.800h5.600v1.700a2.800 2.800 0 0 1-5.600 0ZM22.300 11.300v3"/>',hemat:'<path d="M25.300 4.800Q19 4.800 19 9.400q0 2.700 2.700 2.700 4.100 0 3.600-7.300Z" fill="currentColor" stroke-width=".6"/><path d="M19 14.200q.4-2 1.700-3.400"/>',rendah:'<path d="M22 4.800v4.700M22 12.900v.01" stroke-width="2.200"/>'};
const KETBAT={cas:'lagi dicas',penuh:'penuh, charger boleh dicabut',colok:'charger nyambung, tapi lagi nggak ngisi',hemat:'mode hemat nyala',rendah:'tinggal sedikit, colok charger',biasa:''};
const keadaanBat=b=>b.colok?(b.n>=100||!b.isi&&b.n>=95?'penuh':b.isi?'cas':'colok'):b.n<=20?'rendah':b.hemat?'hemat':'biasa';
const ikonBat=b=>{const k=keadaanBat(b),w=k==='penuh'?10.2:Math.max(.8,b.n/100*10.2);return'<svg viewBox="0 0 '+(k==='biasa'?18:27)+' 18" aria-hidden="true" class="bt '+k+'"><rect x="1.500" y="5.500" width="13" height="7.500" rx="2"/><path d="M16.700 8v2.500"/><rect x="2.900" y="7" width="'+w+'" height="4.500" rx=".8" stroke="none" fill="currentColor"/>'+(TANDA[k]||'')+'</svg>'};
const ketBat=b=>b.n+'%'+[KETBAT[keadaanBat(b)],b.hemat&&!b.colok&&b.n<=20?'mode hemat nyala':''].filter(Boolean).map(x=>', '+x).join('');
/* angka dari browser, keadaan (dicas, dicolok, mode hemat) dari Windows; semuanya kabar, tanpa pengecekan berkala */
let batB=null,batW=null,batF=null;
function hitungBat(){if(!batF||!batB)return;const w=batW,b=batB;batF({n:Math.round(b.level*100),sisa:b.charging?b.chargingTime:b.dischargingTime,ada:w?w.ada:!(b.charging&&b.level===1&&b.chargingTime===0&&b.dischargingTime===Infinity),colok:w?w.colok:b.charging,isi:w?w.isi:b.charging,hemat:!!w?.hemat})}
function kabarBat(w){if(w){batW=w;hitungBat()}}
function pantauBat(f){batF=f;navigator.getBattery?.().then(b=>{batB=b;for(const e of ['levelchange','chargingchange','dischargingtimechange','chargingtimechange'])b.addEventListener(e,hitungBat);hitungBat()}).catch(()=>{})}
