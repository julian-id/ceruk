const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],B=document.body,D=$('.dock');
let dockLama='',S,jalan={pasang:[],lain:[]},kunciLain='',umpet=false,paksa=false,kunciApps='';
/* bagian yang bisa diklik; area lain tembus ke jendela di belakang */
let tb;function bentuk(tunda=0){clearTimeout(tb);tb=setTimeout(()=>{const H=innerHeight,W=innerWidth,p=S.dock.bentuk==='penuh';if(B.classList.contains('umpet'))return ceruk.kirim('bentuk',[{x:W/2-90,y:H-5,width:180,height:5}]);
 const w=D.offsetWidth,x=p?0:(W-w)/2,y=H-D.offsetHeight-(p?0:8),o=D.matches(':hover');const a=[{x:o&&!p?x-60:x,y:o?y-62:y,width:o&&!p?w+120:w,height:H-y+(o?62:0)}];ceruk.kirim('bentuk',a)},tunda)}
let tu;function setUmpet(){const u=umpet&&!paksa;if(u===B.classList.contains('umpet'))return;B.classList.toggle('umpet',u);bentuk(u?240:0)}
$('#gagang').onpointerenter=()=>{paksa=true;setUmpet()};

function gambarApps(){const a=S.dock.apps||[],k=JSON.stringify(a.map(x=>x.id));if(k===kunciApps)return;kunciApps=k;$('#apps').replaceChildren(...a.map(tombolApp));titik();bentuk(50)}
function tombolApp(x){const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span');b.className='ap';b.dataset.id=x.id;b.setAttribute('aria-label',x.n);s.textContent=x.n;i.innerHTML='<b></b>';i.firstChild.textContent=x.n[0];b.append(i,s);
  b.onclick=()=>{ceruk.kirim('buka',x.id);i.animate([{transform:'none'},{transform:'translateY(-14px)'},{transform:'none'}],{duration:380,easing:'ease-out'})};
  pasangLogo(b,x.id);return b}
function gambarLain(){const k=JSON.stringify(jalan.lain);if(k===kunciLain)return;kunciLain=k;$('#lain').replaceChildren(...jalan.lain.map(x=>{const b=tombolApp(x);b.classList.add('jalan');return b}));bentuk(50)}
$$('[data-t]').forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect();ceruk.kirim('tombol',b.dataset.t,r.x+r.width/2);b.classList.add('tekan');setTimeout(()=>b.classList.remove('tekan'),500)});
const titik=()=>$$('#apps .ap').forEach(b=>b.classList.toggle('jalan',jalan.pasang.includes(b.dataset.id)));
D.onpointermove=e=>{$$('.ap').forEach(a=>{const r=a.getBoundingClientRect(),d=Math.abs(e.clientX-r.x-r.width/2);a.style.setProperty('--z',(1+.5*Math.max(0,Math.cos(Math.min(d/(S.dock.ukuran*2.7),1)*Math.PI/2))).toFixed(3))})};
D.onpointerenter=()=>{clearTimeout(tu);bentuk()};D.onpointerleave=()=>{$$('.ap').forEach(a=>a.style.setProperty('--z',1));bentuk(120);clearTimeout(tu);tu=setTimeout(()=>{paksa=false;setUmpet()},700)};
document.oncontextmenu=e=>{e.preventDefault();ceruk.kirim('tab','dock')};

/* status di kiri CPU */
let ketB='';function status(j){if(j){kabarBat(j.bat);$('#sb').innerHTML=j.bt.ada?ikonBt(j.bt):'';$('#sb').classList.toggle('sambung',j.bt.nyala&&j.bt.alat.length>0);$('#sw').innerHTML=j.wifi.ada?ikonWifi(j.wifi):'';status.j=j}const k=status.j;$('.sts').title=[k?.bt.ada&&'Bluetooth: '+ketBt(k.bt),k?.wifi.ada&&'Wi-Fi: '+ketWifi(k.wifi,k.kabel),ketB].filter(Boolean).join('\n')||'Panel kontrol';bentuk(50)}
pantauBat(b=>{$('#sc').innerHTML=b.ada?ikonBat(b)+b.n+'%':'';$('#sc').className='bat '+keadaanBat(b);ketB=b.ada?'Baterai: '+ketBat(b):'';if(S)status()});ceruk.pada('jar',status);
let tj;function jam(){clearTimeout(tj);const d=new Date();$('[data-jam]').textContent=String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0');$('#tgl').textContent=d.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'});tj=setTimeout(jam,60000-Date.now()%60000+30)}
function terap(s){S=s;B.dataset.tema=S.tema;WARNA.dock(B,S.dock,S.tema);B.dataset.ikon=S.dock.ikon;B.classList.toggle('taskbar',S.taskbar);const u=S.dock.ukuran+'px';if(B.style.getPropertyValue('--u')!==u){B.style.setProperty('--u',u);dispatchEvent(new Event('resize'))}B.classList.toggle('pil',S.dock.bentuk==='pil');B.classList.toggle('penuh',S.dock.bentuk==='penuh');const kd=JSON.stringify(S.dock);if(dockLama&&kd!==dockLama){paksa=true;clearTimeout(tu);tu=setTimeout(()=>{if(!D.matches(':hover')){paksa=false;setUmpet()}},2500)}dockLama=kd;setUmpet();gambarApps();bentuk(60)}
ceruk.pada('setelan',terap);ceruk.pada('umpet',u=>{umpet=u;setUmpet()});ceruk.pada('jalan',j=>{jalan=j;titik();gambarLain()});ceruk.pada('beban',b=>{$('#dc').textContent=b.cpu+'%';$('#dr').textContent=b.ram+'%'});ceruk.pada('ukur',()=>bentuk(80));ceruk.pada('bangun',jam);
ceruk.tanya('awal').then(a=>{umpet=a.umpet.dock;jalan=a.jalan;terap(a.S);status(a.jar);gambarLain();jam()});
