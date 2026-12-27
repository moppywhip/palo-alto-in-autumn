import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// The two entrances along Alma have independent, round canopy frames.
// Keep their widths, shadows and the red loops in the sidewalk legible
// looking up Alma rather than baking those elements into a brick wall.
const brick=0xa1624b,capRed=0x914f39,putty=0xcfc2aa,metal=0xd2cdbe,blue=0x778d98,creamPanel=0xe3d8bd,shadow=0x39312f,brickBase=0x834538,steelBlue=0x606f73
const porch=3.564,terrace=7.438,facade=15.228
function archWindow(f,x,w,b,t,l,half=false,block=brick,voidOnly=false){
 const q=f.sub(x,0)
 let R=w/2,r=half?R:w*.127,y=t-r,a=(r*r+R*R)/(2*r),c=y+r-a
 const n=l===2?23:l?14:6
 function arc(k){return c+Math.sqrt(max(0,a*a-k*k))}
 q.front(0,(b+t)*.5,.026,w,t-b,voidOnly?0x38302c:l?0xb7cbd0:blue,voidOnly?M.MATTE:l?23:M.GLASS,[0,0,1,1])
 for(let j=0;j<n;j++){
  const a=R*(2*j/n-1),u=R*(2*(j+1)/n-1)
  q.b.quad(q.p(a,arc(a),.043),q.p(u,arc(u),.043),q.p(u,t+.016,.043),q.p(a,t+.016,.043),block,block===brick?M.BRICK:M.STUCCO)
 }
 q.box(0,b-.046,.069,w+.179,.114,.188,block===brick?brickBase:putty,M.STONE,61)
 if(!l)return
 for(let d of [-1,1])q.box(d*(R+.031),(b+y)/2,.041,.066,y-b,.126,0x544139,M.METAL,29)
 archBand(q,0,y,.092,w,r,.209,block===brick?0xbf9077:putty,block===brick?M.BRICK:M.STONE,l,n,block===brick&&l===2?0x9c5038:false)
 if(voidOnly)return
 let H=y-b,rows=max(3,round(H/.673)),m=max(3,round(w/.693))
 for(let i=1;i<rows+(half?0:1);i++)q.box(0,b+i*H/rows,.066,w,.039,.073,metal,M.METAL,29)
 for(let j=0;j<=m;j++){
  let k=w*(j/m-.5)
  let top=(half?y:arc(k))
  q.box(k,(b+top)*.5,.059,.041,top-b,.075,metal,M.METAL,29)
 }
 if(half){
  q.box(0,y,.049,w,.057,.084,metal,M.METAL,29)
  for(let i=1;i<=3;i++){
   let t=pi*i/4
   q.beam([0,y,.065],[R*cos(t),y+R*sin(t),.065],.043,.058,metal,M.METAL)
  }
  q.ring(0,y,.094,.452*R,.452*R,.047,metal,M.METAL,11)
 }
 if(l===2){
  q.box(0,b+.034,.087,w+.061,.059,.129,metal,M.METAL,29)
  if(t>7.2)q.box(0,b+H*.516,.078,w,.06,.101,metal,M.METAL,29)
 }
}
function bridgeRail(f,w,l,y=terrace,z=-.194){
 const q=f.sub(0,z)
 const n=max(2,round(w/1.873))
 for(let j=0;j<=(l?n:1);j++)q.box(w*(j/(l?n:1)-.5),y+.42,0,.067,.881,.063,metal,M.METAL)
 for(let j=l?0:2;j<3;j++)q.box(0,y+.214+j*.303,0,w+.074,.058,.063,metal,M.METAL)
}
function walkBand(q,w,n,l){
 const pitch=w/n
 q.flat(0,.154,.109,w,.245,capRed,M.BRICKWALK)
 const count=l===2?48:l?24:12
 for(let i=0;i<n;i++){
  const x=pitch*(i+.5)-w/2,a=q.sub(x,0)
  const p=(j,h,r)=>a.p(cos(pi*j/count)*r,h,sin(pi*j/count)*r+.063)
  let R=pitch*.441
  for(let j=0;j<count;j++){
   const b=a.b
   if(l===2)b.quad(p(j,.153,R),p(j+1,.153,R),p(j+1,.153,R-.326),p(j,.153,R-.326),0xdfc6a5,M.CONCRETE)
   b.quad(p(j,.154,R),p(j+(l===2?.956:1),.154,R),p(j+(l===2?.956:1),.154,R-.322),p(j,.154,R-.322),tint(0xb66751,j%9===1?.88:1),M.BRICKWALK)
  }
 }
}
function ledge(q,w,h,l){
 q.box(0,h-.061,-.038,w+.079,.133,.279,capRed,M.BRICK,61)
 bridgeRail(q,w-.103,l,h,-.058)
}
function gableWall(q,w,b,t,l,n=2){
 q.box(0,(b+t)*.5,-.196,w+.123,t-b,.461,creamPanel,M.STUCCO)
 let capWidth=w/n
 for(let j=0;j<n;j++)archWindow(q.sub(0,.036),capWidth*(j+.5)-w/2,min(2.73,capWidth-.739),b+.289,t-1.688,l,true,creamPanel)
 if(l)for(let j=0;j<n*2;j++){
  let x=capWidth*(j/2+.117)-w/2
  q.box(x,(b+t)/2,.048,.026,t-b,.045,0x948579,M.METAL,29)
 }
 q.box(0,t,.021,w+.149,.131,.183,0xb2a99a,M.METAL)
}
function archTower(q,b,w,l,portal=false){
 const t=14.938
 q.box(0,(b+t)/2,-.317,w,t-b,.651,brick,M.BRICK)
 archWindow(q,0,w*.532,b+.117,9.934,l,true)
 const hw=w*.636
 q.box(0,12.011,.068,hw,2.852,.195,0x503835,M.BRICK)
 archWindow(q.sub(0,.147),0,hw,10.609,15.222,l,true,brick,true)
 q.ring(0,15.222-hw/2,.188,hw/2,hw/2,.218,brick,M.BRICK,14)
 bridgeRail(q,hw+.071,l,10.647,.244)
 if(portal){
  q.box(0,1.517,.147,2.097,2.749,.163,shadow,M.METAL)
  door(q,0,.21,1.91,2.894,0x64574c,l,'',true,23)
  sign(q,0,2.622,.361,.627,.188,'100',paper,'Sans',560,6)
  q.box(0,2.913,.278,2.319,.113,.776,steelBlue,M.METAL)
 }
}
function bowCanopy(f,w,d,l){
 let n=l===2?17:l?9:6
 const p=(i,z)=>[w*(i/n-.5),2.461+.364*(1-(2*i/n-1)**2),z]
 for(let j=0;j<n;j++){
  let a=f.p(...p(j,d)),b=f.p(...p(j+1,d)),u=f.p(...p(j+1,0)),v=f.p(...p(j,0))
  f.b.quad(a,b,u,v,0x4a423b,M.METAL)
  const lining=([x,y,z])=>[x,y-.011,z]
  f.b.quad(lining(v),lining(u),lining(b),lining(a),0x39302c,M.METAL)
  f.b.quad(lining(a),lining(b),b,a,metal,M.METAL)
  if(l)for(let i=0;i<6;i++)f.beam(p(j,i*d/5),p(j+1,i*d/5),.026,.035,metal,M.METAL)
 }
 for(let k=-2;k<=2;k++){
  let x=w*k*.25
  f.box(x,2.435+.364*(1-k*k/4),d*.5,.035,.042,d+.038,metal,M.METAL)
 }
 for(let z of [d*.294,d*.864]){
  f.box(0,2.296,z,2.457,.115,.104,metal,M.METAL)
  for(let i of [-1,1]){
   f.pole(i*1.159,z,.155,2.184,.058,metal,M.METAL)
   if(l){
    f.pipe([i*1.157,2.336,z],[i*1.159,2.648,z],.029,metal,M.METAL)
    f.pipe([i*1.157,2.343,z],[0,2.798,z],.018,metal,M.METAL)
    f.pipe([i*1.157,2.343,z],[i*w*.499,2.454,z],.018,metal,M.METAL)
    f.pole(i*1.156,z,.142,.062,.096,putty,M.METAL,.096,9)
   }
  }
 }
}
const entries=[[-151.49,167.152,7.995],[-154.724,208.278,7.224]]
function westEntry(b,id,l){
 const [x,z,d]=entries[id],q=new Frame(b,x,z,pi/2)
 q.flat(0,.157,d/2,3.591,d+.524,0x9a5847,M.BRICKWALK)
 q.box(0,1.769,-.025,3.443,3.11,.083,0x473337,M.BRICK)
 door(q,0,.053,2.091,2.879,0x564540,l,'',true)
 if(l){
  sign(q,0,2.599,.187,.661,.173,'100',cream,'Sans',545,3)
  for(let i of [-1,1]){
   q.box(i*1.307,1.321,.083,.187,.466,.149,iron,M.METAL)
   q.box(i*1.307,1.389,.172,.128,.174,.074,0x777779,M.METAL)
   q.disk(i*1.307,1.203,.19,.026,.026,0x60cf72,M.GLOW)
  }
 }
 archTower(q,porch,3.421,l)
 bowCanopy(q,3.44,d,l)
}
function retainingPlanter(f,x,w,l){
 let q=f.sub(x,.464),R=rng(f.z+2176)
 q.box(0,.331,0,w,.432,.928,brick,M.BRICK)
 q.box(0,.548,0,w-.187,.039,.707,0x724e38,M.SOIL)
 if(l)for(let i=0;i<w/.484;i++)bush(q,-w*.495+.264+i*.469,.55,.014,.342,.276,R.pick([0x4a6248,0x526b4c,0x63784c]),R,l)
}
function barrel(q,w,d,l,glass=false,r=0){
 let R=r||w/2,n=l?14:7
 const pt=(i,z)=>[R*cos(i*pi/n),R*sin(i*pi/n),z]
 for(let i=0;i<n;i++){
  q.b.quad(q.p(...pt(i,d)),q.p(...pt(i+1,d)),q.p(...pt(i+1,0)),q.p(...pt(i,0)),glass?blue:putty,glass?M.GLASS:M.METAL)
  if(l&&glass)q.beam(pt(i,0),pt(i,d),.056,.057,metal,M.METAL)
 }
 for(let v of [q,q.sub(0,d)]){
  v.arch(0,-.059,0,w,R+.071,0x96857b,M.METAL,n)
  v.ring(0,0,.066,R,R,.082,metal,M.METAL,n)
 }
}
function rooftop(b,l){
 let f=new Frame(b,0,0,0,14.722)
 for(let [x,z,w,d] of [[-142.68,180.636,5.639,6.345],[-137.932,203.156,5.727,7.264],[-146.856,188.767,5.547,5.597],[-131.5,189.193,4.368,8.156],[-146.971,210.44,6.327,3.311]]){
  const v=f.sub(x,z)
  v.box(0,.5,d/2,w,1.036,d,0xafa591,M.TIN)
  barrel(v.sub(0,0,0,.966),w,d,l,true)
 }
 if(l)for(let j=-3;j<=3;j++){
  let x=-137.858+j*.614
  f.box(x,.381,196.047,.183,.737,6.556,putty,M.METAL)
  f.box(x,.814,196.036,.643,.082,6.184,steelBlue,M.METAL)
 }
}
function lowerFace(q,w,h,n,l,isBrick=true){
 const d=w/n
 for(let j=0;j<n;j++)archWindow(q,(j+.5)*d-w/2,d*.672,.563,h-.925,l)
 if(isBrick)walkBand(q,w,n,l)
}
function lessVisible(q,w,i,l){
 q.front(0,facade*.5,-.045,w+.119,facade,brick,M.BRICK)
 cap(q,w,facade,0xa06c5a,M.STONE)
 if(w<3.77)return
 const n=round(w/4.654),d=w/n
 for(let j=0;j<n;j++){
  let x=(j+.5)*d-w/2
  archWindow(q,x,d*.598,1.136,6.719,l)
  archWindow(q,x,d*.589,7.862,13.664,l,true)
 }
 if(i===0||i===29){
  q.box(0,1.612,.021,5.34,3.032,.169,brick,M.BRICK)
  q.box(0,1.744,.127,4.147,2.949,.169,0x584e4a,M.METAL)
  if(l)for(let j=0;j<11;j++)q.box(0,.448+j*.247,.249,4.01,.176,.104,0x948b7e,M.METAL)
  q.box(0,3.201,.572,5.669,.179,1.342,0x714941,M.METAL)
 }
}
function monument(b,r,l){
 const a=r[4]
 b.poly([a],7.318,0x958b7c,M.GRAVEL)
 // The four upper wings step in behind the exterior terraces.
 const roof=[-122.524,218.89,-122.09,180.77,-126.92,180.91,-126.45,160.02,-133.284,160.042,-133.8,155.554,-135.72,155.74,-135.757,156.59,-151.69,156.589,-151.651,165.326,-151.53,165.444,-151.338,169.024,-154.702,169.073,-154.518,172.646,-156.767,172.66,-156.832,177.011,-157.237,177.065,-157.135,204.51,-154.482,204.49,-154.741,209.878,-157.231,209.892,-157.228,214.291,-161.444,214.327,-161.49,219.077]
 b.poly([roof],15.048,0x98948a,M.GRAVEL)
 let world=new Frame(b)
 world.flat(-157.129,.141,185.636,11.776,67.074,0xc7bcac,M.CONCRETE)
 world.flat(-145.091,.141,151.311,22.618,2.461,0xcac1af,M.CONCRETE)
 perimeter(b,r,(q,w,i)=>{
  if(i===12||i===26){westEntry(b,i===12?0:1,l);return}
  if(i===5){
   archTower(q.sub(-.428,.067),.652,3.676,l,true)
   q.flat(0,.147,1.113,3.119,4.46,0xa75c43,M.BRICKWALK)
   return
  }
  if(i===6){
   q.front(0,terrace/2,-.009,w+.044,terrace,brick,M.BRICK)
   q.box(-1.669,11.201,-.316,1.089,7.744,.639,brick,M.BRICK)
   return
  }
  if(i<7||i===29){lessVisible(q,w,i,l);return}
  let h=([10,11,22].includes(i)?porch:i===20?10.592:terrace)
  q.front(0,h*.5,-.009,w+.053,h,brick,M.BRICK)
  if(i===7){
   lowerFace(q,w,h,4,l,false)
   ledge(q,w,h,l)
   let u=q.sub(-1.059,-4.194)
   gableWall(u,16.165,terrace-.127,facade,l,3)
   q.box(w*.376,11.283,-4.246,1.617,7.818,.416,creamPanel,M.STUCCO)
   return
  }
  if(i===22){
   const u=q.sub(0,-1.303)
   u.box(0,5.492,-.139,w+.187,3.936,.292,brick,M.BRICK)
   archWindow(u,0,w*.594,3.849,6.679,l)
   u.box(0,porch,.536,w+.031,.17,1.491,brick,M.BRICK)
   for(let side of [-1,1])u.box(side*(w/2-.115),5.473,.642,.236,3.913,1.347,brick,M.BRICK)
  }
  if(i===10){
   lowerFace(q,w,h,1,l,false)
   retainingPlanter(q,0,w-.324,l)
  }else if([8,18,24,28].includes(i))lowerFace(q,w,h,2,l,i!==8)
  else if(i===13||i===25||i===27||i===17){
   lowerFace(q,w,h,i===17?1:2,l,false)
  }else if(i===20){
   for(let s of [-1,1])archWindow(q,s*1.931,2.736,.591,9.706,l)
   walkBand(q,w,2,l)
  }else if(w>2.553)lowerFace(q,w,h,1,l,i===16)
  if(w>2.123)ledge(q,w,h,l)
 })
 perimeter(b,[0,0,0,0,roof],(q,w,i)=>{
  if(i<7||i>=23)return
  if(i===7)return
  let lo=(i===8||i===9)?porch-.24:terrace-.088
  if(i===10||i===18)return
  if(i===16){
   // The long arch beyond the north entry is set back from both
   // projecting podiums, with no terrace in front of its upper panes.
   gableWall(q,w,lo,facade,l,7)
  }else if(w>=2.141){
   gableWall(q,w,lo,facade,l,max(1,round(w/4.056)))
  }else q.box(0,(lo+facade)/2,-.039,w+.062,facade-lo,.221,creamPanel,M.STUCCO)
 })
 rooftop(b,l)
}
export const bigBrick={51653:monument}
export function canopyWalls(g){
 for(let [x,z,d] of entries){
  const f=new Frame(null,x,z,pi/2)
  for(let k of [-1,1])for(let step of [.294,.864])g.post(f,k*1.159,d*step,.08)
 }
 const e=edge([-155.34,161,-154.73,165.68],0)
 g.rect(new Frame(null,e.cx,e.cz,e.a),0,.469,e.w-.324,.887)
}
export function canopyGuest(dine,stand){
 stand(new Frame(null,-157.016,167.842,-.516),31)
}

