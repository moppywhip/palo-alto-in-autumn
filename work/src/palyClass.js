// 100 Building and later courtyard blocks. Tile pitch runs all the
// way round the services on top, while the sheltered paths stay open.
import {Frame,unit} from './mesh.js'
import {pi,TAU,cos,sin,mix,tint,atan2,rng,abs,min,max,round,M} from './palette.js'
import {campus,schoolPoint,schoolRect} from './schoolFrame.js'
import {sign,pic,textFit} from './atlas.js'
const plaster=0xe9d7b7,cream=0xf5e6cc,rust=0xa35e3d,wood=0x6b3a27,brick=0x944331,iron=0x413225
export function hipTile(f,w,d,h,rise,inset,l,clay=0x9f5131){
 const b=f.b,D=min(inset,min(w,d)*.499)
 f.flat(0,h+rise-.018,0,w-D*2+.114,d-D*2+.114,0xb7aba1,M.GRAVEL)
 for(let side=0;side<4;side++){
  const q=f.sub(0,0,side*.5*pi).sub(0,(side%2?w:d)*.5)
  let u=(side%2?d:w)*.5,Y=h+rise
  let n=unit(-q.v*rise,D,q.u*rise),a=q.p(-u,h,0),b1=q.p(u,h,0),c=q.p(u-D,Y,-D),e=q.p(-u+D,Y,-D)
  let k=1/.221,H=Math.hypot(rise,D)/.378
  f.b.tri(a,b1,c,clay,127,n,[0,0,2*u*k,0,(2*u-D)*k,H])
  f.b.tri(a,c,e,clay,127,n,[0,0,(2*u-D)*k,H,D*k,H])
  q.box(0,h-.127,-.169,u*2,.273,.346,wood,M.PLANK,31)
  q.box(0,h-.042,-.041,u*2,.134,.119,rust,M.STUCCO,31)
  if(l){
   q.pipe([-u,h+.032,0],[D-u,Y+.033,-D],.121,0xa95f3f,M.TILE,.121,7)
   q.box(0,Y,-D,(u-D)*2+.166,.193,.293,clay,M.TILE)
   if(l>1)for(let j=-u+.218;j<u-.104;j+=.223){
    q.pipe([j,h-.018,.024],[j,h+.072,-.239],.067,clay,M.TILE,.082,5,false)
   }
  }
 }
}
function screenprints(){
 return pic('Paly art rooms',1024,242,(g,w,h)=>{
  // Original block prints of autumn birds. Different palettes line up
  // across the four mural panels below the high strip windows.
  g.fillStyle='#ded2b8';g.fillRect(0,0,w,h)
  let R=rng(42479)
  for(let j=0;j<4;j++){
   let c=['#b64a3c','#368168','#356daa','#8966a0'][j]
   let accent=['#f9aa77','#baecb2','#a4d9db','#eab6b4'][j]
   g.save();g.beginPath();g.rect(j*256+8,6,241,229);g.clip()
   g.fillStyle=c;g.fillRect(j*256,0,256,h)
   g.translate(256*j+128,121)
   if(j%2)g.scale(-1,1)
   g.rotate((j-1.6)*.267)
   g.fillStyle=accent
   g.beginPath();g.arc(15,0,96,0,TAU);g.fill()
   g.fillStyle='#253031'
   g.beginPath();g.moveTo(32,-34);g.lineTo(87,-17);g.lineTo(21,-15);g.lineTo(63,85)
   g.quadraticCurveTo(-42,92,-81,41);g.lineTo(-53,33);g.quadraticCurveTo(-42,-93,32,-34);g.fill()
   g.fillStyle='#f7e3bf';g.beginPath();g.arc(12,-22,11,0,TAU);g.fill()
   g.fillStyle='#343330';g.beginPath();g.arc(14,-24,5,0,TAU);g.fill()
   g.fillStyle=c
   for(let i=0;i<5;i++){
    g.beginPath();g.ellipse(-46+i*6,23+i*7,28,6,-.517,0,TAU);g.fill()
   }
   for(let i=0;i<1100;i++){
    g.fillStyle=R()<.6?'#2317101a':'#fbf1dc2b';g.fillRect(R.b(-151,151),R.b(-140,140),R()*4,R()*3)
   }
   g.restore()
  }
 })
}
function studio(q,w,l,id,gate){
 if(!l)return
 const s=w/2
 q.box(0,.321,.017,w,.341,.112,0xb9a788,M.STUCCO,31)
 q.box(0,3.182,.021,w,.559,.176,0x65432f,M.PLANK,31)
 for(let j=-1;j<=1;j++)q.front(j*(w-.086)/3,3.165,.112,(w-.086)/3-.062,.449,0x659399,M.GLASS)
 if(gate){
  const back=q.sub(-s+.953,0)
  back.box(0,1.443,.119,1.496,2.556,.209,wood,M.PLANK)
  back.box(0,1.436,.246,1.311,2.482,.078,0x675546,M.METAL)
  back.front(0,1.833,.293,.989,1.235,0x516875,M.GLASS)
  back.box(-.314,1.046,.339,.626,.053,.096,0xa29a89,M.METAL)
  back.box(1.002,1.706,.095,.471,.238,.086,0x245246,M.METAL)
  if(l>1)sign(back,1.002,1.709,.143,.395,.128,String(id),0xe3dacf,'Sans',690,4)
 }
 let n=gate?2:4,offset=gate?2.328:.194,d=(w-.194-offset)/n
 if(d>.35)for(let j=0;j<n;j++){
  let X=offset+(j+.5)*d-w*.5
  q.box(X,1.843,.076,d+.003,1.987,.127,wood,M.PLANK)
  q.front(X,1.851,.143,d-.09,1.841,0x777f77,M.WINDOW,[0,0,1,1])
  q.box(X,2.272,.151,d,.061,.091,wood,M.PLANK)
 }
}
function galleria(f,g,x,z,a,w,n,l,base,special=false){
 const q=f.sub(x,z,a),pitch=w/n
 if(!g){
  q.box(0,1.977,-3.027,w,3.806,.26,plaster,M.STUCCO)
  q.box(0,3.766,-1.644,w,.238,3.869,0x9f7851,M.PLANK)
  q.box(0,3.558,.122,w,.113,.18,0x754329,M.PLANK)
 }
 for(let j=0;j<=n;j++){
  let t=q.sub(j*pitch-w/2,0)
  if(g){g.rect(t,0,0,.531,.544,.052);continue}
  t.box(0,1.891,0,.532,3.576,.542,plaster,M.STUCCO,31)
  t.box(0,.344,0,.581,.412,.62,0xc9af87,M.STUCCO,31)
  if(j===n)continue
  if(l){
   t.box(0,3.493,0,.643,.192,.649,cream,M.STUCCO)
   t.box(pitch/2,3.57,-1.441,1.147,.089,.196,0xefe2cd,M.GLOW)
   for(let k=0;k<5;k++)t.box(k*pitch/5,3.791,-.26,.099,.118,1.61,wood,M.PLANK)
   if(j%3===1)t.pole(.226,.347,.146,3.717,.062,bronzeColor,M.METAL)
  }
  studio(t.sub(pitch/2,-2.896),pitch,l,base+Math.floor(j/2),j%2!==1)
 }
 if(special&&!g){
  const t=q.sub(-w/2+8.771,-2.545)
  t.box(0,1.71,0,7.76,2.318,.089,plaster,M.STUCCO)
  if(l)sign(t,0,1.766,.049,7.449,1.762,screenprints())
 }
}
const bronzeColor=0x715947
export function oneHundred(f,l,g=null){
 // Measured west arcade remains open under the overhanging eave.
 let q=f.sub(-64.082,-85.285)
 if(!g){
  q.box(0,2.019,0,64.281,3.941,31.412,plaster,M.STUCCO,31)
  hipTile(q,72.51,39.341,3.968,4.57,14.482,l,0x9b573a)
  if(l){
   q.box(0,8.572,0,31.273,.372,4.382,0x8c7f6f,M.METAL)
   for(let x of [-13,-3.33,7.55,12.25]){
    q.box(x,8.77,.321,2.014,.831,1.923,0xb6aea0,M.METAL)
    q.pole(x,.322,9.18,.09,.656,0x625a52,M.METAL)
   }
  }
 }else g.rect(q,0,0,65.181,32.25,.282)
 galleria(q,g,0,18.841,0,70.662,14,l,108,true)
 galleria(q,g,0,-18.841,pi,70.662,14,l,100)
 galleria(q,g,35.331,0,-pi/2,37.682,7,l,107)
 galleria(q,g,-35.331,0,pi/2,37.682,7,l,101)
}


// Ridge rectangles, covered walk widths and number of classroom bays
// are independent. Each building has eaves several metres past the doors.
import {lockers} from './lockers.js'
const halls=[
 [200,-41.037,-139.52,41.2,49.2,3.469,8.398,12.92,7,8,0x9f5638],
 [300,-41.591,-199.362,41.411,41.691,3.671,8.561,13.74,7,7,0xa05839],
 [400,16.345,-200.14,42.12,41.071,3.353,8.325,13.96,7,7,0xac6541],
 [500,18.973,-142.488,61.574,61.461,3.277,8.641,13.815,10,10,0xb26946],
 [700,75.419,-143.671,39.217,49.121,3.371,8.274,12.781,6,8,0x965439],
 [600,47.41,-52.13,26.552,26.426,3.617,7.794,11.564,4,4,0x935031,-.027]
]
const gateNames={200:'200',300:'300',400:'400',500:'LIBRARY',600:'STUDENT CENTER',700:'700'}
export const academic=new Map([[59413,[0,1]],[65396,[2]],[65394,[3]],[65395,[4]],[51562,[5]]])
const strips=[[0,1],[1,2],[0,3],[3,4]]
function pavilion(q,w,n,l,id,face,g){
 const a=w/n,library=id===500,common=id===600
 const opening=library?2:1
 let use=face===0||face===2||face===1&&common
 if(common)use=face===3||face===0
 const tone=common?0x754a33:0x664b3a
 if(!g){
  q.box(0,3.157,-1.414,w,.141,3.626,tone,M.PLANK)
  q.box(0,3.079,.042,w,.165,.384,tone,M.PLANK)
  q.box(0,3.329,-1.264,w,.317,3.663,wood,M.PLANK)
  q.box(0,1.734,-2.841,w,3.441,.165,plaster,M.STUCCO,31)
 }
 for(let j=0;j<=n;j++){
  let x=(j-n*.5)*a,t=q.sub(x,0)
  let center=(j+.5-n*.5)
  let main=use&&abs(center)<(opening===2?1.001:.751)
  let end=use&&abs(j-n*.5)<.162
  if(!end){
   if(g)g.rect(t,0,0,.639,.673,.051)
   else{
    t.box(0,1.588,0,.629,3.145,.679,plaster,M.STUCCO,31)
    t.box(0,.218,0,.696,.226,.741,0xb6a181,M.STONE,31)
    if(l){
     t.box(0,2.956,0,.726,.127,.769,cream,M.STUCCO,31)
     if(j%3===1)t.pole(.267,.367,.174,3.31,.052,0x88644f,M.METAL)
     for(let s of [-1,1])t.beam([.231*s,2.563,0],[.806*s,3.137,0],.159,.239,wood,M.PLANK)
    }
   }
  }
  if(id===700&&face===2&&j<n){
   const side=t.sub(.5*a,-.095)
   if(g)g.rect(side,0,0,a-.787,.474,.027)
   else lockers(side,a-.787,l)
  }
  if(j===n||g)continue
  let v=t.sub(a*.5,-2.748)
  if(l)for(let k=0;k<7;k++)t.box(k*a/7,3.332,-.143,.101,.138,1.013,wood,M.PLANK)
  if(main){
   let title=gateNames[id],dw=library||common?a*.982:3.641
   v.box(0,1.581,.068,dw,2.915,.179,tone,M.PLANK)
   let d=(dw-.125)/4
   for(let i=0;i<4;i++){
    let p=v.sub((i-1.5)*d,.164),door=i===1||i===2
    p.front(0,1.423,.019,d-.071,door?2.193:2.019,0x555c5d,M.GLASS)
    p.front(0,2.723,.024,d-.054,.482,0x4b5150,M.GLASS)
    if(door){
     p.box(0,1.065,.04,d,.09,.073,bronzeColor,M.METAL)
     p.box(0,.299,.059,d,.217,.062,bronzeColor,M.METAL)
     p.box((i===1?.33:-.33)*d,1.193,.104,.03,.447,.057,0xb39a78,M.METAL)
    }
   }
   if(center<=0){
    let lab=q.sub(0,.037)
    let width=(library?3.114:common?4.117:1.17)
    lab.box(0,2.942,.299,width+.511,.444,.15,0x28493a,M.METAL)
    sign(lab,0,2.955,.389,width,.279,title,0xede2bf,'Sans',600,4)
   }
   t.box(.603,1.601,.379,.481,.321,.088,0x295549,M.METAL)
   if(l)sign(t,.603,1.607,.431,.373,.119,String(id),cream,'Sans',700)
   continue
  }
  if(l){
   let num=id+1+Math.floor((j+face*n)*.5)
   let doors=library||common?j===2||j===n-2:j%2===0
   if(library&&face===0&&j<=2){
    // Reading room windows and returns.
    v.box(0,1.664,.074,a-.179,2.543,.146,0x664731,M.PLANK)
    for(let i=0;i<4;i++){
     let k=(i-1.5)*(a-.192)*.249
     v.front(k,1.657,.165,(a-.479)*.25,2.417,0x88918f,M.WINDOW,[0,0,1,1])
     v.box(k,2.43,.186,a/4,.069,.056,bronzeColor,M.METAL)
    }
   }else if(common&&j%2){
    v.box(0,1.462,.077,a-.639,2.367,.199,0x613b22,M.PLANK)
    for(let i=-2;i<=2;i++)v.front(i*(a-.793)*.2,1.479,.188,(a-1.143)*.2,2.252,0x596260,M.GLASS)
    v.box(0,.984,.281,a-.354,.123,.772,0xb58955,M.PLANK)
    v.box(0,2.72,.614,a-.353,.236,1.327,0x375540,M.FABRIC)
   }else{
    studio(v,a,l,num,doors)
    v.box(0,3.268,.288,a,.525,.778,tone,M.PLANK)
   }
   t.box(a*.5,3.046,-1.655,1.166,.072,.197,0xede1ca,M.GLOW)
  }
 }
}
// Rooftop HVAC, access hatches and solar shading above the reading room.
function ducts(q,d,l){
 let [id,,,w,z,h,y,k]=d
 let s=w-2*k,H=z-2*k
 if(id===600){
  let B=1.409
  q.box(0,y,0,B*2,.358,B*2,0x65513f,M.METAL)
  for(let j=0;j<4;j++){
   let t=q.sub(0,0,j*pi*.5)
   t.b.tri(t.p(-B,y+.174,B),t.p(B,y+.174,B),t.p(0,y+.92,0),0xbbcecc,M.GLASS)
   if(l)for(let i=-3;i<=3;i++)t.beam([i*B/3,y+.169,B],[0,y+.929,0],.071,.047,bronzeColor,M.METAL)
  }
  return
 }
 if(!l)return
 let R=rng(id*.423)
 for(let j=0;j<(id===500?14:5);j++){
  let t=q.sub(R.b(-.394,.394)*s,R.b(-.394,.394)*H,0,y)
  t.box(0,.244,0,1.551,.599,1.853,0xd7cbb6,M.METAL)
  t.pole(0,0,.532,.089,.507,0x716965,M.METAL)
  if(j%2)t.box(.562,.185,1.166,1.869,.379,.421,0xbdb9af,M.METAL)
 }
 if(id===500)for(let x of [-1,1]){
  q.box(x*11.189,y+.388,0,.918,.907,25.428,0xcfc9b9,M.METAL)
  q.box(0,y+.269,x*9.166,22.793,.62,.963,0xe1d8c7,M.METAL)
 }
}
function classroom(f,k,l,g){
 let d=halls[k],[id,x,z,w,h,Y,peak,knee,n,a,clay,angle=0]=d
 let q=f.sub(x,z,angle),X=w*.5-.607,Z=h*.5-.62
 if(g)g.rect(q,0,0,w-6.406,h-6.473,.18)
 else{
  hipTile(q,w,h,Y,peak-Y,knee,l,clay)
  q.box(0,1.791,0,w-6.812,3.532,h-6.847,plaster,M.STUCCO,31)
  ducts(q,d,l)
 }
 for(let t=0;t<4;t++){
  let W=t%2?Z:X,D=t%2?X:Z
  pavilion(q.sub(0,0,-t*pi*.5).sub(0,D),W*2,t%2?a:n,l,id,t,g)
 }
}
export function academics(id,b,l,g){
 const f=campus(b)
 for(let k of academic.get(id))classroom(f,k,l,g)
 if(g)return
 // Low connecting roofs are high enough to see past between blocks.
 if(id===59413){
  f.box(-41.067,3.421,-171.269,32.461,.297,14.929,0x9c7d62,M.PLANK)
  f.flat(-41.067,3.575,-171.269,32.45,14.87,0x9a8774,M.GRAVEL)
  for(let x of [-57.032,-24.977])f.box(x,3.631,-171.293,.163,.311,15.145,0x6c4231,M.PLANK)
 }
 for(let [x,z,w,h,j] of [[-66.084,-145.057,6.811,3.928,59413],[-16.671,-121.742,9.522,4.045,65394],[-16.493,-158.939,9.323,4.61,65394],
  [52.756,-124.396,6.177,4.193,65395],[52.598,-161.514,6.111,3.893,65395],[75.411,-171.587,4.057,7.521,65395],
  [19.269,-176.341,4.461,8.135,65396],[-13.817,-199.117,15.903,4.142,65396]]){
  if(id!==j)continue
  f.box(x,3.417,z,w,.286,h,0xae8c6a,M.PLANK)
  f.flat(x,3.571,z,w,h,0xb9a58f,M.GRAVEL)
 }
}

