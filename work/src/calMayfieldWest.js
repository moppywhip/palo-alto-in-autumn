// West end of the southern drive. The short bank of service boxes is
// on the planting island. Behind it the lamp stands across the path.
import {M,pi,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'

const service=[-340.99,380.148,pi/2]
const permit=[-342.192,380.395,.143]
const marker=[-290.905,388.21,-pi/2+.015]
const green=0x345580,paper=0xeae6d7,post=0x878b87
function boxes(b,point,l){
 const f=ash(b).sub(...point)
 f.box(0,.195,0,3.247,.124,.846,0xaba89c,M.CONCRETE,31)
 f.box(0,.709,0,3.152,.904,.714,0xd2c8ac,M.METAL,15)
 f.box(0,1.186,0,3.16,.066,.735,0xe2d4b5,M.METAL,31)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const q=f.sub(i*.624,.35)
  q.box(0,.711,0,.609,.837,.056,0xadafa8,M.METAL,29)
  q.box(.245,.715,.045,.031,.106,.042,0x717671,M.METAL)
  for(let j=0;j<6;j++)q.front(-.035,.412+.031*j,.031,.417,.008,0x5c686a,M.MATTE)
  q.front(-.214,1.026,.031,.094,.058,0xeae6d0,M.MATTE)
 }
 const s=f.sub(1.576,0,-pi/2)
 s.front(0,.957,.008,.284,.199,paper,M.MATTE)
 sign(s,0,.997,.012,.217,.041,'DANGER',0xa43821,'Narrow',760)
 sign(s,0,.917,.012,.252,.032,'HIGH VOLTAGE',0x554637,'Narrow',700)
}
function parking(b,point,l){
 const f=ash(b).sub(...point)
 f.pole(0,0,.154,2.751,.024,post,M.METAL,.023,7)
 f.box(0,2.047,.044,.437,1.237,.04,paper,M.METAL)
 f.front(0,2.352,.069,.406,.597,0x2f6796,M.MATTE)
 if(!l)return
 for(const [i,line]of ['PARKING','FOR PLAYING','FIELD USERS','ONLY'].entries())
  sign(f,0,2.535-.119*i,.073,.354,.065,line,paper,'Narrow',670)
 for(const [i,line]of ['NO','OVERSIZED','VEHICLES'].entries())
  sign(f,0,1.917-.161*i,.069,.392,.075,line,0x434b51,'Narrow',680)
}
function shield(b,point,l){
 const q=ash(b).sub(...point)
 q.pole(0,0,.119,3.08,.032,post,M.METAL,.031,8)
 const edge=[[0,.455],[-.439,.319],[-.461,.274],[-.302,-.345],[-.247,-.403],[.247,-.403],
  [.3,-.345],[.46,.274],[.439,.319]]
 const front=0x1d3d73,gold=0xe9c668
 for(let i=0;i<edge.length;i++){
  const p=(j,s,z)=>{const [x,y]=edge[j%edge.length];return q.p(x*s,2.826+y*s,z)}
  b.quad(p(i,1,.029),p(i+1,1,.029),p(i+1,1,.057),p(i,1,.057),post,M.METAL)
  b.tri(q.p(0,2.826,.029),p(i+1,1,.029),p(i,1,.029),post,M.METAL)
  b.quad(p(i,1,.057),p(i+1,1,.057),p(i+1,.956,.057),p(i,.956,.057),gold,M.MATTE)
  b.tri(q.p(0,2.826,.057),p(i,.956,.057),p(i+1,.956,.057),front,M.MATTE)
 }
 q.box(0,2.028,.046,.442,.632,.032,paper,M.METAL)
 q.front(-.083,2.233,.065,.215,.159,0x9a362b,M.MATTE)
 q.box(0,.151,0,.257,.107,.193,0x9b9a91,M.CONCRETE)
 if(!l)return
 sign(q,0,3.078,.064,.625,.058,'SANTA CLARA',gold,'Narrow',700)
 sign(q,0,2.819,.064,.507,.288,'G 3',gold,'Narrow',660)
 sign(q,0,2.535,.064,.367,.067,'COUNTY',gold,'Narrow',716)
 sign(q,-.08,2.236,.069,.15,.102,'NO',paper,'Narrow',760)
 for(const [i,line]of ['PARKING','ANY','TIME'].entries())sign(q,0,2.079-i*.118,.066,.403,.079,line,0x992f20,'Narrow',705)
}
function planting(b,[u,v,length],l){
 const r=rng(Math.round(v*3641)),q=ash(b).sub(u,v)
 for(let j=0;j<length;j++){
  const x=r.b(-.658,.51),z=j-length*.5+.47
  bush(q,x,.104,z,r.b(1.18,1.608),r.b(1.813,2.964),r.pick([0x465734,0x425531,0x485335]),r,l?2:1)
  if(l)bush(q,x+1.23,.106,z,r.b(.58,.939),r.b(.684,1.16),0x5a622f,r,1)
 }
}
const runs=[[-353.673,373.655,12],[-352.726,359.428,14],[-352.894,340.318,23],
 [-353.026,316.34,25],[-353.217,290.298,25],[-353.346,266.306,23],[-353.31,242.412,23]]
export function westWalls(g,f){
 g.rect(f.sub(...service),0,0,3.214,.754,.06)
 for(const p of [permit,marker])bollard(g,f,p[0],p[1],.061)
}
export function addWest(insert){
 const f=ash(null)
 for(const [p,draw,radius]of [[service,boxes,1.786],[permit,parking,.321],[marker,shield,.577]]){
  const q=f.sub(...p)
  insert(q.x,q.z,draw,p,radius)
 }
 for(const p of runs){
  const q=f.sub(p[0],p[1])
  insert(q.x,q.z,planting,p,p[2]*.5+3.431)
 }
}
