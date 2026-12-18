// Parede de parceiros: plano curvo que deriva, segue o cursor, arrasta e reage à rolagem
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ic=n=>`<svg class="i" viewBox="0 0 20 20" aria-hidden="true">${{pausa:'<path d="M7 5v10M13 5v10"/>',play:'<path d="M7 4.500 15 10l-8 5.500Z"/>'}[n]}</svg>`;
/* parede de logos: plano curvo que deriva, segue o cursor, arrasta e reage à rolagem */
// quem é locadora; todo o resto trabalha com crédito
const LOC=['Localiza','Movida','Unidas','LM'];let pausado=false;const ligas=[],pz=$('#pz');
$$('.par').forEach(p=>{const loc=p.dataset.g==='loc',S=loc?-1:1,LISTA=PARC.filter(a=>LOC.includes(a[0])===loc);if(loc)LISTA.sort((a,b)=>LOC.indexOf(a[0])-LOC.indexOf(b[0]));let nasc=0;
 const L0=+p.dataset.linhas||5;let linhas=L0;let g={},off=0,vel=0,quadro=0,ant=0,visivel=false,pega=null,foco=null,f={x:0,y:0},ts=[];
 p.insertAdjacentHTML('beforebegin',`<ul class="vh">${LISTA.map(a=>`<li>${a[0]}</li>`).join('')}</ul>`);p.innerHTML='<div aria-hidden="true"></div>';const cx=$('div',p);
 const monta=()=>{const w=p.clientWidth,cel=innerWidth<=940,t=cel?86:Math.round(Math.max(60,Math.min(124,innerHeight*.095))),gap=cel?12:16,tw=loc?t*1.75:t,n0=Math.ceil(w/(tw+gap))+3,C=loc?Math.ceil(n0/LISTA.length)*LISTA.length:Math.max(12,n0);const L=cel||innerHeight>=1000?L0:Math.min(L0,2),mudou=L!==linhas;linhas=L;p.style.setProperty('--l',linhas);const novo=g.C!==C||mudou;g={w,t,tw,pt:t+gap,px:tw+gap,C,cel,h:p.clientHeight};p.style.setProperty('--t',t+'px');
  if(novo){cx.innerHTML='';ts=[];for(let r=0;r<linhas;r++)for(let c=0;c<C;c++){const [n,a,b,l]=LISTA[(c+r*C)%LISTA.length];const e=document.createElement('i');e.style.cssText=`--c:${b};--w:${loc?l*.74:l}%`;e.innerHTML=a?`<img src="img/${a}" alt="" draggable="false">`:n;cx.append(e);ts.push({e,c,r,d:-1})}}
  if(!foco)f={x:w/2,y:g.pt*linhas/2};pinta()};
 const pinta=()=>{const {w,t,tw,pt,px,C,cel}=g,tot=C*px,idade=calma?9:nasc?(performance.now()-nasc)/1000:0;for(const o of ts){let x=((o.c*px-off)%tot+tot)%tot;if(x>tot/2)x-=tot;if(Math.abs(x)>w/2+tw){if(o.v!==0){o.e.style.visibility='hidden';o.v=0}continue}if(o.v!==1){o.e.style.visibility='visible';o.v=1}
  const u=Math.max(-1.2,Math.min(1.2,x/(w/2))),v=o.r-(linhas-1)/2,q=u*u,X=w/2+x*(1-.035*q),Y=t/2+10+o.r*pt+v*pt*.1*q,d=Math.hypot((X-f.x)/(w*(cel?.62:.46)),(Y-f.y)/(pt*3)),n=Math.max(0,Math.min(1,(idade-Math.abs(u)*.55-o.r*.12)/.7)),en=1-(1-n)**3,op=Math.max(.16,Math.min(1,1.3-d*1.02))*en;
  o.e.style.transform=`translate(${(X-tw/2).toFixed(1)}px,${(Y-t/2+(1-en)*34).toFixed(1)}px) rotate(${(-u*v*1.5).toFixed(2)}deg) scale(${((1-.12*q)*(.82+.18*en)).toFixed(3)})`;o.e.style.opacity=op.toFixed(2);
  if(!cel){const b=d>.72?Math.min(4,Math.round((d-.72)*6)):0;if(b!==o.d){o.d=b;o.e.style.filter=b?`blur(${b}px)`:'none'}}}};
 const liga=()=>{if(!quadro&&visivel)quadro=requestAnimationFrame(anda)};
 const anda=a=>{quadro=0;const dt=Math.min(.05,(a-ant)/1000||0);ant=a;const parado=pausado||calma;if(!pega){vel+=((parado?0:(g.cel?16:24)*S)-vel)*Math.min(1,dt*1.8);off+=vel*dt}const ax=foco?foco.x:g.w/2,ay=foco?foco.y:g.pt*linhas/2,k=calma?1:Math.min(1,dt*4);f.x+=(ax-f.x)*k;f.y+=(ay-f.y)*k;pinta();if(pega||!parado||Math.abs(vel)>.5||Math.hypot(ax-f.x,ay-f.y)>1)liga()};
 const onde=e=>{const r=p.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 p.addEventListener('pointermove',e=>{if(pega){const dx=e.clientX-pega.x,dt=Math.max(8,e.timeStamp-pega.t)/1000;off-=dx;vel=Math.max(-1600,Math.min(1600,vel*.6-dx/dt*.4));pega={x:e.clientX,t:e.timeStamp}}if(e.pointerType==='mouse')foco=onde(e);liga()});
 p.addEventListener('pointerleave',()=>{foco=null;liga()});
 p.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button)return;pega={x:e.clientX,t:e.timeStamp};vel=0;try{p.setPointerCapture(e.pointerId)}catch{}p.classList.add('pega');liga()});
 for(const n of['pointerup','pointercancel'])p.addEventListener(n,()=>{if(pega){pega=null;p.classList.remove('pega');if(calma)vel=0;liga()}});
 let sy=scrollY;addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(visivel&&!pausado&&!calma&&!pega){vel=Math.max(-260,Math.min(260,vel+d*.9*S));liga()}},{passive:true});
 ligas.push(liga);
 new IntersectionObserver(([e])=>{visivel=e.isIntersecting;if(visivel){ant=performance.now();if(!nasc)nasc=ant+120;liga()}},{threshold:.12}).observe(p);const med=new ResizeObserver(monta);med.observe(p);addEventListener('resize',monta);monta()});
const rot=()=>{pz.innerHTML=ic(pausado?'play':'pausa');pz.setAttribute('aria-label',(pausado?'Retomar':'Pausar')+' o movimento dos logos')};rot();pz.hidden=calma;pz.onclick=()=>{pausado=!pausado;rot();ligas.forEach(f=>f())};
}
