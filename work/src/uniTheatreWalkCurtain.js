// The Stanford's closed Austrian curtain is drawn up at ten regular
// gathers across the opening. Model the slack between them in two
// directions, so the rim of each fold catches the footlights as well
// as the rose-coloured light concealed by the hanging border.
import {M,TAU,pi,sin,cos,abs,max,min,hypot,clamp,tint,blend,rng} from './palette.js'
import {pic} from './atlas.js'
import {house} from './uniTheatreWalkHousePlan.js'
import {honey,bronze,gild,plaster,mould} from './uniTheatreWalkDecor.js'

const metal=M.METAL,stone=M.STUCCO,sides=[-1,1],wine=0x591326,red=0xb3212f
const drape=6.396,skirt=4.897,tip=1.231,edge=6.503
const {stage,face,column,span}=house
function velvet(q){
 // Project the first two harmonics of the gathers onto an indexed
 // strip. The slack disappears where two swag sections meet.
 const b=q.b,n=8,N=10*n,m=36,H=3*m,base=b.vi
 const height=9.508-stage
 b.space((N+1)*(H+1),N*H*6)
 const sample=(i,j)=>{
  const k=i/n,u=k%1,t=j/H,f=j/3,a=TAU*f
  const y=stage+.006+height*(t+.024*t*(1-t))
  const spread=sin(pi*u)**.796,slack=.287+.047*sin(f*.721+k*.193)+.014*sin(k*4.7-f*.416)
  const drop=spread*slack*clamp(t*9.21)
  const line=sin(5.13*k+f*.381)*.012+sin(k*1.242-f*.779)*.023
  const x=drape*(k*.2-1)+line*.474+.031*sin(8*k+.3*f)*spread
  const hem=y-(drop+.051*sin(f*.819+i*.091)*spread)
  const fold=.062*sin(a+.802)+.026*sin(a*2+.716)
  const z=.095+.165*spread+.063*cos(TAU*k)-fold*(.412+.704*spread)+line
  return [x,hem,z,spread]
 }
 for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){
  const [x,h,z,u]=sample(i,j)
  const [a,y,F]=sample(max(0,i-.455),j),[c,Y,G]=sample(min(N,i+.455),j)
  const [,v,w]=sample(i,j-.417),[,V,W]=sample(i,j+.417)
  const dy=(W-w)/(V-v)
  const nx=-((G-F)-dy*(Y-y))/(c-a),ny=-dy,k=1/hypot(nx,ny,1)
  const rim=[.552,.88,1.162][j%3],light=.689+.333*u
  const glow=.254+.222*cos(x*.431)+.069*sin(x*3.429+j*.249)
  const c0=blend(red,0xe03746,clamp(glow+.22*sin(h*1.133)))
  const col=tint(c0,rim*light*(.864+.161*clamp(drape-abs(x))))
  b.vert(q.p(x,h,z),[nx*k,ny*k,k],col,M.FABRIC,x*.47,h*.56,.921+.116*u)
  if(i&&j){
   const a=base+(j-1)*(N+1)+i-1
   b.idx(a,a+1,a+N+2);b.idx(a,a+N+2,a+N+1)
  }
 }
}

// Original woven border. Three branching palms alternate with narrow
// sprays of almond leaves and an eight-point star on a dusty blue field.
function tapestry(){
 return pic('221 proscenium palms',1408,576,(g,w,h)=>{
  const gold='#efca78',yellow='#ffe49c',shadow='#813727',pale='#ffdaa1'
  const sky='#466787',scarlet='#b43b33'
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x-w/2,y-h/2,w,h)}
  const line=(x,y,W,H,k,c)=>{
   g.strokeStyle=c;g.lineWidth=k;g.strokeRect(x-W/2,y-H/2,W,H)
  }
  const oval=(x,y,r,h,c,a=0)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,a,0,TAU);g.fill()
  }
  const star=(x,y,r)=>{
   g.save();g.translate(x,y)
   for(let t=0;t<8;t++){
    g.rotate(pi/4);oval(0,r*.565,r*.171,r*.477,t%2?pale:gold)
   }
   oval(0,0,r*.337,r*.337,shadow)
   oval(0,0,r*.217,r*.217,yellow)
   g.restore()
  }
  const stroke=(c,w)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()}
  const sprig=(x,y)=>{
   g.save();g.translate(x,y)
   g.beginPath();g.moveTo(0,73);g.lineTo(0,-83);stroke(gold,5)
   for(let s of sides){
    g.save();g.scale(s,1)
    for(let i=0;i<6;i++){
     const a=-49+i*24,u=i%2?22:16
     g.beginPath();g.moveTo(0,a+6);g.quadraticCurveTo(14,a+3,u,a-6);stroke(gold,2.4)
     oval(u-6,a-3,4,12,i%2?pale:gold,.79)
    }
    for(let a of [0,.461,.921]){
     g.save();g.translate(0,-61);g.rotate(a);oval(0,-18,4.5,16,gold);g.restore()
    }
    g.restore()
   }
   star(0,-61,12);star(0,78,10)
   g.restore()
  }
  const palm=(x,y,W,H)=>{
   g.save();g.translate(x,y);g.scale(W/228,H/248)
   rect(0,0,228,248,scarlet);line(0,0,221,241,6,shadow);line(0,0,214,234,2,gold)
   for(let s of sides){
    g.save();g.scale(s,1)
    // Scalloped hood behind the crown.
    g.beginPath();g.moveTo(0,-102)
    g.bezierCurveTo(36,-93,53,-94,59,-75)
    g.bezierCurveTo(93,-72,84,-49,92,-30)
    g.quadraticCurveTo(91,-14,75,-16);g.bezierCurveTo(60,-28,84,-36,87,-24)
    stroke(pale,3.8)
    g.beginPath();g.moveTo(93,-19);g.lineTo(93,71);g.quadraticCurveTo(77,66,77,98);g.lineTo(1,98)
    stroke(gold,2.2)
    g.beginPath();g.moveTo(0,-51);g.quadraticCurveTo(19,-12,13,84)
    g.lineTo(-1,92);g.fillStyle='#a96836';g.fill()
    for(let j=0;j<8;j++){
     const y=-29+j*13.4
     oval(j%2?9:4,y,3.6,6.8,j%2?gold:pale,.523)
    }
    for(let i=0;i<6;i++){
     const a=-83+10*i,r=30+8*i,H=10+4*i
     g.beginPath();g.moveTo(0,-32);g.quadraticCurveTo(r*.326,a-6,r,a+H)
     stroke('#e5b856',3.1)
     for(let j=1;j<7;j++){
      const t=j/7,u=1-t
      const x=r*(2*t*u*.326+t*t),y=-32*u*u+2*u*t*(a-6)+t*t*(a+H)
      oval(x,y+5,5.6,13.2,(j+i)%2?'#7d9852':'#678248',-1.047+.151*j)
     }
    }
    for(let i=0;i<4;i++){
     const y=72-i*13,u=45+i*6
     g.beginPath();g.moveTo(9,y+12);g.bezierCurveTo(17,y-8,38,y-27,u,y-15)
     stroke('#deac59',3)
     oval(u-14,y-16,4.7,14,'#93a157',.921)
    }
    star(82,86,7);star(12,84,6)
    g.restore()
   }
   star(0,-24,11)
   g.restore()
  }
  rect(w/2,h/2,w,h,sky)
  g.translate(w/2,0)
  for(let i=-14;i<=14;i++){
   const x=i*48
   star(x,71+abs(x)*.109,10)
  }
  palm(0,242,248,287)
  for(let s of sides){
   palm(s*397,264,218,257)
   for(let x of [208,602]){
    const y=x===208?248:271
    rect(s*x,y,102,243,scarlet);line(s*x,y,96,237,3,shadow)
    sprig(s*x,y)
   }
   for(let x of [141,276,529,672])for(let j=0;j<7;j++){
    star(s*x,122+j*41+x*.061,9)
   }
   star(s*603,461,25)
   for(let i=0;i<22;i++)star(s*14+i*s*30,399+.017*i,6)
   // A gilded fan at the hanging point of the centre cartouche.
   g.save();g.scale(s,1)
   for(let k=0;k<6;k++)oval(14+7*k,454-k*4,4.6,22,gold,.18*k+.636)
   g.restore()
  }
  star(0,458,17)
  const R=rng(204)
  for(let j=0;j<6433;j++){
   g.fillStyle=j%2?'#69372836':'#ffeeb832'
   g.fillRect(R.b(-w*.5,w*.5),R()*h,R.b(1,5),1.3)
  }
 })
}

function border(q){
 const uv=tapestry()
 const y=x=>13.231-.108*abs(x)
 const pt=(x,h,z=.662)=>q.p(x,h,z)
 const panel=(a,b,A,B)=>{
  const top=y(a),end=y(b)
  const U=x=>uv[0]+(.5+x/(2*edge))*(uv[2]-uv[0])
  const V=h=>uv[1]+(h-8.012)/5.319*(uv[3]-uv[1])
  const draw=(X,Y,Z)=>{
   q.b.tri(pt(...X),pt(...Y),pt(...Z),0xffe9c7,M.SIGN,[0,0,1],[X,Y,Z].flatMap(([x,h])=>[U(x),V(h)]))
  }
  draw([a,A],[b,B],[b,end]);draw([a,A],[b,end],[a,top])
  q.beam([a,A,.654],[b,B,.654],.169,.069,wine,M.FABRIC)
  q.beam([a,A+.024,.696],[b,B+.024,.696],.026,.019,gild,metal)
 }
 const clip=1.153
 for(let s of sides){
  const strip=(a,b,A,B=A)=>s>0?panel(a,b,A,B):panel(-b,-a,B,A)
  strip(skirt,edge,8.156)
  strip(tip,skirt,9.126)
  strip(clip,tip,8.638)
  for(let j=0;j<8;j++){
   const a=clip*j/8,b=clip*(j+1)/8
   const h=x=>8.312+.326*(x/clip)**2
   strip(a,b,h(a),h(b))
  }
  for(let [x,y,h]of [[tip,8.597,.594],[skirt,8.11,1.044],[edge,8.093,4.441]]){
   q.box(s*x,y+h/2,.654,.107,h+.028,.081,wine,M.FABRIC)
   q.front(s*x,y+h/2,.701,.023,h,honey,metal)
  }
  const w=(skirt-tip)/12
  for(let j=0;j<12;j++){
   const x=s*(tip+w*(j+.5)),h=j<4?.481:.425
   q.box(x,9.115-.5*h,.638,.153,h,.05,wine,M.FABRIC,17)
   q.front(x,9.115-.5*h,.674,.061,h-.028,0xe3c078,M.PLANK)
   q.front(x,9.115-.5*h,.677,.024,h-.026,0xbe8054,M.PLANK)
   q.box(x,9.094-h,.639,.103,.079,.067,bronze,metal,45)
  }
 }
}

function urn(p){
 const shape=[[0,.181],[.074,.214],[.116,.165],[.218,.141],[.516,.219],[.768,.243],
  [.867,.167],[.932,.092],[1.096,.137],[1.151,.184],[1.199,.167]]
 for(let i=1;i<shape.length;i++){
  const [a,r]=shape[i-1],[b,t]=shape[i]
  p.pole(0,0,a,b-a,r,i%3?0xb08a53:bronze,metal,t,13,i===10?'end':false)
 }
}
function moulding(q){
 const gold=0xcfa56b,ivory=0xf4dfba
 // Two raking bands of framed square panels are set under the final truss.
 for(let s of sides){
  const f=q.sub(s*column,.242)
  f.box(0,5.107,0,.934,8.205,.529,gold,stone,29)
  f.box(0,1.37,.013,1.004,.892,.583,0xcc985d,stone,29)
  f.box(0,8.969,.027,1.019,.537,.634,honey,stone,29)
  f.box(0,9.222,.049,1.072,.083,.665,gild,metal,29)
  for(let j=-4;j<=4;j++){
   const r=f.sub(j*.098,.268)
   r.front(0,5.25,.001,.037,6.84,0x704024,wood)
   r.front(-.023,5.25,.004,.015,6.84,0xf9ddb1,metal)
  }
  urn(f.sub(0,.063,0,9.251))
  const a=7.582*s
  q.beam([0,13.298,.557],[a,12.478,.557],.167,.568,ivory,stone)
  for(let [j,Y,H,K]of [[0,13.338,1.018,6],[1,14.592,1.079,7]]){
   const d=j?.323:.127
   const slope=j?.153:.108
   const p=(x,t,z)=>q.p(x,Y+t-slope*abs(x),z)
   const face=(x,X,b,t,z,c)=>q.b.quad(p(x,b,z),p(X,b,z),p(X,t,z),p(x,t,z),c,stone)
   face(min(0,a),max(0,a),-.021,H+.143,d,j?mould:ivory)
   for(let i=0;i<K;i++){
    const x=min(0,a)+(abs(a)/K)*i,X=x+abs(a)/K
    face(x+.073,X-.073,.061,H-.051,d+.014,j?honey:gold)
    face(x+.126,X-.126,.137,H-.125,d+.02,j?0xb4875e:0xf9e0bd)
   }
   q.beam([0,Y+H+.038,d],[a,Y+H+.038-slope*abs(a),d],.116,.214,j?honey:gold,stone)
  }
  for(let j=0;j<5;j++){
   const step=j*.116
   q.box(s*(7.578-step/2),12.158+step,.199,.417+step,.124,.489,ivory,stone,61)
  }
 }
}
const wood=M.PLANK

export function proscenium(f){
 const q=f.sub(0,-face)
 q.box(0,7.107,-.372,15.372,14.439,.503,plaster,stone)
 q.front(0,5.081,-.018,span*2+.236,9.012,0x47101d,M.FABRIC)
 velvet(q)
 border(q)
 moulding(q)
}
