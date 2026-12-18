// Dryve v7: conteúdo, luz da abertura e a jornada que acontece no scroll
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IR={carro:'https://www.dryve.com.br/assinatura',clt:'https://www.dryve.com.br/emprestimo-clt',luz:'https://www.dryve.com.br/emprestimo-conta-luz',zap:'https://api.whatsapp.com/send?phone=558000421727',ajuda:'https://dryve.com.br/central-de-ajuda',gupy:'https://dryve.gupy.io/'};
$$('[data-ir]').forEach(a=>a.href=IR[a.dataset.ir]);
const P={seta:'<path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500"/>',ok:'<path d="m4 10.500 4 4 8-9"/>',mais:'<path d="M10 4v12M4 10h12"/>',est:'<path d="M10 2v16M2 10h16M4.300 4.300l11.400 11.400M15.700 4.300 4.300 15.700"/>'};
const G={ipva:'<path d="M5 3v18l2.300-1.500L9.700 21l2.300-1.500 2.300 1.500 2.400-1.500L19 21V3z"/><path d="M9 8h6M9 12h6"/>',seg:'<path d="M12 2.500 4.500 5.500v6c0 4.800 3.200 8.300 7.500 10 4.300-1.700 7.500-5.200 7.500-10v-6z"/><path d="m9 11.800 2.200 2.200 4-4.200"/>',man:'<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940z"/>',docu:'<path d="M14 2.500H6.500a1.500 1.500 0 0 0-1.500 1.500v16a1.500 1.500 0 0 0 1.500 1.500h11a1.500 1.500 0 0 0 1.500-1.500V7.500z"/><path d="M14 2.500v5h5M9 12.500h6M9 16.500h6"/>',banco:'<path d="m3 9 9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.700-1.500-1.900C18.700 10.600 16 10 16 10s-1.300-1.400-2.200-2.300c-.5-.4-1.100-.7-1.800-.7H5c-.6 0-1.100.4-1.400.9l-1.400 2.900A3.700 3.700 0 0 0 2 12v4c0 .6.4 1 1 1h2M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',cred:'<circle cx="12" cy="12" r="10"/><path d="M15 9c-.6-1-1.700-1.500-3-1.500-1.700 0-3 .8-3 2.200 0 3.100 6.200 1.500 6.200 4.600 0 1.400-1.400 2.200-3.200 2.200-1.500 0-2.700-.6-3.200-1.700M12 5.500v13"/>',work:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',duv:'<circle cx="12" cy="12" r="10"/><path d="M9.200 9a3 3 0 1 1 4 2.800c-.8.4-1.200 1-1.200 2M12 17.500h.01"/>',rel:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',vai:'<path d="M3 12a9 9 0 0 1 15.500-6.200L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.500 6.200L3 16M3 21v-5h5"/>',doc:'<path d="M6 2h9l4 4v16H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>'};
const i=k=>`<svg class="i" viewBox="0 0 20 20" aria-hidden="true">${P[k]}</svg>`,g=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${G[k]}</svg>`;

/* ---------- conteúdo ---------- */
$('#fita').innerHTML=Array(2).fill(Array(4).fill(['Carro por assinatura','Empréstimo CLT','Empréstimo na conta de luz']).flat().map(t=>`<li>${t}${i('est')}</li>`).join('')).join('');
const PASSOS=[["Problema", "Você vai de porta em porta", "Cada lugar pede uma coisa e dá uma resposta diferente. E cada consulta ao CPF pode pesar no seu score.", "Problema"], ["Solução", "A Dryve reúne tudo em um lugar só", "Carro por assinatura e empréstimo, com um cadastro só e sem burocracia.", "Solução"], ["Passo 1 de 6", "Você faz um pedido", "Carro maior, reforma ou contas em dia. Você explica uma vez só.", "Pedido"], ["Passo 2 de 6", "Buscamos as melhores opções", "Levamos o seu pedido a mais de 35 bancos, financeiras e locadoras.", "Busca"], ["Passo 3 de 6", "Separamos o que cabe no seu orçamento", "Comparamos os parceiros por prazo, parcela e condições. O que não compensa fica de fora.", "Parceiro"], ["Passo 4 de 6", "Enviamos a proposta no WhatsApp", "Você recebe prazo, parcela e condições, e lê com calma antes de decidir.", "Proposta"], ["Passo 5 de 6", "Você assina com a nossa ajuda", "Explicamos o contrato antes, sem surpresa. Você só assina se fizer sentido.", "Contrato"], ["Passo 6 de 6", "Não sumimos depois do contrato", "Dúvida, atraso ou renovação: você chama a Dryve, e nós respondemos.", "Depois"]];
$('#passos').innerHTML='<i aria-hidden="true"></i>'+PASSOS.map(([n,t,d],k)=>`<li${k?'':' class="on"'}><button type="button"><small>${n}</small><span>${t}</span></button><div><p>${d}</p></div></li>`).join('');
$('#inc').innerHTML=[['ipva','IPVA'],['seg','Seguro'],['man','Manutenção'],['docu','Documentação']].map(([k,t])=>`<li>${g(k)}${t}</li>`).join('');
$('#mdl').innerHTML=[['Empréstimo CLT','Crédito consignado para quem tem carteira assinada, com desconto em folha.',IR.clt],['Empréstimo na conta de luz','Para quem tem a conta de luz no próprio nome. A parcela vem na mesma fatura.',IR.luz]].map(([t,d,u])=>`<a href="${u}"><div><h4>${t}</h4><p>${d}</p></div><span>${i('seta')}</span></a>`).join('');
$('#enc').innerHTML=`<li><img src="img/dryve.svg" alt="Dryve"><p>Pedido, busca, atendimento e <span style="white-space:nowrap">pós-venda</span></p></li>`+[['car','Carro por assinatura','Locadoras parceiras'],['work','Empréstimo CLT','Parcela na folha'],['zap','Empréstimo na conta de luz','Parcela na fatura']].map(([k,t,d],n)=>`<li style="--n:${n}">${g(k)}<h3>${t}</h3><p>${d}</p></li>`).join('');
$('#dep').innerHTML=[['Eu já tinha tentado em banco e não consegui. Aqui foi muito mais simples e rápido.','Renata Alves','Campinas, SP','renata'],['Foi a única opção que deu certo pra mim. A aprovação foi tranquila e as parcelas caberam no meu bolso.','Diego Martins','Fortaleza, CE','diego'],['Todo o processo é fácil, rápido e feito direto pelo celular, sem dor de cabeça.','Patrícia Nogueira','Curitiba, PR','patricia']].map(([q,n,c,f])=>`<figure><blockquote>“${q}”</blockquote><figcaption><img src="img/${f}.webp?v=1217b" alt=""><span>${n}<small>${c}</small></span></figcaption></figure>`).join('');
$('#faq').innerHTML=[['A Dryve é um banco?','Não. No crédito, ela atua como correspondente bancário de instituições autorizadas. Na assinatura, trabalha com locadoras parceiras.'],['Quem aprova o crédito?','A instituição financeira parceira. Ela analisa o seu perfil e define prazo, taxa e condições.'],['De quem é o carro da assinatura?','Da locadora parceira. Você usa o carro pelo prazo do contrato e, no fim, pode renovar ou trocar.'],['Como funciona o empréstimo CLT?','A parcela é descontada direto na folha de pagamento. O banco parceiro analisa o pedido e define valor, prazo e taxa.'],['Como funciona o empréstimo na conta de luz?','A parcela vem na fatura de energia, junto com o consumo do mês. A conta precisa estar no seu nome, e o parceiro analisa o pedido.'],['Simular custa alguma coisa?','Não. A simulação é gratuita, e a Dryve nunca pede pagamento para liberar crédito.'],['E depois que eu assino?','Você continua falando com a Dryve. Ela ajuda com dúvidas do contrato, atraso na entrega e renovação.']].map(([q,a],k)=>`<details${k?'':' open'}><summary><span>${q}</span><svg class="i" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/><path class="v" d="M10 4v12"/></svg></summary><div class="re"><p>${a.split(' ').map((w,n)=>`<i style="--i:${n}">${w}</i>`).join(' ')}</p></div></details>`).join('');
// perguntas: uma fecha enquanto a outra abre, no mesmo ritmo; a linha azul corre e as palavras chegam em sequência
{const ds=$$('#faq details'),sem=matchMedia('(prefers-reduced-motion:reduce)').matches;
const anda=(d,abre)=>{const c=$('.re',d),de=d.open?c.offsetHeight:0;c._a?.cancel();if(abre)d.open=true;const ate=abre?c.scrollHeight:0;d.dataset.vai=abre?'abre':'fecha';
if(sem){d.classList.toggle('ab',abre);d.open=abre;return}
c.style.height=abre?'':'0px';if(abre)c.offsetHeight;d.classList.toggle('ab',abre);const a=c._a=c.animate({height:[de+'px',ate+'px']},{duration:560,easing:'cubic-bezier(.3,.9,.2,1)'});a.onfinish=()=>{c._a=null;if(!abre){d.open=false;d.dataset.vai=''}}};
ds.forEach(d=>{$('summary',d).addEventListener('click',e=>{e.preventDefault();const abre=!d.classList.contains('ab');ds.forEach(o=>o!==d&&o.classList.contains('ab')&&anda(o,false));anda(d,abre)});
// aberta por outro caminho (busca do navegador): mostra o texto também
d.addEventListener('toggle',()=>{if(d.open&&d.dataset.vai!=='fecha'&&(d!==ds[0]||'vai' in d.dataset)){$('.re',d).style.height='';d.classList.add('ab')}})});
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();if(!ds.some(d=>d.classList.contains('ab')))ds[0].classList.add('ab')},{threshold:.6}).observe(ds[0])}
$('#pe').innerHTML=`<div class="w esc"><div class="g"><div><img src="img/dryve.svg" alt="Dryve" width="120" height="41"></div><div><h3>Dryve</h3><ul><li><a href="${IR.carro}">Carro por assinatura</a></li><li><a href="${IR.clt}">Empréstimo CLT</a></li><li><a href="${IR.luz}">Empréstimo na conta de luz</a></li><li><a href="${IR.gupy}">Carreiras <em>Temos vagas</em></a></li><li><a href="${IR.ajuda}">Central de ajuda</a></li></ul></div><div><h3>Siga a Dryve</h3><ul><li><a href="https://www.instagram.com/dryveoficial/">Instagram</a></li><li><a href="https://www.linkedin.com/company/dryveoficial/">LinkedIn</a></li><li><a href="https://www.youtube.com/dryveoficial">YouTube</a></li><li><a href="https://www.facebook.com/dryveoficial">Facebook</a></li></ul></div><div><h3>Atendimento</h3><ul><li><a href="${IR.zap}">08004-21727</a></li><li><a href="mailto:fale@dryve.com.br">fale@dryve.com.br</a></li><li><span>Segunda a sexta, das 9h às 18h</span></li><li><a href="https://dryve.com.br/legal/politica-de-privacidade">Política de privacidade</a></li><li><a href="https://dryve.com.br/legal/termos-de-uso">Termos de uso</a></li></ul></div></div><div class="jur"><p>A Dryve atua como correspondente bancário na intermediação de produtos financeiros, como financiamento e empréstimo, sempre por meio de instituições financeiras autorizadas. Para os produtos de assinatura de veículos e demais serviços, a atuação ocorre por meio de empresas parceiras, não se tratando de produtos financeiros nem de concessão direta de crédito. A Dryve não é uma instituição financeira. A aprovação, condições, prazos e taxas dos produtos financeiros estão sujeitos à análise e aos critérios das instituições financeiras e empresas parceiras.</p><p>2026 © Dryve Tecnologia Ltda. CNPJ 34.784.543/0001-69</p></div></div>`;

/* ---------- topo e menu ---------- */
const topo=$('#topo'),heroi=$('.hero'),menu=$('#menu');
const escuras=()=>{const y=topo.getBoundingClientRect().top+30;return $$('.ab .hero,.prc>div,.fim,.jor').some(e=>{const b=e.getBoundingClientRect();return b.top<y&&b.bottom>y})};
const marca=()=>{topo.classList.toggle('s',!escuras());const b=$('#jornada').getBoundingClientRect();topo.classList.toggle('j',b.top<90&&b.bottom>0)};addEventListener('scroll',marca,{passive:true});marca();
$('#abre').onclick=()=>menu.showModal();$('.dh button',menu).onclick=()=>menu.close();$$('nav a',menu).forEach(a=>a.onclick=()=>menu.close());

/* ---------- frase que acende, números, encaixes ---------- */
const fr=$('#frase');fr.setAttribute('aria-label',fr.textContent);fr.innerHTML=fr.textContent.split(' ').map(p=>`<i aria-hidden="true">${p}</i>`).join(' ');const pal=$$('i',fr);
let ultK=-1;const acende=()=>{const b=fr.getBoundingClientRect(),h=innerHeight;if((b.bottom<0&&ultK===1)||(b.top>h&&ultK===0))return;ultK=b.bottom<0?1:b.top>h?0:-1;const k=Math.max(0,Math.min(1,(h*.86-b.top)/(h*.5+b.height*.4)));pal.forEach((e,n)=>e.style.setProperty('--k',calma?1:Math.max(0,Math.min(1,k*(pal.length+4)-n)/1).toFixed(2)))};
addEventListener('scroll',acende,{passive:true});acende();
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();if(calma)return;const t0=performance.now();const q=t=>{const p=Math.min(1,(t-t0)/1300),v=1-(1-p)**4;$$('#num b[data-n]').forEach(b=>b.textContent=(b.dataset.a||'')+Math.round(b.dataset.n*v)+(b.dataset.d||''));if(p<1)requestAnimationFrame(q)};requestAnimationFrame(q)},{threshold:.5}).observe($('#num'));
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){e.target.classList.add('foi');o.disconnect()}},{threshold:.3}).observe($('#enc'));

/* ---------- luz da abertura (WebGL; sem ele fica o degradê do CSS) ---------- */
const FS=`precision highp float;uniform vec2 r;uniform float t,c;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float f(float x,float m,float w){x=(x-m)/w;return exp(-x*x);}
void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2(u.x*a,u.y);
float s=p.x+(1.-p.y)*.34,s2=p.x-(1.-p.y)*.30;float W=a;
float b=f(s,.12+.05*sin(t*.23),.17)*.75+f(s,.30+.04*sin(t*.31+1.),.05)*.5;
float d=f(s2,W*.86+.07*sin(t*.19+2.),.26)+f(s2,W*.70+.05*sin(t*.27),.07)*.55+f(s2,W*1.02,.16)*.8;
float q=smoothstep(-.15,1.05,u.y);float e=a<.9?.5:1.;b*=q*e;d*=(.35+.65*q)*e;if(a<.9){b*=smoothstep(.35,1.,u.y);d*=smoothstep(.3,1.,u.y);}
if(c>.1&&c<.5){b*=.8;d*=.62;}
if(c>.5){b=f(s,W*.2+.06*sin(t*.2),.3)*q*e;d=f(s2,W*.8+.06*sin(t*.22),.32)*q*e;}
vec3 n=vec3(.0,.310,1.);vec3 k=n+vec3(.05,.05,.0)*b+vec3(.18,.18,.0)*d;k+=vec3(.30,.50,.35)*pow(d*.72,3.)+vec3(.2,.38,.3)*pow(b*.8,3.);
k*=1.-.0*smoothstep(.5,0.,u.y);k+=(h(gl_FragCoord.xy+t)-.5)*.022;gl_FragColor=vec4(k,1.);}`;
$$('[data-luz]').forEach(cv=>{const gl=cv.getContext('webgl',{antialias:false});if(!gl)return cv.remove();
const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return cv.remove();gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),ur=U('r'),ut=U('t');gl.uniform1f(U('c'),+cv.dataset.luz||0);let vis=false,raf=0;
const med=()=>{const e=Math.min(1,760/cv.clientWidth);cv.width=Math.max(2,cv.clientWidth*e);cv.height=Math.max(2,cv.clientHeight*e);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(ur,cv.width,cv.height);des(performance.now())};
const des=t=>{gl.uniform1f(ut,calma?4:t/1000);gl.drawArrays(gl.TRIANGLES,0,3)};const vai=t=>{des(t);if(vis&&!calma)raf=requestAnimationFrame(vai)};
const ro=new ResizeObserver(med);ro.observe(cv);const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;cancelAnimationFrame(raf);if(vis)raf=requestAnimationFrame(vai)});io.observe(cv)});

/* ---------- a jornada ---------- */
const jor=$('#jornada'),palco=$('#palco'),barra=$('#passos>i'),N=PASSOS.length,itens=$$('#passos li');
const segs=$('#segs');segs.innerHTML=PASSOS.map(([n,t,,c],k)=>`<button type="button" aria-label="${n}: ${t}"><i></i><span>${k>1?`<b>${k-1}</b>`:""}${c}</span></button>`).join('');const fitas=$$('i',segs);
const passo=k=>{if(+jor.dataset.p===k&&itens[k].classList.contains('on'))return;jor.dataset.p=k;itens.forEach((e,j)=>{e.classList.toggle('on',j===k);e.firstChild.setAttribute('aria-current',j===k?'step':'false');e.firstChild.tabIndex=j===k?0:-1;segs.children[j].setAttribute('aria-current',j===k?'step':'false')});marca()};
itens.forEach((e,k)=>segs.children[k].onclick=e.firstChild.onclick=()=>{const t=jor.getBoundingClientRect().top+scrollY,h=jor.offsetHeight-innerHeight;scrollTo({top:t+h*(k+.62)/N})});

const monta=mob=>{
const W=mob?720:1360,H=mob?760:660;
// posições de cada peça no palco, no computador e no celular
const Q=mob?{pes:[360,505],sco:[360,648],dor:[0,1,2,3,4].map(k=>[620+k*260,262]),enc:[360,120],gen:[[76,64],[76,202],[76,340]],ped:[[364,64],[364,202],[364,340]],per:[360,366],nuc1:[360,616],nuc2:[360,370],nuc3:[158,380],eR:[168,288],nR:[6,12],mod:[[540,190],[540,380],[540,570]],nuc4:[360,86],of:[[122,440],[360,440],[598,440]],ofE:[190,400],ctr:[500,400],fot:[360,390],apo:[[142,196],[584,236],[142,586],[584,548]],d:[320,344,20,18]}
:{pes:[115,440],sco:[115,566],dor:[0,1,2,3,4].map(k=>[335+k*225,236]),enc:[290,330],gen:[[290,112],[290,330],[290,548]],ped:[[530,112],[530,330],[530,548]],per:[716,330],nuc1:[1010,330],nuc2:[680,330],nuc3:[400,330],eR:[200,360,520],nR:[8,12,20],mod:[[940,120],[940,330],[940,540]],nuc4:[680,80],of:[[330,440],[680,440],[1030,440]],ofE:[480,330],ctr:[880,330],fot:[680,330],apo:[[376,206],[942,156],[376,454],[942,504]],d:[400,430,26,22]};
const eN=.82,X='<svg class="i" viewBox="0 0 20 20"><path d="m6 6 8 8M14 6l-8 8"/></svg>';
const curva=(a,b,k=.5)=>`M${a[0]} ${a[1]}C${a[0]+(b[0]-a[0])*k} ${a[1]} ${b[0]-(b[0]-a[0])*k} ${b[1]} ${b[0]} ${b[1]}`;
// cada logo: anel, ângulo e posição; e quanto cada anel gira durante o passo
const GIRA=mob?[38,-26]:[30,-22,16],orb=Q.nR.flatMap((q,an)=>Array.from({length:q},(_,k)=>{const a=k/q*Math.PI*2+an*.4;return{an,a:a*180/Math.PI,x:Q.eR[an]*Math.cos(a),y:Q.eR[an]*Math.sin(a)}}));
const [nx,ny]=Q.nuc2,[mx,my]=Q.nuc3,[lx,ly]=Q.fot;
// contornos do D em volta da foto: o mesmo desenho, afastado em paralelo
const [dw,dh,d0,dp]=Q.d,ded=k=>{const o=d0+k*dp,r=dh/2,x=lx-dw/2,cx=lx+dw/2-r;return`M${x-o} ${ly+r+o}V${ly-r-o}H${cx}A${r+o} ${r+o} 0 0 1 ${cx} ${ly+r+o}Z`};
const fio=(n,d,o=1)=>`<path class="ln l${n}" pathLength="1" stroke-opacity="${o}" d="${d}"/><path class="pul u${n}" pathLength="1" d="${d}"/>`;
palco.className='pl'+(mob?' m':' g');
palco.innerHTML=`<svg viewBox="0 0 ${W} ${H}">
<path class="rua" d="${mob?`M-300 ${Q.pes[1]}H1020`:`M${Q.pes[0]} ${Q.pes[1]}H${Q.dor[4][0]}`}"/>${mob?"":`<path class="ln l0" pathLength="1" d="M${Q.pes[0]} ${Q.pes[1]}H${Q.dor[4][0]}"/>`}
${Q.gen.map((p,k)=>fio(1,mob?`M${Q.ped[k][0]+200} ${p[1]}C${704-k*30} ${p[1]} ${704-k*30} ${Q.nuc1[1]} ${Q.nuc1[0]+112*eN} ${Q.nuc1[1]}`:`M${Q.ped[k][0]+150} ${p[1]}C${Q.ped[k][0]+270} ${p[1]} ${Q.nuc1[0]-230} ${Q.nuc1[1]} ${Q.nuc1[0]-112*eN} ${Q.nuc1[1]}`)).join('')}
<path class="ln l7" pathLength="1" d="${mob?`M${Q.enc[0]} ${Q.enc[1]+70}V${Q.nuc1[1]-112*eN}`:`M${Q.enc[0]+62} ${Q.enc[1]}H${Q.nuc1[0]-112*eN}`}"/><path class="pul u7" pathLength="1" d="${mob?`M${Q.enc[0]} ${Q.nuc1[1]-112*eN}V${Q.enc[1]+70}`:`M${Q.nuc1[0]-112*eN} ${Q.nuc1[1]}H${Q.enc[0]+62}`}"/>
${Q.mod.map((m,k)=>fio(3,curva([mx+112*eN,my+(k-1)*30],[m[0]-(mob?150:170),m[1]]))).join('')}
${Q.of.map(o=>fio(4,`M${Q.nuc4[0]} ${Q.nuc4[1]+56}C${Q.nuc4[0]} ${Q.nuc4[1]+140} ${o[0]} ${Q.nuc4[1]+120} ${o[0]} ${o[1]-(mob?118:136)}`)).join('')}
${fio(5,`M${Q.ofE[0]+(mob?115:131)} ${Q.ofE[1]}H${Q.ctr[0]-(mob?160:165)}`)}
${[.95,.7,.48,.3,.16].map((o,k)=>fio(6,ded(k),o)).join('')}
</svg>
${Q.dor.map((d,k)=>`<div class="n dor d${k}"><i></i>${['Banco','Financeira','Locadora','Outro banco','Outra locadora'][k]}<b>${X}${['Não é aqui','Falta um papel','Volte amanhã','Não aprovado','Ligue depois'][k]}</b><u></u></div>`).join('')}
<div class="n sco"><span>Seu score</span><b><svg class="i" viewBox="0 0 20 20"><path d="M10 4v12M5 11l5 5 5-5"/></svg>Caindo</b><i></i></div>
${['pai','reforma','contas'].map((f,k)=>`<div class="n pes q${k}"><img src="img/j-rosto-${f}.webp?v=1217b" alt=""></div>`).join('')}
<div class="n voc">Você</div>
<div class="n ped ola">Oi! Do que você precisa?</div>
${['Preciso de um carro maior','Quero reformar a casa','Preciso pôr as contas em dia'].map((t,k)=>`<div class="n ped b${k}">${t}</div>`).join('')}
${[['car','Locadora','Carro maior','pai'],['banco','Banco','Reforma da casa','reforma'],['banco','Banco','Contas em dia','contas']].map(([k,t,p,r],n)=>`<div class="n mod m${n}"><img src="img/j-rosto-${r}.webp?v=1217b" alt=""><span><small>${p}</small>${t}</span>${g(k)}</div>`).join('')}
${[['SUV por assinatura','j-suv','Plano de 24 meses','pai'],['Empréstimo CLT','j-azulejo','Parcela na folha','reforma'],['Empréstimo na conta de luz','j-conta','Parcela na fatura','contas']].map(([t,f,p,r],n)=>`<div class="n of o${n}"><div class="ci${n?' ch':''}"><img src="img/${f}.webp?v=1217b" alt=""></div><img class="rt" src="img/j-rosto-${r}.webp?v=1217b" alt=""><h3>${t}</h3><p>${p}</p><span class="ok">${i('ok')}</span></div>`).join('')}
<div class="n ctr"><h3>Contrato</h3>${['Prazo','Parcela','Condições'].map(t=>`<u>${t}${i('ok')}</u>`).join('')}<svg class="as" viewBox="0 0 200 84"><path class="ln" pathLength="1" d="M6 58C22 20 40 6 44 22S22 78 34 70 62 30 70 40 60 68 72 62 92 34 98 44 92 66 104 58 126 30 132 42 124 64 140 56 168 36 192 40"/></svg><span class="ok">${i('ok')}</span><div class="rb">Assinatura</div></div>
<div class="n fot"><img src="img/j-pai-filho-2x.webp?v=1217b" alt=""><i></i></div>
${[['duv','Dúvidas'],['doc','Contrato'],['rel','Entrega'],['vai','Renovação']].map(([k,t],n)=>`<div class="n apo p${n}">${g(k)}${t}</div>`).join('')}
<div class="cam"><div class="an" style="left:${nx}px;top:${ny}px"><u class="var" style="--r:${Q.eR.at(-1)+(mob?60:70)}px"></u>${[...Q.eR,...(mob?[]:[680,840])].map((r,k)=>`<i class="a${k}" style="left:${-r}px;top:${-r}px;width:${2*r}px;height:${2*r}px"></i>`).join('')}</div>
${Q.nR.map((_,an)=>`<div class="or r${an}" style="left:${nx}px;top:${ny}px">${orb.map((o,i)=>{if(o.an!==an)return"";const[n,f,c,l]=PARC[i<PARC.length?i:i-15];return`<div class="lgo g${i}" style="--c:${c};--w:${l}%">${f?`<img class="br" src="img/${f}" alt="">`:`<b>${n}</b>`}<div class="ace a-${i}">${f?`<img src="img/${f}" alt="">`:`<b>${n}</b>`}</div></div>`}).join("")}</div>`).join("")}</div>
<div class="n nuc"><img src="img/dryve-azul.svg" alt=""></div>`;
const q=s=>gsap.utils.toArray(s,palco),el=s=>palco.querySelector(s);
const mede=()=>palco.style.setProperty('--e',Math.min(palco.parentNode.clientWidth/W,palco.parentNode.clientHeight/H,1.12).toFixed(4));mede();
const ro=new ResizeObserver(mede);ro.observe(palco.parentNode);
gsap.set(q('.n'),{xPercent:-50,yPercent:-50});
const em=(s,[x,y],v={})=>gsap.set(s.map?s:q(s),{x,y,...v});
// estado inicial
em('.voc',Q.pes);em('.ola',mob?[Q.per[0],Q.per[1]+50]:[Q.per[0]+40,Q.per[1]],{opacity:.002,scale:.7});[0,1,2].forEach(k=>em('.q'+k,Q.enc,{opacity:.002,scale:.5}));em('.sco',Q.sco,{'--sc':.9,'--mal':0});Q.dor.forEach((d,k)=>em('.d'+k,d,{autoAlpha:.5}));gsap.set(q('.dor b'),{scale:0});
gsap.set(q('.ln'),{strokeDashoffset:1,autoAlpha:0});Q.ped.forEach((p,k)=>em('.b'+k,[p[0]-50,p[1]],{opacity:.002,scale:.7}));em('.nuc',Q.nuc1,{opacity:.002,scale:.3});
gsap.set(q('.an'),{autoAlpha:0});gsap.set(q('.or'),{opacity:.002});orb.forEach((o,i)=>gsap.set('.g'+i,{xPercent:-50,yPercent:-50,x:o.x,y:o.y,scale:.02}));
Q.mod.forEach((m,k)=>em('.m'+k,[m[0]+(mob?260:330),m[1]],{opacity:.002}));gsap.set(q('.pul'),{autoAlpha:0});
Q.of.forEach((o,k)=>em('.o'+k,Q.nuc4,{opacity:.002,scale:.2}));gsap.set(q('.of .ok,.ctr .ok'),{scale:0});
em('.ctr',[Q.ctr[0]+160,Q.ctr[1]],{opacity:.002});em('.fot',Q.fot,{opacity:.002,scale:.7});Q.apo.forEach((a,k)=>em('.p'+k,[lx+(a[0]-lx)*.5,ly+(a[1]-ly)*.5],{opacity:.002,scale:.7}));
const t2=2.2,d2=.8,VA=-100,VG=420,lgs=q('.lgo');
const varre=t=>{const k=Math.max(0,Math.min(1,(t-t2)/d2)),and=VG*k;orb.forEach((o,i)=>{const e=lgs[i],at=(((VA+and-o.a-GIRA[o.an]*k)%360)+360)%360,v=and>=at&&k>0,dentro=mob||Math.abs(Q.eR[o.an]*Math.sin((o.a+GIRA[o.an]*k)*Math.PI/180))<232,s=v?(at<46&&k>.2&&k<1&&dentro?2:1):0;if(e._s!==s){e._s=s;e.classList.toggle('visto',s>0);e.classList.toggle('agora',s===2)}})};
const T=gsap.timeline({defaults:{ease:'power2.inOut',duration:.3,autoRound:false},paused:true,onUpdate(){if(calma)return;barra.style.setProperty('--p',this.progress().toFixed(4));if(!mob){const v=this.progress()*N;fitas.forEach((f,k)=>{const z=Math.max(0,Math.min(1,v-k)).toFixed(3);if(f._z!==z){f._z=z;f.style.transform=`scaleX(${z})`}})}varre(this.time()-1);passo(Math.min(N-1,Math.max(0,Math.floor(this.time()-.07))))}});
const des=(s,t,d=.2,e='power1.inOut')=>{T.to(s,{autoAlpha:1,duration:.01},t);T.to(s,{strokeDashoffset:0,duration:d,ease:e},t)};
// um pulso de luz percorre a linha (o mesmo gesto da padronagem e do D em linha)
const corre=(s,t,d=.18)=>{T.fromTo(s,{autoAlpha:1,strokeDasharray:'.14 1',strokeDashoffset:.14},{strokeDashoffset:-1,duration:d,ease:'none',immediateRender:false},t);T.to(s,{autoAlpha:0,duration:.01},t+d)};
// 0 · de porta em porta
// a pessoa anda até cada porta (no celular, as portas vêm até ela), ouve um não e segue; o score cai junto
Q.dor.forEach((d,k)=>{const t=.05+k*.18,v=.085,c=t+v;
if(mob)T.to(q('.dor'),{x:'-=260',duration:v},t);else{T.to('.voc,.sco',{x:d[0],duration:v},t);T.to('.l0',{strokeDashoffset:1-(d[0]-Q.pes[0])/(Q.dor[4][0]-Q.pes[0]),duration:v},t)}
T.to('.d'+k,{autoAlpha:1,'--ac':1,duration:.05},c-.04);T.to(el(`.d${k} b`),{scale:1,ease:'back.out(1.8)',duration:.06},c+.01);T.to('.d'+k,{'--ac':0,'--mal':1,duration:.06},c+.04);
T.to('.sco',{'--sc':.9-.16*(k+1),'--mal':Math.min(1,.3+k*.2),duration:.06},c+.02);T.to('.voc',{'--mal':(k+1)/5,duration:.06},c+.02)});
if(!mob)T.set('.l0',{autoAlpha:1},.04);
// 1 · o pedido
// "você" se abre nas três pessoas: a história serve para qualquer uma
T.to('.voc',{autoAlpha:0,scale:.7,duration:.07},1.05);
const eP=mob?.88:.86;Q.gen.forEach((p,k)=>{T.to('.q'+k,{x:p[0],y:p[1],autoAlpha:1,scale:eP,ease:'power3.out',duration:.2},1.03+k*.02);T.to('.b'+k,{x:Q.ped[k][0],autoAlpha:1,scale:1,ease:'back.out(1.5)',duration:.16},1.14+k*.09);des(q('.l1')[k],1.5+k*.03,.16)});
// o balão anda sobre a haste, e a haste se recolhe atrás dele no mesmo ritmo
Q.ped.forEach((p,k)=>{const L=q('.l1')[k],c=L.getTotalLength(),a=L.getPointAtLength(0),f=L.getPointAtLength(c),d0=a.x-p[0],d1=Math.hypot(Q.nuc1[0]-f.x,Q.nuc1[1]-f.y),lado=Math.sign(Q.nuc1[0]-f.x),n=24,X=[],Y=[],t=1.7+k*.035,d=.25;for(let i=0;i<=n;i++){const s=(d0+c+d1)*i/n-d0,u=Math.max(0,Math.min(1,s/c)),o=L.getPointAtLength(c*u);X.push(s<0?a.x+s:s>c?f.x+lado*(s-c):o.x);Y.push(o.y)}T.to('.b'+k,{keyframes:{x:X,y:Y,easeEach:'none'},ease:'power1.in',duration:d},t);T.to(L,{strokeDashoffset:-1,ease:v=>Math.max(0,Math.min(1,((d0+c+d1)*v*v-d0)/c)),duration:d},t);T.to('.b'+k,{scale:.14,ease:'power1.inOut',duration:d},t);T.to('.b'+k,{autoAlpha:0,duration:.05},t+d-.05);T.to(L,{autoAlpha:0,duration:.01},t+d-.01)});T.to('.nuc',{scale:eN*1.09,duration:.06,yoyo:true,repeat:1},1.91);
// 2 · a busca
T.to(q('.pes'),{x:'-=170',autoAlpha:0,stagger:.02,duration:.22},2);T.to('.nuc',{x:nx,y:ny,'--ro':0,duration:.28},2.02);
T.to(q('.an'),{autoAlpha:1,duration:.12},2.2);T.fromTo(q('.an i'),{scale:.4},{scale:1,stagger:.05,ease:'power3.out',duration:.36},2.2);T.set(q('.or'),{autoAlpha:1},2.24);T.to(q('.lgo'),{scale:1,stagger:mob?.012:.0055,ease:'back.out(1.7)',duration:.14},2.26);
// os anéis giram, os logos continuam de pé, e o feixe dá uma volta: cada parceiro acende quando ele passa e fica aceso em branco depois
T.fromTo(q('.var'),{rotation:VA},{rotation:VA+VG,duration:d2,ease:'none'},t2);
GIRA.forEach((g,an)=>{T.fromTo('.r'+an,{rotation:0},{rotation:g,duration:d2,ease:'none'},t2);orb.forEach((o,i)=>{if(o.an===an)T.fromTo('.g'+i,{rotation:0},{rotation:-g,duration:d2,ease:'none'},t2)})});
// 3 · os encaixes
T.to(q('.an'),{autoAlpha:0,duration:.2},2.98);T.to(q('.or'),{autoAlpha:0,scale:.45,stagger:.02,ease:'power2.in',duration:.2},2.96);T.to(q('.an i'),{scale:.5,duration:.24},2.96);T.to('.nuc',{x:mx,y:my,'--ro':1,duration:.28},3.02);
Q.mod.forEach((m,k)=>{const t=3.2+k*.16;T.to('.m'+k,{autoAlpha:1,duration:.06},t);T.to('.m'+k,{x:m[0],ease:'power3.out',duration:.2},t);des(q('.l3')[k],t+.12,.14,'power2.out');{T.to('.m'+k,{'--lig':1,ease:'back.out(3)',duration:.08},t+.24);corre(q('.u3')[k],t+.24,.2)}});
// 4 · a oferta
T.to(q('.mod'),{x:mx,y:my,scale:.2,autoAlpha:0,stagger:.02,duration:.2,ease:'power2.in'},3.98);T.to(q('.l3'),{strokeDashoffset:1,autoAlpha:0,duration:.16},3.98);T.to('.nuc',{x:Q.nuc4[0],y:Q.nuc4[1],scale:mob?.46:.5,'--ro':0,duration:.26},4.08);
Q.of.forEach((o,k)=>{des(q('.l4')[k],4.3+k*.05,.16);corre(q('.u4')[k],4.52+k*.07,.17);T.to('.o'+k,{x:o[0],y:o[1],autoAlpha:1,scale:mob?.98:1,rotation:0,ease:'power3.out',duration:.3},4.32+k*.07)});
Q.of.forEach((_,k)=>{T.to('.o'+k,{'--es':1,duration:.08},4.7+k*.07);T.to(el(`.o${k} .ok`),{scale:1,ease:'back.out(2.5)',duration:.1},4.72+k*.07)});
// 5 · a contratação
T.to(q('.l4'),{strokeDashoffset:-1,autoAlpha:0,duration:.16},4.98);T.to('.nuc',{autoAlpha:0,y:'-=90',duration:.18},5);Q.of.forEach((_,k)=>T.to('.o'+k,k?{y:'+=36',autoAlpha:0,duration:.16,ease:'power2.in'}:{x:Q.ofE[0],y:Q.ofE[1],scale:1.04,duration:.28},k?4.98:5.06));T.to('.ctr',{x:Q.ctr[0],autoAlpha:1,ease:'power3.out',duration:.28},5.18);des(q('.l5'),5.34,.1);corre(q('.u5'),5.42,.12);
T.fromTo(q('.ctr u'),{autoAlpha:0,x:-14},{autoAlpha:1,x:0,stagger:.06,duration:.1,ease:'power2.out'},5.3);des(q('.as .ln'),5.52,.26,'none');T.to(el('.ctr .ok'),{scale:1,ease:'back.out(2.5)',duration:.12},5.8);
// 6 · o pós-venda
T.to(q('.l5'),{autoAlpha:0,duration:.05},5.98);T.to('.ctr',{x:lx,scale:.7,duration:.22},6);T.to('.ctr',{autoAlpha:0,duration:.11,ease:'power1.in'},6);T.to(q('.of'),{x:lx,scale:.7,rotation:0,duration:.22},6);T.to(q('.of'),{autoAlpha:0,duration:.11,ease:'power1.in'},6);
// contrato e ofertas se juntam na Dryve; a câmera entra no D do nome, que cresce, se enche com a foto e vira a moldura
const zN=mob?.5:.56,zU=128/117.163*zN,zS=31.1*zU/dh,zX=(13.97-58.58)*zU,zY=(15.55-20)*zU,zb=dw/400,fot=el('.fot'),bra=el('.fot i'),nomeD=el('.nuc img'),li=(a,b,v)=>a+(b-a)*v,fx=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
const zoom=e=>{const s=Math.pow(zS,1-e),K=s/zS,X=lx+zX*(1-e),Y=ly+zY*(1-e),f=fx(e,.66,.99),g=f*f*(3-2*f),a=v=>(v*zb).toFixed(1);
// contorno de fora: do D do logo ao D da foto; miolo: vai se fechando
const x0=li(6.9,0,g),cx=li(178.3,185,g),rx=215,h=1-g,my=215-.2,hh=108.65*h,xc=li(120.8,200,g),cc=li(176.1,200,g);
gsap.set(fot,{x:X,y:Y,scale:s});fot.style.clipPath=e>=.99?'none':`path(evenodd,"M${a(x0)} 0H${a(cx)}A${a(rx)} ${a(215)} 0 0 1 ${a(cx)} ${a(430)}H${a(x0)}Z${hh>.6?`M${a(xc)} ${a(my-hh)}H${a(cc)}A${a(hh)} ${a(hh)} 0 0 1 ${a(cc)} ${a(my+hh)}H${a(xc)}Z`:''}")`;
bra.style.opacity=1-fx(e,.64,.93);nomeD.style.opacity=1-fx(e,.06,.34);gsap.set('.nuc',{x:X-zX*K,y:Y-zY*K,scale:zN*K,opacity:1-fx(e,.14,.5)})};
const zz={e:0};
T.set('.nuc',{x:lx,y:ly,scale:.12,zIndex:5},5.99);T.to('.nuc',{autoAlpha:1,duration:.05},6.02);T.to('.nuc',{scale:zN,ease:'back.out(1.6)',duration:.14},6.02);
T.set('.fot',{autoAlpha:1,zIndex:6},6.185);T.to(zz,{e:1,duration:.36,ease:'power2.inOut',onUpdate:()=>zoom(zz.e)},6.185);T.set('.nuc',{visibility:'hidden'},6.5);T.set('.fot',{zIndex:'auto'},6.55);
q('.l6').forEach((s,k)=>{des(s,6.47+k*.045,.34);corre(q('.u6')[k],6.56+k*.045,.25)});
Q.apo.forEach((a,k)=>T.to('.p'+k,{x:a[0],y:a[1],autoAlpha:1,scale:1,ease:'back.out(1.5)',duration:.2},6.58+[1,0,3,2][k]*.065));
T.to({}, {duration:.01},6.99);
// o encontro: entra entre as portas e o passo 1, por isso tudo o que vem depois anda um passo
T.shiftChildren(1,false,.97);
{const [vx,vy]=Q.enc,dx=vx-(mob?Q.pes[0]:Q.dor[4][0]),dy=vy-Q.pes[1],cam={x:'+='+dx,y:'+='+dy,duration:.3};
// a câmera segue "você": as portas ficam para trás e o mesmo caminho continua até a Dryve
T.to(q('.dor'),cam,.99);T.to(q('.l0,.rua'),{...cam},.99);T.to('.voc',{x:vx,y:vy,duration:.3},.99);T.to(q('.dor'),{autoAlpha:0,ease:'power1.in',duration:.2},1.02);T.to(q('.l0'),{autoAlpha:.45,duration:.2},1.02);T.to('.sco',{autoAlpha:0,y:'+=24',duration:.12},.99);
des('.l7',1.24,.2,'power2.out');T.to('.nuc',{autoAlpha:1,scale:eN,ease:'power3.out',duration:.28},1.28);corre('.u7',1.44,.14);
T.to('.voc',{'--mal':0,duration:.08},1.56);T.to('.voc',{scale:1.1,duration:.05,yoyo:true,repeat:1},1.56);T.to('.ola',{x:Q.per[0],y:Q.per[1],autoAlpha:1,scale:1,ease:'back.out(1.5)',duration:.14},1.5);
T.to('.ola',{autoAlpha:0,scale:.8,duration:.07},1.99);T.to(q('.l7,.l0,.rua'),{autoAlpha:0,duration:.07},1.99)}
if(calma){jor.classList.add('quieta');T.progress(.6176);jor.style.height='auto';$('.pal').style.cssText='position:relative;height:auto;min-height:100svh';itens.forEach(e=>e.classList.add('on'))}
// deixa as imagens prontas antes de a cena chegar
const pre=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;pre.disconnect();q('img').forEach(i=>i.decode?.().catch(()=>{}))},{rootMargin:'150% 0px'});pre.observe(jor);
// a cena segue a posição real da página, lida a cada quadro: mudar janela, zoom ou painel nunca a deixa para trás
let raf=0,ant=0,p=-1;const onde=()=>{const r=jor.getBoundingClientRect(),h=jor.offsetHeight-innerHeight;return h>0?Math.max(0,Math.min(1,-r.top/h)):0};
const segue=n=>{raf=requestAnimationFrame(segue);const dt=Math.min(100,n-ant);ant=n;const a=onde();if(a===p)return;p=Math.abs(a-p)<.00015?a:p+(a-p)*(1-Math.exp(-dt/210));T.progress(p)};
const vista=new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting){if(p<0)p=onde();ant=performance.now();T.progress(p);raf=requestAnimationFrame(segue)}else{p=onde();T.progress(p)}},{rootMargin:'10% 0px'});if(!calma)vista.observe(jor);
window.__jor=T;return()=>{ro.disconnect();vista.disconnect();cancelAnimationFrame(raf);T.kill();palco.innerHTML=''}};
if(window.gsap){const mm=gsap.matchMedia();mm.add('(max-width:940px)',()=>monta(true));mm.add('(min-width:941px)',()=>monta(false))}
else{jor.classList.add('quieta');jor.style.height='auto';$('.pal').style.cssText='position:relative;height:auto';$('.pc').remove();itens.forEach(e=>e.classList.add('on'))}
}

/* ---------- links internos: direto ao ponto, sem passar por dentro da jornada ---------- */
{const pg=document.querySelector('main'),sem=matchMedia('(prefers-reduced-motion:reduce)').matches;let vez=0;
const vai=y=>scrollTo({top:y,behavior:'instant'}),max=()=>document.documentElement.scrollHeight-innerHeight;
const fim=()=>{vez++;window.__salto=false;pg.classList.remove('troca')};
['wheel','touchstart'].forEach(t=>addEventListener(t,()=>{if(window.__salto)fim()},{passive:true}));
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const id=a.getAttribute('href').slice(1),alvo=document.getElementById(id);if(!alvo)return;
e.preventDefault();history.pushState(null,'','#'+id);const eu=++vez,dest=()=>id==='inicio'?0:Math.max(0,Math.min(max(),alvo.getBoundingClientRect().top+scrollY));
const foco=()=>{if(id!=='inicio'){alvo.tabIndex=-1;alvo.focus({preventScroll:true})}};
if(sem){vai(dest());foco();return}
window.__salto=true;const y0=scrollY,y1=dest(),jr=document.querySelector('#jornada'),jt=jr.getBoundingClientRect().top+scrollY,jb=jt+jr.offsetHeight-innerHeight,s=y1>y0?1:-1;
const passa=Math.min(y0,y1)<jb-4&&Math.max(y0,y1)>jt+4,desliza=(de,ms,f)=>{const t0=performance.now();const q=n=>{if(eu!==vez)return;const k=Math.min(1,Math.max(0,(n-t0)/ms));vai(de+(dest()-de)*f(k));if(k<1)requestAnimationFrame(q);else{fim();foco()}};requestAnimationFrame(q)};
const sai=k=>1-Math.pow(1-k,4),meio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
if(Math.abs(y1-y0)<innerHeight*.5||!passa&&id!=='jornada'&&Math.abs(y1-y0)<innerHeight*3)return desliza(y0,Math.min(950,500+Math.abs(y1-y0)*.2),meio);
pg.classList.remove('volta');pg.classList.add('troca');
setTimeout(()=>{if(eu!==vez)return;const de=Math.max(0,Math.min(max(),dest()-s*Math.min(140,innerHeight*.16)));vai(de);requestAnimationFrame(()=>{pg.classList.add('volta');pg.classList.remove('troca');desliza(de,750,sai)})},210)})}

/* o nome Dryve nos titulos: espaco normal entre as letras */
document.querySelectorAll('h1,h2,#passos li button span').forEach(h=>{const w=document.createTreeWalker(h,4),ns=[];let n;while(n=w.nextNode())if(n.data.includes('Dryve')&&!n.parentElement.closest('.nm'))ns.push(n);ns.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/(Dryve)/).forEach(p=>{if(p==='Dryve'){const s=document.createElement('span');s.className='nm';s.textContent=p;f.append(s)}else if(p)f.append(p)});n.replaceWith(f)})});

/* barra de rolagem flutuante (computador com mouse) */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const b=document.createElement('div'),t=document.createElement('i'),de=document.documentElement;b.className='barra';b.setAttribute('aria-hidden','true');b.append(t);document.body.append(b);
let tm,arr=null;const med=()=>{const vh=innerHeight,sh=de.scrollHeight,h=Math.max(48,vh*vh/sh);return{vh,sh,h,max:sh-vh}};
const pos=()=>{const m=med();b.style.display=m.max>1?'':'none';t.style.height=m.h+'px';t.style.transform=`translateY(${m.max>0?scrollY/m.max*(m.vh-m.h):0}px)`};
const mostra=()=>{b.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>b.classList.remove('on'),1200)};
const vai=y=>scrollTo({top:y,behavior:'instant'});
addEventListener('scroll',()=>{pos();mostra()},{passive:true});addEventListener('resize',pos);new ResizeObserver(pos).observe(document.body);
t.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();t.setPointerCapture(e.pointerId);arr={y:e.clientY,s:scrollY};b.classList.add('arr')});
t.addEventListener('pointermove',e=>{if(!arr)return;const m=med();vai(arr.s+(e.clientY-arr.y)*m.max/(m.vh-m.h))});
const solta=()=>{arr=null;b.classList.remove('arr')};t.addEventListener('pointerup',solta);t.addEventListener('pointercancel',solta);
b.addEventListener('pointerdown',e=>{if(e.target!==b)return;const m=med();vai((e.clientY-m.h/2)/(m.vh-m.h)*m.max)});
pos();mostra()})();
