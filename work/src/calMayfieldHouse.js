// The single low service building has a rising shed roof, a deep
// sheltered walk, notice cases facing the cars and a tree court to
// the west. The playing surfaces wrap around three sides of the court.
import {pi,M,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {facet,square,skirt} from './willowApproachCraft.js'
import {seatRow} from './benches.js'
import {bollard} from './calAshPlan.js'
import {walk} from './calMayfieldPlan.js'
const brick=0xb09073,cap=0x604b3b,bronze=0x403c33,steel=0x79817d,gate=0x3a5048,oak=0x956846
const center=[-269.713,292.474,.0056],tables=[[-291.218,286.079],[-283.872,286.079],[-291.218,295.244],[-283.872,295.244]]

function board(){
 return pic('Mayfield pitch schedule',181,218,(c,w,h)=>{
  c.fillStyle='#f3ecd2';c.fillRect(0,0,w,h)
  c.fillStyle='#284e44';c.fillRect(0,0,w,38)
  textFit(c,'MAYFIELD',w/2,19,148,21,'Helvetica',800,'#f7eed4',4)
  for(const [j,x] of [9,95].entries()){
   c.fillStyle='#7e9971';c.fillRect(x,49,77,51)
   c.strokeStyle='#f5f1df';c.lineWidth=1.3;c.strokeRect(x+4,53,69,43)
   c.beginPath();c.moveTo(x+38.5,53);c.lineTo(x+38.5,96);c.stroke()
   c.beginPath();c.arc(x+38.5,74.5,8,0,pi*2);c.stroke()
   textFit(c,j?'SOUTH':'NORTH',x+38.5,114,61,13,'Helvetica',700,'#4b5147')
  }
  c.fillStyle='#7a8b6f';c.fillRect(9,129,163,3)
  for(let j=0;j<7;j++){
   c.fillStyle=j%3===0?'#af7251':'#60665c';c.fillRect(10,143+j*10,24,3)
   c.fillStyle='#959384';c.fillRect(45,143+j*10,103+j*3%19,3)
  }
 })
}
function cases(q,l){
 for(const s of [-1,1]){
  const p=q.sub(1.062*s,0)
  p.box(0,1.817,.081,1.443,1.644,.16,bronze,M.METAL,29)
  p.front(0,1.817,.166,1.32,1.531,0x9a8d70,M.PLANK)
  if(!l)continue
  if(s>0)p.front(0,1.817,.174,1.242,1.466,0xffffff,M.SIGN,board())
  else for(let i=0;i<6;i++){
   const x=(i%3-1)*.414,y=1.853+(i<3?.334:-.389)
   p.front(x,y,.175,.377,.601,[0xf1ead5,0xeddfa2,0xc8d8d8][i%3],M.MATTE)
   p.front(x,y+.227,.181,.316,.045,gate,M.MATTE)
   if(l===2)for(let k=0;k<7;k++)p.front(x,y+.128-k*.054,.182,k%2?.314:.288,.012,0xa29e92,M.MATTE)
  }
  p.box(0,2.671,.111,1.528,.055,.311,cap,M.METAL)
  p.box(.649,1.822,.203,.042,.159,.059,steel,M.METAL)
 }
}
function entry(q,l,label){
 q.box(0,1.258,.061,1.254,2.214,.122,bronze,M.METAL,29)
 q.front(0,1.238,.127,1.089,2.109,gate,M.METAL)
 if(!l)return
 q.front(0,.401,.131,1.059,.402,steel,M.METAL)
 q.front(.461,1.146,.149,.113,.232,bronze,M.METAL)
 q.pipe([.459,1.181,.146],[.459,1.181,.246],.022,steel,M.METAL)
 q.pipe([.459,1.181,.246],[.299,1.181,.246],.021,steel,M.METAL)
 q.box(0,1.705,.146,.421,.295,.029,0x244564,M.MATTE)
 sign(q,0,1.702,.166,.338,.105,label,0xfaf8e5,'Helvetica',680)
 q.box(.813,1.65,.037,.183,.256,.049,0x2b4662,M.METAL)
 q.box(0,2.635,.153,.452,.174,.308,bronze,M.METAL)
 q.front(0,2.603,.309,.359,.072,0xffe2a2,M.GLOW)
}
function slats(q,x,y,z,w,h,l){
 q.box(x,y,z+.031,w,h,.06,bronze,M.METAL,29)
 if(l)for(let k=0;k<7;k++)q.box(x,y+(k-3)*h/7,z+.084,w-.054,.029,.054,steel,M.METAL,49)
}
function house(q,l){
 const h=(x,z)=>3.975+.1233*z
 const roof=square(0,0,20.018,8.506)
 facet(q,roof,h,0x807769,M.TIN,.163,cap)
 skirt(q,roof,h,.163,cap,M.METAL)
 // The actual enclosure is narrower than the overhang. Bring the two
 // blockwork ends up to the soffit along the measured slope.
 for(const s of [-1,1]){
  const p=q.sub(8.453*s,0,-pi/2*s)
  const a=2.8165
  p.b.quad(p.p(-a,.136,0),p.p(a,.136,0),p.p(a,h(0,-s*a)-.153,0),p.p(-a,h(0,s*a)-.153,0),brick,M.SPLITFACE)
  p.box(0,.291,.028,5.664,.278,.058,cap,M.CONCRETE,29)
  if(s>0)cases(p,l)
  else for(const b of [-1,1])slats(p,b*1.157,2.386,0,1.697,.572,l)
  const t=q.sub(0,s*a,s>0?0:pi)
  const top=h(0,s*a)-.157
  t.front(0,(top+.135)/2,0,16.906,top-.135,brick,M.SPLITFACE)
  t.box(0,.279,.028,16.897,.227,.049,cap,M.CONCRETE,29)
  if(s>0){
   for(const [x,label]of [[-5.494,'WOMEN'],[-1.357,'MEN'],[4.378,'FAMILY']])entry(t.sub(x,0),l,label)
   for(const x of [-5.414,-2.76,-.234,2.398,5.173])slats(t,x,3.398,0,1.46,.469,l)
  }else{
   for(const x of [-4.338,3.183]){
    const b=t.sub(x,0)
    b.box(0,1.481,.062,3.375,2.664,.124,bronze,M.METAL,29)
    b.front(0,1.46,.13,3.093,2.593,0x676d61,M.METAL)
    if(l)for(let y=.316;y<2.681;y+=.108)b.front(0,y,.137,3.086,.014,0x464b40,M.METAL)
   }
  }
  for(const x of [-8.851,-2.872,2.877,8.851]){
   const z=3.864*s,y=h(x,z)-.186
   q.box(x,y*.5+.078,z,.172,y-.128,.175,bronze,M.METAL,15)
   q.box(x,.314,z,.313,.313,.321,0x918572,M.CONCRETE,31)
   if(l)q.box(x,y-.122,z,.218,.073,.231,steel,M.METAL)
  }
  q.box(0,h(0,3.86*s)-.264,3.86*s,19.839,.219,.206,cap,M.PLANK,47)
 }
 if(!l)return
 for(let i=-12;i<=12;i++){
  const x=i*.804
  q.beam([x,h(x,-4.234)+.016,-4.234],[x,h(x,4.234)+.016,4.234],.031,.038,0x655c51,M.METAL)
 }
 for(const x of [-9.109,9.109]){
  q.pipe([x,.224,-4.046],[x,3.339,-4.046],.058,steel,M.METAL)
  q.pipe([x,.224,-4.046],[x,.197,-4.242],.054,steel,M.METAL)
 }
 q.pipe([-9.956,3.369,-4.286],[9.956,3.369,-4.286],.086,cap,M.METAL)
}
function table(q,l,g){
 if(g){
  g.rect(q,0,0,2.06,1.516,.052)
  for(const s of [-1,1])seatRow(g,q.sub(0,s*.641,s<0?pi:0),'Mayfield picnic court',2,.804,.466)
  return
 }
 for(let k=-2;k<=2;k++)q.box(0,.731,.16*k,2.068,.078,.149,tint(oak,1+.027*k),M.PLANK,63)
 for(const s of [-1,1]){
  for(let j of [-1,1])q.box(0,.431,.641*s+j*.077,2.068,.07,.145,oak,M.PLANK)
  const x=s*.678
  q.box(x,.351,0,.079,.087,1.47,gate,M.METAL)
  for(let t of [-1,1]){
   q.pipe([x,.015,t*.693],[x,.68,t*.195],.043,gate,M.METAL)
   if(l===2)q.pole(x,.638*t,.465,.008,.013,steel,M.METAL,.013,6)
  }
 }
}
function fountain(p,l){
 p.box(0,.636,0,.382,.932,.389,0x616861,M.METAL,31)
 for(const s of [-1,1]){
  const x=s*.331,y=.919+.162*s
  p.box(x,y,0,.373,.224,.394,0x989f96,M.METAL)
  p.ball(x,y+.111,0,.144,0x545f5a,M.METAL,.013,.151,12)
  if(l){
   p.pole(x+.148*s,0,y+.109,.067,.024,steel,M.METAL)
   p.box(x,y,.202,.091,.071,.021,bronze,M.METAL)
  }
 }
}
export function courtHouse(f,l,g=null){
 const q=f.sub(...center)
 if(g)g.rect(q,0,0,16.977,5.719,.04)
 else house(q,l)
 if(g)for(const s of [-1,1])for(const x of [-8.851,-2.872,2.877,8.851])bollard(g,q,x,3.864*s,.181)
 for(const [u,v] of tables)table(f.sub(u,v,0,walk+.009),l,g)
 if(g){
  g.rect(f,-281.82,296.38,1.058,.441,.041)
  return
 }
 fountain(f.sub(-281.82,296.38),l)
}
