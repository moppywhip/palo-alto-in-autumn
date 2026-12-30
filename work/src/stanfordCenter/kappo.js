// The little north corner room is part of 1410, but has its own
// entrance. The return at each end of the bar is two places deep.
import {pi,TAU,M,tint,rng,sin,cos} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {casement} from '../stanfordMall/lease.js'
import {rounded,lamp} from '../stanfordMall/retail.js'
import {bottle} from '../stanfordMall/merch.js'
import {diningSeat} from '../benches.js'
import {install} from './structures.js'
import {tray,tableBlock,tumbler} from './dining.js'
import {shell,pane,sides,visit,shopDoor} from './promenade.js'
import {cover} from './via.js'
import {kappo as u} from './eePlan.js'

const q=u.q,H=4.662,iron=0x1f2121,brass=0xa17845,walnut=0x633928,ash=0xc7a16d
const satin=0x939393,counter=0x35312f,sea=0x386660,lagoon=0x48829b,black=0x191818
const linen=0xfdf2d8,slate=0x242329,coal=0x313236,navy=0x333853,pelt=0x7c5035
const brick=0xc29572,shellWhite=0xe7e2d7,sun=0xffe4b7

function glassCorner(p,_,l){
 const w=u.w,x=u.entry,r=u.width*.5,y=4.247
 pane(p,0,w,7.518,brick,.032,y,.331,M.BRICK)
 pane(p,8.461,w,y,brick,.031,0,.319,M.BRICK)
 pane(p,.015,.254,y,iron,.064)
 p.box(w/2,7.525,-.082,w+.062,.091,.379,iron,M.METAL)
 casement(p,l,.254,x-r,.051,y,4,iron,-.073,.132,2.647,.337,.067)
 casement(p,l,x+r,8.467,.054,y,1,iron,-.073,.132,2.647,.373,.056)
 shopDoor(p,u,l,y,iron,-.117,brass,2.647)
 p.box(x,3.382,-.069,1.455,.427,.138,black,M.METAL)
 sign(p,x,3.396,.009,1.056,.176,'KAPPO',linen,'Baskerville',509,13)
 p.box(4.111,4.535,.511,9.863,.518,1.137,navy,M.METAL)
 p.box(4.11,4.239,.526,9.887,.091,1.174,iron,M.METAL)
 const f=p.sub(0,-6.951,pi/2)
 pane(f,0,6.952,7.668,brick,.021,y,.35,M.BRICK)
 pane(f,0,2.314,8.587,shellWhite,.078,0,.398,M.LIMESTONE)
 casement(f,l,2.302,6.857,.036,y,3,iron,-.063,.141,2.649,.34,.058)
 pane(f,6.849,7.013,y,iron,.024)
 f.box(4.651,4.531,.514,4.58,.511,1.104,navy,M.METAL)
 f.box(4.651,4.234,.519,4.58,.087,1.124,iron,M.METAL)
 f.box(3.462,7.638,-.162,6.993,.085,.421,iron,M.METAL)
 if(l)for(let i=0;i<5;i++)p.pole(1.104+i*1.616,.53,4.213,.043,.067,sun,M.GLOW,.064,10)
}
function ceramic(p,l,a,b,y,h){
 p.box((a+b)/2,y+h*.5,-.049,b-a,h,.084,0x739286,M.STUCCO)
 if(!l)return
 const R=rng(827+a),n=Math.ceil((b-a)/.138),w=(b-a)/n,m=Math.ceil(h/.284),d=h/m
 for(let j=0;j<m;j++)for(let k=0;k<n;k++){
  const x=(k+.5)*w+a,F=p.sub(x,.002,R.b(-.035,.036))
  F.box(0,y+d*(j+.5),0,w-.004,d-.004,R.b(.015,.027),tint(sea,R.b(.77,1.146)),M.GLAZE,1)
 }
}
function hearth(p,_,l){
 const f=p.sub(0,-6.635)
 f.box(4.394,2.23,-.089,8.72,4.598,.19,0x1c3834,M.STUCCO)
 ceramic(f,l,.135,2.94,.81,2.669)
 ceramic(f,l,5.976,8.687,.816,2.671)
 f.box(4.453,1.462,.052,3.055,1.58,.105,0x979e96,M.CHROME)
 f.box(4.475,2.814,.554,3.367,1.236,1.106,0x9ea9a7,M.METAL)
 f.box(4.474,2.147,.607,3.579,.181,1.469,satin,M.CHROME)
 f.box(4.472,2.049,.738,2.963,.024,.05,0xfff5d4,M.GLOW)
 f.box(4.399,.413,.424,8.496,.836,.891,iron,M.METAL)
 f.box(4.459,.873,.461,8.48,.063,.933,0x95704b,M.MAPLE)
 for(let s of sides){
  const x=4.443+s*2.927
  for(let j=0;j<3;j++){
   const y=1.386+j*.429
   f.box(x,y,.139,2.068,.051,.284,walnut,M.MAPLE)
   if(!l)continue
   if(s===1)for(let i=0;i<10;i++){
    const X=x+.171*(i-4.5)
    f.pole(X,.15,y+.029,.016,.047,satin,M.CHROME,.044,7)
    f.pole(X,.15,y+.043,.111,.008,ash,M.CHROME,.008,6)
    f.pole(X,.15,y+.142,.09,.026,0xb5b8ac,M.CHROME,.057,8)
   }
   else if(j===2){
    for(let i=0;i<7;i++){
     f.box(x-.614,y+.048+i*.046,.146,.34-.037*sin(i),.043,.201,[iron,linen,0xb07b3a,0x994733][i%4],M.MATTE)
     if(i<4)bottle(f.sub(x+.067+.219*i,.141,0,y+.026),i%2?0x8a461f:ash,l,.813,2)
    }
   }else for(let i=0;i<6;i++){
    const X=x+(i-2.5)*.293,height=.209+.078*cos(i*5)
    f.pole(X,.143,y+.026,height,.083,i%3?0x846135:linen,M.GLAZE,.093,9)
    f.pole(X,.143,y+.027+height,.027,.086,iron,M.METAL,.086,8)
   }
  }
 }
 f.box(4.477,.738,.885,2.822,.403,.273,satin,M.METAL)
 for(let i=0;i<6;i++){
  const x=3.321+.453*i
  f.box(x,.942,.568,.389,.053,.434,black,M.IRON)
  f.pipe([x,.803,1.012],[x,.803,1.061],.061,iron,M.METAL,.05,8)
  if(!l||i===3)continue
  f.pole(x,.58,.961,.143,.16,satin,M.METAL,.162,13)
  f.pole(x,.58,1.101,.036,.177,0x918d86,M.CHROME,.136,13)
  f.pipe([x,1.139,.584],[x,1.155,.637],.026,black,M.METAL,.027,6)
 }
}
function counterRun(f,_,l){
 f.box(0,.427,-.127,4.974,.854,.39,walnut,M.MAPLE)
 f.box(0,.886,0,5.358,.068,.767,black,M.GLASS)
 f.box(0,.946,0,5.359,.073,.791,counter,M.STONE)
 f.box(0,.862,.307,5.202,.036,.136,sun,M.GLOW)
 f.box(0,.854,.356,5.249,.084,.036,iron,M.METAL)
 f.box(0,.942,-.658,3.152,.083,.524,ash,M.MAPLE)
 if(l)for(let i=0;i<5;i++){
  const x=(i-2)*.629
  f.box(x,1.001,-.644,.442,.036,.327,0xaa8554,M.MAPLE)
  tray(f.sub(x-.078,-.612,0,1.018),l,0x355555,.115)
  for(let s of sides)f.ball(x-.073+.047*s,1.074,-.619,.043,s===1?0xe38958:0xe2cfa9,M.GLAZE,.024,.067,6)
  f.pole(x+.142,-.716,1.021,.063,.062,0x8e9692,M.METAL,.066,9)
 }
 for(let s of sides){
  const t=f.sub(s*2.313,-1.542,-s*pi/2)
  t.box(0,.457,-.106,2.386,.913,.456,walnut,M.MAPLE)
  t.box(0,.935,0,2.309,.095,.731,counter,M.STONE)
  t.box(0,.855,.299,2.374,.041,.063,sun,M.GLOW)
  t.box(0,.857,.352,2.364,.076,.035,iron,M.METAL)
 }
}
function place(p,k,l){
 const t=p.sub(0,.56,0,.987)
 t.box(0,0,0,.55,.016,.337,pelt,M.MAPLE)
 t.box(0,.012,0,.524,.011,.316,walnut,M.MAPLE)
 if(l){
  t.box(-.049,.031,0,.256,.026,.168,linen,M.FABRIC)
  t.box(-.049,.05,.011,.229,.019,.152,0xf7ecd2,M.FABRIC)
  tumbler(t,-.212,.235,0x427566)
  for(let z of [-.064,-.085])t.pipe([-.117,.062,z],[.13,.062,z],.006,iron,M.MAPLE,.004,5)
  if(k%3){
   tray(t.sub(0,.264),l,0xbfbab0,.093)
   t.sub(0,.243,-.381).ball(0,.045,0,.044,0xce8759,M.GLAZE,.024,.066,7)
  }
  t.pole(.205,.239,.01,.051,.044,linen,M.GLAZE,.052,11)
 }
 rounded(p,.017,.102,.434,.438,.091,iron,M.METAL,6)
 p.pole(0,0,.098,.51,.066,iron,M.METAL,.053,9)
 rounded(p,.539,.111,.561,.513,.155,lagoon,M.FABRIC)
 rounded(p.sub(0,-.197),.633,.322,.557,.161,.076,lagoon,M.FABRIC)
 for(let s of sides)rounded(p.sub(.242*s,-.104,-s*.221),.615,.309,.102,.313,.042,lagoon,M.FABRIC)
 for(let s of sides)p.pipe([s*.145,.331,.046],[s*.145,.163,.391],.014,iron,M.METAL,.014,6)
 p.box(0,.162,.401,.478,.046,.132,brass,M.METAL)
}
export function chefsTable(plan){
 shell(plan,u,{front:1,height:H,skip:[3],ceiling:iron,paving:M.PARQUET,finish:0x6c4b3a,wallColor:slate})
 cover(plan,u,H,7.52,brick,M.BRICK,[3])
 install(plan,q,glassCorner,null,11.87)
 const z=-2.619,x=4.397
 install(plan,q.sub(x,z),counterRun,null,3.869)
 tableBlock(plan,u,q.sub(x,z-.253),5.349,1.302)
 for(let s of sides)tableBlock(plan,u,q.sub(x+s*2.313,z-1.531),.739,2.306)
 tableBlock(plan,u,q.sub(x,-6.126),8.553,1.422)
 install(plan,q,hearth,null,11.3)
 install(plan,q.sub(8.536,-6.993,pi/2),pass,null,8.014)
 tableBlock(plan,u,q.sub(8.18,-5.762),.718,2.176)
 install(plan,q.sub(8.482,-5.612,pi/2),passTable,null,2.311)
 function seat(t,k,j){
  tableBlock(plan,u,t,.561,.542,.016,true)
  install(plan,t,place,j,.971)
  if(k)plan.seat(t,k,{bench:true,raise:.185,foot:.185})
  else plan.nav.push(g=>diningSeat(g,t,u.name,j%2?1:-1,.65,.185))
 }
 for(let i=0;i<8;i++)seat(q.sub(x+(i-3.5)*.659,z+.742,pi),[34,29,0,0,23,26,36,22][i],i)
 for(let s of sides)for(let i=0;i<2;i++)seat(q.sub(x+s*3.027,z-.856-i*.878,s*pi/2),s===1?(i?28:35):0,8+i)
 visit(plan,u,[[4.756,-4.051,1.489,47,linen],[3.182,-4.971,.512,46,coal]])
 for(let i=0;i<7;i++){
  const f=q.sub(.978+i*1.132,-2.392)
  install(plan,f,(p,_,l)=>{
   p.box(0,H-.106,0,.087,.213,4.59,black,M.METAL)
   for(let z of [-1.576,.11,1.453]){
    p.pole(0,z,H-.546,.399,.064,black,M.METAL,.053,9)
    p.pole(0,z,H-.563,.02,.051,sun,M.GLOW,.048,8)
   }
  },null,2.513)
  if(i%2)lamp(plan,f,0,-.834,2.659,1.096)
 }
}

// The wall behind the service hatch has bands of rising waves. Draw
// their fine outlines once into the same filtered atlas as the signs.
function water(){
 return pic('Kappo • waves',626,466,(g,w,h)=>{
  g.fillStyle='#2f4541'
  g.fillRect(0,0,w,h)
  g.scale(w/626,h/466)
  const R=rng(1762)
  for(let j=-2;j<20;j++)for(let i=-1;i<11;i++){
   const x=65*i+(j%2)*32.5,y=26.1*j
   g.fillStyle=R.pick(['#2a413d','#303d38','#42514a','#243c3a','#47534a'])
   g.beginPath()
   g.arc(x,y,39,pi,TAU)
   g.fill()
   for(let k=1;k<6;k++){
    g.strokeStyle=k===5?'#afa787':'#82887a'
    g.lineWidth=k===5?1.37:.77
    g.beginPath();g.arc(x,y,k*6.1,pi,TAU);g.stroke()
   }
  }
 })
}
function pass(f,_,l){
 if(l)sign(f,3.46,2.303,.013,6.919,4.601,water())
 f.box(1.618,1.167,.038,1.226,2.338,.093,iron,M.METAL)
 f.box(1.618,1.14,.098,1.113,2.277,.054,ash,M.MAPLE)
 f.box(1.865,1.59,.149,.336,.769,.054,iron,M.METAL)
 f.box(1.865,1.591,.182,.284,.701,.028,0xbca375,M.GLASS)
 f.box(2.425,1.116,.101,.161,.139,.121,linen,M.STUCCO)
 f.box(2.426,1.129,.179,.109,.04,.042,iron,M.METAL)
}
function passTable(p,_,l){
 p.box(0,.451,.312,2.067,.902,.585,0xe5cfaf,M.LIMESTONE)
 p.box(0,.946,.326,2.13,.103,.655,walnut,M.MAPLE)
 if(l)for(let j=0;j<6;j++){
  const f=p.sub((j-2.5)*.303,.368,0,1.007)
  for(let k=0;k<j%4+1;k++)tray(f.sub(0,0,0,k*.029),l,j%2?slate:sea,.122)
 }
}
