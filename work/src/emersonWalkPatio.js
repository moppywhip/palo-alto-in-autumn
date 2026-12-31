// Small objects seen through the timber gate beside 181 Addison.
import {M,pi,TAU,cos,sin,tint} from './palette.js'
import {wood} from './porchFrame.js'
import {sign} from './atlas.js'

const teal=0x156461,bottle=0x153f3e,brass=0xa3834a,ink=0x282b29
const enamel=0xe7e2cd,metal=0x45504b,rose=0x745146

function parasol(f,l){
 const y=2.076,panels=8,d=TAU/panels
 const middle=[0,y+.356,0]
 const edge=a=>[1.192*cos(a),y,1.192*sin(a)]
 f.pole(0,0,.017,y+.343,.022,brass,M.METAL)
 f.pole(0,0,.004,.058,.215,bottle,M.METAL,.157,12)
 f.ball(0,y+.354,0,.071,bottle,M.METAL,.047,.071)
 for(let i=0;i<panels;i++){
  const a=i*d,b=a+d,c=i%2?teal:0x175954
  const p=edge(a),q=edge(b),top=f.p(...middle)
  f.b.tri(top,f.p(...q),f.p(...p),c,M.FABRIC)
  const under=([x,y,z])=>f.p(x,y-.012,z)
  f.b.tri(under(middle),under(p),under(q),tint(c,.689),M.FABRIC)
  const point=(t,h=0,shift=1)=>[(p[0]*(1-t)+q[0]*t)*shift,y-h,(p[2]*(1-t)+q[2]*t)*shift]
  const n=l===2?14:l?7:3,drop=t=>.092+.206*Math.sqrt(Math.max(0,4*t*(1-t)))
  for(let j=0;j<n;j++){
   const u=j/n,v=(j+1)/n
   const p0=point(u,drop(u)),p1=point(v,drop(v))
   f.b.quad(f.p(...point(u)),f.p(...point(v)),f.p(...p1),f.p(...p0),tint(c,.813),M.FABRIC)
   if(!l)continue
   f.pipe(p0,p1,.008,bottle,M.FABRIC,.008,5,false)
   if(l===2){
    for(const t of [u,(u+v)/2]){
     const h=drop(t)
     f.b.quad(f.p(...point(t,h)),f.p(...point(t+.011,h)),
      f.p(...point(t+.009,h+.124,1.005)),f.p(...point(t-.001,h+.129,1.004)),bottle,M.FABRIC)
    }
   }
  }
  if(l){
   f.pipe([0,y+.34,0],p,.013,metal,M.METAL,.011,5,false)
   f.pipe([0,y-.207,0],[p[0]*.536,y+.148,p[2]*.536],.009,brass,M.METAL,.011,5,false)
  }
 }
}

function chair(f,l){
 const c=0x344441
 for(let s of [-1,1]){
  for(let t of [-1,1])f.pipe([s*.218,.021,t*.195],[s*.18,.442,t*.167],.019,c,M.METAL)
  f.pipe([s*.194,.419,-.161],[s*.211,.964,-.234],.018,c,M.METAL)
  f.pipe([s*.194,.631,-.196],[s*.198,.624,.161],.017,c,M.METAL)
  f.pipe([s*.198,.625,.163],[s*.201,.421,.197],.017,c,M.METAL)
 }
 f.box(0,.429,0,.442,.047,.438,0x375856,M.METAL)
 f.pipe([-.211,.961,-.234],[.211,.961,-.234],.018,c,M.METAL)
 if(!l)return
 for(let j of [-1,0,1])for(let s of [-1,1]){
  const a=Math.max(-.193,.12*j-.138),b=Math.min(.193,.12*j+.138)
  const x=.12*j
  f.pipe([a,.779+s*(a-x),-.21-.129*s*(a-x)],[b,.779+s*(b-x),-.21-.129*s*(b-x)],.009,c,M.METAL,.009,5)
 }
}

export function patio(f,l){
 parasol(f,l)
 f.pole(0,0,.738,.04,.421,bottle,M.METAL,.427,16)
 f.pole(0,0,.771,.011,.407,0x869a8b,M.GLASS,.407,16)
 for(let i=0;i<4;i++)f.sub(0,0,i*pi/2).pipe([0,.01,.267],[0,.752,.202],.022,metal,M.METAL)
 if(!l)return
 chair(f.sub(.141,.628,pi+.171),l)
 chair(f.sub(-.696,-.021,-pi*.47),l)
 f.pole(.196,.116,.78,.114,.049,0xedece5,M.STONE,.056)
 f.pole(.193,.117,.893,.006,.046,rose,M.MATTE)
}

// The small wheels, twin hand grips and red diagonal frame behind
// the gate appear to belong to a folding walker.
export function walker(q,l){
 const red=0x9f2a23,steel=0x95968c
 q.box(0,.554,.042,.477,.054,.284,ink,M.PLA)
 q.box(0,.441,.039,.432,.171,.237,0x26362f,M.FABRIC)
 for(let s of [-1,1]){
  const x=.265*s
  for(let t of [-1,1]){
   const z=.294*t,wheel=q.sub(x,z,-s*pi/2)
   wheel.pipe([0,.089,-.022],[0,.089,.022],.089,ink,M.PLA,.089,l===2?12:8)
   wheel.disk(0,.089,.024,.067,.067,steel,M.METAL,10)
   wheel.disk(0,.089,.026,.042,.042,metal,M.METAL,9)
   wheel.disk(0,.089,.028,.017,.017,steel,M.METAL,8)
   wheel.pipe([0,.091,-.033],[0,.186,-.033],.013,metal,M.METAL)
   wheel.pipe([0,.181,-.033],[0,.181,0],.013,metal,M.METAL)
  }
  q.pipe([x,.176,-.294],[x,.564,.121],.017,red,M.METAL)
  q.pipe([x,.175,.294],[x,.708,-.151],.018,red,M.METAL)
  q.pipe([x,.706,-.151],[x,.939,-.156],.013,steel,M.METAL)
  q.pipe([x,.943,-.154],[x,.943,-.314],.021,ink,M.PLA)
  q.pipe([x,.562,.144],[x,.764,.161],.014,ink,M.METAL)
  if(l===2){
   q.pipe([x,.934,-.167],[x,.866,-.214],.009,ink,M.PLA)
   q.pipe([x,.866,-.214],[x,.867,-.307],.009,ink,M.PLA)
   q.pipe([x,.941,-.156],[x+.02*s,.818,-.089],.005,ink,M.PLA)
   q.pipe([x+.02*s,.818,-.089],[x,.454,-.015],.005,ink,M.PLA)
   q.pipe([x,.454,-.015],[x,.184,-.297],.005,ink,M.PLA)
   q.pipe([s*.251,.282,-.149],[0,.411,.031],.01,metal,M.METAL)
   q.ball(x,.45,.05,.029,metal,M.METAL,.028,.028,6)
  }
 }
 q.pipe([-.274,.766,.164],[.274,.766,.164],.026,ink,M.FABRIC)
 for(let s of [-1,1])q.pipe([-.264,.544,s*.111],[.264,.544,s*.111],.014,red,M.METAL)
}

export function mailbox(f,l){
 const bronze=0x674737,clay=0x886657
 f.box(0,1.143,.106,.425,.206,.149,bronze,M.METAL)
 f.beam([-.226,1.268,.105],[.226,1.268,.105],.023,.203,0x503e35,M.METAL)
 f.box(0,1.214,.187,.427,.031,.027,ink,M.METAL)
 sign(f,0,1.382,.035,.341,.133,'948',0x2c211b,'Serif',660,7)
 if(!l)return
 f.box(0,1.14,.189,.159,.066,.019,0x3d3129,M.METAL)
 f.disk(0,1.14,.201,.085,.024,brass,M.METAL,10)
 f.box(0,1.101,.221,.126,.013,.027,brass,M.METAL)
 for(let s of [-1,1]){
  f.box(s*.056,1.115,.207,.012,.036,.036,brass,M.METAL)
  for(let t of [-1,1])f.disk(s*.182,1.13+t*.051,.185,.011,.011,clay,M.METAL,6)
 }
 // Brass tap below the letterbox and a garden hose coiled to its left.
 f.pipe([0,.741,.017],[0,.741,.181],.022,brass,M.METAL)
 f.pipe([0,.741,.182],[0,.681,.202],.024,brass,M.METAL)
 f.pole(0,.11,.734,.048,.013,brass,M.METAL)
 for(let a=0;a<pi;a+=pi/3)f.sub(0,.11,a).pipe([-.042,.786,0],[.042,.786,0],.009,0x627e64,M.METAL)
 if(l===2){
  const hose=0x3f5a46
  f.box(-.421,.848,.079,.107,.062,.158,0x4a4737,M.METAL)
  for(let i=0;i<34;i++){
   const p=j=>[-.429+.151*cos(j*.56),.589+.275*sin(j*.56),.053+.0028*j]
   f.pipe(p(i),p(i+1),.011,hose,M.PLA,.011,6,false)
  }
  f.pipe([0,.681,.202],[-.059,.39,.156],.012,hose,M.PLA)
  f.pipe([-.059,.39,.156],[-.281,.341,.113],.012,hose,M.PLA)
  f.pipe([-.281,.341,.113],[-.277,.602,.094],.012,hose,M.PLA)
 }
}

export function arbor(f,l){
 // White arched shelter for the small garden memorial. The arbour
 // stands on the grass, in front of the hedge beneath the trees.
 const lead=0x7c9594
 f.box(0,.168,0,1.176,.113,.961,0xbab2a4,M.STONE)
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   const x=.485*s,z=.347*t
   wood(f,x,.967,z,.071,1.617,.088,enamel)
   wood(f,x,.307,z,.115,.165,.113,0xbbbcae)
   wood(f,x,1.787,z,.137,.119,.149,enamel)
  }
  wood(f,s*.486,1.766,0,.078,.083,.824,enamel)
  if(l)for(let j=0;j<4;j++)wood(f,.485*s,.624+.253*j,0,.046,.038,.724,0xc3c9b1)
 }
 for(let s of [-1,1]){
  for(let j=0;j<12;j++){
   const p=i=>[.486*cos(i*pi/12),1.799+.452*sin(i*pi/12),s*.347]
   f.beam(p(j),p(j+1),.063,.088,enamel,M.PLANK)
   if(l&&j%2===1)wood(f,p(j)[0],p(j)[1],0,.082,.081,.963,0xe1dcc5)
  }
 }
 wood(f,0,.596,0,1.055,.093,.817,enamel)
 wood(f,0,.368,-.043,.778,.062,.424,enamel)
 for(let x of [-.212,.212]){
  f.box(x,.394,.117,.316,.216,.087,0x504538,M.METAL)
  if(l)f.front(x,.411,.164,.256,.104,0xc0a679,M.METAL)
 }
 f.box(0,.686,0,.453,.077,.316,0x8a8378,M.STONE)
 f.pole(0,0,.708,.114,.153,lead,M.METAL,.143,10)
 // A simple original garden figure on the low plinth.
 f.pole(0,0,.811,.357,.163,lead,M.METAL,.082,9)
 f.pole(0,0,1.158,.169,.089,0x77918a,M.METAL,.108,9)
 f.ball(0,1.337,0,.122,lead,M.METAL,.064,.071)
 f.pole(0,0,1.359,.089,.032,lead,M.METAL)
 f.ball(.01,1.483,.015,.069,0x8c9e95,M.METAL,.085,.071)
 if(l)for(let s of [-1,1]){
  f.pipe([s*.079,1.331,0],[s*.132,1.191,.046],.033,lead,M.METAL)
  f.pipe([s*.132,1.191,.046],[s*.008,1.271,.132],.027,lead,M.METAL)
  f.ball(s*.018,1.278,.132,.024,0x96a89f,M.METAL)
 }
}
