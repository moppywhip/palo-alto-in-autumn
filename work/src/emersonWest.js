// West side of Emerson just south of Addison. Heights and eave junctions
// use the street elevation frame in metres. See references/emersonSouth.md.
import {M,pi,cos,sin,tint,round} from './palette.js'
import {wood,squarePost,dividedLight as light,doorLight,fascia} from './porchFrame.js'
import {pediment,spindles,sash} from './carpentry.js'
import {sconce,downspout,hipped} from './woodwork.js'
import {pots,gardenTree,bush,tuft} from './garden.js'
import {strapLeaves,agave,fountainGrass} from './straps.js'
import {chair} from './recess.js'
import {cypress} from './eastHomePorches.js'

const white=0xeee9dc,buff=0xe6d4ad,stone=0x998776
const deep=0x422e27,redwood=0x70432f,moss=0x455c35,coal=0x382f28
const brick=0x924936,cream=0xe9debb,bark=0x755135
export const emersonWest={
 51598:{color:0x825039,trim:deep,side:M.SHAKE,base:.993,ceiling:3.583,shingles:0x766f63,
  inset:[-3.33,6.234,2.573],step:[-2.078,1.886,5,.291],rail:'iron',railColor:coal,
  skirt:0x806351,panes:3,casing:white,deck:0x71503f,treads:0x928578,fit:dormerHip,detail:rainbow},
 51604:{color:0xb9b1a6,side:M.CLAP,trim:0x8e8479,base:1.143,ceiling:3.649,lap:.129,shingles:0x6b6760,
  inset:[4.732,6.294,2.648],step:[5.53,1.174,6,.278],rail:'iron',railColor:coal,skirt:0xb1a999,panes:0,
  noVents:true,treads:0x7c746c,walk:0xa99683,walkMaterial:M.GRAVEL,detail:basement},
 50541:{color:0x704333,side:M.SHAKE,trim:buff,shingles:0x5a5755,base:.397,ceiling:2.846,
  inset:[-6.107,-4.111,2.606],step:[-5.143,1.375,2,.282],skirt:0x745042,casing:cream,
  walk:0x9d917e,treads:0x815339,detail:arched},
 50542:{color:0xd5c89d,side:M.STUCCO,trim:cream,shingles:0x73685c,base:.441,ceiling:2.855,
  inset:[-4.732,-.432,2.075],step:[-1.568,1.504,2,.319],skirt:0xbab193,deck:0x9e8e78,
  lap:.124,casing:0x4c5147,driveMaterial:M.CONCRETE,detail:plaster}
}

// At 1004 the lower slope continues across the porch. The central
// window gable starts further back and is built as a separate projection.
function dormerHip(row){
 const [cx,cz,p,planes,heights]=row[10],v=p.slice(),h=heights.slice()
 for(const [i,y]of [[12,3790],[14,3813],[2,4388],[4,4264]])v[3*i+2]=y
 h[5]=[3963]
 h[0]=[3972,...h[0].slice(1)]
 const main=[504,0,[1,2,12,14,4,5]]
 return [cx,cz,v,[main,planes[2],...planes.slice(5)],h,[14,4,5,6,23,15,16,20,21,22,10,1,2,12]]
}

// A low bank of ivy across the step walls, with individual shoots on
// the near side and a few warm colours where it reaches the sun.
export function ivy(q,x,z,w,l,r,tone=moss){
 if(!l)return
 q.flat(x,.123,z,w,.943,0x745438,M.SOIL)
 for(let j=0,n=round(w/.472);j<n;j++){
  const u=x+w*((j+.5)/n-.5)
  bush(q,u,.144,z+r.b(-.132,.148),r.b(.314,.575),r.b(.314,.667),tint(tone,r.b(.866,1.173)),r,l)
  if(l===2&&r()<.57)tuft(q,u,.162,z+.391,.436,r.b(.192,.342),0x859247,r)
 }
}

function rainbow({f,rear},o,l,nav,r){
 const B=o.base
 if(nav){
  nav.post(f,5.481,.964,.426)
  nav.post(f,-5.57,.767,.301)
  return
 }
 const ivory=0xf1ede2
 light(f,-4.816,2.477,1.971,1.792,2,3,ivory,l)
 doorLight(rear,-1.957,B,0x923737,deep,l,2)
 light(rear,2.057,2.436,3.429,1.665,3,4,ivory,l)
 sconce(rear,-.995,2.717,.016,l)
 for(let x of [-3.21,-.925,1.416,3.745,6.088]){
  const w=x< -3?.332:.155
  squarePost(f,x,-.133,B,3.516,w,redwood,l)
 }
 for(let x of [.245,2.58,4.917])spindles(f,x,-.081,B,2.234,.843,deep,l,false)
 spindles(f.sub(6.064,-1.344,pi/2),0,0,B,2.39,.849,deep,l,false)
 fascia(f,0,12.71,3.479,deep,l)
 const dormer=f.sub(-.196,-1.212)
 dormer.box(0,5.307,-1.963,5.319,2.006,3.943,o.color,M.SHAKE)
 pediment(dormer,0,6.193,.046,5.824,1.355,4.016,ivory,o.color,o.shingles,l,M.SHAKE)
 for(let x of [-1.034,1.034])light(dormer,x,5.381,1.818,1.194,2,3,ivory,l,.045)
 light(f.sub(6.25,-6.187,-pi/2),0,5.397,2.142,1.413,2,1,ivory,l)
 light(f.sub(-6.262,-6.107,pi/2),0,5.444,2.151,1.356,2,3,ivory,l)
 if(l){
  for(let j=0;j<20;j++)wood(f,-6.08+j*.643,3.469,.128,.092,.135,.551,ivory)
  for(let s of [-1,1]){
   for(let j=0;j<5;j++){
    const t=(j+.65)/5
    wood(dormer,s*2.887*t,7.295-1.341*t,.096,.126,.177,.513,ivory)
   }
   downspout(f,6.121*s,.039,3.49,0x654934,l)
  }
  chair(f.sub(4.101,-1.716,-.59,B+.047),0x644533,l,r)
  chair(f.sub(1.981,-1.793,.514,B+.036),0x845837,l,r)
  f.pole(3.053,-1.128,B,.625,.053,deep,M.IRON)
  f.pole(3.053,-1.128,B+.612,.046,.451,redwood,M.PLANK,.451,10)
  pots(f,3.053,-1.128,r,l,.369,0xffe0b6,B+.658)
  pots(f,-.39,-.377,r,l,.652,0xe48338,B+.019)
  // Timber flower boxes hanging under the cap rail.
  for(let x of [.247,2.589]){
   const q=f.sub(x,.115)
   wood(q,0,1.736,0,1.863,.225,.319,redwood)
   wood(q,0,1.848,0,1.93,.049,.379,tint(redwood,1.293))
   for(let j=-3;j<=3;j++)bush(q,.255*j,1.847,0,.14,.23,0x437040,r,l,0xd19057)
  }
  ivy(f,2.481,.919,6.687,l,r,0x476837)
  ivy(f,-4.745,1.496,2.903,l,r,0x45653a)
  cypress(f.sub(5.481,.964),l,5.789,1.06,103)
  cypress(f.sub(-5.57,.767),l,3.579,.797,218)
  for(let i=0;i<9;i++)bush(f,.072+i*.621,.137,2.287,.631,.468,0x416b3d,r,l)
 }
}

function basement({f,rear},o,l,nav,r){
 const casing=0x84796b
 if(nav)return
 // Narrow tall lights over the half-height basement panes. Outer
 // casings on this wall are darker than the inner painted stops.
 for(let j=0;j<6;j++){
  const x=-5.272+1.773*j
  wood(f,x,2.472,.042,1.354,2.099,.123,casing)
  sash(f,x,2.473,.125,.926,1.807,1,white,l,0,0x718080)
  wood(f,x,.688,.053,1.294,.83,.119,casing)
  sash(f,x,.694,.138,.861,.6,1,white,l,0,0x697675)
 }
 doorLight(rear,5.508,o.base,deep,o.trim,l,1)
 const roofLight=f.sub(.514,-7.15)
 roofLight.box(0,6.254,-.443,4.342,1.719,2.934,o.color,M.CLAP)
 hipped(roofLight.sub(0,-.419),4.956,3.252,7.013,7.681,o.shingles,o.trim,l,.338)
 light(roofLight,0,6.492,3.223,.586,4,0,white,l,1.051)
 if(!l)return
 downspout(f,-6.139,.058,3.643,casing,l)
 wood(f,4.587,1.956,.066,.119,3.594,.108,casing)
 // A raised rocky bank with low ferns and the multistem maple.
 f.flat(-.797,.128,1.997,10.777,3.482,0x8a6846,M.SOIL)
 for(let j=0;j<43;j++){
  const x=-5.896+j*.241,size=r.b(.085,.276)
  f.ball(x,.153,r.b(2.187,2.549),size,tint(0x978979,r.b(.73,1.052)),M.STONE,size*.679,size*.864,6)
 }
 for(let j=0;j<12;j++){
  const x=-5.871+j*.817
  bush(f,x,.128,r.b(.612,1.578),r.b(.347,.603),r.b(.474,1.033),r.pick([0x556b44,0x436347,0x719451]),r,l)
 }
 if(l===2)for(let j=0;j<6;j++)agave(f,l,-5.763+1.671*j,.156,r.b(1.714,2.639),r.b(.165,.374),0x648574,r)
 gardenTree(f,3.649,1.486,4.899,2.525,0xbc6231,198,l,0,true)
 gardenTree(f,-5.772,1.932,3.345,1.617,0x548637,627,l)
}

function fanlight(q,x,y,w,h,c,l){
 const a=q.sub(x,.036),s=y+h-w/2
 a.arch(0,y,.021,w,h,c,M.PLANK,20)
 a.arch(0,y+.086,.048,w-.132,h-.156,0x97a69d,M.WINDOW,20)
 wood(a,0,y-.02,.078,w+.171,.099,.187,c)
 if(!l)return
 for(let u of [-w/2,0,w/2])
  wood(a,u,(s+y)/2,.114,u?.067:.046,s-y+.06,.062,c)
 wood(a,0,s,.115,w,.045,.068,c)
 for(let i=0;i<18;i++){
  const point=j=>[cos(pi*j/18)*w/2,s+sin(pi*j/18)*w/2,.097]
  a.beam(point(i),point(i+1),.067,.117,c,M.PLANK)
 }
 if(l===2)for(let i=1;i<4;i++)
  a.beam([0,s,.122],[cos(i*pi/4)*w/2,s+sin(i*pi/4)*w/2,.122],.034,.052,c,M.PLANK)
}

function arched({f,rear},o,l,nav,r){
 if(nav)return
 doorLight(rear,-5.147,o.base,0x542a21,cream,l,3)
 squarePost(f,-5.928,-.124,.52,2.754,.176,cream,l)
 f.box(-5.928,.321,-.124,.486,.632,.511,brick,M.BRICK)
 f.box(-5.928,.654,-.124,.559,.065,.561,stone,M.STONE)
 for(let x of [-3.076,1.134,4.353])light(f,x,1.772,1.413,1.571,2,0,cream,l)
 light(f,3.34,3.66,1.527,.42,2,0,cream,l)
 // The three fanlights are set into the wall behind the lower roof.
 const upper=f.sub(0,-1.239)
 fanlight(upper,-3.846,4.258,1.423,1.766,cream,l)
 fanlight(upper,.079,4.422,1.349,1.596,cream,l)
 fanlight(upper,2.79,4.727,1.284,1.485,cream,l)
 const flue=upper.sub(-1.963,.158)
 flue.box(0,6.267,0,1.184,5.197,.867,0x695343,M.SHAKE)
 wood(flue,0,8.874,0,1.254,.109,.932,deep)
 flue.box(0,8.967,0,1.388,.114,1.078,0x726655,M.CONCRETE)
 for(let s of [-1,1]){
  upper.beam([-.443,7.934,-.075],[-.443+s*4.777,s<0?5.689:5.611,-.059],.163,.214,buff,M.PLANK)
  const x=s<0?-5.194:4.314,side=f.sub(x,-2.719,-s*pi/2)
  light(side,0,4.73,1.715,1.194,2,1,buff,l,.073)
 }
 if(!l)return
 for(let j=0;j<31;j++)wood(flue,0,4.097+j*.15,.434,1.187,.016,.022,0x4d382f)
 // Coil and garden spigot tucked into the shingle wall.
 f.box(-3.912,.81,.278,.162,.158,.511,0x48413b,M.METAL)
 for(let j=0;j<6;j++){
  const point=k=>[-3.885+.262*cos(k*pi/9),.541+.281*sin(k*pi/9),.094+.029*j]
  for(let k=0;k<18;k++)f.pipe(point(k),point(k+1),.015,0x355256,M.FABRIC,.014,5,false)
 }
 ivy(f,1.755,.751,7.603,l,r)
 for(let i=0;i<10;i++){
  const x=-2.779+i*.778
  bush(f,x,.166,r.b(1.061,2.181),r.b(.403,.721),r.b(.485,1.037),0x53753f,r,l,i%2?0xde9ba4:0)
 }
 gardenTree(f,.044,1.835,3.79,1.635,0xa0963f,952,l,0,true)
 pots(f,-5.949,.51,r,l,.794,0xe5a0a1)
 if(l===2)for(let j=0;j<4;j++)strapLeaves(f,-1.078+j*.714,.178,r.b(1.7,2.5),.618,1.407,0x728846,r)
}

// The pickets on the return are round shouldered, with a point above
// the neck. Build the outline on both sides so the view through the
// open gate also shows the top of each board.
export function spearFence(f,a,b,z,h,c,l,nav){
 const w=b-a,q=f.sub((a+b)*.5,z)
 if(nav){nav.rect(q,0,0,w,.119,.053);return}
 const N=Math.ceil(w/1.92)
 for(let i=0;i<=N;i++)squarePost(q,w*(i/N-.5),0,.123,h+.225,.109,c,l)
 if(!l){q.front(0,h*.5+.12,0,w,h,c,M.FENCE,[0,0,w*.589,1]);return}
 for(let y of [.139,h-.162])wood(q,0,.126+y,-.039,w,.092,.077,c)
 const n=round(w/.163)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  wood(q,x,.148+(h-.133)/2,.041,.083,h-.133,.036,c)
  if(l<2)continue
  const section=d=>[[x-.041,h+.014,d],[x-.025,h+.053,d],[x-.047,h+.093,d],[x,h+.184,d],[x+.047,h+.093,d],[x+.025,h+.053,d],[x+.041,h+.014,d]]
  const p=section(.06).map(v=>q.p(...v)),u=section(.022).map(v=>q.p(...v))
  for(let j=0;j<2;j++){
   q.b.quad(p[j],p[6-j],p[5-j],p[j+1],c,M.PLANK)
   q.b.quad(u[6-j],u[j],u[j+1],u[5-j],c,M.PLANK)
  }
  q.b.tri(p[2],p[4],p[3],c,M.PLANK)
  q.b.tri(u[4],u[2],u[3],c,M.PLANK)
  for(let j=0;j<6;j++)q.b.quad(p[j],p[j+1],u[j+1],u[j],c,M.PLANK)
 }
}

function curvedHeader(q,y,z,w,rise,c,l){
 const n=l===2?18:8,top=y+rise+.116
 let u=-w/2,h=y
 for(let j=1;j<=n;j++){
  const r=w*j/n-w/2,a=y+rise*(1-4*r*r/(w*w))
  q.b.quad(q.p(u,h,z),q.p(r,a,z),q.p(r,top,z),q.p(u,top,z),c,M.STUCCO)
  q.b.quad(q.p(u,h,z-.25),q.p(r,a,z-.25),q.p(r,a,z),q.p(u,h,z),c,M.STUCCO)
  if(l)q.beam([u,h,z+.02],[r,a,z+.02],.048,.068,cream,M.PLANK)
  u=r;h=a
 }
}

function plaster({f,rear},o,l,nav,r){
 const paint=0xf3f0e6
 spearFence(f,-6.246,-2.546,3.912,1.038,paint,l,nav)
 spearFence(f,-.583,5.043,3.912,1.038,paint,l,nav)
 spearFence(f.sub(5.043,3.896,-pi/2),0,4.688,0,1.038,paint,l,nav)
 if(nav)return
 const trim=0x5b5544
 doorLight(rear,-1.562,o.base,bark,trim,l,3)
 light(rear,-3.373,1.695,1.181,1.14,1,1,trim,l)
 light(f,1.026,1.829,1.64,1.266,2,1,trim,l)
 light(f,3.472,1.818,1.102,1.255,1,1,trim,l)
 const porch=f.sub(-2.586,.458)
 pediment(porch,0,2.87,0,5.094,1.003,2.958,cream,o.color,o.shingles,l,M.STUCCO)
 curvedHeader(porch,2.297,-.128,4.367,.381,o.color,l)
 curvedHeader(porch.sub(-2.087,-1.144,pi/2),2.322,.156,2.104,.366,o.color,l)
 for(let x of [-2.061,2.027]){
  porch.box(x,1.687,-.418,.287,2.408,.359,o.color,M.STUCCO)
  wood(porch,x,2.73,-.39,.427,.093,.495,cream)
 }
 for(let [x,w] of [[-3.469,2.223],[-.714,.468]]){
  f.box(x,.786,.046,w,.838,.344,o.color,M.STUCCO)
  wood(f,x,1.206,.056,w+.099,.098,.436,trim)
 }
 // The short wall returns into the porch on the alley side.
 f.box(-4.562,.795,-1.077,.316,.847,2.068,o.color,M.STUCCO)
 wood(f,-4.562,1.213,-1.064,.386,.093,2.109,trim)
 if(!l)return
 for(let j=-2;j<=2;j++)wood(porch,1.071*j,3.743-.414*Math.abs(j),.032,.106,.122,.598,cream)
 sconce(rear,-2.355,2.192,.042,l)
 downspout(f,4.64,.012,3.093,trim,l)
 gardenTree(f,2.69,1.166,3.873,1.234,0x829338,402,l,0,true)
 ivy(f,2.302,1.232,3.898,l,r)
 pots(f,-2.796,-.67,r,l,1.26,0xd9b5a3,.463)
 fountainGrass(f,l,4.499,2.261,r,.789,.889)
}
