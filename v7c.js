/* tela de carregamento: "mil e milhão". O número tem no máximo três algarismos e só a palavra muda
   (+1 mil ... +999 mil, +1 milhão, +2 milhões, +3 milhões). Na metade ele voa para o lugar do número da
   abertura sem parar de contar, no mesmo tamanho de fonte, e pousa já escrito "+3 milhões". */
(()=>{const H=document.documentElement,c=document.querySelector('.carga');if(!c)return;
const alvo=document.querySelector('.prova b'),leg=document.querySelector('.prova span');
const acaba=()=>{H.classList.remove('espera');alvo&&alvo.classList.add('pronto');leg&&leg.classList.add('pop');c.remove()};
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!alvo)return acaba();
const hero=document.querySelector('.hero');if(hero){const g=getComputedStyle(hero);c.style.backgroundImage=g.backgroundImage;c.style.backgroundColor=g.backgroundColor}
const b=c.querySelector('b'),em=b.querySelector('em'),i=b.querySelector('i'),ano=c.querySelector('.ano'),bar=c.querySelector('.tl s');
// mesmo tamanho de fonte do número da abertura, do começo ao fim
b.style.fontSize=getComputedStyle(alvo).fontSize;
const DUR=3600,KF=.5,t0=Math.max(performance.now(),350);let voou=false,fim=false;
const texto=k=>{if(k<.45){const a=k/.45;return[String(Math.max(1,Math.round(1+998*(1-Math.pow(1-a,2))))),' mil']}
 const m=k<.66?1:k<.86?2:3;return[String(m),m===1?' milhão':' milhões']};
const troca=(n,u)=>{if(i.textContent!==u){i.textContent=u;i.animate([{opacity:0,transform:'translateY(.3em)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.16,1,.3,1)'});if(u!==' mil')em.animate([{opacity:0,transform:'translateY(.3em)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.16,1,.3,1)'})}
 if(em.textContent!==n)em.textContent=n};
const voa=()=>{voou=true;setTimeout(()=>H.classList.remove('espera'),450);
 const s=b.getBoundingClientRect(),t=alvo.getBoundingClientRect();
 c.querySelectorAll('.leg,.tl').forEach(x=>x.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],{duration:320,easing:'ease',fill:'forwards'}));
 if(t.bottom<0||t.top>innerHeight){c.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});return}
 // a borda direita fica presa: se o número crescer no caminho, cresce para a esquerda
 const vaga=document.createElement('div');vaga.style.height=s.height+'px';b.before(vaga);
 Object.assign(b.style,{position:'fixed',right:(innerWidth-s.right)+'px',top:s.top+'px',margin:'0',transformOrigin:'100% 100%'});
 const cor=getComputedStyle(c).backgroundColor;c.style.backgroundImage='none';
 c.animate([{backgroundColor:cor},{backgroundColor:'rgba(0,79,255,0)'}],{duration:800,delay:120,easing:'ease',fill:'forwards'});
 b.animate([{transform:'none'},{transform:`translate(${t.right-s.right}px,${t.bottom-s.bottom}px)`}],{duration:(1-KF)*DUR,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'})};
const passo=now=>{const k=Math.min(1,Math.max(0,(now-t0)/DUR)),e=1-Math.pow(1-k,4);
 bar.style.transform=`scaleX(${e})`;ano.textContent=2019+Math.floor(e*7+1e-6);
 const[n,u]=texto(k);troca(n,u);
 if(k>=KF&&!voou)voa();
 if(k<1)return requestAnimationFrame(passo);
 if(!fim){fim=true;em.textContent='3';i.textContent=' milhões';setTimeout(acaba,60)}};
i.textContent=' mil';em.textContent='0';
requestAnimationFrame(passo)})();
