{
 const root=document.documentElement;
 const page=document.body.dataset.page||'home';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

 // shared header
 const links=[['research.html','Research','research'],['blue.html','BLUE Solver','blue'],['publications.html','Publications','pubs'],['people.html','People','people'],['#contact','Contact','contact']];
 const hdr=document.createElement('header');hdr.className='top';
 hdr.innerHTML='<div class="wrap"><a class="brand" href="index.html"><span class="mark">MF</span><span><b>MFDL</b><small><span class="ko">홍익대학교 기계시스템디자인공학과</span><span class="en">Mechanical &amp; System Design Eng., Hongik University</span></small></span></a><nav aria-label="Main">'+links.map(l=>'<a href="'+l[0]+'"'+(l[2]===page?' aria-current="page"':'')+'>'+l[1]+'</a>').join('')+'</nav><div class="lang" role="group" aria-label="Language"><button id="b-ko" aria-pressed="true">KO</button><button id="b-en" aria-pressed="false">EN</button></div></div>';
 document.body.prepend(hdr);

 // shared footer
 const ft=document.createElement('footer');ft.id='contact';
 ft.innerHTML='<div class="wrap"><div><b>Multi-Fluid Dynamics Lab</b><p><span class="ko">홍익대학교 기계시스템디자인공학과</span><span class="en">Dept. of Mechanical &amp; System Design Engineering, Hongik University</span></p><p><span class="ko">04066 서울특별시 마포구 와우산로 94</span><span class="en">94 Wausan-ro, Mapo-gu, Seoul 04066, Korea</span></p></div><div><p><a href="https://www.hongik.ac.kr/kr/index.do">Hongik University ↗</a></p><p><a href="blue.html">BLUE Solver</a></p><p style="font-size:13px;opacity:.75">© Multi-Fluid Dynamics Lab, Hongik University. Images © MFDL and collaborators</p></div></div>';
 document.body.append(ft);

 // front-tracking schematic
 const A='M200,70 C260,70 290,110 290,150 C290,195 255,230 200,230 C145,230 110,195 110,150 C110,110 140,70 200,70Z';
 const B='M200,58 C252,78 312,102 302,150 C294,200 246,222 200,240 C150,226 98,200 104,150 C110,100 150,74 200,58Z';
 const C='M206,82 C272,64 286,120 281,150 C276,186 260,242 194,226 C134,216 114,190 119,150 C124,104 150,92 206,82Z';
 const an=reduce?'':'<animate attributeName="d" dur="7s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" values="'+A+';'+B+';'+C+';'+A+'"/>';
 const svg='<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2a4470"/></pattern><radialGradient id="f" cx=".4" cy=".35"><stop offset="0" stop-color="#9cc8ff" stop-opacity=".55"/><stop offset="1" stop-color="#2f6fd6" stop-opacity=".25"/></radialGradient></defs><rect width="400" height="300" fill="url(#g)"/><path d="'+A+'" fill="url(#f)" stroke="#8fc0ff" stroke-width="2">'+an+'</path><path d="'+A+'" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 16">'+an+'</path></svg>';
 document.querySelectorAll('[data-ft]').forEach(el=>{el.innerHTML=svg});

 // play videos only while visible
 const vids=[...document.querySelectorAll('video[data-auto]')];
 // short muted loops autoplay even with reduced-motion (they are the content); only decorative motion is reduced
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{})}else v.pause()}),{rootMargin:'120px'});
  vids.forEach(v=>io.observe(v));
 } else vids.forEach(v=>{v.controls=true});

 // language
 const setLang=l=>{root.lang=l;document.getElementById('b-ko').setAttribute('aria-pressed',l==='ko');document.getElementById('b-en').setAttribute('aria-pressed',l==='en');try{localStorage.setItem('mfdl-lang',l)}catch(e){}};
 let saved=null;try{saved=localStorage.getItem('mfdl-lang')}catch(e){}
 if(saved==='en')setLang('en');
 document.getElementById('b-ko').addEventListener('click',()=>setLang('ko'));
 document.getElementById('b-en').addEventListener('click',()=>setLang('en'));
}
