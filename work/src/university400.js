// 400 University. The clipped corner turns through Waverley over another
// triple arch. Only the walk-up machine interrupts the recessed side doors.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {unit,scales} from './mesh.js'
import {sign} from './atlas.js'
import {glazing,entry} from './display.js'
import {wall,sides,grille} from './eastMasonry.js'
import {logo,walkup,branchRoom,placard} from './university400Office.js'
import {topLine,mat} from './climbingIvy.js'
import {beds} from './university400Ivy.js'
import {university,onward,waverley,rear,returnWall,eastRear,width,nearWidth,depth,tail,step,front} from './university400Plan.js'

const brick=0xa9674d,brown=0x794531,warm=0x915139,lintel=0x985742,stone=0x997562
const bronze=0x3a2b26,iron=0x3d3530,metal=M.METAL,silver=0xb9b1a7,paper=0xf8f4e9
const R=.796,spring=2.592,outer=R+.195,recess=.341
function cut(f,l,x,b,t,kind){
 // The soldier arch and reveal follow the same curve as the glass.
 // Brickwork in the rectangular spandrel stays on the running bond.
 const q=f.sub(x,0),r=q.sub(0,-recess),seed=rng(x)
 const n=l===2?29:l?15:9
 const pt=(k,a,y=0,z=0)=>q.p(a*cos(k*pi/n),spring+y+a*sin(k*pi/n),z)
 const uv=(X,Y)=>[X/scales[M.BRICK],Y/scales[M.BRICK]]
 const nf=[-f.v,0,f.u]
 for(let k=0;k<n;k++){
  const v=pt(k,R),u=pt(k+1,R)
  const ux=x+R*cos((k+1)*pi/n),vx=x+R*cos(k*pi/n)
  const corners=[[...u],[...v],[v[0],t,v[2]],[u[0],t,u[2]]]
  const blockUV=[uv(ux,u[1]),uv(vx,v[1]),uv(vx,t),uv(ux,t)]
  for(let j of [0,1])q.b.tri(corners[0],corners[1+j],corners[2+j],brick,M.BRICK,nf,
   [...blockUV[0],...blockUV[1+j],...blockUV[2+j]])
  const a=(k+.5)*pi/n
  q.b.quad(v,u,pt(k+1,R,0,-recess),pt(k,R,0,-recess),brown,M.BRICK,
   unit(-f.u*cos(a),-sin(a),-f.v*cos(a)),null,[.986,.991,.819,.815])
  const strip=i=>[pt(k+i,R,0,.029),pt(k+i,outer,0,.029)]
  const gap=l===2?.049:0
  const [a0,b0]=strip(gap),[a1,b1]=strip(1-gap)
  q.b.quad(a0,b0,b1,a1,tint(warm,seed.b(.861,1.157)),M.STONE,nf,[0,0,.042,.104])
  if(l===2)q.b.quad(pt(k+.047,R,0,-.001),pt(k+.047,outer,0,-.001),b0,a0,brown,M.STONE)
  q.b.tri(q.p(0,spring,-recess),pt(k,R,0,-recess),pt(k+1,R,0,-recess),0x550000,78,nf,[.5,0,.97,1,.03,1])
 }
 for(let s of sides){
  q.sub(s*R,-recess/2,s*pi/2).front(0,(b+spring)/2,0,recess,spring-b,tint(brick,.939),M.BRICK,
   [0,b/2.1,recess/2.1,spring/2.1],[.746,.666,.751,.871])
  q.box(s*(R+.097),spring*.5,.012,.193,spring,.029,0x9b593d,M.BRICK,13)
 }
 q.flat(0,b,-recess/2,1.595,recess,tint(stone,.817),M.STONE)
 if(kind!=='door')q.box(0,b-.041,-.047,2*R+.171,.093,.244,stone,M.STONE)
 r.ring(0,spring,.029,R-.084,R-.084,.085,bronze,metal,n)
 r.box(0,spring,.026,R*2,.083,.177,bronze,metal)
 if(l)for(let k=1;k<4;k++){
  const rad=R-.063
  r.beam([0,spring,.01],[rad*cos(k*pi/4),spring+rad*sin(k*pi/4),.01],.026,.041,bronze,metal)
 }
 if(kind==='door'){
  entry(r,0,0,2*R-.031,spring-.044,bronze,l,'',true,2.346,b,true)
  r.box(0,2.815,.061,.676,.262,.043,bronze,metal)
  sign(r,0,2.811,.086,.494,.184,'400',paper,'Sans',628,6)
  if(l){
   for(let s of sides){
    r.box(s*.394,.463,.048,.707,.029,.044,silver,metal,29)
    const t=r.sub(s*.701,.087)
    for(let y of [.418,1.532,2.104])t.pole(0,0,y,.138,.018,silver,metal,.018,8)
    t.box(-.569*s,1.843,-.054,.063,.177,.024,bronze,metal,29)
    sign(t,-.569*s,1.845,-.04,.055,.023,'PULL',paper,'Sans',704,1)
    for(let i=0;i<4;i++)r.front(s*(.156+i*.168),1.221,.005,.134,.014,0xebdfc6,metal)
   }
   for(let j=0;j<6;j++)r.box(0,.206,.101+j*.019,1.487,.006,.009,0x73695d,metal,31)
   r.disk(-.533,.836,.011,.091,.091,0x1b4b77,metal,16)
   r.disk(-.561,.879,.014,.012,.012,paper,0,10)
   r.ring(-.551,.813,.015,.032,.032,.009,paper,0,17,.559*pi,1.922*pi)
   r.beam([-.561,.865,.015],[-.554,.826,.015],.012,.004,paper)
   r.front(-.533,.826,.016,.051,.011,paper)
   r.front(-.537,.848,.016,.038,.01,paper)
   r.beam([-.51,.829,.016],[-.491,.796,.016],.011,.004,paper)
   r.box(-.442,1.763,.012,.342,.202,.009,navy,metal)
   sign(r,-.442,1.763,.02,.268,.081,'us bank',paper,'Sans',787,-2)
   r.box(.439,1.756,.013,.261,.196,.017,paper,metal)
   r.front(.439,1.827,.023,.253,.051,navy,metal)
   for(let j=0;j<3;j++)r.front(.439,1.782-j*.037,.023,.189,.013,bronze)
  }
 }else if(kind==='atm'){
  walkup(r,l)
 }else{
  glazing(r,0,2*R-.018,b,spring-.053,1,bronze,l,.001,0,.071,.417)
  if(l&&kind==='east'){
   const y=1.414
   r.box(0,y,-.132,1.294,1.387,.052,0xe1d2bf,M.FABRIC)
   if(l===2)for(let j=0;j<35;j++)r.front(0,y-.669+j*.039,-.103,1.251,.011,0xb3a080)
  }
 }
}
const navy=0x263958
function frontage(f,l,w,t,x,delta,kind){
 let cursor=0
 for(let j of [-1,0,1]){
  let u=x+j*delta
  let type=kind<2&&!j?'door':kind===1&&j>0?'atm':kind===2&&j>0?'east':'glass'
  let b=type==='door'||type==='atm'?.164:kind===2?.428:.531
  wall(f,cursor,u-R,0,t,brick,M.BRICK)
  wall(f,u-R,u+R,0,b,brick,M.BRICK)
  cut(f,l,u,b,t,type)
  cursor=u+R
 }
 wall(f,cursor,w,0,t,brick,M.BRICK)
 branchRoom(f.sub(x,-.342),l,kind)
 if(kind!==2)placard(f,l,x-delta-1.214)
}
function coping(f,w,h,core,l){
 // Exposed edge, the return down to the set-back roof and metal flashing.
 f.box(w/2,h-.186,-.195,w-.016,.354,.394,lintel,M.BRICK,31)
 f.box(w/2,h-.026,-.211,w-.024,.061,.458,0x695246,metal,31)
 if(!l)return
 f.sub(w/2,-.365,pi).front(0,(h+core-.201)/2,0,w-.004,h-core-.169,brown,M.BRICK)
 f.box(w/2,core+.103,-.419,w-.043,.242,.182,0x534c48,metal,31)
}
function roofUnit(q,l,w,d,h){
 q.box(0,h/2,0,w,h,d,0x888479,metal,31)
 q.box(0,h-.031,0,w+.075,.088,d+.084,0xb6b4a8,metal,31)
 if(!l)return
 for(let s of sides){
  let f=q.sub(0,d/2*s,s<0?pi:0)
  grille(f,w*.241,h*.48,.011,w*.37,h*.728,0x686765,l)
  f.box(-w*.183,h*.5,.012,w*.312,h*.756,.031,0x948f83,metal)
 }
 q.pole(0,0,h+.012,.101,.401,0x353936,metal,.394,12)
}
function roof(f,l,w,d,y,kind){
 f.flat(w/2,y,-d/2,w,d,0xaba69c,M.ROOF)
 if(!l)return
 const p=f.sub(0,0,0,y)
 if(kind){
  roofUnit(p.sub(12.145,-11.445),l,.915,1.219,1.097)
  roofUnit(p.sub(12.145,-14.33),l,.926,1.213,.998)
  p.box(7.864,.152,-10.399,.311,.309,20.025,0x989386,metal,31)
  p.box(4.454,.022,-10.491,.731,.055,19.965,0x767369,M.GRAVEL,31)
 }else{
  roofUnit(p.sub(8.632,-12.795),l,4.029,1.821,1.528)
  roofUnit(p.sub(14.281,-12.828),l,3.914,2.078,1.512)
  roofUnit(p.sub(10.944,-22.689),l,1.982,1.919,1.221)
  p.box(2.693,.023,-11.165,.688,.046,21.367,0x737067,M.GRAVEL,31)
  for(let z of [-9.631,-17.143])p.box(8.583,.027,z,11.947,.058,.659,0x6c6861,M.GRAVEL,31)
 }
}

function service(f,l,x,h,atEast){
 // The outer brick is left exposed here. The small service door stays shut.
 const q=f.sub(x,.014)
 q.box(0,1.365,.012,1.265,2.403,.116,bronze,metal,29)
 q.box(0,1.346,.071,1.077,2.266,.062,atEast?0x866a57:0x524c43,metal,29)
 q.box(0,2.628,.238,1.446,.089,.522,0x463e34,metal)
 if(!l)return
 for(let s of sides)q.beam([s*.566,2.783,.026],[s*.564,2.648,.451],.021,.038,iron,metal)
 q.box(0,2.551,.299,.424,.07,.174,0xe1d3ba,M.GLOW)
 grille(q,0,.544,.104,.746,.331,iron,l)
 q.box(.409,1.238,.123,.094,.212,.055,silver,metal)
 q.pipe([.278,1.261,.178],[.446,1.264,.172],.019,iron,metal)
 q.box(-.004,.251,.108,1.038,.189,.024,0x706960,metal)
 const s=atEast?-1:1
 q.pole(s*1.127,.119,.141,h-.251,.062,brown,metal,.059,8)
 for(let j=0;j<6;j++)q.pole(s*1.127,.119,.376+j*1.153,.043,.078,bronze,metal,.077,8)
 q.box(.888*s,1.589,.089,.398,.552,.188,0x625b51,metal)
 q.box(.89*s,1.614,.186,.343,.471,.034,0x8a8072,metal)
}
function back(f,l,w,h,isEast){
 wall(f,0,w,0,h,brick,M.BRICK)
 coping(f,w,h,isEast?6.083:5.589,l)
 let x=isEast?4.076:9.649
 service(f,l,x,h,isEast)
 let a=x-(isEast?1.461:1.147),b=x+(isEast?1.092:1.411)
 const base=u=>.663+.237*cos(u*.92)+.157*sin(3.111*u)
 const top=topLine(h+.113,1.636)
 if(isEast){
  mat(f,l,400.781,[[0,a,base,top],[a,b,3.032,top],[b,w-3.136,u=>1.428+.238*cos(u*2.8),top],[w-3.136,w,2.367,top]])
  if(l){
   const q=f.sub(w-1.34,0)
   q.pole(0,.117,.157,h-.237,.089,brown,metal)
   grille(q,-.806,1.534,.039,.959,.891,0x514034,l)
  }
 }else{
  mat(f,l,400.311,[[0,a,base,top],[a,b,3.184,top],[b,w,base,top]])
  if(l){
   f.box(6.769,1.838,.303,.562,.827,.134,bronze,metal)
   f.front(6.769,1.837,.372,.513,.773,paper,metal)
   f.front(6.77,2.129,.377,.472,.139,navy,metal)
   sign(f,6.77,2.125,.38,.302,.092,'us bank',paper,'Sans',778,-2)
   sign(f,6.77,1.854,.38,.342,.074,'PARKING',navy,'Sans',768,3)
   for(let j=0;j<3;j++)f.front(6.77,1.752-j*.06,.377,.289,.013,iron)
  }
 }
}
export function bank(b,r,l){
 const f=university(b),v=waverley(b),w=nearWidth,h=r[2]
 const a=10.698,c=11.879
 frontage(f,l,w,h,a,2.253,0)
 frontage(v,l,depth,h-.016,c,2.391,1)
 coping(f,w,h,5.551,l)
 coping(v,depth,h-.016,5.564,l)
 const uLine=topLine(h+.132,.331),wLine=topLine(h+.063,2.731)
 mat(f,l,400.112,[
  [0,2.617,u=>1.137+.069*sin(u),uLine],
  [2.617,a-4.571,u=>.326+.071*cos(u*3.165),uLine],
  [a-4.571,a+4.359,u=>3.632-.131*cos(u*2.83+.527),uLine],
  [a+4.359,w-1.388,.264,4.992],
  [a+4.359,w-1.388,6.431,uLine,false],
  [w-1.388,w,.218,uLine]
 ])
 mat(v,l,400.294,[
  [0,1.82,.447,wLine],
  [1.82,6.702,.381,4.947],
  [1.82,6.702,6.449,wLine,false],
  [6.702,c-4.373,.319,wLine],
  [c-4.373,c+4.174,u=>3.607+.113*cos(u*2.626+.244),wLine],
  [c+4.174,depth,.514,wLine]
 ])
 logo(f,l,17.121,5.677,.207)
 logo(v,l,4.003,5.692,.213)
 if(l){
  const q=f.sub(a+3.577,0)
  q.box(0,1.607,.061,.312,.433,.102,0x867e74,metal)
  q.front(0,1.636,.116,.247,.294,stone,M.STONE)
  q.disk(0,1.659,.124,.079,.079,iron,metal,14)
  const t=f.sub(1.999,.023)
  grille(t,0,.681,.011,.742,.823,iron,l)
 }
 beds(b,l)
 back(rear(b),l,w,h+.107,false)
 const p=returnWall(b),d=tail-step
 wall(p,0,d,0,h+.092,brick,M.BRICK)
 coping(p,d,h+.092,5.592,l)
 mat(p,l,400.622,[[0,d,.573,topLine(h+.176,3.11)]])
 // Shared high return across the shallow eastern roof.
 const seam=p.sub(d,0)
 seam.box((step-front)/2,6.531,-.108,step-front,1.973,.236,brick,M.BRICK,31)
 mat(seam,l,400.67,[[0,step-front,6.079,topLine(h+.16,.299),false]])
 roof(f,l,w,depth,5.53,0)
}
export function bankEast(b,r,l){
 const f=onward(b),h=r[2],w=width,d=step-front
 frontage(f,l,w,h,4.672,2.227,2)
 coping(f,w,h,6.127,l)
 const cap=topLine(h+.125,1.907)
 mat(f,l,400.87,[
  [4.306,5.424,u=>h-.491-2.559*(u-4.306),cap],
  [5.424,7.987,u=>3.734+.14*cos(u*1.644),cap],
  [7.987,9.272,u=>3.731-1.698*(u-7.987),cap],
  [9.272,w,u=>1.45+.118*cos(u*2.715),cap]
 ])
 if(l){
  const a=f.sub(5.807,.023)
  a.box(0,1.467,.043,.279,.428,.116,0x722e22,metal)
  sign(a,0,1.511,.106,.222,.098,'FDC',paper,'Sans',762,2)
  for(let s of sides)a.pole(s*.051,.121,1.348,.061,.028,silver,metal)
  f.pole(.643,.093,.139,h-.172,.073,0x8b503e,metal)
  for(let y of [.48,1.76,3.56,5.74])f.pole(.643,.093,y,.049,.082,brown,metal)
  grille(f,9.522,.884,.037,.77,.967,0x594034,l)
 }
 back(eastRear(b),l,w,h-.346,true)
 roof(f,l,w,d,6.087,1)
}
