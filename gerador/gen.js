const {gomos,ATLAS,COL,T,S}=BOLA;const TAU=Math.PI*2;
const C={r:'#e0202b',b:'#1746b0',lb:'#6cb8ee',g:'#0c9a4c',y:'#ffcf1a',w:'#ffffff',k:'#16141a',o:'#ff8420',dr:'#c4122f',nb:'#0b2a6b'};
const mk=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// ---- bandeiras: caixa x[-1.06,1.06], y[-1,1], y para baixo
const R=(c,f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const V3=(c,a,b,d,p=.36)=>{R(c,a,-2,-2,4,4);R(c,b,-p,-2,4,4);R(c,d,p,-2,4,4)};
const H=(c,...l)=>{let y=-1;const t=l.reduce((s,q)=>s+q[1],0);l.forEach((q,i)=>{const h=q[1]/t*1.8;R(c,q[0],-2,i?y:-2,4,4);y=(i?y:-.9)+h})};
const disc=(c,f,x,y,r)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const poly=(c,f,p)=>{c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const star=(c,f,x,y,r,a=0)=>poly(c,f,[...Array(10)].map((_,i)=>{const t=a-Math.PI/2+i*Math.PI/5,q=i%2?r*.382:r;return[x+q*Math.cos(t),y+q*Math.sin(t)]}));
const cruz=(c,f,x,y,w)=>{R(c,f,x-w/2,-2,w,4);R(c,f,-2,y-w/2,4,w)};
const sol=(c,x,y,r)=>{poly(c,C.y,[...Array(32)].map((_,i)=>{const t=i*TAU/32,q=i%2?r*.62:r;return[x+q*Math.cos(t),y+q*Math.sin(t)]}));disc(c,'#f5a800',x,y,r*.5)};
const folha=new Path2D("m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z");
const F=[
 c=>{R(c,C.g,-2,-2,4,4);poly(c,C.y,[[-.9,0],[0,-.7],[.9,0],[0,.7]]);disc(c,C.b,0,0,.37);c.save();c.beginPath();c.arc(0,0,.37,0,TAU);c.clip();c.strokeStyle='#fff';c.lineWidth=.075;c.beginPath();c.arc(-.12,.72,.78,0,TAU);c.stroke();[[-.2,.1],[.02,.13],[.16,.2],[-.06,.25],[.2,.05],[.12,-.2]].forEach(q=>star(c,'#fff',...q,.045));c.restore()},
 c=>{R(c,C.w,-2,-2,4,4);disc(c,'#d3122f',0,0,.52)},
 c=>V3(c,C.b,C.w,C.r),
 c=>H(c,[C.k,1],[C.r,1],[C.y,1]),
 c=>{R(c,'#1668b8',-2,-2,4,4);cruz(c,C.y,-.22,0,.32)},
 c=>V3(c,C.g,C.w,C.g),
 c=>{R(c,C.g,-2,-2,4,4);poly(c,C.k,[[-2,-1.75],[0,0],[-2,1.75]]);poly(c,C.k,[[2,-1.75],[0,0],[2,1.75]]);c.strokeStyle=C.y;c.lineWidth=.27;c.beginPath();c.moveTo(-2,-1.75);c.lineTo(2,1.75);c.moveTo(2,-1.75);c.lineTo(-2,1.75);c.stroke()},
 c=>{H(c,[C.lb,1],[C.w,1.05],[C.lb,1]);sol(c,0,0,.27)},
 c=>{R(c,C.w,-2,-2,4,4);for(let i=0;i<13;i+=2)R(c,C.r,-2,-.94+i*.145,4,.145);R(c,C.nb,-2,-2,2.12,2.075);for(let r=0;r<7;r++)for(let k=0;k<(r%2?5:6);k++)star(c,'#fff',-.88+k*.17+(r%2?.085:0),-.82+r*.135,.055)},
 c=>{V3(c,C.r,C.w,C.r,.56);c.save();c.scale(.00026,.00026);c.fillStyle=C.r;c.fill(folha);c.restore()},
 c=>{R(c,C.w,-2,-2,4,4);c.save();c.rotate(.588);disc(c,C.b,0,0,.4);c.fillStyle=C.r;c.beginPath();c.arc(0,0,.4,Math.PI,0);c.arc(.2,0,.2,0,Math.PI);c.arc(-.2,0,.2,0,Math.PI,true);c.fill();c.restore();
  [[-1,-1,[1,1,1]],[1,-1,[0,1,0]],[-1,1,[1,0,1]],[1,1,[0,0,0]]].forEach(([sx,sy,l])=>{c.save();c.translate(sx*.55,sy*.42);c.rotate(Math.atan2(sy*.42,sx*.55)+Math.PI/2);l.forEach((s,i)=>{const y=-.1+i*.1;s?R(c,C.k,-.15,y-.033,.3,.066):(R(c,C.k,-.15,y-.033,.135,.066),R(c,C.k,.015,y-.033,.135,.066))});c.restore()})},
 c=>{R(c,C.r,-2,-2,4,2);R(c,C.b,-2,0,4,2);const Y=(f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineJoin='miter';c.beginPath();c.moveTo(-1.9,-1.55);c.lineTo(-.15,0);c.lineTo(-1.9,1.55);c.moveTo(-.2,0);c.lineTo(2,0);c.stroke()};Y('#fff',.62);Y(C.g,.38);poly(c,C.y,[[-2,-1.3],[-.52,0],[-2,1.3]]);poly(c,C.k,[[-2,-1.12],[-.68,0],[-2,1.12]])},
 c=>{R(c,C.w,-2,-2,4,4);cruz(c,'#d3122f',0,0,.36)},
 c=>{R(c,C.r,-2,-2,4,4);R(c,C.w,-.2,-.6,.4,1.2);R(c,C.w,-.6,-.2,1.2,.4)},
 c=>V3(c,'#0a9150',C.w,C.r),
 c=>V3(c,C.k,C.y,C.r),
 c=>H(c,[C.r,1],[C.w,1],[C.b,1]),
 c=>{R(c,C.dr,-2,-2,4,4);cruz(c,C.w,-.22,0,.28)},
 c=>{R(c,C.r,-2,-2,4,4);cruz(c,C.w,-.22,0,.46);cruz(c,C.nb,-.22,0,.23)},
 c=>H(c,[C.y,2],[C.b,1],[C.r,1]),
 c=>{R(c,C.w,-2,-2,4,2);R(c,C.r,-2,0,4,2);R(c,C.b,-2,-2,1.9,2);star(c,'#fff',-.45,-.42,.25)},
 c=>{R(c,C.w,-2,-2,4,4);for(let i=0;i<4;i++)R(c,C.b,-2,-.7+i*.4,4,.2);R(c,C.w,-2,-2,2.02,2.1);sol(c,-.43,-.36,.36)},
 c=>{R(c,C.dr,-2,-2,4,4);c.strokeStyle='#0b7a3e';c.lineWidth=.085;c.lineJoin='miter';c.beginPath();for(let i=0;i<5;i++){const t=-Math.PI/2+i*2*TAU/5;c[i?'lineTo':'moveTo'](.52*Math.cos(t),.52*Math.sin(t))}c.closePath();c.stroke()},
 c=>{V3(c,C.g,C.y,C.r);star(c,C.g,0,0,.3)},
 c=>{H(c,[C.r,1],[C.y,1],[C.g,1]);star(c,C.k,0,0,.3)},
 c=>{V3(c,C.g,C.r,C.y);star(c,C.y,0,0,.3)},
 c=>V3(c,C.o,C.w,C.g),
 c=>{R(c,'#1f6fd6',-2,-2,4,2);R(c,C.y,-2,0,4,2)},
 c=>{R(c,C.w,-2,-2,4,2);R(c,C.r,-2,0,4,2);poly(c,C.b,[[-2,-1.75],[0,0],[-2,1.75]])},
 c=>{R(c,'#de2010',-2,-2,4,4);star(c,C.y,-.32,-.18,.36);[[.2,-.55,.3],[.42,-.28,.7],[.42,.04,0],[.2,.3,.4]].forEach(q=>star(c,C.y,q[0],q[1],.13,q[2]))},
 c=>{const A='#0f3d9a';R(c,A,-2,-2,4,4);c.save();c.beginPath();c.rect(-1.06,-.9,1.06,.86);c.clip();c.translate(-.5,-.47);const D=(f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(-1,-.77);c.lineTo(1,.77);c.moveTo(1,-.77);c.lineTo(-1,.77);c.stroke()};D('#fff',.17);D(C.r,.065);R(c,'#fff',-1,-.13,2,.26);R(c,'#fff',-.13,-1,.26,2);R(c,C.r,-1,-.075,2,.15);R(c,C.r,-.075,-1,.15,2);c.restore();const s7=(x,y,r)=>poly(c,'#fff',[...Array(14)].map((_,i)=>{const t=-Math.PI/2+i*Math.PI/7,q=i%2?r*.48:r;return[x+q*Math.cos(t),y+q*Math.sin(t)]}));s7(-.42,.4,.22);s7(.48,-.6,.1);s7(.26,-.14,.1);s7(.7,-.22,.1);s7(.48,.42,.1);star(c,'#fff',.6,.08,.055)},
 c=>{R(c,C.w,-2,-2,4,2);R(c,C.r,-2,0,4,2)}];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const flat=(i,t=T)=>{const c=mk(t),x=c.getContext('2d',{willReadFrequently:true});x.translate(t/2,t/2);x.scale(t/2/1.06,t/2/1.06);F[i](x);return c};
const px=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
// classes de cor por pixel, limpas
function classes(cv){const t=cv.width,d=px(cv),cnt={};for(let i=0;i<d.length;i+=4){const k=d[i]<<16|d[i+1]<<8|d[i+2];cnt[k]=(cnt[k]||0)+1}
 const pal=Object.entries(cnt).filter(e=>e[1]>t*t*.0009).sort((a,b)=>b[1]-a[1]).slice(0,8).map(e=>[e[0]>>16,e[0]>>8&255,e[0]&255]);
 let m=new Uint8Array(t*t);for(let i=0;i<m.length;i++){let b=0,bd=1e9;pal.forEach((p,k)=>{const q=(p[0]-d[i*4])**2+(p[1]-d[i*4+1])**2+(p[2]-d[i*4+2])**2;if(q<bd){bd=q;b=k}});m[i]=b}
 for(let it=0;it<2;it++){const n=m.slice();for(let y=1;y<t-1;y++)for(let x=1;x<t-1;x++){const o=y*t+x,h=[0,0,0,0,0,0,0,0];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)h[m[o+a*t+b]]++;if(h[m[o]]<5)n[o]=h.indexOf(Math.max(...h))}m=n}
 return{m,pal,t}}
// distância euclidiana (Felzenszwalb) até sementes
function edt(seed,t){const INF=1e9,g=new Float32Array(t*t),f=new Float64Array(t),v=new Int32Array(t),z=new Float64Array(t+1);for(let i=0;i<g.length;i++)g[i]=seed[i]?0:INF;
 const L=(get,set)=>{for(let q=0;q<t;q++)f[q]=get(q);let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<t;q++){let s;do{s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k])}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<t;q++){while(z[k+1]<q)k++;set(q,(q-v[k])**2+f[v[k]])}};
 for(let x=0;x<t;x++)L(q=>g[q*t+x],(q,a)=>g[q*t+x]=a);for(let y=0;y<t;y++)L(q=>g[y*t+q],(q,a)=>g[y*t+q]=a);for(let i=0;i<g.length;i++)g[i]=Math.sqrt(g[i]);return g}
// distância assinada até a borda do gomo (dentro > 0), unidades de R
const borda=(g,x,y)=>{let s=9;for(let e=0;e<g.n;e++){const p=g.poly[e],q=g.poly[(e+1)%g.n],nx=(p[0]+q[0])/2/g.ap,ny=(p[1]+q[1])/2/g.ap;s=Math.min(s,g.ap-(x*nx+y*ny))}return s};
const analisa=(g,f)=>{const cv=flat(f),k=classes(cv),t=T,seed=new Uint8Array(t*t),sin=new Uint8Array(t*t);
 for(let y=0;y<t;y++)for(let x=0;x<t;x++){const o=y*t+x;let e=0;if(x&&k.m[o]!=k.m[o-1]||y&&k.m[o]!=k.m[o-t])e=1;sin[o]=e;seed[o]=e||borda(g,(x-t/2)/S,-(y-t/2)/S)<.0?1:0}
 return{...k,cv,d:edt(seed,t),di:edt(sin,t)}};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hash=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b)};
const contorno=(x,g,k=1)=>{x.beginPath();g.poly.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0]*k,-p[1]*k));x.closePath()};
const atlas=(desenha,bg)=>{const a=mk(ATLAS),x=a.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,ATLAS,ATLAS);gomos.forEach((g,i)=>{const c=desenha(g,ORD[i],i);x.drawImage(c,(i%COL)*682+1,(i/COL|0)*682+1)});return a};
const pixels=fn=>{const c=mk(T),x=c.getContext('2d'),I=x.createImageData(T,T),d=I.data;for(let y=0;y<T;y++)for(let q=0;q<T;q++){const o=(y*T+q)*4,r=fn((q-T/2+.5)/S,-(y-T/2+.5)/S,y*T+q);d[o]=r[0];d[o+1]=r[1];d[o+2]=r[2];d[o+3]=255}x.putImageData(I,0,0);return c};
let ORD=BOLA.ordem;
// ---- distribuição
function distribui(){const t=64,fam=(r,g,b)=>{const M=Math.max(r,g,b),m=Math.min(r,g,b);if(M<60)return 0;if(M-m<40)return 1;if(r==M)return g>170?2:g>110?3:4;if(g==M)return 5;return r>90?7:6};
 const G=F.map((_,i)=>{const d=px(flat(i,t)),m=[];for(let o=0;o<d.length;o+=4)m.push(fam(d[o],d[o+1],d[o+2]));return m});
 const at=(f,x,y)=>G[f][cl(Math.round(t/2-y*t/2.12),0,t-1)*t+cl(Math.round(t/2+x*t/2.12),0,t-1)];
 const pts=gomos.map(g=>g.poly.map((p,e)=>{const q=g.poly[(e+1)%g.n];return[...Array(10)].map((_,k)=>{const u=(k+.5)/10;return[lerp(p[0],q[0],u)*.95,lerp(p[1],q[1],u)*.95]})}));
 const cam=BOLA.norm([0,.2,1]),fr=gomos.map((g,i)=>[i,BOLA.dot(g.c,cam)]).sort((a,b)=>b[1]-a[1]).map(q=>q[0]),pos=[];fr.forEach((g,r)=>pos[g]=r);
 const hx=new Set([0,7,8,9,10,11,18,20,21,29,30]);
 const cost=o=>{let c=0;gomos.forEach((g,i)=>{g.viz.forEach(([k,f],e)=>{if(k<i)return;let s=0;pts[i][e].forEach((p,q)=>{const r=pts[k][f][9-q];if(at(o[i],...p)==at(o[k],...r))s++});c+=(s/10)**2*2});if(g.n==5&&hx.has(o[i]))c+=4;if([0,1,2,3,8,14,16,30].includes(o[i]))c+=Math.max(0,pos[i]-8)*1.2;if(o[i]==0)c+=pos[i]*3});return c};
 let o=[...Array(32).keys()],b=cost(o),best=o.slice(),bb=b,sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 for(let i=0;i<60000;i++){const Tt=3*(1-i/60000)**2+.01,a=rnd()*32|0,q=rnd()*32|0;[o[a],o[q]]=[o[q],o[a]];const n=cost(o);if(n<b||rnd()<Math.exp((b-n)/Tt)){b=n;if(n<bb){bb=n;best=o.slice()}}else[o[a],o[q]]=[o[q],o[a]]}
 return{best,bb,frente:fr.slice(0,11).map(i=>BOLA.paises[best[i]]+(gomos[i].n==5?'(5)':''))}}
