/* Dipakai di dalam bingkai demo: semua permintaan diteruskan ke hub di halaman utama. */
const ceruk=(()=>{const H=parent.HUB,aku=frameElement.id;H.sambung(aku,document);
 return{kirim:(k,...a)=>H.kirim(aku,k,...a),tanya:(k,...a)=>H.tanya(k,...a),pada:(k,f)=>H.pada(aku,k,f),jalur:()=>''}})();
/* layar sentuh: jari yang diangkat jangan dianggap kursor pergi */
addEventListener('pointerleave',e=>{if(e.pointerType==='touch')e.stopImmediatePropagation()},true);
/* fokus di dalam demo jangan menggeser halaman utamanya */
{const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){f.call(this,{...o,preventScroll:true})}}
