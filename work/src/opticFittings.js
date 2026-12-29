import {M,pi,TAU,cos,sin,abs,tint} from './palette.js'
import {surface} from './tableware.js'
import {sign} from './atlas.js'
import {framePair} from './university415Frames.js'
import {sight,oakley,cabinet} from './opticStudio.js'
import {desk270,officeChairs,service270} from './flagshipPlan.js'
const black=0x282627,dusk=0x393639,alloy=0x878176,satin=0xacaaaa,cream=0xfff3db
const boards=0xc99c70,charcoal=0x29252a

// A revolving bucket chair with a cutout over the cushion and a five
// point chrome base. Roll the inner and outer surfaces over the piping.
function bucket(f,l){
 const pad=0x736f6d,c=0x615e60
 f.pole(0,0,.041,.348,.031,alloy,M.CHROME,.027,l===2?12:6)
 f.pole(0,0,.341,.034,.093,charcoal,M.METAL,.139,8)
 if(l)for(let j=0;j<5;j++){
  const p=f.sub(0,0,TAU*j/5+.086)
  p.beam([0,.114,0],[0,.076,.271],.031,.018,satin,M.CHROME)
  p.pole(0,.266,.037,.047,.009,satin,M.METAL,.012,5)
  if(l===2)for(let s of [-1,1])p.ball(s*.013,.027,.269,.012,black,M.MATTE,.027,.027,7)
  else p.ball(0,.027,.266,.024,black,M.MATTE)
 }
 f.ball(0,.411,.012,.258,pad,M.FABRIC,.058,.239,l===2?18:8)
 const rows=[[-.011,0],[.008,.013],[.016,.15],[.019,.781],[.014,.953],[.004,.991],[-.011,1],[-.027,.987],[-.04,.89],[-.046,.23],[-.039,.06],[-.029,.004],[-.011,0]]
 surface(f,l===2?31:13,rows.length-1,(u,t,j)=>{
  const [offset,v]=rows[j],a=(2*u-1)*1.965
  const lower=.401+.097*cos(a)+.012*cos(2*a),upper=.767+.152*cos(a)-.064*abs(2*u-1)**9
  const radius=.253+offset+.023*v
  return [radius*sin(a),lower+(upper-lower)*v,-radius*cos(a)-.039*v,j===6?pad:c]
 },M.FABRIC,false)
 for(let s of [-1,1])f.beam([s*.211,.404,.091],[s*.232,.478,.082],.041,.036,c,M.FABRIC)
}
function case270(p,l,c){
 p.box(0,.014,0,.166,.026,.067,c,M.GLAZE)
 if(l<2)return
 p.ball(0,.023,0,.086,c,M.GLAZE,.017,.035,14)
 p.box(0,.017,.034,.149,.001,.002,black,M.METAL)
 p.box(0,.013,.035,.017,.006,.0025,alloy,M.METAL)
}
function tester(p,l,c){
 // Table-top mirror in a weighted, swivelling yoke.
 p.pole(0,0,0,.011,.077,c,M.METAL,.067,15)
 p.pole(0,0,.011,.196,.007,c,M.METAL,.008,8)
 p.box(0,.229,-.008,.154,.212,.017,c,M.METAL)
 p.front(0,.229,.002,.143,.201,0xe6e2de,M.MIRROR)
 if(l===2)for(let s of [-1,1])p.ball(s*.081,.201,0,.008,satin,M.CHROME)
}
export function consultations(f,l){
 const {x,start,stop,w}=desk270,d=stop-start
 const q=f.sub(x,-(start+stop)*.5)
 q.box(0,.752,0,w,.062,d,0x241d1d,M.BLACK_TERRAZZO)
 q.box(0,.704,0,w-.045,.031,d-.056,0x292426,M.METAL)
 q.box(0,.371,0,.216,.697,d-.115,0x42342b,M.PLANK)
 for(let z of [-d/2+.105,-.762,.762,d/2-.105]){
  q.box(0,.371,z,w-.031,.682,.15,0x46392f,M.PLANK)
  q.box(0,.053,z,w-.089,.099,.123,alloy,M.METAL)
 }
 for(let [u,z,a] of officeChairs)bucket(f.sub(u,-z,a),l)
 if(!l)return
 for(let j=0;j<4;j++){
  const a=j%2===1?pi/2:-pi/2
  const t=f.sub(x,-3.021-1.476*j,a,.784)
  if(j!==1)tester(t.sub(.398,0,.116),l,satin)
  else{
   t.pole(.414,0,0,.178,.065,0x223327,M.GLAZE,.062,12)
   for(let k=0;k<10;k++){
    const a=2.399*k
    t.beam([.414,.139,0],[.414+.07*sin(a),.302+.05*cos(k),.08*cos(a)],.011,.036,k%2?0x839259:0x436343,M.SHRUB)
   }
  }
  const tray=t.sub(-.046,.017,.013*(j-2))
  tray.box(0,.017,0,.419,.032,.253,0x49392e,M.PLANK)
  tray.box(0,.033,0,.411,.006,.243,0xc6b6a3,M.FABRIC)
  for(let i=-1;i<=1;i++)tray.box(0,.041,i*.063,.413,.016,.005,0xad9c83,M.FABRIC)
  for(let k=0;k<6;k++)if((k+j*4)%5)framePair(tray.sub(k%2?.101:-.101,.093*(1-(k>>1)),0,.037),l,163+j*62+k,j===2)
  case270(t.sub(-.423,.125,.115),l,0x41302b)
  if(j===1||j===3)framePair(t.sub(.142,.294,-.219),l,j*242,false,j+1)
  if(j===0)case270(t.sub(-.317,-.247,-.149),l,0x434a4d)
 }
}
export function checkin(f,l){
 const {x,d,w}=service270
 const p=f.sub(x,-d),b=f.sub(-2.349,-14.13)
 p.box(0,.056,0,w-.13,.111,.683,charcoal,M.METAL)
 p.box(0,.531,0,w,.887,.757,boards,M.PLANK)
 p.box(0,.993,0,w+.027,.048,.792,0xe7e0d1,M.STONE)
 b.box(0,.402,0,3.647,.805,.457,0x564333,M.PLANK)
 b.box(0,.824,0,3.661,.044,.493,0x877a6c,M.STONE)
 // The raised portrait is narrower than the till. The cabinet opens
 // to either side. A row of drawers remains visible from the aisle.
 b.box(.158,2.177,.086,2.567,2.71,.267,alloy,M.METAL)
 b.front(.158,2.168,.226,2.502,2.598,0xd9d7d2,M.GLOW)
 sign(b,.158,2.16,.232,2.484,2.336,sight(),0xd9dde0,'Sans',400,0,true)
 if(!l)return
 for(let j=-2;j<=2;j++)for(let k=0;k<3;k++){
  b.box(.724*j,.189+k*.238,.239,.71,.222,.031,0xb2a191,M.MATTE)
  b.box(.724*j,.267+k*.238,.277,.567,.014,.031,satin,M.METAL)
 }
 const i=p.sub(-.763,-.096,-.04,1.018)
 i.box(0,.007,0,.306,.014,.164,black,M.METAL)
 i.box(0,.081,0,.092,.139,.027,dusk,M.METAL)
 i.box(0,.197,0,.366,.235,.035,black,M.MATTE)
 const j=p.sub(.96,.133,.327,1.018)
 j.box(0,.019,0,.162,.038,.107,charcoal,M.MATTE)
 j.beam([0,.01,-.068],[0,.117,.053],.138,.053,black,M.MATTE)
 j.beam([0,.056,-.037],[0,.12,.039],.111,.016,0x4c706f,M.GLASS)
 case270(p.sub(.519,.105,.33,1.018),l,0x23313a)
 if(l===2)sign(i,0,.214,.025,.238,.053,'LENSCRAFTERS',0xcdcccb,'Sans',550,3)
}

function lightbox(p,w,l,photo){
 p.box(0,1.713,.123,w,3.414,.244,black,M.METAL)
 p.front(0,1.751,.251,w-.059,1.923,cream,M.GLOW)
 sign(p,0,1.751,.26,w-.067,1.906,sight(photo),0xfafafb,'Sans',400,0,true)
 for(let y of [.677,2.898])p.box(0,y,.269,w+.021,.029,.102,alloy,M.METAL)
}
function catalog(q,w,l,count,key,look){
 const red=look==='red',sport=look==='sport',light=look==='white'
 const rim=red?0xb8321b:light?0x817969:0x201f21
 const back=red?black:light?0xd8cec2:sport?0xc9c1b1:0x5b5751
 const c=red?0xe2c295:0xddd6ce,H=3.419
 const u=w/count
 q.box(0,H/2,.098,w,H,.196,rim,M.METAL)
 q.front(0,1.841,.201,w-.06,3.119,back,M.METAL)
 q.box(0,.064,.17,w-.09,.127,.333,black,M.METAL)
 q.box(0,.37,.189,w,.522,.377,back,M.MATTE)
 q.box(0,.648,.219,w,.038,.42,alloy,M.METAL)
 for(let i=0;i<count;i++){
  const p=q.sub((i+.5-count/2)*u,0)
  p.box(0,.383,.391,u-.012,.47,.039,light?0xdbc6ac:0x4d4037,M.PLANK)
  if(l)p.box(0,.52,.427,u-.118,.014,.044,black,M.METAL)
  p.front(0,1.531,.209,u-.014,1.683,0xb6a491,M.GLOW)
  if(l)for(let j=0;j<9;j++)sign(p,0,.868+j*.166,.212,u-.013,.164,cabinet(),red?0xf3e6d2:0xe8e5e0,'Sans',400,0,true)
  if(!l)continue
  for(let j=0;j<9;j++){
   const y=.786+j*.166
   const k=key+j*77+i*829,wire=sport||(!light&&j<4)
   if(j!==8&&l===2){
    p.box(0,y+.129,.213,u-.023,.019,.012,rim,M.MATTE)
    p.box(0,y+.151,.217,.027,.013,.012,satin,M.METAL)
   }
   if(k%19===0||k%43===0)continue
   const item=p.sub(0,.341,0,y+.005)
   if(l===2||j%2)framePair(item,l,k,wire,sport?k%2?2:8:-1,sport?k%4?0x262429:0x903e22:0)
   if(l===2&&j%3===1){
    item.box(.059,.006,.012,.037,.012,.002,paper,M.MATTE)
    item.box(.061,.006,.014,.018,.005,.001,0x4a4741,M.MATTE)
   }
  }
 }
 for(let j=0;j<=9;j++){
  const y=.786+j*.166
  q.box(0,y,.309,w,.009,.21,j===9?rim:0xafaaaa,M.CHROME)
  if(l===2)q.box(0,y+.006,.246,w-.017,.004,.074,c,M.GLOW)
 }
 for(let i=0;i<=count;i++){
  const x=(i-count/2)*u
  q.box(x,1.535,.236,.015,1.663,.107,rim,M.METAL)
  if(l===2)q.box(x,2.893,.228,.01,.959,.04,tint(rim,1.338),M.METAL)
 }
 q.box(0,2.441,.301,w,.099,.199,rim,M.METAL)
 q.front(0,2.393,.408,w-.102,.042,c,M.GLOW)
 for(let s of [-1,1])q.box(s*(w/2-.021),1.927,.258,.042,2.983,.369,rim,M.METAL)
 if(sport){
  sign(q,.01,2.913,.241,1.471,.613,oakley(),0xede7dc)
  sign(q,0,2.923,.254,1.471,.613,oakley(),black)
 }else if(red){
  q.box(0,3.076,.237,w-.044,.673,.067,0xad3822,M.GLAZE)
  if(l)for(let i=-1;i<=1;i++)q.box(i*w*.296,2.588,.226,w*.274,.135,.041,cream,M.GLOW)
 }else{
  q.box(0,2.907,.249,w-.061,.869,.088,0xafa79a,M.METAL)
  q.box(0,2.798,.303,w-.084,.509,.021,light?0xb6aba0:0xc2b6ad,M.GLOW)
  for(let j=1;j<count;j++)q.box((j-count/2)*u,2.781,.326,.019,.622,.021,alloy,M.METAL)
 }
}
const paper=0xf9f5ee
export function racks(f,l){
 const dx=5.268
 const bay=(a,b,s)=>f.sub(s*dx,-(a+b)/2,s*pi/2)
 const stand=(a,b,s,k,j,c)=>catalog(bay(a,b,s),b-a,l,k,j,c)
 stand(3.221,5.335,1,8,444,'red')
 stand(5.346,7.912,1,10,310,'sport')
 lightbox(bay(7.916,9.066,1),1.14,l,1)
 stand(9.075,10.347,1,5,220,'white')
 // The rear of the deeper bay is glazed at the stairs.
 catalog(f.sub(3.556,-10.763),3.153,l,12,526,'white')
 stand(.189,2.519,-1,9,190,'white')
 lightbox(bay(2.533,3.691,-1),1.152,l,2)
 stand(3.702,5.82,-1,8,528,'dark')
 for(let d of [6.348,10.638]){
  const p=f.sub(-dx,-d,-pi/2)
  p.box(0,1.719,.153,.987,3.427,.306,alloy,M.METAL)
  p.front(0,1.47,.311,.967,2.432,0xebe6dd,M.MIRROR)
  for(let s of [-1,1])p.box(s*.473,1.604,.314,.019,2.701,.013,cream,M.GLOW)
 }
 stand(6.868,10.114,-1,12,573,'white')
 stand(11.168,13.879,-1,10,336,'dark')
}
