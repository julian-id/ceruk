/* Jadwal ibadah menurut agama pemakai. Semua dihitung di laptop ini; pilihan agama nggak dikirim ke mana pun. */
/* w: [nama singkat, menit bawaan, nama lengkap, mingguan?]. Jam bawaan bisa diubah pemakai, kecuali jadwal sholat. */
const AGAMA={
 islam:{n:'Islam',tab:'Sholat',i:'M14.500 11.500A6.500 6.500 0 1 1 8 3a5.200 5.200 0 0 0 6.500 8.500ZM13.500 3v3M12 4.500h3'},
 kristen:{n:'Kristen',i:'M9 2v14M5 6.500h8',w:[['Saat teduh',360,'Saat teduh'],['Doa malam',1260,'Doa malam'],['Ibadah',540,'Ibadah',1]]},
 katolik:{n:'Katolik',i:'M9 2v14M5.500 6.500h7M6.500 16h5',w:[['Pagi',360,'Angelus pagi'],['Siang',720,'Angelus siang'],['Kerahiman',900,'Kerahiman'],['Sore',1080,'Angelus sore'],['Misa',480,'Misa',1]]},
 hindu:{n:'Hindu',i:'M9 14.500Q5 10.500 9 4q4 6.500 0 10.500M9 14.500Q3.500 14 2.500 8q3.500.500 4.600 3M9 14.500q5.500-.5 6.500-6.500-3.500.500-4.600 3',w:[['Pagi',360,'Trisandya pagi'],['Siang',720,'Trisandya siang'],['Sore',1080,'Trisandya sore']]},
 buddha:{n:'Buddha',i:'M9 2.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M9 2.500v13M2.500 9h13M4.400 4.400l9.200 9.200M13.600 4.400l-9.200 9.200',w:[['Pagi',360,'Puja pagi'],['Sore',1080,'Puja sore'],['Vihara',540,'Puja bakti',1]]},
 khonghucu:{n:'Khonghucu',i:'M9 2v2M4.500 13q1-1 1-4.500a3.500 3.500 0 0 1 7 0q0 3.500 1 4.500ZM9 13v3',w:[['Pagi',360,'Sembahyang pagi'],['Sore',1080,'Sembahyang sore'],['Kebaktian',540,'Kebaktian',1]]},
 kepercayaan:{n:'Kepercayaan',i:'M9 2q3.500 3.500 0 6.500Q5.500 5.500 9 2M6.500 10.500h5V16h-5ZM9 8.500v2',w:[['Doa pagi',360,'Doa pagi'],['Doa malam',1080,'Doa malam']]},
 tanpa:{n:'Sembunyikan',i:'M9 2.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M4.400 4.400l9.200 9.200'}};
const HARI_N=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],SEHARI=864e5;
/* pilihan jam pemakai: {agama:[[menit|-1, hari]...]}; -1 berarti nggak dipakai */
const jamIbadah=(a,atur)=>AGAMA[a].w.map(([n,m,l,mg],i)=>{const p=atur?.[a]?.[i];return{n,l,m:p?p[0]:m,h:mg?(p?p[1]:0):null}});
/* {J: [{n,m,h}], k: yang berikutnya, n, jam, sisa menit, pas} */
function ibadahKini(S,kini=Date.now()){const a=S.ibadah.agama,lok=S.lok,l=kini+jamZona(lok,kini)*36e5,h=Math.floor(l/SEHARI)*SEHARI,m=Math.floor((l-h)/6e4),cal=[];let J;
 if(a==='islam'){for(const d of [-1,0,1]){const x=jadwal(h+d*SEHARI,lok);if(!d)J=x.map(([n,t])=>({n,l:n,m:t,h:null}));x.forEach(([n,t],i)=>cal.push({i,l:n,t:t+d*1440}))}}
 else{J=jamIbadah(a,S.ibadah.jam);const paskah=a==='katolik'&&masaPaskah(h);J.forEach((x,i)=>{if(paskah)x.l=x.l.replace('Angelus','Ratu Surga');if(x.m<0)return;for(let d=0;d<8;d++)if(x.h===null?d<2:new Date(h+d*SEHARI).getUTCDay()===x.h)cal.push({i,l:x.l,t:x.m+d*1440})})}
 cal.sort((x,y)=>x.t-y.t);const b=cal.find(x=>x.t>m),p=cal.find(x=>x.t===m);return{J,hari:h,k:b?b.i:-1,n:b?b.l:'',jam:b?pukul(b.t):'',sisa:b?b.t-m:0,pas:p&&{n:p.l,m:p.t}}}

/* ---------- hari besar ---------- */
/* tanggal Paskah Barat */
function paskah(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=b>>2,e=b%4,g=Math.floor((8*b+13)/25),h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1)}
const masaPaskah=t=>{const p=paskah(new Date(t).getUTCFullYear());return t>=p&&t<=p+49*SEHARI};
/* saat bulan mati (f=0) atau purnama (f=.5), rumus Meeus; hasil milidetik UTC */
function bulan(n,f){const k=n+f,T=k/1236.85,r=x=>Math.sin(x*Math.PI/180),E=1-.002516*T,M=2.5534+29.1053567*k,A=201.5643+385.81693528*k,F=160.7108+390.67050284*k,c=f?[-.40614,.17302,.01614,.01043,.00734,-.00515,.00209]:[-.4072,.17241,.01608,.01039,.00739,-.00514,.00208];
 const j=2451550.09766+29.530588861*k+.00015437*T*T+c[0]*r(A)+c[1]*E*r(M)+c[2]*r(2*A)+c[3]*r(2*F)+c[4]*E*r(A-M)+c[5]*E*r(A+M)+c[6]*r(2*M)-.00111*r(A-2*F)-.00057*r(A+2*F)+.00056*E*r(2*A+M)-.00042*r(3*A);return(j-2440587.5)*SEHARI-7e4}
/* semua fase di antara dua hari, jadi tanggal setempat (geser jam) */
const fase=(dari,ke,f,jam)=>{const o=[];for(let n=Math.floor((dari/SEHARI-10957)/29.530588)-1;;n++){const t=Math.floor((bulan(n,f)+jam*36e5)/SEHARI)*SEHARI;if(t>ke)return o;if(t>=dari)o.push(t)}};
/* tanggal yang sudah ditetapkan SKB 3 Menteri 2027 */
const RESMI={'Isra Mikraj':['2027-01-05','2027-12-26'],'Idul Fitri':['2027-03-10'],'Idul Adha':['2027-05-17'],'Tahun Baru Hijriah':['2027-06-06'],'Maulid Nabi':['2027-08-15'],'Nyepi':['2027-03-08'],'Waisak':['2027-05-20'],'Imlek':['2027-02-06']};
const tetap=(y,b,d)=>Date.UTC(y,b-1,d);
/* [nama, tanggal, kira-kira?] untuk satu tahun; b: rutin bulanan */
function besar(a,y){const o=[],p=paskah(y),t=(n,x,k)=>o.push([n,x,!!k]),lain=(kal,tgl)=>{for(let x=tetap(y,1,1);x<=tetap(y,12,31);x+=SEHARI){const q=tglLain(kal,x),n=tgl[q.month+'-'+q.day];if(n)t(n,x,kal!=='chinese')}};
 if(a==='islam')lain('islamic-umalqura',{'1-1':'Tahun Baru Hijriah','3-12':'Maulid Nabi','7-27':'Isra Mikraj','9-1':'Awal Ramadan','10-1':'Idul Fitri','12-10':'Idul Adha'});
 if(a==='kristen'||a==='katolik'){if(a==='katolik'){t('Rabu Abu',p-46*SEHARI);t('Minggu Palma',p-7*SEHARI);t('Kamis Putih',p-3*SEHARI);t('Maria Diangkat ke Surga',tetap(y,8,15));t('Semua Orang Kudus',tetap(y,11,1))}t('Jumat Agung',p-2*SEHARI);t('Paskah',p);t('Kenaikan Yesus',p+39*SEHARI);t('Pentakosta',p+49*SEHARI);t('Natal',tetap(y,12,25))}
 if(a==='hindu'){/* siklus pawukon 210 hari, patokan Galungan 13 Januari 2027 */const G=tetap(2027,1,13);for(let k=Math.floor((tetap(y,1,1)-G)/SEHARI/210)-1;G+k*210*SEHARI<=tetap(y,12,31);k++){const g=G+k*210*SEHARI;t('Galungan',g);t('Kuningan',g+10*SEHARI);t('Saraswati',g+136*SEHARI);t('Pagerwesi',g+140*SEHARI)}
  /* tilem Bali biasanya jatuh sebelum puncak bulan mati */const T=fase(tetap(y,3,2),tetap(y,3,31),0,-6)[0];if(T){t('Nyepi',T+SEHARI,1);const K=fase(T-65*SEHARI,T-50*SEHARI,0,-6)[0];if(K)t('Siwaratri',K-SEHARI,1)}}
 if(a==='buddha'){const F=fase(tetap(y,1,20),tetap(y,12,31),.5,7),w=F.findIndex(x=>x>=tetap(y,5,7));if(w>=3)t('Magha Puja',F[w-3],1);t('Waisak',F[w],1);t('Asadha',F[w+2],1);t('Awal masa Kathina',F[w+5],1)}
 if(a==='khonghucu'){lain('chinese',{'1-1':'Imlek','1-9':'Jing Tian Gong','1-15':'Cap Go Meh','5-5':'Duan Wu','8-15':'Zhong Qiu','8-27':'Lahir Nabi Kongzi'});const q=y%100;t('Qing Ming',tetap(y,4,Math.floor(q*.2422+4.81)-(q>>2)));t('Dongzhi',tetap(y,12,Math.floor(q*.2422+21.94)-(q>>2)))}
 if(a==='kepercayaan')lain('islamic-umalqura',{'1-1':'1 Sura'});
 /* yang sudah resmi menggantikan hitungan tahun itu */
 return o.filter(([n])=>!RESMI[n]?.some(r=>+r.slice(0,4)===y)).concat(Object.entries(RESMI).filter(([n])=>o.some(x=>x[0]===n)).flatMap(([n,r])=>r.filter(x=>+x.slice(0,4)===y).map(x=>[n,Date.parse(x),false]))).filter(x=>x[1]>=tetap(y,1,1)&&x[1]<=tetap(y,12,31)).sort((x,z)=>x[1]-z[1])}
/* sembahyang bulanan yang ikut bulan */
function rutin(a,h){const ke=h+45*SEHARI,o=[];if(a==='hindu'){fase(h,ke,.5,-6).forEach(t=>o.push(['Purnama',t,true]));fase(h,ke,0,-6).forEach(t=>o.push(['Tilem',t,true]))}if(a==='buddha')for(const f of [0,.5])fase(h,ke,f,7).forEach(t=>o.push(['Uposatha',t,true]));
 if(a==='khonghucu')for(let t=h;t<ke;t+=SEHARI){const d=tglLain('chinese',t).day;if(d==='1'||d==='15')o.push([d==='1'?'Ce It':'Cap Go',t,false])}return o.sort((x,y)=>x[1]-y[1])[0]}
/* dihitung sekali sehari */
let ingatB={};function hariBesar(a,h){if(ingatB.k===a+h)return ingatB.v;const y=new Date(h).getUTCFullYear();return(ingatB={k:a+h,v:{b:[...besar(a,y),...besar(a,y+1)].find(x=>x[1]>=h),r:rutin(a,h)}}).v}
const tulisHari=([n,t,k],h)=>{const s=Math.round((t-h)/SEHARI);return s?n+(k?' sekitar ':' ')+new Date(t).toLocaleDateString('id-ID',{timeZone:'UTC',day:'numeric',month:s>300?'short':'long'}):'Hari ini '+n};
