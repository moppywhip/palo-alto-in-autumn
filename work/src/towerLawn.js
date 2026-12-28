import {pi,TAU,cos,sin,abs,hypot,min,max,tint,round,rng,M} from './palette.js'
import {bush,tuft,greens} from './garden.js'
import {campus,schoolPoint,mainDoor,doorsill,stairOffset,frontFences,frontSeats,gateLight,flagPoint,bollardPoint,driveHydrant,welcomeBoard,chairs,terraceL,terraceR,terraceEdge} from './schoolFrame.js'
import {ironwork} from './mission.js'
import {strapLeaves} from './straps.js'
import {sign,pic,textFit} from './atlas.js'

const black=0x282b26,limestone=0xddceb3,metal=0xb5b3ac,green=0x155147,sand=0xc9b498,ivory=0xefe8d4
const palyGreen=0x125140
function banner(){
 return pic('greenPaly',225,387,(c,w,h)=>{
  c.fillStyle='#efeee5';c.fillRect(0,0,w,h)
  c.fillStyle='#155140';c.fillRect(2,3,w-4,h-6)
  c.strokeStyle='#daceb0';c.lineWidth=2;c.strokeRect(10,13,w-20,h-25)
  // Draw the white and green tower silhouette above the word mark.
  c.fillStyle='#efe8d9'
  c.beginPath();c.moveTo(76,83);c.lineTo(111,63);c.lineTo(152,83)
  c.lineTo(146,95);c.lineTo(146,198);c.lineTo(161,215);c.lineTo(161,230);c.lineTo(80,230);c.lineTo(80,94);c.fill()
  c.fillStyle='#b2aa95';c.fillRect(129,93,17,123)
  c.fillStyle='#155140'
  for(let i of [89,102,115,134]){
   c.beginPath();c.roundRect(i,105,i===134?5:8,32,4);c.fill()
  }
  for(let i of [95,109])c.fillRect(i,151,6,13)
  c.fillStyle='#ebe1cb'
  c.beginPath();c.moveTo(37,194);c.lineTo(75,179);c.lineTo(108,195);c.lineTo(109,236);c.lineTo(37,236);c.fill()
  textFit(c,'PALO ALTO',w/2,39,w-41,17,'Sans',610,'#ece7d4',12)
  textFit(c,'PALY',w/2,275,w-27,54,'Serif',660,'#fff4db',5)
  textFit(c,'HIGH SCHOOL',w/2,318,w-52,16,'Sans',680,'#f7f3ea',9)
  textFit(c,'1898',w/2,349,49,15,'Serif',570,'#f3d988',3)
 })
}
function electric(q,s,l){
 // Acorn luminaire, section by section, including the dark cast-metal base.
 const b=0x3e3833
 let base=.118
 for(let [h,r,R,c,m] of [[.084,.218,.214,0xa7a08b,3],[.218,.166,.146],[.041,.157,.157],[.11,.137,.099],[.53,.094,.081],[.055,.094,.094],[.181,.092,.065],[2.846,.067,.053],[.121,.073,.092],[.056,.105,.118],[.142,.094,.161],[.031,.191,.187],[.124,.164,.225,0xf2ecd6,20],[.202,.225,.148,0xe9edea,20],[.039,.181,.152],[.074,.144,.063],[.044,.048,.027]]){
  q.pole(0,0,base,h,r,c||b,m||M.METAL,R,l?11:7)
  base+=h
 }
 if(l){
  q.ball(0,base+.032,0,.037,b,M.METAL)
  for(let y of [2.197,3.416]){
   q.pipe([0,y,0],[s*.8,y,0],.021,b,M.METAL)
   q.pole(0,0,y-.01,.066,.078,0x726756,M.METAL)
  }
  q.box(s*.447,2.807,0,.683,1.188,.021,palyGreen,M.FABRIC)
  for(let j of [1,-1])sign(q.sub(0,0,j===1?0:pi),j*s*.447,2.807,.013,.683,1.188,banner())
 }
}
function drivePlate(q,l){
 const f=q.sub(0,.091,-.142)
 f.box(0,1.995,0,.428,.569,.039,0x746f65,M.METAL)
 if(!l)return
 const lettering=pic('tower parking',154,211,(c,w,h)=>{
  c.fillStyle='#eeeae0';c.fillRect(0,0,w,h)
  c.strokeStyle='#2d3836';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10)
  for(let [i,a]of ['NO','OVERNIGHT','PARKING','2 AM – 5 AM','POLICE','ENFORCED'].entries())
   textFit(c,a,77,25+i*32,130,i===1?19:22,'Narrow',790,'#282b2d',1)
 })
 sign(f,0,1.995,.022,.42,.563,lettering)
 for(let y of [1.738,2.243])f.disk(0,y,.025,.009,.009,metal,M.METAL,6)
}
function walkIn(f,l){
 // Folded plastic A-frame with two angled faces, an open carrying
 // handle and a pair of loose folding links about the middle pins.
 const q=f.sub(...welcomeBoard,.155),c=0xede9df
 for(let d of [-1,1]){
  let a=q.sub(0,0,d>0?0:pi)
  for(let x of [-.318,.318])a.beam([x,0,.274],[x,1.178,0],.076,.067,c,M.VINYL)
  a.beam([0,.104,.257],[0,1.051,.026],.047,.606,c,M.VINYL)
  a.box(0,1.168,.024,.645,.051,.059,c,M.VINYL)
  if(!l)continue
  const art=pic('tower board',201,319,(g,w,h)=>{
   g.fillStyle='#faf7ec';g.fillRect(0,0,w,h)
   g.fillStyle='#19503c';g.fillRect(13,13,w-26,72)
   textFit(g,'PALY',w/2,49,150,43,'Serif',690,'#fff9dc',6)
   for(let [i,s]of ['WELCOME','TO THE','TOWER','BUILDING'].entries())textFit(g,s,100,122+i*43,165,29,'Narrow',715,'#243e38')
   g.fillRect(19,285,w-38,7)
  })
  a.b.quad(a.p(-.279,.159,.274),a.p(.279,.159,.274),a.p(.279,1.022,.063),a.p(-.279,1.022,.063),c,M.SIGN,null,art)
  for(let x of [-.321,.321]){
   a.beam([x,.392,.173],[x,.407,-.031],.018,.022,0x988870,M.METAL)
   a.disk(x,1.127,.059,.016,.016,metal,M.METAL,7)
  }
 }
}
function hydrant(f,l){
 const v=f.sub(...driveHydrant,.166,.124),c=0xd28852,metal=0xb3744d,rim=0xeaac75
 for(let [y,h,r,R,m]of [[0,.102,.169,.158,metal],[.078,.326,.117,.114,c],[.378,.051,.147,.146,rim],[.425,.296,.138,.139,c],[.707,.041,.164,.169,metal],[.746,.043,.166,.143,rim],[.787,.085,.141,.081,c],[.873,.042,.039,.039,metal]]){
  v.pole(0,0,y,h,r,m,M.METAL,R,l?13:7)
 }
 for(let d of [-1,0,1]){
  const q=v.sub(0,0,d*1.378),r=d?.061:.095,h=d?.598:.486
  q.pipe([0,h,.058],[0,h,.228],r,c,M.METAL)
  q.pipe([0,h,.183],[0,h,.245],r+.009,metal,M.METAL,r+.027,11)
  q.pipe([0,h,.243],[0,h,.277],r+.021,rim,M.METAL,r*.7,11)
  q.pipe([0,h,.276],[0,h,.311],.028,metal,M.METAL,.025,5)
  if(l>1)for(let j=0;j<14;j++){
   const t=j/14,p=a=>[.103*a,h-.046-.176*sin(a*pi),.246*(1-a)+a*.11]
   q.pipe(p(t),p(t+.064),.006,0x704533,M.METAL,.009,4)
  }
 }
 if(l)for(let j=0;j<9;j++)v.pole(.142*sin(j*TAU/9),.142*cos(j*TAU/9),.783,.021,.011,metal,M.METAL,.011,5)
}
function flagstaff(f,l){
 let q=f.sub(...flagPoint,-.41),b=q.b
 q.pole(0,0,.116,.214,.286,limestone,M.CONCRETE)
 q.pole(0,0,.323,.251,.167,metal,M.METAL,.094)
 q.pole(0,0,.523,12.961,.087,0xd6d3c3,M.METAL,.039,11)
 q.ball(0,13.525,0,.094,0xd6b166,M.METAL)
 const joint=(x,y)=>q.p(x,13.281-y-x*.077,.064*sin(x*5.16)*x)
 const w=2.49,d=.101,n=l===2?30:15
 for(let j=0;j<13;j++)for(let i=0;i<n;i++){
  const x=i*w/n,X=(i+1)*w/n,y=j*d,Y=(j+1)*d
  b.quad(joint(x,y),joint(X,y),joint(X,Y),joint(x,Y),j<7&&i<.4*n?0x2a395b:j%2?0xf4ebd7:0xb53332,M.FABRIC,null,[256+x,y,256+X,Y])
 }
 if(!l)return
 q.pipe([.096,1.138,0],[.064,13.423,0],.007,0xd7c9ac,M.FABRIC)
 q.pipe([.095,1.293,.059],[.079,13.398,.041],.007,0xf0dfc4,M.FABRIC)
 q.box(.083,1.277,.016,.105,.297,.06,0x8e8372,M.METAL)
 if(l>1)for(let j=0;j<9;j++)for(let i=0;i<6-j%2;i++){
  let x=.0815+(i+.5*(j%2))*.166,y=(j+1)*.0706
  let P=joint(x,y)
  for(let k of [-1,1]){
   let p=(h,v)=>{let t=joint(x+h,y+v);return [t[0]-.012*q.v*k,t[1],t[2]+.012*q.u*k]}
   b.quad(p(-.023,0),p(0,.023),p(.023,0),p(0,-.023),ivory,M.FABRIC,null,[256+x-.023,y,256+x+.023,y])
  }
 }
}
function bench(q,l){
 q.box(0,.553,0,1.642,.118,.49,limestone,M.STONE)
 q.box(0,.482,0,1.416,.04,.41,0xccb899,M.STUCCO)
 for(let x of [-.587,.587]){
  q.box(x,.181,0,.168,.071,.487,limestone,M.STONE)
  q.box(x,.344,0,.126,.263,.39,sand,M.STUCCO)
  q.box(x,.448,0,.207,.039,.442,limestone,M.STONE)
  if(l)for(let s of [-1,1]){
   q.box(x,.225,s*.187,.171,.082,.08,limestone,M.STONE)
   let side=q.sub(x,.187*s,s===1?0:pi)
   for(let k of [-1,1]){
    side.beam([0,.226,.006],[k*.097,.413,.013],.041,.069,limestone,M.STONE)
    side.disk(k*.068,.383,.054,.039,.039,ivory,M.STUCCO,10)
    side.disk(k*.067,.384,.055,.022,.02,sand,M.STUCCO,8)
   }
  }
 }
}
function plinths(f,l){
 for(let z of frontSeats)bench(f.sub(4.146,z,pi/2),l)
 let t=f.sub(5.864,24.748,pi/2)
 t.box(0,.245,0,1.719,.239,.737,limestone,M.STONE)
 t.box(.005,.374,0,1.303,.027,.625,0x4c4133,M.METAL)
 if(l){
  t.flat(0,.389,.129,.661,.044,0xbd9c65,M.METAL)
  for(let j=0;j<6;j++)t.flat(0,.391,.047-j*.04,.934+.081*cos(j*53),.014,0xaa915d,M.METAL)
 }
 let [x,z]=bollardPoint
 f.pole(x,z,.157,.841,.081,green,M.METAL,.077)
 f.ball(x,.981,z,.08,green,M.METAL,.064,.08)
 f.pole(x,z,.635,.183,.082,0xebe0cb,M.METAL)
 for(let y of [.155,.214,.869,.967])f.pole(x,z,y,.028,.092,palyGreen,M.METAL)
}
function path(f,l){
 const v=mainDoor
 // Brick path narrows slightly as it meets the curb.
 let left=z=>1.475-(z-1.26)*.03286,right=z=>6.837-(z-1.26)*.0689
 const strip=(z,Z,h,c,m)=>f.b.quad(f.p(left(z),h,z),f.p(right(z),h,z),f.p(right(Z),h,Z),f.p(left(Z),h,Z),c,m,[0,1,0])
 strip(1.261,26.061,.161,0xbd7452,M.HERRINGBONE)
 for(let z of [6.522,12.914,17.16,21.293,25.429]){
  strip(z,z+.44,.166,0xc7b69e,M.CONCRETE)
  if(l)for(let j=1;j<=4;j++){
   let x=left(z)+(right(z)-left(z))*j/5
   f.flat(x,.167,z+.22,.013,.443,0x7c7166)
  }
 }
 f.box(v,.502,1.752,4.368,.892,3.663,0xcab29a,M.STONE,31)
 for(let j=1;j<=5;j++){
  let z=stairOffset-(j-.5)*.3322,y=.154+.1588*j
  f.box(v,(y+.123)/2,z,4.313,y-.123,.347,0xbb6d4f,M.BRICK)
  f.flat(v,y+.002,z,4.313,.331,0xb46a49,M.HERRINGBONE)
  f.box(v,y-.026,z+.172,4.36,.056,.062,0xcc8866,M.STUCCO)
 }
 for(let s of [-1,1]){
  let t=f.sub(v+s*2.212,0)
  t.box(0,.394,2.803,.248,.677,4.638,0xeacdb2,M.STUCCO)
  t.beam([0,.839,3.478],[0,.343,5.265],.083,.289,sand,M.STONE)
  t.box(0,.881,1.878,.271,.115,3.222,sand,M.STONE)
  t.pipe([0,1.816,2.061],[0,1.816,3.516],.025,black,M.METAL)
  t.pipe([0,1.816,3.516],[0,1.091,5.336],.025,black,M.METAL)
  for(let [z,h] of [[2.061,1.813],[3.516,1.813],[5.336,1.092]])t.pole(0,z,.16,h-.159,.022,black,M.METAL)
 }
 for(let [a,b] of frontFences){
  let w=b-a,x=(a+b)/2
  f.box(x,.468,5.67,w,.728,1.627,0xcbba9f,M.STONE)
  f.box(x,.824,5.678,w,.096,1.716,limestone,M.CONCRETE)
  f.box(x,.27,8.522,w,.321,.184,0xd7b994,M.STUCCO)
  ironwork(f.sub(x,8.529,0,.383),w,1.727,l)
  for(let p of [a,b]){
   f.box(p,1.236,8.519,.115,2.127,.117,black,M.METAL)
   f.ball(p,2.334,8.516,.064,black,M.METAL)
  }
 }
 for(let s of [-1,1])ironwork(f.sub(v+s*2.04,7.188,pi/2,.181),2.676,2.189,l)
}


function mulch(f,l){
 const r=rng(181551),h=.148
 // Open sightline from the benches, clipped shade trees along the fence.
 for(let [a,b,t,z] of [[-8.86,1.189,8.338,12.872],[6.368,24,8.39,12.438],[24.344,28.45,9.18,12.414],[-9.012,-8.412,14.842,19.431]]){
  let x=(a+b)/2,w=b-a
  f.flat(x,h,(t+z)/2,w,z-t,0x6f4a36,M.SOIL)
  if(!l)continue
  f.box(x,.156,z,w,.044,.076,0x8e694b,M.STUCCO,31)
  for(let i=a+.374;i<b-.311;i+=r.b(.692,1.363)){
   let v=r.b(t+.41,z-.29)
   if(r()<.47)tuft(f,i,h,v,r.b(.472,.995),r.b(.289,.537),r.pick(greens),r)
   else bush(f,i,h,v,r.b(.279,.523),r.b(.256,.494),r.pick(greens),r,l,r()<.23?0xe5a278:0)
  }
  const n=Math.ceil(w/1.62)
  for(let j=0;j<n;j++){
   let X=a+(j+.596)*w/n,hue=r.pick([0x76803a,0x5b752c,0x90833c,0xa7843a])
   if(l===2)strapLeaves(f,X,h,z-.416,1.069,.77,hue,r)
   else tuft(f,X,h,z-.416,.956,.725,hue,r)
  }
 }
 for(let s of [-1,1]){
  let x=s<0?.044:6.988
  const q=f.sub(x,12.135)
  if(l===2)for(let i=-1;i<=1;i++)strapLeaves(q,.349*i,.174,r.b(-.41,.401),1.179,1.329,0x908141,r)
  else tuft(q,0,.174,0,1.575,1.107,0x908141,r)
 }
 for(let x of [-12,-16.42,-23.31,-29.112]){
  let z=x>-18?19.807:7.625
  for(let j=-2;j<=2;j++){
   if(l===2)strapLeaves(f,x+j*.746,.141,z,.71,.645,r.pick(greens),r)
   else tuft(f,x+j*.746,.142,z,.82,.512,greens[0],r)
  }
 }
 // A low mass of foliage fills the bend at the side of the library.
 // The top is clipped between 1.8 and 2.05 m in the laser survey.
 for(let i=0;i<9;i++){
  const x=-22.241+.411*i
  for(let d of [-1,1])bush(f,x,.154,21.762+.748*d,.658,r.b(1.371,1.968),r.pick([0x506333,0x617040,0x5a6d2a]),r,l)
 }
 for(let i=0;i<14;i++){
  let x=-8.153+2.281*i
  if(x<1.681||x>6.824)bush(f,x,.154,8.918,.398,r.b(.318,.714),r.pick(greens),r,l)
 }
 // Paired in-ground uplights and short clipped spruces.
 if(l)for(let x of [7.503,15.497,20.946]){
  f.pole(x,10.44,.113,.641,.034,0x4d402b,M.PLANK)
  for(let j=0;j<4;j++)bush(f,x,.211+j*.318,10.44,.528-j*.121,.702,0x2b4d33,r,l)
 }
}
export function towerLawn(w,insert){
 insert(...schoolPoint(0,12),(b,_,l)=>{
  let q=campus(b)
  path(q,l);plinths(q,l);mulch(q,l);flagstaff(q,l);hydrant(q,l);walkIn(q,l)
 },null,46)
 for(let [x,z,s] of gateLight){
  let [u,v]=schoolPoint(x,z)
  w.light.add(u,v,5.28,.893)
  insert(u,v,(b,k,l)=>{
   const q=campus(b).sub(x,z)
   electric(q,s,l)
   if(x===14.074)drivePlate(q,l)
  },null)
 }
}
