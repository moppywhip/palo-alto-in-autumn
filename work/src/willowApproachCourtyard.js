// Two separate entrances off the curved section of Palo Alto Avenue.
// The public walk stays level over the curb cuts. The west drive then
// falls a metre, while the neighbouring stair climbs to the lobby.
import {Frame,inside} from './mesh.js'
import {M,pi,rng,hypot} from './palette.js'
import {bush,pots,tuft} from './garden.js'
import {surveyAprons} from './surveyAprons.js'
import {clearPlanted} from './willowApproachCanopy.js'
import {planting,square,span,pavement} from './willowApproachCraft.js'
import {row} from './willowApproachParking.js'
import {gardenFence} from './willowApproachMillwork.js'
import {terraces} from './willowApproachTerraces.js'

const left=229.542,right=234.329,center=(left+right)/2,w=right-left
const drive=[[-701.971,.141],[-701.194,-.043],[-698.461,-.658],[-697.031,-.863],[-695.279,-.933]]
const start=drive[0][0],end=drive.at(-1)[0],gate=drive.at(-1)[1]
const cut=[left-.064,start,right+.056,start,right+.056,end+.049,left-.064,end+.049]
const world=new Frame(null),lobby=b=>new Frame(b,236.647,-695.35,pi)
const pave=pavement(),top=1.524,base=.151,rise=(top-base)/9,land=4.174,tread=.334
const guest=row(new Frame(null,254.094,-699.681,-pi*.5),3,2.672,[[0,1,0x697573],[2,0,0xe4e1dc,1]])
const stone=0xc2af91,concrete=0xb8ab97,iron=0x47463c,plaster=0xc4b79f
const fences=[
 [251.848,-692.047,257.432,-692.007,1.853],[257.572,-692.186,257.564,-664.099,1.771],
 [257.444,-663.99,243.388,-664.135,1.912],[243.297,-664.165,243.278,-666.194,1.64]
]
const patioChairs=[[254.236,-669.127,.112],[254.591,-671.357,.134]]
const pool=[244.314,-666.977,244.967,-665.003,252.727,-667.056,252.571,-672.415,
 250.918,-672.965,248.887,-671.764]
const patio=[243.213,-664.064,255.769,-664.041,255.792,-674.316,251.599,-674.315,
 251.619,-673.675,248.603,-673.656,248.621,-672.738,244.663,-672.733,
 244.647,-670.049,243.187,-670.033]
// Match the two curb tangents to the back of the city walk.
pave.put(world,[229.407,-702.122,229.498,-701.961,234.456,-701.966,234.697,-704.884],.144,concrete)
pave.put(world,[242.499,-709.036,243.774,-705.744,243.449,-699.726,244.324,-696.361,
 244.713,-694.081,250.187,-694.063,250.498,-695.366,253.877,-696.966,
 254.573,-698.917,254.582,-708.513,250.468,-708.786,247.235,-711.536],.124,0xa59b89,M.AGGREGATE)
pave.put(world,[235.294,-702.079,237.922,-702.059,237.819,-706.506,235.337,-705.193],base,stone)
pave.put(lobby(null),square(0,land/2-.008,3.17,land+.029),top,0xb89279,M.TILE)
for(let j=0;j<8;j++){
 const deck=top-(j+1)*rise
 pave.put(lobby(null),square(0,land+(j+.5)*tread,2.508,tread),deck,0xb59373,M.TILE,deck-rise)
}
function grade(x,z){
 if(x>=left&&x<=right&&z>=start&&z<=end){
  for(let i=1;i<drive.length;i++){
   const [a,b]=drive[i-1],[A,B]=drive[i]
   if(z<=A)return b+(B-b)*(z-a)/(A-a)
  }
 }
 if(inside(x,z,patio))return .173
 return pave.grade(x,z)
}
// This curb runs diagonally across a 64 m ground seam. Let the two
// adjoining grass meshes share a small jog around the west ramp. The
// rectangle would otherwise double back across its own polygon, leaving
// grass poking through the concrete near the tapered end.
function joinApronTiles(data){
 const turn=[[228.146,-703.081],[229.238,-703.081],[231.043,-704]]
 for(let i=0;i<data.s.length;i++){
  const [kind,p]=data.s[i]
  if(kind!==0||!p.includes(227.197))continue
  const rows=data.cutwalk[i]??=[data.s[i].slice()]
  for(const row of rows){
   const ring=row[1],corner=ring.indexOf(227.197)
   if(corner<0||ring[corner+1]!==-704)continue
   if(ring[corner+2]===256&&ring[corner+3]===-704)
    row[1]=[...ring.slice(0,corner+2),...turn.flat(),...ring.slice(corner+2)]
   if(ring[corner-2]===256&&ring[corner-1]===-704)
    row[1]=[...ring.slice(0,corner),...turn.slice().reverse().flat(),...ring.slice(corner)]
  }
 }
}
function prepare(data,r){
 if(r[11])r[11]=null
 clearPlanted(data,[cut,patio,...pave.slabs.map(s=>s.points)])
 if(!data.s||!data.k)return
 surveyAprons(data,[
  [230.77,-705.8923,-.48707,2.989,1.132,.412],
  [243.61,-712.69274,-.48707,2.71,1.132,.451]
 ],57437)
 joinApronTiles(data)
 // The whole descent is in one planting-bed tile. Cut below its
 // retaining walls so no ground surface crosses the sloping concrete.
 const i=data.s.findIndex(([kind,ring])=>kind===0&&inside(center,(start+end)/2,ring))
 if(i>=0){
  const row=(data.cutwalk[i]||[data.s[i]])[0]
  data.cutwalk[i]=[[...row,cut]]
 }
}
function walls(g,rec){
 g.poly([...rec[4].slice(0,18),239.18,-695.378,229.35,-695.377,229.344,-696.469,...rec[4].slice(20)])
 for(let x of [left,right])g.wall(x,start,x,end,.124)
 for(let s of [-1,1]){
  const x=236.647+1.241*s
  g.wall(x,-702.16,x,-695.377,.073)
 }
 guest.reserve(g)
 g.poly(pool)
 for(let [x,z,a]of patioChairs)g.rect(new Frame(null,x,z,a),0,0,1.891,.693)
 for(let [x,z,X,Z]of fences)g.wall(x,z,X,Z,.073)
}
function basement(f,l){
 for(let j=1;j<drive.length;j++){
  const [z,y]=drive[j-1],[Z,Y]=drive[j],a=left-.086,b=right+.086
  f.b.quad([a,Y,Z],[b,Y,Z],[b,y,z],[a,y,z],concrete,M.AGGREGATE)
  if(l){
   const n=Math.ceil((Z-z)/.307)
   for(let k=0;k<n;k++)f.flat(center,y+(Y-y)*k/n+.007,z+(Z-z)*k/n,w-.271,.017,0x8d8777,M.CONCRETE)
  }
 }
 for(let x of [left,right]){
  f.box(x,-.298,(start+end)/2,.247,1.422,end-start+.026,0xaf9e82,M.AGGREGATE)
  f.box(x,.411,(start+end)/2,.299,.063,end-start+.061,stone,M.STONE)
  f.box(x,.961,-697.611,.224,1.152,4.667,plaster,M.STUCCO,15)
  f.box(x,1.534,-697.585,.263,.091,4.776,0xe0cbab,M.STONE)
 }
 const p=f.sub(center,end,pi)
 p.front(0,.151,0,w,2.361,0x212928)
 p.box(0,1.362,.436,w+.348,.306,.955,plaster,M.STUCCO,47)
 p.box(0,1.199,.426,w-.431,.048,.227,0x463e34,M.METAL,45)
 p.box(w*.5+.762,.823,.441,1.772,1.465,1.138,plaster,M.STUCCO,15)
 if(l){
  p.box(0,1.177,.415,1.118,.009,.112,0xffdfaf,M.GLOW,47)
  for(let j=-16;j<=16;j++){
   const x=w*j/34
   p.box(x,.146,.087,.044,2.089,.073,iron,M.METAL,13)
  }
  for(let y of [gate+.089,.171,1.135])p.box(0,y,.042,w-.204,.096,.067,0x696454,M.METAL,49)
  p.box(.048,.453,.133,.328,.537,.056,0xbdbbae,M.METAL,61)
  p.front(.048,.586,.168,.254,.093,0xa44631)
  for(let j=0;j<4;j++)p.front(.048,.459-j*.041,.169,.213,.017,0x635847)
 }
 const q=f.sub(245.437,-693.634,pi)
 q.front(0,.693,0,7.149,1.203,0x34342b,M.STUCCO)
 if(l)for(let j=-23;j<=23;j++)q.box(j*.149,.698,.063,.069,1.146,.081,0x776a56,M.PLANK,13)
 q.box(0,.226,.074,7.162,.179,.167,sillTone,M.PLANK,49)
}
const sillTone=0x78624c
function entrance(b,l){
 const p=lobby(b),end=land+tread*8
 for(let s of [-1,1]){
  const x=1.222*s
  p.box(s*1.489,1.329,land*.5,.216,2.598,land+.077,plaster,M.STUCCO,15)
  p.box(s*1.489,2.622,land*.5,.267,.086,land+.149,0xd7caac,M.STONE,63)
  p.box(s*1.475,3.329,2.746,.157,1.669,.167,iron,M.PLANK,15)
  p.box(s*1.471,4.091,1.616,.174,.247,3.289,sillTone,M.PLANK,61)
  p.beam([x,top+.937,land-.111],[x,base+1.031,end-.012],.082,.083,iron,M.METAL)
  for(let k=0;k<=3;k++){
   const z=land+(end-land-.121)*k/3,y=top-(top-base)*k/3
   const head=top+.937+(base+1.031-top-.937)*(z-land+.111)/(end-land+.099)
   const foot=y-.109
   p.box(x,(head+foot)/2,z,.052,head-foot,.053,iron,M.METAL,15)
  }
  for(let i=0;i<8;i++){
   const y=top-(i+1)*rise,z=land+(i+1)*tread
   p.box(s*1.219,y*.5+.063,z-tread*.5,.112,y-.089,tread-.009,stone,M.STONE,15)
  }
  if(l){
   pots(p,s*1.033,.644,rng(612+s),1,.787,0xb67549,top-.002)
   p.box(s*1.391,3.267,.124,.171,.314,.292,iron,M.METAL,61)
   p.front(s*1.391,3.261,.276,.129,.236,0xfad99c,M.GLOW)
  }
 }
 for(let j=-5;j<=5;j++)p.box(j*.289,4.236,1.69,.102,.145,3.418,0x675241,M.PLANK,61)
 p.box(0,4.155,3.297,3.256,.213,.171,0x604838,M.PLANK)
 if(!l)return
 for(let j=0;j<8;j++){
  const y=top-(j+1)*rise
  p.box(0,y-.018,land+(j+1)*tread,2.513,.041,.042,0xdecbb2,M.STONE,61)
 }
 p.box(1.142,2.852,1.712,.141,2.681,.133,iron,M.METAL,15)
 p.box(1.139,2.637,1.785,.289,.427,.073,0x847665,M.METAL,61)
 if(l===2)for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  p.front(1.139+(i-1)*.047,2.622-.044*j,1.831,.027,.027,0xc8bfa7)
 }
}

function poolCourt(f,l){
 // Angled shallow end and a straight eastern return, edged in tiles.
 f.b.poly([patio,pool],.173,0xcab69a,M.AGGREGATE)
 f.b.poly([pool],.136,0x3ba9ac,M.MILLPOND)
 // Mitre each coping joint at the bisector. The outer rail sits
 // on the tiled deck and the inner lip turns down to the water.
 const lip=[],n=pool.length
 for(let j=0;j<n;j+=2){
  const i=(j+n-2)%n,k=(j+2)%n
  const x=pool[j],z=pool[j+1],a=z-pool[i+1],b=pool[i]-x,c=pool[k+1]-z,d=x-pool[k]
  const u=hypot(a,b),v=hypot(c,d),width=.189/(1+(a*c+b*d)/(u*v))
  lip.push([x+width*(a/u+c/v),.211,z+width*(b/u+d/v)])
 }
 for(let i=n-2,j=0;j<n;i=j,j+=2){
  const at=(k,h)=>[pool[k],h,pool[k+1]],rim=(k,h)=>[lip[k/2][0],h,lip[k/2][2]]
  f.b.quad(at(j,.211),at(i,.211),lip[i/2],lip[j/2],stone,M.STONE)
  f.b.quad(at(j,.136),at(i,.136),at(i,.211),at(j,.211),0x537d79,M.TILE)
  f.b.quad(rim(i,.168),rim(j,.168),lip[j/2],lip[i/2],stone,M.STONE)
  if(l===2){
   const p=span(f,pool[i],pool[i+1],pool[j],pool[j+1]),count=Math.ceil(p.len/.374)
   for(let k=1;k<count;k++)p.flat(p.len*(k/count-.5),.216,.088,.009,.162,0x9e8f72,M.STONE)
  }
 }
 if(!l)return
 const ladder=f.sub(248.612,-665.972,-.259)
 for(let x of [-.268,.268]){
  const points=[[x,.17,.462],[x,.698,.446],[x,.797,.337],[x,.791,.092],[x,.652,-.129],[x,.115,-.153]]
  for(let i=1;i<points.length;i++)ladder.pipe(points[i-1],points[i],.029,0xc5bdad,M.CHROME,.029,7,false)
 }
 for(let [x,z,a]of patioChairs){
  const q=f.sub(x,z,a)
  for(let s of [-1,1]){
   q.box(s*.651,.271,0,.046,.221,.691,0x9f8a70,M.PLANK,15)
   q.box(0,.385,s*.319,1.849,.09,.059,0xe2d3af,M.PLANK)
  }
  q.box(-.257,.433,0,1.321,.077,.616,0x958563,M.FABRIC)
  q.beam([.391,.435,0],[.998,.911,0],.081,.619,0x948359,M.FABRIC)
  if(l===2)for(let k=-5;k<=5;k++)q.flat(-.251+.116*k,.478,0,.047,.602,0xe2d3b7,M.FABRIC)
 }
}
function garden(f,l){
 for(let [x,z,X,Z,h]of fences)gardenFence(span(f,x,z,X,Z),l,h,0x786046)
 if(!l)return
 const r=rng(5713)
 for(let [x,z,X,Z,n,a,h,c,seed,flowers]of [
  [225.096,-698.653,228.886,-700.98,7,.662,1.318,0x62672e,721],
  [224.976,-698.036,224.175,-696.612,4,.783,1.037,0x778140,837,0xd89479],
  [234.915,-701.648,234.792,-696.674,8,.492,1.316,0x697338,147],
  [238.381,-705.718,238.417,-700.17,8,.558,.919,0x798243,393],
  [239.543,-706.514,242.238,-707.744,7,.717,.763,0x76752d,286,0xe6c474],
  [242.422,-707.281,242.23,-699.189,9,.628,1.222,0x63692d,794],
  [243.287,-698.149,243.997,-695.147,5,.582,1.024,0x68823c,229],
  [248.03,-711.409,251.328,-712.716,9,.726,1.423,0x65743b,995,0xe7d9c1],
  [255.318,-708.62,255.688,-696.536,13,.905,1.742,0x5e6427,933],
  [254.124,-690.638,254.787,-676.554,14,1.088,1.311,0x686733,771],
  [221.816,-690.63,221.779,-672.024,16,.967,1.755,0x626735,169],
  [225.219,-663.366,239.715,-663.401,15,.912,1.69,0x777330,995]
 ])planting(f,l,x,z,X,Z,n,a,h,c,seed,flowers)
 for(let s of [-1,1]){
  const p=lobby(f.b)
  for(let k=0;k<6;k++){
   const q=1.641+s*.13
   bush(p,s*q,.991,k*.504+.626,.512,1.006,0x73713d,r,1)
   bush(p,s*1.537,2.742,k*.49+.759,.541,.739,0x657736,r,1)
  }
  for(let j=0;j<11;j++)bush(p,r.b(-1.523,1.497),4.266,r.b(2.223,3.388),r.b(.431,.667),r.b(.221,.413),
   r.pick([0x6c6f2d,0x866633,0x967032,0x736629]),r,1)
 }
 for(let i=0;i<18;i++){
  const x=238.518+i*.21
  tuft(f,x,.103,-706.097-.529*(x-238.518),.288,.486,0x717f3b,r)
 }
 for(let [x,z]of [[239.793,-702.408],[240.161,-700.961],[255.887,-667.367],[225.426,-698.683]]){
  pots(f,x,z,r,1,.781,0xaa6c48,.103)
 }
}
function draw(b,r,l){
 const f=new Frame(b)
 terraces(b,r,l)
 pave.draw(b)
 guest.draw(b,l)
 basement(f,l)
 entrance(b,l)
 poolCourt(f,l)
 garden(f,l)
}
export const willowCourtyard={id:57437,prepare,walls,grade,draw,extent:[222,-716,258,-663],
 extra(w){w.lotCars.push(...guest.list)}}
