import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {hipTile} from './palyClass.js'

// The 1999 clinic buildings. Chalk-coloured render, thin ribbon courses,
// paired eaves brackets and punched vertical windows sit on a darker base.
// The four corner towers have their own pyramids above the low flat roofs.
export const chalk=0xefe4cb,sandstone=0xd9c6aa,lime=0xf5ead0,quoin=0xcab89f
export const travertine=0xd2bba1,umber=0x8c664e,copper=0x91664b,pink=0xb76952
export const fall=0xa9624e,darkClay=0x944c3a,orangeTile=0xbb6545,brick=0x8b4239
export const sepia=0x6a5747,dark=0x352f28,bronzed=0x524234,dove=0xf7f4e9
export const trim=0x665345,shadow=0x9d8e78,green=0x186954,teal=0x24737a
export const cool=0xb4b0a2,gray=0x8f9293,brass=0xb39159,black=0x302f2c
export const sage=0x727c66,moss=0x567143,olive=0x6e7834,jade=0x405844,soil=0x744834
export const darkBlue=0x193957,ocean=0x3e758e,water=0x6ba4ae,pool=0x4c838f
export const plaster=0xd7c7ae,light=0xfbd995,pale=0xf6e3bf,terrace=0xc3876c
export const post=0xbd755f,lead=0x6e7372,creamTile=0xe2ceb2,oliveDrab=0x858571
export const westFacing=pi/2,eastFacing=-pi*.5
export const Y=.174
export function roofArea(f,d,h,c=0xb7b2a8){
 let p=[]
 for(let i=0;i<d.length;i+=2){
  const [x,,z]=f.p(d[i],0,d[i+1]);p.push(x,z)
 }
 f.b.poly([p],h,c,M.ROOF)
}
// A thin stone sill bridges the stucco cheeks. Both levels of each
// window share the opening. Use the paper shades for closed rooms only.
export function casement(p,x,b,w,h,l,k=0,pair=false,c=chalk){
 const n=pair?2:1,lit=(k*17%13+13)%13,glass=lit<=2?M.BLINDS:M.WINDOW
 let y=b+h*.5
 p.box(x,y,.011,w+.104,h+.085,.089,tint(quoin,.608),M.CONCRETE,13)
 if(l){
  p.front(x,y,.058,w+.023,h+.031,bronzed)
  pane(p,x,w-.051,b+.048,b+h-.048,n,dark,glass,l,.076,lit%5===0?b+h*.862:0,.036,lit%3===0?0xabbaaf:0x8f9e9f)
  p.box(x,b-.038,.078,w+.186,.081,.314,quoin,M.STONE)
  p.box(x,b+h+.05,.049,w+.108,.089,.216,tint(c,1.046),M.STUCCO)
  for(let s of [-1,1])p.box(x+s*(w*.5+.091),y,.044,.113,h+.161,.181,c,M.STUCCO)
  if(l>1&&lit>=8)p.front(x,y+h*.379,.107,w-.097,h*.128,0xacafa4,M.BLINDS)
 }else p.front(x,y,.062,w,h,0x85939a,glass)
}
export function clinicEaves(q,w,y,l,step=4.741,depth=.788,color=lime,brackets=true){
 const n=max(1,round(w/step))
 q.box(0,y-.276,.095,w+.203,.271,.359,quoin,M.STONE)
 q.box(0,y-.146,depth*.369,w+.429,.179,depth+.139,color,M.STUCCO)
 q.box(0,y-.065,depth*.862,w+.468,.181,.146,umber,M.PLANK)
 q.box(0,y+.015,depth*.854,w+.482,.079,.249,copper,M.METAL)
 if(!l||!brackets)return
 for(let j=0;j<=n;j++){
  const X=(w-.743)*(j/n-.5)
  for(let d of [-.132,.132]){
   const x=X+d
   q.box(x,y-.338,.386,.102,.199,depth*.86,lime,M.STUCCO)
   q.beam([x,y-.693,.121],[x,y-.389,depth*.748],.103,.118,sandstone,M.STONE)
  }
 }
}
export function course(p,w,y,c=lime,d=.147){
 p.box(0,y,.036,w+.13,.179,d+.075,c,M.STUCCO)
 p.box(0,y-.142,.05,w+.081,.069,d*.718,quoin,M.STONE)
}
export function clinicWall(p,w,l,options={}){
 const {h=12.53,b=.081,start=3.642,courseY=7.741,top=8.966,middle=4.744,base=travertine,wall=chalk,step=3.168,ground=true,eave=true,pier=false,openings=true,lowOnly=false}=options
 p.box(0,(h+b)*.5,-.147,w+.007,h-b,.299,wall,M.STUCCO)
 if(b<start-.03){
  p.box(0,(start+b)*.5,-.054,w+.012,start-b,.139,base,M.STUCCO)
  p.box(0,b+.264,.009,w+.05,.515,.102,tint(base,.823),M.STONE)
  if(l&&w>1&&ground)for(let j=1;j<=5;j++)p.front(0,b+j*(start-b)/6,.022,w,.014,tint(base,.801))
 }
 if(start>b)course(p,w,start)
 if(courseY>b&&courseY<h-.981)course(p,w,courseY,lime,.186)
 if(eave)clinicEaves(p,w,h,l)
 if(pier||w<1.522||!openings)return
 const n=options.n||max(1,round(w/step)),pitch=w/n
 const ww=options.ww||min(1.101,pitch*.61)
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*pitch
  if(!lowOnly&&h>top+1.92&&b<top)casement(p,x,top,ww,options.h2||1.796,l,j+7,false,wall)
  if(h>middle+1.927&&b<middle)casement(p,x,middle,ww,options.h1||1.821,l,j*5+3,false,wall)
  if(ground&&b<.6)casement(p,x,.964,ww,1.643,l,j*3+1,false,base)
 }
}
export function services(q,w,d,h1,h2,l,c=0xb6b1a7,n=2){
 q.box(0,h1+.063,0,w,.19,d,lead,M.METAL)
 for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*pi*.5).sub(0,(j%2?w:d)*.5),W=j%2?d:w
  p.box(0,(h1+h2)/2,0,W+.035,h2-h1,.157,c,M.METAL)
  p.box(0,h2,.012,W+.185,.093,.189,cool,M.METAL)
  if(l)for(let i=1;i<round(W/.609);i++)p.box(-W*.5+.612*i,(h1+h2)/2,.092,.037,h2-h1,.055,gray,M.METAL)
 }
 const k=max(1,round(w/6))
 for(let j=0;j<k;j++){
  let p=q.sub(w*((j+.5)/k-.5),0)
  p.box(0,h1+.646,0,w/k*.696,1.152,d*.721,gray,M.METAL)
  p.box(0,h1+1.251,0,w/k*.715,.101,d*.733,0xaaa9a4,M.METAL)
  if(l)for(let i=0;i<n;i++){
   let z=d*.649*((i+.5)/n-.5)
   p.pole(0,z,h1+1.328,.08,min(d/n*.26,w/k*.249),lead,M.METAL,undefined,11)
  }
 }
}
function dial(p,l){
 const q=p.sub(0,.059,0,13.611)
 q.disk(0,0,.004,1.397,1.397,0xe9ddc9,M.PLA,l?42:18)
 for(let j=0;j<12;j++){
  let a=-pi*.5+j*pi/6,b=.057
  if(l){
   const numeral=['VI','V','IV','III','II','I','XII','XI','X','IX','VIII','VII'][j]
   let X=1.072*cos(a),Y=1.072*sin(a)
   for(let k=0;k<numeral.length;k++){
    const s=numeral[k],x=X+(k-(numeral.length-1)*.5)*.113
    if(s==='I')q.box(x,Y,.048,.035,.204,.041,bronzed,M.METAL)
    else for(let r of [-1,1])q.beam([x+r*.051,Y+.106,.048],[x-(s==='V'?0:r*.052),Y-.106,.048],.028,.036,bronzed,M.METAL)
   }
  }
  q.beam([(1.301-b)*cos(a),(1.301-b)*sin(a),.083],[1.301*cos(a),1.301*sin(a),.083],j%3?.049:.078,.069,bronzed,M.METAL)
 }
 for(let [a,d,w]of [[-.193,.782,.096],[-.959,1.127,.047]]){
  q.beam([-.167*cos(a),-.167*sin(a),.127],[d*cos(a),d*sin(a),.127],w,.057,dark,M.METAL)
 }
 q.disk(0,0,.181,.098,.098,brass,M.METAL,9)
}
export function turret(f,w,d,y,l,open=[0,1,2,3],clockSide=-1,b=.084){
 f.box(0,(y+b)*.5,0,w,y-b,d,chalk,M.STUCCO)
 hipTile(f,w+1.232,d+1.231,y+.046,1.316,min(w,d)*.51,l,orangeTile)
 for(let j=0;j<4;j++){
  const W=j%2?d:w,q=f.sub(0,0,j*pi*.5).sub(0,(j%2?w:d)*.5+.009)
  clinicEaves(q,W,y,l,3.57,.632)
  if(!open.includes(j))continue
  if(b<3.46){
   q.box(0,1.822,.029,W,3.474,.109,travertine,M.STUCCO)
   course(q,W,3.641)
  }
  if(j===clockSide)dial(q,l)
  else for(let i=-1;i<=1;i++)casement(q,i*1.216,y-3.297,.739,1.279,l,i+2)
  if(b<8.218)for(let x of [-1.211,1.211]){
   casement(q,x,8.714,1.097,1.956,l,(x>0?3:7)+j)
   if(b<4.22)casement(q,x,4.682,1.132,1.791,l,j*3+7)
  }
  if(b<1.012)for(let x of [-1.211,1.211])casement(q,x,.898,1.051,1.582,l,j*7+4,false,travertine)
  if(l)for(let x of [-1,1])q.box(x*(W*.5-.236),(y+b)*.5,.028,.213,y-b-.31,.089,wallWash(j),M.STUCCO)
 }
}
function wallWash(j){return j%2?0xe8dac5:0xeadfc9}
export function archPass(p,w,spring,rise,h,d,l,c=travertine,band=lime,ring=.138){
 let n=l?20:9,b=p.b
 let tip=j=>[w*.5*cos(j*pi/n),spring+rise*sin(j*pi/n)]
 for(let j=0;j<n;j++){
  let [x,y]=tip(j),[X,Y]=tip(j+1)
  b.quad(p.p(X,Y,0),p.p(x,y,0),p.p(x,h,0),p.p(X,h,0),c,M.STUCCO)
  b.quad(p.p(x,y,-d),p.p(X,Y,-d),p.p(X,h,-d),p.p(x,h,-d),c,M.STUCCO)
  b.quad(p.p(x,y,-d),p.p(x,y,0),p.p(X,Y,0),p.p(X,Y,-d),tint(c,.769),M.STUCCO)
  p.beam([x,y+.035,.063],[X,Y+.035,.063],ring,.139,band,M.STUCCO)
 }
}
export function clinicEntry(p,w,l,label,d=.132,h=2.851){
 const q=p.sub(0,d)
 q.box(0,(h+.175)/2,.032,w,h-.185,.343,bronzed,M.METAL)
 pane(q,0,w-.128,.264,h-.099,4,bronzed,M.SHOP,l,.209,2.274,.063,0x8e9c97)
 if(l){
  for(let s of [-1,1]){
   q.box(s*w*.242,1.274,.273,.099,2.075,.076,bronzed,M.METAL)
   q.pole(s*.123,.351,.872,.674,.024,silver,M.CHROME)
   for(let y of [.904,1.487])q.pipe([s*.123,y,.214],[s*.123,y,.348],.019,silver,M.CHROME)
  }
  q.box(0,.223,.278,w+.117,.092,.226,gray,M.METAL)
  q.front(0,1.347,.304,w*.932,.064,dove)
 }
 if(label){
  q.front(0,(h+2.279)*.5,.283,w-.183,h-2.352,teal,M.METAL)
  sign(q,0,(h+2.279)*.5,.301,w*.807,h-2.474,label,dove,'Sans',623,2)
 }
}
export function medicalCross(p,x,y,z,r){
 let q=p.sub(x,z,0,y)
 const cols=[dove,0x82b5b1,0x5e9e99,dove]
 for(let i=0;i<4;i++){
  for(let k=0;k<3;k++){
   let d=(k+.531)*r*.089,u=r*(.138+.128*k)
   const pt=(x,y)=>[x*cos(i*pi*.5)-y*sin(i*pi*.5),x*sin(i*pi*.5)+y*cos(i*pi*.5),.01]
   q.beam(pt(d,-r*.522+u*.648),pt(d,r*.061),r*.073,.014,cols[i],M.METAL)
  }
 }
}

