// 820 Ramona. The narrow side facing the street has two office floors.
// The flat of the roof steps away from the street to a third floor.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,ceil,rng,tint} from './palette.js'
import {openings,letters,grille} from './eastMasonry.js'
import {pane} from './millwork.js'
import {glazing,room} from './display.js'
import {chair} from './props.js'
import {bush} from './garden.js'
const F=.151,X=77.493,Z=475.478,W=12.783,D=29.592,top=8.061
const front=b=>new Frame(b,X,Z,-pi/2)
const white=0xf2efe5,chalk=0xebe5d9,limestone=0xc9ac82,pewter=0x524d49,black=0x232627,
 cream=0xd4c7ad,mortar=0x977f67,leather=0x987352,brass=0xc09655,
 bronze=0x3d3939,steel=0x9e9c95,wood=0xba8a5c,blue=0x71848b
const pair=[-1,1],split=8.044,door=10.258,gate=2.967
const lower1=[.923,3.829,1.014,3.066,.157],lower2=[4.754,7.666,1.014,3.066,.157]
const base=.322,band=4.68,head=7.892
export function officeWalls(g){
 const q=front(null)
 const outline=[[0,0],[door-gate/2,0],[door-gate/2,-.38],[door+gate/2,-.38],[door+gate/2,0],[W,0],[W,-D],[0,-D]]
 g.poly(outline.flatMap(([x,z])=>{const [a,,c]=q.p(x,0,z);return [a,c]}),.103)
 // The hedge is between the parking stalls and the mouth of the drive.
 g.wall(77.147,462.072,77.147,462.707,.047)
 g.wall(76.116,460.861,77.137,460.861,.051)
 g.wall(46.611,466.133,46.611,475.214,.342)
}
export function officeHeight(x,z){
 if(x>47.103&&x<80.825&&z>=462.527&&z<479.799)return F
 return null
}

// Projecting ledgestone strips with alternating split faces. The joints
// and ends stop at the window jambs and at the vertical plaster pilaster.
function veneer(q,l){
 const a=q.sub(0,.043),R=rng(820)
 const palette=[0xd9be93,0xe3c9af,0xbda484,0xe6daba,0xcdbea6,0xe1d6b7,0xf0e3c2,0xb9ad9a]
 openings(a,split,base,band,l?mortar:0xd4bb9b,M.STONE,[lower1,lower2])
 a.box(split/2,.171,-.058,split,.329,.255,0x887d6c,M.STONE)
 a.box(split/2,band-.044,.023,split+.016,.144,.318,limestone,M.LIMESTONE)
 const stone=(u,v,y,h)=>{
  if(!l)return
  let x=u
  while(x<v-.02){
   let w=R.b(.137,.485)
   if(v-x-w<.135)w=v-x
   const k=R.b(.013,.059),c=tint(R.pick(palette),R.b(.952,1.066))
   if(l===1)a.front(x+w*.5,y+h*.5,.021,w-.008,h-.006,c,M.LIMESTONE)
   else{
    a.box(x+w/2,y+h/2,(k-.015)/2,w-.009,h-.007,k+.015,c,M.LIMESTONE,61)
    if(R()<.31)a.front(x+w*.486,y+h*.343,k+.003,w*.842,h*.521,tint(c,.931),M.LIMESTONE)
   }
   x+=w
  }
 }
 for(const [start,end,n,middle]of [[base,.875,9],[.875,3.205,35,true],[3.205,band-.116,19]]){
  for(let i=0;i<n;i++){
   const h=(end-start)/n,y=start+i*h
   if(middle){
    stone(0,lower1[0],y,h)
    stone(lower1[1],lower2[0],y,h)
    stone(lower2[1],split,y,h)
   }else stone(0,split,y,h)
  }
 }
 for(const [a0,a1,s,t,d]of [lower1,lower2]){
  let x=(a0+a1)*.5,w=a1-a0
  a.box(x,s-.067,.037,w+.193,.136,.332,limestone,M.LIMESTONE)
  a.box(x,t+.074,.011,w+.192,.155,.268,0xc6ae90,M.LIMESTONE)
  const v=a.sub(x,-d)
  glazing(v,0,w,s,t,3,black,l,0,0,.056,.563)
  v.box(0,(s+t)/2,-.312,w+.062,t-s+.112,.097,0x726958,M.FABRIC)
  // Low-E glass in front of suspended vertical vanes.
  let count=l?25:8
  for(let j=0;j<count;j++){
   const angle=.285+.154*cos(j*.773)+(j>16?.108:.017)
   const wing=v.sub(((j+.5)/count-.5)*w,-.166,angle)
   wing.box(0,(s+t)/2,0,w/count*1.042,t-s-.175,.018,R.pick([0xcacfaf,0xd0ceb4,0xd1d1b6]),M.FABRIC,15)
  }
  if(l)v.box(0,t-.085,-.156,w,.083,.118,bronze,M.METAL)
 }
}
function guard(q,w,y,l,h=.987){
 let n=ceil(w/1.28)
 for(let i=0;i<=n;i++)q.box(i*w/n,y+h*.49,0,.048,h,.058,pewter,M.METAL)
 q.box(w/2,y+h,0,w+.053,.056,.071,bronze,M.METAL)
 q.box(w/2,y+.058,0,w+.046,.039,.047,pewter,M.METAL)
 if(l)for(let j=1;j<8;j++)q.box(w*.5,y+.05+j*(h-.046)/8,.006,w,.012,.016,steel,M.CHROME)
}
function lobby(q,l){
 const a=q.sub(split,.09),x=door-split,width=W-split,lo=.163,cap=3.048,bayY=3.949
 const [v]=openings(a,width,0,bayY,white,M.STUCCO,[[x-gate/2,x+gate/2,lo,cap,.484]])
 room(v,3.331,3.465,4.707,0xbfb696,0x857868,white,F)
 glazing(v,0,gate,lo,cap,1,black,l,0,2.572,.088,.598)
 v.box(0,1.364,0,.07,2.428,.134,black,M.METAL)
 v.box(0,.257,.024,gate,.199,.109,black,M.METAL)
 v.box(0,2.683,.026,1.211,.064,.123,bronze,M.METAL)
 v.box(0,1.286,-4.637,1.159,2.271,.084,0x835a39,M.PLANK)
 v.box(-.397,1.334,-4.566,.064,.464,.061,brass,M.METAL)
 for(let s of pair){
  let u=s*.944
  v.box(u,(cap+lo)/2,.012,.078,cap-lo,.132,black,M.METAL)
  v.box(s*.429,.946,-.022,.798,.099,.113,black,M.METAL)
  if(l){
   let point=j=>[s*(.067+.089*sin(pi*j/8)),.932+j*.068,.109+.058*sin(pi*j/8)]
   for(let i=0;i<8;i++)v.pipe(point(i),point(i+1),.017,steel,M.CHROME,.017,7)
   for(let i of [0,8])v.pipe(point(i),[s*.067,.932+i*.068,.018],.015,steel,M.CHROME)
   v.disk(s*.061,1.178,.088,.026,.026,steel,M.CHROME)
   v.box(s*.702,2.473,-.078,.374,.096,.101,black,M.METAL)
  }
  const z=x+s*1.882
  a.box(z,2.516,.129,.244,.206,.277,pewter,M.METAL)
  a.box(z,2.451,.158,.192,.105,.259,0xffe2b0,M.GLOW)
 }
 letters(a,x,3.441,.033,.57,.232,'820',black,'Georgia',682,8)
 a.box(.357,.596,.039,.72,.915,.135,0xafa08c,M.STONE)
 if(l){
  // Fire connection and alarm to the south of the lobby.
  for(let k of [0,1]){
   let u=.244+k*.181
   a.pipe([u,1.131,.012],[u,1.131,.192],.061,0xb4201c,M.METAL)
   a.disk(u,1.131,.198,.073,.073,0x88291f,M.METAL)
   a.disk(u,1.131,.202,.024,.024,brass,M.CHROME,6)
  }
  a.pipe([.356,3.548,-.012],[.356,3.548,.159],.109,0xb72921,M.METAL)
  a.disk(.356,3.548,.167,.069,.069,0x952c22,M.METAL)
  a.box(width-.482,1.582,.024,.599,.554,.039,0xcecabf,M.STONE)
  a.disk(width-.482,1.585,.052,.218,.19,0x6ea699,M.METAL,24)
  a.disk(width-.482,1.585,.059,.176,.147,0x91b5a1,M.GLASS,24)
  for(let i=0;i<3;i++)v.pole(0,-.561-1.515*i,3.38,.067,.113,0xffecce,M.GLOW)
  let wall=v.sub(-1.627,-2.347,-pi/2)
  wall.box(0,1.572,.066,2.168,.486,.112,0xb5966c,M.METAL)
  for(let i=-2;i<=2;i++)wall.box(0,1.577+i*.089,.13,2.113,.062,.016,0xd6c5a9,M.METAL)
 }
 a.box(width*.5,3.978,.03,width,.232,.238,chalk,M.STUCCO)
 a.box(x,4.185,.564,3.486,.493,1.66,pewter,M.METAL)
 a.box(x,4.426,.524,3.503,.063,1.691,0x908378,M.CONCRETE)
 guard(a.sub(x-1.699,1.354),3.398,4.451,l,1.067)
 for(let s of pair)guard(a.sub(x+1.699*s,-.056,pi/2),1.412,4.451,l,1.067)
}

function upper(f,l){
 const h=4.481,ceiling=7.47,a=f.sub(0,-.063)
 const bays=openings(a,split,band,top,white,M.STUCCO,[
  [.993,2.373,4.748,6.597],[2.604,3.974,4.748,6.597],
  [4.784,6.134,4.748,6.597],[6.366,7.752,4.748,6.597]
 ])
 for(let q of bays)glazing(q,0,q.w,q.s,q.h,2,black,l,0,0,.048,.698)
 a.box(split/2,6.642,.024,split-1.064,.078,.164,cream,M.LIMESTONE)
 const v=f.sub(split,.089),u=door-split,w=W-split
 const [t]=openings(v,w,4.057,head,white,M.STUCCO,[[u-1.552,u+1.552,4.433,6.837,.136]])
 glazing(t,0,t.w,t.s,t.h,3,black,l,0,6.36,.069,.677)
 t.box(0,4.518,.021,1.087,.12,.128,black,M.METAL)
 t.pole(.399,.104,5.338,.394,.019,steel,M.CHROME)
 v.box(w/2,7.716,0,w+.179,.182,.568,white,M.STUCCO)
 v.box(w/2,7.556,.022,w+.026,.129,.399,0xdbdcd5,M.STUCCO)
 v.box(w/2,7.891,-.074,w,.354,.279,chalk,M.STUCCO)
 for(let x of [0,w])v.box(x,5.747,-.013,.067,3.513,.257,white,M.STUCCO)
 // Paneled conference room with a continuous linear pendant, pale
 // oak table, leather seats and blue-grey end wall.
 room(a.sub(4.174,-.186),7.864,ceiling,4.677,blue,0xaa9881,white,h)
 room(t,4.175,ceiling,4.741,0x667d87,0x95857a,white,h)
 if(!l)return
 const conf=a.sub(4.199,-2.348,0,h),R=rng(2008)
 conf.box(0,.749,0,4.845,.076,1.227,0xd4ac7f,M.PLANK)
 conf.box(0,2.742,0,5.012,.141,.164,white,M.METAL)
 conf.box(0,2.667,0,4.969,.015,.148,0xffefc7,M.GLOW)
 for(let s of pair){
  conf.pole(1.833*s,0,2.813,.187,.01,bronze,M.METAL)
  conf.box(s*1.694,.366,0,.193,.715,1.177,pewter,M.METAL)
  for(let i=0;i<5;i++){
   let x=(i-2)*.973
   chair(conf.sub(x,s*.87,s>0?pi+.05:-.068),l,leather,pewter)
   if(l===2)conf.box(x,.809,.042,.157,.051,.315,black,M.METAL)
  }
 }
 if(l===2)for(let i=0;i<6;i++)a.box(.419+i*1.332,ceiling-.012,-2.561,.019,.026,4.481,steel,M.METAL)
 const wall=conf.sub(3.819,0,pi/2)
 wall.box(0,1.464,0,1.884,1.076,.091,black,M.METAL)
 wall.front(0,1.469,.056,1.823,1.018,0x34546d,M.GLASS)
 for(let s of pair){
  const q=conf.sub(s*3.242,-1.128)
  q.pole(0,0,0,.456,.224,0x594638,M.STONE,.316,9)
  bush(q,0,.395,0,.48,1.276,0x66753e,R,l)
 }
 t.box(-.308,5.221,-2.546,1.226,.091,3.248,wood,M.PLANK)
 for(let s of pair){
  t.box(-.309,4.839,-2.546+s*1.039,.935,.678,.129,pewter,M.METAL)
  for(let j=0;j<3;j++)chair(t.sub(-.308+.89*s,-1.533-j*1.041,s*pi/2,h),l,black,pewter)
 }
 t.box(0,ceiling-.013,-2.564,.565,.052,1.181,0xffedc6,M.GLOW)
 t.box(-.121,5.621,-4.604,3.292,2.198,.244,0x47372d,M.PLANK)
 for(let j=0;j<4;j++){
  const y=4.673+.531*j
  t.box(-.121,y,-4.436,3.282,.075,.235,leather,M.PLANK)
  if(l===2)for(let i=0;i<21;i++){
   if(R()<.21)continue
   let ht=R.b(.213,.426)
   t.box(-1.657+.152*i,y+ht/2+.037,-4.421,.146,ht,.262,R.pick([white,cream,leather,pewter,blue]),M.FABRIC)
  }
 }
}
function returns(q,l){
 const s=q.sub(0,-D,pi/2),n=q.sub(W,0,-pi/2),b=q.sub(W,-D,pi)
 // Southwest side follows the driveway. The remaining three sides are
 // interpreted from the plan, the stepped roof and the position of the lifts.
 for(let [i,v] of [s,n,b].entries()){
  const w=i===2?W:D,service=i===0
  let cuts=i===0?[[1.25,4.108,F,2.632],[6.412,7.513,F,2.497]]:i===2?[[1.412,2.465,F,2.551]]:[]
  if(i!==2)for(let j=0;j<(service?4:3);j++){
   let x=service?10.012+j*4.715:3.956+j*6.302
   cuts.push([x,x+3.023,1.06,3.092])
  }
  const lower=openings(v,w,0,band,chalk,M.STUCCO,cuts)
  for(let a of lower){
   if(a.s>.7)pane(a,0,a.w,a.s,a.h,3,black,M.BLINDS,l,0,2.688,.054,0xccbfaa)
   else if(a.w>2){
    a.box(0,1.35,0,a.w,2.569,.13,0x87786a,M.METAL)
    for(let k=0;k<6;k++){
     a.box(0,.366+k*.409,.071,a.w,.392,.023,0xa0998a,M.METAL)
     if(l&&k===4)for(let j=0;j<5;j++)a.box((j-2)*.548,2.007,.089,.467,.177,.016,0x525756,M.GLASS)
    }
   }else{
    a.box(0,1.344,.001,a.w,a.h-a.s,.129,pewter,M.METAL)
    a.box(.395,1.227,.101,.18,.048,.11,steel,M.METAL)
    if(l)grille(a,0,.658,.082,.611,.346,0x766e63,l)
   }
  }
  let upper=[]
  for(let j=0;j<(i===2?2:i===0?5:3);j++){
   const x=i===2?1.362+5.349*j:i===0?1.236+5.598*j:2.702+j*7.491
   upper.push([x,x+3.331,4.826,6.699,.175])
  }
  for(const a of openings(v,w,band,top,white,M.STUCCO,upper))pane(a,0,a.w,a.s,a.h,3,black,M.WINDOW,l,0,0,.061,0x80a3af)
  v.box(w*.5,band-.05,.052,w,.132,.231,limestone,M.LIMESTONE)
  if(l){
   for(let x of [w*.23,w*.728]){
    v.box(x,3.468,.08,.265,.124,.214,bronze,M.METAL)
    v.box(x,3.399,.111,.245,.026,.164,0xffddbc,M.GLOW)
   }
   v.pole(w-.632,.071,.363,7.702,.058,steel,M.METAL)
   for(let j=0;j<5;j++)v.pole(w-.632,.078,1.214+1.4*j,.051,.072,pewter,M.METAL)
  }
 }
 for(let x of [0,split,W])q.box(x,band/2,-.003,.068,band,.21,chalk,M.STUCCO)
 q.box(.046,6.353,-.095,.162,3.415,.208,white,M.STUCCO)
 q.box(W/2,3.833,-D/2,W-.036,.099,D-.048,white,M.STUCCO)
 q.box(W/2,7.973,-D/2,W+.013,.205,D+.026,chalk,M.CONCRETE)
 for(let a of [q,q.sub(W,-D,pi)])a.box(W/2,8.076,-.029,W+.194,.137,.28,0xd3be9b,M.LIMESTONE)
 for(let a of [s,n])a.box(D/2,8.074,-.014,D-.228,.137,.258,0xd4c1a1,M.LIMESTONE)
}

function flat(b,l){
 const a=new Frame(b),R=rng(106)
 const rear=47.94,end=72.346,start=463.672,far=473.678
 const d=far-start,w=end-rear,h=11.377
 const f=new Frame(b,end,far,-pi/2)
 const cuts=[[.89,3.447,8.219,10.636],[3.708,5.105,8.968,10.623],[6.694,9.319,8.213,10.616]]
 for(let v of openings(f,d,8.028,h,chalk,M.STUCCO,cuts))pane(v,0,v.w,v.s,v.h,v.w>2?3:1,pewter,M.BLINDS,l,0,10.196,.06)
 f.box(d/2,11.241,.109,d+.229,.132,.442,white,M.STUCCO)
 f.box(d/2,11.403,.089,d+.354,.143,.507,cream,M.LIMESTONE)
 for(let v of [f.sub(0,-w,pi/2),f.sub(d,0,-pi/2)]){
  let c=[]
  for(let i=0;i<5;i++)c.push([1.091+4.703*i,4.13+4.703*i,8.985,10.633])
  for(let g of openings(v,w,8.012,h,chalk,M.STUCCO,c))pane(g,0,g.w,g.s,g.h,3,pewter,M.BLINDS,l,0,0,.059)
  v.box(w/2,11.366,-.061,w,.162,.34,white,M.STUCCO)
 }
 const back=f.sub(d,-w,pi)
 for(let v of openings(back,d,8.021,h,chalk,M.STUCCO,[[.53,2.06,8.976,10.698],[3.317,6.283,8.342,10.699],[7.628,9.236,8.964,10.688]]))pane(v,0,v.w,v.s,v.h,2,bronze,M.WINDOW,l)
 f.flat(d/2,h,-w/2,d,w,0xb3ada4,M.ROOF)
 a.box(56.836,9.74,474.452,10.182,3.292,1.674,white,M.STUCCO)
 a.box(56.836,11.415,474.454,10.401,.166,1.767,cream,M.LIMESTONE)
 // Sun deck facing Ramona. Wrap the low parapet around the corner.
 let v=front(b)
 for(let x of [.502,W-.502])v.box(x,8.533,-.388,.486,.989,.58,white,M.STUCCO)
 guard(v.sub(.739,-.338),W-1.478,8.12,l,.855)
 for(let s of pair)guard(v.sub(s<0?.48:W-.48,-5.611,pi/2),5.244,8.129,l,.858)
 a.box(56.063,11.849,467.469,6.713,.965,8.018,0xe5dfd5,M.STUCCO)
 a.box(56.063,12.332,467.469,6.797,.083,8.144,0xbcb5a9,M.METAL)
 a.box(70.388,11.834,466.988,2.388,.899,2.389,white,M.STUCCO)
 if(!l)return
 grille(new Frame(b,56.063,471.482),0,11.845,.012,5.928,.58,steel,l)
 for(let j=0;j<5;j++){
  let x=75.744,z=465.417+1.544*j
  if(j===2)continue
  a.box(x,8.296,z,.689,.455,.686,cream,M.STONE)
  bush(a,x,8.519,z,.461,R.b(.697,1.356),0x53613f,R,l)
 }
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const v=a.sub(61.138+1.186*i,465.579+1.577*j)
  v.box(0,11.543,0,1.166,.276,1.554,steel,M.METAL)
  v.beam([-.556,11.612,0],[.55,11.983,0],.073,1.502,0x43515d,M.GLASS)
 }
}

// Clip rotated, alternating pavers to the driveway. A single plane below
// the small joints keeps the courtyard solid at grazing camera angles.
function pave(b,l){
 const v=new Frame(b),r=rng(2006)
 const left=47.103,right=77.875,z0=Z-.044,z1=479.754
 v.flat((left+right)/2,F,(z0+z1)/2,right-left,z1-z0,0x71675a,M.CONCRETE)
 v.flat(78.86,F,471.132,.985*2,17.207,0xc3bbae,M.CONCRETE)
 v.flat(80.335,F,471.132,.98,17.207,0xcac1b2,M.CONCRETE)
 v.flat(80.314,F+.012,468.945,1.167,1.221,0x534234,M.SOIL)
 v.flat(77.684,F,469.065,.382,12.739,0xc5bfad,M.CONCRETE)
 v.flat(47.494,F,469.052,.797,12.852,0x8f8879,M.AGGREGATE)
 const size=1.269,angle=-.279,c=cos(angle),s=sin(angle)
 function clip(poly,k,value,dir){
  const p=[]
  for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length],aIn=(a[k]-value)*dir>=0,bIn=(b[k]-value)*dir>=0
   if(aIn)p.push(a)
   if(aIn!==bIn){
    let t=(value-a[k])/(b[k]-a[k])
    p.push([a[0]+(b[0]-a[0])*t,F+.006,a[2]+(b[2]-a[2])*t])
   }
  }
  return p
 }
 for(let j=-6;j<=6;j++)for(let i=-13;i<=13;i++){
  let poly=[]
  for(let [u,v]of [[-1,1],[1,1],[1,-1],[-1,-1]]){
   const x=(i+u*.494)*size,z=(j+v*.494)*size
   poly.push([62.316+x*c-z*s,F+.006,477.464+x*s+z*c])
  }
  for(let [k,bound,dir]of [[0,left,1],[0,right,-1],[2,z0,1],[2,z1,-1]])poly=clip(poly,k,bound,dir)
  let color=tint((j+i)&1?0xbbae95:0x72675c,r.b(.944,1.061))
  for(let t=1;t<poly.length-1;t++)b.tri(poly[0],poly[t],poly[t+1],color,M.AGGREGATE,[0,1,0])
 }
 // A short fixed mesh panel with the long leaf folded against the hall.
 for(let [f,w] of [[new Frame(b,77.147,462.707,-pi/2),.635],[new Frame(b,76.116,460.861),1.021]]){
  for(let u of [0,w])f.box(u,1.164,0,.056,2.07,.057,black,M.METAL)
  for(let y of [.234,2.16])f.box(w/2,y,0,w,.048,.059,black,M.METAL)
  if(l){
   for(let j=1;j*.124<w-.017;j++)f.box(j*.124,1.192,0,.012,1.945,.015,bronze,M.METAL)
   for(let j=0;j<13;j++)f.box(w/2,.377+j*.138,.009,w,.012,.016,bronze,M.METAL)
  }
 }
 if(!l)return
 v.flat(46.615,F+.008,470.664,1.142,10.21,0x6e503f,M.SOIL)
 for(let i=0;i<14;i++)bush(v,r.b(46.388,46.664),F,465.818+i*.711,r.b(.431,.662),r.b(.962,1.774),r.pick([0x576538,0x475d3e,0x687539]),r,l)
 for(let i=0;i<7;i++)bush(v,56.56+.457*cos(i*.894),F,461.35+.466*sin(i*.894),.193,r.b(.132,.344),0x547133,r,l)
 for(let i=0;i<15;i++)bush(v,57.451+1.311*i,F,r.b(480.077,480.352),r.b(.49,.703),r.b(.611,1.287),r.pick([0x476341,0x8b644e,0x91683d,0x577141]),r,l)
}
export function ramona820(b,r,l){
 const q=front(b)
 pave(b,l)
 veneer(q,l)
 lobby(q,l)
 upper(q,l)
 returns(q,l)
 flat(b,l)
}
