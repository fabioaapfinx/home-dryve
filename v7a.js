// A jornada anda sozinha quando a pessoa para nela. Quem manda é sempre a rolagem:
// ela anda sempre no último sentido da pessoa (desceu, avança; subiu, volta) e nunca contra; para nas duas pontas da cena.
{
const jor=document.querySelector('#jornada'),bt=document.querySelector('#anda'),calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(jor&&bt&&!calma&&window.gsap){
const PASSO=4400,ESPERA=380,SOLTA=520,REVER=800; // ms por passo; pausa depois da roda; do dedo; e de rolar para cima
const ic=p=>`<svg class="i" viewBox="0 0 20 20" aria-hidden="true">${p?'<path d="M7 4.500 15 10l-8 5.500Z"/>':'<path d="M7 5v10M13 5v10"/>'}</svg>`;
let pausado=false,dedo=false,sentido=1,livre=0,y=scrollY,pos=null,vel=0,ant=0,raf=0;
const sg=document.createElement('a');sg.className='segue';sg.href='#parceiros';sg.tabIndex=-1;sg.setAttribute('aria-hidden','true');sg.innerHTML='Continue rolando<svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M5.500 11.500 10 16l4.500-4.500"/></svg>';bt.after(sg);let espiou=false,noFim=false;const espia=()=>{const b=jor.getBoundingClientRect(),fim=b.top+scrollY+jor.offsetHeight-innerHeight;if(Math.abs(scrollY-fim)<6&&!dedo&&!pausado&&!window.__salto)scrollTo({top:fim+64,behavior:'smooth'})};const mostra=()=>{bt.innerHTML=ic(pausado);bt.setAttribute('aria-label',pausado?'Continuar a animação':'Pausar a animação')};mostra();bt.hidden=false;
const espera=ms=>{livre=Math.max(livre,performance.now()+(sentido<0?Math.max(ms,REVER):ms));pos=null;vel=0};
const quadro=n=>{raf=requestAnimationFrame(quadro);const dt=Math.min(50,n-ant);ant=n;const a=scrollY;
// a página andou sem ser por aqui: é a pessoa (roda, dedo, teclado ou barra)
if(Math.abs(a-(pos??y))>(pos===null?.6:2.5)){sentido=a>y?1:-1;espera(dedo?SOLTA:ESPERA)}y=a;
const b=jor.getBoundingClientRect(),h=jor.offsetHeight-innerHeight,ini=b.top+a,fim=ini+h;bt.classList.toggle('fim-j',a>=fim-3);if((a>=fim-3)!==noFim){noFim=a>=fim-3;jor.classList.toggle('no-fim',noFim);sg.tabIndex=noFim?0:-1;sg.setAttribute('aria-hidden',noFim?'false':'true')}if(a<fim-h/16)espiou=false;
if(window.__salto||pausado||dedo||n<livre||b.top>2||a>fim+1||(sentido>0?a>=fim-1:a<=ini+1)||document.querySelector('dialog[open]')||jor.querySelector('li button:focus-visible,#segs button:focus-visible')){pos=null;vel=0;return}
vel+=(sentido*h/8/PASSO-vel)*Math.min(1,dt/420);pos=Math.max(ini,Math.min(fim,(pos??a)+vel*dt));if(sentido>0&&pos>=fim-1.5&&!espiou){espiou=true;setTimeout(espia,900)}scrollTo({top:pos,behavior:'instant'});y=scrollY};
addEventListener('wheel',e=>{if(e.deltaY)sentido=e.deltaY>0?1:-1;espera(ESPERA)},{passive:true});
addEventListener('touchstart',()=>{dedo=true;pos=null;vel=0},{passive:true});
const solta=e=>{if(!e.touches.length){dedo=false;espera(SOLTA)}};addEventListener('touchend',solta,{passive:true});addEventListener('touchcancel',solta,{passive:true});
addEventListener('keydown',()=>espera(900));addEventListener('mousedown',e=>{if(e.button===1)espera(3000)});
// clicar em um passo ou no menu leva até lá, dá um tempo para ler e segue
addEventListener('click',e=>{if(e.target.closest('a[href="#jornada"],#passos button,#segs button')){espera(1500);setTimeout(()=>{sentido=1;espera(1500)},1100)}});
bt.onclick=()=>{pausado=!pausado;sentido=1;livre=0;mostra()};
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting){ant=performance.now();y=scrollY;pos=null;vel=0;raf=requestAnimationFrame(quadro)}}).observe(jor);
}}
