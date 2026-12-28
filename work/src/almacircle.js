// The two loops beside the station on the downtown end of the cut.
// Road and sidewalk share the same curved boundary. Keep these elevations
// in sync with passageAt and the slip road surfaces in geo/circle.js.
import {Frame,segment,up} from './mesh.js'
import {M,pi,TAU,sin,cos,max,min,smooth,rng,hypot,rail,tint} from './palette.js'
import {bush,tuft,greens} from './garden.js'
import {pic,textFit,sign} from './atlas.js'
export const flatStart=-133.58
const asphalt=0x56565e,tape=0xeeeade,granite=0xddd0ba,sand=0xc8bfac,soot=0x454843
const gold=0xdbad45,mark=0xe8e1ce
export function lip(x){
 return 7.622+2.951*smooth(-128.24,-129.96,x)
}
const center=-.123,west=-119.173,east=-103.688
export function approachGrade(x,z){
 const d=hypot(x-min(east,max(west,x)),z-center)
 if(d<=.82)return d<=.67?.153:.142
 const t=Math.abs(z)-lip(x)
 return t>=0?t<.185?.159:t>.882&&t<1.194?.152:.148:0
}
function plantedMedian(f){
 // A continuous stone rim with two bullnoses. No overlapping caps
 // in the two places where the original circular ends met the box.
 const b=f.b,seg=16
 let prev
 for(let i=0;i<=2*seg+2;i++){
  let right=i<=seg||i===2*seg+2,a=(i-(right?0:seg+1))*pi/seg+(right?-.5:.5)*pi
  if(i===2*seg+2)a=-.5*pi
  const x=right?east:west
  let point=(r,y)=>[x+r*cos(a),y,center+r*sin(a)]
  const node=[point(.82,.002),point(.82,.121),point(.803,.142),point(.67,.142),point(.67,.153)]
  if(prev){
   for(let j=0;j<4;j++){
    b.quad(prev[j],prev[j+1],node[j+1],node[j],j===3?0x735d3f:j===2?0xd9cebd:0xbab4a5,j===3?M.SOIL:M.CONCRETE)
   }
   b.tri([(west+east)*.5,.153,center],node[4],prev[4],0x776447,M.SOIL,up,[(west+east)*.5/2,center/2,node[4][0]/2,node[4][2]/2,prev[4][0]/2,prev[4][2]/2])
  }
  prev=node
 }
}
function edge(b,a,A,w,W,k,K,y,c,m,o=1,scale=3.68){
 b.quad([a,y,k],[A,y,K],[A,y,W],[a,y,w],c,m,up,[a/scale,-k/scale,A/scale,-W/scale],o)
}
function quad(b,x,X,z,Z,r,R,y,c,m,scale=3.68){
 if(z>r)edge(b,x,X,r,R,z,Z,y,c,m,1,scale)
 else edge(b,x,X,z,Z,r,R,y,c,m,1,scale)
}
function dotted(f,y,X,Z,x,z,width,c){
 let v=segment(f.b,X,Z,x,z)
 v.flat(0,y,0,v.len+.012,width,c,M.WHITELINE)
}
function lane(f,xx,c,w=.115){
 for(let j=0;j+2<xx.length;j+=2)dotted(f,.021,xx[j],xx[j+1],xx[j+2],xx[j+3],w,c)
}
function join(f){
 let b=f.b,n=84
 for(let j=0;j<n;j++){
  const x=flatStart+j*(-96-flatStart)/n,X=flatStart+(j+1)*(-96-flatStart)/n
  let z=lip(x),Z=lip(X)
  quad(b,x,X,-z,-Z,z,Z,.003,asphalt,M.ROAD,6.2)
  for(let s of [-1,1]){
   if(z<10.57||Z<10.57){
    quad(b,x,X,s*z,s*Z,s*10.583,s*10.583,.148,sand,M.CONCRETE,4.5)
    quad(b,x,X,s*z,s*Z,s*(z+.185),s*(Z+.185),.159,granite,M.STONE)
    b.quad([x,-.015,s*z],[X,-.015,s*Z],[X,.158,s*Z],[x,.158,s*z],0xa89e8c,M.CONCRETE,[0,0,-s],null,[.63,.63,1,1])
    if(x> -129.14)quad(b,x,X,s*(z+.882),s*(Z+.882),s*(z+1.194),s*(Z+1.194),.152,0xa87561,M.BRICKWALK,1.84)
   }
  }
 }
 // The short return that joins the through sidewalk to the two
 // curved upper roads. The tip carries a tapered refuge beyond it.
 for(let s of [-1,1]){
  let a=10.563*s,w=7.902*s
  b.quad([flatStart,.156,a],[flatStart,.156,w],[flatStart,-.037,w],[flatStart,-.037,a],0xb8aa8d,M.CONCRETE,[1,0,0])
  let c=f.sub(flatStart,9.23*s,-pi*.5)
  c.box(0,.109,0,2.657,.106,.163,0xbdb198,M.STONE)
  c.flat(0,.169,-.377,2.19,.566,0xe2b044,M.WHITELINE)
  lane(f,[-133.54,s*7.91,-129.32,s*5.626,-124.03,s*5.286,-116.184,s*5.141,-98.016,s*5.141],mark)
  for(let x of [-128.933,-124.387,-119.841,-115.295,-110.749,-106.203]){
   lane(f,[x,s*3.32,x+1.11,s*3.32],tape)
  }
 }
 // A low planted island on University in front of 125 and 135.
 plantedMedian(f)
 for(let s of [-1,1]){
  f.flat(-111.37,.02,s*.987-.121,15.721,.106,gold,M.WHITELINE)
  f.flat(-99.113,.017,.115*s,6.226,.097,gold,M.WHITELINE)
 }
}
function shrubs(f,l){
 const R=rng(101125)
 for(let j=0;j<38;j++){
  let x=-119.32+j*.43,r=R.b(.23,.461)
  if(Math.abs(x+114.24)<.41||Math.abs(x+107.95)<.377)continue
  bush(f,x,.153,R.b(-.373,.163),r,R.b(.38,.829),R.pick(greens),R,l)
 }
 for(let s of [-1,1]){
  for(let j=0;j<103;j++){
   let a=R.b(0,TAU),r=Math.sqrt(R()),x=-159.072+3.568*r*cos(a),z=s*(16.174+4.613*r*sin(a))
   if(x>-156.691&&z*s>19.5)continue
   if(j%4)tuft(f,x,.112,z,R.b(.238,.458),R.b(.278,.696),R.pick(greens),R)
   else bush(f,x,.112,z,R.b(.242,.555),R.b(.199,.588),R.pick(greens),R,l,j%12===0?0xe8b675:0)
  }
  for(let j=0;j<58;j++){
   let x=-144.276+R.b(-1.101,1.057),z=s*R.b(15.499,21.121)
   if(j%3)tuft(f,x,.126,z,R.b(.199,.398),R.b(.198,.551),R.pick(greens),R)
   else bush(f,x,.128,z,R.b(.311,.603),R.b(.471,.844),R.pick(greens),R,l)
  }
 }
}
const stopWord=()=>pic('stopline',206,122,(c,w,h)=>textFit(c,'STOP',w/2,h/2,w-9,h-10,'Narrow',600,'#fffcf5',4))
function loopDetail(f,s,l){
 let x=-150.332,z=s*16.496
 f.flat(x,.031,z,6.236,.341,tape,M.WHITELINE)
 f.sub(x,z+2.146*s,s<0?pi:0).flat(0,.031,0,3.435,2.386,mark,M.SIGN,stopWord())
 for(let y of [11.66,14.652]){
  f.flat(x,.018,y*s,6.364,.169,mark,M.WHITELINE)
 }
 let q=f.sub(-154.032,z+.249*s,s<0?pi:0)
 q.pole(0,0,.141,2.762,.033,rail,17)
 q.disk(0,2.456,.049,.45,.45,0xb0aaa5,17,8)
 q.disk(0,2.456,.053,.428,.428,tape,17,8)
 q.disk(0,2.456,.059,.399,.399,0xc11e21,1,8)
 sign(q,0,2.447,.065,.653,.264,'STOP',0xfdf8f1,'Narrow',700)
 for(let z of [11.81,14.791])f.flat(-136.07,.023,z*s,6.723,.195,tape,M.WHITELINE)
 for(let j=0;j<7;j++){
  let a=-129.87+j*1.229
  lane(f,[a,s*7.825,a+1.416,s*5.795],mark,.137)
 }
 for(let j=0;j<8;j++){
  let [u,w,v,d]=[[-134,10.871,-138,15.57],[-138,15.57,-139.322,19.613],[-139.322,19.613,-141.26,24.543],
   [-141.26,24.543,-143.696,27.952],[-143.696,27.952,-147.26,30.928],[-147.26,30.928,-151.61,33.26],
   [-151.61,33.26,-156.245,35.102],[-156.245,35.102,-162,36.394]][j]
  lane(f,[u,s*w,v,s*d],mark,.113)
 }
 if(l===2)for(let i=0;i<6;i++)q.disk(0,.342+.116*i,.036,.008,.008,0xcac3b5,19,5)
}
export function circleIslands(b,v,l){
 let f=new Frame(b)
 join(f)
 for(let s of [-1,1])loopDetail(f,s,l)
 if(l)shrubs(f,l)
}
export function circleFurniture(g){
 g.rect(new Frame(null,-111.431,-.123),0,0,15.121,1.221,.031)
 for(let s of [-1,1])g.disc(-154.032,16.745*s,.078)
}
