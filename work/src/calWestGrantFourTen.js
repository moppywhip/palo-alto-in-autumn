// Four Ten Sheridan. The two wings turn back around the pool. The
// projecting loggias, recessed middle bays and two taller stair shafts
// follow the offsets in the county roof outline.
import {M,pi,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,panel,sash} from './calBirchJoinery.js'
import {span,ring} from './willowApproachCraft.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {yard} from './calGrantSouthPaving.js'
import {landings,stairs} from './calWestGrantFourTenSteps.js'
import {terrain,rearParking} from './calWestGrantFourTenDrive.js'

const C=-70.685,roof=12.837,cream=0xe5d6b7,plaster=0xd3bf9d,white=0xeadabf
const edge=0x704940,steel=0x433836,bronze=0x514239,reveal=0x342d2b
const glassBlock=0x395888,lintel=0x99705e
// Walk outwards along the street side of a wing, then back toward
// the short rear balcony and along the inside edge of the court.
const half=[
 [1.495,291.415],[1.495,292.387],[4.783,292.387],[4.783,290.649],
 [10.572,290.649],[10.572,291.155],[13.966,291.155],[13.966,287.864],
 [20.584,287.864],[20.584,288.502],[23.654,288.502],[23.654,287.796],
 [27.051,287.796],[27.051,291.155],[30.964,291.155],[30.964,290.491],
 [34.465,290.491],[34.465,281.959],[35.593,281.959],[35.593,278.519],
 [34.465,278.519],[34.465,277.78],[31.057,277.78],[31.057,274.912],
 [30.45,274.912],[30.45,267.816],[27.831,267.816],[27.831,265.62],
 [28.762,265.62],[28.762,258.452],[27.586,258.452],[27.586,257.339],
 [21.446,257.339],[21.446,258.257],[11.767,258.257],[11.767,262.721],
 [12.368,262.721],[12.368,265.342],[11.793,265.342],[11.793,268.494],
 [12.306,268.494],[12.306,271.502],[10.873,271.502],[10.873,272.569],
 [3.089,272.569],[3.089,272.057]
]
const levels=[1.577,4.363,7.149,9.935]
function stacked(q,l,w,n,seed,rail=false){
 const stride=w/n
 for(let [i,y]of levels.entries())for(let j=0;j<n;j++){
  const x=stride*(j+.5-n/2),r=(seed+i*3+j*5)%7,b=y+.564,h=y+2.111
  const a=stride-(n===1?.795:.493),p=q.sub(x,.017)
  p.front(0,(b+h)/2,0,a+.137,h-b+.149,reveal,M.METAL)
  p.front(0,(b+h)/2,.007,a,h-b,[0x4c5957,0x3e4a48,0x4c504b][r%3],M.WINDOW)
  if(!l)continue
  const slat=r===0||r===4
  const bottom=slat?b:b+(h-b)*[.21,.86,.48,.917,.6,.044,.732][r]
  const c=[0xd3c4a8,0xc1ae93,0x90907d,0xe1d1af][r%4]
  p.front(0,(h+bottom)*.5,.012,a-.046,h-bottom,c,slat?M.BLINDS:M.FABRIC)
  if(l===2)glass(p,0,a-.038,b,h,.042,.399)
  p.box(0,b-.036,.076,a+.195,.094,.197,steel,M.METAL,61)
  for(let t of [-1,1]){
   p.box(t*(a/2+.011),(b+h)*.5,.058,.047,h-b,.087,bronze,M.METAL,13)
  }
  p.box((r===5?-.197:0)*a,(b+h)*.5,.06,.042,h-b,.089,steel,M.METAL,13)
  if(rail&&l>1){
   for(let v of [.081,.358])p.pipe([-a/2,b+v,.228],[a/2,b+v,.228],.019,bronze,M.METAL,.019,5)
   for(let s of [-.487,.487])p.pipe([s*a,b+.023,.068],[s*a,b+.36,.229],.023,steel,M.METAL,.023,6)
  }
 }
}
function balcony(q,l,w,seed){
 const d=1.973,sill=1.617,h=roof
 // A real opening through the façade, with a sliding door in shade.
 const x=w*.5
 q.front(0,(sill+h)/2,-d,w,h-sill,0xa9987c,M.STUCCO)
 panel(q,-x-.001,x+.001,-.013,sill,0,plaster)
 for(let s of [-1,1]){
  panel(q,s*x-(s>0?.43:0),s*x+(s<0?.43:0),sill,h,0,cream)
  const r=q.sub((x-.43)*s,-d*.5,pi*.5*s)
  r.front(0,(sill+h)/2,0,d,h-sill,plaster,M.STUCCO)
 }
 for(let [i,y]of levels.entries()){
  const base=i===0?sill:y,top=i===3?h:y+2.786
  panel(q,-x+.43,x-.43,base,base+.724,0,cream)
  panel(q,-x+.43,x-.43,top-.207,top,0,cream)
  const a=w-.862
  q.box(0,base+.771,-.047,a,.25,.205,edge,M.PLANK,53)
  q.box(0,base+.93,-.048,a,.063,.237,lintel,M.PLANK,63)
  q.box(0,base+.45,-d*.526,a,.546,d*.887,0xae8c72,M.STUCCO,16)
  if(!l)continue
  const z=.044-d
  q.front(0,base+1.121,z,a-.215,2.225,(i+seed)%3?0x384140:0x585245,M.WINDOW)
  q.box(.112,base+1.143,z+.022,.069,2.128,.063,bronze,M.METAL,1)
  if(l===2)q.front(-.343*a,base+1.149,z+.028,a*.181,2.001,0xc6b397,M.BLINDS)
  q.box(0,top-.119,-d*.502,a,.073,d*.981,plaster,M.STUCCO,32)
  for(let s of [-1,1])q.box(s*(a*.5-.06),base+.979,-.102,.119,.247,.105,bronze,M.METAL,31)
 }
}
function tiles(q,l,x,y,z,w,h,n,m){
 q.front(x,y,z,w,h,0x324a70,M.TILE)
 if(!l)return
 const dx=w/n,dy=h/m
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)q.front(x+dx*(i+.5-n/2),y+dy*(j+.5-m/2),z+.006,dx-.017,dy-.018,
  tint(glassBlock,1+.155*Math.sin(i*12.71+j*7.62)),M.WINDOW)
}
function shafts(q,l){
 // Each taller roof projects into the service court. The square
 // blue tiles turn up again on the awning below the inset glazing.
 const X=1.644
 q.front(0,14.141,0,X*2,2.608,cream,M.STUCCO)
 q.box(0,15.487,-2.471,X*2+.107,.094,5.096,edge,M.METAL,31)
 q.box(0,14.144,-2.446,3.277,2.611,4.891,white,M.STUCCO,14)
 tiles(q,l,0,13.314,.011,1.69,3.037,5,9)
 if(l){
  for(let s of [-1,1])q.box(.876*s,13.311,.036,.054,3.169,.063,white,M.STONE)
  for(let y of [11.766,14.865])q.box(0,y,.033,1.824,.057,.067,white,M.STONE,51)
 }
}
function lobby(q,l){
 const f=q.sub(0,291.415)
 const H=4.287
 // Dark backing and second vestibule, visible behind the paired leaves.
 f.front(0,2.138,-2.252,3.12,4.317,0x5d5141,M.STUCCO)
 f.front(0,2.671,-2.233,2.476,2.322,0x3c3731,M.WINDOW)
 f.flat(0,1.591,-1.131,3.094,2.317,0x96806a,M.STONE)
 for(let s of [-1,1]){
  const side=f.sub(s*1.51,-1.124,s*pi/2)
  side.front(0,2.234,0,2.277,4.358,plaster,M.STUCCO)
  if(l)side.front(0,2.922,.011,.477,.588,0x8f714f,M.PLANK)
 }
 sash(f,l,[-1.486,-.911,.012,.935,1.488],{base:1.589,sill:1.589,head:H,transom:3.833,
  doors:[1,2],frame:bronze,coating:.476,width:.054,clear:true})
 f.box(0,H+.003,.947,4.471,.308,3.407,cream,M.STUCCO)
 f.box(0,H+.599,2.463,4.38,.905,.224,cream,M.STUCCO)
 f.box(0,H+1.031,2.475,4.456,.092,.382,edge,M.METAL)
 tiles(f,l,0,H+.619,2.596,4.348,.701,20,3)
 sign(f,0,H-.039,2.659,4.086,.134,'FOUR TEN SHERIDAN AVENUE',bronze,'Sans',650,2)
 if(l){
  for(let s of [-1,1]){
   f.box(1.721*s,H-.159,1.831,.188,.079,.188,0xffead0,M.GLOW,47)
   f.beam([s*2.131,H+.994,2.512],[s*2.131,H+.186,1.028],.086,.077,edge,M.PLANK)
  }
 }
 // Stacked lobby glass gives the two square towers their separation.
 for(let j=1;j<4;j++){
  const y=levels[j]
  f.front(0,y+1.367,.009,3.042,2.784,j===1?0x525457:0x404950,M.WINDOW)
  f.box(0,y+1.354,.013,.047,2.745,.077,bronze,M.METAL,13)
  f.box(0,y+2.702,.123,3.061,.151,.326,bronze,M.METAL,51)
  if(l===2)glass(f,0,2.896,y+.078,y+2.614,.025,.413)
 }
 f.box(0,7.081,.419,3.048,.467,.884,plaster,M.STUCCO,51)
 f.box(0,12.738,.441,3.116,.171,.976,cream,M.STUCCO,51)
}
function shell(q,l){
 // The western court edge sits slightly farther toward Grant.
 const west=half.map(([x,z])=>[x,z===272.569?272.543:z])
 const path=west.slice().reverse().map(([x,z])=>[-x,z]).concat(half)
 const top=ring(q,path.flat())
 q.b.poly([top],roof,0xc5baab,M.GRAVEL)
 for(let s of [-1,1]){
  const wall=s<0?west:half
  for(let i=0;i<wall.length-1;i++){
   const [x,z]=wall[i],[X,Z]=wall[i+1]
   const t=s>0?span(q,x,z,X,Z):span(q,-X,Z,-x,z),w=t.len
   const front=i===5||i===13
   if(front)balcony(t,l,w,i+s)
   else {
    // The outside of each wing meets a sunken drive. Leave enough
    // skirt below the first floor for the exposed parking screen.
    const a=i>14&&i<34?-1.696:.048
    panel(t,-w/2,w/2,a,1.568,0,plaster)
    panel(t,-w/2,w/2,1.568,roof,0,cream)
    if(i===1)shafts(t,l)
    if([3,7,25,31].includes(i))stacked(t,l,w,2,i+3+s,i===3)
    else if([9,11,15,18,21,34,38,40].includes(i))stacked(t,l,w,1,i+3+s,i===15)
    else if([16,24,28,33,43].includes(i))stacked(t,l,w,3,i+3+s)
    else if(i===6||i===12)for(let y of levels){
     t.front(0,y+1.694,.016,1.283,.307,reveal,M.WINDOW)
     t.box(0,y+1.496,.074,1.412,.071,.178,lintel,M.STONE,31)
    }
    if(i===16||i===24||i===28){
     const n=Math.max(1,Math.floor(w/2.373)),dx=w/n
     for(let j=0;j<n;j++){
      const u=dx*(j+.5-n/2)
      t.front(u,.121,.009,dx-.282,1.945,0x332f2d,M.WINDOW)
      if(l)for(let k=-5;k<=5;k++)t.front(u+k*(dx-.31)/11,.096,.029,.051,2.024,steel,M.METAL)
     }
    }
   }
   if(i!==0&&i!==1&&i!==2)t.box(0,12.897,0,w+(x===X?-.19:.186),.123,.185,edge,M.METAL,19)
  }
 }
 const r=q.sub(0,272.057,pi)
 r.front(0,6.468,0,6.178,12.755,cream,M.STUCCO)
 r.box(0,12.892,.011,6.176,.116,.206,bronze,M.METAL,51)
 stacked(r,l,6.178,2,12)
 lobby(q,l)
 if(!l)return
 // Paired rows of light wells and the two hatches, resolved against
 // the top of the flat roof rather than the sloping ground.
 for(let k=0;k<8;k++)for(let z of [274.392,276.118]){
  const x=-9.832+1.745*k
  q.pole(x,z,12.834,.164,.786,edge,M.METAL,.772,10)
  q.pole(x,z,12.995,.135,.729,0x72797a,M.WINDOW,.652,10)
 }
 for(let s of [-1,1]){
  q.box(10.133*s,13.337,274.518,1.262,1.001,2.143,plaster,M.STUCCO,31)
  q.box(10.14*s,13.846,274.514,1.378,.111,2.291,edge,M.METAL,31)
  for(let [x,z]of [[4.717,281.448],[7.939,284.232],[16.448,265.233],[17.639,278.438],[21.412,267.099],[26.73,274.263]]){
   q.box(x*s,13.029,z,.827,.417,.695,0x9f9788,M.METAL,31)
   q.pole(x*s,z,13.21,.093,.269,0x595550,M.METAL,.271,9)
  }
 }
}
function rear(q,l,g){
 // Only the external side of the courtyard can be approached.
 if(g){
  g.rect(q,0,262.814,23.968,19.673,.055)
  return
 }
 q.box(0,.147,262.775,24.102,.268,19.761,0xad9a80,M.STUCCO,15)
 q.flat(0,.281,262.775,24.102,19.761,0xbcae98,M.CONCRETE)
 q.flat(.458,.303,261.991,12.484,6.039,0xdfd7be,M.STONE)
 q.flat(.461,.31,261.993,11.874,5.537,0x478686,M.WINDOW)
 q.pole(8.894,263.174,.263,.116,1.282,0xb5ad94,M.STONE,1.271,16)
 q.pole(8.894,263.174,.376,.019,.987,0x478180,M.WINDOW,.977,16)
 for(let i=-7;i<=7;i++)q.box(i*1.536,1.073,253.061,.06,1.979,.064,bronze,M.METAL,31)
 for(let y of [.367,1.901])q.box(0,y,253.061,22.227,.079,.083,steel,M.METAL,51)
 if(!l)return
 for(let i=-71;i<=71;i++)q.front(i*.155,1.12,253.002,.027,1.563,steel,M.METAL)
 for(let s of [-1,1])for(let k=-1;k<=1;k++){
  const p=q.sub(8.35*s,259.642+k*1.117,.233*s)
  p.box(0,.496,0,1.814,.099,.69,0xf3dfba,M.FABRIC)
  for(let j of [-1,1])p.box(.714*j,.356,0,.073,.246,.592,plaster,M.METAL,15)
 }
}
function features(f,l,g){
 const q=f.sub(C,0)
 stairs(f,l,g)
 rear(q,l,g)
 if(g){
  g.rect(q,0,281.492,68.946,18.181)
  g.rect(q,0,290.913,3.128,.974)
  for(let s of [-1,1]){
   g.rect(q,3.139*s,291.21,3.289,2.37)
   g.rect(q,20.45*s,265.617,16.984,16.421)
   g.rect(q,29.48*s,273.776,3.18,11.752)
   g.rect(q,35.019*s,280.248,1.14,3.45)
   g.rect(q,17.154*s,290.821,15.361,.688)
  }
  return
 }
 shell(q,l)
}
const court=yard(landings,features,terrain)
export const fourTen=site(43212,(b,r,l)=>court.draw(cal(b),l),court.block,court.grade,court.extent)
fourTen.extra=rearParking.park
