// Every tread, driveway and walkway has the same dimensions in the
// pedestrian height lookup and in the mesh. Retain the continuous city
// footway between a driveway and its cut in the kerb.
import {M,pi,abs,tint,max,min} from './palette.js'
import {Frame,segment,bounds,inside} from './mesh.js'
import {specs} from './motors.js'
import {stone} from './palySouthShell.js'

const walk=0xbdb19c,red=0xb4795b,slate=0x989082
const on=(f,x,z)=>[(x-f.x)*f.u+(z-f.z)*f.v,(z-f.z)*f.u-(x-f.x)*f.v]
// A walk between a skewed house and a city sidewalk needs a different
// cut at each end. Keep its outside edge parallel to the sidewalk.
function paving(a,b,x,z,w,v,h,c,m,start,end){
 const q=segment(null,a,b,x,z),d=q.len
 const skew=t=>t==null?0:1/Math.tan(t-q.a)
 const from=skew(start),to=skew(end)
 const left=k=>-d*.5+from*k,right=k=>d*.5+to*k
 const ring=[]
 for(const [X,Z,k,W] of [[a,b,from,-w],[x,z,to,v]]){
  for(const u of [W/2,-W/2])ring.push(X+(q.u*k-q.v)*u,Z+(q.v*k+q.u)*u)
 }
 return {
  bounds:bounds(ring),grade:(x,z)=>inside(x,z,ring)?h:null,
  draw(b,l){
   b.poly([ring],h,c,m)
   if(!l||m!==M.CONCRETE)return
   const f=new Frame(b,q.x,q.z,q.a),n=Math.max(1,Math.round(d/(w<2?1.327:2.821)))
   for(let j=1;j<n;j++)f.flat(d*(j/n-.5),h+.003,0,.017,w+(v-w)*j/n,tint(c,.687))
   if(w>4.25&&v>4.25)f.flat(0,h+.0035,0,d,.017,tint(c,.745))
   if(l===2)for(const side of [-1,1]){
    const u=side*(w*.5-.042),v2=side*(v*.5-.042)
    const A=f.p(left(u),h+.003,u),B=f.p(right(v2),h+.003,v2)
    const edge=segment(b,A[0],A[2],B[0],B[2])
    edge.flat(0,h+.003,0,edge.len,.027,tint(c,1.063))
   }
  }
 }
}

function tread(f,w,start,end,h,c,m){
 const t=f.sub(0,(start+end)/2),d=end-start
 const ring=[]
 for(let x of [-w/2,w/2])for(let z of [-d/2,d/2]){
  const [X,,Z]=t.p(x,0,z)
  ring.push(X,Z)
 }
 return {
  bounds:bounds(ring),
  grade(x,z){
   const [u,v]=on(t,x,z)
   return abs(u)<=w/2+.001&&abs(v)<=d/2+.001?h:null
  },
  draw(b,l){
   const q=new Frame(b,t.x,t.z,t.a)
   q.box(0,(h+.085)/2,0,w,h-.085,d,c,m,31)
   if(l){
    q.box(0,h-.033,d*.5,w+.029,.066,.062,tint(c,1.068),m,29)
    q.front(0,h-.079,d*.5+.003,w,.018,tint(c,.684))
   }
  }
 }
}

class Yard{
 constructor(site){
  this.site=site;this.F=site.frames(null)
  this.floors=[];this.cuts=[];this.posts=[];this.cars=[];this.lamps=[]
 }
 entry(i,x,y,w,d,n,pathWidth=0,c=walk,m=M.CONCRETE,deck=null,to=null){
  const f=this.F[i].sub(x,0),run=.313
  this.floors.push(tread(deck?this.F[i].sub(deck[0],0):f,deck?deck[1]:w,-.017,d,y,c,m))
  for(let j=1;j<n;j++)this.floors.push(tread(f,w,d+(j-1)*run,d+j*run,y-(y-.139)*j/n,c,m))
  if(!pathWidth)return
  const [X,,Z]=f.p(0,0,d+run*(n-1))
  const [a,b,angle]=to||[X,1413.048,pi]
  this.floors.push(paving(X,Z,a,b,pathWidth,pathWidth,.142,m===M.BRICK?red:c,m===M.BRICK?M.BRICKWALK:m,f.a,angle))
 }
 path(x,z,X,Z,w,c=walk,m=M.CONCRETE,h=.142,v=w){
  this.floors.push(paving(x,z,X,Z,w,v,h,c,m))
 }
 drive(x,z,X,Z,w,v=w,angle=pi,ds=3.43,c=walk,m=M.CONCRETE){
  this.floors.push(paving(x,z,X,Z,w,v,.135,c,m,angle))
  this.cuts.push([x,z,w,angle,ds])
 }
 // Three of the concrete drives bend after clearing the house. Cut the
 // two lengths on the same cross section at the bend, including the
 // little paved area that opens out to the left at the back steps of 30.
 bentDrive(x,z,bendX,bendZ,X,Z,w,neck,v,c=walk,extra=0){
  const lane=(a,b,u,t,p,q)=>{
   const k=(t-b)/Math.hypot(u-a,t-b)
   this.floors.push(paving(a,b,u,t,p*k,q*k,.135,c,M.CONCRETE,pi,pi))
  }
  lane(x,z,bendX,bendZ,w,neck)
  lane(bendX-extra/2,bendZ,X,Z,neck+extra,v)
  this.cuts.push([x,z,w,pi,3.43])
 }
 post(i,x,z,r=.079){
  const [X,,Z]=this.F[i].p(x,0,z)
  this.posts.push([X,Z,r])
 }
 car(x,z,a,k,c,y=.135){this.cars.push([x,z,a,k,c,y])}
}

function lay(y){
 switch(y.site.id){
  case 49847:
   y.entry(0,1.074,.202,2.862,.782,1,1.605)
   for(const x of [-.29,2.456])y.post(0,x,.51)
   y.drive(-550.21,1413.038,-550.609,1443.22,4.876,5.713,pi,3.429,0x918c80)
   y.path(-550.154,1414.681,-550.735,1443.01,10.558,0x8a867e,M.ROAD,.13)
   break
  case 49846:
   y.entry(4,1.37,.291,1.354,1.325,1,1.181,walk,M.CONCRETE,[0,4.675])
   for(const x of [-2.22,.518,2.204])y.post(4,x,1.179)
   y.drive(-524.348,1413.04,-524.285,1438.65,3.411,4.519)
   break
  case 49845:
   y.entry(0,1.458,.274,1.297,1.164,1,1.139,walk,M.CONCRETE,[0,4.804])
   for(const x of [-2.242,.456,2.202])y.post(0,x,1.053)
   y.drive(-504.887,1413.04,-506.021,1438.341,3.267,4.851)
   break
  case 49843:
   y.entry(0,1.472,.316,1.343,1.323,1,1.219,red,M.BRICK,[0,4.708])
   for(const x of [-2.202,2.187])y.post(0,x,1.203)
   y.drive(-487.348,1413.04,-488.246,1435.346,3.09,4.126)
   break
  case 49836:
   y.entry(0,-.164,.326,1.389,1.523,2,1.185,slate,M.CONCRETE,[-1.749,5.493])
   for(const x of [-4.321,-1.222,.816])y.post(0,x,1.394)
   y.drive(-469.56,1413.042,-469.599,1438.308,3.543,5.03)
   break
  case 49834:
   y.entry(9,3.448,.316,1.502,1.342,1,1.237,red,M.BRICK,null,[-444.368,1425.826,pi/2+.1666])
   y.drive(-446.972,1441.309,-465.271,1443.191,4.648,7.432,-pi/2+.1666,3.31,0x9d9584)
   break
  case 49840:
   y.entry(0,-1.291,.746,1.581,1.501,4,0,0xada698,M.CONCRETE,[-.61,4.165])
   y.entry(4,.137,.746,1.671,.834,4)
   y.path(-418.746,1418.562,-418.705,1413.044,1.216,0xb67c60,M.BRICKWALK,.142)
   y.path(-418.705,1411.061,-418.705,1409.673,1.216,0xb67c60,M.BRICKWALK,.13)
   y.bentDrive(-409.083,1413.04,-409.13,1426.018,-410.973,1435.683,3.042,2.824,5.072,0x888477,2.259)
   break
  case 49917:
   y.entry(0,-1.671,.418,1.802,1.102,2,1.412,red,M.BRICK)
   y.bentDrive(-405.79,1413.04,-405.638,1424.671,-404.386,1438.313,3.185,3.104,4.612)
   break
  case 49933:
   y.entry(0,-3.573,.438,1.782,1.196,2,1.341,slate)
   y.entry(10,-1.144,.438,1.221,1.578,2,0,slate,M.CONCRETE,[0,3.753])
   for(const x of [-1.687,1.687])y.post(10,x,1.421,.086)
   y.drive(-381.455,1413.041,-381.155,1423.293,5.346,5.813,pi,3.428,0xb4ab98)
   break
  case 49865:
   y.entry(0,-.022,.438,1.773,1.075,2,1.271,red,M.BRICK)
   y.drive(-352.194,1413.04,-352.348,1422.682,4.239,5.421)
   break
  case 49899:
   y.entry(0,2.55,.349,1.947,1.37,2,1.146,walk)
   for(const x of [1.403,3.611])y.post(0,x,1.273,.154)
   y.drive(-316.726,1439.486,-305.129,1439.712,4.554,5.153,pi/2-.0107,3.31)
   break
  case 49935:
   y.entry(0,1.917,.383,1.543,.878,2,1.198,0xbca896,M.STONE)
   y.bentDrive(-291.815,1413.04,-291.855,1432.687,-289.943,1436.434,3.153,3.189,4.281)
   break
  case 49857:
   y.entry(7,-2.561,.298,1.551,1.114,1,1.259,red,M.BRICK,null,[-254.651,1430.885,-pi/2-.002])
   y.drive(-254.639,1436.577,-262.06,1436.531,3.36,3.848,-pi/2-.002,3.31)
   y.path(-266.474,1417.603,-266.496,1413.05,1.201,0xbe9168,M.BRICKWALK)
   break
  case 49856:
   y.entry(3,.048,.15,1.55,.752,1)
   y.entry(2,1.739,.207,1.562,.904,1)
   y.drive(-240.262,1435.681,-233.081,1435.76,3.345,4.912,pi/2+.0004,3.31,0xb87654,M.HERRINGBONE)
   break
  case 49916:
   y.entry(3,1.008,.365,1.503,.812,2,1.132,0xbd966e,M.AGGREGATE,null,[-434.308,1449.817,pi/2+.1566])
   y.drive(-434.275,1449.607,-425.483,1448.22,3.242,3.463,pi/2+.1566,3.31)
   break
  case 49898:
   y.entry(7,.839,.292,2.398,1.238,1,1.202,walk,M.CONCRETE,null,[-330.754,1456.519,-pi/2-.0088])
   for(const side of [-1,1])y.post(7,.839+1.114*side,1.136,.105)
   y.drive(-330.81,1450.189,-334.707,1450.207,4.221,4.782,-pi/2-.0088,3.31)
   break
  case 49918:
   y.entry(12,-.77,.338,1.761,.973,2,1.143,walk,M.CONCRETE,null,[-254.604,1454.19,-pi/2-.002])
   break
  case 66789:
   y.entry(3,.949,.209,1.271,1.327,1,1.121,0xbeb298,M.AGGREGATE,null,[-240.27,1453.417,pi/2+.0004])
   break
  case 49934:
   y.entry(3,.338,.456,2.715,1.316,2,1.251,walk,M.CONCRETE,null,[-316.534,1458.429,pi/2-.0059])
   for(const side of [-1,1])y.post(3,.338+side*1.281,1.171,.097)
   y.drive(-316.636,1447.879,-291.877,1446.158,3.141,2.954,pi/2-.0107,3.31)
   break
 }
}

export function withChurchillLot(site,decorate){
 const y=new Yard(site)
 lay(y)
 // Service entries are often visible beyond the side gates. Use the
 // door's frame and threshold height for both the slab and the walker.
 for(const [i,x] of site.serviceEntries)y.entry(i,x,site.base,1.419,.799,site.base>.289?2:1,0,stone)
 decorate?.(y)
 if(!y.floors.length&&!y.finish)return site
 const extent=y.floors.reduce(([x,z,X,Z],{bounds:[a,b,c,d]})=>
  [min(x,a),min(z,b),max(X,c),max(Z,d)],[Infinity,Infinity,-Infinity,-Infinity])
 if(!y.floors.length)extent.splice(0,4,y.F[0].x,y.F[0].z,y.F[0].x,y.F[0].z)
 return {...site,extent,
  grade(x,z){
   let top=null
   for(const p of y.floors){
    const [a,b,c,d]=p.bounds
    if(x<a||z<b||x>c||z>d)continue
    const h=p.grade(x,z)
    if(h!=null&&(top==null||h>top))top=h
   }
   return top
  },
  prepare(data,rec){
   site.prepare(data,rec)
   y.plant?.(data)
  },
  walls(g,rec){
   site.walls(g,rec)
   for(const [x,z,r] of y.posts)g.disc(x,z,r)
   for(const [x,z,w,a,ds] of y.cuts)
    g.drives.push({id:site.id,f:new Frame(null,x,z,a),drive:[0,0,w],ds})
   y.finish?.(null,0,g)
  },
  draw(b,rec,l){
   site.draw(b,rec,l)
   for(const p of y.floors)p.draw(b,l)
   y.finish?.(b,l)
  },
  extra(w){
   for(const [x,z] of y.lamps)w.light.add(x,z,5.165,.911)
   for(const [x,z,a,k,c,h] of y.cars){
    const [length,width]=specs[k]
    w.nav.rect(new Frame(null,x,z,a),0,0,length-.126,width-.057,.091)
    w.lotCars.push([x,z,a,k,c,h])
   }
  }
 }
}
