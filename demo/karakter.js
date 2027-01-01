/* pilihan karakter dan gambar gaya datar */
const CICAK=`<svg class="cicak" viewBox="0 0 60 48" aria-hidden="true">
 <path d="M30 46C13 46 4 36 6 24 8 13 18 11 30 11s22 2 24 13c2 12-7 22-24 22Z" fill="#c9b98f"/>
 <g fill="#a8966a"><circle cx="30" cy="17" r="2.4"/><circle cx="24" cy="21" r="1.6"/><circle cx="36" cy="21" r="1.6"/></g>
 <circle cx="15" cy="14" r="12" fill="#c9b98f"/><circle cx="45" cy="14" r="12" fill="#c9b98f"/>
 <g class="buka-mata"><circle cx="15" cy="14" r="9" fill="#fff"/><circle cx="45" cy="14" r="9" fill="#fff"/>
 <g class="pupil" fill="#1d211c"><ellipse cx="15" cy="14" rx="4" ry="5.6"/><ellipse cx="45" cy="14" rx="4" ry="5.6"/></g></g>
 <g class="tidur" style="display:none" fill="none" stroke="#4d432a" stroke-width="2.6" stroke-linecap="round"><path d="M8 15q7 5 14 0M38 15q7 5 14 0"/></g>
 <path d="M17 34q13 8 26 0" fill="none" stroke="#5d5133" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;
const RAMBUT={pria:[['pendek','Pendek'],['belah','Belah samping'],['ikal','Ikal'],['jabrik','Jabrik'],['peci','Peci'],['botak','Botak']],wanita:[['hijab','Hijab'],['sebahu','Sebahu'],['panjang','Panjang'],['kuncir','Kuncir'],['cepol','Cepol'],['ikalp','Ikal panjang']]};
const W_RAMBUT=['#1d1a1a','#4a2f22','#8a5a32','#b33f2e','#6b7078'],W_HIJAB=['#2f5d62','#d3a797','#7b3245','#f2ecdd','#27303d'],KULIT=['#f3cfae','#dfa878','#c4875a','#9b6140','#6d4230'];
const NAMAW={'#1d1a1a':'Hitam','#4a2f22':'Cokelat tua','#8a5a32':'Cokelat','#b33f2e':'Merah','#6b7078':'Abu','#2f5d62':'Hijau laut','#d3a797':'Dusty pink','#7b3245':'Marun','#f2ecdd':'Krem','#27303d':'Biru gelap'};
const TENGAH='<path d="M15 31C13 16 20 8 30 8s17 8 15 23c-5-4-12-9-15-17-3 8-10 13-15 17Z"/>',bola=a=>a.map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('');
const DEPAN={pendek:'<path d="M14 29C11 14 19 7 30 7s19 7 16 22c-2-5-3-8-6-10-6 2-14 2-20 0-3 2-4 5-6 10Z"/>',
belah:'<path d="M14 30C10 14 19 6 31 6c12 0 18 9 15 24-1-6-4-8-7-10-7 1-13-1-17-6-1 6-4 10-8 16Z"/>',
ikal:bola([[15,22,5],[19,15,6.5],[26,10,6.5],[34,10,6.5],[41,15,6.5],[45,22,5],[30,14,7]]),
jabrik:'<path d="M14 29 12 15l7 3 1-10 7 5 5-9 4 9 8-5-1 10 5 1-2 10c-2-4-3-7-6-9-7 2-12 2-19 0-4 2-5 5-7 9Z"/>',
peci:'<path d="M14 30c-1-5 0-9 2-12h28c2 3 3 7 2 12-1-4-2-6-3-8H17c-1 2-2 4-3 8Z"/><path fill="#1c1f24" d="M14 21 17 6q13-4 26 0l3 15q-16-5-32 0Z"/><path fill="none" stroke="#c9a24b" stroke-width="1.300" d="M15 18q15-5 30 0"/>',
botak:'',
hijab:'<path fill-rule="evenodd" d="M30 4C16 4 9 14 9 29c0 13-1 24-5 34h52c-4-10-5-21-5-34C51 14 44 4 30 4Zm0 11c8 0 13 7 13 16S37 47 30 47 17 40 17 31s5-16 13-16Z"/><path d="M16 42q14 14 29-1-3 12-14 17Q20 54 16 42Z" fill="#0002"/>',
sebahu:'<path d="M14 30C12 15 20 8 30 8s18 7 16 22c-3-3-5-6-6-10-6 4-14 5-20 3-1 3-3 5-6 7Z"/>',panjang:TENGAH,kuncir:TENGAH,cepol:TENGAH,ikalp:TENGAH};
const BLKG={hijab:'<path d="M30 4C16 4 9 14 9 29c0 13-1 24-5 34h52c-4-10-5-21-5-34C51 14 44 4 30 4Z"/>',sebahu:'<path d="M10 45V26C10 11 19 5 30 5s20 6 20 21v19q-5 4-10 1H20q-5 3-10-1Z"/>',panjang:'<path d="M9 60V26C9 11 19 5 30 5s21 6 21 21v34Z"/>',kuncir:'<path d="M36 9c12-5 21 4 21 17 0 10-3 17-8 22-2-3-1-6-1-9 0-8-1-14-6-19Z"/>',cepol:'<circle cx="30" cy="4" r="7.500"/>',ikalp:bola([[14,20,7],[10,29,7],[10,39,7],[12,49,7],[46,20,7],[50,29,7],[50,39,7],[48,49,7],[21,12,7],[39,12,7],[30,9,7]])};
function gambarSvg(k){if(k.j==='cicak')return CICAK;
 const rb=k.j==='pria'?k.rp:k.rw,wr=rb==='hijab'?W_HIJAB[k.h]:W_RAMBUT[k.w],kl=KULIT[k.c],w=k.j==='wanita',grs='#3a231a';
 const kaca={tanpa:'',bulat:'<circle cx="23.500" cy="31" r="6"/><circle cx="36.500" cy="31" r="6"/><path d="M29.500 30.500h1M17.500 30l-3-1M42.500 30l3-1"/>',kotak:'<rect x="17" y="26" width="12" height="9.500" rx="2"/><rect x="31" y="26" width="12" height="9.500" rx="2"/><path d="M29 30h2M17 29l-3-.5M43 29l3-.5"/>'}[k.k];
 return '<svg class="cicak orang" viewBox="0 0 60 60" aria-hidden="true"><g transform="translate(3 6) scale(.9)"><g fill="'+wr+'">'+(BLKG[rb]||'')+'</g><path d="M8 66q0-14 22-14t22 14Z" fill="'+(w?'#c8563a':'#2f6f7a')+'"/><path d="M24 42h12v10q-6 6-12 0Z" fill="'+kl+'"/><path d="M24 46q6 4 12 0v2q-6 5-12 1Z" fill="#0002"/><g fill="'+kl+'"><circle cx="15" cy="32" r="3.500"/><circle cx="45" cy="32" r="3.500"/><rect x="15" y="13" width="30" height="'+(w?33:34)+'" rx="'+(w?15:14)+'"/></g>'
 +'<g class="buka-mata"><g fill="#fff"><circle cx="23.500" cy="31" r="3.800"/><circle cx="36.500" cy="31" r="3.800"/></g><g class="pupil kecilp" fill="#1d1512"><circle cx="23.500" cy="31" r="2.300"/><circle cx="36.500" cy="31" r="2.300"/></g>'+(w?'<path d="M19.500 30q1-3.500 4-3.500t4 2.500M40.500 30q-1-3.500-4-3.500t-4 2.500M19.500 30l-1.500-1.500M40.500 30l1.500-1.500" fill="none" stroke="'+grs+'" stroke-width="1.300" stroke-linecap="round"/>':'')+'</g>'
 +'<g class="tidur" style="display:none" fill="none" stroke="'+grs+'" stroke-width="1.600" stroke-linecap="round"><path d="M20 31q3.500 2.800 7 0M33 31q3.500 2.800 7 0"/></g>'
 +'<g fill="none" stroke="'+grs+'" stroke-linecap="round"><path stroke-width="'+(w?1.2:2)+'" d="M20 '+(w?24.5:25)+'q3.500-2 7-.5M40 '+(w?24.5:25)+'q-3.500-2-7-.5"/><path stroke-width="1.700" d="M25.500 40q4.500 3.500 9 0"/><path stroke-width="1.200" opacity=".5" d="M29.500 35.500h1.500"/></g>'
 +'<g fill="'+wr+'">'+DEPAN[rb]+'</g><g fill="#ffffff30" stroke="#22252b" stroke-width="1.500">'+kaca+'</g></g></svg>'}
const rambutKar=k=>k.j==='pria'?k.rp:k.rw,buatKar=k=>KAR.buat({j:k.j,rambut:rambutKar(k),warna:rambutKar(k)==='hijab'&&k.j==='wanita'?k.h:k.w,kulit:k.c,kaca:k.k});
const salam=(k,j=new Date().getHours())=>{const[a,b]=j>=4&&j<11?['pagi','Semoga harinya lancar']:j>=11&&j<15?['siang','Jangan lupa makan siang']:j>=15&&j<18?['sore','Sedikit lagi beres']:['malam','Jangan begadang, ya'];return['Selamat '+a+(k.nama?', '+k.nama:'')+'!',b]};
