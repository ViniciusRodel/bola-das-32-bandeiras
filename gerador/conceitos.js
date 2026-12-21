const cont=(g,f,fn)=>{const c=mk(T),x=c.getContext('2d');x.translate(T/2,T/2);x.scale(S,S);x.lineCap=x.lineJoin='round';fn(x);return c};
// ===== base e adesivo (Bola Tabela)
const tabLinha=()=>atlas((g,f)=>{const a=analisa(g,f);return pixels((x,y,o)=>{const s=borda(g,x,y),l=1-ss(.012,.022,a.di[o]/S),e=1-ss(.008,.016,Math.abs(s-.075)),k=s>.075?Math.max(l,e):e;return[lerp(250,120,k),lerp(250,132,k),lerp(248,160,k)]})},'#fafaf8');
const tabCor=()=>atlas((g,f)=>{const v=px(flat(f));return pixels((x,y,o)=>{const s=borda(g,x,y),k=ss(.09,.1,s),q=o*4,sh=s<.055?1-.0*s:1,b=s>.05?255:250;return[lerp(b,v[q],k)*sh,lerp(b,v[q+1],k)*sh,lerp(s>.05?255:248,v[q+2],k)*sh]})},'#fafaf8');
// ===== Costura Viva
const viva=()=>{const FL=F.map((_,i)=>{const n=1360;return{n,d:px(flat(i,n))}});
 const smp=(f,x,y)=>{const{n,d}=FL[f],k=n/2.12,X=cl(Math.round(n/2+x*k),0,n-1),Y=cl(Math.round(n/2-y*k),0,n-1),o=(Y*n+X)*4;return[d[o],d[o+1],d[o+2]]};
 const A=.21,K=1,SH=.45;
 return atlas((g,f,i)=>{const E=g.poly.map((p,e)=>{const q=g.poly[(e+1)%g.n],h=Math.hypot(q[0]-p[0],q[1]-p[1])/2;return{m:[(p[0]+q[0])/2,(p[1]+q[1])/2],t:[(q[0]-p[0])/2/h,(q[1]-p[1])/2/h],h}});
  const ev=(x,y)=>{let bs=9,e=0;for(let k=0;k<g.n;k++){const q=E[k],s=g.ap-(x*q.m[0]+y*q.m[1])/g.ap;if(s<bs){bs=s;e=k}}
   const q=E[e],s=bs/q.h,t=((x-q.m[0])*q.t[0]+(y-q.m[1])*q.t[1])/q.h;
   const tt=t+SH*s,W=ss(1,.72,Math.abs(tt)),b=A*2*W*Math.sin(K*Math.PI*tt),dv=s-b;let c;
   if(dv<0){const[k,j]=g.viz[e],h=gomos[k],p=h.poly[j],r=h.poly[(j+1)%h.n],u=(1-tt)/2;c=smp(ORD[k],lerp(p[0],r[0],u)*.93,lerp(p[1],r[1],u)*.93)}
   else{const w=.07*ss(0,.5,bs);c=smp(f,x+.4*w*Math.sin(y*5),y+w*Math.sin(x*4.2+i))}
   let sh=1;if(dv>0&&b>.02)sh=lerp(.62,1,ss(.0,.13,dv));
   const ln=1-ss(.018,.034,Math.abs(dv));const on=W>.02?ln*ss(.0,.12,W):0;
   return[lerp(c[0]*sh,255,on),lerp(c[1]*sh,252,on),lerp(c[2]*sh,244,on)]};
  return pixels((x,y)=>{const a=.25/S,p=ev(x-a,y-a),q=ev(x+a,y-a),r=ev(x-a,y+a),s=ev(x+a,y+a);return[0,1,2].map(k=>(p[k]+q[k]+r[k]+s[k])/4)})},'#fff')};
// ===== Feito à Mão  (devolve cor ou relevo)
const TEC=(()=>{const r=[];const fr=gomos.map((g,i)=>[g.c[2]+g.c[1]*.2,i]).sort((a,b)=>b[0]-a[0]).map(q=>q[1]),n=[0,0,0,0];fr.forEach(i=>{const u=[0,0,0,0];gomos[i].viz.forEach(([k])=>r[k]!=null&&u[r[k]]++);let b=0,bs=99;for(let t=0;t<4;t++){const s=u[t]*3+n[t]+((t+i)%4)*.1;if(s<bs){bs=s;b=t}}r[i]=b;n[b]++});return r})();
const mao=rel=>atlas((g,f,i)=>{const a=analisa(g,f),t=T,m=a.m,tec=TEC[i];
 const cls=(x,y)=>m[cl(Math.round(T/2-y*S),0,t-1)*t+cl(Math.round(T/2+x*S),0,t-1)];
 const out=(c,h)=>rel?[h*255,h*255,h*255]:c.map(v=>cl(v,0,255));
 return pixels((x,y,o)=>{const k=m[o],c=a.pal[k],d=a.d[o]/S,di=a.di[o]/S,s=borda(g,x,y);
  if(tec==0){ // bordado
   if(s<.07){const w=.5+.5*Math.sin((x+y)*150)*Math.sin((x-y)*150),p=Math.abs(s-.035)<.013&&((Math.atan2(y,x)*18)%1+1)%1<.62;return out(p?[210,60,70]:[236,226,205].map(v=>v*(.86+.14*w)),p?.8:.25+.12*w)}
   const an=[.35,-.5,1.25,.05,-1.1,.8][k%6]+.12*Math.sin(x*2+y),u=x*Math.cos(an)+y*Math.sin(an),v=-x*Math.sin(an)+y*Math.cos(an),w=.026,r=Math.floor(v/w),q=v/w-r,pr=Math.sqrt(Math.max(0,1-(2*q-1)**2)),L=.34,uu=u/L+hash(r,k)*7,z=uu-Math.floor(uu),en=ss(0,.05,z)*ss(1,.95,z);
   if(di<.034&&s>.08){const q2=((x*Math.cos(1)+y*Math.sin(1))/.05%1+1)%1,p2=Math.sqrt(Math.max(0,1-(di/.034)**2)),b=.72+.34*p2*(.6+.4*Math.abs(Math.sin(q2*Math.PI)));return out([246,236,214].map(v=>v*b),.55+.45*p2)}
   const b=(.6+.45*pr)*(.8+.2*en)*(.93+.14*hash(r,3));return out(c.map(v=>(v*.92+14)*b),.25+.5*pr*en)}
  if(tec==1){ // mosaico
   const cs=.125,gx=Math.floor(x/cs),gy=Math.floor(y/cs);let b1=9,b2=9,id=0;for(let q=-2;q<3;q++)for(let r=-2;r<3;r++){const X=gx+q,Y=gy+r,px=(X+.5+(hash(X+i,Y)-.5)*.62)*cs,py=(Y+.5+(hash(Y,X+9+i)-.5)*.62)*cs,D=Math.hypot(px-x,py-y);if(D<b1){b2=b1;b1=D;id=X*31+Y*57}else if(D<b2)b2=D}
   const e=Math.min((b2-b1)*.6,di,Math.max(0,s-.02)),j=ss(.009,.016,e),bv=ss(.01,.034,e),tn=.84+.3*hash(id,2);const gr=[222,214,198];return out(c.map((v,q)=>lerp(gr[q]*.9,(v*.93+16)*tn*(.9+.1*bv)+(hash(id,7)>.8?16:0),j)),.15+.7*bv*(.85+.15*hash(id,5)))}
  if(tec==2){ // xilogravura
   const pp=[247,236,212];if(s<.055)return out(pp,.5);
   const gr=vn(x*5+i,y*26)*.6+vn(x*2+i*3,y*7)*1.1,li=.5+.5*Math.sin((a.d[o]/S)*78+gr*3.2),w=lerp(.2,.46,ss(.02,.5,d));let ink=di<.016?0:ss(w-.12,w+.02,1-li*.999+.2*(d<.06));const lum=c[0]*.3+c[1]*.59+c[2]*.11;
   if(lum>215){ink=di<.018?1:(1-ss(.055,.1,li))*.8;return out(pp.map((v,q)=>lerp(v,[58,40,48][q],ink)),.5+.2*ink)}
   if(di<.016)return out(pp,.4);const fl=vn(x*60,y*60)>.84?.25:0;return out(pp.map((v,q)=>lerp(v,c[q]*.86+6,cl(ink-fl))),.35+.3*ink)}
  // tecelagem
  const cs=.05,u=x/cs,v=y/cs,X=Math.floor(u),Y=Math.floor(v),fu=u-X,fv=v-Y,ov=(X+Y)%2==0,kk=cls((X+.5)*cs,(Y+.5)*cs),cc=a.pal[kk];
  const pr=ov?Math.sin(fv*Math.PI)**.6*(.62+.38*Math.sin(fu*Math.PI)):Math.sin(fu*Math.PI)**.6*(.62+.38*Math.sin(fv*Math.PI)),fib=.94+.12*hash(Math.floor((ov?fv:fu)*6),X*3+Y*7),tn=.9+.18*hash(ov?Y:X,ov?1:2);
  if(s<.075){const z=((X+Y)%4+4)%4<2;return out((z?[36,28,44]:[250,238,214]).map(q=>q*(.55+.5*pr)*fib),.2+.6*pr)}
  return out(cc.map(q=>(q*.92+12)*(.5+.56*pr)*fib*tn),.2+.6*pr)})},rel?'#808080':'#ddd');
const url=(c,q=.86)=>c.toDataURL('image/webp',q);
