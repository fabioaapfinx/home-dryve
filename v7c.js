/* tela de carregamento (versao de teste) */
(()=>{const H=document.documentElement,c=document.querySelector('.carga');if(!c)return;
const alvo=document.querySelector('.prova b'),leg=document.querySelector('.prova span');
const acaba=()=>{H.classList.remove('espera');alvo&&alvo.classList.add('pronto');leg&&leg.classList.add('pop');c.remove()};
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!alvo)return acaba();
const hero=document.querySelector('.hero');if(hero){const g=getComputedStyle(hero);c.style.backgroundImage=g.backgroundImage;c.style.backgroundColor=g.backgroundColor}
const b=c.querySelector('b'),em=b.querySelector('em'),i=b.querySelector('i'),ano=c.querySelector('.ano'),bar=c.querySelector('.tl s');
const t0=Math.max(performance.now(),350),dur=2200;
const sai=()=>{setTimeout(()=>H.classList.remove('espera'),450);
 const s=b.getBoundingClientRect(),t=alvo.getBoundingClientRect();
 c.querySelectorAll('.leg,.tl').forEach(x=>x.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],{duration:320,easing:'ease',fill:'forwards'}));
 if(t.bottom<0||t.top>innerHeight){H.classList.remove('espera');c.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=acaba;return}
 // o fundo azul some e revela a abertura; o numero continua visivel e voa ate o lugar dele
 const cor=getComputedStyle(c).backgroundColor;c.style.backgroundImage='none';
 c.animate([{backgroundColor:cor},{backgroundColor:'rgba(0,79,255,0)'}],{duration:750,delay:150,easing:'ease',fill:'forwards'});
 const k=t.width/s.width;
 b.animate([{transform:'none'},{transform:`translate(${t.left-s.left}px,${t.top-s.top}px) scale(${k})`}],{duration:1000,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'}).onfinish=acaba};
const passo=now=>{const k=Math.min(1,Math.max(0,(now-t0)/dur)),e=1-Math.pow(1-k,3),v=Math.round(e*3000);
 bar.style.transform=`scaleX(${e})`;ano.textContent=2019+Math.floor(e*7);
 if(v>=3000){em.textContent='3';i.textContent=' milhões';ano.textContent='2026';bar.style.transform='scaleX(1)';i.animate([{opacity:0,transform:'translateY(.4em)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.16,1,.3,1)'});setTimeout(sai,700);return}
 em.textContent=v.toLocaleString('pt-BR');i.textContent=' mil';requestAnimationFrame(passo)};
requestAnimationFrame(passo)})();
