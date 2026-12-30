import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {rounded} from '../stanfordMall/retail.js'
import {sides,visit} from './promenade.js'
import {tray,meals,tableBlock} from './dining.js'
import {install} from './structures.js'
import {ridge} from './rhGlass.js'

const taupe=0xaf9682,linen=0xf9efdd,sand=0xcab79d,aluminum=0x9b9187,walnut=0x5e4639,marble=0xe3dcd0
const ash=0x98816c,silver=0xb1afb4,chrome=0x9b8b81,copper=0x82441f
// Sweep a rounded padded profile around the seat in one piece. Short
// beams used to leave radial cracks on the outside of each bend.
function wrap(f,l,straight,r,z,y,Y,pad,c,angle){
 const b=f.b,n=l===2?12:l?7:4,pts=[]
 for(let i=-n;i<=n;i++){
  if(!i&&straight)continue
  const a=i/n*angle
  pts.push([Math.sign(i)*straight,a])
 }
 if(straight)pts.splice(n,0,[-straight,0],[straight,0])
 const m=pts.length,rows=[
  [0,y,0,-1],[.83,y+.009,.64,-.77],[1,y+.042,1,0],[1.061,Y-.078,1,.09],
  [.86,Y-.023,.814,.58],[.314,Y,.277,.961],[-.303,Y,-.324,.946],
  [-.865,Y-.022,-.804,.595],[-1,Y-.061,-.996,.077],[-1,y+.042,-1,0],[-.841,y+.009,-.643,-.766],[0,y,0,-1]
 ]
 const edge=(x,a,j)=>{
  const [dr,h]=rows[j],d=r+pad*dr
  return f.p(x+d*sin(a),h,z-d*cos(a))
 }
 b.space(m*rows.length,6*(m-1)*(rows.length-1))
 for(let j=0;j<rows.length;j++)for(let i=0;i<m;i++){
  const [x,a]=pts[i],[,,u,v]=rows[j]
  const ang=a+f.a
  const k=b.vert(edge(x,a,j),[u*sin(ang),v,-u*cos(ang)],c,M.FABRIC,i/(m-1),j*.083,.753+.247*Math.min(1,j*.38))
  if(i&&j){
   b.idx(k-m-1,k-1,k)
   b.idx(k-m-1,k,k-m)
  }
 }
 for(let s of sides){
  const x=s*straight,a=s*angle,p=f.p(x+r*sin(a),(y+Y)*.5,z-r*cos(a))
  for(let j=1;j<rows.length;j++){
   const A=edge(x,a,j-1),B=edge(x,a,j)
   b.tri(p,s===1?B:A,s===1?A:B,tint(c,.968),M.FABRIC)
  }
 }
}
function tub(f,l){
 rounded(f,.024,.405,.448,.422,.164,taupe,M.FABRIC,5)
 rounded(f,.395,.068,.457,.429,.135,sand,M.FABRIC,5)
 wrap(f,l,0,.269,.039,.409,.858,.034,taupe,1.321)
}
function set(f,l,who,k){
 const R=rng(k)
 for(let s of sides){
  const x=s*.161
  f.box(x,.012,0,s===1?.012:.014,.009,.19,silver,M.CHROME)
  if(s<0&&l===2)for(let i=-1;i<=1;i++)f.box(x+i*.008,.015,.103,.004,.008,.041,silver,M.CHROME)
  else f.box(x,.013,.07,.021,.008,.106,chrome,M.CHROME)
 }
 // Stemmed glasses, polished rim and two small pewter mills near
 // the centre line shared with the other setting.
 const q=f.sub(.218,.111)
 q.pole(0,0,.002,.008,.037,silver,M.CHROME,.037,9)
 q.pole(0,0,.01,.071,.008,silver,M.CHROME,.006,6)
 q.pole(0,0,.079,.039,.016,who?0x914421:silver,M.CHROME,.04,9,false)
 q.pole(0,0,.118,.058,.039,who?0x793722:0x938a7d,M.GLASS,.032,11,false)
 q.pole(0,0,.174,.006,.034,silver,M.CHROME,.035,11,false)
 if(!who){
  f.box(0,.015,0,.139,.029,.168,linen,M.FABRIC)
  f.box(.003,.031,.017,.146,.012,.112,marble,M.FABRIC)
  return
 }
 tray(f,l,marble,.141)
 if(k%2>.857){
  f.pole(-.018,.011,.028,.042,.083,copper,M.MATTE,.079,14)
  f.ball(-.021, .058,.014,.078,0xaa5529,M.MATTE,.023,.077,10)
  f.pole(.083,-.018,.027,.041,.035,silver,M.CHROME,.038,10)
  for(let i=0;i<12;i++)f.ball(R.b(-.079,.032),.082,R.b(-.024,.039),.009,R.pick([0x7a5a2b,0x413829,0x78592c]),M.MATTE,.007,.009,5)
 }else{
  f.ball(-.016, .051,.012,.081,0x6f3424,M.MATTE,.023,.052,10)
  f.ball(.054,.046,-.045,.048,0xd3a051,M.MATTE,.024,.044,7)
  for(let i=0;i<6;i++)f.ball(R.b(-.091,.01),.055,R.b(-.088,-.026),.022,R.pick([0x84913d,0x657b2c,0x516627]),M.MATTE,.016,.018,6)
 }
}
function salt(p,_,l){
 for(let s of sides){
  const c=s>0?aluminum:chrome
  const x=s*.04
  p.pole(x,0,.768,.052,.027,c,M.CHROME,.016,9)
  p.pole(x,0,.82,.036,.016,c,M.CHROME,.032,9)
  p.ball(x,.86,0,.031,c,M.CHROME,.021,.031,9)
  if(l)p.pole(x,0,.882,.01,.008,c,M.METAL,.009,6)
 }
}
function curvedBench(p,w,l){
 const ivory=0xe0cfb7
 rounded(p,.014,.291,w,.652,.114,ash,M.MAPLE,6)
 rounded(p,.297,.165,w,.632,.127,sand,M.FABRIC,6)
 wrap(p,l,w*.5-.462,.419,.192,.303,.957,.055,ivory,1.592)
}
export function rooftop(plan,deck){
 const u={...deck,q:deck.q.sub(ridge,0)},tables=[]
 function bench(x,z,w,a){
  const f=u.q.sub(x,z,a)
  install(plan,f,curvedBench,w,w/2+.621)
  tableBlock(plan,u,f,w,.601)
 }
 for(let s of sides){
  const a=s<0?0:pi
  for(let [j,x]of [-5.475,-2.443,.652,3.219].entries()){
   for(let k=0;k<2;k++){
    const z=s*(k?5.336:7.695),width=j===3?.893:1.448
    const dir=k?a+pi:a
    bench(x,z+s*.695*(k?-1:1),width+.443,dir)
    let guests=[
     [32,26,25,28],[31,28,0,0],[0,0,24,35],[27,33,0,0],
     [0,0,0,0],[30,21,22,34],[24,26],[0,0]
    ][2*j+(s>0?k:1-k)]
    tables.push([x,z,dir,width,guests,-1])
   }
  }
  for(let [i,z]of [-1.638,.001,1.64].entries()){
   const guests=(s===1?[[27,30],[0,0],[23,35]]:[[25,21],[30,24],[0,0]])[i]
   tables.push([s*4.941,z,pi*.5,.899,guests,0,true])
  }
 }
 meals(plan,u,tables,{place:tub,wood:marble,dish:set,surface:M.TRAVERTINE})
 for(let [x,z]of tables)install(plan,u.q.sub(x,z),salt,0,.31)
 visit(plan,u,[[6.579,-4.081,-2.933,44,linen],[-6.721,2.368,-.386,45,walnut]])
}
