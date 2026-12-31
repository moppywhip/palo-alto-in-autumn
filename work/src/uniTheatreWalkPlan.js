// Stanford Theatre, 221 and 227 University. Measure from the two fluted
// piers, with u increasing toward Ramona and depth away from University.
// Keep one exit grid for the lobby, poster gallery and auditorium.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {looking,browsing,talk} from './pose.js'
import {swingPair} from './doors.js'
import {house,houseGuests,inHouse,houseZone,toAuditorium} from './uniTheatreWalkHousePlan.js'
export {theatreHeight} from './uniTheatreWalkHousePlan.js'

const X=51.08,Z=-11.66,Y=.162
export const playhouse=b=>new Frame(b,X,Z,0,Y)
export const gallery=b=>playhouse(b).sub(7.61,0)
export const tapRecess={x:66.265,z:-11.46,half:1.08,door:.721,depth:.901}
export const entryDepth=4.02,entrySpan=1.93,entryAxes=[-2.075,0,2.075]
export const boxOffice=[[-.436,.103],[.436,.103],[.803,.445],[.803,1.835],
 [.472,2.132],[-.472,2.132],[-.803,1.835],[-.803,.445]]
export const passage=[17.83,20.39],rail=-1.679
export const galleryEnd=14.943,displayCases=[[5.556,3.247],[9.341,3.247]]
export const stageWall=24.612,rearRoom=26.812
export const candy={edge:1.578,near:6.236,far:15.159,pop:10.703,dress:[7.932,9.401,12.012,13.482]}
export const posts=[7.632,9.399,11.166,12.933],queue=.064
export const stairs={side:-1.446,bottom:10.696,top:16.389,rise:3.347,n:20}
export const palms=[[-3.158,4.84],[-3.166,9.855],[-3.19,22.854],[3.19,22.809]]
export const beams=[4.46,8.425,12.36,16.318]
export const lights221=[6.537,10.474,14.409],lights227=[3.711,8.112,12.511]
export const theatrePlace=(x,z)=>z<=house.z-house.cross&&inHouse(x,z)?houseZone.name:null
export const theatreLobby={
 name:'Stanford Theatre Lobby',grid:[39.75,-75.125,201,526,71,520],
 contains:(x,z)=>{
  if(inHouse(x,z))return true
  const u=x-X,d=Z-z
  return u>=-3.8&&u<3.8?d>=entryDepth-.021&&d<=stageWall:
   u>=3.8&&u<11.42&&d>=.921&&d<=rearRoom
 }
}

// Keep the street queue at the five surveyed spots, and the clerks and
// visitors on the correct side of each glazed case. The last digit controls
// clearance at a freestanding patron. Staff remain inside the furniture.
const cast=[
 [-.017,1.242,1.528,looking,26,.966,0x735340],
 [2.644,9.382,3.156,talk,31,.957,0x453326],
 [2.806,13.138,2.931,browsing,23,1.016,0xefe8d1],
 [1.187,8.317,-.068,browsing,33,.985,0x557762],
 [-2.503,6.673,3.083,looking,32,1.014,0x496782,.269],
 [-2.775,21.327,-3.038,browsing,29,.976,0x965f30,.253],
 [6.118,6.031,.016,browsing,22,.968,0xb7573c,.269],
 [10.183,12.045,-.078,looking,27,1.025,0x6b5457,.265],
 [7.983,25.635,-1.424,looking,35,.976,0x517476,.263]
]
export function theatreGuests(at){
 const f=playhouse(null)
 for(let [x,d,a,k,i,s,c]of cast)at(f,x,-d,a,k,i,s,c)
 houseGuests(at)
}

export function theatreWalls(g){
 const f=playhouse(null)
 const block=(L,R,D,T,pad=.023)=>g.rect(f,(L+R)/2,-(D+T)/2,R-L,T-D,pad)
 // The booth has a deep, straight back rather than a round footprint.
 const booth=boxOffice.flatMap(([u,d])=>[X+u,Z-d])
 g.poly(booth,.091)
 for(let s of [-1,1])g.rect(f,s*3.402,-1.965,.804,4.357,.046)
 for(let u of entryAxes)swingPair(f.sub(u,-entryDepth),0,g,entrySpan)
 block(-3.8,-3.562,4,stageWall)
 block(3.56,3.924,4,passage[0])
 block(3.56,3.924,passage[1],stageWall)
 toAuditorium(g)
 block(-3.8,stairs.side,stairs.bottom-.147,stairs.top+.224)
 block(-3.599,-3.104,17.776,19.743)
 for(let u of [stairs.side,1.513])g.rect(f,u,-stairs.top,.409,.482)
 for(let [u,d]of palms)g.post(f,u,-d,.318)
 block(candy.edge,3.8,candy.near,candy.far,.046)
 block(queue-.062,candy.edge,posts[0]-.029,8.61)
 block(queue-.044,queue+.044,posts[0],posts.at(-1),.033)
 for(let d of posts)g.post(f,queue,-d,.137)
 // The annex has a window on University. Enter from the lobby, passing
 // the narrow insert posters on the rail and turning by the transom.
 block(3.8,6.238,-.283,.991)
 block(8.982,11.42,-.283,.991)
 block(6.217,9.003,.794,1.029)
 block(3.8,4.111,.978,passage[0])
 block(11.193,11.42,.95,rearRoom)
 block(5.93,11.405,galleryEnd-.069,passage[0]+.094)
 block(3.8,4.046,passage[1],rearRoom)
 block(3.8,6.111,passage[1]-.094,passage[1]+.094)
 block(8.273,11.42,passage[1]-.094,passage[1]+.094)
 block(3.8,11.42,rearRoom,Z-house.z+.127)
 for(let [d,len]of displayCases)g.rect(f,7.61,-d,1.725,len,.042)
 for(let [u,d,,,,,,r]of cast)if(r)g.post(f,u,-d,r)
 // The papered old front at 233 also has a pocket in the facade.
 // Use the oblique glazed returns as the limits of the little stoop.
 const {x,z,half,door,depth}=tapRecess
 g.poly([62.5,-41.86,62.5,z,x-half,z,x-door,z-depth,x+door,z-depth,x+half,z,77.74,z,77.74,-41.86],.167)
}

function volume(name,u,half,start,depth,ceiling){
 return {name,x:X+u,z:Z-start,a:0,y:Y,half,depth,ceiling,lights:[]}
}
const hall=volume('Stanford Theatre',0,3.8,-2.84,Z-house.z+2.852,7.211)
const wing=volume('Stanford Theatre Gallery',7.61,3.807,.452,rearRoom-.282,4.678)
export const theatreZones=[hall,wing,houseZone]
function light(zone,u,d,h,r,p,c=0xffce8d,down=0){
 zone.lights.push([zone.x+u,Y+h,Z-d,r,p,c,down])
}
const lamp=(...v)=>light(hall,...v),galleryLight=(...v)=>light(wing,...v)
// Light falls from the metal canopy onto the ticket windows and down
// the staircase. Fixtures under the mezzanine have their own short reach.
for(let s of [-1,1]){
 lamp(s*1.561,-.634,3.054,3.062,.584,0xffdfb6,.866)
 lamp(s*2.202,1.725,2.878,3.121,.723,0xffd398,.954)
 lamp(s*3.215,8.426,3.114,3.027,.751,0xffb461)
 lamp(s*3.212,12.371,3.114,3.097,.779,0xffb461)
 lamp(s*1.792,17.08,2.78,3.166,.735,0xffd99b,.879)
 lamp(s*2.014,21.417,2.739,3.679,.594,0xffd79d,.598)
 lamp(s*1.47,24.13,2.083,2.38,.395,0xffbc77)
 for(let d of [.808,2.78,4.94])lamp(s*1.796,stageWall+d,2.746,2.872,.466,0xffdbad,.743)
}
lamp(0,1.13,2.361,2.048,.464)
for(let d of lights221)lamp(0,d,4.038,5.753,2.571,0xffd598)
lamp(1.981,candy.pop,1.577,2.244,.498,0xffac4f)
for(let d of candy.dress)lamp(1.474,d,.884,1.396,.143,0xffbd61,.27)
for(let d of lights227)galleryLight(0,d,3.054,5.869,2.273,0xffda9a)
galleryLight(-2.57,16.219,2.762,3.271,.961,0xffdfa1,.85)
galleryLight(-1.61,19.158,2.676,3.681,.959,0xffdfa1,.85)
galleryLight(2.151,19.158,2.676,3.681,.972,0xffdfa1,.85)
for(let u of [-1.67,1.67])galleryLight(u,23.476,3.097,4.844,1.874,0xffdda3)
