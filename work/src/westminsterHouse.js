// Westminster House, 457 Kingsley. The service wings run back toward the
// fellowship hall. Heights are metres above the city plane. See references/cowper1140.md.
import {Frame,edge,unit} from './mesh.js'
import {M,pi,hypot,sin,cos,abs,min,max,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {stairRun} from './woodwork.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {strapLeaves} from './straps.js'

const oak=0x884c2a,timber=0x5f3628,dark=0x3a241f,teak=0x723f2d,seal=0x42352b
const plaster=0xefe4ca,brick=0xb66950,shingle=0x735746,sashWood=0x583729
const glass=0x76888c,iron=0x303335,plank=M.PLANK
const bay=456.261,door=462.013,front=948.669,project=949.344,base=.888,eave=6.626
const ring=[
 447.35,942.283,447.35,947.396,450.501,947.396,450.501,front,
 453.745,front,453.745,project,458.777,project,458.777,front,
 460.263,front,460.263,948.302,463.763,948.302,463.763,front,
 472.161,front,472.161,948.752,475.816,948.752,475.816,942.289,
 466.428,942.289,466.428,938.382,457.877,938.382,457.877,933.896,
 450.628,933.896,450.628,942.283
]

export function kingsleyHouse(data,row){
 row[4]=ring.slice()
 row[11]=null
 // Two stone chimneys, the projecting gable and lower hipped bays
 // have independent profiles. The porch and ramp are outside this ring.
 row[2]=eave;row[3]=4.424
 const keep=[]
 for(let i=0;i<data.shrub?.length;i+=3){
  const x=data.shrub[i]/8,z=data.shrub[i+1]/8
  if(x>445.6&&x<478.8&&z>932&&z<956)continue
  keep.push(...data.shrub.slice(i,i+3))
 }
 if(data.shrub)data.shrub=keep
}

// The rear and side hips end at the intersecting roof. Texture coordinates
// run along the eaves so courses continue around each corner.
function hip(f,l,x,z,w,d,lo,hi,cut,far=cut){
 const X=w/2,Z=d/2,H=hypot(Z,hi-lo),q=f.sub(x,z),A=-X+cut,B=X-far
 for(let s of [-1,1]){
  const u=q.p(-X,lo,s*Z),v=q.p(X,lo,s*Z),a=q.p(A,hi,0),b=q.p(B,hi,0)
  const n=unit(-q.v*(hi-lo)*s,Z,q.u*(hi-lo)*s)
  const uv=(x,y)=>[x/2.887,y/2.986]
  q.b.tri(u,v,b,shingle,M.ROOF,n,[...uv(0,0),...uv(w,0),...uv(X+B,H)])
  q.b.tri(u,b,a,shingle,M.ROOF,n,[...uv(0,0),...uv(X+B,H),...uv(cut,H)])
  const end=s<0?cut:far
  if(end>.001){
   const r=unit(q.u*(hi-lo)*s,end,q.v*(hi-lo)*s)
   q.b.tri(q.p(X*s,lo,Z),q.p(X*s,lo,-Z),s<0?a:b,tint(shingle,.974),M.ROOF,r,
    [...uv(0,0),...uv(d,0),...uv(Z,hypot(hi-lo,end))])
   if(l)for(let t of [-1,1])q.beam([X*s,lo+.021,Z*t],[s<0?A:B,hi+.021,0],.078,.122,0x7a6052,M.ROOF)
   q.box(s*X,lo-.072,0,.101,.186,d+.072,timber,plank)
  }
  q.box(0,lo-.094,s*Z,w+.061,.191,.096,timber,plank)
  if(l)q.box(0,lo-.013,s*(Z+.051),w+.079,.069,.045,seal,M.METAL)
 }
 q.box((A+B)*.5,hi,.003,B-A,.092,.189,0x705448,M.ROOF)
}
function caps(f,l){
 hip(f,l,462.913,945.601,27.286,7.884,eave,10.936,3.87,4.067)
 // The narrower west room starts behind the front of the long roof.
 hip(f,l,450.034,944.944,6.616,5.927,6.716,9.929,3.07,.024)
 const g=f.sub(0,0,pi/2)
 hip(g,l,939.122,-454.292,11.969,8.114,6.57,11.05,4.086,.193)
 hip(g,l,941.655,-461.764,7.692,10.134,6.562,10.683,3.846,.311)
 // A shallow secondary peak breaks up the back of the long central hip.
 hip(g,l,941.618,-461.706,7.69,5.921,8.317,10.952,3.847,.103)
 for(let [x,z,top] of [[452.452,945.614,12.799],[472.257,945.603,12.521]]){
  f.box(x,(top+7.43)/2,z,.829,top-7.43,.844,0x96513f,M.BRICK)
  f.box(x,top-.12,z,1.014,.186,1.038,0xbb825e,M.BRICK)
  if(!l)continue
  for(let y of [top-.28,top-.154])f.box(x,y,z,.957,.078,.98,0x7d493d,M.BRICK)
  f.box(x,top-.031,z,1.066,.082,1.075,0xaa7356,M.STONE)
  f.box(x,top+.048,z,.709,.113,.743,0x483c35,M.METAL)
  f.box(x,top+.132,z,.813,.064,.822,0x696359,M.METAL)
 }
 // Horizontal reveal at the soffit. Break at the projecting front gable.
 for(let [a,b,z] of [[449.231,453.388,949.01],[459.104,476.61,948.989],[466.228,476.517,942.182]]){
  f.box((a+b)/2,eave-.178,z,b-a,.156,1.134,dark,plank)
  if(l)for(let x=a+.273;x<b-.12;x+=.716)f.box(x,eave-.293,z,.084,.186,1.014,timber,plank)
 }
}
function porchRoof(q,l){
 // The curved fascia sits in a shingled skirt. Model the arched underside
 // separately so the doorway remains in shade without a flat lintel.
 const n=l===2?30:l?18:10,w=3.107
 const point=(x,v)=>{
  const arch=max(0,1-(x/1.64)**2)
  return [x*(1-.049*v),2.984+.284*arch*(1-v)+v*.503,1.627-1.729*v]
 }
 const e=(x,v,y)=>{let a=point(x,v);return q.p(a[0],a[1]+y,a[2])}
 for(let i=0;i<n;i++){
  const x=(i/n*2-1)*w,X=((i+1)/n*2-1)*w
  const uv=[x/2.111,0,X/2.111,.864]
  q.b.quad(e(x,0,0),e(X,0,0),e(X,1,0),e(x,1,0),0x816b58,M.SHAKE,null,uv)
  q.b.quad(e(x,1,-.113),e(X,1,-.113),e(X,0,-.113),e(x,0,-.113),dark,plank)
  q.b.quad(e(x,0,-.115),e(X,0,-.115),e(X,0,.001),e(x,0,.001),timber,plank)
  let a=point(x,0),b=point(X,0)
  if(l){
   q.beam(a,b,.036,.051,seal,M.METAL)
   q.beam([a[0],a[1]-.083,a[2]+.017],[b[0],b[1]-.083,b[2]+.017],.034,.063,0x8f6249,plank)
  }
 }
 for(let d of [-1,1]){
  q.beam(point(w*d,0),point(w*d,1),.142,.085,teak,plank)
  const x=d*1.841
  q.box(x,1.972,1.232,.239,2.174,.271,teak,plank)
  q.box(x,1.959,.179,.186,2.151,.372,timber,plank)
  if(!l)continue
  q.box(x,2.794,1.22,.307,.233,.403,timber,plank)
  q.box(x,2.039,.691,.084,2.197,1.012,dark,plank)
  for(let i=0;i<4;i++){
   let y=.996+i*.471
   q.box(x,y,.692,.163,.092,1.091,teak,plank)
  }
  q.box(x,2.836,.766,.217,.196,1.323,timber,plank)
  for(let k of [0,1,2,3]){
   const u=d*(1.959+k*.257)
   q.box(u,2.674,.237,.082,.461,.236,timber,plank)
   if(k<3){
    q.beam([u,2.612,.237],[u+d*.126,2.811,.237],.052,.094,timber,plank)
    q.beam([u+d*.126,2.811,.237],[u+d*.257,2.612,.237],.052,.094,timber,plank)
   }
  }
  q.box(d*2.369,2.429,.237,.944,.127,.235,timber,plank)
 }
 if(l){
  q.box(0,3.461,.012,5.981,.093,.158,seal,M.METAL)
  for(let x of [-1.378,-.719,0,.719,1.378])q.box(x,3.021-(x/1.63)**2*.126,1.352,.067,.102,.336,teak,plank)
 }
}


// Leaded sidelights with the small round clear pane halfway down.
function sideGlass(f,d,l){
 const q=f.sub(.944*d,.011)
 q.box(0,1.954,0,.857,2.104,.111,oak,plank)
 q.front(0,2.173,.063,.638,1.324,0x475051,M.GLASS)
 if(!l)return
 const lead=0x777168
 for(let j of [-1,1]){
  q.box(j*.347,2.173,.093,.057,1.436,.051,teak,plank)
  q.box(0,2.173+j*.69,.093,.713,.067,.071,teak,plank)
 }
 for(let i=-3;i<=3;i++)q.box(.091*i,1.191,.058,.069,.393,.029,0x8a5135,plank)
 if(l<2)return
 for(let i=-2;i<=2;i++){
  const x=i*.122
  for(let d of [-1,1]){
   let t=i===0?.12:0
   q.box(x,2.173+d*(.658+t)*.5,.074,.01,.658-t,.014,lead,M.METAL)
   if(i>0)q.box(0,2.173+d*i*.214,.071,.637,.012,.013,lead,M.METAL)
  }
 }
 for(let d of [-1,1]){
  q.box(d*.226,2.173,.078,.19,.011,.014,lead,M.METAL)
  q.box(0,2.173+d*.118,.08,.645,.01,.008,lead,M.METAL)
 }
 q.ring(0,2.173,.089,.122,.122,.013,lead,M.METAL,20,0,pi*2)
 q.ring(0,2.173,.088,.1,.1,.009,0xb09368,M.METAL,20,0,pi*2)
}
function porchDoor(f,l){
 const q=f.sub(door,948.399)
 q.box(0,1.956,0,3.468,2.163,.179,dark,plank)
 const t=q.sub(0,.099)
 for(let s of [-1,1])sideGlass(t,s,l)
 t.box(0,1.921,.015,1.056,2.067,.14,0x8c4928,plank)
 t.box(0,1.987,.099,.757,1.498,.047,oak,plank)
 for(let s of [-1,1]){
  t.box(s*.507,1.938,.109,.077,2.114,.102,teak,plank)
  if(!l)continue
  t.box(s*.383,1.961,.136,.044,1.419,.036,0x9f5b32,plank)
  t.beam([s*.387,2.677,.132],[0,2.759,.132],.053,.039,0xad6a37,plank)
  t.beam([s*.371,2.63,.129],[0,2.718,.129],.032,.031,timber,plank)
 }
 if(!l)return
 t.box(0,1.226,.137,.791,.046,.048,0x653b22,plank)
 t.box(0,1.192,.143,.814,.046,.046,0x9c6136,plank)
 t.box(0,.914,.191,1.067,.056,.244,0xc69350,M.METAL)
 t.box(.407,1.833,.123,.067,.271,.026,0x5d4429,M.METAL)
 t.ball(.408,1.797,.175,.054,0xad7939,M.METAL)
 t.ball(.408,1.927,.146,.029,0x92714a,M.METAL)
 t.box(1.45,2.053,.117,.091,.147,.064,iron,M.METAL)
 t.disk(1.45,2.042,.155,.02,.02,0xe3c79d,M.METAL)
 t.box(-1.48,2.263,.145,.241,.304,.055,0x41342a,M.METAL)
 t.front(-1.48,2.263,.177,.207,.244,0xc9a56c)
 const s=f.sub(door,front)
 sign(s,1.841,2.158,1.374,.219,.113,'457',0xdfb88d,'Serif',480,1)
 s.box(-1.622,1.982,1.331,.227,.336,.026,0x404e7b,M.METAL)
 s.front(-1.623,2.105,1.346,.202,.023,0xc0c8df)
 s.front(-1.683,2.001,1.346,.043,.121,0xc6cbe1)
 for(let i=0;i<4;i++)s.front(-1.592,2.057-i*.026,1.346,.104,.01,0xc0c8df)
}
function ramp(q,l){
 const a=2.422,b=13.269,r=1.681,L=b-a
 const top=x=>base-(x-a)/L*(base-.141)
 const near=.234,far=near+r
 // The long brick cheek steps down to the east parking spaces.
 q.b.quad(q.p(a,.108,far),q.p(b,.108,far),q.p(b,top(b),far),q.p(a,top(a),far),brick,M.BRICK)
 q.beam([a,top(a)-.034,(near+far)/2],[b,top(b)-.034,(near+far)/2],.073,r+.012,0xc8bda9,M.CONCRETE)
 for(let z of [near,far]){
  for(let j=0;j<=(l?72:9);j++){
   let x=a+j*L/(l?72:9)
   const post=!(j%9)
   q.box(x,top(x)+.459,z,post?.056:.024,.918,post?.054:.022,iron,M.METAL)
  }
  for(let h of [.149,.895])q.beam([a,top(a)+h,z],[b,top(b)+h,z],.044,.044,iron,M.METAL)
  if(l)q.pipe([a,top(a)+.941,z],[b+.222,top(b)+.941,z],.038,0x393936,M.METAL)
 }
}
function entrance(f,l){
 const q=f.sub(door,front)
 q.box(.031,.491,.81,4.931,.794,2.358,brick,M.BRICK)
 q.box(.029,base-.027,.834,4.944,.073,2.339,0xc5b9a1,M.CONCRETE)
 stairRun(q.sub(0,2.002),4.568,base,5,.332,brick,brick,l,false,false)
 for(let z of [1.432,2.188,3.406]){
  const h=z<2?base:base-(z-2)*.449
  q.pole(0,z,h-.065,z<2?.945:.991,.02,iron,M.METAL)
 }
 q.pipe([0,base+.863,1.42],[0,base+.863,2.066],.025,iron,M.METAL)
 q.pipe([0,base+.863,2.066],[0,1.003,3.638],.025,iron,M.METAL)
 q.pipe([0,1.003,3.638],[0,.911,3.638],.026,iron,M.METAL)
 porchDoor(f,l);porchRoof(q,l);ramp(q,l)
}


// Deep, stained sashes. The upper half of each light is a small square grid.
// Linen shades are drawn to different heights in the lower half.
function lights(q,l,x,lo,hi,width,count,kind=0){
 const height=hi-lo,mid=(lo+hi)*.5
 const f=q.sub(x,.093)
 f.box(0,mid,-.031,width+.103,height+.084,.116,sashWood,plank)
 for(let k=0;k<count;k++){
  const pitch=width/count,u=pitch*(k+.5)-width/2
  const w=pitch-.104,h=height-.111
  const seed=x*711+k*31.753+lo*1.473
  let c=tint(glass,.73+.174*cos(seed)),t=f.sub(u,.033)
  const blind=kind===3?.93:kind===2?0:cos(seed)>-.178?.23+.496*abs(sin(seed)):0
  t.front(0,mid,0,w,h,c,M.WINDOW,[0,0,1,1])
  if(!l)continue
  const cut=mid+h*.027,bottom=lo+.057
  if(blind>.01){
   let h1=(cut-bottom)*blind
   t.front(0,cut-h1/2,.004,w-.024,h1,kind===3?0xdee0d6:0xc1bca7,M.BLINDS,[0,0,.94,min(1,h1)])
   if(l>1)t.box(0,cut-h1,.01,w-.018,.019,.017,0xafab9b,M.METAL)
  }
  for(let d of [-1,1]){
   t.box((w/2+.015)*d,mid,.023,.039,h+.034,.044,teak,plank,31)
   t.box(0,mid+(h/2+.013)*d,.031,w+.068,.039,.066,teak,plank,31)
  }
  t.box(0,cut,.036,w+.01,.061,.079,timber,plank,31)
  if(l<2)continue
  const low=kind===1?bottom:cut+.023,high=hi-.055
  const cols=pitch>.852?4:3,rows=kind===1?6:kind===2?2:3
  for(let j=1;j<cols;j++)t.box(w*(j/cols-.5),(low+high)/2,.021,.02,high-low,.034,timber,plank,29)
  for(let j=1;j<rows;j++)if(j*2!==rows||kind!==1)t.box(0,low+(high-low)*j/rows,.022,w,.019,.035,timber,plank,29)
  t.box(0,cut+.037,.057,.082,.034,.029,0x917d55,M.METAL,31)
 }
 if(l){
  f.box(0,lo-.036,.047,width+.127,.067,.202,teak,plank)
  f.box(0,lo-.076,.016,width+.114,.045,.124,dark,plank)
 }
}
function boxBelow(f,l,x,y,w){
 f.box(x,y,.204,w+.181,.232,.334,timber,plank)
 f.box(x,y+.123,.233,w+.253,.05,.382,teak,plank)
 if(!l)return
 f.flat(x,y+.149,.251,w+.186,.281,0x49362b,M.SOIL)
 for(let a of [-.427,0,.427]){
  let p=x+w*a
  f.box(p,y-.241,.174,.122,.287,.184,dark,plank)
  f.beam([p,y-.386,.072],[p,y-.113,.351],.092,.115,timber,plank)
 }
}
function cooler(q,l,x,y){
 if(!l)return
 q.box(x,y,.364,.533,.368,.581,0x99988b,M.METAL)
 q.box(x,y+.19,.368,.571,.053,.626,0xe4e3d7,M.METAL)
 q.front(x,y,.657,.467,.301,iron,M.METAL)
 if(l<2)return
 for(let i=0;i<10;i++)q.box(x,y-.129+.028*i,.664,.471,.011,.011,0x9b9887,M.METAL)
 for(let s of [-1,1]){
  for(let j=0;j<9;j++)q.box(x+.267*s,y,.343+.03*j,.009,.218,.016,0x535351,M.METAL)
  q.beam([x+s*.192,y-.394,.09],[x+s*.192,y-.178,.538],.029,.034,iron,M.METAL)
 }
}
function frameFront(f,l){
 const q=f.sub(0,front),g=f.sub(0,project)
 function rails(t,a,b,low=true){
  for(let [y,h] of [[.963,.164],[3.646,.244],[4.717,.186],[6.428,.206]]){
   if(!low&&y<2)continue
   t.box((a+b)*.5,y,.034,b-a,h,.097,timber,plank)
  }
 }
 function upright(t,x,w=.134,low=.969,high=6.54){
  t.box(x,(low+high)/2,.059,w,high-low,.109,timber,plank)
 }
 rails(q,450.484,453.777)
 rails(q,458.724,472.171,false)
 rails(g,453.713,458.803)
 q.box(469.036,.944,.036,6.204,.155,.092,timber,plank)
 for(let x of [450.583,451.847,452.961,453.633,
  458.861,459.397,460.175,460.795,461.951,463.135,463.87,464.598,
  465.299,466.042,466.961,468.013,469.008,470.017,470.839,471.377,472.016])
  upright(q,x,x===472.016||x===450.583?.228:.159,x>459.41&&x<464.31?3.603:.898)
 for(let x of [453.849,454.481,455.607,456.891,458.041,458.663])upright(g,x,x===453.849||x===458.663?.207:.16)
 const low=(t,x,w,k,kind=0)=>lights(t,l,x,1.642,3.211,w,k,kind)
 const upper=(t,x,w,k,kind=0)=>lights(t,l,x,4.801,6.374,w,k,kind)
 low(q,451.817,2.142,2,3);upper(q,451.817,2.142,2)
 low(g,bay,4.42,4,1);upper(g,bay,3.417,3)
 cooler(g,l,bay,4.967)
 upper(q,459.804,.629,1)
 upper(q,461.973,2.211,2)
 upper(q,464.933,.689,1)
 boxBelow(q,l,461.973,4.675,2.56)
 cooler(q,l,464.94,4.983)
 low(q,468.552,2.913,3);upper(q,468.552,2.913,3)
 boxBelow(q,l,468.53,4.654,3.026)
 const t=f.sub(0,948.752)
 rails(t,472.164,475.849)
 for(let x of [472.304,472.946,474.061,475.154,475.68])upright(t,x,.203,1.017)
 lights(t,l,474.022,1.286,3.15,2.153,2,3)
 upper(t,474.022,2.213,2,2)
 // Paired diagonals in the frieze across the former sun porch.
 fretwork(t,l,472.283,475.693,3.178,3.677,9)
 if(l){
  for(let t of [g.sub(453.745,0,pi/2),g.sub(458.777,0,-pi/2)]){
   const a=t.a>0?-.326:.326
   t.box(a,3.617,.024,.671,.221,.101,timber,plank)
   t.box(a,4.683,.024,.681,.171,.101,timber,plank)
   t.box(0,3.671,.048,.173,5.76,.128,teak,plank)
  }
  q.pipe([466.176,6.489,.49],[466.176,6.037,.197],.053,0x5f584d,M.METAL)
  q.pipe([466.176,6.037,.197],[466.176,.213,.197],.053,0x615147,M.METAL)
 }
}
function fretwork(f,l,start,end,bottom,top,n){
 const mid=(top+bottom)/2,h=top-bottom,u=(end-start)/n
 f.box((start+end)/2,mid,.072,end-start,h,.111,dark,plank)
 if(!l)return
 for(let j=0;j<n;j++){
  const x=start+u*j
  f.box(x,mid,.146,.083,h-.019,.112,teak,plank)
  for(let t of [bottom+.023,top-.023]){
   f.beam([x,mid,.161],[x+u/2,t,.161],.064,.087,teak,plank)
   f.beam([x+u/2,t,.161],[x+u,mid,.161],.064,.087,teak,plank)
  }
 }
}


// The cross gable projects farther toward Kingsley than the long hip.
// Its attic light is a single tall sash inside a rectangular timber frame.
function peak(f,l){
 const q=f.sub(bay,project),w=3.036,h=10.883,foot=6.594,slot=.593
 const p=(x,y,z)=>q.p(x,y,z)
 q.b.tri(p(-w,foot,0),p(w,foot,0),p(0,h,0),plaster,M.STUCCO,null,[0,0,2.6,0,1.3,1.832])
 q.box(0,foot-.058,0,5.85,.125,.144,timber,plank)
 for(let d of [-1,1]){
  let u=d*w,n=unit(d*(h-foot),w,0)
  q.b.quad(p(u,foot,slot),p(u,foot,-4.198),p(0,h,-4.198),p(0,h,slot),tint(shingle,1.045),M.ROOF,n)
  q.b.quad(p(u,foot-.107,.566),p(0,h-.107,.566),p(0,h-.107,-.431),p(u,foot-.107,-.431),dark,plank)
  q.beam([u,foot-.126,.558],[0,h-.126,.558],.206,.117,timber,plank)
  q.beam([u,foot-.028,.633],[0,h-.028,.633],.069,.066,teak,plank)
  q.box(d*.736,8.008,.044,.183,2.959,.146,timber,plank)
  q.box(d*2.476,6.318,.106,.181,1.64,.139,timber,plank)
  q.box(d*1.297,7.257,.063,1.143,.197,.127,timber,plank)
  if(l){
   q.beam([u*.957,6.668,.153],[0,h-.344,.153],.171,.161,teak,plank)
   q.box(d*2.448,6.961,.242,.154,.184,.819,timber,plank)
   q.beam([d*2.447,6.696,.053],[d*2.447,6.893,.484],.092,.105,dark,plank)
  }
 }
 q.box(0,6.704,.084,5.256,.167,.119,timber,plank)
 q.box(0,7.283,.115,3.882,.119,.15,timber,plank)
 q.box(0,9.138,.071,1.702,.226,.182,timber,plank)
 q.box(0,9.664,.077,.181,1.164,.129,timber,plank)
 lights(q,l,0,7.45,8.969,1.142,1,2)
 q.box(0,h,.076,.181,.113,1.088,0x825945,M.ROOF)
}
function dormer(f,l){
 const q=f.sub(468.289,948.848),w=2.043,rise=9.016,k=2.351
 const p=(x,y,z)=>q.p(x,y,z)
 q.box(0,8.074,-.147,w*2-.061,1.876,.306,timber,plank)
 for(let s of [-1,1]){
  const x=w*s
  q.b.tri(p(x,7.256,0),p(x,10.568,-3.306),p(x,rise-.052,0),teak,M.SHAKE,unit(s,0,0))
  q.b.tri(p(x,rise-.052,0),p(x,10.568,-3.306),p(x,10.802,-3.306),teak,M.SHAKE,unit(s,0,0))
  q.beam([k*s,8.817,.49],[k*s,10.825,-3.315],.163,.106,timber,plank)
  q.box(s*(w-.059),8.059,.054,.141,1.613,.141,teak,plank)
 }
 q.b.quad(p(-k,8.901,.49),p(k,8.901,.49),p(k,10.917,-3.315),p(-k,10.917,-3.315),shingle,M.ROOF)
 q.box(0,8.768,.473,k*2,.232,.124,dark,plank)
 q.box(0,8.797,.261,k*2-.082,.107,.457,timber,plank)
 q.box(0,8.884,.521,k*2+.089,.071,.124,seal,M.METAL)
 lights(q,l,0,7.677,8.634,3.644,3,2)
 q.box(0,7.502,.046,4.176,.179,.19,timber,plank)
}
function walls(f,l){
 for(let j=0;j<ring.length/2;j++){
  const e=edge(ring,j),q=f.sub(e.cx,e.cz,e.a)
  const x=e.w*.5
  q.front(0,base*.5,0,e.w,base,brick,M.BRICK)
  q.front(0,(base+eave)*.5,0,e.w,eave-base,plaster,M.STUCCO)
  if(e.w<1.052||j>=3&&j<=13)continue
  const n=max(1,Math.round(e.w/3.728))
  for(let [y,h] of [[base,.152],[3.656,.216],[4.721,.19],[6.478,.182]])
   q.box(0,y,.039,e.w+.031,h,.091,timber,plank)
  for(let k=0;k<=2*n;k++){
   const u=(e.w-.16)*(k/(2*n)-.5)
   q.box(u,3.659,.052,k%2?.151:.207,5.648,.099,timber,plank)
   if(k%2===0||e.w<1.765)continue
   const w=min(e.w/n-.542,2.453)
   for(let y of [1.589,4.842]){
    if(j===14){
     lights(q,l,u,y,y+1.391,w,2,y<3?3:2)
     if(y<3)fretwork(q,l,u-w*.5-.169,u+w*.5+.169,3.094,3.641,7)
    }else sash(q,u,y+.687,.124,w,1.423,w>1.902?3:2,timber,l,3,0x8c9694)
   }
  }
  if(l&&j!==14){
   q.box(0,6.476,.282,e.w+.266,.108,.624,dark,plank)
   q.box(0,.816,.049,e.w+.058,.099,.116,0x855441,plank)
  }
 }
 f.b.poly([ring],eave-.018,dark,plank)
}


function lily(f,x,z,r,l){
 if(!l)return
 if(l===1){bush(f,x,.133,z,.428,.551,0x466028,r,l,0x9f88c9);return}
 strapLeaves(f,x,.119,z,.945,.756,0x486123,r)
 // Loose radial clusters of purple umbels on long stems.
 for(let j=0;j<4;j++){
  const u=x+r.b(-.456,.456),v=z+r.b(-.373,.375),y=r.b(.871,1.417)
  f.pipe([x,.16,z],[u,y,v],.009,0x7e8942,0,.007,4,false)
  for(let i=0;i<14;i++){
   const a=2.4*i+j,p=(i+.3)/14,len=.138*Math.sqrt(1-p*p)
   const X=u+cos(a)*len,Z=v+sin(a)*len,h=y+.132*p
   if(i%2===0)f.pipe([u,y-.052,v],[X,h,Z],.0028,0x809251,0,.0021,3,false)
   f.ball(X,h,Z,r.b(.018,.034),r.pick([0x9274b5,0xd6bee5,0x8c8bc8,0xa290d3]),M.MATTE,.034,.025,4)
  }
 }
}
function beds(f,l,n){
 const r=rng(319),q=f.sub(door,front)
 if(n){
  n.rect(q,0,1.716,4.718,3.845,.023)
  n.rect(q,7.776,.969,10.918,2.022,.023)
  n.rect(q,-8.341,.344,6.988,1.186,.051)
 }
 for(let [x,z,w,h,col] of [[-4.217,2.121,1.644,2.208,0x537030],[4.037,2.419,1.405,2.083,0x4e6120]]){
  if(n){n.post(q,x,z,w*.948);continue}
  q.flat(x,.138,z,2.323,2.351,0x6b4b38,M.SOIL)
  bush(q,x,.156,z,w,h,col,r,l)
  if(l){
   for(let a of [-.73,.73])bush(q,x+a,.167,z,.751,h*.777,tint(col,1.067),r,l)
   for(let i=0;i<5;i++)lily(q,x+(i-2)*.442,z+1.136+r.b(-.173,.112),r,l)
  }
 }
 if(n)return
 q.flat(-8.042,.134,.566,6.997,1.551,0x624431,M.SOIL)
 for(let i=0;i<9;i++)bush(q,-11.18+i*.717,.147,.946,r.b(.374,.736),r.b(.54,.976),r.pick([0x365633,0x547132,0x425e22]),r,l)
 if(l)for(let i=0;i<6;i++)lily(q,r.b(-10.836,-6.272),1.196,r,l)
}

export function westminsterHouse(b,row,l,nav){
 const f=new Frame(b)
 if(!nav){
  walls(f,l);caps(f,l)
  frameFront(f,l);peak(f,l);dormer(f,l)
  entrance(f,l)
 }
 beds(f,l,nav)
}
