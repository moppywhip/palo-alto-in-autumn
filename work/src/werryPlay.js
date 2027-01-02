// The two low timber landings, slope of the western walk-up and height
// of the freestanding swing rail follow the cluster of laser returns on
// the southern half of the bed. The slat profile and fixings are inferred.
import {M,pi,sin,cos,tint} from './palette.js'
import {chute,exit,spruce,swings} from './playEquipment.js'

const fir=0x986644,cap=0xbaa078,bolt=0x857e6d,forest=0x285338
const top=1.53,rise=2.84
function post(q,x,z,l){
 q.box(x,rise/2,z,.153,rise,.155,fir,M.PLANK)
 q.box(x,rise+.019,z,.17,.046,.17,cap,M.PLANK)
 if(l>1)for(const y of [.197,top-.089,rise-.19])
  q.pipe([x,y,z-.085],[x,y,z+.085],.017,bolt,M.METAL,.017,7)
}
function safety(q,l){
 for(const y of [top+.113,top+.921])
  q.box(0,y,0,1.372,.092,.107,fir,M.PLANK)
 if(l)for(let j=-4;j<=4;j++)
  q.box(j*.141,top+.515,0,.095,.733,.067,tint(fir,.92+.1*cos(j*2.44)),M.PLANK)
 else q.box(0,top+.514,0,1.21,.733,.063,fir,M.PLANK)
}
function climb(q,l,g){
 const run=3.51,width=.996
 if(g){g.rect(q,0,.681+run/2,width+.105,run);return}
 const at=(x,t,y=0)=>[x,top+(.083-top)*t+y,.68+run*t]
 for(const s of [-1,1]){
  const x=s*width*.5
  q.beam(at(x,0,-.082),at(x,1,-.082),.187,.091,0x71472e,M.PLANK)
  for(const t of [0,.52,1])q.pipe(at(x,t),at(x,t,.72),.033,forest,M.METAL)
  q.pipe(at(x,0,.724),at(x,1,.724),.037,forest,M.METAL)
 }
 q.beam(at(0,0,-.056),at(0,1,-.056),.103,width-.071,0x83583e,M.PLANK)
 if(l)for(let j=0;j<12;j++){
  const t=(j+.54)/12
  q.beam(at(0,t-.028,.017),at(0,t+.028,.017),.038,width-.08,forest,M.PLA)
  q.beam(at(0,t-.01,.045),at(0,t+.01,.045),.04,width-.12,0x426342,M.PLA)
 }
}
function handle(q){
 for(const s of [-1,1]){
  q.pipe([.441*s,top+.122,.62],[.441*s,top+.814,.62],.028,forest,M.METAL)
  let last=[.441*s,top+.814,.62]
  for(let k=1;k<=6;k++){
   const a=k*pi/12,p=[.441*s*cos(a),top+.814+.386*sin(a),.62]
   q.pipe(last,p,.028,forest,M.METAL)
   last=p
  }
 }
}
function tower(q,l,g){
 if(g)g.rect(q,0,0,2.906,1.541)
 else{
  for(let x of [-1.377,0,1.377])for(const z of [-.68,.68])post(q,x,z,l)
  for(let z of [-.587,.587])q.box(0,top-.133,z,2.84,.172,.103,0x724833,M.PLANK)
  if(l)for(let j=-9;j<=9;j++)q.box(.144*j,top-.044,0,.136,.086,1.274,cap,M.PLANK)
  else q.box(0,top-.044,0,2.73,.086,1.264,cap,M.PLANK)
  safety(q.sub(.689,-.682),l)
  safety(q.sub(-.689,-.682),l)
  safety(q.sub(-.689,.682),l)
  safety(q.sub(1.376,0,pi/2),l)
 }
 climb(q.sub(-.689,0,pi/2),l,g)
 const slide=q.sub(.689,0)
 if(g){
  for(let j=0;j<8;j++){
   const [x,z]=exit(j/7,true)
   g.post(slide,x,z,.364)
  }
 }else{
  handle(slide)
  chute(slide,l,top,true,spruce)
 }
}
function perimeter(f,w,h){
 const lip=(q,s)=>q.box(0,.028,0,s,.144,.178,0xb1a592,M.CONCRETE)
 for(const s of [-1,1]){
  lip(f.sub(0,h*s),w*2-2)
  if(s>0)lip(f.sub(w,0,pi/2),h*2-2)
  else for(const [a,b] of [[1-h,-3.18],[-1.42,h-1]])lip(f.sub(-w,(a+b)/2,pi/2),b-a)
  for(const t of [-1,1]){
   const p=a=>[s*(w-1+cos(a)),.028,t*(h-1+sin(a))]
   for(let k=0;k<5;k++)
    f.beam(p(k*pi/10),p((k+1)*pi/10),.144,.178,0xb1a592,M.CONCRETE)
  }
 }
}
export function werryPlay(f,l,g,{width,length}){
 if(!g)perimeter(f,width/2,length/2)
 tower(f.sub(-3.88,1.924,-.006),l,g)
 swings(f.sub(2.94,2.763,pi/2),l,g,2,1.964)
}
