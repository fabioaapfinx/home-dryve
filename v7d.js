// O D da Dryve em movimento, com a geometria dos componentes do Figma (LPs Dryve):
// "Dryve/Padronagem D" (pares espelhados, fileiras alternadas) e "Dryve/Textura D concêntrico" (70 contornos).
{
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ctn=(v,a,b)=>Math.max(a,Math.min(b,v)),sua=v=>v*v*(3-2*v),saida=v=>1-(1-v)**4,acaso=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};

const palco=(cv,cria)=>{const x=cv.getContext('2d'),M={x:0,y:0,a:0,tx:0,ty:0,ta:0};let W=0,H=0,vis=false,raf=0,t0=0,ult=0,q=null;
const quadro=t=>{x.clearRect(0,0,W,H);q&&q(x,t,M)};
const med=()=>{const r=Math.min(devicePixelRatio||1,W>900?1.5:2);W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);q=cria(W,H,cv);if(calma||!vis)quadro(calma?30:ult)};
const roda=n=>{if(!t0)t0=n-ult*1000;ult=(n-t0)/1000;M.a+=(M.ta-M.a)*.07;M.x+=(M.tx-M.x)*.13;M.y+=(M.ty-M.y)*.13;quadro(ult);if(vis)raf=requestAnimationFrame(roda)};
const ro=new ResizeObserver(med);ro.observe(cv);
const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;cancelAnimationFrame(raf);t0=0;if(vis&&!calma)raf=requestAnimationFrame(roda)});io.observe(cv);
const al=cv.parentElement;al.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=cv.getBoundingClientRect();M.tx=e.clientX-b.left;M.ty=e.clientY-b.top;if(M.a<.02){M.x=M.tx;M.y=M.ty}M.ta=1});al.addEventListener('pointerleave',()=>M.ta=0)};

/* ---------- padronagem: cada D se apaga e se redesenha espelhado, em onda ---------- */
const DP='M0 119.500L0 1.660C0 .751.716.013 1.624.012C8.056.003 31.912-.023 43.706.047C54.818.113 65.566 1.690 75.654 5.520C92.028 11.737 103.174 21.878 109.738 35.364C111.956 39.924 113.412 44.710 114.244 49.550C115.404 56.355 115.542 63.144 114.526 69.925C112.878 80.934 108.428 91.126 99.906 100.056C89.402 111.062 75.140 117.638 57.612 120.226C52.890 120.929 48.066 121.155 43.256 121.152C30.464 121.143 14.918 121.148 1.904 121.151C.996 121.151.262 120.417 0 119.500';
const DW=115.2,DH=121.15,PAR=252.8,LIN=133.4,G1=124.72;
const N=96,U=(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',DP);const L=p.getTotalLength(),s=new Float32Array((N+1)*2);for(let i=0;i<=N;i++){const a=p.getPointAtLength(L*i/N);s[i*2]=a.x-DW/2;s[i*2+1]=a.y-DH/2}return s})();
const inteiro=new Path2D(DP);
const trecho=(x,fl,e,a,b)=>{a*=N;b*=N;const pt=v=>{const k=Math.floor(v),f=v-k,m=((k%N)+N)%N;return[(U[m*2]+(U[m*2+2]-U[m*2])*f)*fl*e,(U[m*2+1]+(U[m*2+3]-U[m*2+1])*f)*e]};x.beginPath();let p=pt(a);x.moveTo(p[0],p[1]);for(let i=Math.floor(a)+1;i<b;i++){p=pt(i);x.lineTo(p[0],p[1])}p=pt(b);x.lineTo(p[0],p[1])};
const tinta=k=>`${Math.round(90+165*k**2)},${Math.round(150+105*k**2)},255`;
const padrao=(W,H)=>{const g=W>940,e=(g?ctn(H/5.3,130,176):104)/DH,pp=PAR*e,pl=LIN*e,L=Math.ceil(H/pl)+2,ini=g?W*.36:-pp;
return(x,t,M)=>{for(let l=0;l<L;l++){const y=(l-.5)*pl+DH*e/2,des=(l%2?1:-1)*t*6+(l%2?-pp/2:0),k0=Math.floor((ini-des)/pp)-1,k1=Math.ceil((W-des)/pp);
for(let k=k0;k<=k1;k++)for(let m=0;m<2;m++){const cx=k*pp+des+(m*G1+DW/2)*e;if(cx<ini-DW*e||cx>W+DW*e)continue;const id=k*2+m;
const u=t*.075-(cx/W)*.55-l*.075+9,n=Math.floor(u),f=u-n,T=.2;let p=1,or=n;if(f<T){const v=f/T;if(v<.5)p=1-sua(v*2);else{p=sua(v*2-1);or=n+1}}else or=n+1;
const nasce=calma?1:sua(ctn((t-.25-Math.max(0,cx/W-.3)*1.1-l*.1)/1.2,0,1));p*=nasce;if(p<.005)continue;
const fl=((m?1:-1)*((or%2)?1:-1)),i=M.a*Math.exp(-((cx-M.x)**2+(y-M.y)**2)/(DH*e*DH*e*1.6));
x.save();x.translate(cx,y);
if(i>.02){x.save();x.scale(fl*e,e);x.translate(-DW/2,-DH/2);x.fillStyle=`rgba(110,165,255,${(i*.16*p).toFixed(3)})`;x.fill(inteiro);x.restore()}
x.strokeStyle=`rgba(${tinta(.62+.38*i)},${(.3+.6*i).toFixed(3)})`;x.lineWidth=1.1+.5*i;trecho(x,fl,e,0,p);x.stroke();
const ac=(at,c,fo)=>{const S=12;x.globalCompositeOperation='lighter';for(let j=0;j<S;j++){const q=(j+1)/S;x.strokeStyle=`rgba(${tinta(q)},${(q*q*fo).toFixed(3)})`;x.lineWidth=2;trecho(x,fl,e,at-c*(1-j/S),at-c*(1-(j+1)/S));x.stroke()}};
if(p<.995&&p>.03)ac(p,Math.min(.2,p),1);else if(acaso(id,l*7+n)<.3&&f>.28&&f<.9){const v=(f-.28)/.62;ac(v*1.2,.24,Math.sin(Math.PI*v))}
x.restore()}}}};

/* ---------- D concêntrico: 70 contornos, uma onda de luz e o cursor ---------- */
const contorno=(x,R)=>{x.beginPath();x.moveTo(-R,-R);x.lineTo(0,-R);x.arc(0,0,R,-Math.PI/2,Math.PI/2);x.lineTo(-R,R);x.closePath()};
// ponto a uma fração do perímetro, a partir do canto de baixo à esquerda: lado, topo, curva, base
const PER=4+Math.PI,ponto=(R,f)=>{let d=((f%1)+1)%1*PER;if(d<2)return[-R,R-d*R];d-=2;if(d<1)return[-R+d*R,-R];d-=1;if(d<Math.PI){const a=-Math.PI/2+d;return[Math.cos(a)*R,Math.sin(a)*R]}d-=Math.PI;return[-d*R,R]};
const linhas=(W,H,cv)=>{const g=W>940,ab0=cv.dataset.onde==='abertura',Q=70,RM=g?(ab0?ctn(W*.33,300,620):ctn(W*.345,300,680)):W*.58,R0=RM*.042,ps=(RM-R0)/(Q-1),cx=g?W*.84:W*(ab0?.76:.7),cy=g?(ab0?Math.min(H*.36,320):ctn(W*.21,250,370)):W*(ab0?.3:.42);
const LZ=Array.from({length:g?13:8},(_,i)=>({i:Math.round(4+acaso(i,1)*(Q*.74-4)),v:(.045+.05*acaso(i,2))*(i%3===1?-1:1),f:acaso(i,5),c:.1+.1*acaso(i,8)}));let ab=0;
const some=q=>1-sua(ctn((q-.34)/.56,0,1));
return(x,t,M)=>{const r=cv.getBoundingClientRect(),al=ctn((innerHeight-r.top)/(innerHeight*.85),0,1);ab=calma?1:ab+(al-ab)*.06;
const mx=M.x-cx,my=M.y-cy,md=mx<0?Math.max(-mx,Math.abs(my)):Math.hypot(mx,my),fr=(t*.17)%1.5-.12,fr2=(t*.17+.75)%1.5-.12,gi=t*.25;
x.save();x.translate(cx+M.a*(M.x/W-.5)*-14,cy+M.a*(M.y/H-.5)*-10);x.lineJoin='miter';
const z=x.createLinearGradient(Math.cos(gi)*RM,Math.sin(gi)*RM,-Math.cos(gi)*RM,-Math.sin(gi)*RM);z.addColorStop(0,'#cfe0ff');z.addColorStop(.38,'#4d8dff');z.addColorStop(1,'#1247d8');
const raio=i=>{const q=i/(Q-1),en=saida(ctn(ab*1.7-q*.7,0,1));return(R0+i*ps)*en+Math.sin(t*.8-q*9)*ps*.5*en};
for(let i=0;i<Q;i++){const q=i/(Q-1),R=raio(i),sm=some(q);if(R<1||sm<.004)continue;const o=Math.exp(-(((q-fr)/.075)**2))+.7*Math.exp(-(((q-fr2)/.05)**2)),c=M.a*Math.exp(-(((md-R)/(ps*3.2))**2)),k=ctn((ab0?.46:.3)+.62*o+.8*c,0,1);
x.globalAlpha=k*sm*ctn(ab*1.6,0,1);x.strokeStyle=c>.35?'#e4eeff':z;x.lineWidth=ps*(.23+.15*o+.16*c);contorno(x,R);x.stroke()}
x.globalAlpha=1;x.globalCompositeOperation='lighter';
for(const l of LZ){const R=raio(l.i),sm=some(l.i/(Q-1))**.7,S=22,at=l.f+t*l.v,s=Math.sign(l.v);for(let j=0;j<S;j++){const k=(j+1)/S,a=ponto(R,at-s*l.c*(1-j/S)),b=ponto(R,at-s*l.c*(1-(j+1)/S));x.strokeStyle=`rgba(${tinta(k)},${(k*k*ab*sm).toFixed(3)})`;x.lineWidth=ps*.2+1.6*k;x.beginPath();x.moveTo(a[0],a[1]);const ma=ponto(R,at-s*l.c*(1-(j+.5)/S));x.lineTo(ma[0],ma[1]);x.lineTo(b[0],b[1]);x.stroke()}}
x.restore()}};
document.querySelectorAll('canvas[data-d]').forEach(cv=>palco(cv,cv.dataset.d==='padrao'?padrao:linhas));
}
