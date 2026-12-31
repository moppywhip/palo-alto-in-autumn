// The south side of Sherman at Ash. Deep metal sunshades and a two-floor
// brick return, the recessed arcade at 409 and the strip windows at 425.
import {M,rng,pi} from './palette.js'
import {ring,perimeter,skirt} from './willowApproachCraft.js'
import {site,panel,guard} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {bounds,inside} from './mesh.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {calTreeGrate} from './calBirchGardens.js'
import {shermanCorner} from './calBirchAshCorners.js'
import {arcX,arcHead,arcWidth,arcFront,arches} from './calBirchAshArcade.js'

const porcelain=0xe2d5bf,putty=0xbdb39f,iron=0x393735,brick=0x88513b,claret=0x813f2c,soil=0x564232,steel=0xb4afa1
const ground=.146
const row=[-60.201,115.366,-60.201,150.036,-45.801,150.036,-45.799,144.278,-6.891,144.278,
 -6.862,141.932,-6.879,116.437,-7.464,115.358]
const rowWorld=ring(cal(null),row)
const white=[-60.051,116.31,-59.941,149.551,-45.217,149.604,-45.2,142.738,-32.095,142.697,
 -32.104,119.687,-30.277,119.687,-30.277,116.188]
const red=[-16.918,115.901,-16.921,142.533,-8.146,142.533,-8.146,139.694,-7.524,139.694,-7.522,117.196,-8.241,117.196,-8.239,115.901]
const middle=[-30.206,117.712,-30.208,142.584,-17.037,142.579,-17.039,117.712]
const dark=[0x404846,0x4c534e,0x484a45,0x66726c,0x554d42]
function ribbon(q,l,w,y,Y,n,key=0,doors=[],c=iron){
 const dx=w/n,h=Y-y,b=(y+Y)*.5
 for(let i=0;i<n;i++){
  const x=(i+.5)*dx-w/2,entry=doors.includes(i)
  const sill=entry?ground:y
  q.front(x,(sill+Y)/2,.014,dx-.018,Y-sill,dark[(key+i)%5],M.WINDOW)
  if(entry){
   q.box(x,2.381,.055,dx-.07,.063,.107,steel,M.METAL,49)
   if(key===6||key===2){
    const label=key===6?String(2508-2*doors.indexOf(i)):'405'
    sign(q,x,2.556,.037,.362,.112,label,0xe4dbbe,'Sans',630,4)
   }
   q.front(x,1.021,.035,dx-.084,.065,steel,M.CHROME)
   q.front(x,.189,.039,dx-.069,.126,steel,M.METAL)
   if(l){
    q.pole(x+dx*.317,.154,.796,.466,.022,steel,M.CHROME,.022,7)
    for(let a of [.823,1.241])q.pipe([x+dx*.317,a,.019],[x+dx*.317,a,.152],.017,steel,M.CHROME,.017,6)
   }
  }else if(key<10&&(i+key)%7!==3){
   const len=h*[.47,.729,.382,.964,.827][(i+key)%5]
   q.front(x,Y-len/2,.02,dx-.107,len-.017,0xa9a18f,M.BLINDS)
  }
 }
 for(let i=0;i<=n;i++){
  const x=i*dx-w/2,s=doors.includes(i)||doors.includes(i-1)?ground:y
  const d=doors.includes(i)||doors.includes(i-1)?steel:c
  q.box(x,(Y+s)*.5,.035,.061,Y-s,.089,d,M.METAL,13)
 }
 q.box(0,Y,.03,w+.04,.049,.103,c,M.METAL,49)
 let start=0
 for(let end of [...doors,n]){
  if(end>start)q.box(dx*((start+end)/2-n/2),y,.03,dx*(end-start),.049,.103,c,M.METAL,49)
  start=end+1
 }
}
function redBand(q,l,w,n,doors,front=false){
 const dx=w/n
 for(let i=0;i<n;i++){
  const x=dx*(i+.5)-w/2
  if(!doors.includes(i))q.front(x,.567,.007,dx-.013,.949,claret,M.METAL)
  q.front(x,3.451,.009,dx-.017,.62,claret,M.METAL)
 }
 ribbon(q,l,w,.985,2.769,n,front?2:6,doors)
 ribbon(q,l,w,3.573,5.699,n,front?5:2)
 for(let [y,d]of [[3.013,1.136],[5.914,1.302]]){
  q.box(0,y,d*.455,w+.071,.298,d+.099,0xb3ada3,M.STUCCO,63)
  q.box(0,y+.112,d+.037,w+.103,.145,.116,iron,M.METAL,61)
  if(l)for(let i=1;i<n;i+=3)q.box(i*dx-w/2,y-.183,d*.451,.084,.094,d*.936,0x746957,M.METAL,45)
 }
}
function sidewalk(f,l,g){
 const r=rng(26405)
 shermanCorner(f,l,g)
 for(let z of [118.388,123.741,134.912]){
  if(g){g.rect(f,-7.246,z,.538,1.693);continue}
  f.box(-7.246,.342,z,.538,.429,1.693,0x895339,M.BRICK,23)
  f.box(-7.246,.561,z,.573,.078,1.735,0xaa684a,M.BRICKWALK,31)
  f.flat(-7.246,.608,z,.461,1.593,soil,M.SOIL)
  for(let d of [-.491,0,.491])bush(f,-7.252,.598,z+d,.33,r.b(.209,.448),r.pick([0x495331,0x5b7033,0x536739]),r,l,d?0:0xb46339)
 }
}
function redOffice(b,r,l){
 const f=cal(b)
 b.poly([rowWorld],ground,0xb7aa97,M.CONCRETE)
 skirt(f,row,()=>ground,.131,0x9b8d72,M.CONCRETE)
 sidewalk(f,l)
 b.poly([ring(f,red)],6.024,0xb9afa1,M.TIN)
 perimeter(f,red,(q,j)=>{
  const w=q.len
  q.front(0,3.049,0,w,5.949,brick,M.BRICK)
  if(j===4)redBand(q,l,w-.07,16,[0,5,9,13])
  if(j===7)redBand(q,l,w-.082,6,[5],true)
  if(j===1)for(let i=0;i<2;i++)ribbon(q,l,w-1.256,1.041+2.886*i,2.615+2.886*i,6,5+i)
  if(j===6||j===5||j===3)return
  q.box(0,6.047,-.031,w-.216,.087,.124,0x92846f,M.METAL,63)
 })
 // Brick piers and the flat brick apron at the corner sit just
 // behind the two projecting aluminum eaves.
 const p=f.sub(-8.062,116.479)
 p.box(0,3.069,0,.612,5.993,1.349,brick,M.BRICK,31)
 p.box(0,6.122,0,.703,.099,1.469,iron,M.METAL,31)
 const n=f.sub(-12.577,115.901,pi)
 sign(n,3.254,3.112,1.239,.723,.097,'405',0xe3d5bd,'Sans',650,2)
 const a=f.sub(-7.522,117.916,-pi/2)
 sign(a,0,3.132,1.239,1.073,.095,'SHERMAN',0xe3d5bd,'Sans',650,1)
}
function redWalls(g,f){
 sidewalk(f,0,g)
 g.poly(ring(f,red))
 g.rect(f,-8.062,116.479,.612,1.349)
}
function arcadeOffice(b,r,l){
 const f=cal(b)
 arches(f,null,l)
 b.poly([ring(f,[-30.205,arcFront,-30.208,142.584,-17.037,142.579,-17.039,arcFront])],arcHead,0xbab09c,M.TIN)
 const p=f.sub(arcX,arcFront,pi)
 p.front(0,1.756,-1.701,arcWidth,3.343,putty,M.STUCCO)
 p.flat(0,.151,-.867,arcWidth-.048,1.746,0x8f644c,M.BRICKWALK)
 for(let side of [-1,1]){
  const q=p.sub(side*arcWidth*.5,-13.286,-side*pi/2)
  panel(q,-13.286,13.286,.042,arcHead,0,porcelain)
  if(l)for(let a of [3.316,6.885])q.front(0,a,.004,26.1,.025,0xab9c83,M.METAL)
 }
 const rear=f.sub(arcX,142.584)
 panel(rear,-arcWidth*.5,arcWidth*.5,.031,arcHead,0,porcelain)
 for(let i=0;i<3;i++)for(let a of [-3.83,0,3.83])ribbon(rear.sub(a,0),l,2.112,1.066+i*3.277,2.683+i*3.277,2,i)
 for(let [x,z,w,d]of [[-25.118,123.443,3.972,2.068],[-19.757,128.553,3.114,2.414],[-23.644,132.399,3.443,2.165]]){
  f.box(x,11.131,z,w,.753,d,0x8d806e,M.FLUTED_METAL,31)
  f.box(x,11.519,z,w+.061,.081,d+.06,0xb5a997,M.METAL,31)
 }
 for(let x of [-27.891,-18.661])calTreeGrate(f.sub(x,113.807,0,.14),l,1.081,.154)
}
function arcadeWalls(g,f){
 g.poly(ring(f,middle))
 arches(f,g,0)
 for(let x of [-30.159,-17.083])guard(g,f,x,arcFront+.389,x,117.722)
}
function bandedOffice(b,r,l){
 const f=cal(b),h=10.323
 b.poly([ring(f,white)],h,0xc9bdab,M.TIN)
 perimeter(f,white,(q,j)=>{
  const w=q.len
  panel(q,-w/2,w/2,.061,h,0,porcelain)
  if(j===7){
   for(let a=0;a<3;a++){
    const y=a?1.082+a*3.203:.231,Y=a?2.839+a*3.203:2.91
    const n=4,dx=w/n
    for(let k=0;k<n;k++){
     const x=(k+.5)*dx-w*.5
     const doors=!a&&k===3?[3]:[]
     ribbon(q.sub(x,.017),l,dx-.384,y,Y,a?4:5,15+k,doors,0x594f42)
     q.box(x-dx*.5+.198,(y+Y)*.5,.047,.323,Y-y+.059,.22,porcelain,M.STUCCO,13)
    }
   }
   q.box(0,10.309,-.053,w-.013,.153,.207,0xe1d6c1,M.STONE,63)
   sign(q,-6.899,3.559,.039,1.413,.583,'425',0x65604f,'Sans',560,1)
   sign(q,-6.927,3.583,.064,1.413,.583,'425',0xfff5d6,'Sans',520,1)
   q.box(13.499,1.901,.124,.31,.32,.081,0x967e57,M.METAL,61)
   sign(q,13.499,1.902,.173,.261,.106,'425',0xecdec2,'Sans',680,2)
   q.flat(12.867,.153,.541,3.701,1.151,0xb17a57,M.BRICKWALK)
  }else if(w>7.15){
   const n=Math.ceil(w/7.103)
   for(let i=0;i<n;i++)for(let a=0;a<3;a++){
    const dx=w/n,y=a?1.072+a*3.203:.696
    ribbon(q.sub((i+.5)*dx-w/2,0),l,dx-.537,y,a?y+1.714:y+2.294,3,a*8+i,[],0x413b36)
   }
  }
 })
 applyPlanting(f,l)
 for(let [x,z,w,d]of [[-49.218,123.927,4.622,2.268],[-48.692,126.514,3.453,1.922],[-55.229,138.335,2.458,2.112]]){
  f.box(x,10.927,z,w,1.317,d,0x857c6e,M.FLUTED_METAL,31)
  f.box(x,11.623,z,w+.099,.094,d+.074,putty,M.METAL,31)
 }
}
function applyPlanting(f,l,g){
 const r=rng(425)
 if(g)return g.rect(f,-43.303,115.673,21.768,.83)
 f.flat(-43.303,.153,115.673,21.892,.846,soil,M.SOIL)
 for(let x=-53.969;x< -32.428;x+=.632)bush(f,x,.154,115.713,.521,r.b(.389,.534),r.pick([0x465b32,0x596638,0x4e5c39]),r,l,0)
 calTreeGrate(f.sub(-46.826,113.795,0,.14),l,1.116,.174)
}
function whiteWalls(g,f){g.poly(ring(f,white));applyPlanting(f,0,g)}
export const at405=site(59745,redOffice,redWalls,(x,z)=>inside(x,z,rowWorld)?ground:null,bounds(rowWorld))
export const at409=site(59747,arcadeOffice,arcadeWalls)
export const at425=site(59746,bandedOffice,whiteWalls)
