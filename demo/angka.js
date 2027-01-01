/* Angka kilat: hitungan, rupiah, dan terbilang. Dipakai tampilan dan tesnya; tidak menyentuh apa pun di luar angkanya */
const ANGKA=(()=>{const BATAS=999999999999999,KATA=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'];
 /* 1.250.000 dan 1,5 (Indonesia); 12.5 tetap dibaca desimal karena di belakang titiknya bukan tiga angka */
 function baca(s){if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))return parseFloat(s.replace(/\./g,'').replace(',','.'));if(/^\d{1,3}(,\d{3}){2,}(\.\d+)?$/.test(s))return parseFloat(s.replace(/,/g,''));if(/^\d+([.,]\d+)?$/.test(s))return parseFloat(s.replace(',','.'));return NaN}
 const KALI={rb:1e3,ribu:1e3,k:1e3,jt:1e6,juta:1e6,m:1e9,miliar:1e9,milyar:1e9,t:1e12,triliun:1e12};
 function pecah(t){const h=[],s=String(t).toLowerCase().replace(/rp\.?/g,' ').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/[−–]/g,'-');let i=0;while(i<s.length){const c=s[i];if(/\s/.test(c)){i++;continue}if('+-*/()%'.includes(c)){h.push(c);i++;continue}let m=/^\d[\d.,]*/.exec(s.slice(i));if(m){const q=m[0].replace(/[.,]+$/,'');let n=baca(q);if(Number.isNaN(n))return null;i+=m[0].length;const k=/^\s*(ribu|rb|k|juta|jt|miliar|milyar|m|triliun|t)(?![a-z])/.exec(s.slice(i));if(k){n*=KALI[k[1]];i+=k[0].length}h.push(n);continue}if(c==='x'){h.push('*');i++;continue}return null}return h}
 /* "- 10%" berarti dikurangi 10% dari angka sebelumnya, sama kayak kalkulator */
 function hitung(t){const h=pecah(t);if(!h||!h.length||h.length>200)return null;let i=0;
  const faktor=()=>{let x;if(h[i]==='-'){i++;const f=faktor();return f&&{n:-f.n,p:f.p}}if(h[i]==='+'){i++;return faktor()}if(h[i]==='('){i++;x=jumlah();if(x===null||h[i]!==')')return null;i++;x={n:x,p:false}}else if(typeof h[i]==='number')x={n:h[i++],p:false};else return null;while(h[i]==='%'){i++;x={n:x.n/100,p:true}}return x};
  const kali=()=>{let a=faktor();while(a&&(h[i]==='*'||h[i]==='/')){const o=h[i++],b=faktor();if(!b||o==='/'&&b.n===0)return null;a={n:o==='*'?a.n*b.n:a.n/b.n,p:false}}return a};
  const jumlah=()=>{let a=kali();if(!a)return null;a=a.n;while(h[i]==='+'||h[i]==='-'){const o=h[i++],b=kali();if(!b)return null;const n=b.p?a*b.n:b.n;a=o==='+'?a+n:a-n}return a};
  const n=jumlah();if(n===null||i!==h.length||!Number.isFinite(n)||Math.abs(n)>BATAS)return null;return bulat(n)}
 const bulat=n=>{const x=Math.round((Math.abs(n)+1e-9)*100)/100;return x?n<0?-x:x:0};
 const tulis=n=>bulat(n).toLocaleString('id-ID',{minimumFractionDigits:Number.isInteger(bulat(n))?0:2,maximumFractionDigits:2}),rupiah=n=>(n<0?'-':'')+'Rp'+tulis(Math.abs(n));
 function ratus(n){const h=[],r=Math.floor(n/100),s=n%100;if(r)h.push(r===1?'seratus':KATA[r]+' ratus');if(s===10)h.push('sepuluh');else if(s===11)h.push('sebelas');else if(s>11&&s<20)h.push(KATA[s-10]+' belas');else{if(s>=20)h.push(KATA[Math.floor(s/10)]+' puluh');if(s%10)h.push(KATA[s%10])}return h.join(' ')}
 function terbilang(n){n=bulat(n);const u=Math.abs(n);if(u>BATAS)return'';let b=Math.floor(u);const sen=Math.round((u-b)*100),h=[];for(const [v,k] of [[1e12,'triliun'],[1e9,'miliar'],[1e6,'juta'],[1e3,'ribu']]){const q=Math.floor(b/v);b%=v;if(q)h.push(k==='ribu'&&q===1?'seribu':ratus(q)+' '+k)}if(b)h.push(ratus(b));
  return(n<0?'minus ':'')+(h.join(' ')||'nol')+(sen?' koma '+[...String(sen).padStart(2,'0').replace(/0$/,'')].map(x=>KATA[x]||'nol').join(' '):'')+' rupiah'}
 const persen=(v,d)=>{const n=baca(String(v).trim().replace('%',''));return n>=0&&n<=100?n:d};
 return{hitung,tulis,rupiah,terbilang,persen,bulat}})();
if(typeof module==='object')module.exports=ANGKA;
