// The Willows Market. Heights relative to Middlefield Road. The low
// round roof behind the wood fascia is sampled along its actual curve,
// so the profile is also visible through the trusses from the shop.
import {M,pi,min} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'
import {middlefield,front,end,threshold,posts,willowLights} from './willowsPlan.js'
const green=0x2e4d3b,red=0x90352a,ash=0x74685b,milk=0xede1c7,sand=0xe0cfaa
const truss=0xb68a5b,trim=0xb2926e,dark=0x473b33,tin=0x807967
const L=-10.486,R=10.599,back=-30.617
export const barrel=(x,z)=>7.075+.00464*x-.022356*x*x-.02498*z
const parapet=x=>min(7.514,7.944-.0247*x*x)
const quad=(q,a,b,c,d,color,m=M.METAL)=>q.b.quad(q.p(...a),q.p(...b),q.p(...c),q.p(...d),color,m)
function bowed(f,l){
 const N=l===2?40:l?28:18,face=-7.311,rear=-24.879
 const p=(i,z,offset=0,x=L+(R-L)*i/N)=>[x,barrel(x,z)+offset,z]
 const dir=(i,z,y)=>[L+(R-L)*i/N,y,z]
 const wall=(i,z)=>[L+(R-L)*i/N,parapet(L+(R-L)*i/N),z]
 for(let i=0;i<N;i++){
  const a=p(i,face),b=p(i+1,face),c=p(i+1,rear),d=p(i,rear)
  quad(f,a,b,c,d,0xe7dfd3,M.TIN)
  quad(f,p(i,rear,-.173),p(i+1,rear,-.173),p(i+1,face,-.173),p(i,face,-.173),0xd5c3a6,M.PLANK)
  const frontZ=face+.061
  quad(f,dir(i,frontZ,3.36),dir(i+1,frontZ,3.36),wall(i+1,frontZ),wall(i,frontZ),sand,M.STUCCO)
  quad(f,p(i+1,face,-.174),dir(i+1,face,3.19),dir(i,face,3.19),p(i,face,-.174),milk,M.PLANK)
  quad(f,dir(i+1,rear,3.69),dir(i,rear,3.69),d,c,0xddcdb1,M.STUCCO)
  f.beam(wall(i,frontZ),wall(i+1,frontZ),.092,.224,tin,M.METAL)
  if(l&&i%2===0)f.beam(a,d,.034,.037,0xe6e3de,M.METAL)
 }
 // Parapet lettering and the front ventilation louvres.
 sign(f,.004,6.627,face+.078,8.726,.697,'THE WILLOWS MARKET',0x595341,'Serif',700,2,false,true)
 sign(f,.004,6.653,face+.114,8.71,.699,'THE WILLOWS MARKET',green,'Serif',700,2,false,true)
 for(let x of [-5.463,5.402])for(let j=0;j<4;j++)f.box(x,6.364+j*.081,face+.103,1.288,.038,.076,ash)
 for(let s of [-1,1]){
  const a=s<0?L:R
  const edge=[a,barrel(a,face),face],tail=[a,barrel(a,rear),rear]
  quad(f,[a,.09,rear],[a,.09,face],edge,tail,0xd1bfa1,M.STUCCO)
  f.beam(edge,tail,.181,.147,ash,M.METAL)
  f.box(a-s*.093,2.243,-16.523,.159,4.284,18.719,0xf4ecd8,M.STUCCO)
  f.box(a-s*.091,4.504,-16.064,.149,.588,17.476,0x716447,M.PLANK)
  for(let j=0;j<6;j++)f.box(a+.003*s,2.401,-9.664-j*2.839,.14,4.616,.108,sand,M.STUCCO)
  f.pipe([a+s*.096,barrel(a,face),face-.363],[a+s*.096,.182,face-.363],.067,ash,M.METAL)
 }
 f.box(.067,2.319,-27.813,21.052,4.496,5.599,sand,M.STUCCO)
 quad(f,[L,6.858,-24.936],[R,6.858,-24.936],[R,7.05,back],[L,7.05,back],0xdccfaf,M.TIN)
 for(let s of [-1,1]){
  const a=s<0?L:R
  quad(f,[a,4.33,back],[a,4.33,-24.925],[a,6.935,-24.925],[a,7.14,back],0xd6c5a3,M.STUCCO)
  f.beam([a,6.937,-24.926],[a,7.149,back],.162,.148,tin)
 }
 f.box(.06,5.707,back-.01,21.112,2.981,.14,0xe5d3b8,M.STUCCO)
 f.box(.037,7.19,back,21.227,.153,.236,tin,M.METAL)
 f.box(.216,1.655,back-.147,4.126,3.12,.166,0xaeaba1,M.METAL)
 if(l)for(let j=0;j<18;j++)f.front(.216,.287+j*.164,back-.238,4.062,.022,tin,M.METAL)
}
function ribs(f,l){
 // Clear-span bowstring trusses with tie rods and wooden diagonals.
 for(let j=0;j<5;j++){
  const z=-8.18-3.806*j
  f.box(.048,4.67,z,21.025,.18,.191,truss,M.PLANK)
  for(let s of [-1,1]){
   for(let i=0;i<6;i++){
    const a=.046+1.714*s*i,b=a+1.714*s
    const h=barrel(a,z)-.196,H=barrel(b,z)-.196
    f.beam([a,h,z],[b,H,z],.165,.202,truss,M.PLANK)
    if(!l)continue
    if(i||s===1)f.pipe([a,h,z],[a,4.584,z],.018,ash,M.METAL)
    f.beam([a,4.695,z],[b,H-.042,z],.116,.149,trim,M.PLANK)
    if(l===2)for(let k of [1,-1]){
     f.box(b,4.676,z+k*.109,.168,.216,.029,tin,M.METAL)
     f.pipe([b,4.683,z+k*.114],[b,4.683,z+k*.131],.024,dark,M.IRON)
    }
   }
  }
 }
 for(let x=-9;x<=9;x+=1.5)f.box(x,barrel(x,-15.91)-.353,-16.086,.066,.084,17.372,trim,M.PLANK)
}

function canopy(f,l){
 const e=11.796,t=4.382,z=.147,d=-7.27,y=3.141,H=5.997
 const A=[-e,y,z],B=[e,y,z],C=[t,H,d],D=[-t,H,d]
 quad(f,A,B,C,D,0x605954,M.ROOF)
 // The eaves return around the sides. Inside the entrance the
 // underside rises to a second bank of fluorescent lights.
 f.box(0,2.916,-.523,e*2,.193,1.34,0xb3926e,M.PLANK,47)
 for(let side of [-1,1])f.box(11.12*side,2.916,-4.229,1.346,.193,6.061,0xb3926e,M.PLANK,47)
 f.box(0,3.047,z,e*2+.123,.219,.156,0x654734,M.PLANK)
 f.box(0,3.13,z+.059,e*2+.228,.139,.109,ash,M.METAL)
 f.box(0,2.913,z+.073,e*2,.045,.072,sand,M.PLANK)
 for(let s of [-1,1]){
  const a=[s*e,y,z],b=[s*t,H,d],c=[s*e,y,d]
  f.b.tri(f.p(...a),f.p(...b),f.p(...c),0x5c554e,M.ROOF)
  f.beam(a,b,.129,.193,0x70645b,M.ROOF)
  f.box(e*s,3.037,-3.525,.151,.241,7.473,dark,M.PLANK)
  f.box(10.381*s,1.775,-4.22,.261,3.472,6.23,0xe8d8b6,M.STUCCO)
  f.box(10.392*s,3.261,-4.22,.291,.135,6.218,green,M.PLANK)
  const q=f.sub(s*10.535,-4.115,-s*pi*.5)
  for(let k=-1;k<=1;k++){
   q.front(k*1.676,2.197,.002,1.569,.773,0x858275,M.WINDOW)
   q.box(k*1.676,1.784,0,1.638,.064,.164,ash,M.METAL)
  }
  if(l){
   for(let i=1;i<17;i++){
    const w=i/17
    const Y=y+.024+(H-y)*w
    f.beam([s*(e-(e-t)*w),Y,z+(d-z)*w],[s*(e-(e-t)*w),Y,d],.016,.018,0x746960,M.ROOF)
   }
   f.pipe([e*s,3.117,-6.923],[e*s,.119,-6.923],.058,tin,M.METAL)
  }
 }
 if(l)for(let i=0;i<32;i++){
  const w=(i+.5)/32,k=e+(t-e)*w
  f.box(0,y+.008+(H-y)*w,z+(d-z)*w,k*2,.017,.045,i%3===0?0x716761:0x574d45,M.ROOF)
 }
 for(let [x,z]of posts){
  f.box(x,1.536,z,.138,2.801,.147,green,M.IRON)
  f.box(x,.354,z,.253,.412,.269,0xad9c87,M.CONCRETE)
  for(let s of [-1,1])f.beam([x,2.397,z],[x+s*.664,2.852,z],.077,.084,green,M.IRON)
 }
 for(let i=-9;i<=9;i+=3){
  f.box(i,2.802,-.505,2.087,.069,.224,tin,M.METAL)
  f.box(i,2.749,-.505,2.021,.055,.19,0xffe6b2,M.GLOW,47)
 }
}
function windowGraphics(f,l){
 for(let s of [-1,1]){
  const q=f.sub(s*5.873,front)
  q.box(0,.611,0,9.261,.922,.249,milk,M.STUCCO)
  q.box(0,.821,.114,9.27,.362,.152,0xa36642,M.PLANK)
  q.box(0,1.103,0,9.29,.102,.321,green,M.METAL)
  q.box(0,.414,-.011,9.25,.056,.298,green,M.METAL)
  glazing(q,0,9.184,1.142,2.833,7,green,l,0,2.43,.062,.318)
  q.box(0,2.776,-.048,9.386,.189,.239,0xffedd0,M.STUCCO)
  if(!l)continue
  for(let i=0;i<7;i++){
   const x=(i-3)*1.312
   if(i%3===0){
    q.box(x,2.603,0,1.257,.257,.057,green,M.METAL)
    sign(q.sub(x,0,pi),0,2.603,.037,1.152,.163,['MENLO PARK','SHOP LOCAL','THANK YOU'][i/3],milk,'Narrow',701,2)
    sign(q,x,2.603,.036,1.228,.204,(s<0?['FINE WINES','CRAFT BEER','COFFEE']:['FRESH DELI','GROCERIES','LOCAL'])[i/3],milk,'Narrow',780,3)
   }
   if(i===(s<0?2:5)||i===3)continue
   if(s>0&&i===1){
    q.box(x,2.016,.002,.894,.398,.027,0x1f302d,M.IRON)
    sign(q,x,2.016,.023,.823,.311,'OPEN',0xff6231,'Sans',800,4,true)
    continue
   }
   const j=i+(s>0?7:0)
   const data=[['FRESH','ORANGES'],['SOURDOUGH','LOAVES'],['HOT DELI','SANDWICHES'],['LOCAL','BRANDS'],['CRAFT','BEER'],['OAT','MILK'],['COLD','BREW'],['HOUSE','BBQ'],['FARM','APPLES'],['DAILY','SOUP'],['CALIFORNIA','WINE'],['SWEET','CORN'],['GRILL','FAVORITES'],['COFFEE','BEANS']][j]
   const w=.57+(j%3)*.113,h=.772+(j%2)*.154
   const tag=pic('willows window '+j,162,202,(g,W,H)=>{
    g.fillStyle=['#fdce6b','#efd8bf','#fff7d9','#bb432b','#325649'][j%5]
    const ink=j%5>2?'#f7e8ca':'#2d3a29',c=j%5>2?'#ffc784':'#963329'
    g.fillRect(0,0,W,H);g.lineWidth=3;g.strokeStyle=ink;g.strokeRect(7,7,W-14,H-14)
    textFit(g,'WILLOWS',81,25,127,13,'Serif',650,ink,5)
    textFit(g,data[0],81,58,131,25,'Narrow',800,c,3)
    textFit(g,data[1],81,92,135,32,'Narrow',800,c,1)
    textFit(g,['TRY IT','TODAY','SPECIAL'][j%3],81,138,128,37,'Serif',800,ink,1,true)
    textFit(g,'MENLO PARK',81,176,128,13,'Narrow',790,ink,8)
   })
   q.front(x,1.762+i*.021,.019,w,h,0xffffff,M.SIGN,tag)
   q.front(x,1.762+i*.021,-.016,w+.009,h+.009,0xf0deb5,M.MATTE)
   const notice=q.sub(x,-.023,pi)
   notice.front(0,1.762+i*.021,0,w*.913,h*.879,0xffffff,M.SIGN,tag)
   if(l===2)for(let k of [-1,1])q.front(x+k*w*.397,1.746+i*.021+h*.5,.022,.069,.059,0xddd3b4,M.MATTE)
  }
  // Each door stands open toward the aisles.
  const leaf=f.sub(.035+s*1.179,front-.564,s*pi*.5)
  glazing(leaf,0,1.131,.244,2.412,1,green,l,0,1.049,.079,.247)
  leaf.box(0,.362,0,1.103,.237,.038,tin,M.METAL)
  leaf.pipe([0,.824,.119],[0,1.446,.119],.024,0xa49f8d,M.CHROME)
  for(let y of [.824,1.446])leaf.pipe([0,y,0],[0,y,.118],.026,0xa49f8d,M.CHROME)
 }
 f.box(.033,2.634,front,2.497,.427,.244,green,M.METAL)
 sign(f,.033,2.643,front+.131,1.68,.26,'60   MIDDLEFIELD',milk,'Narrow',760,2)
 f.flat(.034,.184,front-.496,2.17,1.419,0x3b443a,M.FABRIC)
}

function fixtures(f,l){
 for(const [x,y,z]of willowLights){
  const top=z> -7.16?3.786:barrel(x,z)-.283
  if(l)for(let d of [-.703,.703])if(y+.1<top)f.pipe([x,y+.088,z+d],[x,top,z+d],.009,dark,M.METAL,.008,5)
  f.box(x,y+.089,z,.512,.097,1.921,0xece5d8,M.METAL)
  f.box(x,y+.017,z,.446,.061,1.855,0xfffcd9,M.GLOW,47)
  if(l===2)for(let d of [-.181,0,.181])f.box(x+d,y-.016,z,.012,.016,1.81,0xc5c1b2,M.METAL)
 }
 // Square ducts, branch pipes and the conduit above the end displays.
 for(let s of [-1,1]){
  f.pipe([s*5.745,4.247,-7.547],[s*5.745,4.247,-23.217],.221,0x98918a,M.METAL,.221,l?14:7)
  if(l)for(let j=0;j<10;j++){
   const z=-8.16-j*1.595
   f.pipe([s*5.745,4.247,z-.038],[s*5.745,4.247,z+.038],.235,0xabada7,M.METAL,.235,14)
   if(j%3===1)f.box(s*5.745,4.038,z+.467,.379,.059,.631,0x665e54,M.METAL)
  }
 }
 f.box(.045,3.777,-5.115,19.936,.087,4.142,milk,M.PLANK)
 f.box(.034,3.026,-1.151,20.59,.422,.18,milk,M.STUCCO)
 f.box(.034,3.212,-2.116,20.691,.042,1.985,0xe3d5b8,M.STUCCO)
 f.box(.043,3.477,-3.115,20.712,.61,.082,green,M.PLANK)
 for(let side of [-1,1])f.box(9.928*side,3.326,-5.071,.192,.914,4.3,milk,M.STUCCO)
 f.box(.023,3.943,-7.352,20.785,.775,.218,0xb48249,M.PLANK)
 for(let z of [-7.645,-10.48,-13.54,-16.61,-19.72,-22.78]){
  f.pipe([-10.37,4.376,z],[10.404,4.376,z],.036,tin,M.METAL)
  if(l)for(let x=-9;x<=9;x+=3)f.pipe([x,4.248,z],[x,4.382,z],.029,red,M.METAL)
 }
}
export function marketShell(b,record,l){
 const f=middlefield(b)
 bowed(f,l)
 canopy(f,l)
 f.flat(.06,threshold,-13.035,20.988,23.995,0xc89359,M.PLANK)
 f.box(0,2.613,end-.027,20.898,4.954,.127,milk,M.STUCCO)
 if(l){
  ribs(f,l)
  fixtures(f,l)
 }
 windowGraphics(f,l)
}
