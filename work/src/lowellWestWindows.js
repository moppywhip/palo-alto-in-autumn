// Five upper windows, in pairs of real louvered shutters, and two
// canted three-sash bows. The head shades on the upper sash are set
// independently of the lower rail and the darker insect screens.
import {M,pi} from './palette.js'
import {ring,span} from './willowApproachCraft.js'
import {front,facade,axis,trim,shutter,pale,board,slate,cream} from './lowellWestPlan.js'

const glass=0x455756,sill=0xccc6b6,green=0x313b39
function blinds(q,l,w,h){
 for(let s of [-1,1]){
  const shutterWidth=.396,d=s*(w/2+shutterWidth/2+.029)
  const t=q.sub(d,.007)
  t.box(0,0,.032,shutterWidth,h+.035,.07,green,M.PLANK,61)
  if(!l)continue
  for(let i of [-1,1]){
   t.box(i*.181,0,.071,.044,h+.024,.033,shutter,M.PLANK,61)
   t.box(0,i*(h/2-.014),.076,.317,.069,.032,shutter,M.PLANK,49)
   if(l===2)t.box(-s*.149,i*h*.332,.094,.068,.037,.037,0x262728,M.METAL)
  }
  t.box(0,-.047,.068,.317,.073,.039,shutter,M.PLANK,49)
  if(l===2){
   for(let i=1;i<21;i++){
    const y=(i-10.5)*h/21
    if(Math.abs(y+.047)<.063)continue
    t.front(0,y,.075,.319,.036,0x485450,M.PLANK)
   }
   t.pole(.074*s,.093,-h/2-.103,.155,.012,0x232929,M.METAL,.017,6)
  }
 }
}

// q is centred on the opening and faces out of the wall.
export function sash(q,l,w,h,shade,n=3,full=false){
 const h2=h*.5,W=w-.122,H=h-.138
 q.box(0,0,.033,w,h,.095,board,M.PLANK,61)
 q.front(0,0,.087,w-.058,h-.063,0x605956,M.MATTE)
 for(let s of [-1,1]){
  const x=.5*s*(w-.047)
  q.box(x,0,.077,.055,h,.082,trim,M.PLANK,13)
  q.box(0,s*(h-.029)/2,.081,w-.041,.061,.09,trim,M.PLANK,49)
 }
 const top=H/2
 for(let s of [-1,1]){
  const d=s>0?.101:.12
  const cloth=Math.min(top,Math.max(0,shade*H+(s-1)*H/4))
  const y=s*top/2
  if(cloth<top)q.front(0,y-cloth/2,d,W,top-cloth,s>0?glass:0x3c4f50,M.WINDOW)
  if(cloth>.0001)q.front(0,y+(top-cloth)/2,d,W,cloth,0xb0aca0,M.BLINDS)
  if(!l)continue
  for(let j=1;j<n;j++){
   const x=(j/n-.5)*W
   q.front(x,y,d+.007,.022,top,trim,M.PLANK)
  }
  for(let j=1;j<(full?3:2);j++){
   const Y=y+(j/(full?3:2)-.5)*top
   q.front(0,Y,d+.013,W+.022,.021,trim,M.PLANK)
  }
 }
 q.box(0,.004,.124,W+.022,.046,.067,trim,M.PLANK,61)
 if(l){
  q.box(0,-h2-.028,.105,w+.084,.06,.19,sill,M.PLANK,61)
  q.box(0,h2+.018,.071,w+.077,.046,.129,trim,M.PLANK,61)
  if(l===2)q.box(.007,-h2-.082,.075,w+.01,.044,.111,board,M.PLANK,45)
 }
}

const bow=[-1.302,0,-.552,.481,.552,.481,1.302,0]
function bay(q,l,g){
 if(g){g.poly(ring(q,bow),.089);return}
 const inner=[-1.395,-.013,-.594,.562,.594,.562,1.395,-.013]
 const base=.933,top=2.739
 const faces=(p,render)=>{
  for(let j=0;j<6;j+=2){
   const t=span(q,p[j],p[j+1],p[j+2],p[j+3])
   render(t,t.len,j/2)
  }
 }
 faces(bow,(t,width,j)=>{
  t.front(0,.507,0,width,.849,0xc6bba5,M.CLAP)
  t.front(0,1.851,0,width,1.839,cream,M.PLANK)
  sash(t.sub(0,.003,0,(base+top)/2),l,width-.136,top-base-.132,j===2?.187:0,j===1?3:2,true)
  for(let s of [-1,1])t.box(s*(width-.047)/2,1.848,.046,.041,1.786,.108,trim,M.PLANK,13)
  t.box(0,base-.054-.004*j,.067,width+.016,.101,.173,pale,M.PLANK)
  t.box(0,top+.021+.004*j,.067,width+.02,.101,.147,trim,M.PLANK,49)
  if(l){
   t.front(0,.649,.01,width-.09,.302,0xb7b09e,M.PLANK)
   t.front(0,.648,.018,width-.154,.234,0xd4cbbb,M.PLANK)
   t.box(0,.394,.029,width,.084,.085,board,M.PLANK,61)
  }
 })
 faces(inner,(t,width,j)=>{
  t.front(0,2.881,0,width,.192,trim,M.PLANK)
  t.box(0,2.968,.018,width+.004,.054,.071,pale,M.PLANK,61)
  if(l)t.box(0,2.795+.003*j,.013,width+.024,.042,.047,board,M.PLANK,61)
 })
 q.b.poly([ring(q,inner)],q.y+2.998,slate,M.ROOF)
}
function service(q,l){
 q.box(0,1.32,.038,.895,2.121,.107,0x726653,M.PLANK,61)
 q.front(0,1.321,.097,.797,2.014,0x857159,M.PLANK)
 sash(q.sub(0,.1,0,1.835),l,.72,.917,.89)
 for(let s of [-1,1]){
  q.box(.452*s,1.328,.088,.082,2.207,.131,trim,M.PLANK,61)
  q.front(s*.177,.9,.112,.317,.764,0x695b43,M.PLANK)
  q.front(s*.177,.9,.119,.278,.715,0x867053,M.PLANK)
 }
 q.box(0,2.447,.111,1.039,.091,.138,trim,M.PLANK)
 if(l)q.box(.305,1.189,.151,.07,.103,.121,0x9f7847,M.METAL,61)
}

export function windows(f,l,g){
 const q=front(f,axis,facade)
 for(let d of [-3.416,3.416])bay(q.sub(d,0),l,g)
 if(g)return
 const upper=[-4.515,-2.189,0,2.189,4.515]
 for(let i=0;i<upper.length;i++){
  const t=q.sub(upper[i],0,0,4.818)
  blinds(t,l,.965,1.344)
  sash(t,l,.965,1.344,[.319,.454,.538,.237,.381][i])
 }
 q.box(0,5.618,.019,11.175,.084,.082,trim,M.PLANK,61)
 if(l){
  for(let s of [-1,1]){
   q.pole(5.462*s,.135,.172,5.382,.042,pale,M.METAL,.042,7)
   q.pipe([5.462*s,5.479,.135],[5.462*s,5.777,.689],.043,pale,M.METAL)
   q.pipe([5.462*s,.219,.135],[5.462*s,.162,.398],.044,pale,M.METAL)
  }
 }
 // The paired side lights near each chimney remain visible beyond the side gates.
 for(let s of [-1,1]){
  const u=s<0?-.509:10.737
  for(let z of [4.058,7.972]){
   const t=f.sub(u,z,-s*pi/2)
   sash(t.sub(0,0,0,4.932),l,.937,1.193,.41)
   if(s<0)sash(t.sub(0,0,0,1.886),l,.901,1.404,.521)
  }
 }
 // Ground-floor east return and smaller roof gable overlooking the side garden.
 for(let x of [11.717,12.48,13.243])sash(front(f,x,4.784).sub(0,0,0,1.876),l,.668,1.443,.686,2)
 for(let z of [6.235,7.401,10.711])sash(f.sub(14.603,z,-pi/2,1.79),l,.91,1.428,.283)
 for(let z of [15.305,16.323])sash(f.sub(14.616,z,-pi/2,1.79),l,.855,1.37,.667)
 service(f.sub(14.603,9.21,-pi/2))
 for(let x of [1.265,2.388,5.094,6.136,7.178,9.603])sash(f.sub(x,16.504,0,1.742),l,.896,1.48,.371)
 for(let x of [11.979,13.114,14.147])sash(f.sub(x,18.536,0,1.891),l,.883,1.48,.703)
 for(let x of [4.987,6.779,8.571])sash(f.sub(x,13.718,0,5.718),l,1.165,1.298,.409)
 for(let z of [12.582,14.013,15.396])sash(f.sub(.064,z,pi/2,1.736),l,1.01,1.51,.852)
}
