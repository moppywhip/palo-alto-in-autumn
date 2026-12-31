// Two adjoining office buildings on the last full block of California.
// The split-stone stair core belongs to 460. The tall band of bronze
// glass is the separate through-building lobby at 480.
import {M,pi,tint,rng,sin,cos} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {entry,glazing,room,counter,tablet} from './display.js'
import {bin} from './props.js'
import {bush,tuft} from './garden.js'
import {patio,chair} from './calAshPatios.js'
import {apron,site,deck,solids,frontage,outline} from './calAshPlan.js'
import {shell,cap,downpipe,units,pane,shutter,service,enamel,sash,ink,aluminum,cedar} from './calAshMasonry.js'
import {bay,curveHood,edgeLights,counterSign} from './calAshShop.js'

const alabaster=0xf0efe8,silver=0xd5d0c6,steel=0xabaea9,glass=0x536b79,rock=0xd6bfa4,
 umber=0x513f32,bronze=0x897458,sand=0xe2c89e,slate=0x464341,putty=0xeee5d5
const join=-128.668,corner=-124.467,east=-109.611,west=-142.355
const pad=apron()
pad.slab(join,east,-14.997,-14.146,0xc6b298,M.CONCRETE)
pad.slab(-123.137,-111.711,-9.913,-4.467,0x9d978f,M.AGGREGATE,deck)
pad.slab(join,-119.429,-24.407,-24.127,0xa7a194,M.CONCRETE,.168)
pad.slab(-119.423,east,-42.761,-41.486,0xb3afa7,M.CONCRETE,.168)
const lobbyPad=apron()
lobbyPad.slab(west,join,-15.811,-13.908,0xbfae97,M.AGGREGATE,.163)
lobbyPad.slab(-142.419,-110.289,-50.428,-49.992,0x9c9789,M.CONCRETE,.156)
lobbyPad.slab(-145.855,west,-49.944,-14.279,0xac9e91,M.AGGREGATE,.149)
const cyan=0x0c98ca
export const civic456=[{name:'California Avenue',base:deck,
 style:{round:true,steel:true,coffee:true,seat:'steel',table:cyan,legs:cyan,chairs:[cyan]},
 rows:[[-122.012,-6.749,.16,5,1],[-114.068,-6.427,1.279,5,0],[-112.987,-8.682,1.488,5,0]]}]
const high=[[-119.426,-6.844,.22],[-116.773,-6.432,-.312]]
function cafe(f,l,g){
 for(let p of civic456)patio(p,f,l,g)
 for(let [x,z,a] of high){
  const q=f.sub(x,z,a,deck)
  if(g)g.post(q,0,0,.391)
  else{
   q.pole(0,0,1.018,.076,.424,cyan,M.METAL,.423,l===2?11:6,'end')
   q.pole(0,0,.058,.968,.056,cyan,M.METAL,.053,6,false)
   q.pole(0,0,.01,.07,.256,cyan,M.METAL,.166,7,'end')
  }
  for(let i of [-1,1]){
   const u=q.sub(i*.632,.09,i*pi/2)
   if(g){g.rect(u,0,0,.431,.437,.019);continue}
   u.box(0,.704,0,.364,.05,.369,cyan,M.METAL,31)
   if(!l)continue
   for(let s of [-1,1])for(let t of [-1,1])
    u.pipe([s*.2,.003,t*.198],[s*.142,.7,t*.144],.022,cyan,M.METAL,.023,4,false)
   if(l===2){
    for(let s of [-1,1]){
     u.box(0,.239,s*.18,.367,.022,.025,cyan,M.METAL,31)
     u.box(s*.181,.23,0,.025,.023,.369,cyan,M.METAL,31)
     u.pipe([s*.143,.69,-.146],[s*.136,1.033,-.213],.017,cyan,M.METAL,.017,4,false)
    }
    u.box(0,.987,-.204,.356,.139,.032,cyan,M.METAL,31)
   }
  }
 }
 // The low ribbon of grasses bends into the tree well toward 480.
 if(g){
  g.rect(f,-127.44,-10.612,9.692,.95,.031)
  g.post(f,-133.127,-11.441,.342)
  return
 }
 const a=f.sub(-127.439,-10.607)
 a.box(0,.214,0,9.716,.153,.972,0x84705a,M.SOIL,31)
 if(!l)return
 for(let s of [-1,1])a.box(0,.256,s*.494,9.791,.192,.105,0xc2b7a4,M.CONCRETE,31)
 const R=rng(460)
 for(let i=-6;i<=6;i++){
  const x=i*.741
  bush(a,x,.212,R.b(-.072,.072),.469,R.b(.431,.526),R.pick([0x919045,0x727b32,0xb59344]),R,1)
  if(l===2)for(let k=0;k<3;k++)
   tuft(a,x+R.b(-.209,.212),.271,R.b(-.312,.272),.657,R.b(.416,.821),R.pick([0x849348,0x929b58,0xaf994f]),R)
 }
 bin(f.sub(-133.127,-11.441,.15,.144),l)
}
function desk(q,l,c=0xb39472){
 q.box(0,.946,0,1.467,.093,.658,c,M.PLANK,31)
 q.box(-.482,.518,0,.361,.736,.624,tint(c,.872),M.PLANK,31)
 q.box(.599,.54,0,.074,.763,.579,tint(c,.876),M.PLANK,31)
 q.box(0,1.179,0,.089,.38,.114,sash,M.METAL,31)
 q.box(0,1.364,.081,.657,.389,.066,ink,M.METAL,31)
 if(l===2){
  for(let i=0;i<3;i++)q.box(-.459,.312+i*.219,.341,.152,.017,.058,steel,M.METAL,31)
  q.box(.412,1.032,.144,.242,.079,.299,alabaster,M.MATTE,31)
  q.front(0,1.361,.117,.611,.332,0x637f89,M.MATTE)
 }
 chair(q.sub(.082,-.717,0,.161),l,sash,'weave')
}
// A cabinet has transparent frame cutouts in front of the backlight.
// Each row sits on its own narrow glass shelf under the name strip.
const frames=n=>pic('Cal optical rack '+n,256,112,(ctx,w,h)=>{
 ctx.lineCap='round'
 ctx.lineWidth=4
 const colors=['#342621','#382127','#9c532e','#4e3228','#303146']
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=128+(i-1)*84,y=57+(j-1)*35
  ctx.fillStyle='#4e3937'
  ctx.strokeStyle=colors[(i+j+n)%5]
  for(let s of [-1,1]){
   ctx.beginPath()
   ctx.ellipse(x+s*16,y,13,9+j%2,0,0,Math.PI*2)
   if(n===1&&j!==2)ctx.fill()
   ctx.stroke()
  }
  ctx.beginPath()
  ctx.moveTo(x-32,y-3)
  ctx.lineTo(x-29,y-3)
  ctx.moveTo(x+32,y-3)
  ctx.lineTo(x+29,y-3)
  ctx.moveTo(x-4,y-2)
  ctx.quadraticCurveTo(x,y-5,x+4,y-2)
  ctx.stroke()
 }
})
export function spectacles(q,l,x,y,z,w){
 const u=q.sub(x,z,0,y)
 u.box(0,0,0,w,.677,.241,0xbcb0a1,M.METAL,31)
 u.front(0,0,.129,w-.065,.592,0xffefce,M.GLOW)
 u.front(0,0,.18,w-.115,.491,0xffffff,M.SIGN,frames(x<0?1:0))
 if(l===2)for(let k=-1;k<=1;k++)u.box(0,k*.168-.078,.165,w-.039,.021,.139,steel,M.CHROME,29)
}
function ground(q,l,eye){
 const w=q.len,e=eye,dd=e?1.795:2.187
 const v=bay(q,l,w,3.153,.264,rock,silver,1.101,dd,0,3,2.473,e?'456':'460',M.SPLITFACE)
 curveHood(q,l,0,3.438,w+.034,0,1.029,.754,0x252928,e?'California Avenue Optometry':'Lee Aldinger Insurance','Serif',alabaster)
 if(!l)return
 room(v,w-.116,3.109,6.029,0xd2c6ae,0x968571,0xb3a695)
 for(let x of [-2.456,2.317])desk(v.sub(x,-3.694,e?.12:0),l)
 edgeLights(v,l,0,-2.094,3.046,w*.894,4)
 if(e){
  for(let i=0;i<2;i++){
   const r=v.sub(-1.762-i*1.241,-.612)
   spectacles(r,l,i?.01:-.01,1.518,.174,1.207)
   r.box(0,.673,.207,1.159,1.043,.513,0xccbd9b,M.PLANK,31)
  }
  if(l===2){
   for(let x of [-1.718,-2.994])spectacles(v,l,x,1.755,-5.847,1.221)
   v.front(2.836,1.675,.015,.736,1.081,enamel,M.MATTE)
   for(let i=0;i<5;i++)sign(v,2.838,1.994-i*.177,.023,.279+.09*i,.18-.022*i,['E','F P','T O Z','L P E D','P E C F D'][i],ink,'Serif',650,2)
  }
 }else{
  for(let x of [-2.224,2.268]){
   v.box(x,1.719,-5.747,1.266,1.063,.124,0x786652,M.PLANK,29)
   v.front(x,1.72,-5.681,1.17,.969,0xdaae79,M.MATTE)
   v.front(x,1.83,-5.672,.951,.414,0x687e8a,M.MATTE)
  }
 }
}
function upper(q,l){
 const w=q.len,dx=w/12
 q.box(0,6.691,-.147,w,6.952,.321,alabaster,M.STUCCO,45)
 for(let y of [5.207,8.47]){
  for(let i=0;i<12;i++){
   const x=(i-5.5)*dx
   q.front(x,y,.036,dx-.019,1.944,i===2&&y>8?0x7b8384:glass,M.WINDOW)
  }
  if(!l)continue
  for(let i=0;i<=12;i++)q.box((i-6)*dx,y-.177,.062,.059,2.961,.127,silver,M.METAL,29)
  for(let h of [-1.449,-.973,.986,1.291])q.box(0,y+h,.067,w,.052,.086,silver,M.METAL,45)
 }
 cap(q,w+.069,10.18,.361,alabaster,.086)
}
function insurance(f,l){
 const a=shell(f,join,east,-14.429,-24.143,10.114,0xdfd7c9)
 const b=frontage(f,corner,east,-14.429)
 const core=frontage(f,join,corner,-14.429)
 core.box(0,5.011,.044,core.len,10.227,.491,rock,M.SPLITFACE,29)
 core.box(0,.237,.088,core.len,.464,.521,0xb89f7c,M.TRAVERTINE,29)
 upper(b,l)
 ground(frontage(f,corner,-117.219,-14.429),l,false)
 ground(frontage(f,-117.219,east,-14.429),l,true)
 const q=shell(f,-119.428,east,-24.134,-41.49,10.121,0xddcebc)
 cafe(f,l)
 if(!l)return
 core.box(1.037,2.663,.331,.217,.053,.145,ink,M.METAL,31)
 sign(core,1.041,2.409,.309,1.044,.323,'460',ink,'Sans',720,4)
 core.box(.883,1.642,.323,1.708,.569,.081,enamel,M.METAL,29)
 sign(core,.883,1.723,.369,1.443,.152,'LEE ALDINGER',0x89483a,'Serif',590,3)
 sign(core,.883,1.533,.369,1.051,.107,'INSURANCE',umber,'Sans',630,7)
 const d=f.sub(-110.754,-14.601)
 d.box(0,1.921,.555,1.782,.864,.143,0x484235,M.PLANK,31)
 d.pole(0,.555,.14,1.408,.067,sash,M.METAL,.066,6,false)
 for(let i=0;i<3;i++)sign(d,0,2.174-.223*i,.635,1.606,.188,['California Avenue','Optometry','Contact Lens Clinic'][i],enamel,'Serif',550,3)
 // Thin floor slabs and a recessed stair landing in the side court.
 const r=q.sub(0,-17.356,pi)
 service(r,l,2.734,.037,0x756853)
 for(let j=0;j<3;j++){
  for(let x of [-3.887,-1.277])pane(r,l,x,1.973+3.128*j,.024,2.191,1.742,silver,glass,1,2)
  const t=q.sub(q.len/2,-8.627,-pi/2)
  for(let i of [-2,-1,0,1,2])pane(t,l,i*3.141,2.027+3.122*j,.039,2.227,1.61,steel,0x506671,1,2,j===0)
  const h=q.sub(-q.len/2,-8.627,pi/2)
  for(let i of [-2,-1,0,1])pane(h,l,i*3.369,1.981+3.097*j,.021,2.423,1.715,steel,0x41555e)
 }
 const c=f.sub(-123.901,-24.143,pi)
 service(c,l,1.287,.058,0x978875)
 downpipe(c,l,-2.394,10.079)
 units(q,l,10.132,[[-2.441,-3.582,2.114,2.485,.703],[.871,-11.991,2.29,1.642,.703]])
 units(a,l,10.138,[[3.561,-4.366,2.014,3.814,.756],[6.077,-4.578,2.454,4.661,.771]])
}
function impediments(f,g){
 solids(g,f,[[join,corner,-14.142,-24.143],[corner,east,-14.585,-24.143],[-119.434,east,-24.142,-41.49]])
 g.post(f,-110.754,-14.045,.111)
 cafe(f,0,g)
}
export const optical=site(59426,insurance,impediments,pad)
function entry480(q,l,x,main){
 const w=main?2.248:2.064,d=main?1.227:.996
 const v=q.sub(x,-d)
 for(let s of [-1,1])q.box(x+s*w/2,1.667,-d/2,.154,3.361,d+.02,putty,M.STUCCO,45)
 q.box(x,3.003,-d/2,w,.152,d+.006,silver,M.STUCCO,33)
 curveHood(q,l,x,3.734,main?2.894:2.77,0,1.279,.968,0x272828,'480','Sans',0xf9f4ed)
 if(!l)return v.front(0,1.506,0,w,2.812,0x373939,M.GLASS)
 v.front(0,1.72,-1.123,w,3.073,0x594838,M.PLANK)
 entry(v,0,0,w-.171,2.947,slate,l,null,true,2.426,.163,true)
 for(let s of [-1,1])v.box(s*w/2,1.714,-.562,.124,3.145,1.125,steel,M.METAL,13)
 if(main){
  v.box(-.711,1.229,.119,.127,.226,.078,sash,M.METAL,31)
  v.box(-.714,1.261,.162,.062,.025,.011,0xb4daaf,M.GLOW,31)
  sign(v,.399,1.449,.024,.811,.158,'TheKey',enamel,'Serif',590,4)
 }
}
function fins(q,l,x,y,w,h,c){
 q.box(x,y,.08,w,h,.135,c,M.VERTICAL_SIDING,61)
 if(l===2)for(let i=Math.ceil((x-w/2+.015)/.203);i*.203<x+w/2-.015;i++)
  q.box(.203*i,y,.164,.031,h,.072,umber,M.METAL,13)
}
function lobby480(q,l){
 // Two street numbers on a black hood each side of the office windows.
 q.box(0,7.463,-.118,q.len,8.932,.224,alabaster,M.STUCCO,45)
 cap(q,q.len+.046,12.118,.426,alabaster,.249)
 for(let [a,b]of [[-6.847,-3.918],[-1.873,3.805],[6.096,6.844]])
  q.box((a+b)/2,1.547,-.065,b-a,3.121,.144,alabaster,M.STUCCO,13)
 entry480(q,l,-2.906,false)
 entry480(q,l,4.95,true)
 fins(q,l,.001,11.326,q.len-.927,1.387,sand)
 fins(q,l,-4.388,9.555,1.953,2.167,sand)
 fins(q,l,4.906,9.555,3.061,2.167,sand)
 cap(q,12.852,12.189,.279,sash,.076)
 // A single bronze grid with glass at the floors and opaque spandrels
 // between. Draw in columns so individual blinds can be left half drawn.
 const pitch=1.146,n=6,W=n*pitch
 for(let [i,y]of [1.882,5.988,9.754].entries()){
  const h=i===2?1.879:2.058
  for(let j=i?0:2;j<n;j++){
   const x=(j-2.5)*pitch,t=(i*9+j)%7,blind=t===3||t===4
   const c=i===0?0x323631:blind?0xaaa490:t===5?0x67695e:0x4b5055
   q.front(x,y,.106,pitch,h,c,blind?M.BLINDS:M.WINDOW)
   if(l===2&&t===2)q.front(x,y+h*.343,.109,pitch-.052,h*.311,0x9b988a,M.BLINDS)
  }
 }
 // The first two cells stop at the 480 hood, leaving the setback on
 // the left clear down to the recessed lower entrance.
 for(let [b,t]of [[.127,.861],[2.909,4.964],[7.019,8.816]]){
  const gap=b<1?pitch:0
  q.box(gap,(b+t)/2,.049,W-gap*2,t-b,.132,bronze,M.METAL,13)
 }
 for(let y of [.16,.861,2.909,4.964,7.019,8.816,10.695]){
  const gap=y<1?pitch:0
  q.box(gap,y,.159,W+.019-gap*2,.068,.076,slate,M.METAL,61)
 }
 for(let i=0;i<=n;i++){
  const bottom=i<2?2.916:.136
  q.box((i-3)*pitch,(10.692+bottom)/2,.167,.061,10.692-bottom,.103,slate,M.METAL,13)
 }
 for(let y of [1.483,5.616,9.306])pane(q,l,-5.736,y,.013,1.19,2.537,slate,0x464c50,2,1)
 if(!l)return
 counterSign(q,l,3.508,2.182,.218,.961,.387,'TheKey',putty,0x875345,'Serif',600,4)
 q.box(3.521,1.569,.094,.417,.327,.143,sash,M.METAL,31)
 for(let i=0;i<5;i++)q.front(3.517,1.654-i*.042,.169,.326,.025,aluminum,M.METAL)
 // Narrow return windows and fin panels at the west end of the block.
 const s=q.sub(-q.len/2,0,pi/2)
 fins(s,l,-1.666,11.324,3.191,1.418,sand)
 for(let i=0;i<3;i++){
  pane(s,l,-.755,1.592+3.954*i,0,1.253,2.639,slate,0x455058,2,1)
  for(let j=0;j<7;j++)pane(s,l,-4.291-j*4.546,2.079+3.77*i,.026,1.682,1.725,slate,glass,1,2,(i*7+j)%6===3)
 }
 downpipe(s,l,-2.327,11.903)
 downpipe(s,l,-31.884,11.836)
 service(s,l,-25.697,.013,0x897e6d)
}
function court(f,l){
 const shell480=shell(f,west,join,-14.488,-49.996,11.791,0xd8cfc2)
 lobby480(shell480,l)
 // An L-shaped rear wing wraps around the small court tree at 460.
 const t=shell(f,join,-110.43,-42.771,-49.997,11.978,0xd8cfc2)
 t.front(0,6.087,-.011,t.len,11.889,putty,M.STUCCO)
 f.box(-126.676,5.888,-38.324,4.017,11.912,8.975,0xd4c6af,M.STUCCO,31)
 f.box(-122.281,6.673,-41.329,4.933,13.527,3.142,0xcac1ae,M.STUCCO,31)
 const q=f.sub(-126.433,-49.99,pi)
 cap(q,31.972,12.246,.417,putty,.262)
 f.box(-142.185,11.947,-32.399,.397,.409,35.175,putty,M.STUCCO,31)
 f.box(-128.86,11.913,-24.268,.433,.412,19.474,putty,M.STUCCO,31)
 if(!l)return
 const c=0x5b5449
 for(let j=0;j<3;j++){
  for(let i=-4;i<=4;i++){
   if(!j&&(i===-2||i===3))continue
   pane(q,l,i*3.354,2.049+j*3.751,.011,2.384,1.982,c,0x686962,1,2,(j*5+i)%3===1)
  }
  const w=shell480.sub(shell480.len/2,-14.621,-pi/2)
  for(let i=-1;i<=1;i++)pane(w,l,i*2.846,2.016+3.873*j,.019,1.932,1.817,c,0x4a5458)
 }
 service(q,l,-6.691,.187,0x756457,1.467)
 service(q,l,10.036,.077,0xa49077)
 shutter(q,l,-14.838,2.462,.023,1.087,.716,steel)
 for(let x of [15.722,5.192,-15.662])downpipe(q,l,x,12.093)
 units(shell480,l,11.787,[[-4.243,-5.976,1.846,3.126,.413],[.137,-12.712,1.137,1.782,.32],
  [2.216,-18.739,2.198,3.122,.542],[-2.367,-21.921,1.937,2.212,.513],[-3.524,-25.691,2.683,3.756,.575]])
 units(t,l,11.978,[[-4.228,-2.432,3.974,2.016,1.414],[4.711,-2.693,1.583,1.851,.621]])
 const r=rng(480)
 for(let [x,z]of [[-140.846,-12.886],[-131.479,-12.877]]){
  const v=f.sub(x,z,0,.139)
  v.pole(0,0,.014,.631,.337,0xb8a58a,M.AGGREGATE,.547,9,'end')
  v.pole(0,0,.599,.064,.564,0xd7c4a7,M.STONE,.567,10,'end')
  bush(v,0,.661,0,.386,.424,0x697742,r,l)
 }
}
function courtWalls(f,g){
 const a=frontage(f,west,join,-14.488)
 const z=-35.509
 outline(g,a,[-6.844,0,-3.864,0,-3.864,-.971,-1.914,-.971,-1.914,0,
  3.882,0,3.882,-1.208,5.994,-1.208,5.994,0,6.844,0,6.844,z,-6.844,z])
 solids(g,f,[[join,-110.429,-42.772,-49.997],[join,-124.683,-33.857,-42.781],[-124.712,-119.78,-39.749,-42.825]])
 for(let x of [-140.846,-131.479])g.post(f,x,-12.887,.531)
}
export const care=site(59427,court,courtWalls,lobbyPad)
