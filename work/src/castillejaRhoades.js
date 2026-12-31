// Rhoades Hall. The shorter, two-storey east wing turns the corner at
// Kellogg. A continuous covered walk faces the Circle, opening into the
// three recessed door courts and the original Carved Doors vestibule.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,TAU} from './palette.js'
import {sign} from './atlas.js'
import {both,pine,forest,sage,stone,metalLight,sconce,pulls} from './castillejaTrim.js'
import {roofLeaf,roofEnd,roofPlant,classroom,glazedDoors,fins,gallery,rails,slats,shell,
 plaster,coping,dark,chalk,stair,clay} from './castillejaModern.js'

const A=pi/2,upper=3.598,axis=142.357,apex=8.883,pitch=.207
const west=137.678,deep=139.846,east=149.334,recess=145.802
const north=1164.133,last=1193.302,other=1200.181,end=1224.898
const head=1210.205,front=145.255,porch=1196.657
// Left, right and depth at the west wall of the two ranges.
const bays=[
 [north,1168.229,135.992],[1168.229,1169.792,west],
 [1169.792,1173.154,deep],[1173.154,1184.217,west],
 [1184.217,1187.593,deep],[1187.593,last,west],
 [other,1207.657,west],[1207.657,1211.695,deep],
 [1211.695,1223.648,west],[1223.648,end,deep]
]
const walks=[
 [north,last,[1164.772,1171.988,1179.133,1186.381,1192.977]],
 [other,end,[1200.513,1207.718,1214.94,1222.138]]
]
const columns=[145.711,147.248,148.736,150.264]
const turn=1238.612,turnPeak=9.249,ridgeE=154.689,ridgeW=113.419
const south=1246.515,back=1230.458
const galleryPosts=[116.113,122.988,129.778,136.558]
const upperWalk=134.002

function parts(g){
 const f=new Frame(null)
 const block=(x,z,u,v)=>g.rect(f,(x+u)/2,(z+v)/2,u-x,v-z)
 for(const [z,v,x]of bays){
  if(z<head&&v>head){
   block(x,z,recess,head);block(x,head,east,v)
  }else block(x,z,z>=other&&v<=head?recess:east,v)
 }
 // Glazed wall below the bridge, with a narrow gallery to the west.
 block(143.828,last,front,other)
 for(const x of columns)for(const s of both)g.disc(x,porch+s*2.549,.183)
 for(const [, ,posts]of walks)for(const v of posts)g.disc(upperWalk+.236,v,.218)
 for(const v of [last+.105,other-.095])g.disc(upperWalk+.236,v,.218)
 block(130.427,1164.445,133.804,1173.541)
 block(139.174,end,ridgeE,back)
 block(ridgeW,1237.268,115.734,south)
 block(115.734,back,ridgeE,south)
 for(const x of galleryPosts)g.disc(x,1227.791,.202)
}

// Flat-topped entrance canopy with paired lines of square columns. The
// door carving is an original low-relief rosette in the green finish.
function doorLeaf(q,l,x){
 const w=1.073,h=2.684,y=.184,c=0x345744
 q.box(x,y+.5*h,.149,w,h,.074,c,M.PLANK,29)
 if(!l)return
 for(const s of both){
  q.box(x+s*.489,y+.5*h,.201,.063,h,.049,0x43654f,M.PLANK,29)
  q.box(x,y+.5*h+s*1.277,.201,.958,.079,.049,0x456b53,M.PLANK,29)
 }
 for(const v of [.653,1.676,2.509]){
  const w=v===2.509?.227:.372
  q.front(x,v,.201,.84,2*w+.038,0x294736,M.PLANK)
  q.disk(x,v,.212,w,w,0x476a51,M.PLANK,14)
  q.disk(x,v,.221,w*.817,w*.817,0x2c503c,M.PLANK,14)
  if(l===2)for(let i=0;i<8;i++){
   const a=i*TAU/8,lo=a-.257,hi=a+.257
   const p=(angle,r)=>q.p(x+w*r*cos(angle),v+w*r*sin(angle),.235)
   q.b.quad(p(a,.123),p(lo,.438),p(a,.76),p(hi,.438),0x628065,M.PLANK)
  }
  q.disk(x,v,.243,w*.149,w*.149,0x83906b,M.PLANK,8)
 }
}
function entry(f,l){
 const q=f.sub(front,porch,-A)
 // Continuous upper and lower lights stand in front of the enclosure,
 // with a second bank behind the doors facing the covered walk.
 q.box(0,3.541,-.7135,other-last,6.96,1.427,forest,M.METAL,15)
 for(const t of [q,q.sub(0,-1.427,pi)]){
  metalLight(t,l,0,.178,.021,6.809,6.879,6,3.021,pine,0x425050)
  if(l)for(const h of [2.947,3.673,5.442])t.box(0,h,.098,6.875,.073,.11,dark,M.METAL,49)
 }
 const pair=q.sub(.496,.013)
 for(const s of both)doorLeaf(pair,l,s*.55)
 pulls(pair,0,1.268,.257,l)
 const panel=q.sub(-1.547,.12)
 panel.box(0,1.656,.034,1.041,.653,.081,dark,M.METAL,61)
 if(l){
  sign(panel,0,1.778,.089,.924,.189,'CASTILLEJA',chalk,'Serif',610,2)
  sign(panel,0,1.565,.089,.614,.103,'SCHOOL',chalk,'Serif',590,8)
  sign(panel,0,1.418,.089,.572,.098,'1310',chalk,'Narrow',660,5)
  for(const s of both)sconce(q.sub(s*2.887,.137),l,0,2.308)
 }
 const d=5.824,w=7.086
 q.box(0,3.658,d/2,w,.267,d,plaster,M.CONCRETE)
 q.box(0,3.829,d/2,w+.114,.118,d+.112,dark,M.METAL,31)
 for(const s of both){
  const u=s*2.549
  for(const x of columns){
   const v=x-front
   q.box(u,1.869,v,.267,3.547,.267,coping,M.CONCRETE,15)
   if(l){
    q.box(u,.363,v,.34,.446,.35,stone,M.CONCRETE,31)
    q.box(u,3.327,v,.423,.226,.422,sage,M.PLANK,47)
   }
  }
  q.box(u,3.46,d*.493,.305,.321,d+.005,pine,M.PLANK,47)
 }
 if(l)for(let i=0;i<3;i++){
  q.box(.008,3.49,1.047+i*1.725,.566,.111,.42,sage,M.METAL,47)
  q.box(.008,3.421,1.047+i*1.725,.449,.033,.317,0xffe6bc,M.GLOW,47)
 }
 const t=f.sub(axis,last,-A),peak=8.306
 roofLeaf(t,l,-7.134,[[.437,5.498]],peak)
 roofLeaf(t.sub(0,0,pi),l,-.437,[[7.134,9.503]],peak)
 // Exposed side cheeks directly under the bridge.
 for(const s of both){
  const a=f.sub(axis,s===1?other:last,s===1?0:pi)
  a.box(-2.635*s,6.959,-.141,11.224,.502,.338,plaster,M.STUCCO,13)
 }
}

function streetSide(f,l,start,finish,n){
 const q=f.sub(east,finish,-A),w=finish-start
 const step=7.218,h=7.263,win=4.777,edge=(w-win-step*(n-1))*.5
 q.front(0.5*w,h*.5+.052,0,w,h-.104,plaster,M.STUCCO)
 q.box(.5*w,.614,.039,w,1.045,.108,shell,M.BRICK,29)
 const stations=[]
 const prev=-1.165
 for(let i=0;i<=n;i++){
  const a=i===0?0:edge+(i-1)*step+win
  const b=i===n?w:edge+i*step
  fins(q,l,(a+b)/2,1.132,0,b-a,6.105)
  if(i===n)break
  for(const y of [1.124,4.79])classroom(q,l,b+win*.5,y,win,1.571,4)
  stations.push([b,7.856],[b+win,8.568])
 }
 stations.push([w+1.301,7.856])
 roofLeaf(q.sub(0,axis-east),l,prev,stations,apex)
}

function westSide(f,l){
 for(const [z,v,x]of bays){
  const q=f.sub(x,(z+v)*.5,A),w=v-z
  const top=apex-.173-(axis-x)*pitch
  q.box(0,(top+.071)/2,-(143.987-x)/2,w,top-.071,143.987-x,plaster,M.STUCCO,13)
  q.box(0,.531,.025,w,.904,.091,shell,M.BRICK,29)
  if(w<1.84)continue
  for(const y of [.171,upper]){
   if(x===deep){
    glazedDoors(q,l,.021,y,1.953,2.485)
    metalLight(q,l,.021,y+2.49,.044,2.088,.506,2)
    if(l)sconce(q,l,1.367,y+2.163)
   }else{
    const n=w>8?2:1
    for(let i=0;i<n;i++){
     const u=(i+.5-n/2)*w/n
     classroom(q,l,u,y+.902,w/n-.663,1.732,w>6?4:3,1.163)
    }
   }
  }
 }
 // Circular court side. The gallery continues under the glazed bridge.
 for(const [z,v,posts]of walks){
  const q=f.sub(west,z,A)
  gallery(q,l,0,v-z,west-upperWalk,upper,6.87,posts.map(a=>a-z))
 }
 gallery(f.sub(west,last,A),l,0,other-last,west-upperWalk,upper,6.475,[.105,other-last-.095])
 const q=f.sub(axis,north,A)
 roofLeaf(q,l,-1.217,[[10.334,12.576],[last-north+1.119,9.054]],apex)
 roofLeaf(f.sub(axis,other,A),l,-1.079,[[end-other+1.067,9.054]],apex)
 const step=f.sub(132.116,1164.445)
 for(let i=0;i<19;i++){
  const t=i/18
  step.box(0,.242+3.29*t,8.933-.399*i,3.191,.147,.415,stair,M.CONCRETE,61)
 }
 step.box(0,upper-.125,.938,3.269,.25,1.876,stair,M.CONCRETE)
 for(const s of both){
  const x=s*1.566
  step.beam([x,upper-.251,1.621],[x,.201,8.894],.269,.148,coping,M.CONCRETE)
  step.beam([x,upper+.953,1.621],[x,1.289,8.894],.067,.069,dark,M.METAL)
  if(l)for(let j=0;j<=6;j++){
   const t=j/6
   step.box(x,4.019-3.365*t,1.621+t*7.273,.051,1.146,.068,pine,M.METAL,15)
  }
 }
 if(l)rails(step.sub(0,0,pi),l,-1.587,1.581,.013,upper,1.066)
}

function bryant(f,l){
 for(const [z,v,x]of [[north,last,east],[other,head,recess],[head,end,east]]){
  const h=apex-.176-(x-axis)*pitch
  f.box((x+143.987)/2,(h+.071)/2,(v+z)/2,x-143.987,h-.071,v-z,plaster,M.STUCCO,x===east?3:7)
 }
 for(const [z,s,x]of [[north,-1,east],[last,1,east],[other,-1,recess],[head,-1,east],[end,1,east]]){
  const q=f.sub(axis,z,s===1?0:pi)
  const W=axis-west,E=x-axis
  roofEnd(q,s===1?W:E,s===1?E:W,apex)
  const w=x-west
  q.front((x+west-2*axis)*s*.5,3.809,.004,w,7.484,plaster,M.STUCCO)
  if(z===north){
   classroom(q,l,-4.359,1.097,3.806,1.571,3)
   classroom(q,l,-4.359,4.79,3.806,1.571,3)
   fins(q,l,-1.021,1.091,.012,2.663,6.982)
  }else if(z===head)fins(q,l,-5.371,.112,.017,3.214,7.301)
 }
 streetSide(f,l,north,last,4)
 streetSide(f,l,head,end,2)
 const q=f.sub(recess,head,-A)
 const w=head-other
 for(const y of [1.105,4.774])classroom(q,l,w/2,y,6.802,1.579,6)
 for(const s of both)fins(q,l,w/2+s*4.183,1.121,.014,1.529,6.537)
 q.box(.5*w,.614,.029,w,1.013,.119,shell,M.BRICK,29)
 roofLeaf(q.sub(0,axis-recess),l,-1.084,[[w+1.075,4.917]],apex)
 westSide(f,l)
 entry(f,l)
}

function kellogg(f,l){
 const w=ridgeE-ridgeW,d=south-back
 const x=.5*(ridgeW+ridgeE),z=.5*(south+back),h=turnPeak-.176-(turn-back)*pitch
 f.box(x,(h+.068)*.5,z,w,h-.068,d,plaster,M.STUCCO,15)
 const q=f.sub(ridgeW,south),n=9,win=1.801,step=4.286
 q.box(w/2,.639,.063,w,1.103,.163,shell,M.BRICK,29)
 q.box(w/2,7.233,-.033,w,.414,.066,plaster,M.STUCCO,13)
 const stations=[]
 for(let i=0;i<=n;i++){
  const u=i===0?0:1.435+(i-1)*step+win
  const v=i===n?w:1.435+i*step
  fins(q,l,(u+v)/2,1.187,0,v-u,6.189)
  if(i===n)break
  for(const y of [1.167,4.811])classroom(q,l,v+.5*win,y,win,1.623,2)
  stations.push([v,8.743],[v+win,9.471])
 }
 stations.push([w+1.619,8.743])
 roofLeaf(f.sub(ridgeW,turn),l,-1.759,stations,turnPeak)
 roofLeaf(f.sub(ridgeE,turn,pi),l,-1.619,[[16.345,9.019],[w+1.759,11.572]],turnPeak)
 for(const s of both){
  const a=f.sub(s===1?ridgeE:ridgeW,turn,-s*A)
  roofEnd(a,s===1?south-turn:turn-back,s===1?turn-back:south-turn,turnPeak)
  a.box(0,.622,.027,15.998,1.11,.121,shell,M.BRICK,29)
  a.box(0,7.24,-.021,15.793,.388,.055,plaster,M.STUCCO,13)
  for(const t of both){
   const u=t*4.264
   for(const y of [1.181,4.802])classroom(a,l,u,y,4.731,1.632,4)
   fins(a,l,t*7.335,1.15,0,1.378,6.269)
  }
  fins(a,l,0,1.163,0,3.743,7.449)
 }
 const rear=f.sub(139.174,back,pi)
 gallery(rear,l,0,23.469,2.903,upper,6.686,galleryPosts.map(x=>139.174-x).reverse())
 for(const x of [118.893,128.532,136.117])for(const y of [.184,upper])
  classroom(rear,l,139.174-x,y+.851,4.879,1.687,4,1.174)
 for(const x of [123.589,133.723]){
  for(const y of [.184,upper])glazedDoors(rear,l,139.174-x,y,1.841,2.521)
 }
 // A low link connects the two ranges underneath a short return roof.
 f.box(146.932,1.901,(end+back)/2,15.515,3.642,back-end,shell,M.BRICK,13)
 f.box(146.932,3.752,(end+back)/2,15.736,.166,back-end+.117,coping,M.METAL)
 const t=f.sub(ridgeE,(end+back)/2,-A)
 classroom(t,l,0,1.141,3.241,1.666,3)
 f.box(143.541,5.41,(end+back)/2,8.734,3.627,back-end,slats,M.VERTICAL_SIDING,12)
 f.box(143.541,7.23,(end+back)/2,9.323,.178,back-end+.182,clay,M.STUCCO)
 if(l){
  for(const [a,b]of [[119.587,1239.308],[135.785,1236.324],[146.198,1234.418],[142.254,1164.679],[141.167,1219.918]]){
   const y=b>1230?turnPeak-.28-.207*Math.abs(b-turn):apex-.28-.207*Math.abs(a-axis)
   roofPlant(f,l,a,b,y,1.075,1.391,.782)
  }
 }
}
export function rhoades(b,_,l){
 const f=new Frame(b)
 bryant(f,l)
 kellogg(f,l)
}
export function rhoadesWalls(g){
 parts(g)
}
