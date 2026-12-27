// University Avenue subway. The piers in the median and on both
// shoulders are separate from the wall behind the pedestrian galleries.
// The openings between them are why the headlights come through in pools.
import {M,pi,max,min,abs,ceil,round,cos,sin,atan2,smooth,hypot,mix,rng} from './palette.js'
import {Frame,up,unit,segment} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {subwayEast as east,subwayWest as west,subwayFloor as foot} from './stationPlan.js'
import {tuft,bush,greens} from './garden.js'
const ochre=0xdcae5c,white=0xe8e1d1,blade=0x52565a,pale=0xc6bba5,metal=0x90928c
const mullion=0x858783,cap=0xd1c7b5,streak=0x96867a,iron=0x494a48,gasket=0x3c3834
const red=0xa34537,cream=0xe9e0c8,ink=0x191f27,light=0xffeac1
export const subwayLip=7.902
const railLine=7.963,outerLine=10.54
const limitA=-296.861,limitB=-137.639
const centerPosts=[west+.293,-243.15,-237.029,-231.02,-225.921,-222.63,-219.555,-213.958,-210.86,-207.644,-201.13,-194.993,east-.293]
const walkPosts=[west+.293,-243.15,-237.029,-231.02,-225.921,-219.555,-213.958,-207.644,-201.13,-194.993,east-.293]
const standard=[-291.311,-264.04,-158.205]
const spanHeight=-.948,ceiling=-2.625
function cast(b,A,B,C,D,n,color=pale,ao=1){
 b.quad(A,B,C,D,color,M.CONCRETE,n,[3008,0,3010,2],ao)
}
function gallery(f,posts,z,middle,l){
 const b=f.b,d=middle?.698:.641
 const r=d*.5,h=middle?-1.549:-3.031
 const section=middle?.914:.831
 const pier=.34,bottom=middle?foot+.044:foot
 for(let j=0;j<posts.length;j++){
  const x=posts[j]
  // Cement foot and shallow expansion ring around the upright.
  f.box(x,.5*(bottom+spanHeight),z,section,spanHeight-bottom,d,0xb9ae9e,M.STUCCO)
  f.box(x,bottom+.126,z,section+.094,.275,d+.056,0x8a7b6c,M.STONE)
  f.box(x,bottom+.294,z,section+.055,.052,d+.049,0xccbea5,M.STONE)
  if(l>0)f.box(x,h-.033,z,section+.039,.087,d+.032,cap,M.STONE)
  if(!j)continue
  let start=posts[j-1]+section*.5,end=x-section*.5
  const t=middle?min(.614,(end-start)*.234):.343
  const crown=middle?.482:.298
  const sides=[[start,h],[start+t,h+crown],[(start+end)*.5,h+crown+.026],[end-t,h+crown],[end,h]]
  for(let j=1;j<sides.length;j++){
   let [x,y]=sides[j-1],[X,Y]=sides[j]
   if(l&&j===2&&end-start>4.1&&middle){
    const center=(start+end)*.5
    f.pipe([center,y+.031,z-.184],[center,y-.148,z-.184],.012,mullion,M.METAL)
   }
   // The clipped corners carry a narrow reveal. Leave the bottom of
   // each opening free down to the curb and the steel safety rail.
   for(let s of [-1,1]){
    let p=(a,h,k=0)=>[a,h,z+s*(r+k)]
    cast(b,p(x,y),p(X,Y),p(X,spanHeight+.151),p(x,spanHeight+.151),[0,0,s],0xbcb09e,[.851,.84,.742,.751])
    if(l)cast(b,p(x,y,.009),p(X,Y,.009),p(X,Y+.079,.009),p(x,y+.079,.009),[0,0,s],0xafa290)
   }
   cast(b,[x,y,z-r],[X,Y,z-r],[X,Y,z+r],[x,y,z+r],unit(Y-y,x-X,0),0xafa698,.77)
  }
 }
}
function headSign(side){
 return pic('underpass-approach-'+side,480,119,(c,w,h)=>{
  c.fillStyle='#252632';c.fillRect(0,0,w,h)
  c.fillStyle='#f3e8d6'
  for(let j=0;j<2;j++){
   const x=34+43*j
   c.fillRect(x-18,15,36,36)
   c.fillStyle='#23232e'
   c.fillRect(x-14,20,28,26)
   c.fillStyle='#f3e8d6'
   c.fillRect(x-10,23,20,10)
   for(let a of [-8,8])c.fillRect(x+a-2,37,4,4)
  }
  c.fillStyle='#df3028';c.beginPath();c.arc(127,34,20,0,2*pi);c.fill()
  textFit(c,side>0?'Northbound   /   Southbound':'Southbound   /   Northbound',290,33,265,27,'Sans',600,'#fffaf0')
  textFit(c,side>0?'Buses    /    Downtown':'Buses    /    Stanford',217,85,355,29,'Sans',610,'#ebe6d5')
  for(let y of [30,84])textFit(c,'↑',453,y+2,34,31,'Sans',650,'#fff8ed')
 })
}
function portal(b,d,l){
 const x=d<0?west:east,f=new Frame(b,x,0,-pi*d*.5)
 // Narrow transverse parapet with open pipe railing. A concrete cap
 // separates the shadow reveal from the road clearance plaques.
 f.box(0,-.489,-.012,21.071,1.198,.572,pale,M.STUCCO)
 f.box(0,.066,-.061,21.106,.344,.527,0xb6aa94,M.STONE)
 f.box(0,.282,-.054,21.143,.112,.672,cap,M.STONE)
 f.box(0,-1.067,.291,21.022,.029,.027,streak,M.METAL)
 f.box(0,-.897,.307,20.851,.072,.127,cap,M.STONE)
 railing(f,-10.316,10.316,-.022,()=>.334,1.064,l)
 for(let s of [-1,1]){
  let xc=9.265*s
  // The main red opening is continuous with the lower access ramp.
  f.box(xc,-1.878,.027,3.43,1.65,.534,pale,M.STUCCO)
  f.box(10.829*s,-2.643,-.034,.694,5.739,.831,pale,M.STUCCO)
  f.box(10.829*s,.327,-.025,.724,.177,.914,cap,M.STONE)
  for(let k of [-1,1]){
   const u=xc+k*1.272
   f.box(u,foot+1.482,.339,.207,2.964,.19,red,M.STUCCO)
   f.box(u,foot+.117,.359,.219,.24,.192,0x815d4c,M.STONE)
   f.beam([u-k*.032,foot+2.476,.336],[u-k*.41,foot+2.863,.336],.233,.186,red,M.STUCCO)
   const A=f.p(u-k*.111,foot+2.667,.317),B=f.p(u-k*.111,foot+2.961,.317),C=f.p(u-k*.344,foot+2.961,.317)
   b.tri(A,B,C,pale,M.STUCCO)
  }
  f.box(xc,foot+2.941,.326,2.671,.223,.182,red,M.STUCCO)
  f.box(xc,foot+3.311,.39,2.325,.614,.161,ink,M.METAL)
  f.front(xc,foot+3.311,.481,2.263,.568,white,M.SIGN,headSign(d))
  f.box(s*4.153,-.631,.336,1.349,.521,.088,ochre,M.METAL)
  sign(f,s*4.153,-.631,.394,1.29,.334,"14′ 6″",0x201d1b,'Narrow',680,3)
  if(!l)continue
  f.box(s*7.741,-3.591,.171,.091,3.679,.207,0x716456,M.METAL)
  for(const y of [-4.335,-2.511])f.box(s*7.741,y,.289,.147,.062,.08,0x928676,M.METAL)
 }
 f.box(0,-3.29,.087,.903,4.726,.735,0xb9ad99,M.STUCCO)
 f.box(0,-1.514,.487,.891,.432,.078,0xb7ac95,M.STONE)
 sign(f,.007,-1.524,.534,.73,.218,'1940',0x786e5f,'Serif',670,5)
 f.box(0,-4.844,.486,.62,.925,.083,blade,M.METAL)
 for(let j=0;j<4;j++)for(let s of [-1,1]){
  let v=-4.628-j*.196
  f.beam([0,v,.534],[s*.291,v+.136,.534],.088,.019,ochre)
 }
}
function railing(f,x,X,z,base,height,l){
 const n=round((X-x)/2.1336)
 for(let i=0;i<n;i++){
  const a=mix(x,X,i/n),b=mix(x,X,(i+1)/n),y=base(a),Y=base(b)
  // Seven feet between the square steel posts, a four inch cap, and
  // thirteen one-inch vertical bars on six-inch centers in each bay.
  f.beam([a,y+height,z],[b,Y+height,z],.1016,.1016,metal,M.METAL)
  f.beam([a,y+.065,z],[b,Y+.065,z],.075,.078,0x7b7e79,M.METAL)
  f.box(a,y+height/2,z,.1143,height,.1143,mullion,M.METAL)
  if(l)for(let j=1;j<14;j++)f.box(mix(a,b,j/14),mix(y,Y,j/14)+height*.5,z,.0254,height-.107,.0254,metal,M.METAL)
 }
 f.box(X,base(X)+height*.5,z,.1143,height,.1143,mullion,M.METAL)
}


// Tapered twin-arm lights with hanging shades also continue round the
// cloverleaf. The median lanterns sit on their own concrete footings.
export function lightStandard(f,x,z,y,l,head=6.38){
 const post=0x596157
 f.pole(x,z,y,.414,.219,0xc2b599,M.STONE,.19,8)
 f.pole(x,z,y+.365,head-.338,.159,post,M.METAL,.079,10)
 for(let v of [.378,.71,head-.406,head-.275,head-.143,head+.08]){
  const k=v<.8?.171:.093
  f.pole(x,z,y+v,.064,k+.026,post,M.METAL,k+.022)
 }
 f.pole(x,z,y+head+.137,.236,.093,post,M.METAL,.031)
 f.box(x,y+head-.38,z,.142,.151,3.975,post,M.METAL)
 for(let s of [-1,1]){
  const a=z+1.873*s,h=y+head
  f.beam([x,h-.769,z+s*.137],[x,h-.427,z+s*.815],.072,.061,post,M.METAL)
  f.pole(x,a,h-.833,.432,.039,post,M.METAL)
  f.pole(x,a,h-1.07,.252,.254,post,M.METAL,.091,12)
  f.pole(x,a,h-1.1,.047,.301,post,M.METAL,.299,16)
  f.pole(x,a,h-1.221,.125,.132,0xf4ddab,73,.185,12)
  if(l>0)f.pole(x,a,h-.902,.03,.181,0xa2a18a,M.METAL)
 }
}
function median(p,b,l){
 const f=new Frame(b),R=rng(1940)
 const yr=x=>p.y(p.at(x))+.169
 for(let j=1;j<=92;j++){
  const x=mix(limitA,limitB,(j-1)/92),X=mix(limitA,limitB,j/92)
  const y=yr(x),Y=yr(X),on=x<west||x>east
  const nx=unit(y-Y,X-x,0)
  for(let s of [-1,1]){
   const z=s*.884,Z=s*.709
   let A=[x,y,z],B=[X,Y,z],C=[X,Y,Z],D=[x,y,Z]
   cast(b,A,B,[X,Y-.174,z],[x,y-.174,z],[0,0,s],0xb9aa93,[.85,.857,.584,.58])
   cast(b,A,B,C,D,nx,0xc9bda7)
   cast(b,D,C,[X,Y-.027,Z],[x,y-.027,Z],[0,0,-s],0x856c5a)
  }
  const a=x+.478
  b.quad([x,y-.027,.71],[X,Y-.027,.71],[X,Y-.027,-.71],[x,y-.027,-.71],on?0x796249:0xa49882,on?M.SOIL:M.STONE,nx,[x*.5,0,X*.5,.7])
  if(l&&on&&x< -140.84&&standard.every(s=>abs(s-a)>1.273)){
   const r=R.b(.185,.357)
   if(j%2===1)bush(f,a,yr(a)-.029,R.b(-.145,.145),r,r*1.071,R.pick(greens),R,l)
   for(let i=0;i<3;i++){
    const x=a+R.b(-.351,.677)
    tuft(f,x,yr(x)-.038,R.b(-.449,.449),r,R.b(.173,.412),R.pick(greens),R)
   }
  }
 }
 for(const x of [limitA,limitB])f.pole(x,0,yr(x)-.169,.168,.881,pale,M.STONE,.879,18)
 for(const x of standard)lightStandard(f,x,0,yr(x)-.037,l)
}
export function subway(b,p,l){
 let f=new Frame(b)
 for(let d of [-1,1]){
  portal(b,d,l)
  const z=7.703*d
  gallery(f,walkPosts,z,false,l)
  const a=z+d*.323,c=10.55*d
  cast(b,[west,ceiling,a],[east,ceiling,a],[east,ceiling,c],[west,ceiling,c],[0,-1,0],0xcabea8,.836)
  // Glass shades and conduits recessed along the centre of the walk.
  f.box((west+east)*.5,ceiling-.023,9.539*d,east-west,.047,.06,metal,M.METAL)
  for(let x=west+1.256;x<east;x+=4.938){
   f.box(x,ceiling-.064,9.278*d,.938,.093,.278,gasket,M.METAL)
   f.box(x,ceiling-.121,9.278*d,.864,.058,.226,light,M.GLOW)
   if(l)for(let s of [-1,1])f.box(x+s*.417,ceiling-.132,9.278*d,.042,.076,.247,metal,M.METAL)
  }
  const level=x=>p.y(p.at(x))+.163
  for(let [x,X]of [[limitA,west-.188],[west+.382,east-.382],[east+.188,limitB]]){
   railing(f,x,X,d*railLine,level,1.014,l)
   if(x>west&&X<east)continue
   railing(f,x,X,d*outerLine,()=>.432,.918,l)
  }
 }
 gallery(f,centerPosts,0,true,l)
 median(p,b,l)
}
export function subwayBarriers(g){
 for(let s of [-1,1]){
  // On the ramps both sides of the upper fence are solid. Across the
  // rail/road deck the same coordinates are only solid at street level.
  for(let [a,b] of [[limitA,west],[west,east],[east,limitB]]){
   let level=a===west?-1:0
   g.wall(a,s*railLine,b,s*railLine,.063,level)
   if(s===1)g.wall(a,0,b,0,.827,level)
  }
 }
}
