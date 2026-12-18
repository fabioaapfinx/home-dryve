// A jornada anda sozinha quando a pessoa para nela. Quem manda é sempre a rolagem:
// ela anda sempre no último sentido da pessoa (desceu, avança; subiu, volta) e nunca contra; para nas duas pontas da cena.
{
const jor=document.querySelector('#jornada'),bt=document.querySelector('#anda'),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(jor&&bt&&!calma&&window.gsap){
const PASSO=4400,ESPERA=380,SOLTA=520,REVER=800; // ms por passo; pausa depois da roda; do dedo; e de rolar para cima
const ic=p=>`<svg class="i" viewBox="0 0 20 20" aria-hidden="true">${p?'<path d="M7 4.500 15 10l-8 5.500Z"/>':'<path d="M7 5v10M13 5v10"/>'}</svg>`;
let mexeuEm=0;for(const ev of['wheel','touchstart','touchmove','touchend','keydown','pointerdown'])addEventListener(ev,()=>{mexeuEm=performance.now()},{passive:true,capture:true});let pausado=false,dedo=false,sentido=1,livre=0,y=scrollY,pos=null,vel=0,ant=0,raf=0;
const sg=document.createElement('a');sg.className='segue';sg.href='#parceiros';sg.tabIndex=-1;sg.setAttribute('aria-hidden','true');sg.innerHTML='Continue rolando<svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M5.500 11.500 10 16l4.500-4.500"/></svg>';bt.after(sg);{const sgs=document.querySelector('#segs');if(sgs){const ctl=document.createElement('div');ctl.className='ctl';sgs.before(ctl);ctl.append(bt,sgs)}}let espiou=false,noFim=false;const espia=()=>{const b=jor.getBoundingClientRect(),fim=b.top+scrollY+jor.offsetHeight-innerHeight;if(Math.abs(scrollY-fim)<6&&!dedo&&!pausado&&!window.__salto)scrollTo({top:fim+64,behavior:'smooth'})};const mostra=()=>{bt.innerHTML=noFim?'<svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.500 10a5.500 5.500 0 1 0 1.900-4.200M4.500 3.500V7H8"/></svg>':ic(pausado);bt.setAttribute('aria-label',noFim?'Assistir de novo':pausado?'Continuar a animação':'Pausar a animação')};mostra();bt.hidden=false;
const espera=ms=>{livre=Math.max(livre,performance.now()+(sentido<0?Math.max(ms,REVER):ms));pos=null;vel=0};
const quadro=n=>{raf=requestAnimationFrame(quadro);const dt=Math.min(160,n-ant);ant=n;const a=scrollY;
// a página andou sem ser por aqui: é a pessoa (roda, dedo, teclado ou barra)
{const d=Math.abs(a-(pos??y));if(d>(pos===null?.6:2.5)&&(d>60||dedo||performance.now()-mexeuEm<1500||pos===null)){sentido=a>y?1:-1;espera(dedo?SOLTA:ESPERA)}}y=a;
const b=jor.getBoundingClientRect(),h=jor.offsetHeight-innerHeight,ini=b.top+a,fim=ini+h;bt.classList.toggle('fim-j',a>=fim-3);if((a>=fim-3)!==noFim){noFim=a>=fim-3;jor.classList.toggle('no-fim',noFim);sg.tabIndex=noFim?0:-1;sg.setAttribute('aria-hidden',noFim?'false':'true');mostra()}if(a<fim-h/16)espiou=false;
if(window.__salto||pausado||dedo||n<livre||b.top>2||a>fim+1||(sentido>0?a>=fim-1:a<=ini+1)||document.querySelector('dialog[open]')||jor.querySelector('li button:focus-visible,#segs button:focus-visible')){pos=null;vel=0;return}
vel+=(sentido*h/8/PASSO-vel)*Math.min(1,dt/420);pos=Math.max(ini,Math.min(fim,(pos??a)+vel*dt));if(sentido>0&&pos>=fim-1.5&&!espiou){espiou=true;setTimeout(espia,900)}scrollTo({top:pos,behavior:'instant'});y=scrollY};
addEventListener('wheel',e=>{if(e.deltaY)sentido=e.deltaY>0?1:-1;espera(ESPERA)},{passive:true});
addEventListener('touchstart',()=>{dedo=true;pos=null;vel=0},{passive:true});
const solta=e=>{if(!e.touches.length){dedo=false;espera(SOLTA)}};addEventListener('touchend',solta,{passive:true});addEventListener('touchcancel',solta,{passive:true});
addEventListener('keydown',()=>espera(900));addEventListener('mousedown',e=>{if(e.button===1)espera(3000)});
// clicar em um passo ou no menu leva até lá, dá um tempo para ler e segue
addEventListener('click',e=>{if(e.target.closest('a[href="#jornada"],#passos button,#segs button')){espera(1500);setTimeout(()=>{sentido=1;espera(1500)},1100)}});
bt.onclick=()=>{if(noFim){const b=jor.getBoundingClientRect();espiou=true;scrollTo({top:b.top+scrollY+2,behavior:'instant'});y=scrollY;pos=null;vel=0;pausado=false;sentido=1;livre=performance.now()+700;return}pausado=!pausado;sentido=1;livre=0;mostra()};window.__player={alterna:()=>bt.click()};
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting){ant=performance.now();y=scrollY;pos=null;vel=0;raf=requestAnimationFrame(quadro)}}).observe(jor);
}}

/* player da jornada: bolinha na linha do tempo, arrastar para avancar e, no celular, toques como num video */
{const jor=document.querySelector('#jornada'),segs=document.querySelector('#segs'),pc=document.querySelector('#jornada .pc');
if(jor&&segs&&window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const bts=[...segs.children],N=bts.length,fitas=bts.map(b=>b.querySelector('i'));
const ph=document.createElement('i');ph.className='ph';ph.setAttribute('aria-hidden','true');segs.append(ph);
const mob=()=>innerWidth<=940,v=()=>window.__jor?window.__jor.progress()*N:0;
let raf=0;const pinta=()=>{raf=requestAnimationFrame(pinta);const x=v(),k=Math.max(0,Math.min(N-1,Math.floor(x))),t=Math.max(0,Math.min(1,x-k)),b=bts[k];ph.style.transform=`translateX(${(b.offsetLeft+t*b.offsetWidth).toFixed(1)}px)`;if(mob())fitas.forEach((f,i)=>{const z=Math.max(0,Math.min(1,x-i)).toFixed(3);if(f._z!==z){f._z=z;f.style.transform=`scaleX(${z})`}})};
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(pinta)}).observe(jor);
const vaiPara=x=>{const r=jor.getBoundingClientRect(),h=jor.offsetHeight-innerHeight;scrollTo({top:r.top+scrollY+h*Math.max(0,Math.min(1,x/N)),behavior:'instant'})};
const xParaV=cx=>{for(let k=0;k<N;k++){const r=bts[k].getBoundingClientRect();if(cx<=r.right+4||k===N-1)return k+Math.max(0,Math.min(1,(cx-r.left)/r.width))}return N};
let arr=null;segs.addEventListener('pointerdown',e=>{if(e.button)return;arr={x:e.clientX,id:e.pointerId,mov:false}});
segs.addEventListener('pointermove',e=>{if(!arr)return;if(!arr.mov&&Math.abs(e.clientX-arr.x)>5){arr.mov=true;try{segs.setPointerCapture(arr.id)}catch{}segs.classList.add('arrasta')}if(arr.mov)vaiPara(xParaV(e.clientX))});
const fimArr=()=>{if(!arr)return;const m=arr.mov;arr=null;segs.classList.remove('arrasta');if(m){const bl=ev=>{ev.stopPropagation();ev.preventDefault()};segs.addEventListener('click',bl,{capture:true,once:true});setTimeout(()=>segs.removeEventListener('click',bl,{capture:true}),60)}};
segs.addEventListener('pointerup',fimArr);segs.addEventListener('pointercancel',fimArr);
if(pc){pc.style.touchAction='manipulation';let ult=null,tm=0,ini=null;
 const avisa=(lado,txt)=>{const a=document.createElement('div');a.className='toque '+lado;a.innerHTML=txt;pc.append(a);setTimeout(()=>a.remove(),750)};
 pc.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;ini={x:e.clientX,y:e.clientY,t:e.timeStamp}});
 pc.addEventListener('pointerup',e=>{if(!ini||e.pointerType==='mouse')return;const mov=Math.hypot(e.clientX-ini.x,e.clientY-ini.y),dur=e.timeStamp-ini.t;ini=null;if(mov>12||dur>350)return;
  const r=pc.getBoundingClientRect(),dir=e.clientX>r.left+r.width/2?1:-1;
  if(ult&&e.timeStamp-ult.t<330&&ult.dir===dir){clearTimeout(tm);ult=null;const k=+jor.dataset.p||0,alvo=Math.max(0,Math.min(N-1,k+dir));if(alvo!==k)bts[alvo].click();avisa(dir>0?'d':'e',dir>0?'<b>▶▶</b>Próximo passo':'<b>◀◀</b>Passo anterior');return}
  ult={t:e.timeStamp,dir};clearTimeout(tm);tm=setTimeout(()=>{ult=null;window.__player&&window.__player.alterna()},330)});
}}}
