// A stowed parasol, cafe chairs and a vine-wrapped wicket on Yale.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {bush,pots,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {span} from './willowApproachCraft.js'
import {wall,bollard} from './calAshPlan.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {fence} from './calCollegeWestYards.js'
const wrought=0x414036,cedar=0x855f46,weathered=0x817261,olive=0x67743d
function folded(q,l){
 q.pole(0,0,0,.094,.202,wrought,M.IRON,.174,12)
 q.pole(0,.001,.079,2.267,.021,wrought,M.METAL,.022,7)
 q.pole(0,0,.695,.049,.492,wrought,M.IRON,.498,l?16:8)
 q.pole(0,0,.733,.017,.447,0x864f3c,M.TILE,.449,16)
 for(let s of [-1,1]){
  const w=q.sub(1.027*s,.055,s*1.234)
  const c=s<0?0xb76845:0xc17b51
  w.box(0,.447,.066,.568,.086,.483,c,M.FABRIC)
  w.box(0,.73,-.193,.572,.611,.108,tint(c,1.036),M.FABRIC)
  for(let j of [-1,1]){
   for(let h of [-1,1])w.pipe([j*.296,0,h*.258],[j*.268,.437,h*.236],.022,wrought,M.IRON,.021,5)
   w.box(j*.303,.643,.062,.047,.051,.547,wrought,M.IRON)
   w.box(j*.304,.559,.319,.025,.19,.028,wrought,M.IRON)
   w.box(j*.302,.742,-.215,.034,.631,.053,wrought,M.IRON)
   if(l===2)w.box(j*.29,.761,-.18,.035,.569,.078,0xa45536,M.FABRIC)
  }
 }
 const n=l?18:10
 function at(j,k){
  const a=2*pi*j/n,R=(j%2?.799:1)*[.21,.095,.157,.03][k]
  return q.p(R*cos(a),[1.16+(j%2?.066:0),1.672,1.937,2.32][k],R*sin(a))
 }
 for(let i=0;i<n;i++)for(let k=0;k<3;k++)
  q.b.quad(at(i,k),at(i,k+1),at(i+1,k+1),at(i+1,k),i%2?olive:0x46522d,M.FABRIC)
 q.pole(0,0,1.638,.055,.097,0x34412b,M.FABRIC,.096,n,false)
 q.ball(0,2.332,0,.049,wrought,M.IRON)
}
function wire(f,l,g,u,v,V){
 if(g)return wall(g,f,u,v,u,V,.053)
 const w=span(f,u,v,u-.047,V)
 const n=Math.ceil(w.len/1.648)
 w.box(0,.728,0,w.len,.079,.094,weathered,M.PLANK)
 for(let j=0;j<=n;j++)w.box(w.len*(j/n-.5),.448,-.064,.085,.694,.093,weathered,M.PLANK)
 if(!l)return
 for(let y of [.241,.487])w.box(0,y,.051,w.len,.009,.006,wrought,M.IRON)
 for(let j=.04;j<w.len;j+=.156)w.box(j-w.len*.5,.431,.06,.009,.574,.007,wrought,M.IRON)
}
export function casitaGarden(f,l,g){
 const q=f.sub(-305.175,-273.229,pi/2,.307)
 wire(f,l,g,-308.724,-275.169,-269.237)
 wire(f,l,g,-308.658,-278.579,-276.443)
 woodFence(f,l,g,[-300.72,-278.336],[-300.713,-275.668],1.667,weathered)
 woodFence(f,l,g,[-300.727,-278.396],[-308.698,-278.529],1.421,cedar)
 woodFence(f,l,g,[-277.388,-269.163],[-269.296,-269.095],1.654)
 hedge(f,g,l,-304.434,-269.518,-308.313,-269.366,.66,1.152,.143)
 hedge(f,g,l,-307.965,-274.78,-307.925,-273.602,.788,.838,.149)
 hedge(f,g,l,-308.177,-272.019,-308.214,-270.128,.869,.919,.146)
 if(g){
  g.rect(q,0,.037,2.532,.79,.083)
  bollard(g,q,-1.018,.653,.191)
  return
 }
 folded(q,l)
 if(!l)return
 const r=rng(789)
 for(let [x,z,k,c]of [[-1.157,.787,.622,0xe45251],[1.862,.393,.754,0xe39262],[-1.955,-.415,1.051,0xe66341]])
  pots(q,x,z,r,l,k,c,0)
 for(let i=0;i<6;i++){
  const x=-1.825+.646*i,z=1.282+.077*cos(i)
  bush(q,x,-.165,z,.266,.453,olive,r,1,i%3?0:0xe89978)
  tuft(q,x,-.017,z,.448,.572,0x7c924b,r)
 }
 for(let [v,c,h]of [[-275.084,olive,.558],[-274.271,0xb0bc6b,.623],[-272.746,0xaab362,.406],[-272.289,0x9fa443,.42]]){
  bush(f,-311.076,.142,v,.324,h,c,r,1)
  tuft(f,-311.271,.147,v,.363,.227,0x738841,r)
 }
 for(let [u,V]of [[-308.683,-270.076],[-308.682,-274.745],[-305.689,-275.766]]){
  for(let j=0;j<4;j++)bush(f,u,.154+.168*j,V,.22,.311,0x8ca044,r,1,j===2?0xeeaea1:0)
 }
}
function arbor(f,l,g){
 const q=f.sub(-308.803,-263.886,pi*.5,.153)
 if(g){
  g.rect(q,0,0,1.273,.217,.036)
  return
 }
 const vine=0x7e844c,r=rng(509)
 q.box(0,.499,.041,.978,.956,.048,weathered,M.VERTICAL_SIDING,31)
 for(let s of [-1,1]){
  q.box(s*.574,.702,-.079,.103,1.403,.178,cedar,M.PLANK,31)
  q.box(0,.497+s*.319,.069,.971,.069,.033,0x976c44,M.PLANK)
  if(l)for(let j=0;j<5;j++)bush(q,s*.602,.017+j*.272,-.025,.22,.387,tint(vine,r.b(.767,1.214)),r,1,j%3===1?0xe7a78e:0)
 }
 const pt=t=>[.577*cos(t),1.312+.701*sin(t),-.075]
 for(let j=0;j<12;j++){
  const a=j*pi/12,b=(j+1)*pi/12
  q.pipe(pt(a),pt(b),.067,cedar,M.PLANK,.067,6,false)
  const [x,y,z]=pt(a)
  if(l)bush(q,x,y-.153,z,.208,.386,r.pick([0x777937,0x927f3d,0x71813b]),r,1,j%2?0xe7af8d:0)
 }
}
export function pergolaGarden(f,l,g){
 arbor(f,l,g)
 fence(f,l,g,[-308.935,-268.979],[-308.85,-264.542],0x654b3e,.87)
 woodFence(f,l,g,[-293.701,-262.72],[-293.659,-259.972],1.863,0x877d72)
 hedge(f,g,l,-308.982,-268.672,-308.972,-264.861,.519,.373,.158)
 hedge(f,g,l,-308.521,-263.066,-305.726,-262.984,.429,.367,.157)
 hedge(f,g,l,-293.646,-260.001,-291.242,-260.053,.764,1.766,.147)
 woodFence(f,l,g,[-290.94,-268.7],[-269.393,-268.475],1.691)
 if(g)return
 if(!l)return
 const r=rng(44464)
 for(let x=-308.879;x<-294.013;x+=2.157)
  f.flat(x,.15,-261.301,.011,2.588,0x9b8a76,M.MATTE)
 for(let v=-268.888;v<-264.781;v+=.218){
  const u=r.b(-308.081,-307.739)
  tuft(f,u,.161,v,.499,.68,0x889549,r)
  if(v< -267.762)bush(f,u,.116,v,.339,.897,0x5e7d44,r,1,0xe5c185)
 }
 const w=f.sub(-304.982,-264.86,pi/2)
 w.pole(0,0,.101,1.063,.066,0x845934,M.BARK,.048,6)
 for(let j=0;j<17;j++){
  const a=j*2.385,d=r.b(.316,.583)
  const t=1.01+r.b(-.263,.333),c=r.pick([0x88944b,0x4d642d,0x667538])
  w.b.tri(w.p(.093*cos(a-.262),1.149,.073*sin(a)),w.p(d*cos(a),t,d*sin(a)),w.p(.088*cos(a+.203),1.174,.082*sin(a)),c,M.LEAF)
 }
 pots(f,-304.68,-264.466,r,1,.764,0xe8984f)
 pots(f,-303.634,-262.294,r,1,.707,0xd76848)
}
