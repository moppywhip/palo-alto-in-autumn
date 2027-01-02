import {Frame,edge,up} from './mesh.js'
import {M,hypot,atan2,abs,max,min,clamp,floor,round,rng,tint,coal} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {blooms,greens,bush} from './garden.js'
import {finishes,knots,entry} from './houseform.js'
import {wall,roof,clearance} from './roof.js'
import {veranda,hood} from './recess.js'
import {portico} from './veranda.js'
import {frontGarden} from './frontgarden.js'
import {eastEscobita,escobitaBay} from './escobitaYards.js'

function bay(f,x,y,w,h,o,l){
 const q=f.sub(x,0),W=w*.5,b=w*.296,z=w*.217
 const {color,trim,shingles,side}=o
 let cells=[[-W,0,-b,z],[-b,z,b,z],[b,z,W,0]]
 let top=y+h*.5+.219
 for(let [u,v,a,k] of cells){
  let d=hypot(a-u,k-v)
  let wall=q.sub((u+a)/2,(v+k)/2,atan2(k-v,a-u))
  wall.front(0,top*.5,0,d+.02,top,color,side)
  wall.box(0,.35,.018,d+.032,.342,.067,o.foundation,M.STONE)
  wall.box(0,top-.037,.036,d+.115,.123,.151,trim,M.PLANK)
  wall.box(0,y-h*.5-.132,.056,d+.156,.115,.139,trim,M.PLANK)
  sash(wall,0,y,.016,d-.146,h,d>1.48?2:1,trim,l,o.panes,o.glass)
  let p0=q.p(u*1.042,top+.026,v+.095),p1=q.p(a*1.042,top+.026,k+.095)
  let P=q.p(0,top+.346,-.013)
  q.b.tri(p0,p1,P,shingles,o.finish)
 }
 for(let s of [-1,1])q.b.tri(q.p(s*W*1.042,top+.026,.095),q.p(s*W,top+.32,-.025),q.p(0,top+.346,-.013),shingles,o.finish,up)
}
function shutters(f,x,y,w,h,o,l){
 for(let s of [-1,1]){
  const q=f.sub(x+s*(w*.5+.291),.013,0,y)
  q.box(0,0,.03,.378,h+.128,.092,o.accent,M.PLANK,29)
  if(l===2)for(let j=0;j<12;j++)q.front(0,((j+.5)/12-.5)*h,.085,.281,.028,tint(o.accent,1.26))
 }
}
function arch(f,x,y,w,h,o,l){
 let z=.034,r=w*.5,h0=y-h*.5,c=y+h*.5-r
 f.arch(x,h0-.085,z,w+.233,h+.213,tint(o.color,.77),M.STUCCO,16)
 f.arch(x,h0,z+.025,w,h,o.glass,M.GLASS,16)
 f.ring(x,c,z+.06,r,r,.063,o.trim,M.PLANK,16)
 for(let v of [-1,1]){
  f.box(x+v*r,(c+h0)*.5,z+.056,.098,c-h0,.104,o.trim,M.PLANK,31)
  if(l===2)f.beam([x,c,.099],[x+v*r*.674,c+r*.729,.099],.034,.038,o.trim)
 }
 f.box(x,c,z+.059,w,.054,.046,o.trim,M.PLANK)
 f.box(x,y,z+.059,.047,h,.046,o.trim,M.PLANK)
 f.box(x,h0-.046,.108,w+.295,.124,.214,0xd4b696,M.STONE)
}
function attic(f,prof,o,l,w,top){
 if(w<2.11||!l)return
 for(let k=1;k<prof.length-1;k++){
  let [x,h]=prof[k],[u,a]=prof[k-1],[v,b]=prof[k+1]
  if(h-max(a,b)<.627||x-u<.811||v-x<.811)continue
  let rise=h-max(a,b)
  if(rise<.77)continue
  let beam=max(a,b)+.03
  if(o.type==='tudor'||o.craft||o.type==='queen'){
   let W=v-u
   beam=min(a,b)+.02
   if(beam>top+.213&&abs(a-b)<.631)f.box((u+v)/2,beam,.074,W,.138,.136,o.trim,M.PLANK)
   if(o.type==='tudor'&&beam>top+.213){
    let count=round(W/.936)
    for(let i=1;i<count;i++){
     let s=u+W*i/count,H=clearance(prof,s,.102)-beam-.19
     if(H>.221)f.box(s,beam+H*.5,.063,.113,H,.119,o.trim,M.PLANK)
    }
   }
   if(o.craft&&l===2)for(let z of [-1,0,1]){
    let s=x+z*.625*(z<0?x-u:v-x)
    let H=clearance(prof,s)
    f.box(s,H-.301,.201,.182,.21,.337,o.trim,M.PLANK)
    f.beam([s,H-.682,.065],[s,H-.277,.294],.104,.122,o.trim)
   }
  }
  let yh=h-.395
  if(yh<top+.54||h<3.67||min(x-u,v-x)<1.033)continue
  if(o.type==='queen'){
   let z=min(.389,rise*.221),c=h-z*2.034
   f.disk(x,c,.097,z,z,o.trim,M.PLANK,18)
   f.disk(x,c,.105,z*.784,z*.784,o.glass,M.GLASS,18)
   f.front(x,c,.12,.044,z*1.739,o.trim)
   f.front(x,c,.12,z*1.739,.044,o.trim)
  }else if(o.mission){
   for(let j=-1;j<=1;j++){
    f.disk(x+j*.239,h-.572,.098,.10,.102,0x9f633a,M.TILE,9)
    f.disk(x+j*.239,h-.572,.114,.071,.071,0x3c261e,0,9)
   }
  }else if(rise>1.971&&h-top>2.15&&(v-u)>4.91){
   sash(f,x,h-1.294,.064,1.154,.891,2,o.trim,l,2,o.glass)
  }else{
   let y=h-min(rise*.58,.73)
   f.box(x,y,.098,.684,.345,.084,o.trim,M.PLANK)
   for(let j=-2;j<=2;j++)f.front(x,y+j*.059,.151,.577,.039,tint(o.accent,.681))
  }
 }
}
function windows(f,w,i,prof,row,o,en,street,l){
 let primary=en.door&&row[5]===i
 if(!l&&!street)return
 const r=rng(row[0]*121+i*37.5)
 let base=o.base,low=o.low,craft=o.craft
 let levelH=low?2.787:o.classical?3.093:o.mission?3.04:2.961
 let highest=max(...prof.map(p=>p[1])),lowEnd=min(prof[0][1],prof[prof.length-1][1])
 let trim=o.trim,which=o.type,wrap=primary&&en.cover
 const inset=primary&&en.recess
 if(l&&w>1.24){
  if(!inset)f.box(0,base+.04,.036,w+.081,.129,.102,tint(trim,.893),M.PLANK,29)
  if(o.side!==M.STUCCO&&o.type!=='modern'){
   for(let s of [-1,1]){
    let k=s*(w*.5-.059),h=clearance(prof,k,.112)-.111
    let foot=inset?en.ceiling:base
    if(h>foot+.133)f.box(k,(foot+h)*.5,.036,.131,h-foot,.086,trim,M.PLANK,29)
   }
  }
  if((o.craft||o.type==='prairie'||o.classical)&&lowEnd>base+levelH+1.284&&clearance(prof,0,w)>base+levelH+.16)
   f.box(0,base+levelH,.052,w+.063,o.craft?.205:.138,.137,trim,M.PLANK,29)
  if(l===2&&!inset&&street&&w>3.3&&r()<.683){
   let x=(w*.5-.202)*(r()<.5?-1:1),Y=clearance(prof,x)-.114
   let c=tint(trim,.87)
   f.pole(x,.104,.276,Y-.518,.043,c,M.METAL,.044,6)
   f.pipe([x,Y-.249,.104],[x,Y-.043,.297],.042,c,M.METAL)
   f.pipe([x,.129,.387],[x,.297,.104],.042,c,M.METAL)
   for(let k=1;k<Y-.39;k+=1.855)f.pole(x,.104,k,.038,.052,trim,M.METAL,.052,6)
  }
 }
 if(w<1.29)return
 // The upper rooms often sit partly in the roof. Fit their sill and
 // transom to the space under the eave instead of requiring a full storey.
 if(highest-base>=4.277&&highest-base<5.869)levelH=clamp((highest-base)*.535,2.621,levelH)
 let possible=min(4,max(1,1+floor((highest-base-1.727)/levelH)))
 let ledge=.269,top=base+2.138,room=o.low?3.956:o.craft?3.044:o.classical?2.83:3.37
 let wantShutters=(o.classical||which==='ranch')&&r()<.475
 let big=primary&&(which==='queen'||which==='early'||which==='tudor'||o.craft)&&r()<.56
 for(let j=inset?1:0;j<possible;j++){
  let bottom=base+levelH*j
  let slots=[]
  if(j===0&&primary){
   let margin=en.cover?min(1.152,max(.862,(en.width-.364)*.33)):1.038
   slots.push([ledge-w*.5,en.dx-margin],[en.dx+margin,w*.5-ledge])
  }else slots.push([ledge-w*.5,w*.5-ledge])
  for(let [start,end] of slots){
   let span=end-start
   if(span<.827)continue
   let count=max(1,round(span/room)),pitch=span/count
   for(let k=0;k<count;k++){
    let x=start+(k+.5)*pitch
    if(wrap&&j===0&&abs(x-en.px)>en.width*.5&&abs(x-en.px)<en.width*.5+.17)continue
    let multi=low||o.craft||o.type==='new'||which==='queen'&&!j
    let W=clamp(pitch*(o.type==='modern'?.839:multi?.747:.514),.534,min(pitch-.221,low?3.596:o.craft?2.742:1.836))
    let H=clearance(prof,x,W+.13)
    let sill=bottom+(o.type==='modern'?.334:j===0&&low?.761:.773)
    let cap=bottom+(low?2.166:2.358)
    let topY=min(cap,H-.341)
    if(j>0&&H>bottom+1.53&&H<bottom+2.376)sill=bottom+.593
    if(wrap&&j===0&&abs(x-en.px)-W*.5<en.width*.5)topY=min(topY,en.ceiling-.315)
    if(j===1&&wrap&&abs(x-en.px)-W*.5<en.width*.52){
     if(en.gable&&abs(x-en.px)<en.width*.51)sill=max(sill,en.ceiling+.263+min(1.716,en.width*(o.type==="tudor"?.49:.278))*(1-max(0,abs(x-en.px)-W*.5)/(en.width*.55)))
     else sill=max(sill,en.ceiling+.79)
    }
    if(topY-sill<.684||!j&&primary&&abs(x-en.dx)<W/2+.626)continue
    let y=(sill+topY)*.5,h=topY-sill
    top=max(top,topY)
    let count=multi&&W>1.333?min(4,max(1,round(W/(low?1.043:.76)))):1
    if(big&&j===0&&pitch>2.56&&l>0&&en.depth>2.3&&(!en.cover||abs(x-en.px)>en.width*.5+pitch*.45)&&H>topY+.643){
     bay(f,x,y,min(3.273,pitch-.29),h,o,l);big=false;continue
    }
    if(o.mission&&!j&&street&&l&&h>1.326&&W>1.027){
     arch(f,x,y,min(W,1.776),h,o,l);continue
    }
    sash(f,x,y,0,W,h,count,trim,l,l===2?o.panes:1,o.glass)
    if(l&&wantShutters&&pitch>W+1.176)shutters(f,x,y,W,h,o,l)
    if(l===2&&street&&j===1&&W>1.276&&o.mission){
     f.box(x,sill-.182,.265,W+.315,.141,.638,o.foundation,M.STONE)
     spindles(f,x,.532,sill-.163,W+.25,.792,coal,1,false)
    }
    if(l===2&&street&&j===0&&(o.classical||o.craft)&&r()<.276){
     f.box(x,sill-.205,.202,W+.095,.217,.357,o.accent,M.PLANK)
     f.box(x,sill-.099,.212,W+.173,.051,.412,tint(o.accent,1.27),M.PLANK)
     let fl=r.pick(blooms)
     for(let j=-2;j<=2;j++)bush(f,x+j*W*.217,sill-.152,.273,.227,r.b(.211,.356),r.pick(greens),r,1,fl)
    }
   }
  }
 }
 if(street)attic(f,prof,o,l,w,top)
}
export function residence(b,row,l,nav,estimated,garage){
 let o=finishes(row),en=entry(b,row,o)
 if(row[0]===49881)eastEscobita(o,en,nav)
 if(nav){
  if(en.door&&en.depth>.46){
   if(en.cover)nav.rect(en.f,en.px,en.d*.5,en.width,en.d,.091)
   else nav.rect(en.f,en.dx,en.d*.5,min(1.613,en.width),en.d,.071)
  }
  frontGarden(en,o,l,nav);return
 }
 const [id,kind,h,rise,p,iz,ds,visible]=row
 if(row[10])roof(b,row,l,o)
 else estimated(b,row,l,o)
 for(let i=0;i<p.length*.5;i++){
  let e=edge(p,i)
  if(e.w<.031)continue
  let prof=knots(row,i,e.w),f=new Frame(b,e.cx,e.cz,e.a)
  if(en.recess&&i===iz)wall(f,prof,en.ceiling,o.color,o.side,null)
  else wall(f,prof,o.base,o.color,o.side,o.foundation)
  if(kind===5){
   if(l&&i===iz)garage(f,e.w,h,false,o.color,o.trim,l)
   continue
  }
  if(id===49881&&i===15){escobitaBay(f,l);continue}
  let street=i===iz||visible.includes(i)
  windows(f,e.w,i,prof,row,o,en,street,street?l:l===2?1:0)
 }
 if(kind===5)return
 if(en.recess)veranda(en,o,l)
 else{
  portico(en,o,l)
  if(en.stoop)hood(en,o,l)
 }
 frontGarden(en,o,l,null)
}
