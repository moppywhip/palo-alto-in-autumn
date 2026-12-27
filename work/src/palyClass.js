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

