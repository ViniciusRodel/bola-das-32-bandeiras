// Geometria da bola (32 gomos), lista de países e distribuição. Usado pela página e pelo gerador de texturas.
const BOLA=(()=>{
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 norm=a=>mul(a,1/Math.hypot(...a));
const P=(1+Math.sqrt(5))/2;let V=[];
for(const a of[-1,1])for(const b of[-P,P]){V.push([0,a,b],[a,b,0],[b,0,a])}
// gira para um hexágono ficar quase de frente
const f0=norm(add(add([0,1,P],[0,-1,P]),[P,0,1])),tgt=norm([-.16,.1,1]);
const ax=norm(cross(f0,tgt)),an=Math.acos(dot(f0,tgt));
const rot=(v,k,t)=>add(add(mul(v,Math.cos(t)),mul(cross(k,v),Math.sin(t))),mul(k,dot(k,v)*(1-Math.cos(t))));
V=V.map(v=>rot(rot(v,ax,an),tgt,.32));
const adj=(a,b)=>Math.abs(Math.hypot(...sub(a,b))-2)<.01;
const third=(i,j)=>norm(add(mul(V[i],2),V[j]));
const gomos=[];
V.forEach((v,i)=>gomos.push({n:5,c:norm(v),pts:V.map((w,j)=>j).filter(j=>j!=i&&adj(v,V[j])).map(j=>third(i,j))}));
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++)if(adj(V[i],V[j])&&adj(V[j],V[k])&&adj(V[i],V[k]))
 gomos.push({n:6,c:norm(add(add(V[i],V[j]),V[k])),pts:[[i,j],[j,i],[j,k],[k,j],[k,i],[i,k]].map(q=>third(...q))});
gomos.forEach(g=>{
 g.up=norm(sub([0,1,0],mul(g.c,g.c[1])));g.rt=cross(g.up,g.c);
 const pl=p=>{const q=mul(p,1/dot(p,g.c));return[dot(q,g.rt),dot(q,g.up)]};
 g.poly=g.pts.map(pl).sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));
 g.R=Math.hypot(...g.poly[0]);g.poly=g.poly.map(p=>mul(p,1/g.R));g.ap=Math.cos(Math.PI/g.n);
 g.dir=(x,y)=>norm(add(g.c,add(mul(g.rt,x*g.R),mul(g.up,y*g.R))));
});
// vizinho de cada aresta
gomos.forEach((g,i)=>{g.viz=g.poly.map((p,e)=>{const q=g.poly[(e+1)%g.n],m=g.dir((p[0]+q[0])/2,(p[1]+q[1])/2);
 let b=-1,bd=9;gomos.forEach((h,k)=>{if(k==i)return;h.poly.forEach((a,f)=>{const c=h.poly[(f+1)%h.n],d=Math.hypot(...sub(m,h.dir((a[0]+c[0])/2,(a[1]+c[1])/2)));if(d<bd){bd=d;b=[k,f]}})});return b})});
const ATLAS=4096,COL=6,T=680,S=T/2/1.06;
const uv=(i,x,y)=>[((i%COL)*682+1+T/2+x*S)/ATLAS,1-(((i/COL|0)*682+1+T/2-y*S)/ATLAS)];
const paises=['Brasil','Japão','França','Alemanha','Suécia','Nigéria','Jamaica','Argentina','Estados Unidos','Canadá','Coreia do Sul','África do Sul','Inglaterra','Suíça','Itália','Bélgica','Países Baixos','Dinamarca','Noruega','Colômbia','Chile','Uruguai','Marrocos','Senegal','Gana','Camarões','Costa do Marfim','Ucrânia','Tchéquia','China','Austrália','Polônia'];
const marcos=['Cristo Redentor','Monte Fuji e pagode','Torre Eiffel','Portão de Brandemburgo','cavalo de Dalarna','Zuma Rock','praia caribenha','Obelisco de Buenos Aires','Estátua da Liberdade','CN Tower','portão de palácio','Table Mountain','Big Ben','Matterhorn','Coliseu','casas de Bruges','moinho e tulipas','porto de Nyhavn','navio viking','palmas do Vale de Cocora','moais da Ilha de Páscoa','farol','portal em arco','baobá','Arco da Independência','Monte Camarões','elefante','girassóis','torre da Ponte Carlos','Grande Muralha','Ópera de Sydney','castelo de tijolos'];
const sabores=['coxinha e brigadeiro','sushi','croissant','pretzel','pão de canela','arroz jollof','patty','alfajor','hambúrguer','panquecas com maple','bibimbap','linguiça boerewors','chá','fondue','pizza','waffle','queijo gouda','smørrebrød','salmão','café','completo','mate','tajine','peixe com arroz','cacau','camarão','abacaxi','borscht','koláče','pãezinhos no vapor','pavlova','pierogi'];
const ordem=[17,28,12,3,26,15,22,31,27,2,13,1,25,7,5,4,18,29,10,11,20,23,30,16,0,6,24,9,21,8,14,19]; // ordem[gomo] = país
return{gomos,uv,paises,marcos,sabores,ordem,ATLAS,COL,T,S,dot,norm,cross,sub,add,mul}})();
if(typeof module!=='undefined')module.exports=BOLA;
