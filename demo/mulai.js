/* Menu Start: aplikasi yang disematkan, semua aplikasi, file terakhir, dan pilihan daya. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],B=document.body,rata=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const el=(t,p={},...a)=>{const e=document.createElement(t);for(const k in p)k in e?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...a);return e},gbr=d=>'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="'+d+'"/></svg>';
const SILANG='M5 5l8 8M13 5l-8 8',PIN='M6.500 2.500h5l-.700 5 2.700 3h-9l2.700-3ZM9 10.500v5';
let S,APL=[],lihat='semat',kunci='';
/* logo diambil saat barisnya kelihatan saja */
const mata=new IntersectionObserver(a=>{for(const x of a)if(x.isIntersecting){mata.unobserve(x.target);pasangLogo(x.target,x.target.dataset.id)}},{rootMargin:'80px'});
const app=x=>{const i=el('i'),b=el('button',{className:'ap',title:x.n,onclick:()=>ceruk.kirim('mulai','app',x.id)},i,el('span',{textContent:x.n}));b.dataset.id=x.id;i.append(el('b',{textContent:x.n[0]}));mata.observe(b);return b};
const semat=()=>S.mulai.sematan||[],simpanS=a=>{S.mulai.sematan=a;ceruk.kirim('simpan',{mulai:{sematan:a}});kunci='';gambar()};
const baris=x=>{const ada=semat().some(y=>y.id===x.id),p=el('button',{className:'pin',title:ada?'Lepas sematan':'Sematkan','aria-label':(ada?'Lepas sematan ':'Sematkan ')+x.n,onclick:()=>simpanS(ada?semat().filter(y=>y.id!==x.id):[...semat(),{id:x.id,n:x.n}])});p.setAttribute('aria-pressed',ada);p.innerHTML=gbr(PIN);return el('div',{className:'brs'},app(x),p)};
function gambar(){const q=rata($('#cari').value.trim()),w=$('#isi'),k=JSON.stringify([q,lihat,semat().map(x=>x.id),APL.length]);if(k===kunci)return;const atas=w.scrollTop,sama=kunci&&JSON.parse(kunci||'[]')[1]===lihat;kunci=k;mata.disconnect();
 $('#jd').textContent=q?'Hasil pencarian':lihat==='semat'?'Disematkan':'Semua aplikasi';$$('.saklar button').forEach(b=>b.setAttribute('aria-selected',!q&&b.dataset.v===lihat));w.classList.toggle('daftar',!!q||lihat==='semua');
 if(q){const h=APL.map(x=>[x,rata(x.n)]).filter(([,n])=>n.includes(q)).sort((a,b)=>b[1].startsWith(q)-a[1].startsWith(q)).slice(0,40).map(([x])=>baris(x));w.replaceChildren(...(h.length?h:[el('p',{className:'ksg',textContent:'Nggak ada aplikasi dengan nama itu.'})]))}
 else if(lihat==='semua'){const o=[];let l='';for(const x of APL){const c=rata(x.n)[0].toUpperCase(),h=/[A-Z]/.test(c)?c:'#';if(h!==l)o.push(el('h3',{className:'hrf',textContent:l=h}));o.push(baris(x))}w.replaceChildren(...o)}
 else w.replaceChildren(...(semat().length?semat().map(x=>{const l=el('button',{className:'lps',title:'Lepas sematan','aria-label':'Lepas sematan '+x.n,onclick:()=>simpanS(semat().filter(y=>y.id!==x.id))});l.innerHTML=gbr(SILANG);return el('div',{className:'sel'},app(x),l)}):[el('p',{className:'ksg',textContent:'Belum ada yang disematkan. Buka Semua, terus klik ikon pin di sebelah aplikasinya.'})]));
 w.scrollTop=sama&&!q?atas:0}
const lama=t=>{const m=Math.floor((Date.now()-t)/6e4),j=Math.floor(m/60),h=Math.floor(j/24);return m<1?'Baru saja':m<60?m+' menit lalu':j<24?j+' jam lalu':h===1?'Kemarin':h<30?h+' hari lalu':new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
async function terbaru(){const y=S.mulai.baru;$('#sbaru').textContent=y?'Sembunyikan':'Tampilkan';if(!y)return $('#file').replaceChildren();const f=await ceruk.tanya('terbaru').catch(()=>[]);$('#baru').hidden=!f.length;$('#file').replaceChildren(...f.map((x,i)=>{const b=el('button',{title:x.n,onclick:()=>ceruk.kirim('mulai','file',i)});b.innerHTML=gbr('M4 2h6l4 4v10H4ZM10 2v4h4');b.append(el('div',{},el('b',{textContent:x.n}),el('small',{textContent:lama(x.t)})));return b}))}
function daya(y){$('#dy').hidden=!y;$('#daya').setAttribute('aria-expanded',y);$$('[data-d]').forEach(b=>{b.classList.remove('yakin');b.querySelector('b').textContent=NAMA[b.dataset.d]})}
/* mulai ulang dan matikan laptop minta klik kedua */
const NAMA={tutup:'Matikan Ceruk',kunci:'Kunci',tidur:'Tidur',ulang:'Mulai ulang',mati:'Matikan laptop'};
$$('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;if((k==='ulang'||k==='mati')&&!b.classList.contains('yakin')){daya(true);b.classList.add('yakin');b.querySelector('b').textContent='Yakin '+NAMA[k].toLowerCase()+'?';return}ceruk.kirim('mulai',k)});
$('#daya').onclick=()=>{const y=$('#dy').hidden;daya(y);if(y)$('[data-d]').focus({focusVisible:false})};document.addEventListener('pointerdown',e=>{if(!$('#dy').hidden&&!e.target.closest('#dy,#daya'))daya(false)});
$('#dy').onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const a=$$('[data-d]');a[(a.indexOf(document.activeElement)+d+a.length)%a.length].focus()};
$$('[data-a]').forEach(b=>b.onclick=()=>ceruk.kirim('mulai',b.dataset.a));$('#aku').onclick=()=>ceruk.kirim('mulai','aku');
$('#sbaru').onclick=()=>{S.mulai.baru=!S.mulai.baru;ceruk.kirim('simpan',{mulai:{baru:S.mulai.baru}});terbaru()};
$$('.saklar button').forEach(b=>b.onclick=()=>{lihat=b.dataset.v;$('#cari').value='';gambar();$('#cari').focus()});$('#cari').oninput=gambar;
document.onkeydown=e=>{const c=$('#cari');if(e.key==='Escape'){if(!$('#dy').hidden){daya(false);return $('#daya').focus()}if(c.value){c.value='';return gambar()}return ceruk.kirim('tombol','tutupKal')}
 if(e.key==='Enter'&&e.target===c&&c.value.trim())return $('#isi .ap')?.click();const d={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const a=[...$$('#isi .ap')],i=a.indexOf(document.activeElement),kisi=!$('#isi').classList.contains('daftar');if(e.target===c){if(e.key==='ArrowDown'){e.preventDefault();a[0]?.focus()}return}if(i<0)return;if(!kisi&&/Left|Right/.test(e.key))return;e.preventDefault();const n=i+(kisi&&/Up|Down/.test(e.key)?6*d:d);n<0?c.focus():a[Math.min(n,a.length-1)].focus()};
document.oncontextmenu=e=>e.preventDefault();
addEventListener('focus',()=>{if(document.activeElement===B)$('#cari').focus()});
function terap(s){S=s;B.dataset.tema=S.tema;B.dataset.ikon=S.dock.ikon;WARNA.dock(B,S.dock,S.tema,35);$('#nm').textContent=S.kar.nama||'Isi nama kamu';gambar()}
async function segar(){const a=await ceruk.tanya('awal');lihat='semat';$('#cari').value='';daya(false);if(a.muka)$('#muka').src=a.muka;kunci='';APL=APL.length?APL:await ceruk.tanya('apl');terap(a.S);terbaru();$('#isi').scrollTop=0;$('#cari').focus()}
ceruk.pada('buka',segar);ceruk.pada('setelan',s=>{if(S)terap(s)});ceruk.pada('apl',async()=>{APL=await ceruk.tanya('apl');if(S){kunci='';gambar()}});segar();
