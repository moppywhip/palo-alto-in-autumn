// 181 Addison. The door is in the return along the garden. The street
// wall behind the redwood has just three windows. See the 2019 survey.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,hypot,tint} from './palette.js'
import {wood} from './porchFrame.js'
import {hipped,course,downspout} from './woodwork.js'
import {ogee} from './emersonWalkOgee.js'

const trim=0xeee7d4,stone=0x9e917d,ebony=0x35332b,cedar=0x8f5e44
const glass=0x72807c,iron=0x4b4e48,frame=0xa06246,shingles=0x70675f
const base=.823,ceiling=3.461,steps=-2.383

function principalDoor(q,l){
 // The glazed door and the tall sash immediately to its left have
 // matching dark frames. The two horizontal lights sit high above them.
 wood(q,0,1.111,.052,1.146,2.235,.112,frame)
 wood(q,0,1.054,.134,.952,2.111,.057,ebony)
 q.front(0,1.164,.169,.823,1.748,glass,M.WINDOW,[0,0,1,1])
 if(!l)return
 wood(q,0,2.223,.123,1.203,.062,.091,0xbf8260)
 wood(q,0,.027,.137,1.128,.052,.201,stone)
 for(let i=-1;i<=1;i++)wood(q,0,1.161+i*.433,.172,.844,.028,.023,ebony)
 for(let i of [-1,1])wood(q,i*.129,1.161,.172,.025,1.768,.023,ebony)
 q.box(.426,.982,.177,.071,.206,.048,0x745e41,M.METAL)
 q.ball(.426,.951,.235,.039,0xb9924d,M.METAL)
 if(l===2){
  for(let s of [-1,1])wood(q,s*.379,.164,.174,.024,.173,.017,0x594438)
  q.flat(0,.017,.58,.912,.544,0x725644,M.FABRIC)
 }
}

function fanlight(q,l){
 const walnut=0x875031
 wood(q,0,1.097,.061,1.247,2.227,.112,frame)
 wood(q,0,1.061,.121,1.019,2.133,.083,walnut)
 q.arch(0,1.587,.168,.791,.411,0x40352f,M.PLANK)
 q.arch(0,1.611,.173,.727,.364,glass,M.WINDOW)
 if(!l)return
 for(let a of [pi*.25,pi*.5,pi*.75])
  q.beam([0,1.611,.182],[.366*cos(a),1.611+.366*sin(a),.182],.022,.031,walnut,M.PLANK)
 for(let s of [-1,1])for(let [y,h] of [[.523,.792],[1.276,.428]]){
  q.front(.217*s,y,.166,.379,h,0x663927,M.PLANK)
  q.front(.217*s,y,.17,.344,h-.043,0xae7042,M.PLANK)
  wood(q,.217*s,y,.169,.31,h-.084,.024,walnut)
 }
 q.box(-.429,.919,.183,.073,.216,.047,0x6e5536,M.METAL)
 q.ball(-.427,.911,.238,.048,0xb68c51,M.METAL)
}

function stair(f,l,nav,o){
 const q=f.sub(steps,0),w=2.476,d=1.454
 if(nav){
  nav.rect(q,0,.755,w+.221,1.591,.045)
  nav.rect(f,-.681,.172,.847,.433,.044)
  return
 }
 const rise=(o.base-.142)/5,t=d/5
 for(let i=0;i<5;i++){
  const h=o.base-i*rise,z=.077+t*(i+.5)
  wood(q,0,(h+.061)/2,z,w,h-.079,t,0x9e9182)
  wood(q,0,h-.016,z+.018,w+.044,.042,t+.029,0xc5b6a2)
  if(l===2)q.front(0,h-.055,z+t*.5+.004,w-.003,.017,0x776a5b)
 }
 // One plain timber rail. The other side meets the low boarded return.
 const post=q.sub(-1.284,.048)
 for(let s of [0,1]){
  const h=base+.876-s*.582
  wood(post,0,.5*h,.039+s*1.388,.101,h,.094,0x8a765e)
 }
 post.beam([0,base+.861,-.04],[0,1.059,d+.066],.067,.109,0x806c59,M.PLANK)
 for(let j=1;j<9;j++)wood(post,0,base+.373-j*.063,.037+j*.154,.039,1.025,.046,0x967e67)
 wood(f,-.68,.775,.133,.844,1.391,.278,0xd9c6a0)
 wood(f,-.677,1.488,.139,.925,.074,.344,trim)
 if(l)course(f,-.68,.278,.84,.27,1.451,trim,l,.129)
}

function fan(f,l){
 if(!l)return
 const q=f.sub(-2.159,-.834,0,ceiling-.335)
 q.pole(0,0,.021,.26,.026,iron,M.METAL)
 q.ball(0,0,0,.112,0x514333,M.METAL,.07,.112)
 q.ball(0,-.078,0,.074,0xffdda4,M.GLASS,.054,.074)
 for(let i=0;i<5;i++){
  const a=q.sub(0,0,i*.4*pi+.113)
  wood(a,.321,-.016,.014,.474,.023,.103,0x60422e)
  if(l===2)wood(a,.121,0,0,.128,.028,.056,0x957456)
 }
}

function bay(q,l,nav,o){
 const corners=[[-1.747,-.006],[-.941,.558],[.941,.558],[1.747,-.006]]
 for(let j=0;j<3;j++){
  const [x,z]=corners[j],[X,Z]=corners[j+1]
  const a=q.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x)),w=hypot(X-x,Z-z)
  if(nav){nav.rect(a,0,-.042,w,.126,.032);continue}
  a.front(0,1.819,0,w,3.426,o.color,M.CLAP)
  a.front(0,.447,.009,w,.713,stone,M.CLAP)
  wood(a,0,.816,.037,w+.088,.089,.115,trim)
  wood(a,0,3.401,.049,w+.103,.199,.161,cedar)
  wood(a,0,3.532,.077,w+.133,.099,.207,trim)
  ogee(a,0,2.106,w-.203,1.868,l,j===1?'double':'single')
  if(l===2)for(let i=0;i<3;i++)wood(a,0,.233+.221*i,.021,w,.023,.033,0x86735d)
 }
 if(nav)return
 const top=corners.map(([x,z])=>q.p(x,3.589,z))
 q.b.quad(...top,shingles,M.ROOF,[0,1,0])
}

function skylight(q,rise,datum,l){
 const y=datum+.094,h=rise*.484
 for(let j of [-1,0,1]){
  const u=j*.421
  q.beam([u,y-h,.484],[u,y+h,-.484],j?.101:.069,j?.054:.818,j?iron:0x889393,j?M.METAL:M.GLASS)
 }
 for(let s of [-1,1]){
  q.box(0,y-h*s,.486*s,.911,.115,.073,iron,M.METAL)
  if(l===2)q.box(0,y-h*s+.061,.486*s,.912,.014,.079,0x95988e,M.METAL)
 }
}

function houseRoof(f,l){
 const wall=f.sub(-12.98,681.389,-pi/2)
 // The paired attic light and flared hip are on Emerson.
 wall.box(0,4.977,-.957,2.441,1.014,1.985,0xcdba9b,M.CLAP)
 for(let s of [-1,1])ogee(wall,s*.526,5.051,.904,.477,l,'plain')
 hipped(wall.sub(0,-1.177),2.965,2.958,5.616,6.248,shingles,cedar,l,.091)
 if(!l)return
 for(let s of [-1,1])wood(wall,s*1.188,4.984,.061,.091,.982,.121,trim)
 wood(wall,0,5.441,.085,2.452,.107,.126,cedar)
 // The three lights above the bay and one at each end show up as
 // small clusters of weak returns. The brick stack is on the west hip.
 for(let z of [679.423,681.398,683.373])
  skylight(f.sub(-19.526,z,pi/2),.569,7.088-2.111*.569,l)
 skylight(f.sub(-17.337,676.411,pi),.575,7.088-2.087*.575,l)
 skylight(f.sub(-17.375,686.478),.573,7.088-2.094*.573,l)
 const q=f.sub(-19.861,676.875)
 q.box(0,6.146,0,1.056,1.962,.598,0x994f38,M.BRICK)
 q.box(0,7.057,0,1.119,.156,.682,0xab6245,M.BRICK)
 q.box(0,7.17,0,1.172,.078,.705,0xb49981,M.CONCRETE)
 for(let s of [-1,1]){
  q.pole(.241*s,0,7.205,.251,.149,iron,M.IRON)
  q.pole(.241*s,0,7.451,.046,.179,0x36352e,M.METAL)
 }
}

function streetWalls(f,l,o){
 const addison=f.sub(-17.545,690.065,.00427)
 ogee(addison,-4.196,2.102,1.107,1.617,l)
 ogee(addison,-.613,2.537,1.689,.691,l)
 ogee(addison,3.816,2.102,1.107,1.617,l)
 // Read left to right as viewed from Emerson. The stained lower sash,
 // paired ogee, high horizontal glass and plain light are all different.
 const east=f.sub(-11.705,681.545,-pi*.5-.00176)
 for(let [x,y,w,h,p] of [[-6.774,2.591,1.201,.66,'round'],
  [-3.489,2.107,1.049,1.619,'stained'],[-.508,2.107,1.078,1.613,'double'],
  [3.571,2.618,1.739,.589,'stained'],[6.613,2.109,1.017,1.59,'plain']])
  ogee(east,x,y,w,h,l,p)
 const end=f.sub(-23.215,674.475,pi/2-.00343)
 ogee(end,0,2.134,1.041,1.513,l,'plain')
 const west=f.sub(-25.01,678.93,pi/2+.01003)
 ogee(west,-2.179,2.142,.925,1.543,l,'plain')
 if(!l)return
 for(let [q,w,y] of [[addison,11.735,3.517],[east,17.106,3.577],[west,5.98,3.398],[end,2.934,3.487]]){
  wood(q,0,y,.048,w,.216,.127,cedar)
  wood(q,0,y-.125,.037,w,.047,.138,tint(cedar,.757))
  course(q,0,.003,w,base+.066,y-.126,o.color,l,o.lap)
 }
 for(let [q,x,h] of [[addison,-5.624,3.45],[addison,5.551,3.67],[east,7.931,3.573],[west,2.829,3.422]])
  downspout(q,x,.019,h,0xa49984,l,.179)
}

function corner181({f,left,right,rear},o,l,nav){
 const world=new Frame(f.b)
 stair(f,l,nav,o)
 bay(world.sub(-25.012,679.527,pi/2+.01003),l,nav,o)
 if(nav)return
 principalDoor(rear.sub(-2.341,0,0,base),l)
 fanlight(right.sub(0,0,0,base),l)
 ogee(rear,-3.446,2.127,.787,1.622,l)
 ogee(rear,-1.097,2.616,1.193,.613,l,'round')
 ogee(left,0,2.616,1.026,.613,l,'round')
 fan(f,l)
 wood(f,0,3.414,.096,8.173,.229,.148,cedar)
 wood(f,-2.148,3.274,.119,3.927,.051,.151,0x754533)
 streetWalls(world,l,o)
 houseRoof(world,l)
}

export const addison181={
 color:0xe3d6b8,side:M.CLAP,trim:0xd9c9a8,shingles,base,ceiling,lap:.145,
 skirt:stone,sill:0xcebfa2,deck:0x918476,entranceEdge:1,
 inset:[-4.023,-.268,1.641],fenceGaps:[0,2],court:[-13.366,8.307,4.411,-17.027],
 sideLights:{0:false,2:false,3:false,4:false,5:false,6:false,7:false},
 detail:corner181
}
