/* logo aplikasi: dipakai dock dan menu Start */
function warnaLogo(img){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,64,64);const d=x.getImageData(0,0,64,64).data,at=(a,b)=>(b*64+a)*4;
 const s=[at(1,1),at(62,1),at(1,62),at(62,62)],penuh=s.every(i=>d[i+3]>240);let r=0,g=0,b=0,n=0,k=[64,64,0,0];
 for(let v=0;v<64;v++)for(let u=0;u<64;u++){const i=at(u,v);if(d[i+3]<128)continue;const mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]),w=(mx-mn)/255+.02;r+=d[i]*w;g+=d[i+1]*w;b+=d[i+2]*w;n+=w;
  if(penuh&&Math.abs(d[i]-d[s[0]])+Math.abs(d[i+1]-d[s[0]+1])+Math.abs(d[i+2]-d[s[0]+2])>70)k=[Math.min(k[0],u),Math.min(k[1],v),Math.max(k[2],u),Math.max(k[3],v)]}
 const luas=Math.max(k[2]-k[0],k[3]-k[1])+1;return{w:n?`rgb(${r/n|0},${g/n|0},${b/n|0})`:'#888',penuh,skala:penuh&&k[2]>k[0]?Math.min(4,Math.max(1,64*.62/luas)):1}}
/* logo kotak penuh bawaan Windows: gambarnya kecil di tengah, jadi dipotong biar terbaca */
function potong(img,s){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=img.naturalWidth/s;x.imageSmoothingQuality='high';x.drawImage(img,(img.naturalWidth-q)/2,(img.naturalHeight-q)/2,q,q,0,0,128,128);return c.toDataURL()}
const pasangLogo=(b,id)=>ceruk.tanya('logo',id).then(u=>{if(!u)return;const m=new Image();m.alt='';m.draggable=false;m.onload=()=>{m.onload=null;const w=warnaLogo(m);b.style.setProperty('--w',w.w);if(w.penuh){m.className='kotak';if(w.skala>1)m.src=potong(m,w.skala)}b.querySelector('i').replaceChildren(m)};m.src=u}).catch(()=>{});
