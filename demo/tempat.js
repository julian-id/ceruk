/* Cari kota dari data yang ikut di aplikasi (GeoNames, CC BY 4.0). Dibuka waktu dipakai saja, lalu dilepas lagi supaya hemat memori. */
(function(G){
const rata=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
/* teks: baris wilayah, baris zona waktu, lalu satu kota per baris, urut dari yang penduduknya terbanyak */
function siapkan(teks){const b=teks.split('\n');return{W:b[0].split('|'),Z:b[1].split('|'),k:b.slice(2).map(x=>{const i=x.indexOf('\t'),j=x.lastIndexOf('\t');return{x,r:rata(x.slice(0,i)),l:j<x.length-1?x.slice(j+1).split('|').map(rata):null}})}}
function cari(D,q,maks=20){q=rata(String(q));if(q.length<2)return[];const h=[[],[],[],[],[]];let nm;try{nm=new Intl.DisplayNames(['id'],{type:'region'})}catch{}
 for(const k of D.k){const t=k.r===q?0:k.l?.includes(q)?1:k.r.startsWith(q)?2:k.r.includes(' '+q)?3:k.l?.some(a=>a.startsWith(q))?4:-1;if(t>=0&&h[t].length<maks*2)h[t].push(k)}
 const ada=new Set();return h.flat().map(k=>{const [n,w,cc,lat,lng,z]=k.x.split('\t');let g=cc;try{g=nm?.of(cc)||cc}catch{}return{n,d:[...new Set([D.W[+w],g])].filter(y=>y&&y!==n).join(', '),lat:+lat,lng:+lng,z:D.Z[+z],cc}}).filter(x=>{const a=x.n+'|'+x.d;return!ada.has(a)&&ada.add(a)}).slice(0,maks)}
if(typeof module!=='undefined')module.exports={siapkan,cari};else G.TEMPAT={siapkan,cari};
})(typeof window!=='undefined'?window:globalThis);
