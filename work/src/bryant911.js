// Bryant at Channing. A low, very shallow pitched roof spans the lawn.
// The concrete screen continues past the glass wall to the tree court.
// Site photos, elevations and estimated details in references/channing.md.
import {Frame,inside} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {glazing,entry} from './display.js'
import {sign} from './atlas.js'
import {bench} from './props.js'

const paint=0xe8e3d4,plaster=0xd5c8b6,sill=0xb9b3a6,steel=0xc2c2b7
const warm=0xffedd1,white=0xf4ecd9,charcoal=0x343a37,stone=0x8b806e
const x0=186.46,z0=601.41,porch=.157
const at=b=>new Frame(b,x0,z0,pi/2)
// The two ridges meet the centre wing at courtyard height. Positions are
// in a Bryant-facing frame (u runs along the road, v towards the trees).
const left=-12.37,right=7.432,meeting=16.36
const rooms=[ // bounds in u,v with the planted light well left open
 [left,-46.7,0,-meeting],
 [0,-46.7,6.594,-28.6],
 [6.594,-46.469,14.892,-meeting],
 [right,-meeting,15.584,-8.916],
 [14.892,-25.867,17.438,-16.346],
 [15.584,-21.936,29.464,-.213]
]
const top=u=>4.563-(u<0?-.143:.141)*u
function prepare(data){
 // Keep the sheltering plane tree and the ash in the courtyard. Clear
 // the planting from the concrete approach and the narrow roof margins.
 const a=data.shrub
 if(!a)return
 let i=0
 for(let j=0;j<a.length;j+=3){
  const x=a[j]/8,z=a[j+1]/8
  if(x>179.542&&x<233.3&&z>588.91&&z<631.141)continue
  a[i++]=a[j];a[i++]=a[j+1];a[i++]=a[j+2]
 }
 a.length=i
}
function walls(g){
 const f=at(null)
 function block(a,b,c,d){g.rect(f,(a+c)*.5,(b+d)*.5,c-a,d-b,.054)}
 for(const [a,b,c,d] of rooms)block(a,b,c,d)
 block(left,-meeting,right,0)
 block(7.274,-1.852,7.661,.304)

 block(7.582,-.148,15.745,.148)
 block(-12.36,-.372,-7.474,.283)
 block(pathU-1.304,pathV-.122,pathU+1.304,pathV+.122)
 for(const u of [-7.114,-3.682,0])block(u-.168,-.213,u+.168,.417)
 for(let j=0;j<=3;j++)g.post(f,7.61+2.597*j,0,.244)
}
// Walk branches around the freestanding sign. Use the same outline for
// pavement and the height test, including the planted island at its centre.
const pathU=-.372,pathV=3.526
const arc=(rx,rz,a,b,n)=>Array.from({length:n+1},(_,i)=>{
 const r=a+(b-a)*i/n
 return [pathU+rx*cos(r),pathV+rz*sin(r)]
})
const island=arc(1.637,1.022,0,2*pi,44).slice(0,-1).flat()
const curb=(a,b,n)=>arc(3.591,2.906,a,b,n)
const walk=[-7.036,-.015,.046,-.015,.054,.659,
 ...curb(-1.451,1.273,28).flat(),.681,6.964,-1.716,6.964,
 ...curb(1.954,3.564,16).flat(),-6.617,2.288,-6.943,2.106,-7.036,1.821]
function grade(x,z){
 const u=z-z0,v=x0-x
 return inside(u,v,walk)&&!inside(u,v,island)?porch:null
}
// Cut the projecting stones with eased, chipped corners. Texture stays
// continuous across the broad face and several small angled returns.
function fieldstone(f,x,y,w,h,c,r){
 const W=w/2,H=h/2,N=Math.min(W,H)*.56,z=r.b(.196,.231)
 const bite=()=>N*r.b(.14,.87)
 const outline=[[-W+bite(),-H],[W-bite(),-H],[W,-H+bite()],[W,H-bite()],
  [W-bite(),H],[-W+bite(),H],[-W,H-bite()],[-W,-H+bite()]]
 const front=outline.map(([u,v])=>f.p(x+u*.933,y+v*.905,z+r.b(-.008,.008)))
 const back=outline.map(([u,v])=>f.p(x+u,y+v,.142)),p=f.p(x,y,z+.006)
 for(let i=0,j=7;i<8;j=i++){
  f.b.tri(front[j],front[i],p,c,M.STONE)
  f.b.quad(back[j],back[i],front[i],front[j],tint(c,.89),M.STONE)
 }
}
function masonry(f,width,height,l){
 f.box(0,height*.5+.081,0,width,height,.304,stone,M.SPLITFACE,31)
 if(l<2)return
 const r=rng(651+Math.floor(f.z*6+f.x*7))
 let y=.102
 while(y<height-.031){
  const span=Math.min(height+.052-y,r.b(.118,.275))
  let x=-.5*width
  while(x<width*.5-.01){
   const w=Math.min(.5*width-x,r.b(.178,.431))
   if(w>.029&&span>.025){
    const c=r.pick([0x907a61,0xcab899,0xa6957d,0x6d6052,0xb49f81,0x837464,0xb7ab9b])
    fieldstone(f,x+w/2,y+span/2,w-.006,span-.006,c,r)
   }
   x+=w
  }
  y+=span
 }
}
function screen(f,l){
 const w=7.791
 for(let i=0;i<=3;i++){
  const q=f.sub(7.61+w*i/3,0)
  masonry(q,.523,1.971,l)
  q.box(0,2.105,0,.594,.087,.546,sill,M.STONE)
  q.pole(0,0,2.143,.071,.113,charcoal,M.IRON)
  q.b.ball(q.p(0,2.36,0),.167,.171,.167,warm,M.GLOW,10,6)
 }
 for(let j=0;j<3;j++){
  const q=f.sub(7.61+w*(j+.5)/3,0)
  const width=w/3-.487
  q.box(0,.482,0,width,.771,.19,plaster,M.STUCCO)
  q.box(0,1.852,0,width,.087,.212,paint,M.STONE)
  if(!l){q.box(0,1.369,0,width,.918,.171,0xada999,M.LIMESTONE);continue}
  for(let k=0;k<4;k++)q.box(0,.863+.322*k,0,width,.041,.162,paint,M.STONE)
  for(let i=0;i<=7;i++)q.box(width*(i/7-.5),1.341,0,.038,.961,.149,paint,M.STONE)
  for(let i=0;i<7;i++)for(let k=0;k<3;k++){
   const x=width*((i+.5)/7-.5),y=1.023+.322*k
   q.beam([x-.132,y+.143,0],[x+.132,y-.143,0],.043,.138,paint,M.STONE)
   if(l===2)q.beam([x+.132,y+.143,0],[x-.132,y-.143,0],.043,.134,paint,M.STONE)
  }
 }
}
function face(f,a,b,base,head,color,layer,z=0){
 f.b.quad(f.p(a,base,z),f.p(b,base,z),f.p(b,head(b),z),f.p(a,head(a),z),color,layer)
}
function roof(f,l){
 const sheets=[left-.738,0,right+.69]
 for(let i=0;i<2;i++){
  const a=sheets[i],b=sheets[i+1]
  const A=top(a),B=top(b),back=-meeting-.038
  f.b.quad(f.p(a,A,1.103),f.p(b,B,1.103),f.p(b,B,back),f.p(a,A,back),0xb7aea1,M.ROOF)
  f.b.quad(f.p(a,A-.172,back),f.p(b,B-.172,back),f.p(b,B-.172,1.103),f.p(a,A-.172,1.103),0xc5bbab,M.STUCCO)
  f.beam([a,A-.091,1.099],[b,B-.091,1.099],.183,.116,paint,M.STUCCO)
  if(l)f.beam([a,A+.009,1.126],[b,B+.009,1.126],.029,.093,0x8a8178,M.METAL)
  const u=i?b:a
  f.box(u,top(u)-.086,(back+1.12)/2,.121,.18,1.12-back,paint,M.STUCCO)
 }
 f.box((right+left)/2,1.122,-(meeting+5.226)/2,right-left,2.094,meeting-5.226,plaster,M.STUCCO,31)
 // End gable seen from the small garden well.
 const back=f.sub(0,-meeting,pi)
 face(back,-7.432,0,.114,u=>top(-u)-.083,plaster,M.STUCCO)
 face(back,0,12.37,.114,u=>top(-u)-.083,plaster,M.STUCCO)
 for(const u of [left,right]){
  const q=f.sub(u,-meeting/2,u<0?pi/2:-pi/2)
  const h=top(u)-.118
  q.front(0,(h+.106)*.5,0,meeting,h-.106,plaster,M.STUCCO)
  for(let j=0;j<5;j++)ribbon(q,(j-2)*3.242,1.871,h,l)
 }
}

function ribbon(q,u,w,h,l){
 const hi=Math.min(h-.203,2.487),lo=1.006,y=(hi+lo)*.5
 q.front(u,y,.013,w,hi-lo,0x847c72,M.BLINDS)
 q.box(u,lo,.067,w+.196,.114,.225,sill,M.STONE)
 if(!l)return
 for(const x of [u-w/2,u+w/2,u-w*.064])q.box(x,y,.061,.064,hi-lo,.083,steel,M.METAL)
 for(const a of [hi,lo+.068,hi-.385])q.box(u,a,.058,w+.107,.055,.086,paint,M.METAL)
}
// Secondary wings. Give each span its own ridge rather than lifting the
// entire footprint to the height of the air plant at the back.
function wing(f,u,v,turn,w,depth,rise,l,ends=3){
 const q=f.sub(u,v,turn),eave=2.754,h=eave+rise,m=w/2,n=depth/2
 q.box(0,(eave+.03)/2,0,w,eave-.03,depth,plaster,M.STUCCO,31)
 for(const s of [-1,1]){
  const a=s<0?-m-.352:0,b=s<0?0:m+.352,A=s<0?eave:h,B=s<0?h:eave
  q.b.quad(q.p(a,A,n+.317),q.p(b,B,n+.317),q.p(b,B,-n-.317),q.p(a,A,-n-.317),0xb0a593,M.ROOF)
  q.box(s*(m+.189),eave-.063,0,.346,.141,depth+.652,paint,M.STUCCO)
  for(const r of [-1,1])q.beam([a,A-.04,r*(n+.313)],[b,B-.04,r*(n+.313)],.106,.097,paint,M.STUCCO)
  const t=q.sub(0,s*n,s>0?0:pi)
  t.b.tri(t.p(-m,eave,0),t.p(m,eave,0),t.p(0,h,0),plaster,M.STUCCO)
  if((s>0?1:2)&ends){
   for(let j=-1;j<=1;j++)ribbon(t,j*w*.305,w*.199,eave,l)
   if(l)for(let i=0;i<6;i++)t.front(0,eave+.073+i*.053,.021,1.624-.121*i,.029,0x685e55,M.METAL)
  }
  const face=q.sub(s*m,0,-s*pi/2)
  const count=Math.round(depth/3.765)
  for(let i=0;i<count;i++)ribbon(face,((i+.5)/count-.5)*depth,1.857,eave,l)
  if(l)for(const side of [-1,1])face.pole(side*(n-.155),.076,.126,eave-.185,.053,sill,M.METAL)
 }
}
function wings(f,l){
 wing(f,-6.185,-31.538,0,12.37,30.396,.891,l,2)
 wing(f,3.297,-37.65,pi/2,18.09,6.594,.955,l,0)
 wing(f,10.743,-31.387,0,8.298,30.164,.826,l,2)
 wing(f,12.293,-12.857,pi/2,7.836,10.497,.826,l,0)
 wing(f,16.165,-21.054,0,2.554,9.611,.474,l,0)
 wing(f,22.524,-11.076,0,13.882,21.724,.88,l)
 // Hip of the raised mechanical block, with louvres, fan guards and
 // duct offsets visible when looking down over the smaller pitched roofs.
 const q=f.sub(2.319,-34.865)
 q.box(0,4.204,0,17.46,2.586,12.082,0xb3a99b,M.STUCCO,15)
 for(let j=0;j<4;j++){
  const a=j%2?6.116:8.806,d=j%2?8.806:6.116
  const t=q.sub(0,0,j*pi/2)
  t.b.quad(t.p(-a,5.48,d),t.p(a,5.48,d),t.p(a-3.412,6.086,d-3.412),t.p(-a+3.412,6.086,d-3.412),0xb9b1a2,M.ROOF)
  t.box(0,5.471,d,2*a,.141,.167,steel,M.METAL)
  if(l)for(const x of [-3.965,0,3.965]){
   t.box(x,4.586,d-.056,1.841,.991,.173,0x4f4e48,M.METAL)
   for(let k=0;k<7;k++)t.box(x,4.159+k*.134,d+.055,1.844,.071,.096,sill,M.METAL)
  }
 }
 q.flat(0,6.086,0,10.788,5.408,0xb7afa0,M.ROOF)
 for(let j=0;j<4;j++){
  const x=-4.152+2.441*j,z=j%2?1.064:-1.165
  q.box(x,6.416,z,1.892,.708,1.589,sill,M.METAL)
  q.pole(x,z,6.754,.147,.582,charcoal,M.IRON,.582,14)
  if(l)for(let k=0;k<6;k++){
   let a=k*pi/6
   q.pipe([x-.58*cos(a),6.914,z-.58*sin(a)],[x+.58*cos(a),6.914,z+.58*sin(a)],.012,steel,M.METAL)
  }
 }
 for(const [x,z,y] of [[-8.15,-2.384,3.484],[-8.86,-4.114,3.416],[-7.71,-10.735,3.565],[-7.476,-12.821,3.679],[-6.779,-23.622,3.616],[22.318,-5.46,3.614],[21.53,-7.78,3.54],[11.41,-17.212,3.41]]){
  f.pole(x,z,y-.128,.431,.11,steel,M.METAL)
  f.pole(x,z,y+.299,.111,.181,paint,M.METAL,.13,10)
 }
}

function desk(f,l){
 // Keep the low ceiling over reception behind the clerestory. The
 // underside of the gable remains visible from the street.
 f.flat(-2.514,.156,-3.201,19.78,6.379,0xbaab95,M.TERRAZZO)
 f.front(-2.526,2.061,-5.196,19.882,4.125,0xb5a991,M.STUCCO,null,.712)
 if(!l)return
 f.box(-1.75,3.471,-3.532,15.31,.131,3.353,plaster,M.STUCCO)
 for(const x of [-5.671,-1.657,1.817,5.141]){
  f.box(x,3.383,-2.741,.941,.05,.355,warm,M.GLOW)
  const q=f.sub(x,-5.139)
  if(x<0){
   q.box(0,1.317,0,1.547,2.319,.156,0x4f4136,M.CLAP)
   q.front(0,1.547,.09,1.377,1.374,0x393b35,M.WINDOW)
   q.box(-.429,1.22,.207,.367,.051,.043,steel,M.CHROME)
  }else{
   q.box(0,1.96,0,1.354,.952,.156,0x5e4a38)
   q.front(0,1.96,.092,1.223,.836,paint,M.MATTE)
   q.front(0,1.96,.107,.951,.621,0xa2a99e,M.FABRIC)
   q.disk(-.226,2.029,.119,.223,.179,0x626f5c)
   q.disk(.245,1.856,.121,.185,.131,0xd2b081)
  }
 }
 const counter=f.sub(2.288,-2.119)
 counter.box(0,.642,0,3.655,.998,.719,0x8d6b4d,M.CLAP)
 counter.box(0,1.194,0,3.834,.113,.923,0xddd2c3,M.STONE)
 counter.box(-.751,1.417,0,.075,.517,.112,0x56504e,M.IRON)
 counter.box(-.729,1.657,.069,.631,.379,.055,0x403f39,M.IRON)
 for(let i=0;i<8;i++)counter.box(.549+.106*i,1.386,.063,.079,.279,.212,i%3?0x788262:0x738d90,M.MATTE)
 for(const x of [-6.243,5.892]){
  const q=f.sub(x,-1.671)
  q.box(0,.448,0,1.676,.445,.631,0x6b8376,M.FABRIC)
  q.box(0,.908,-.315,1.679,.516,.146,0x7f9181,M.FABRIC)
  for(const s of [-1,1])q.box(.781*s,.823,.012,.172,.321,.745,0x845841,M.PLANK)
 }
}
// Tip the top light to the soffit independently of the transom over the
// doors. The pane shader expects a planar quad and fixed horizontal UVs.
function foyer(f,l){
 const li=2.375,form=0x535758
 face(f,left,-7.18,.105,u=>top(u)-.113,plaster,M.STUCCO)
 for(const u of [-10.781,-8.562])ribbon(f,u,1.751,top(u),l)
 desk(f,l)
 const columns=[-7.114,-3.682,0,3.726,right]
 for(const u of columns){
  const y=top(u)-.079
  if(u===0||u===-7.114){
   masonry(f.sub(u-.191,.058),.473,y-.129,l)
   const q=f.sub(u-.191,.058,pi/2)
   q.box(0,y*.5,-.233,.405,y,.064,stone,M.SPLITFACE)
  }
  f.box(u+.072,y/2,.093,.239,y,.338,paint,M.STUCCO)
 }
 for(let j=0;j<4;j++){
  const a=columns[j]+.121,b=columns[j+1]-(j<=1?.383:.036)
  const w=b-a,mid=(a+b)/2,level=li+.016
  const hi=u=>top(u)-.266
  const A=hi(a),B=hi(b)
  f.b.quad(f.p(a,level,.027),f.p(b,level,.027),f.p(b,B,.027),f.p(a,A,.027),106<<16,78,null,[0,0,1,1])
  f.beam([a,A,.049],[b,B,.049],.058,.094,steel,M.METAL)
  f.beam([a,A+.141,.066],[b,B+.141,.066],.242,.317,paint,M.STUCCO)
  f.box(mid,li,.034,w+.024,.071,.129,steel,M.METAL)
  if(j<2){
   const from=a+.052,d=j===0?1.509:1.813
   entry(f,from+d*.5,.026,d,li-.069,steel,l,null,j===1,2.213,porch)
   const left=from+d+.076
   glazing(f,(b+left)/2,b-left,.584,li-.048,1,steel,l,.044,0,.04,.611)
   masonry(f.sub((b+left)/2,.009),b-left,.427,l)
   f.box((b+left)/2,.535,.034,b-left+.114,.101,.436,sill,M.STONE)
   if(l){
    f.box(left-.144,1.803,.082,.117,.201,.083,form,M.METAL)
    f.front(left-.144,1.838,.132,.052,.022,0x90bb85,M.GLOW)
    f.box(from+.046,2.24,.11,.612,.111,.163,form,M.METAL)
   }
   const u=from+d-.019
   f.box(u,(A+B)*.25+li*.5,.047,.044,hi(u)-li,.084,steel,M.METAL)
  }else{
   glazing(f,mid,w,.551,li-.069,1,steel,l,.032,0,.03,.56)
   masonry(f.sub(mid,.012),w,.401,l)
   f.box(mid,.529,.038,w+.102,.082,.443,sill,M.LIMESTONE)
  }
 }
 if(!l)return
 f.box(-3.609,1.78,.295,.094,.117,.062,0x773532,M.METAL)
 f.front(-3.609,1.789,.333,.041,.05,0xc44b38,M.GLOW)
 for(const u of [-6.362,-1.446,3.824]){
  const h=top(u)-.164
  f.pole(u,.532,h-.042,.054,.087,sill,M.METAL)
  f.pole(u,.532,h-.069,.036,.062,warm,M.GLOW)
 }
 const u=-1.533
 f.pole(u,.41,2.674,top(u)-2.784,.011,0x483833,M.IRON)
 f.pole(u,.41,2.657,.172,.137,0x664939,M.METAL,.056,12)
 f.ball(u,2.594,.41,.133,warm,M.GLOW,.115,.133,12)
}

function marker(f,l){
 const q=f.sub(pathU,pathV)
 for(const s of [-1,1]){
  q.box(1.261*s,.637,0,.115,1.053,.112,0x615952,M.METAL)
  q.box(1.261*s,1.176,0,.133,.042,.124,0x908774,M.METAL)
 }
 q.box(0,.782,0,2.414,.694,.081,white,M.METAL)
 if(l){
  sign(q,-1.039,1.03,.052,.224,.124,'911',0x252627,'Serif',620,1)
  sign(q,.264,.86,.052,1.789,.396,'PALO ALTO',0x3c3941,'Sans',562,4)
  sign(q,.264,.571,.052,1.643,.173,'POST ACUTE',0x86494c,'Sans',526,12)
  const r=rng(911)
  for(let j=0;j<4;j++){
   const x=-.789+(j-1.5)*.077,y=.87-.013*j-(j===0?.046:0)
   q.front(x,(.456+y)/2,.054,.011,y-.456,0x593935,M.MATTE)
   for(let k=0;k<12;k++){
    const b=k*2.156,t=r.b(.041,.094)
    q.disk(x+cos(b)*t*.738,y+sin(b)*t,.061+r()*.005,.029,.036,r.pick([0x82233b,0x8e2b48,0xb64f56]),M.MATTE,6)
   }
  }
 }
}
function landscape(f,l){
 const r=rng(50601)
 const plan=p=>{
  const a=[]
  for(let i=0;i<p.length;i+=2)a.push(x0-p[i+1],p[i]+z0)
  return a
 }
 f.b.poly([plan(walk),plan(island)],porch,0xc4b69c,M.AGGREGATE)
 f.b.poly([plan(island)],porch-.012,0x796247,M.SOIL)
 marker(f,l)
 if(!l)return
 for(const ring of [island,walk]){
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
   const a=ring[j],b=ring[j+1],c=ring[i],d=ring[i+1]
   if(b<0&&d<0)continue
   f.beam([a,.133,b],[c,.133,d],.056,.047,sill,M.CONCRETE)
  }
 }
 for(const t of [.08,.608,1.172,2.285,3.247,4.051,5.13]){
  const p=d=>[pathU+1.637*d*cos(t),porch+.002,pathV+1.022*d*sin(t)]
  // Clip a control joint at both kerbs, including the splayed entrance.
  let a=.93,b=1.1
  for(const ring of [island,walk]){
   let lo=a,hi=ring===walk?5.8:b
   for(let j=0;j<12;j++){
    const mid=(lo+hi)*.5,[u,,v]=p(mid)
    if(inside(u,v,ring))lo=mid
    else hi=mid
   }
   if(ring===island)a=hi
   else b=lo
  }
  f.beam(p(a),p(b),.0028,.009,0x8b7c66,M.CONCRETE)
 }
 for(let j=0;j<22;j++){
  const a=2*pi*j/22,x=pathU+1.24*cos(a),z=pathV+.662*sin(a)
  bush(f,x,.142,z,.321,r.b(.249,.448),r.pick([0x8b916f,0x6b7255,0x888f78,0x798565]),r,l)
  if(l===2)tuft(f,x,.163,z,.213,.381,0x99a077,r)
 }
 for(const [u,v,w,h] of [[-8.642,.846,6.688,1.614],[3.953,.887,7.561,1.578],[10.951,.806,7.582,1.311],[24.286,.916,12.98,1.771],[-5.632,2.921,3.085,1.384]]){
  f.flat(u,.123,v,w,h,0x735745,M.SOIL)
  for(let i=0;i<w/.456;i++){
   const x=u+r.b(-.458,.458)*w,z=v+r.b(-.423,.423)*h
   const leaf=r.pick([0x52753c,0x708751,0x485b2f,0x567332])
   if(i%4===1)bush(f,x,.121,z,.538,r.b(.526,.905),leaf,r,l)
   else tuft(f,x,.122,z,r.b(.49,.697),r.b(.261,.672),leaf,r)
  }
 }
 for(const u of [-4.912,6.742,12.526])for(let i=0;i<3;i++)bush(f,u,.113+.456*i,.597,.534-i*.105,.676,0x80924a,r,l)
 // Red maple, its crown below the second rail of the big front windows.
 const tree=f.sub(3.37,.91)
 tree.pole(0,0,.123,1.328,.042,0x645442,M.BARK,.026)
 for(let i=0;i<9;i++){
  const a=i*2.37,x=r.b(.263,.677)*cos(a),z=r.b(.238,.568)*sin(a),y=1.887-.068*i
  tree.pipe([0,y-.495,0],[x,y,z],.024,0x785848,M.BARK,.014)
  bush(tree,x,y-.156,z,.401,.445,r.pick([0xb2533e,0x973e2b,0xa64a27]),r,l)
 }
}
function gardenCourt(f,l){
 const q=f.sub(11.374,-4.424),r=rng(4911)
 q.flat(0,.139,0,7.653,8.615,0xbcb7a6,M.AGGREGATE)
 q.pole(-2.034,-1.865,.134,.033,1.074,0x755339,M.SOIL,1.089,24)
 if(!l)return
 for(let i=0;i<9;i++){
  const a=i*2.4
  tuft(q,-2.034+.818*cos(a),.164,-1.865+.81*sin(a),.411,r.b(.38,.68),0x78863d,r)
 }
 for(const s of [-1,1]){
  bench(q.sub(2.193,s*1.727,-pi/2,.139),1.882,l,0x90603f,charcoal)
  const t=q.sub(s*3.488,0)
  t.box(0,.251,0,.55,.246,8.412,sill,M.STONE)
  t.box(0,.387,0,.478,.047,8.291,0x664e39,M.SOIL)
  for(let j=-5;j<=5;j++)bush(t,0,.409,j*.74,.428,r.b(.498,.857),r.pick([0x647c44,0x476746,0x78834b]),r,l)
 }
 for(let i=-3;i<=3;i++)q.flat(i*.99,.141,0,.013,8.573,0x988f7b,M.CONCRETE)
 for(let j=-4;j<4;j++)q.flat(0,.142,(j+.5)*1.04,7.529,.011,0x988f7b,M.CONCRETE)
}
function draw(b,rec,l){
 const f=at(b)
 wings(f,l)
 roof(f,l)
 foyer(f,l)
 screen(f,l)
 landscape(f,l)
 gardenCourt(f,l)
}
export const bryant911={id:50601,draw,prepare,walls,grade,extent:[179.43,594.35,186.5,604.71]}
