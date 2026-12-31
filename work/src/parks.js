import {Frame,segment,unit,add,mul,up} from './mesh.js'
import {pi,TAU,cos,sin,hypot,atan2,abs,clamp,min,max,floor,round,ceil,rng,tint,M,rail,cream,brick,coal,gold,blend} from './palette.js'
import {seatRow} from './benches.js'
import {sign,pic,textFit} from './atlas.js'
import {bush,blooms,greens,bed,tuft} from './garden.js'
import {bench} from './props.js'
// OpenStreetMap's playground outline at 300 Homer, in the local frame.
const enclosure=[248.5,439.5,251.2,442.1,254.4,445.2,254.1,456.8,252,458.1,249.7,460.7,245,466.7,243.7,467.9,241.8,468.9,239.7,469.4,238.1,469.6,235.6,469.7,233.1,469.8,230.7,469.7,228.9,469.2,227.4,468.3,226.3,466.9,225.4,464.8,224.6,460,225.4,456.6,227.3,452.9,227,450.7,226.3,448.5,225.7,445.6,224.6,439.8,225.9,436.8,227.2,434.6,229.2,433.5,232,433,239.6,433.1,245.6,433.9,249.7,438.2]
const tables=[[244.91,468.99,-.776],[242.685,470.886,-.282],[239.247,471.61,-.034],[235.761,471.544,.023]]
const wood=0x946444,green=0x24584c,yellow=0xe6b349,red=0xa34832
export function heritageTrees(data){
 const trees=data.t
 // The sentinel at the centre of the circular path is a redwood. LiDAR
 // identifies the crown heights, but not the species or shape of their tops.
 for(let t of trees){
  // The canopy fit for the Natchez by 820 Ramona placed the trunk
  // north of its tree well. Move the trunk and retain the centre of the crown.
  if(t[0]===80.4&&t[1]===467.4&&t[8]?.[0]===14){
   t[0]=80.314;t[1]=468.945;t[8][1]+=9;t[8][2]-=155
  }
  if(t[0]===257&&t[1]===471.5)t.splice(0,6,256.313,470.432,4,31.63,6.183,1.173)
  if(t[0]===224.5&&t[1]===438.5)t.splice(0,6,224.49,438.58,4,27.45,5.61,.866)
  if(t[0]===260&&t[1]===454.5)t.splice(0,6,260.581,454.26,2,6.264,2.47,.219)
 }
 if(!trees.some(t=>t[0]===233.874))trees.push([233.874,441.154,3,12.861,6.483,.774,0])
}
export function picnic(f,lv){
 if(!lv)return
 for(let d of [-1,1]){
  f.beam([d*.711,.026,-.791],[d*.711,.779,-.239],.093,.069,green,M.METAL)
  f.beam([d*.711,.026,.791],[d*.711,.779,.239],.093,.069,green,M.METAL)
  f.box(d*.711,.381,0,.083,.085,1.826,green,M.METAL)
  for(let t of [-1,1])f.box(0,.474,d*.77+t*.073,2.03,.086,.134,wood,M.PLANK)
 }
 for(let j=-2;j<=2;j++)f.box(0,.768,j*.151,2.112,.083,.141,tint(wood,1.065+.08*cos(j*1.47)),M.PLANK)
 if(lv===2)for(let s of [-1,1])for(let j=-2;j<=2;j++)f.pole(s*.7,j*.151,.809,.006,.016,0x69614f,M.METAL,.016,6)
}
export function swings(f,lv){
 for(let s of [-1,1]){
  let x=s*2.317
  for(let d of [-1,1])f.pipe([x,0,d*1.35],[x,2.871,0],.069,green,M.METAL,.061,7)
  f.ball(x,2.889,0,.127,red,M.METAL)
  f.pipe([x,1.041,-.852],[x,1.041,.852],.047,green,M.METAL)
 }
 f.pipe([-2.35,2.867,0],[2.35,2.867,0],.081,green,M.METAL,.081,9)
 for(let x of [-1.066,1.066]){
  for(let d of [-1,1]){
   f.pipe([x+d*.289,.446,0],[x+d*.447,2.806,0],.012,0xababa4,M.CHROME,.012,4)
   f.box(x+d*.451,2.796,0,.049,.184,.167,yellow,M.METAL)
  }
  f.box(x,.39,0,.454,.042,.247,0x393535)
  for(let d of [-1,1])f.beam([x+d*.217,.395,0],[x+d*.293,.484,0],.04,.233,0x393535)
 }
}
function slide(f,lv){
 const path=[[.379,1.592],[.91,1.592],[1.182,1.523],[1.61,1.259],[2.318,.649],[2.879,.331],[3.178,.257],[3.797,.238]]
 for(let j=1;j<path.length;j++){
  const [x,y]=path[j-1],[X,Y]=path[j]
  f.beam([x,y,0],[X,Y,0],.066,.731,0xc39e58,M.METAL)
  for(let d of [-1,1])f.beam([x,y+.098,.387*d],[X,Y+.098,.387*d],.217,.066,yellow)
 }
 for(let s of [-1,1]){
  f.pole(3.357,s*.254,.002,.243,.049,green,M.METAL)
  f.pole(-.69,s*.65,0,3.022,.083,green,M.METAL)
  f.pole(.68,s*.65,0,3.022,.083,green,M.METAL)
  if(lv)for(let j=-4;j<=4;j++)f.pole(j*.132,s*.63,1.6,.784,.019,red,M.METAL,.02,5)
  f.pipe([-.68,2.384,s*.63],[.68,2.384,s*.63],.047,red,M.METAL)
  f.beam([-2.647,.041,.51*s],[-.719,1.523,.51*s],.116,.073,green,M.METAL)
  f.pipe([-2.647,.846,.51*s],[-.719,2.315,.51*s],.047,red,M.METAL)
  f.pole(-2.647,.51*s,0,.842,.055,green,M.METAL)
 }
 f.box(0,1.54,0,1.499,.161,1.33,wood,M.PLANK)
 for(let i=0;i<8;i++)f.box(-2.588+i*.241,.158+i*.186,0,.319,.078,1.027,wood,M.PLANK)
 const top=f.p(0,3.921,0),points=[[-.916,-.916],[.916,-.916],[.916,.916],[-.916,.916]]
 for(let i=0;i<4;i++){
  const [x,z]=points[i],[X,Z]=points[(i+1)%4]
  f.b.tri(f.p(X,3.036,Z),f.p(x,3.036,z),top,red,M.TILE)
  f.beam([x,3.036,z],[X,3.036,Z],.117,.087,green)
 }
 f.ball(0,3.895,0,.121,yellow)
}
export function parkSign(f,l,name='Heritage Park'){
 const shade=0x35433a,stone=0xcbad84
 for(let s of [-1,1]){
  f.box(s*1.317,.711,0,.238,1.41,.227,stone,M.STONE)
  f.box(s*1.317,1.409,0,.297,.112,.309,0xd8be95,M.STONE)
 }
 f.box(0,.937,0,2.61,.768,.131,shade,M.PLANK)
 f.front(0,1.255,.069,2.376,.015,0xe4c788)
 f.front(0,.623,.069,2.376,.018,0xe4c788)
 sign(f,0,1.022,.076,2.219,.331,name,0xfff1cf,'Fraunces',520,1,false,true)
 sign(f,0,.747,.078,1.783,.104,'CITY OF PALO ALTO',0xe0cda5,'Sans',660,16)
}
const parkAnchor=[263.507,432.691,pi]
function park(b,_,l){
 const r=rng(58512)
 b.poly([enclosure],.123,0xd4b983,M.GRAVEL)
 let origin=new Frame(b,0,0,0,.129)
 const here=(x,z,a)=>origin.sub(x,z,a)
 for(let j=0;j<enclosure.length-2;j+=2){
  let [x,z,X,Z]=enclosure.slice(j,j+4),q=segment(b,x,z,X,Z)
  q.box(0,.167,0,q.len+.057,.181,.151,0xb5a286,M.STONE)
  if(j!==6&&j!==10&&j!==44){
   q.pole(-q.len/2,0,.173,1.108,.045,green,M.METAL,.048,7)
   for(let y of [.321,1.188])q.box(0,y,0,q.len,.051,.054,green,M.METAL)
   const n=ceil(q.len/.136)
   if(l)for(let k=1;k<n;k++)q.pole((k/n-.5)*q.len,0,.258,.962,.012,green,M.METAL,.012,4,false)
  }
 }
 if(l){
  for(let [x,z,m] of tables)picnic(here(x,z,m),l)
  swings(here(246.431,450.041,-.55),l)
  slide(here(232.415,458.818,.23),l)
  const q=here(238.517,455.283,.713)
  for(let i=0;i<8;i++){
   const a=i*pi/4,c=cos(a),s=sin(a)
   q.pipe([.21*c,1.115,.21*s],[1.674*c,.114,1.674*s],.03,red)
   for(let t of [.41,.89,1.321]){
    let h=1.279-t*.687
    q.pipe([c*t,h,s*t],[cos(a+pi/4)*t,h,sin(a+pi/4)*t],.024,green)
   }
  }
  q.pole(0,0,1.05,.125,.303,yellow)
 }
 parkSign(here(...parkAnchor),l)
 const beds=[[266.86,432.84,3.91],[287.9,432.954,4.647],[211.132,490.614,9.776],[226.41,490.491,2.82],[310.144,490.339,8.72],[322.727,490.339,5.656]]
 if(l)for(let [x,z,w] of beds)bed(here(x,z),0,0,0,w,1.191,l,r,r.pick(blooms))
 // Inside the ring the redwood emerges from a broad mulch bed.
 let q=here(256.313,470.432)
 q.pole(0,0,-.034,.029,4.261,0x786045,M.SOIL,4.259,28)
 if(l){
  for(let i=0;i<36;i++){
   let a=i*2.3975,d=r.b(2.487,4.596)
   tuft(q,d*cos(a),0,d*sin(a),r.b(.39,.829),r.b(.23,.611),r.pick(greens),r)
  }
  for(let i=0;i<30;i++){
   let a=i*2.3975,d=r.b(4.621,6.842)
   if(i%5===3)continue
   bush(q,d*cos(a),0,d*sin(a),r.b(.27,.72),r.b(.441,.811),r.pick(greens),r,l,i%3===1?r.pick(blooms):0)
  }
 }
 // Low benches around the trunk leave the circular trail open.
 if(l)for(let a of [-.34,.64,2.344,3.29,4.18]){
  let t=q.sub(5.68*cos(a),5.68*sin(a),a-pi*.5)
  bench(t,1.94,l)
 }
}
export function parks(world,insert){
 const g=world.nav
 insert(258,460,park,null,81)
 for(let j=0;j<enclosure.length-2;j+=2)if(j!==6&&j!==10&&j!==44)g.wall(...enclosure.slice(j,j+4),.082)
 for(let t of tables)g.rect(new Frame(null,...t),0,0,2.07,1.806)
 g.rect(new Frame(null,...parkAnchor),0,0,2.824,.298)
 g.rect(new Frame(null,232.415,458.818,.23),.37,0,6.321,1.469)
 g.disc(238.517,455.283,1.653)
 let a=new Frame(null,246.431,450.041,-.55)
 for(let s of [-1,1]){
  g.rect(a,s*2.317,0,.138,2.576)
  g.rect(a,s*1.066,0,.724,.317)
 }
 const q=new Frame(null,256.313,470.432)
 for(let a of [-.34,.64,2.344,3.29,4.18]){
  const bench=q.sub(5.68*cos(a),5.68*sin(a),a-pi*.5,.129)
  g.rect(bench,0,0,1.94,.588)
  seatRow(g,bench,'Heritage Park')
 }
 for(let [x,z,w] of [[266.86,432.84,3.91],[287.9,432.954,4.647],[211.132,490.614,9.776],[226.41,490.491,2.82],[310.144,490.339,8.72],[322.727,490.339,5.656]])g.rect(new Frame(null,x,z),0,0,w,1.06)
}
