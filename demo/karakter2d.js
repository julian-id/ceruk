/* Karakter 2D: tumpuk lapisan gambar sekali saat dipilih, lalu diam. Tidak ada gambar ulang terus-menerus. */
(()=>{const G=globalThis.GAMBAR_KARAKTER,simpan=new Map(),pelan=matchMedia('(prefers-reduced-motion:reduce)');
const muat=n=>{if(!G[n])return Promise.resolve(null);if(!simpan.has(n)){const i=new Image();i.src=G[n];simpan.set(n,i.decode().then(()=>i))}return simpan.get(n)};
let jadi=null,tidur=false,kedip=false,nomor=0;
const lebar=c=>parseFloat(getComputedStyle(c).width)||0,tampak=c=>c.clientWidth>0&&getComputedStyle(c).visibility!=='hidden';
function lukis(){if(!jadi)return;const src=jadi[tidur||kedip?1:0];document.querySelectorAll('canvas.d3').forEach(c=>{const w=Math.round(lebar(c)*Math.max(1,Math.min(2,devicePixelRatio||1)));if(!w)return;c.width=c.height=w;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,w)})}
async function buat(k){const no=++nomor,susun=async t=>{let n;if(k.j==='cicak')n=['cicak_'+t];else{const r=[k.j,k.rambut,k.warna].join('_'),v=k.rambut==='botak'||k.rambut==='hijab'?'x':'n';n=['b_'+r,['k',k.j,v,k.kulit,t].join('_'),'a_'+r,['g',k.j,k.rambut,k.kaca].join('_')]}
 const I=await Promise.all(n.map(muat)),c=document.createElement('canvas');c.width=c.height=420;const x=c.getContext('2d');I.forEach(i=>i&&x.drawImage(i,0,0));return c};
 const hasil=await Promise.all([susun(0),susun(1)]);if(no===nomor){jadi=hasil;lukis();dispatchEvent(new Event('karakter'))}}
/* kedip sesekali: dua kali lukis, bukan animasi terus */
(function jadwal(){setTimeout(()=>{if(!document.hidden&&!pelan.matches&&jadi&&!tidur&&[...document.querySelectorAll('canvas.d3')].some(c=>tampak(c)&&c.clientWidth>=70)){kedip=true;lukis();setTimeout(()=>{kedip=false;lukis()},130)}jadwal()},4500+Math.random()*2500)})();
/* condong sedikit ke arah kursor, cuma saat kursor bergerak */
let tunggu=false;document.addEventListener('pointermove',e=>{if(tunggu||pelan.matches)return;tunggu=true;requestAnimationFrame(()=>{tunggu=false;document.querySelectorAll('canvas.d3').forEach(c=>{if(c.clientWidth<70||!tampak(c))return;const q=c.getBoundingClientRect();c.style.rotate=(Math.max(-1,Math.min(1,(e.clientX-q.x-q.width/2)/320))*5).toFixed(1)+'deg'})})},{passive:true});
addEventListener('resize',lukis);
/* wajah kecil buat menu Start */function muka(){if(!jadi)return'';const c=document.createElement('canvas');c.width=c.height=84;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(jadi[0],0,0,84,84);return c.toDataURL()}
globalThis.KAR={buat,muka,tidur(b){if(b!==tidur){tidur=b;lukis()}}}})();
