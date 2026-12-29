// The restaurant's three mixes of seating are quite different. All
// heights in this file are relative to the finished oak floor.
import {pi,sin,cos,tint,M} from './palette.js'
import {lathe} from './tableware.js'
import {twoTops,chairPositions,gallerySeats,galleryD,galleryX,bryant,offered} from './zolaPlan.js'
export const leather=0x98482d,green=0x285244,ink=0x26211f,brass=0xb5824a,
 walnut=0x653822,pale=0xc89558,cloth=0xf0e2cb
const sides=[-1,1]

export function napkin(p,l){
 p.box(0,.012,0,.118,.018,.193,cloth,M.FABRIC)
 if(l!==2)return
 for(let i of [-1,1]){
  p.box(i*.061,.021,0,.009,.007,.182,0xb1aaa0,M.FABRIC)
  p.box(0,.023,i*.081,.121,.005,.007,0x88888c,M.FABRIC)
 }
 for(let k of [-1,1]){
  let q=p.sub(k*.033,0,.067*k)
  q.box(0,.032,.017,.012,.009,.157,0x99978d,M.CHROME)
  if(k<0){
   q.box(0,.034,-.059,.024,.007,.026,0x99988c,M.CHROME)
   for(let j of [-1.5,-.5,.5,1.5])q.box(j*.006,.035,-.092,.003,.004,.049,0xb7afa7,M.CHROME)
  }else q.box(.003,.035,-.066,.017,.004,.082,0xb1aa94,M.CHROME)
 }
}
export function stem(q,l,x,z,red=false){
 const p=q.sub(x,z)
 if(l!==2){
  p.pole(0,0,0,.12,.009,0xbbb8b1,M.CHROME,.007,6)
  p.pole(0,0,.118,.086,.047,0x9a8773,M.GLASS,.037,8)
  return
 }
 p.pole(0,0,.001,.004,.039,0xc0b7a7,M.CHROME,.033,13)
 p.pole(0,0,.004,.102,.005,0xada59b,M.CHROME,.004,6)
 lathe(p,[[.006,.105],[.034,.119],[.044,.137],[.047,.159],[.035,.214]],0x330000,78,13)
 p.pole(0,0,.213,.002,.0358,0xb4a589,M.CHROME,.035,14)
 if(red)lathe(p,[[.006,.108],[.033,.12],[.043,.138],[.045,.159],[.001,.161]],0x611a25,M.GLAZE,13)
}
export function votive(q,l,x=0,z=0){
 q.pole(x,z,.001,.079,.043,0xae794d,M.GLAZE,.047,9)
 q.pole(x,z,.079,.004,.047,brass,M.METAL,.047,9)
 if(!l)return
 q.pole(x,z,.079,.006,.043,0xfccf81,M.GLOW,.041,9)
 q.ball(x,.096,z,.008,0xffdb80,M.GLOW,.023,.009,6)
 if(l===2)for(let n=0;n<8;n++){
  let a=n*pi/4
  q.pole(x+.044*cos(a),z+.044*sin(a),.014,.061,.004,0xe2ac62,M.METAL,.005,4)
 }
}
function cover(p,l,k,plate){
 if(!l)return
 if(plate){
  p.pole(0,0,.002,.014,.118,0xe3d9c7,M.GLAZE,.136,16)
  if(l===2){
   p.pole(0,0,.016,.004,.136,0x895535,M.GLAZE,.136,20)
   p.pole(0,0,.02,.003,.127,0xf7eee0,M.GLAZE,.127,20)
  }
 }
 napkin(p.sub(0,0,.044*cos(k),plate?.025:.003),l)
 if(plate)stem(p,l,.191,-.084,k%4===0)
 if(l===2){
  const q=p.sub(-.163,-.07)
  q.pole(0,0,.004,.007,.039,0xac9f88,M.CHROME,.039,9)
  lathe(q,[[.038,.014],[.042,.097]],0x450000,78,9)
  q.pole(0,0,.095,.003,.041,0xbeb7aa,M.CHROME,.042,11)
 }
}
export function bentwood(p,l,tall=false,c=ink,cane=false){
 const h=tall?.756:.451,depth=.19
 p.pole(0,0,h-.041,.041,.237,cane?0x343029:c,M.FABRIC,.232,14)
 for(let s of sides)for(let t of sides)
  p.beam([.191*s,.014,.191*t],[s*.151,h-.03,t*.152],.026,.029,ink,M.METAL)
 if(!l)return
 if(tall){
  for(let s of sides){
   p.box(0,.329,s*.186,.387,.026,.024,brass,M.METAL)
   p.box(.184*s,.329,0,.022,.021,.383,ink,M.METAL)
  }
  if(c===ink)return
 }
 const z=depth+.044,y=tall?.278:.423
 for(let s of sides)p.pipe([s*.153,h-.067,-.145],[s*.218,h+y,-.138],.017,ink,M.METAL,.016,7)
 const at=(a,u)=>[.237*sin(a),h+u,-z*cos(a)]
 const n=l===2?9:5
 for(let j=0;j<n;j++){
  let a=j*2.197/n-1.098,b=a+2.197/n
  p.pipe(at(a,y),at(b,y),.021,ink,M.METAL,.021,6,false)
  if(cane||tall){
   p.b.quad(p.p(...at(a,.107)),p.p(...at(b,.107)),p.p(...at(b,y)),p.p(...at(a,y)),
    c,cane?M.FABRIC:M.MAPLE)
   if(cane&&l===2)for(let k=0;k<4;k++){
    let v=a+(b-a)*k/4
    p.pipe(at(v,.106),at(v,y),.0033,0x6a4c2d,M.MAPLE,.0033,4,false)
   }
  }
  if(l===2||cane)p.pipe(at(a,.101),at(b,.101),.013,ink,M.METAL,.012,5,false)
 }
}
export function banquette(q,w,l,c=leather,channel=.274,top=1.105){
 q.box(0,.196,0,w-.022,.383,.568,0x593220,M.MAPLE)
 q.box(0,.39,.025,w,.158,.646,c,M.FABRIC)
 q.box(0,.477,.036,w-.029,.018,.579,tint(c,1.034),M.FABRIC)
 q.box(0,(top+.402)/2,-.224,w,top-.402,.165,tint(c,.879),M.FABRIC)
 if(!l)return
 const n=Math.round(w/channel)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5),a=w/n
  const col=tint(c,.976+.041*sin(j*7.179))
  q.beam([x,.453,-.142],[x,top-.033,-.213],.145,a-.01,col,M.FABRIC)
  // A round welt catches the ceiling lights even at a grazing angle.
  q.pipe([x-a*.5+.003,top-.036,-.203],[x+a*.5-.003,top-.036,-.203],.043,col,M.FABRIC,.043,7)
  if(l===2)q.pipe([x+a*.5-.012,.464,-.071],[x+a*.5-.012,top-.044,-.142],.007,tint(c,1.12),M.FABRIC,.007,5,false)
 }
 q.pipe([-w*.5,.46,.321],[w*.5,.46,.321],.014,tint(c,1.128),M.FABRIC,.014,6,false)
}
export function pedestal(q,l,high=false){
 let y=high?1.045:.731
 q.pole(0,0,.006,.028,.225,ink,M.METAL,.208,14)
 q.pole(0,0,.034,y-.03,.038,ink,M.METAL,.038,7)
 if(l)q.pole(0,0,y-.044,.048,.132,ink,M.METAL,.151,8)
}
function gathering(p,l){
 p.box(0,.719,.001,1.395,.081,6.683,walnut,M.MAPLE)
 for(let s of sides)for(let j of [-1,0,1]){
  const x=s*.57,z=3.119*j
  p.box(x,.353,z,.089,.684,.087,0x573921,M.MAPLE)
  p.box(x,.114,z,.098,.035,.1,brass,M.METAL)
 }
 if(!l)return
 for(let k=-2;k<=2;k++)p.box(k*.274,.759,.002,.272,.008,6.66,tint(walnut,1+.067*sin(417*k)),M.MAPLE)
 for(let [i,D] of gallerySeats.entries()){
  const d=galleryD-D
  for(let s of sides)cover(p.sub(.484*s,d,-s*pi/2,.765),l,i+13,true)
  if(i%2===1)votive(p.sub(0,0,0,.766),l,0,d)
 }
 for(let s of sides)cover(p.sub(0,s*3.114,s<0?pi:0,.765),l,11,true)
}
function tub(p,l){
 const col=0x893b2e
 p.pole(0,0,.026,.399,.233,col,M.FABRIC,.306,22)
 p.pole(0,.037,.412,.057,.245,0x964634,M.FABRIC,.251,22)
 const n=l===2?17:9
 for(let j=0;j<n;j++){
  let a=(j/n-.5)*3.393,b=a+3.393/n
  const pt=(t,y,r)=>[r*sin(t),y*(.83+.07*cos(t)),-r*cos(t)]
  for(let z of [.271,.303])p.b.quad(p.p(...pt(a,.422,z)),p.p(...pt(b,.422,z)),p.p(...pt(b,1,z)),p.p(...pt(a,1,z)),col,M.FABRIC)
  p.pipe(pt(a,1,.282),pt(b,1,.282),.027,col,M.FABRIC,.027,7,false)
 }
}
function velvet(q,l){
 q.box(0,.394,0,.532,.117,.505,0x4b403b,M.FABRIC)
 q.box(0,.686,-.226,.531,.542,.082,0x483e38,M.FABRIC)
 for(let s of sides)for(let i of sides)
  q.beam([s*.247,.009,i*.238],[s*.211,.346,i*.202],.035,.034,ink,M.METAL)
 if(l===2){
  q.box(0,.712,-.169,.458,.425,.052,0x504640,M.FABRIC)
  q.box(0,.946,-.228,.519,.036,.083,0x4f4841,M.FABRIC)
 }
}
export function sitDown(b,l){
 const f=bryant(b)
 banquette(f.sub(-2.512,-9.312,-pi/2),7.563,l)
 banquette(f.sub(-3.272,-8.375,pi/2),7.359,l,0xac6646,.613)
 banquette(f.sub(-3.692,-11.703,0),1.572,l,0x995339,.502)
 banquette(f.sub(-.641,-.79,pi),3.458,l,0x893624,.306,.965)
 if(!l)return
 twoTops(b,(p,room,i)=>{
  pedestal(p,l)
  const west=room==='lounge',color=room==='dining'?0x885333:room==='wall'?0x654133:0x4f3027
  if(west)p.pole(0,0,.716,.041,.405,ink,M.STONE,.404,19)
  else p.box(0,.738,0,.791,.041,.768,color,M.MAPLE)
  const q=p.sub(0,0,0,.759)
  for(let s of sides){
   // Keep the server's side of the place setting clear during the pour.
   if(offered(room,i)&&s===(room==='dining'?-1:1))continue
   const u=west?q.sub(0,s*.171,s>0?0:pi):q.sub(s*.192,0,-s*pi/2)
   cover(u,l,i*2+s+1,room==='wall')
  }
  if(!offered(room,i))votive(q,l,west?.206:0,west?0:-.286)
 })
 chairPositions(b,(p,type)=>{
  if(type==='booth')return
  if(type==='tub'){tub(p,l);return}
  if(type==='gallery'){velvet(p,l);return}
  const tall=type==='bar'||type==='tall'
  bentwood(p,l,tall,type==='bar'?leather:type==='cane'?0xab8a61:ink,type==='cane')
 })
 gathering(f.sub(galleryX,-galleryD),l)
}
