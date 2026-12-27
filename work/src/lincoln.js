// The 200 block of Lincoln, Palo Alto. Scene coordinates are metres
// in the same surveyed frame as the Stanford Theatre and University Ave.
// Survey provenance and exterior approximations in references/lincoln.md.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,atan2,rng,tint,blend} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {transomDoor,sconce,stairRun,downspout,course} from './woodwork.js'
import {roof,roofProfile,wall} from './roof.js'
import {strapLeaves} from './straps.js'
import {bush,tuft,pots,greens} from './garden.js'
import {clippedBed} from './understory.js'

const cedar=0x96684a,clay=0x955543,pecan=0x764c36,mantle=0x51372a,ebony=0x3a2e26,ink=0x353531,basalt=0x716659
const sand=0xc4b59e,ivory=0xe4decc,chrome=0xc9bba5,moss=0x445631
export const lincolnHomes={66874:corner}
export function lincolnBlock(data){
 if(data.lincoln)return
 data.lincoln=true
 for(let b of data.b)if(lincolnHomes[b[0]]){
  if(lincolnRoofs[b[0]])b[4]=lincolnRoofs[b[0]][0]
  if(b[11]){
   const [kind,era,p]=b[11]
   b[11]=[kind,era,[...p.slice(0,3),null]]
  }
 }
 // Replace automatic garden inference in the new yards, including
 // the wall of shrubs which otherwise crosses the real entrance walk.
 if(data.shrub){
  const grass=[]
  for(let j=0;j<data.shrub.length;j+=3){
   const x=data.shrub[j]/8,z=data.shrub[j+1]/8
   if(x>8.45&&x<41.36&&z>814.315&&z<838.23)continue
   grass.push(...data.shrub.slice(j,j+3))
  }
  data.shrub=grass
 }
 // The tip at 16 m is a crossarm. The slanting broadleaf beside
 // the corner is clear of both paths. Only two younger trees survive
 // along the fence at the alley mouth in the January 2025 street view.
 data.t=data.t.filter(t=>!(t[0]===40.2&&t[1]===837.4))
 data.t.push([9.993,797.563,4,35.292,5.872,1.219,0,0,[4,-125,6,25,73,-22,-16]],
             [34.697,833.547,14,4.34,1.361,.107,0,0,[14,-16,32,48,53,88,7]],
             [39.476,833.17,17,6.39,1.914,.181,0,0,[17,-19,4,99,-32,39,-99]])
 for(let t of data.t){
  if(t[0]===6.5&&t[1]===835)t.splice(0,9,9.569,837.277,3,12.676,4.983,.496,0,0,[16,-169,-117,-47,-63,-74,26])
  if(t[0]===6.2&&t[1]===798.4){
   t[0]=6.237;t[1]=799.763;t[3]=8.746;t[4]=3.711
   t[8]=[5,-61,-68,-29,-42,14,-19]
  }
  // The large overlapping masses either side of the alley are dark,
  // irregular broadleaf crowns, with a clear opening over the pavement.
  if(t[0]===39&&t[1]===807)t.splice(2,7,3,16.836,5.176,.418,0,0,[16,-104,-101,14,49,-38,-27])
  if(t[0]===31.75&&t[1]===810.75)t.splice(2,7,3,15.13,4.361,.458,0,0,[16,2,-157,-32,151,-33,76])
  if(t[0]===55&&t[1]===797.5)t.splice(2,7,3,16.272,7.553,.531,0,0,[16,-46,-126,127,24,-13,-36])
  if(t[0]===55.5&&t[1]===806.5)t.splice(2,7,3,15.539,6.844,.512,0,0,[3,-81,-27,-102,87,-62,32])
  if(t[1]!==837.4)continue
  if(t[0]===14.3)t.splice(2,8,5,9.441,3.512,.32,1,0,[5,-33,69,-131,34,1,25],'Magnolia grandiflora')
  if(t[0]===21.9)t.splice(2,8,5,7.527,2.847,.241,1,0,[5,16,-16,-41,-22,27,-48],'Magnolia grandiflora')
  if(t[0]===30.7)t.splice(2,8,5,8.516,3.078,.266,1,0,[5,-47,-4,19,32,-65,-33],'Magnolia grandiflora')
 }
}

// Each measured roof entry has its own wall ring. Always use the
// corresponding wall profile, including changes of pitch inside a span.
export function shell(b,key,l,color,trim,shingles,base=.453,side=M.SHAKE,finish=M.ROOF,stone=basalt){
 const [outline,survey]=lincolnRoofs[key]
 const row={0:0,1:0,9:[0],10:survey}
 const walls=[]
 for(let i=0;i<outline.length/2;i++){
  const e=edge(outline,i),f=new Frame(b,e.cx,e.cz,e.a)
  wall(f,roofProfile(row,i,e.w),base,color,side,stone)
  walls.push(f)
  if(l)f.box(0,base-.008,.045,e.w+.075,.122,.097,tint(trim,.86),M.PLANK)
 }
 roof(b,row,l,{color,side,trim,shingles,finish})
 return walls
}

function flue(q,l){
 q.box(0,4.33,0,1.138,2.57,.632,clay,M.BRICK)
 q.box(0,5.618,0,1.211,.079,.685,0xa96a50,M.BRICK)
 q.box(0,5.681,0,1.265,.057,.725,0xae9583,M.CONCRETE)
 q.box(0,5.82,0,.868,.042,.526,ebony,M.METAL)
 if(!l)return
 q.box(0,5.767,0,.786,.113,.439,0x3d2c26,M.IRON)
 for(let a of [-.36,.36])for(let s of [-1,1])
  q.box(a,5.765,s*.22,.026,.16,.022,0x89654d,M.METAL)
 for(let u=-.338;u<.36;u+=.042)q.box(u,5.767,.222,.009,.091,.007,mantle,M.METAL)
 for(let s of [-1,1]){
  q.box(.574*s,4.081,0,.022,1.122,.64,0x5e4435,M.METAL)
  q.box(0,4.147-s*.101,.322*s,1.188,.224,.034,0x725643,M.METAL)
 }
}

function barge(q,w,y,h,c,l){
 // Rake trim has a thin upper lip and a set of three exposed lookouts.
 for(let s of [-1,1]){
  const x=s*w*.5
  q.beam([0,y+h-.101,0],[x,y-.101,0],.197,.134,c,M.PLANK)
  if(!l)continue
  q.beam([0,y+h-.039,.051],[x,y-.039,.051],.068,.111,tint(c,1.349),M.PLANK)
  q.beam([0,y+h-.209,-.145],[x,y-.209,-.145],.087,.116,tint(c,.691),M.PLANK)
  q.box(x*.718,y+h*.282-.281,-.36,.138,.201,.754,tint(c,.92),M.PLANK)
  q.box(x*.713,y+h*.282-.384,-.197,.112,.062,.326,tint(c,.908),M.PLANK)
 }
 if(!l)return
 q.box(0,y+h-.252,-.316,.172,.269,.775,c,M.PLANK)
 q.box(0,y+h-.399,-.277,.144,.065,.55,tint(c,.78),M.PLANK)
}

function portico(f,l){
 const q=f.sub(22.751,829.129)
 // Recessed entrance, stone base with continuous ledge around the
 // columns, open-beam gable with an oversailing eave.
 q.box(0,.272,-.659,4.448,.413,1.791,0x85776b,M.STONE)
 q.box(0,.467,-.667,4.478,.086,1.847,0xad9987,M.SLATE)
 stairRun(q.sub(0,.249),1.886,.51,3,.311,0x9d8c77,sand,l)
 q.box(0,3.121,.054,4.34,.283,.307,ebony,M.PLANK)
 q.box(0,3.306,.048,4.361,.088,.397,pecan,M.PLANK)
 q.box(0,3.357,-.741,4.255,.141,1.78,cedar,M.PLANK)
 for(let s of [-1,1]){
  const x=1.816*s
  q.box(x,.713,0,.582,1.054,.568,0x957864,M.STONE)
  q.box(x,1.271,0,.666,.134,.638,sand,M.STONE)
  q.box(x,2.125,0,.337,1.674,.34,mantle,M.PLANK)
  q.box(x,2.926,0,.442,.14,.445,pecan,M.PLANK)
  if(!l)continue
  q.box(x,1.436,0,.392,.18,.389,ebony,M.PLANK)
  q.beam([x,2.457,0],[x-.56*s,3.079,0],.143,.16,pecan,M.PLANK)
  q.beam([x,2.457,0],[x,3.079,-.625],.141,.157,pecan,M.PLANK)
  q.box(x,2.974,0,.696,.078,.398,tint(mantle,1.16),M.PLANK)
  sash(q,s*.966,1.571,-1.521,.343,2.117,1,pecan,l,1)
  sconce(q,s*1.379,2.069,-1.509,l)
 }
 transomDoor(q,-1.513,.501,0x844022,ebony,l,4)
 const u=q.sub(0,.164)
 u.b.tri(u.p(-2.12,3.159,0),u.p(2.12,3.159,0),u.p(0,4.145,0),tint(cedar,.771),M.SHAKE,[0,0,1],[0,0,1.85,0,.925,.44])
 if(l){
  u.box(0,3.73,.064,.111,.638,.097,mantle,M.PLANK)
  for(let s of [-1,1])u.beam([s*1.287,3.394,.051],[s*.012,3.891,.051],.092,.115,mantle,M.PLANK)
  for(let x=-2;x<=2;x+=.273)
   u.box(x,3.081,-.78,.054,.077,1.555,mantle,M.PLANK)
 }
 barge(f.sub(22.754,830.124),4.441,3.419,.854,mantle,l)
}


function corner(b,row,l,nav){
 const f=new Frame(b)
 garden(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['225s'][0],.13)
  nav.rect(f,22.752,828.43,4.526,1.987,.097)
  nav.rect(f,22.752,829.838,1.947,.937,.036)
  return
 }
 const walls=shell(b,66874,l,cedar,mantle,0x948371,.473)
 const shed=shell(b,'225s',l,0x856047,mantle,0x857762,.276)
 flue(f.sub(18.86,827.905),l)
 portico(f,l)
 barge(f.sub(26.349,825.176),4.761,5.429,.952,mantle,l)
 barge(f.sub(14.157,818.734,pi/2),6.406,3.309,1.273,mantle,l)
 barge(f.sub(36.733,823.009,-pi/2),6.158,3.766,1.246,mantle,l)
 // Recessed blue-grey glazing under the bargeboards on the upper gable.
 let g=f.sub(26.349,824.915)
 g.b.tri(g.p(-1.784,5.47,0),g.p(1.784,5.47,0),g.p(0,6.205,0),0x6e8486,M.GLASS,[0,0,1])
 for(let s of [-1,1]){
  g.beam([0,6.205,.012],[1.59*s,5.551,.012],.057,.064,ebony,M.PLANK)
  for(let x of [.003,.486,.966]){
   let h=.676-x*.404
   g.box(s*x,5.523+h*.5,.015,.041,h,.058,mantle,M.PLANK)
  }
 }
 let glass=0x94a39d
 for(let [i,x,y,w,h,n] of [
  [0,-4.176,1.845,1.617,1.388,2],[0,-.937,1.943,1.181,.9,2],[0,3.512,1.727,2.307,1.589,3],
  [1,-.392,1.841,3.486,1.677,4],[5,.051,1.919,1.715,1.492,2],[7,-.22,2.104,2.416,1.271,3],
  [8,-.031,1.905,2.115,1.615,3],[10,.068,2.184,2.267,1.129,3],
  [12,.183,2.17,1.817,1.231,2],[13,-5.858,1.705,2.238,1.651,3],
  [13,-2.768,1.705,1.64,1.651,2],[13,2.478,2.137,1.794,1.081,2],[13,5.661,1.905,2.323,1.459,3]
 ])sash(walls[i],x,y,.003,w,h,n,ebony,l,3,glass)
 for(let x of [-1.638,.005,1.643])sash(shed[1],x,1.728,0,1.334,.654,2,mantle,l,1,glass)
 shed[2].box(0,1.217,.024,1.963,2.14,.098,pecan,M.PLANK)
 if(!l)return
 for(let j=0;j<2;j++){
  let s=j*2-1
  shed[2].box(.916*s,1.221,.103,.085,2.231,.076,mantle,M.PLANK)
  shed[2].box(.042*s,1.216,.103,.074,2.203,.072,mantle,M.PLANK)
  for(let y of [.289,2.026])shed[2].box(.465*s,y,.103,.936,.114,.07,mantle,M.PLANK)
 }
 for(let [i,x,y] of [[1,-2.482,3.063],[1,2.389,3.186],[5,1.652,3.455],[7,2.446,3.74],[12,-1.965,3.461]])
  downspout(walls[i],x,.004,y,mantle,l,.773)
 // Perimeter rafters, beam ends and copper gutters are seen against the
 // sunlit shingles from either end of the street.
 for(let [lo,hi,y,z,k]of [[15.16,20.275,3.139,829.561,.011],[25.175,27.12,3.446,829.018,.008],[28.16,34.715,3.732,830.031,0]]){
  for(let x=lo;x<=hi;x+=.472){
   let yy=y+(x-lo)*k
   f.beam([x,yy-.198,z],[x,yy+.149,z-1.022],.149,.098,mantle,M.PLANK)
   f.box(x,yy-.237,z-.073,.119,.117,.12,ebony,M.PLANK)
  }
  f.pipe([lo-.087,y-.155,z+.093],[hi+.092,y+(hi-lo)*k-.155,z+.093],.054,0x5b4136,M.METAL,.054,9)
 }
}

export function cedarFence(f,w,h,l,nav,wood=0x774831,slot=.358){
 if(nav){nav.rect(f,0,0,w,.123,.056);return}
 const rail=tint(wood,.746),cap=tint(wood,1.268),top=h-slot-.091,post=round(w/2.179)||1
 f.box(0,.091+top*.5,0,w,top,.082,wood,M.PLANK)
 f.box(0,h+.024,0,w+.061,.072,.153,rail,M.PLANK)
 if(!l)return
 f.box(0,h+.071,0,w+.081,.033,.196,cap,M.PLANK)
 f.box(0,top+.073,0,w+.024,.072,.108,rail,M.PLANK)
 f.box(0,.199,0,w,.134,.119,rail,M.PLANK)
 let r=rng(w*2+h+f.x),count=Math.ceil(w/.156)
 for(let j=0;j<=post;j++){
  let x=w*(j/post-.5)
  f.box(x,h*.5+.087,0,.135,h+.028,.152,tint(wood,.829),M.PLANK)
  f.box(x,h+.132,0,.176,.063,.196,cap,M.PLANK)
 }
 for(let j=0;j<count;j++){
  let x=w*((j+.5)/count-.5),d=w/count
  let tone=tint(wood,r.b(.825,1.175))
  f.box(x,h-slot*.5-.005,0,.051,slot+.029,.06,tone,M.PLANK)
  if(l===2){
   f.box(x,top*.5+.097,0,d-.007,top,.089+r()*.019,tone,M.PLANK)
   for(let y of [.301,top-.032])f.box(x,y,.057,.011,.011,.008,ink,M.METAL)
  }
 }
}

export function clipped(f,l,nav,segments,green=0x4c612c){
 for(let [x,z,u,v,h,w=.988,c=green] of segments){
  const a=atan2(v-z,u-x),width=hypot(u-x,v-z)
  let q=f.sub((x+u)/2,(z+v)/2,a)
  if(nav){nav.rect(q,0,0,width,w*.819,.042);continue}
  clippedBed(q,0,0,width,h-.076,c,l,w)
  q.flat(0,.117,0,width+.075,w*1.094,0x664730,M.SOIL)
 }
}


function garden(f,l,nav){
 // Two rows on either side of a narrow opening in the hedge, clipped
 // taller on the alley end. At Emerson the hedge follows the curb radius.
 const privet=0x566739,bay=0x46593a
 const beds=[
  [9.544,815.037,9.546,829.442,2.753,.991,privet],
  [9.546,829.442,9.693,831.361,2.829,1.056,privet],
  [9.693,831.361,10.236,832.748,2.741,.987,privet],
  [10.217,832.625,11.698,833.514,2.755,1.008,privet],
  [11.465,833.514,16.563,833.605,2.691,1.091,privet],
  [16.523,833.605,21.856,833.624,2.745,1.091,privet],
  [23.393,833.619,28.961,833.619,2.949,1.063,privet],
  [40.514,832.817,40.561,822.758,2.516,1.021,bay],
  [39.438,815.004,10.001,815.046,2.274,.815,bay]
 ]
 clipped(f,l,nav,beds)
 for(let [x,z,u,v,h]of [
  [28.957,833.229,34.119,833.229,1.744],[34.128,833.184,34.128,834.036,1.817],
  [34.091,834.047,40.748,834.047,1.833],[40.759,834.06,40.771,818.045,1.813],
  [10.272,814.741,36.461,814.741,1.972]
 ])cedarFence(f.sub((x+u)/2,(z+v)/2,atan2(v-z,u-x)),hypot(x-u,z-v),h,l,nav,0x7a4f3a)
 // Through the gate to a path of veneered concrete pavers.
 if(nav){
  nav.disc(21.937,833.741,.081);nav.disc(23.335,833.741,.081)
  return
 }
 let r=rng(228941)
 f.flat(22.661,.126,833.08,1.409,5.603,0xa89686,M.CONCRETE)
 for(let k=0;k<8;k++)f.flat(22.664,.133,830.512+k*.578,1.324,.556,tint(0xb6a492,r.b(.955,1.046)),M.SLATE)
 f.flat(22.683,.127,837.359,1.423,1.513,0xc8bcaa,M.CONCRETE)
 if(!l)return
 for(let x of [21.926,23.361]){
  f.box(x,.846,833.762,.118,1.504,.117,ink,M.METAL)
  f.box(x,1.608,833.762,.144,.058,.146,0x54473a,M.METAL)
  f.ball(x,1.683,833.762,.059,0x83613e,M.METAL)
 }
 // Leave the leaf of the gate open against the inner hedge.
 const g=f.sub(21.96,833.752,-1.612)
 for(let y of [.264,.986,1.303])g.box(.644,y,0,1.311,.043,.041,ink,M.METAL)
 for(let i=0;i<=11;i++){
  let h=1.246+.121*sin(pi*i/11)
  g.box(i*.118,.171+h/2,0,.019,h,.026,0x594c3d,M.METAL)
  g.ball(i*.118,h+.19,0,.02,0x88643d,M.METAL)
 }
 // Intermittent paler tips and little plants at the edge of the walk.
 for(let [x,z,u,v,h,w]of beds){
  let dx=u-x,dz=v-z,len=hypot(dx,dz)
  let q=f.sub(x,z,atan2(dz,dx))
  if(abs(dx)>16||x>39)continue
  for(let k=r.b(.137,.6);k<len;k+=r.b(.368,1.062)){
   const variety=r()
   if(variety<.261){
    bush(q,k,.116,w*.452,r.b(.212,.416),r.b(.245,.58),r.pick([0x416039,0x587332,0x778549]),r,l)
   }else if(l===2)tuft(q,k,.121,w*.55,r.b(.154,.38),r.b(.12,.32),r.pick(greens),r)
  }
 }
 for(let [x,z,rad,h,c]of [
  [21.202,831.595,.815,1.985,0x7b4c32],[24.497,832.395,.83,2.146,0x7d4031],
  [24.652,830.617,.454,.626,0x657849],[19.22,832.14,1.285,2.971,0x536037],
  [26.213,831.281,.918,1.183,0x5c743d],[20.912,830.015,.708,.765,0x485d34],
  [30.83,832.593,.864,2.006,0x6b6532],[31.885,833.79,.648,.883,0x545735],
  [34.851,832.917,.893,1.746,0x605632],[34.418,834.143,.568,1.206,0x706239],
  [39.426,834.09,.69,1.234,0x5d753e],[40.134,833.758,.989,2.269,0x697d37]
 ])bush(f,x,.107,z,rad,h,c,r,l)
 if(l===2){
  for(let j=0;j<17;j++){
   let x=28.975+r()*11.57
   strapLeaves(f,x,.129, x<33.841?834.117:834.387,r.b(.488,.716),r.b(.268,.592),r.pick(greens),r)
  }
  for(let x of [21.725,23.468]){
   for(let z=830.44;z<833.23;z+=.486)
    strapLeaves(f,x,.128,z,.546,r.b(.282,.662),r.pick(greens),r)
  }
 }
}

