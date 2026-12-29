// A shop move in progress. The split former 1020 unit faces Garden Walk.
// On the opposite side the optician was announced but not yet open.
// Keep both fronts legible, with no fabricated replacement business.
import {M,pi,TAU,sin,cos,rng} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {aa,line,wCrew,wVar,fore,wBay,wDenim,rise} from './aaPlan.js'
import {letters,wall,rail,glow,brass,milk,chrome,black} from './shopfront.js'
import {casement,address} from './lease.js'
import {box} from './retail.js'
import {high} from './aaShell.js'

const blue=0x14345a,silk=0xfbefe0,ivory=0xe6dac8,reed=0xc2ab89,ink=0x252826
const cherry=0xaa422d,gun=0x494c4a
function vine(){
 return pic('ssc-1020-garden',941,739,(g,w,h)=>{
  g.fillStyle='#e3ddc6';g.fillRect(0,0,w,h)
  let R=rng(653)
  for(let i=0;i<27;i++){
   const x=R()*w,z=R()*h,k=.413+R()*.863
   g.save();g.translate(x,z);g.rotate(R()*TAU);g.scale(k,k)
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-89,134,34,316);g.strokeStyle='#826842';g.lineWidth=6;g.stroke()
   for(let j=0;j<5;j++){
    g.beginPath();g.ellipse(j%2?17:-63,79+j*33,21,61,j%2?.8:-.9,0,TAU);g.fillStyle=R.pick(['#516047','#374836','#919450','#789261','#6f7752']);g.fill()
   }
   let c=R.pick(['#dc8d36','#b94b2d','#f8f3e4','#984a42','#e7ac91'])
   for(let j=0;j<8;j++){
    g.beginPath();g.ellipse(33,0,46,19,0,0,TAU);g.fillStyle=c;g.fill();g.rotate(TAU/8)
   }
   g.beginPath();g.arc(0,0,23,0,TAU);g.fillStyle='#d1a647';g.fill()
   g.restore()
  }
 })
}
function spectacles(){
 return pic('ssc-1070-optical',931,521,(g,w,h)=>{
  g.fillStyle='#d0e2dc';g.fillRect(0,0,w,h)
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){
   let c=['#b38950','#142d51','#974d43','#3b3d37','#27617f'][(2*i+j)%5]
   g.save();g.translate((i+.5)*w/4,(j+.5)*h/5);g.rotate((i*.063-j*.151)+.19)
   for(let k of [-1,1]){
    g.beginPath();g.ellipse(k*46,0,37,22+(i+j)%4*3,0,0,TAU);g.strokeStyle=c;g.lineWidth=9;g.stroke()
    g.fillStyle='#f9eccf';g.fill()
   }
   g.beginPath();g.moveTo(-13,-8);g.quadraticCurveTo(0,-16,13,-8);g.stroke()
   g.restore()
  }
 })
}
function north(b,k,l){
 let q=aa(b).sub(wVar,fore,pi),w=wVar-wCrew
 wall(q,0,w,3.804,high-3.804,ivory,M.STUCCO,.237)
 for(let [x,X]of [[0,.556],[5.521,5.915],[w-.519,w]])wall(q,x,X,0,3.805,reed,M.LIMESTONE,.214,.015)
 for(let [x,X]of [[.557,5.514],[5.916,w-.519]])casement(q,l,x,X,.146,3.833,3,gun,-.098,.205,2.734)
 rail(q,0,w,3.874,.492,.102,ink,.047)
 // The shell behind the panels is visibly empty above hoarding height.
 wall(q,.119,w-.123,.044,3.715,0x9b937e,M.STUCCO,.091,.182)
 wall(q,0,w,0,high,0x817e75,M.STUCCO,.139,-2.412)
 for(let x of [.09,w-.091])wall(q.sub(x,0,-pi/2),0,2.429,0,high,ivory,M.STUCCO,.178,.081)
 if(!l)return
 const plate=vine()
 for(let i=0;i<3;i++)q.front((i+.5)*(w-.407)/3+.204,1.898,.189,(w-.405)/3,3.619,silk,M.SIGN,plate)
 for(let j=0;j<=9;j++)q.box(.167+j*(w-.334)/9,1.887,.208,.028,3.71,.034,ivory,M.METAL)
 // A relocation card for the new suite across the pear court.
 let p=q.sub(5.649,.238)
 p.box(0,1.983,.019,3.584,1.882,.065,silk,M.MATTE)
 sign(p,0,2.381,.063,2.216,.406,'J.CREW',ink,'Serif',657,3)
 sign(p,0,1.839,.067,2.741,.142,'NOW OPEN ON PEAR LANE',ink,'Sans',567,4)
 sign(p,0,1.493,.067,1.411,.151,'SUITE 1240',ink,'Sans',628,6)
 address(q,l,.484,3.753,.224,.54,1020,milk)
 for(let x of [.411,5.632,w-.422]){
  q.box(x,4.111,.077,.182,.298,.231,gun,M.METAL)
  q.box(x,4.006,.273,.141,.029,.153,glow,M.GLOW)
 }
}
function south(b,k,l){
 let q=aa(b).sub(wBay,rise),w=wDenim-wBay
 wall(q,0,w,3.61,high-3.61,0xdacbb4,M.STUCCO,.225,.072)
 rail(q,0,w,4.944,.285,.069,0xb2a38d,-.012)
 rail(q,0,w,5.052,.423,.131,ivory,.046)
 for(let [x,X]of [[0,.425],[w-.425,w]])wall(q,x,X,0,3.61,ivory,M.LIMESTONE,.271,.068)
 casement(q,l,.443,w-.444,.135,3.63,8,blue,-.149,.136,2.417)
 wall(q,.12,w-.12,.015,3.674,blue,M.STUCCO,.119,.143)
 if(!l)return
 let art=spectacles()
 for(let s of [-1,1])q.front(w*.5+s*w*.348,1.853,.164,w*.267,3.257,milk,M.SIGN,art)
 rail(q,0,w,3.697,.318,.097,0x2b485a,.058)
 rail(q,0,w,.167,.331,.322,0x2b485a,.061)
 for(let j=0;j<=10;j++)q.box(.157+j*(w-.314)/10,1.844,.185,.017,3.603,.022,0x849ea3,M.METAL)
 q.box(w*.5,1.887,.191,w*.387,2.241,.071,blue,M.METAL)
 sign(q,w*.5,2.281,.238,3.868,.379,'WARBY PARKER',silk,'Serif',584,7)
 sign(q,w*.5,1.463,.238,2.339,.18,'COMING SOON',silk,'Sans',641,7)
 address(q,l,5.97,3.434,.214,.493,1070,silk)
 for(let x of [1.153,4.158,7.113,10.655]){
  q.box(x,3.916,.147,.111,.083,.393,ink,M.METAL)
  q.box(x,3.853,.326,.209,.121,.132,blue,M.METAL)
  q.box(x,3.782,.326,.163,.023,.084,glow,M.GLOW)
 }
}
export function aaChange(plan){
 plan.add(...line((wVar+wCrew)*.5,fore),8.238,north)
 plan.add(...line((wBay+wDenim)*.5,rise),7.12,south)
 let q=aa(null)
 box(plan,q,(wVar+wCrew)*.5,fore,wVar-wCrew,.462)
 box(plan,q,(wBay+wDenim)*.5,rise,wDenim-wBay,.441)
}
