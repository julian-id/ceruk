/* Jadwal sholat: dihitung di laptop ini, untuk tempat mana pun di dunia. */
/* sudut Subuh, Isya (derajat, atau menit setelah Magrib), panjang bayangan Asar, ihtiyat menit; ikut lembaga yang umum dipakai di negara itu */
const CARA={ID:[20,18,1,2],BN:[20,18,1,2],SG:[20,18,1,2],MY:[18,18,1,2],SA:[18.5,'90',1,0],QA:[18,'90',1,0],AE:[18.2,18.2,1,0],KW:[18,17.5,1,0],EG:[19.5,17.5,1,0],TR:[18,17,1,0],PK:[18,18,2,0],IN:[18,18,2,0],BD:[18,18,2,0],AF:[18,18,2,0],US:[15,15,1,0],CA:[15,15,1,0],DZ:[18,17,1,0],TN:[18,18,1,0],MA:[19,17,1,0],FR:[12,12,1,0],RU:[16,15,1,0]},CARA_UMUM=[18,17,1,0];
/* menit dari tengah malam, belum dibatasi 0-1440: Isya di utara bisa lewat tengah malam */
function hitung(hari,lat,lng,tz,[aS,aI,byg,aman],puasa){
 const R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),tan=x=>Math.tan(x*R),acos=x=>Math.acos(x)/R,mod=(a,b)=>((a%b)+b)%b;
 const jd=hari/864e5+2440587.5-lng/360;
 const mat=t=>{const D=jd+t/24-2451545,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*sin(g)+.02*sin(2*g),e=23.439-36e-8*D;const ra=Math.atan2(cos(e)*sin(L),cos(L))/R/15;let eq=mod(q,360)/15-mod(ra,24);if(eq>12)eq-=24;if(eq<-12)eq+=24;return{d:Math.asin(sin(e)*sin(L))/R,eq}};
 const siang=t=>12-mat(t).eq,sudut=(a,t,arah)=>{const d=mat(t).d;return siang(t)+arah*acos((-sin(a)-sin(d)*sin(lat))/(cos(d)*cos(lat)))/15};
 /* dekat kutub matahari bisa nggak terbit atau terbenam: pakai lintang terdekat yang masih ada siang dan malamnya */
 for(let p;!((p=sudut(.833,18,1)-sudut(.833,6,-1))>3&&p<22.5);)lat*=.985;
 const asar=t=>{const x=byg+tan(Math.abs(lat-mat(t).d));return sudut(-Math.atan(1/x)/R,t,1)};
 const terbit=sudut(.833,6,-1),mgr=sudut(.833,18,1),malam=24-(mgr-terbit);let sb=sudut(aS,5,-1),is=typeof aI==='string'?mgr+(puasa?2:+aI/60):sudut(aI,19,1);
 /* fajar atau senja yang nggak selesai semalaman: dibatasi sebagian dari panjang malam */
 if(Math.abs(lat)>45){const bS=malam*aS/60;if(!(terbit-sb<=bS))sb=terbit-bS;if(typeof aI!=='string'){const bI=malam*aI/60;if(!(is-mgr<=bI))is=mgr+bI}}
 const geser=t=>Math.ceil((t+tz-lng/15)*60-1e-6)+aman,z=siang(12),k=Math.floor(geser(z)/1440)*1440;
 return [['Subuh',sb],['Zuhur',z],['Asar',asar(15)],['Magrib',mgr],['Isya',is]].map(([n,t])=>[n,geser(t)-k]);
}
const KOTA=[['Banda Aceh',5.548,95.324,7],['Medan',3.595,98.672,7],['Pekanbaru',.507,101.448,7],['Padang',-.947,100.417,7],['Batam',1.13,104.053,7],['Jambi',-1.61,103.613,7],['Palembang',-2.976,104.775,7],['Bengkulu',-3.793,102.26,7],['Bandar Lampung',-5.397,105.267,7],['Serang',-6.12,106.15,7],['Tangerang',-6.178,106.63,7],['Jakarta',-6.208,106.846,7],['Depok',-6.403,106.794,7],['Bekasi',-6.238,106.976,7],['Bogor',-6.595,106.816,7],['Sukabumi',-6.928,106.93,7],['Bandung',-6.917,107.619,7],['Tasikmalaya',-7.327,108.221,7],['Cirebon',-6.732,108.552,7],['Purwokerto',-7.424,109.23,7],['Semarang',-6.967,110.417,7],['Yogyakarta',-7.796,110.369,7],['Solo',-7.576,110.824,7],['Malang',-7.967,112.633,7],['Surabaya',-7.257,112.752,7],['Pontianak',-.026,109.343,7],['Palangka Raya',-2.21,113.92,7],['Banjarmasin',-3.319,114.591,8],['Samarinda',-.502,117.154,8],['Denpasar',-8.65,115.217,8],['Mataram',-8.583,116.117,8],['Kupang',-10.172,123.607,8],['Makassar',-5.148,119.432,8],['Palu',-.9,119.87,8],['Kendari',-3.998,122.513,8],['Manado',1.475,124.842,8],['Ambon',-3.695,128.183,9],['Jayapura',-2.533,140.717,9]];
const pukul=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0')};
/* selisih jam tempat itu dari UTC; zona bernama ikut jam musim panas, kota bawaan memakai angka tetap */
const fZ={};function jamZona(lok,t){if(!lok.z)return lok.tz;try{const f=fZ[lok.z]??=new Intl.DateTimeFormat('en-US',{timeZone:lok.z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}),p={};for(const x of f.formatToParts(t))p[x.type]=+x.value;return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(t/6e4)*6e4)/9e5)/4}catch{return lok.tz}}
const fH={};const tglLain=(kal,t)=>{const p={};for(const x of(fH[kal]??=new Intl.DateTimeFormat('en-US-u-ca-'+kal,{timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'})).formatToParts(t))p[x.type]=x.value;return p};
const jadwal=(hari,lok)=>hitung(hari,lok.lat,lok.lng,jamZona(lok,hari+432e5-lok.lng/360*864e5),CARA[lok.cc]||CARA_UMUM,lok.cc==='SA'&&tglLain('islamic-umalqura',hari).month==='9');
const lamanya=s=>s>=1440?Math.floor(s/1440)+' hari'+(s%1440>=60?' '+Math.floor(s%1440/60)+' jam':'')+' lagi':(s>=60?Math.floor(s/60)+' jam ':'')+(s%60||s<60?s%60+' menit ':'')+'lagi';
