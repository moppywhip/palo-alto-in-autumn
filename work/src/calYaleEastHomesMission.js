// Yale east side. The two adjacent white houses share a line of
// round clay caps. On one it runs up a gable, on the other it sits
// on projecting rafter tails below a shallow stepped parapet.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {ash,apron,site} from './calAshPlan.js'
import {facet,square} from './willowApproachCraft.js'
import {arch,service,pane,downpipe} from './calAshMasonry.js'
import {yaleEdge,yaleCar} from './calYaleEastHomesWire.js'
import {casitaGarden,pergolaGarden} from './calYaleEastHomesPergola.js'

const linen=0xf6eedf,wash=0xeee6d5,sand=0xc4ae92,iron=0x3b3d36,umber=0x815539
const adobe=0xcd734c,tile=0xa95131,oak=0x744838,glass=0x70807c
const s=apron(),p=apron(),a=ash(null)
s.slab(-309.288,-303.841,-278.585,-269.103,0x836344,M.SOIL,.143)
s.slab(-309.216,-300.29,-277.803,-276.476,0x978375,M.GRAVEL,.151)
s.put(a,[-309.262,-276.244,-307.883,-276.234,-307.014,-277.221,-306.236,-276.983,-307.421,-275.327,-309.185,-275.381],.155,0x9f8371,M.GRAVEL)
s.slab(-307.001,-303.957,-275.488,-270.925,0xb87455,M.TILE,.312)
s.slab(-306.866,-304.102,-275.72,-275.423,0xa75735,M.BRICK,.227)
s.slab(-305.474,-301.64,-270.889,-269.968,0xc39074,M.TILE,.204)
s.slab(-302.763,-301.611,-270.999,-269.961,0xba7154,M.TILE,.319)
s.slab(-277.911,-274.586,-274.94,-269.443,0xbdafa1,M.AGGREGATE,.149)
s.put(a,[-311.48,-275.19,-310.67,-275.157,-310.61,-271.713,-311.511,-271.649],.137,0x855944,M.SOIL)
p.slab(-309.237,-303.72,-269.119,-262.767,0x84603f,M.SOIL,.148)
p.put(a,[-309.209,-262.851,-293.34,-262.622,-293.275,-259.794,
 -305.933,-259.964,-309.218,-259.93],.146,0xc5b398,M.AGGREGATE)
p.slab(-309.224,-303.801,-264.369,-263.47,0xb68768,M.BRICKWALK,.158)
p.slab(-305.178,-303.848,-264.381,-263.093,0xaf6a4c,M.BRICK,.264)
p.slab(-304.728,-303.805,-264.384,-263.094,0xbe7450,M.BRICK,.411)
p.slab(-290.278,-286.929,-267.786,-262.657,0xc5ae8c,M.AGGREGATE,.156)
const casita=f=>f.sub(-303.951,-273.347,pi/2)
const pergola=f=>f.sub(-303.934,-264.895,pi/2)
function spanTiles(q,l){
 const p=(s,t)=>[s*2.548*t,3.654-.788*t,.196]
 const r=rng(901)
 for(let s of [-1,1]){
  const roof=(x)=>3.607-.30934*x*s
  facet(q,square(s*1.278,-2.092,2.556,4.493),roof,tile,M.FRENCH_TILE,.098,umber)
  const nosing=t=>[s*2.557*t,3.64-.798*t,.163+s*.003]
  q.beam(nosing(.012),nosing(.998),.144,.16,sand,M.PLANK)
  if(l)for(let i=0;i<7;i++){
   const u=p(s,(i+.034)/7),v=p(s,(i+.956)/7)
   q.pipe(u,v,.105,tint(adobe,r.b(.84,1.16)),M.TILE,.115,l===2?9:6)
  }
  if(l===2)for(let i=0;i<9;i++){
   const y=2.643-.007*(i%3)
   q.box(s*2.307,y,-.084-.491*i,.521,.149,.109,umber,M.PLANK,29)
  }
  const tri=[q.p(0,2.799,0),q.p(2.352*s,2.799,0),q.p(0,3.564,0)]
  if(s<0)tri.reverse()
  q.b.tri(...tri,wash,M.STUCCO)
 }
 q.pipe([0,3.623,.181],[0,3.623,-4.368],.093,adobe,M.TILE,.105,8)
}
function windowBasket(q,l){
 const y=2.021,h=.517,x=.227,w=1.806
 q.box(x,1.489,.024,w,1.107,.086,umber,M.PLANK,29)
 q.front(x,1.481,.074,w-.088,1.045,l?0xc2b9a1:glass,M.BLINDS)
 const u=q.sub(x,.071,0,y)
 for(let i=0,n=l?16:8;i<n;i++){
  const point=t=>u.p(.903*cos(t),h*sin(t),0)
  u.b.tri(u.p(0,0,0),point(pi*i/n),point(pi*(i+1)/n),0x9f9b8a,M.BLINDS)
 }
 arch(q,x,y,.202,w,h,.185,wash,M.STUCCO,l?16:8,.111)
 for(let s of [-1,1])q.box(x+s*.956,1.47,.082,.109,1.097,.224,wash,M.STUCCO,13)
 q.box(x,.916,.141,2.091,.11,.329,sand,M.STONE)
 if(!l)return
 for(let t=-2;t<=2;t++){
  const u=x+t*.302,H=1.007+h*Math.sqrt(1-(t/3)**2)
  q.box(u,1.01+H*.5,.092,.041,H,.037,linen,M.PLANK,29)
 }
 q.box(x,y,.119,1.783,.06,.039,linen,M.PLANK,29)
 for(let i=-4;i<=4;i++){
  const X=x+i*.208,H=1.035+h*Math.sqrt(1-(i/4.36)**2)
  q.pole(X,.221,1.123,H-.189,.014,iron,M.IRON,.014,5)
  q.pipe([X,.916,.338],[X,1.161,.221],.016,iron,M.IRON,.012,5)
  if(l===2){
   const c=r=>[X+.054*cos(r),1.497+.137*sin(r),.227]
   for(let k=0;k<8;k++)q.pipe(c(pi*k/4),c(pi*(k+1)/4),.01,iron,M.IRON,.01,4,false)
  }
 }
 for(let Y of [1.116,1.651,1.929])q.box(x,Y,.233,1.856,.022,.024,iron,M.IRON)
}
function wallBox(f,u,U,v,V,h,color,cap=true,mask=31){
 const x=(u+U)/2,z=(v+V)/2
 f.box(x,h/2+.011,z,U-u,h-.022,V-v,color,M.STUCCO,mask)
 if(cap){
  f.flat(x,h+.009,z,U-u-.271,V-v-.293,0x90867c,M.ROOF)
  for(let s of [-1,1]){
   f.box(x,h+.095,z+s*(V-v-.134)/2,U-u+.016,.211,.152,color,M.STUCCO,31)
   f.box(x+s*(U-u-.134)/2,h+.094,z,.154,.222,V-v-.29,color,M.STUCCO,31)
  }
 }
}
function stucco(f,l){
 wallBox(f,-303.951,-299.716,-275.699,-270.995,2.799,wash,false,27)
 wallBox(f,-301.669,-299.708,-270.996,-269.549,2.906,linen)
 wallBox(f,-299.716,-288.476,-275.652,-269.589,3.164,wash)
 f.box(-294.152,4.072,-273.275,11.122,1.992,4.728,linen,M.STUCCO,31)
 wallBox(f,-288.474,-277.636,-275.612,-269.659,2.86,wash,false)
 const q=casita(f)
 spanTiles(q,l)
 windowBasket(q,l)
 const h=q.sub(.052,-4.238),k=f.sub(-283.021,-272.643,pi/2)
 for(let s of [-1,1]){
  for(let [j,w,d,m,n,c]of [[h,2.552,11.493,5.923,.327,0x7f675b],[k,3.213,11.102,3.631,.252,0x9e6f53]]){
   const z=j===h?-5.602:.036
   facet(j,square(s*w*.5,z,w,d),x=>m-x*s*n,c,M.ROOF,.097,umber)
   const t=j.sub(0,z+d/2-.151)
   const T=[t.p(0,m-w*n,0),t.p(s*(w-.161),m-w*n,0),t.p(0,m-.084,0)]
   if(s<0)T.reverse()
   j.b.tri(...T,wash,M.STUCCO)
  }
 }
 pane(h,l,.758,4.211,.024,.846,1.254,wash,glass,2,2,true)
 pane(h,l,-1.132,4.21,.022,1.232,1.241,linen,glass,2,2)
 h.box(.734,4.958,.122,1.156,.128,.378,tile,M.TILE)
 h.box(1.705,4.663,-7.578,.511,2.723,.632,linen,M.STUCCO,31)
 h.box(1.705,6.081,-7.578,.645,.125,.776,adobe,M.TILE)
 const d=q.sub(3.091,-2.274)
 service(d,l,0,.014,oak,1.019,2.499)
 if(l)for(let s of [-1,1]){
  const w=f.sub(-294.027,s<0?-275.639:-270.911,s<0?pi:0)
  for(let i of [-3.936,-1.601,.787,4.433])
   pane(w,l,i,4.013,.016,.891,1.222,linen,glass,1,2,Math.abs(i)>3)
 }
 if(!l)return
 for(let s of [-1,1]){
  const w=f.sub(-282.75,s<0?-275.612:-269.659,s<0?pi:0)
  for(let u of [-3.814,-.618,2.688])pane(w,l,u,1.586,.034,1.106,1.432,wash,glass,2,2,true)
 }
 const r=f.sub(-277.636,-272.559,-pi/2)
 pane(r,l,1.18,1.753,.037,2.037,1.314,wash,glass,2,3)
 service(r,l,-1.24,.022,umber)
 downpipe(q,l,-2.322,2.755,.103,sand)
}
// Full reveal beneath the arch. The undercroft stays shaded as
// one looks back at the yellow door from the driveway.
function yellowPorch(q,l){
 const x=1.498,r=.553,h=2.051
 const u=q.sub(x,.018),wallColor=0xf3ebd6
 const point=i=>u.p(r*cos(i),h+r*sin(i),.019)
 const n=l?15:9
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  u.b.quad(point(a),u.p(r*cos(a),2.821,.019),u.p(r*cos(b),2.821,.019),point(b),wallColor,M.STUCCO)
 }
 arch(u,0,h,.024,1.106,r,.923,linen,M.STUCCO,n,.052)
 for(let s of [-1,1]){
  u.box(s*.621,1.23,-.422,.133,1.64,.887,wallColor,M.STUCCO,13)
  u.box(s*.618,2.428,-.374,.128,.788,.781,wallColor,M.STUCCO,13)
 }
 u.box(0,1.511,-.874,1.237,2.241,.121,0x785b42,M.PLANK,29)
 u.box(.022,1.452,-.786,.943,2.062,.065,0xd5953c,M.PLANK,29)
 if(l){
  for(let s of [-1,1])for(let y of [.976,1.942])
   u.box(.022+s*.194,y,-.745,.322,.784,.02,0xecaf4c,M.PLANK,29)
  u.ball(.372,1.262,-.69,.054,0xad7335,M.METAL)
  u.box(-.398,1.962,-.722,.063,.203,.061,iron,M.METAL,29)
 }
 u.box(0,.251,-.349,1.133,.319,1.196,0xb56540,M.TILE,15)
}
function grille(q,l){
 const x=-.603,y=1.616
 for(let u of [-1,0,1]){
  const c=x+u*.864
  pane(q,l?1:0,c,y,.021,.859,1.512,linen,0xaba99c,2,2,true,.043)
  if(l){
   for(let i=-2;i<=2;i++)q.box(c+i*.15,y,.157,.019,1.574,.019,linen,M.IRON)
   for(let i=-1;i<=1;i++)q.box(c,y+.527*i,.173,.846,.023,.022,linen,M.IRON)
   if(l===2)for(let i=-2;i<=2;i++){
    const t=(a)=>[c+i*.15+.062*cos(a),y+.392+.117*sin(a),.198]
    for(let j=0;j<6;j++)q.pipe(t(pi*j/3),t(pi*(j+1)/3),.011,linen,M.IRON,.01,4,false)
   }
  }
 }
 q.box(x,.819,.078,2.794,.122,.261,linen,M.STONE)
}
function porch(f,l){
 const q=pergola(f)
 wallBox(f,-303.934,-301.779,-267.12,-264.051,3.242,linen,false)
 wallBox(f,-303.015,-301.778,-264.025,-262.667,3.238,linen,false)
 wallBox(f,-301.78,-290.968,-267.991,-262.687,3.073,wash)
 wallBox(f,-290.968,-290.045,-264.143,-262.733,2.631,linen,true,23)
 q.box(1.538,3.005,-.462,1.368,.566,.927,linen,M.STUCCO,29)
 q.box(2.182,1.474,-.466,.103,2.788,.91,wash,M.STUCCO,13)
 yellowPorch(q,l)
 grille(q,l)
 q.box(-.154,3.257,-.142,4.578,.308,.436,wash,M.STUCCO)
 q.box(-.157,3.435,-.14,4.675,.072,.538,linen,M.STUCCO)
 q.box(.354,3.577,-.101,1.592,.312,.376,linen,M.STUCCO)
 q.box(.354,3.748,-.101,1.684,.063,.511,wash,M.STUCCO)
 q.front(.351,3.588,.092,1.074,.196,0x7d6857,M.INSET)
 if(l)for(let i=-3;i<=3;i++)q.front(.351+i*.145,3.58,.1,.02,.195,linen,M.STUCCO)
 const roof=(x,z)=>3.329-.347*z
 facet(q,square(-.133,.253,4.366,.531),roof,adobe,M.TILE,.071,oak)
 if(l)for(let i=-11;i<12;i++){
  const u=-.126+i*.187
  q.pipe([u,3.324,-.016],[u,3.157,.545],.076,i%5===0?0xb75b3c:adobe,M.TILE,.091,l===2?8:6)
  if(i%2===1||i%2===-1)q.box(u,3.028,.273,.076,.122,.562,umber,M.PLANK)
 }
 if(!l)return
 const r=f.sub(-290.952,-265.644,-pi/2)
 pane(r,l,1.373,1.692,-.012,1.596,1.336,linen,glass,2,2,true)
 service(r,l,-.491,.02,oak)
 for(let s of [-1,1]){
  const w=f.sub(-296.517,s<0?-267.991:-262.687,s<0?pi:0)
  for(let i of [-3.927,-1.144,1.652,4.034]){
   pane(w,l,i,1.749,.019,.963,1.108,linen,glass,2,2,true)
   w.box(i,2.373,.054,1.036,.069,.211,linen,M.STUCCO)
  }
  downpipe(w,l,-5.143,2.919,.068,tint(wash,.766))
 }
}
function spanish(f,l,g){
 if(g){
  g.rect(f,-289.661,-272.634,24.037,6.143,.043)
  g.rect(casita(f),0,-2.15,4.701,4.302,.041)
 }else stucco(f,l)
 casitaGarden(f,l,g)
 yaleEdge(f,l,g)
}
function cream(f,l,g){
 if(g){
  g.rect(f,-296.373,-265.317,10.82,5.321,.039)
  g.rect(f,-302.856,-264.894,2.15,4.45,.046)
  g.rect(f,-290.538,-263.44,.959,1.55,.028)
 }else porch(f,l)
 pergolaGarden(f,l,g)
}
export const casitaHome={...site(44463,spanish,(f,g)=>spanish(f,0,g),s),extra:yaleCar}
export const porchHome=site(44464,cream,(f,g)=>cream(f,0,g),p)
