// Bryant at Lowell. RoadEdge supplies both triangular kerbs. The short
// central post is offset from the street centre in the 3DEP returns.
import {oregonCorner} from './oregonCorner.js'
import {pic,textFit} from './atlas.js'
import {Frame} from './mesh.js'
import {hydrant} from './furnish.js'
import {stopPost,stopWord} from './junctions.js'
import {M,pi,cos,sin} from './palette.js'

const postX=170.68,postZ=1695.72

function lowellPost(b,record,level){
 const q=new Frame(b,postX,postZ)
 const steel=0x72736c,yellow=0xe3aa30,white=0xeee8db
 q.pole(0,0,.012,1.053,.106,yellow,M.METAL,.106,level?14:7)
 if(!level)return
 q.pole(0,0,.007,.029,.189,steel,M.METAL,.189,14)
 q.pole(0,0,.036,.064,.131,0x565851,M.METAL,.124,14)
 for(const y of [.709,.92])q.pole(0,0,y,.079,.108,white,M.METAL,.108,14,false)
 q.pole(0,0,1.065,.026,.106,yellow,M.METAL,.086,14)
 if(level===2)for(let i=0;i<4;i++){
  const a=(i+.5)*pi*.5
  q.pole(.154*cos(a),.154*sin(a),.036,.017,.014,0xb4aea1,M.METAL,.014,6)
 }
}

// Rinconada's south verge, between the driveway and eastbound stop.
const rinconada=[159.74,2112.08]
function yellowHydrant(b,height,l){
 hydrant(new Frame(b,...rinconada,pi,height),l,0)
}

// The bicycle marker sits south of the timber pole, facing riders on the
// way into town. Keep its post clear of the path through the river rock.
const marker=[176.76,2111.18]
function bikeMarker(b,height,l){
 const q=new Frame(b,...marker,.019,height)
 const zinc=0xa5a89f,y=2.474
 q.pole(0,0,0,y+.234,.034,zinc,M.METAL,.034,l?10:6)
 q.box(0,y,.045,.613,.595,.013,l?0x88918b:0x076351,M.METAL)
 if(!l)return
 const sign=pic('bryant-bike-boulevard',320,312,(g,w,h)=>{
  g.fillStyle='#05685e'
  g.fillRect(0,0,w,h)
  g.strokeStyle='#f3f4e7'
  g.lineWidth=6
  g.beginPath();g.roundRect(6,6,w-12,h-12,22);g.stroke()
  g.lineWidth=10;g.lineCap='round';g.lineJoin='round'
  for(const x of [86,233]){
   g.beginPath();g.arc(x,142,48,0,pi*2);g.stroke()
  }
  g.beginPath()
  g.moveTo(86,142);g.lineTo(113,83);g.lineTo(118,43);g.lineTo(135,39)
  g.moveTo(112,81);g.lineTo(196,81);g.lineTo(233,142);g.lineTo(174,151)
  g.lineTo(112,81);g.moveTo(174,151);g.lineTo(200,60)
  g.moveTo(184,60);g.lineTo(213,60)
  g.moveTo(174,151);g.lineTo(178,177);g.stroke()
  textFit(g,'BIKE BOULEVARD',160,250,275,51,'Narrow',600,'#f5f5e9',1.2)
 })
 q.front(0,y,.053,.612,.594,0xffffff,M.SIGN,sign)
 if(l===2){
  for(const h of [y-.2,y+.208]){
   q.pole(0,0,h-.016,.032,.041,0x747972,M.METAL,.041,10)
   q.disk(0,h,.055,.008,.008,zinc,M.METAL,7)
  }
  q.pole(0,0,.002,.088,.048,0x898c80,M.METAL,.043,9)
 }
}

export function bryantBikeBoulevard(world,insert){
 if(!world.data.oldPaloAlto)return
 oregonCorner(world,insert)
 insert(postX,postZ,lowellPost,null,1)
 insert(...marker,bikeMarker,world.nav.height(...marker),1)
 insert(...rinconada,yellowHydrant,world.nav.height(...rinconada),1)
 for(const approach of stops)addStop(world,insert,approach)
}

export function bryantBikeWalls(nav){
 if(!nav.city.oldPaloAlto)return
 nav.disc(postX,postZ,.124)
 nav.disc(...marker,.063)
 nav.disc(...rinconada,.246)
}

const half=pi*.5,W=half,E=-half,N=pi,S=0
const cal='North California Avenue',bryant='Bryant Street'
// Local +z faces drivers. Each stop line and its lettering have separate
// centres. The intersections at Rinconada and Santa Rita are staggered.
// The canopy obscures the Lowell east and north markings in both surveys.
export const stops=[
 ['Coleridge Avenue',E,179.85,1542.42,183.53,1543.41,179.91,1538.421],
 ['Coleridge Avenue',W,161.33,1547.73,157.73,1546.73,161.16,1550.83,2.482],
 ['Lowell Avenue',W,161.44,1687.67,157.73,1686.95,161.8,1690.78],
 ['Lowell Avenue',E,null,null,null,null,180.348,1677.56],
 ['Lowell Avenue',N,null,null,null,null,164.02,1670.80],
 ['Tennyson Avenue',W,161.04,1827.66,157.08,1826.67,160.894,1831.721],
 ['Tennyson Avenue',E,180.06,1821.93,183.87,1823.48,180.211,1818.586,2.258],
 ['Seale Avenue',W,161.37,1968.27,157.62,1966.97,161.01,1971.40,2.224],
 ['Seale Avenue',E,180.04,1962.55,183.99,1963.44,180.18,1958.90],
 ['Rinconada Avenue',W,163.18,2108.39,159.37,2107.72,161.09,2111.88],
 ['Santa Rita Avenue',E,178.39,2204.12,181.69,2205.78,180.40,2199.54,2.463],
 ['Santa Rita Avenue',W,161.64,2248.63,157.98,2247.03,161.304,2251.952],
 ['Washington Avenue',W,160.72,2388.75,157.38,2387.21,161.02,2391.99],
 [cal,N,167.61,2436.10,169.01,2431.93,164.711,2435.69],
 [cal,W-.087,162.06,2448.54,158.31,2447.96,161.25,2451.32,2.092],
 [cal,E-.078,180.34,2440.66,184.20,2441.43,180.32,2437.328],
 [cal,S,173.38,2452.64,172.31,2456.67,176.66,2453.26]
]
function limitLine(b,[,a,x,z,u,v,,,right=2.534],l){
 const q=new Frame(b,x,z,a)
 // Some lines end early at the rounded curb.
 q.flat((right-2.534)/2,.014,0,right+2.534,.331,0xe4dfcc,M.WHITELINE)
 if(l)new Frame(b,u,v,a).flat(0,.019,0,1.942,2.441,0xf3f0ea,M.SIGN,stopWord())
}
function stopBlade(b,approach,l){
 const [street,a,x,z,y]=approach
 const side=Math.abs(cos(a))>.5
 stopPost(new Frame(b,x,z,a,y),{name:side?bryant:street,cross:side?street:bryant,
  stop:true,all:street===cal},l)
}
function addStop(w,insert,approach){
 const [,,x,z,,,u,v]=approach
 const g=w.nav
 if(x!==null)insert(x,z,limitLine,approach,5.7)
 g.disc(u,v,.087)
 insert(u,v,stopBlade,[approach[0],approach[1],u,v,g.height(u,v)],1.16)
}
