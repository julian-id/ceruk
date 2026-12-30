/* tema halaman: awalnya ikut perangkat, dan pilihan pengunjung diingat di browsernya sendiri */
window.MODE=(()=>{const q=matchMedia('(prefers-color-scheme:dark)');let p=null;try{p=localStorage.getItem('mode')}catch{}const f=[],kini=()=>p||(q.matches?'gelap':'terang'),pasang=()=>{document.documentElement.dataset.mode=kini();f.forEach(x=>x(kini()))};
 q.addEventListener('change',()=>{if(!p)pasang()});pasang();return{kini,pada:x=>f.push(x),ganti(){p=kini()==='gelap'?'terang':'gelap';try{localStorage.setItem('mode',p)}catch{}pasang()}}})();
