// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan, PorchDetail, FacadeDetail, RoofFit, HomeTree, RoofFace} from '../types/homes.js' */
// Emerson beyond Embarcadero. The front frame is fixed to the survey,
// including the footprint of an open porch. Local +z is the sidewalk.
import {M,pi,cos,sin,tint} from './palette.js'
import {wood,dividedLight,doorLight,squarePost} from './porchFrame.js'
import {hipped,downspout,sconce,course} from './woodwork.js'
import {chimney,cart} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {paint,specs} from './motors.js'
import {fallen} from './leaf.js'
import {spearFence,ivy} from './emersonWest.js'
import {vault} from './mission.js'
import {cycle} from './props.js'
import {picnic} from './parks.js'
import {bush,pots,tuft,gardenTree} from './garden.js'

const white=0xeae6d9,slate=0x5e6873,ink=0x213332,brick=0x8b4834

// The two distinct radial crowns are visible in the county orthophoto.
// Do not move the city's coast live oak on the curb around the corner.
/** @param {{t?:HomeTree[]}} data */
export function melvillePalms(data){
 if(!data.t)return
 const rear=data.t.find(p=>p[0]===-37.5&&p[1]===1086.5&&p[6]===0)
 if(rear)rear.splice(2,8,7,12.04,4.423,.815,0,0,[7,0,-3,3,8,6,6],'Phoenix')
 if(!data.t.some(p=>p[0]===-14.843&&p[1]===1114.367))
  data.t.push([-14.843,1114.367,7,10.49,3.895,.751,3,0,[7,-8,5,6,-4,3,4],'Phoenix'])
}

/** @satisfies {Record<number,HomePlan>} */
export const melvillePlans={
 50501:{base:.788,trim:white,side:M.SHAKE,color:0x71808b,shingles:0x635e55,
  ceiling:5.665,foundation:0x514744,skirt:0x46535b,deck:0x704839,step:[0,2.182,4,.305],
  treads:brick,stepMaterial:M.BRICK,walk:0xb9ad9b,panes:3,glass:0x728389,
  openSky:true,portico:true,inset:[-2.475,2.475,1.68],fit:porchPitch,
  sideLights:{3:false,7:false,9:false,10:false},driveMaterial:M.GRAVEL,
  parking(f){
   const q=gravelBay(f)
   return [[q.x,q.z,q.a,parked,paint[4],.142]]
  },detail:cathcart},
 50478:{base:.436,trim:white,color:0x87959c,side:M.CLAP,shingles:0x736555,ceiling:4.973,
  foundation:0x934b36,plinth:M.BRICK,deck:0x9c563f,treads:0x9d5642,stepMaterial:M.BRICK,
  entranceEdge:3,flushTrim:true,openSky:true,portico:true,inset:[-1.185,1.185,1.545],fit:ovalPitch,
  landing:1.57,step:[4.256,1.673,2,.323],walk:0xa65840,walkMaterial:M.BRICKWALK,
  sideLights:{1:false,5:false,7:false,8:false},detail:ovalDoor},
 50477:{base:.695,trim:0xf1eee4,color:0xe8e4d7,side:M.CLAP,shingles:0x655746,ceiling:2.724,
  foundation:0x915a44,plinth:M.BRICK,treads:0x97543d,stepMaterial:M.BRICK,
  landing:1.84,step:[1.29,1.974,4,.3],walk:0xaf6147,walkMaterial:M.BRICKWALK,
  fit:steepFront,detail:pairedDormers}
}

// The turnout curves across the gravel under the oaks. Keep the
// vehicle pose common to the world instance and the walkable scene.
const parked=2
/** @template {import('./mesh.js').Batch|null} T @param {Frame<T>} f */
function gravelBay(f){return f.sub(5.469,3.146,-pi/2+.108)}

// The laser fit joined the low portico to the second floor with a flat
// shelf. Trim the projecting bay away from the front pitch. Retain the
// two surveyed ridge axes and the unequal returns at each end.
/** @type {RoofFit} */
function porchPitch(row){
 const [x,z,points,planes,heights,edge]=row[10]
 /** @param {number[]} ids */
 const main=ids=>ids.filter(i=>i!==6&&i!==7&&i<24)
 /** @type {RoofFace[]} */
 const faces=planes.slice(0,6).map(([a,b,ring])=>[a,b,main(ring)])
 return [x,z,points.slice(0,72),faces,heights,main(edge)]
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} y @param {number} w @param {number} h @param {number} color */
function shutters(f,l,x,y,w,h,color,width=.424){
 for(const d of [-1,1]){
  const u=x+d*(w*.5+.117+width*.5)
  wood(f,u,y,.056,width,h,.058,color)
  if(!l)continue
  for(const s of [-1,1]){
   wood(f,u+s*(width*.5-.028),y,.094,.051,h,.048,tint(color,.862))
   wood(f,u,y+s*(h*.5-.048),.094,width-.083,.089,.05,color)
  }
  wood(f,u,y,.092,width-.084,.081,.051,color)
  if(l===2)for(let j=1;j<=16;j++)
   f.front(u,y+(j-8.5)*(h-.216)/16,.09,width-.117,.021,tint(color,.713),M.PLANK)
 }
}

/** @type {PorchDetail} */
function cathcart(frame,o,l,nav,r){
 const table=frame.f.sub(-4.42,5.32,.171),bikes=frame.f.sub(2.623,4.21,-1.282)
 if(nav){
  nav.rect(table,0,0,2.074,1.737,.038)
  nav.rect(bikes,0,0,1.681,.878,.049)
  const [length,width]=specs[parked]
  nav.rect(gravelBay(frame.f),0,0,length-.132,width-.072,.082)
  nav.rect(frame.f,9.713,-1.966,1.586,.824,.057)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame,B=o.base
 // Five upper lights in three groups. The central light looks out over
 // a low porch. The wider right wing steps back beside the driveway.
 /** @param {Frame} q @param {number} x @param {number} w @param {number} n */
 const upper=(q,x,w,n)=>{
  dividedLight(q,x,4.629,w,1.384,n,3,white,l,.031,0x77858b)
  shutters(q,l,x,4.623,w,1.539,slate)
 }
 const left=f.sub(-4.82,-2.051),right=f.sub(4.512,-1.677),wing=f.sub(7.764,-2.282)
 upper(rear,0,1.223,1)
 for(const q of [left,right]){
  upper(q,0,1.988,2)
  dividedLight(q,0,2.114,2.203,1.497,2,3,white,l,.036,0x8f9994)
 }
 for(const y of [2.166,4.634])dividedLight(wing,0,y,1.357,1.373,2,3,white,l,.038,0x858c8a)
 doorLight(rear,0,B,0x4c352a,white,l,3,.041)
 for(let s of [-1,1]){
  dividedLight(rear,s*1.619,2.102,.928,1.51,1,3,white,l,.042,0x697b80)
  squarePost(f,2.169*s,-.109,B,3.137,.257,white,l)
  const q=f.sub(s*2.216,-.837)
  wood(q,0,1.038,0,.471,.562,1.686,0x40494e)
  wood(q,0,1.338,0,.504,.062,1.749,white)
 }
 hipped(f.sub(0,-.948),5.398,2.719,3.239,3.817,0x7a7367,white,l,.285)
 wood(f,0,3.062,-.063,4.791,.187,.181,white)
 chimney(f.sub(.257,-7.318),l,.658,.529,6.797,8.19,0x98563c)
 if(!l)return
 // Dress the narrow edge of the porch and the engraved number post.
 for(let i=0;i<4;i++)sign(f,2.169,2.491-i*.191,.024,.114,.143,'1215'[i],0x353633,'Serif',650,0)
 for(let i=-6;i<=6;i++)wood(f,i*.386,3.093,.137,.063,.088,.554,tint(white,.902))
 for(const [x,z,h] of [[-7.389,-1.988,5.429],[6.732,-1.603,5.536],[8.686,-2.179,5.426]]){
  wood(f,x,h*.5+.31,z,.115,h-.572,.084,white)
  downspout(f,x+.014,z+.127,h,0xb0b7b6,l)
 }
 sconce(rear,-.847,2.548,.161,l)
 for(const s of [-1,1]){
  pots(f,1.668*s,.456,r,l,.848,s<0?0xbf6941:0xe7ce94)
  for(let j=0;j<3;j++)bush(f,s*(2.856+.646*j),.148,-.461+r.b(-.236,.27),.528,
   r.b(.468,.773),r.pick([0x455b38,0x63793c,0x5c713c]),r,l)
 }
 // No second curb cut. A broad gravel turnout bends back from the
 // drive between the live oaks to a parking space by the house.
 const edge=[[3.769,-.573],[6.28,-.238],[7.67,.271],[8.377,-1.88],[10.416,-2.09],
  [12.522,-.711],[12.81,8.417],[11.203,9.593],[7.477,9.559],[6.73,9.36],
  [5.427,8.84],[3.813,8.108],[3.545,6.081],[3.927,3.401],[3.783,1.47]]
 f.b.poly([edge.flatMap(([u,v])=>{
  const [X,,Z]=f.p(u,0,v)
  return [X,Z]
 })],.141,0x927a60,M.GRAVEL)
 // Minor scuffing through the leaves where the tires track through.
 const parking=gravelBay(f)
 for(const s of [-1,1])parking.flat(-1.076,.144,s*.791,4.67,.279,0x917354,M.GRAVEL)
 if(l===2)for(let j=0;j<215;j++){
  const u=r.b(4.06,11.996),v=r.b(.451,7.842)
  if(Math.abs(u-5.467)<1.214&&v<5.717&&r()<.859)continue
  const [X,,Z]=f.p(u,0,v)
  fallen(f.b,X,.149,Z,3,r,0xa47938,r.b(.061,.138),false)
 }
 ivy(f,-6.31,1.613,2.223,l,r)
 for(let j=0;j<7;j++){
  const x=-8.219+r.b(-.267,.45),z=.6+j*1.01
  bush(f,x,.14,z,r.b(.788,1.333),r.b(1.282,2.718),0x475f36,r,l)
 }
 for(let j=0;j<8;j++)tuft(f,-2.483+r.b(-.704,.199),.137,5.937+j*.474,.399,r.b(.268,.603),0x5c7a35,r)
 picnic(table.sub(0,0,0,.135),l)
 cycle(bikes.sub(-.08,-.291,.079),l,0x2b3435)
 cycle(bikes.sub(.15,.207,-.07),l,0x8f5537)
 for(let i=0;i<2;i++)cart(f.sub(9.356+i*.759,-1.944,.066-.15*i),l,i?0x2e5468:0x41443f)
}

// Maple and cedar crowns hide the joints between these roofs in the
// orthophoto. Their cross sections are clear in the ground-normalized
// returns. Keep the measured back faces and the two different eaves.
/** @type {RoofFit} */
function ovalPitch(row){
 const [x,z,V,planes,H,edge]=row[10]
 /** @param {number[]} ids */
 const main=ids=>ids.filter(id=>id!==3&&id!==4)
 /** @type {RoofFace[]} */
 const faces=planes.map(([a,b,ring])=>[a,b,main(ring)])
 return [x,z,V,faces,H,main(edge)]
}
/** @type {RoofFit} */
function steepFront(row){
 const [x,z,V,planes,H,edge]=row[10]
 const v=V.slice(),h=H.slice()
 // The scan split the same slope into a short valley and two thin
 // horizontal shelves. Only the far pitch and rear wings survive here.
 const back=planes.filter((_,i)=>![0,1,2,7,9,10,13,18].includes(i))
 const slope=(v[104]-2782)/(v[88]-v[103])
 for(const i of [29,30])v[i*3+2]=2782
 const eave=Math.round(2782+slope*320)
 // Keep the pitched roof and all three layers of the eave out of the
 // fanlight. The notch sits under the separate projecting gable.
 const center=(v[87]+v[90])/2+1290,half=1245
 const start=v.length/3
 for(const [dx,d] of [[-half,0],[-half,1250],[half,1250],[half,0]]){
  const z=Math.round((v[88]+v[91])/2)-d
  v.push(center+dx,z,Math.round(2782+(v[88]-z)*slope))
 }
 const lip=[29,start,start+1,start+2,start+3,30]
 h[0]=[eave,50342,eave,50343,3516,69264,3516,69265,eave]
 h[1]=[eave,...H[1].slice(H[1].indexOf(45943))]
 h[15]=H[15].slice(0,H[15].indexOf(38429))
 return [x,z,v,[[0,-Math.round(slope*1000),[34,...lip,35]],...back],h,
  [...lip,...edge.slice(edge.indexOf(35),edge.indexOf(34)+1)]]
}

// A pitched hood open at the back. On a dormer it dives into the main
// roof. On the entry the arch below is open all the way to the door.
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} eave @param {number} peak @param {number} d @param {number} body @param {number} trim @param {number} tiles */
export function hood(q,l,w,eave,peak,d,body,trim,tiles){
 const half=w*.5
 const R=q.p(0,peak,.176),end=q.p(0,peak,-d)
 const a=q.p(-half,eave,0),b=q.p(half,eave,0)
 q.b.tri(a,b,q.p(0,peak-.054,0),body,M.CLAP)
 for(let s of [-1,1]){
  const x=s*(half+.135),y=eave-.067
  const front=q.p(x,y,.176),back=q.p(x,y,-d)
  const u=(d+.176)/2.737,v=Math.hypot(x,peak-y)/2.737
  if(s>0)q.b.quad(front,back,end,R,tiles,M.ROOF,null,[0,0,u,v])
  else q.b.quad(R,end,back,front,tiles,M.ROOF,null,[0,v,u,0])
  q.beam([0,peak-.052,.161],[x,y-.054,.161],.129,.128,trim,M.PLANK)
  wood(q,x,y-.032,(.176-d)*.5,.117,.143,d+.176,trim)
  if(l){
   q.beam([0,peak-.148,.093],[s*half,eave-.177,.093],.042,.062,tint(trim,.86),M.PLANK)
   q.beam([0,peak+.012,.19],[x,y+.012,.19],.039,.131,tint(tiles,.747),M.METAL)
  }
 }
 wood(q,0,eave-.01,.049,w+.042,.105,.147,trim)
 q.beam([0,peak+.02,.195],[0,peak+.02,-d],.124,.072,tint(tiles,1.069),M.ROOF)
}

/** @param {Frame} q @param {Detail} l @param {number} w @param {number} h */
function glassOval(q,l,w,h){
 const n=l===2?32:16
 /** @param {number} a @param {number} z */
 const p=(a,z)=>q.p(w*cos(a),h*sin(a),z)
 for(let i=0;i<n;i++){
  const a=2*pi*i/n,b=2*pi*(i+1)/n
  q.b.tri(q.p(0,0,.041),p(a,.041),p(b,.041),0x667a7f,M.WINDOW)
  if(l)q.b.quad(p(a,.032),p(b,.032),p(b,.107),p(a,.107),tint(white,.786),M.PLANK)
 }
 q.ring(0,0,.112,w,h,.071,white,M.PLANK,n,0,2*pi)
 if(!l)return
 q.ring(0,0,.091,w+.069,h+.069,.035,0xd1ccc1,M.PLANK,n,0,2*pi)
 wood(q,0,0,.059,w*2,.028,.031,white)
 wood(q,0,0,.06,.026,2*h,.029,white)
}

/** @param {Frame} f @param {Detail} l @param {number} w @param {number} z @param {number} b @param {number} h @param {number} rad */
function entranceColumns(f,l,w,z,b,h,rad){
 for(const s of [-1,1]){
  const x=w*s*.5
  f.pole(x,z,b,h-b,rad,white,M.PLANK,rad*.857,l===2?17:8)
  for(const y of [b+.052,h-.052])wood(f,x,y,z,rad*2.76,.104,rad*2.76,white)
  if(l)for(const y of [b+.139,b+.194,h-.118,h-.183])
   f.pole(x,z,y-.024,.048,rad*1.23,white,M.PLANK,rad*1.16,12)
 }
}

// A glazed semi-ellipse cut into the wall, with one centre hub and
// six tapered panes. Model the reveal as well as the leading so the
// transom remains part of the entry from oblique angles.
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} h @param {number} c */
function halfLight(q,l,w,h,c){
 const n=l===2?24:12
 /** @param {number} a */
 const arc=a=>q.p(w*cos(a),h*sin(a),.039)
 for(let j=0;j<n;j++)
  q.b.tri(q.p(0,0,.039),arc(pi*j/n),arc(pi*(j+1)/n),0x5b6868,M.WINDOW)
 q.ring(0,0,.063,w,h,.057,c,M.PLANK,n)
 wood(q,0,-.025,.027,w*2+.123,.067,.121,c)
 if(!l)return
 for(let j=1;j<6;j++){
  const a=j*pi/6
  q.beam([0,0,.068],[w*cos(a),h*sin(a),.068],.023,.032,c,M.PLANK)
 }
 q.ring(0,0,.088,w*.259,h*.264,.031,c,M.PLANK,12)
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} B @param {number} color @param {number} c */
export function panelDoor(f,l,x,B,color,c){
 doorLight(f,x,B,color,c,l,0,.044)
 if(!l)return
 const q=f.sub(x,.195,0,B)
 for(let s of [-1,1])for(const [y,h] of [[.458,.526],[1.098,.526],[1.731,.447]]){
  const u=s*.213
  q.front(u,y,.008,.332,h,tint(color,.791),M.PLANK)
  if(l===2){
   wood(q,u,y,.013,.26,h-.077,.034,tint(color,1.06))
   for(let t of [-1,1]){
    wood(q,u+t*.159,y,.014,.025,h,.021,tint(color,.949))
    wood(q,u,y+t*(h/2-.014),.013,.301,.026,.032,tint(color,1.092))
   }
  }
 }
}

// The projecting canopy over the blue house is curved across its entire
// depth. The copper skin and soffit meet at the front bead.
/** @param {Frame} q @param {Detail} l @param {number} tiles */
function barrel(q,l,tiles){
 const n=l===2?30:14
 /** @param {number} i @param {number} d @param {number} z */
 const p=(i,d,z)=>q.p((.859+d)*cos(pi*i/n),2.728+(.451+d)*sin(pi*i/n),z)
 for(let i=0;i<n;i++){
  const a=i+1
  q.b.quad(p(a,0,.109),p(a,0,-1.442),p(i,0,-1.442),p(i,0,.109),0xd1cbbc,M.PLANK)
  q.b.quad(p(i,.129,.109),p(i,.129,-1.442),p(a,.129,-1.442),p(a,.129,.109),tiles,M.METAL)
 }
 q.ring(0,2.728,.11,.859,.451,.13,white,M.PLANK,n)
 if(l){
  q.ring(0,2.728,.129,.873,.465,.029,0xd1c8b6,M.PLANK,n)
  q.ring(0,2.728,.118,.97,.562,.031,0x68605b,M.METAL,n)
 }
}

/** @type {PorchDetail} */
function ovalDoor(frame,o,l,nav,r){
 // A broad lawn bounded by pickets. The gate posts flare out slightly
 // from the line of the fence and the curved gate opens into the garden.
 const fence=8.94
 spearFence(frame.f,-8.168,-1.239,fence,1.009,white,l,nav)
 spearFence(frame.f,1.239,7.875,fence,1.009,white,l,nav)
 if(nav)for(const s of [-1,1])
  nav.rect(frame.f.sub(s*1.149,fence),s*.038,-.521,.17,1.128,.034)
 if(!('rear' in frame))return
 for(const s of [-1,1]){
  const q=frame.f.sub(s*1.149,fence)
  squarePost(q,0,0,.12,1.344,.176,white,l)
  if(l){
   const g=q.sub(0,0,-pi/2)
   wood(g,.517,.328,0,1.091,.089,.052,white)
   for(let j=0;j<7;j++){
    const rise=.95+.177*cos(j*pi/6),x=.151*j+.099
    wood(g,x,(rise+.162)*.5,.023,.068,rise-.162,.043,white)
    if(j)g.beam([x-.151,.859+.177*cos((j-1)*pi/6),0],[x,rise-.091,0],.068,.063,white,M.PLANK)
   }
  }
 }
 const {f,rear}=frame
 const wall=f.sub(0,-1.57),B=o.base
 for(const [x,W]of [[-4.255,6.128],[3.892,5.407]]){
  course(wall,x,.034,W-.021,B+.089,4.947,o.color,l,.155)
  wood(wall,x+Math.sign(x)*(W/2-.055),2.671,.063,.105,4.694,.112,white)
 }
 for(let s of [-1,1]){
  const x=s*3.746
  dividedLight(wall,x,4.137,.974,1.186,1,-3,white,l,.089,0x718285)
  shutters(wall,l,x,4.139,.974,1.329,ink,.393)
  dividedLight(wall,x,1.62,.967,1.694,1,-3,white,l,.094,0x879498)
  shutters(wall,l,x,1.626,.967,1.779,ink,.392)
 }
 const side=f.sub(7.507,-3.446)
 dividedLight(side,0,1.67,.903,1.319,1,-3,white,l)
 shutters(side,l,0,1.67,.903,1.432,ink,.303)
 glassOval(rear.sub(0,0,0,4.214),l,.274,.371)
 panelDoor(rear,l,0,B,0x63291f,white)
 halfLight(rear.sub(0,.133,0,2.712),l,.609,.339,white)
 const front=f.sub(0,-.179)
 entranceColumns(front,l,1.722,-.067,B,2.711,.111)
 entranceColumns(front,l,1.887,-1.136,B,2.711,.105)
 for(let s of [-1,1]){
  wood(front,s*.897,2.694,-.651,.297,.158,1.38,white)
  wood(front,s*.889,2.746,-.052,.506,.075,.483,white)
 }
 barrel(front,l,0x63564a)
 if(!l)return
 for(let s of [-1,1]){
  downspout(wall,s<0?-7.266:6.538,.143,4.694,0xd9dad6,l)
  sconce(rear,s*.747,2.133,.181,l)
  for(let j=0;j<3;j++)bush(f,s*(1.683+.628*j),.136,-.536,.476,r.b(.86,1.17),0x3f562b,r,l)
  ivy(f,s*4.44,-.795,2.771,l,r)
  ivy(f,s*4.41,8.335,5.712,l,r,0x3e592b)
 }
 bush(f,-5.723,.138,-.289,1.062,1.96,0x2d4d30,r,l)
 bush(f,5.966,.136,.185,.837,1.649,0x405721,r,l)
}

/** @type {FacadeDetail} */
function pairedDormers(frame,o,l,nav,r){
 const c=o.trim,B=o.base
 const fence=6.26,south=-14.47
 spearFence(frame.f,south,.076,fence,.972,c,l,nav)
 spearFence(frame.f.sub(south,fence,-pi/2),0,9.274,0,.972,c,l,nav)
 spearFence(frame.f,2.489,8.172,fence,.972,c,l,nav)
 if(nav){
  nav.rect(frame.f.sub(1.29,1.84),0,-.886,2.724,1.851,.043)
  nav.post(frame.f,-1.424,3.877,.144)
  return
 }
 if(!('w' in frame))return
 const {f}=frame,porch=f.sub(1.29,1.84)
 // Two distinct peaks in the scan, spaced 7.84 m apart. Their faces
 // begin on the front slope, well back from the lip of the eave.
 for(const [x,dz] of [[-3.34,-1.281],[4.5,-1.328]]){
  const q=f.sub(x,dz)
  wood(q,0,4.745,-1.507,2.595,1.932,3.014,o.color)
  hood(q,l,2.605,5.748,6.674,3.573,o.color,c,o.shingles)
  dividedLight(q,0,4.691,.957,1.48,1,-3,c,l,.047,0x67767c)
  shutters(q,l,0,4.69,.957,1.574,ink,.41)
  if(l)course(q,0,.012,2.587,3.943,5.612,o.color,l,.128)
 }
 chimney(f.sub(-.286,-3.718),l,.703,.676,5.586,8.712,0xa75e42)
 const bay=f.sub(-3.404,.427)
 wood(bay,0,1.682,-.237,3.795,1.813,.491,o.color)
 dividedLight(bay,0,1.694,3.33,1.413,3,-3,c,l,.074,0x829094)
 shutters(bay,l,0,1.69,3.33,1.612,ink,.387)
 wood(bay,0,.852,.045,4.029,.109,.233,c)
 wood(bay,0,2.564,.038,4.014,.088,.268,c)
 dividedLight(f,4.669,1.656,1.307,1.593,1,-3,c,l,.05,0x798482)
 shutters(f,l,4.669,1.663,1.307,1.717,ink,.485)
 // A deep round-headed porch with a fan above the white door.
 porch.box(0,B*.5,-.887,2.779,B,1.883,brick,M.BRICK)
 porch.box(0,B+.013,-.891,2.831,.068,1.906,0x9e6149,M.BRICKWALK)
 entranceColumns(porch,l,2.394,-.153,B,3.095,.102)
 for(let s of [-1,1]){
  wood(porch,s*1.209,3.039,-.914,.242,.193,1.955,c)
  wood(porch,s*1.24,1.748,-1.753,.159,2.557,.186,c)
 }
 vault(porch,0,3.054,.074,2.587,.466,2.06,c,l?22:9,.363)
 porch.ring(0,3.049,.086,1.299,.36,.058,c,M.PLANK,l?24:9)
 hood(porch,l,2.81,3.535,4.288,4.227,c,c,o.shingles)
 panelDoor(f,l,1.29,B+.046,0xe4e4dc,c)
 halfLight(f.sub(1.29,.088,0,3.043),l,.896,.314,c)
 for(let s of [-1,1])dividedLight(f,1.29+s*.891,1.823,.293,1.872,1,-2,c,l,.08,0x585f59)
 if(!l)return
 for(const x of [-6.483,6.473])downspout(f,x,.133,2.724,0xe1dfd6,l)
 for(let j=0;j<8;j++)bush(f,-12.828,.137,-.37+j*.766,.757,r.b(1.28,1.794),0x37522b,r,l)
 for(const x of [-1.027,3.584])bush(f,x,.137,1.239,.777,1.832,0x3f5834,r,l)
 for(let j=0;j<9;j++)bush(f,-6.174+j*.557,.149,1.311+r.b(-.092,.167),.353,
  r.b(.408,.857),0x476326,r,l,j%3?0:0xcad383)
 gardenTree(f,-1.424,3.877,4.342,1.53,0x975325,50477,l,0,true)
 for(let x=-12.191;x<-.123;x+=.376){
  bush(f,x,.13,5.71,.531,r.b(.78,1.361),r.pick([0x354d2c,0x486036,0x536b39]),r,l)
  bush(f,x,.14,6.682,.39,r.b(.332,.674),r.pick([0x7c352e,0x953f22,0x72372a]),r,l)
  if(l===2&&r()<.5)tuft(f,x,.138,6.759,.413,.295,0x7a8a47,r)
 }
}
