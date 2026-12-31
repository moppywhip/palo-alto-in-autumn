// Addison Avenue. The city parcel wraps five ranges of classrooms,
// including the covered walks in between. Leave both courts open.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {schoolRoof,schoolDoors,lights,roundLight,cream,ivory,sand,spruce,bronze} from './addisonFacade.js'

const half=pi/2,frame=0x797968,glass=0x496161,lintel=0xf0e5ce
const downspout=0x696451,ash=0xb8b2a2,metal=0x7b8270,door=0xb59c85
export const terrace=.57
const classrooms=[
 // Centre, rotation, width at gable, run, wall height, ridge,
 // bays per side, direction of the cloister, position of doors.
 [735.073,736.248,0,12.473,37.789,3.761,7.123,6,1,1],
 [766.38,727.086,half,12.801,34.883,3.246,6.551,6,1,2],
 [759.874,753.419,0,15.494,31.636,3.361,6.96,5,-1,1],
 [795.828,738.18,0,11.037,22.596,3.956,7.052,4,-1,0],
 [786.416,758.911,half,12.742,37.601,3.342,6.56,6,1,1]
]
const annex=[825.6,746.036,half,13.246,28.491,2.945,6.181,5,1,2]

// The crown above each original window row is very shallow. Form
// the underside too, so the reveal works from the walk under the canopy.
function header(f,l,width,top,spring){
 const h=.261,d=.184,r=width/2,n=l===2?12:l?8:5
 const P=(j,z,Y)=>{
  const t=2*j/n-1
  return f.p(r*t,Y??spring+h*(1-t*t),z)
 }
 for(let i=0;i<n;i++){
  f.b.quad(P(i,d),P(i+1,d),P(i+1,d,top),P(i,d,top),lintel,M.STUCCO)
  f.b.quad(P(i,.012),P(i+1,.012),P(i+1,d),P(i,d),sand,M.STUCCO)
 }
}
function singleEntry(q,x,y,l){
 q.box(x,y+1.094,.079,.957,2.188,.133,frame,M.METAL,13)
 q.front(x,y+1.078,.153,.885,2.134,door,M.METAL)
 q.front(x-.152,y+1.426,.164,.257,1.053,spruce,M.GLASS)
 if(!l)return
 q.front(x,y+.089,.17,.87,.143,0x8c8170,M.METAL)
 q.pole(x+.29,.211,y+.826,.31,.023,bronze,M.CHROME,.023,6)
 q.box(x+.302,y+1.023,.21,.108,.052,.087,frame,M.METAL)
 q.box(x+.618,y+1.477,.033,.162,.221,.047,0x477173,M.METAL)
}

function classroom(q,l,index,s,d,run,count,H,base,firstDoor){
 const row=q.sub(s*d,0,-s*half)
 const walk=classrooms[index]?.[8]===s
 const entry=i=>walk&&(i+firstDoor)%2===1||!walk&&index!==3&&(i+firstDoor)%3===0
 const step=2*run/count,bay=step-.394
 const spring=Math.min(H-.548,base+2.292)
 for(let i=0;i<count;i++){
  const p=row.sub((i+.5)*step-run,0)
  const isDoor=entry(i)
  const low=Math.max(.145,base),win=Math.min(3.164,bay-(isDoor?1.635:.512)),sash=isDoor?.616:0
  if(index===2&&s===1){
   // The central range has a much steeper roof with the taller
   // recessed end lights visible above the connecting walk.
   lights(p,l,0,base+.523,.053,bay-1.432,1.718,4,3,frame,glass)
  }else{
   header(p,l,bay,H,spring)
   const sill=low+(index===5?.46:.592)
   lights(p,l,sash,sill,.029,win,spring+.021-sill,2,3,frame,glass)
   if(isDoor){
    const x=sash-win/2-.693
    if(walk&&i%2===0){
     singleEntry(p,x,base,l)
     lights(p,l,x-.815,low+.082,.032,.562,2.082,1,1,frame,glass)
    }else singleEntry(p,x,base,l)
   }
   if(l===2){
    // Dusty horizontal blinds show in some of the old metal sashes.
    const n=(i*17+index*7+s+12)%5
    if(n<3){
     for(let k=0;k<=4+n*3;k++)for(const t of [-1,1])
      p.front(sash+t*win/4,spring-.141-k*.064,.061,win/2-.113,.034,0xb9b291,M.METAL)
    }
    const u=-bay/2-.097
    p.box(u,1.626,.081,.044,2.86,.049,0xe2d4b9,M.STUCCO)
   }
  }
  if(l&&i%3===1){
   p.pole(bay/2+.176,.216,.193,H-.176,.049,downspout,M.METAL,.05,6)
   p.pipe([bay/2+.176,H,.216],[bay/2+.176,H+.079,.447],.051,downspout,M.METAL)
  }
  p.box(bay/2+.187,(H+.088)*.5,.098,.377,H-.088,.201,cream,M.STUCCO,13)
 }
 row.box(-run+.117,(H+.074)*.5,.08,.239,H-.074,.184,cream,M.STUCCO,13)
 row.box(0,H-.104,.136,run*2+.044,.191,.21,0xe0d3be,M.STUCCO,47)
}
function endWall(q,l,W,index,s){
 // Blind ventilation lunettes at the ends of the wings.
 const high=index===5?4.467:5.044
 const w=index===4||index===1?1.534:1.262
 q.box(0,high,.021,w+.193,.69,.092,sand,M.STUCCO)
 q.front(0,high,.079,w,.545,frame,M.METAL)
 if(l)for(let j=-3;j<=3;j++)q.front(0,high+j*.068,.095,w-.051,.034,0xafa58d,M.METAL)
 if(index===0&&s===-1||index===2&&s===1){
  roundLight(q,l,0,.614,3.02,3.771,4,4.56,.348)
  for(const k of [-1,1])lights(q,l,k*3.687,.918,.071,2.044,2.107,2,3,frame,glass)
 }else if(index===1&&s===1){
  // Painted tiles face the original Addison entrance.
  q.box(-.966,1.768,.07,5.254,1.507,.115,frame,M.METAL)
  sign(q,-.966,1.768,.14,5.155,1.412,tileArt(),0xffffff)
 }else if(index===5&&s===-1){
  for(const u of [-3.023,0,3.023])lights(q,l,u,.694,.035,2.233,1.76,2,3,frame,glass)
 }else if(!(index===4&&s===1)){
  const x=Math.min(3.741,W*.53)
  schoolDoors(q,l,-x,.169,.071,1.751,door)
  lights(q,l,x,.766,.051,1.996,1.25,2,2,frame,glass)
 }
}
function tileArt(){
 // Individual painted tiles, fired in a palette of blues and earths.
 // The designs are original. Only the size and arrangement follow the photo.
 return pic('Addison ceramic garden',635,178,(p,w,h)=>{
  const rand=rng(1956),cols=18
  const band=['#ce6031','#89adbc','#285f87','#f1c46a','#849653','#ddd1af','#d98869','#47746d','#5d6395']
  p.fillStyle='#ab9b87'
  p.fillRect(0,0,w,h)
  for(let i=0;i<cols;i++)for(let j=0;j<5;j++){
   p.save()
   p.translate((i+.5)*w/cols,(j+.5)*h/5)
   p.fillStyle=rand.pick(band)
   p.fillRect(-17,-17,34,34)
   p.rotate(rand.b(-.282,.28))
   const dot=(x,y,r,c)=>{
    p.beginPath()
    p.fillStyle=c
    p.arc(x,y,r,0,2*pi)
    p.fill()
   }
   p.fillStyle=rand.pick(['#486341','#5f482e'])
   p.fillRect(-1.26,0,2.692,16)
   for(let a=0;a<7;a++){
    dot(7.566,-4,4.22,band[(j+2*i)%band.length])
    p.rotate(2*pi/7)
   }
   dot(0,0,6.341,rand.pick(['#e8b94f','#cc6240','#f8ead7','#4f5330']))
   p.restore()
  }
 })
}

// The south end of the eastern annex is visible above the play hill.
// The low entrance roof sits below a cross gable with a round vent.
function annexEntry(q,l){
 const at=(x,y,z)=>q.p(x,y,z)
 for(const s of [-1,1]){
  const W=s*4.346
  q.b.quad(at(W,3.143,.302),at(W,3.143,-4.167),
   at(0,5.943,-4.167),at(0,5.943,.302),0xb25d39,127,[s*.542,.84,0],[0,0,19,15])
  q.beam([W,3.086,.338],[0,5.884,.338],.142,.174,0x804527,M.PLANK)
  q.box(s*3.891,1.563,.141,.392,3.003,.373,cream,M.STUCCO,15)
  q.box(s*3.616,1.475,1.585,.244,2.69,.197,ivory,M.STUCCO,15)
  for(let j=0;j<2;j++){
   const t=q.sub(s*(6.641+j*4.818),0)
   header(t,l,4.472,2.931,2.397)
   if(j===0){
    lights(t,l,.741*s,.639,.049,1.758,1.748,2,3,frame,glass)
    lights(t,l,-.876*s,.64,.05,1.207,1.745,1,3,frame,glass)
   }else t.front(0,1.288,.062,4.36,2.355,0xe0d6b9,M.STUCCO)
   t.box(s*2.39,1.516,.105,.324,2.841,.184,cream,M.STUCCO,15)
  }
 }
 q.b.tri(at(-4.346,3.051,.211),at(4.346,3.051,.211),at(0,5.824,.211),cream,M.STUCCO)
 q.box(0,2.929,.115,8.462,.513,.247,cream,M.STUCCO,15)
 q.disk(0,4.369,.257,.556,.556,ivory,M.STUCCO,22)
 q.disk(0,4.369,.28,.455,.455,0x34291c,M.IRON,24)
 q.b.quad(at(-4.292,2.844,1.912),at(4.292,2.844,1.912),at(4.292,3.464,.128),at(-4.292,3.464,.128),0xb6613c,127,[0,.945,.327],[0,0,38,6])
 q.box(0,2.757,1.891,8.598,.181,.104,metal,M.METAL)
 q.box(0,2.703,.971,8.389,.124,1.887,sand,M.STUCCO,47)
 schoolDoors(q,l,0,.164,.081,2.051,door)
 for(const s of [-1,1])lights(q,l,s*2.089,.519,.069,1.878,1.83,2,3,frame,glass)
}

function wing(b,l,rec,index,g){
 const [x,z,a,w,d,y,h,n,,door]=rec,q=new Frame(b,x,z,a)
 if(g){g.rect(q,0,0,w,d,.164);return}
 schoolRoof(q,l,w,d,y,h,0,index===5?.341:.423)
 for(const side of [-1,1]){
  const base=index===4&&side===1?terrace:.164
  if(index===5&&side===1)annexEntry(q.sub(w/2,0,-half),l)
  else classroom(q,l,index,side,w/2,d/2,n,y,base,door)
  endWall(q.sub(0,side*d/2,side===1?0:pi),l,w/2,index,side)
 }
}
export function ranges(b,_,l,g=null){
 for(const [i,rec]of classrooms.entries())wing(b,l,rec,i,g)
 const f=new Frame(b,726.321,719.84)
 if(g){g.rect(f,0,0,5.105,5.086,.083);return}
 f.box(0,1.48,0,5.105,2.789,5.086,cream,M.STUCCO,15)
 f.box(0,2.919,0,5.424,.217,5.337,ash,M.METAL)
 schoolDoors(f.sub(0,-2.543,pi),l,0,.157,.052,1.772,door)
 lights(f.sub(-2.552,0,half),l,0,1,.055,2.28,1.406,2,2,frame)
}
export function rangesWalls(g){ranges(null,null,0,g)}
export function eastWing(b,r,l,g=null){
 wing(b,l,annex,5,g)
 const f=new Frame(b,825.932,738.134)
 if(g){
  for(const s of [-1,1])g.post(f,s*3.616-.332,16.11,.144)
  g.rect(f,0,0,6.092,9.836,.089)
  return
 }
 schoolRoof(f,l,6.092,9.836,3.277,4.934,0,.344,cream,14)
 schoolDoors(f.sub(0,-4.918,pi),l,0,.163,.074,1.874,door)
 for(const s of [-1,1]){
  const p=f.sub(s*3.046,0,-s*half)
  lights(p,l,0,.74,.051,3.556,1.696,3,3,frame)
 }
}
export function eastWalls(g){eastWing(null,null,0,g)}
