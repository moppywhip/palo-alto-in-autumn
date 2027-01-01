// The arched passenger subway, glazed light wells, two enclosed stair
// heads, double ramp and the turning stair at the Alma end of the depot.
import {M,pi,cos,sin,mix,abs,min,max,ceil,hypot,tint,rng} from './palette.js'
import {Frame,unit,down,up} from './mesh.js'
import {top} from './pathPaving.js'
import {sign,pic,textFit} from './atlas.js'
import {platformY} from './stationPlan.js'
import {low,apron,north,south,center,west,east,eastLip,right,edge,westLip,westWall,topWest,bottomWest,endWest,
  retaining,rails,stairs,fanX,fanZ,arc,fanRows,courtStep} from './depotPlan.js'
const warm=0xe6d7ba,buff=0xd3c3a5,stone=0xb7b2a5,cement=0xbab3a4,terra=0x8b523d,aluminum=0x858881
const ivory=0xefe9d2,steel=0x8e9490,ash=0x616360,brass=0xc9ac80,ink=0x242735,white=0xffffff,lamp=0xffe3ad
const headroom=2.514,ceiling=low+headroom,spring=ceiling-.248
const openings=[[-220.047,-217.821],[-214.681,-212.497]]
const half=(south-north)/2
const railTop=(f,a,b,r=.023)=>f.pipe(a,b,r,0xa6a6a2,M.METAL,r,9)
function routeBoard(f,x,y,z,w,a,b,s,upSide=false){
 const map=pic('depot-guide-'+a+b,406,85,(g,W,H)=>{
  g.fillStyle='#242735';g.fillRect(0,0,W,H)
  for(const [j,letters]of [a,b].entries()){
   const t=22+j*41
   const [line,dir]=letters.split('|')
   textFit(g,line,113,t,156,23,'Sans',630)
   g.fillStyle='#f4f4f1'
   g.fillRect(202,t-15,29,29)
   if(line.includes('bound')){
    g.fillStyle='#db2b25';g.beginPath();g.arc(216,t,11,0,pi*2);g.fill()
    textFit(g,'Caltrain',216,t,28,9,'Narrow',780,'#181625',-1)
   }else textFit(g,line==='Information'?'i':'BUS',216,t,26,19,'Narrow',790,'#272530',0)
   textFit(g,dir,309,t,134,21,'Sans',590)
   const arrow=(x,r)=>{
    g.save();g.translate(x,t);g.rotate(r)
    g.beginPath();g.moveTo(0,11);g.lineTo(0,-11);g.moveTo(-9,-1);g.lineTo(0,-11);g.lineTo(9,-1)
    g.strokeStyle='#fff';g.lineWidth=3.15;g.lineJoin='round';g.stroke();g.restore()
   }
   arrow(18,upSide?-pi/2:pi)
   arrow(389,s?pi/2:pi)
  }
 })
 f.box(x,y,z,w,.492,.084,ink,M.METAL)
 f.front(x,y,z+.047,w-.049,.459,white,M.SIGN,map)
}
function passage(f,l){
 const b=f.b
 // A shallow vault with a coved, south side fluorescent run. The light
 // wells interrupt this vault, continuing up to the track formation.
 const profile=t=>[center+half*t,ceiling-.248*t*t]
 const strips=[[-229.417,openings[0][0]],[openings[0][1],openings[1][0]],[openings[1][1],-205.189]]
 for(let [a,c]of strips){
  const n=l===2?18:9
  for(let i=0;i<n;i++){
   const [z,y]=profile(i*2/n-1),[Z,Y]=profile((i+1)*2/n-1)
   b.quad([a,y,z],[c,y,z],[c,Y,Z],[a,Y,Z],warm,M.STUCCO,unit(0,z-Z,Y-y))
  }
 }
 for(const [a,c]of openings){
  const x=(a+c)/2,w=c-a,high=-.075
  for(let k=0;k<2;k++){
   const u=k?c:a
   for(let j=0;j<12;j++){
    const [z,y]=profile(j/6-1),[Z,Y]=profile((j+1)/6-1)
    b.quad([u,y,z],[u,Y,Z],[u,-.046,Z],[u,-.046,z],ivory,M.STUCCO,[k?-1:1,0,0])
   }
   f.box(x,(spring+high)/2,k?south:north,w,high-spring,.089,warm,M.STUCCO)
  }
  const nx=8,nz=12,D=south-north,dx=w/nx,dz=D/nz
  f.box(x,-.055,center,w,.058,D,0xa4a698,M.METAL)
  // A raised glass-block curb shows between the two sets of rails.
  f.box(x,.241,center,w+.085,.259,D+.076,0xaeaa9d,M.CONCRETE,15)
  f.box(x,.364,center,w+.093,.036,D+.083,0x948f82,M.STONE)
  for(let j=0;j<2;j++){
   f.box(j?c:a,.411,center,.057,.106,D+.073,0xbdb7ac,M.STONE)
   f.box(x,.411,j?north:south,w,.111,.052,0xbdb7ac,M.STONE)
  }
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const u=a+(i+.5)*dx,z=north+(j+.5)*dz
   f.box(u,-.105,z,dx-.013,.092,dz-.013,
    tint(0xdcecf2,.935+.06*cos(8*i+27*j)),M.GLOW)
   if(l){
    f.box(u,-.156,z,dx-.031,.014,dz-.032,0xf1f1e7,M.GLOW)
    f.box(u,.403,z,dx-.021,.05,dz-.021,tint(0x91a7a8,.923+.08*cos(8*i+19*j)),M.GLASS)
   }
  }
 }
 const panels=[
  [west,-229.386,north], [westLip,eastLip,north],[-232.474,eastLip,south]
 ]
 for(const [a,c,z]of panels){
  const n=ceil((c-a)/2.018),Dz=z<center?-1:1
  f.box((a+c)/2,(low+spring)/2,z+.081*Dz,c-a,spring-low+.126,.166,ivory,M.STUCCO)
  f.box((a+c)/2,low+.068,z-.014*Dz,c-a,.142,.045,stone,M.CONCRETE)
  if(l)for(let j=1;j<n;j++){
   const x=mix(a,c,j/n)
   f.box(x,low+1.101,z,.007,2.205,.014,0xaf9f83,M.CONCRETE)
  }
 }
 // Fill both lunettes over the barrel vault. The span is a quarter of a
 // metre higher at the crown than at the seat of the side lamp.
 for(let x of [-229.417,-205.189]){
  const n=l===2?18:9
  for(let i=0;i<n;i++){
   const [z,y]=profile(i*2/n-1),[Z,Y]=profile((i+1)*2/n-1)
   b.quad([x,y-.005,z],[x,Y-.005,Z],[x,ceiling+.167,Z],[x,ceiling+.167,z],warm,M.STUCCO,[x< -220?-1:1,0,0])
  }
 }
 const count=15
 for(let i=0;i<count;i++){
  const a=mix(-232.42,eastLip,i/count),c=mix(-232.42,eastLip,(i+1)/count),w=c-a
  const x=(a+c)/2,z=south-.133,h=low+2.016
  f.box(x,h+.086,z,w,.117,.284,0xc8beaa,M.METAL)
  f.pipe([a,h,z],[c,h,z],.115,i%3===1?0xa49988:lamp,i%3===1?M.METAL:M.GLOW,.115,9)
  if(l)f.pipe([a,h,z],[a+.046,h,z],.124,ash,M.METAL,.124,10)
 }
 if(l){
  for(let x=west+.405;x<east;x+=1.547){
   f.flat(x,low+.003,center,.012,south-north-.041,0x69675b,M.CONCRETE)
   for(let s of [-1,1])f.flat(x,low+.004,center+s*(half-.32),1.551,.009,0x736f63,M.CONCRETE)
  }
  for(let x of [-230.583,-205.925]){
   const q=f.sub(x,center)
   q.box(0,low+.007,0,.138,.019,south-north-.081,ash,M.METAL)
   for(let i=0;i<63;i++)q.flat(.001,low+.018,(i-31)*.051,.11,.018,0x282724)
  }
 }
}
function edgeRail(f,a,b,buttons,l){
 const d=hypot(b[0]-a[0],b[2]-a[2]),n=ceil(d/1.827)
 const at=(j,k)=>[mix(a[0],b[0],j),mix(a[1],b[1],j)+k,mix(a[2],b[2],j)]
 if(!buttons)return
 for(let i=0;i<=n;i++){
  const [x,y,z]=at(i/n,.004)
  f.pole(x,z,y,.912,.028,steel,M.METAL)
  if(l){
   f.pole(x,z,y,.024,.073,0x7e7b6f,M.METAL,.077,9)
   f.pole(x,z,y+.021,.071,.048,steel,M.METAL,.036,9)
  }
 }
 railTop(f,top(a,.921),top(b,.921),.029)
 const flat=abs(a[1]-b[1])<.032
 if(flat){
  if(l)for(let i=1;i<9;i++){
   const k=i*.102
   f.pipe(top(a,k),top(b,k),.0058,steel,M.METAL,.0058,4)
  }
  f.beam(top(a,.039),top(b,.039),.102,.174,stone,M.CONCRETE)
 }
}
function stepFace(f,a,b,bottom,y,l){
 const v=[a[0],y,a[1]],u=[b[0],y,b[1]]
 f.b.quad(v,u,[b[0],bottom,b[1]],[a[0],bottom,a[1]],tint(stone,.788),M.CONCRETE)
 // Recess the stone 2 mm under the grip strip without moving the
 // tread or the bottom edge of the nosing.
 const height=l?.039:.041,offset=-.0425+height/2
 f.beam(top(v,offset),top(u,offset),height,.042,tint(stone,1.098),M.CONCRETE)
 if(l)f.beam(top(v,-.006),top(u,-.006),.009,.058,0x625f56,M.MATTE)
}
// The track deck already has a vertical fascia on each platform lip.
// Face the cut 3 mm inside it, including the returns at the corners.
const lining=([x,y,z])=>[x===westLip?x-.003:x===eastLip?x+.003:x,y,z]
function stairsAndRails(b,q,l){
 const f=new Frame(b)
 for(const [a,c,d,e]of retaining){
  if(max(e[1]-a[1],d[1]-c[1],a[1]-e[1],c[1]-d[1])<.002)continue
  f.b.quad(lining(a),lining(c),lining(d),lining(e),cement,M.CONCRETE)
  f.beam(top(d,-.069),top(e,-.069),.159,.16,stone,M.CONCRETE)
 }
 for(let spec of rails)edgeRail(f,...spec,l)
 // Return flight on the west side, with separate rails fixed to the
 // walls of the cut. The two slope runs share a narrow centre wall.
 for(let [x,X,z,Z,y,Y]of [[-229.396,westLip,-115.079,bottomWest,low,-1.254],
  [westWall,-229.591,topWest,bottomWest,platformY,-1.254],[edge,east,-115.237,-140.107,low,apron]]){
  for(let [u,s]of [[x,1],[X,-1]]){
   const side=u+s*.129
   railTop(f,[side,y+.895,z],[side,Y+.895,Z],.023)
   if(l)for(let i=0;i<16;i++){
    const h=mix(y,Y,i/15)+.89,v=mix(z,Z,i/15)
    f.pipe([u,h-.123,v],[side,h,v],.015,ash,M.METAL)
    f.box(u+s*.025,h-.143,v,.032,.105,.127,aluminum,M.METAL)
   }
  }
 }
 for(const {x,X,marks,z,Z,y,h}of stairs){
  for(const [a,c,g,G]of marks)stepFace(f,[x,a],[X,a],g,G,l)
  const pts=[]
  let last=null
  for(let [a,c,g,G]of marks){
   if(last&&abs(last-a)>.1)pts.push([a,g])
   if(!last)pts.push([a,g])
   pts.push([c,G])
   last=c
  }
  for(let side of [-1,1]){
   const u=side<0?x:X
   for(let i=1;i<pts.length;i++){
    const [v,H]=pts[i-1],[V,K]=pts[i]
    railTop(f,[u-side*.138,H+.957,v],[u-side*.138,K+.957,V],.025)
    if(i%4===1)f.pipe([u,H+.835,v],[u-side*.138,H+.957,v],.017,ash,M.METAL)
   }
  }
 }
 const end=-89.632
 let y=platformY
 for(let {r,R,y:h,row}of fanRows){
  for(const [a,c]of row)stepFace(f,a,c,h,y,l)
  stepFace(f,[eastLip,fanZ-r],[fanX,fanZ-r],h,y,l)
  stepFace(f,[fanX+r,fanZ],[fanX+r,end],h,y,l)
  y=h
 }
 const {lead,foot,z,Z,h,n}=courtStep
 y=platformY
 for(let j=0;j<n;j++){
  const x=mix(lead,foot,j/n),v=mix(platformY,h,(j+1)/n)
  stepFace(f,[x,z],[x,Z],v,y,l)
  y=v
 }
}


function stripLight(f,x,y,z,w){
 f.box(x,y,z,w,.076,.199,steel,M.METAL)
 f.box(x,y-.058,z,w-.071,.075,.183,lamp,M.GLOW)
 for(let s of [-1,1])f.box(x+s*(w-.073)*.5,y-.05,z,.051,.074,.201,ash,M.METAL)
}
function interiorSign(f,x,y,z,w,rows,l){
 const r=rows.length
 const h=r*.169+.088
 f.box(x,y,z,w,h,.047,0x5b5650,M.METAL)
 f.front(x,y,z+.027,w-.044,h-.036,0xeedfb9)
 if(l)for(let i=0;i<r;i++)
  sign(f,x,y+((r-1)/2-i)*.17,z+.037,w-.177,.114,rows[i],0x29282b,'Narrow',700,6)
}
function makeSide(f,x,X,a,b,y,Y,c){
 f.box((x+X)/2,(y+Y)/2,(b+a)/2,X-x,Y-y,b-a,c,M.STUCCO)
}
function westEntry(f,l){
 const shed=-232.482
 const top=3.247
 const red=0x754635
 const panel=0xbbab94
 // Outer shell beside the office. Keep the turning landing open to
 // the bore and extend only its brick-lined cheeks up the stairs.
 makeSide(f,west-.293,west,north-.251,-100.294,low-.054,top,warm)
 makeSide(f,west,-229.368,north-.204,north,low-.054,.33,ivory)
 makeSide(f,shed,shed+.304,south,-100.295,low-.078,top,warm)
 makeSide(f,west-.035,shed+.264,south-.276,south,ceiling,top,warm)
 makeSide(f,west-.094,shed+.261,south,-100.274,top-.174,top+.14,warm)
 makeSide(f,west,-229.417,north,south,ceiling,.226,warm)
 makeSide(f,shed-.008,-229.414,south-.071,south+.075,spring-.019,ceiling+.03,warm)
 makeSide(f,-229.642,-229.39,topWest,north,low,.325,warm)
 makeSide(f,-229.417,westLip,topWest,north,ceiling,.218,warm)
 makeSide(f,-229.417,westLip,north-.1,north,spring,ceiling+.06,warm)
 makeSide(f,westLip,eastLip,south,south+.1,spring,ceiling+.08,warm)
 // Faceted corners of the two openings into the turning square.
 const chamfer=(u,z,w,d)=>{
  f.b.tri([u,ceiling,z],[u+w,ceiling,z],[u,ceiling-.413,z],buff,M.STUCCO)
  f.b.quad([u,ceiling-.413,z],[u+w,ceiling,z],[u+w,ceiling,z+d],[u,ceiling-.413,z+d],warm,M.STUCCO)
 }
 chamfer(west,south,.418,.168);chamfer(shed,south,-.418,.168)
 for(const u of [west-.001,shed+.001]){
  const side=u===west-.001?1:-1
  f.box(u+side*.011,platformY+.507,-105.09,.064,1.084,9.686,red,M.BRICK)
  f.box(u+side*.019,platformY+1.051,-105.09,.104,.051,9.701,terra,M.STONE)
  if(l)for(let j=0;j<16;j++)f.box(u+side*.037,platformY+.044+j*.063,-105.09,.014,.009,9.692,panel,M.STONE)
 }
 const x=(west+shed)/2
 f.box(x,3.09,-100.312,3.456,.621,.307,ivory,M.STUCCO)
 f.box(shed+.128,.891,-100.191,.318,1.182,.178,red,M.BRICK)
 routeBoard(f,x,3.097,-100.122,2.347,'Bike Parking|Information','Buses|Northbound',false,true)
 interiorSign(f,x,-1.083,north+.035,1.717,['← DOWNTOWN PALO ALTO','NORTHBOUND TRAINS →','STANFORD →'],l)
 interiorSign(f.sub(west,center,-pi/2),0,-1.512,.029,2.687,['NORTHBOUND TRAINS →','ALL BUSES →'],l)
 for(let z of [-101.827,-104.67,-107.516])stripLight(f.sub(x,z,pi/2),0,top-.226,0,1.491)
 stripLight(f,x,ceiling-.103,north+.402,1.239)
 f.box(x,2.112,south+.031,2.913,.784,.075,white,M.STUCCO)
}
function eastEntry(f,l){
 const c=(eastLip+right)/2,w=right-eastLip,back=-121.657,front=-105.576
 const high=3.063,ledge=apron+3.129
 const z=(front+back)/2
 // The shallow arch opens to paired staircases. The base is below
 // the plaza, and the long glass-block panel faces the luggage ramp.
 for(const [x,s]of [[eastLip,-1],[right,1]]){
  const X=x+s*.127
  for(const [a,b]of [[back,north],[south,front]])makeSide(f,X-.134,X+.134,a,b,low-.016,high-.396,buff)
  makeSide(f,X-.138,X+.138,north,south,ceiling,high-.394,warm)
  if(l){
   const inside=f.sub(x,center,s>0?pi/2:-pi/2)
   for(let i of [-1,1])inside.box(i*1.531,-.59,.012,.311,.317,.169,0xe7d4b8,M.STUCCO)
  }
 }
 f.box(c,high-.442,z,w+.538,.212,front-back,warm,M.STUCCO)
 f.box(c,high-.328,z,w+.472,.046,front-back,0xab9e88,M.STONE)
 const skin=f.sub(right+.266,center,-pi/2)
 skin.box(0,.72,.009,10.714,1.072,.046,warm,M.STUCCO)
 skin.front(0,.731,.043,10.488,.937,0x77918b,M.GLASS)
 if(l){
  for(let j=0;j<4;j++){
   const y=.368+j*.235
   for(let i=-22;i<=22;i++){
    const x=i*.232
    skin.front(x,y,.051,.215,.222,tint(0x84a399,.896+.115*cos(i*5+j*3)),M.GLASS)
    skin.box(x,y+.093,.053,.207,.016,.022,0xb4c0b6,M.METAL)
    skin.box(x-.093,y,.057,.017,.203,.021,0xd7d9c2,M.METAL)
   }
  }
  for(let i=0;i<5;i++)skin.box(0,.246+i*.235,.061,10.496,.022,.029,0xd8d4c4,M.STUCCO)
 }
 const long=f.sub(eastLip-.261,z,pi/2)
 long.box(0,1.606,.011,14.266,1.224,.043,0xc8b99e,M.STUCCO)
 long.box(0,1.596,.037,14.032,1.117,.036,0xd5c4a6,M.STUCCO)
 // Rounded crowns and the stepped plaster reveal at each portal.
 for(const [v,signum]of [[back,-1],[front,1]]){
  const q=f.sub(c,v,signum===1?0:pi)
  const y=signum<0?platformY:apron,top=signum<0?high:ledge
  const h=top-y,wide=w*.5+.041
  q.box(0,(top+high-.402)*.5,0,w+.618,abs(high-.402-top)+.34,.293,warm,M.STUCCO)
  q.box(0,top-.247,.073,w+.64,.604,.208,warm,M.STUCCO)
  for(let s of [-1,1]){
   const x=(wide+.114)*s
   q.box(x,top-.17,0,.361,.449,.35,warm,M.STUCCO)
   q.pole(x,.116,y-.031,h-.176,.189,warm,M.STUCCO,.173,12)
   q.pole(x,.116,y-.038,.338,.226,0xb6aa91,M.STONE,.181,12)
   for(let j=0;j<10;j++){
    const at=t=>[x+.181*s*cos(t*pi/20),top-.176+.235*sin(t*pi/20)]
    const [x0,y0]=at(j),[x1,y1]=at(j+1)
    q.beam([x0,y0,.135],[x1,y1,.135],.049,.079,ivory,M.STONE)
   }
  }
  q.box(0,top-.41,.172,w+.296,.596,.087,warm,M.STUCCO)
  routeBoard(q,0,top-.394,.239,2.331,
   signum===1?'Southbound|Information':'Downtown|Information','Buses|Bike Parking',true)
 }
 skin.box(0,1.816,.088,2.721,.447,.077,ink,M.METAL)
 sign(skin,0,1.836,.141,2.499,.24,'← Buses   Southbound   Information →',white,'Sans',680,1,false,true)
 for(const a of [-119.37,-116.173,-111.463,-107.609])stripLight(f,c,high-.643,a,1.224)
 // Arch and glazed panel above the passage leading to the long ramp.
 makeSide(f,right+.262,edge,north-.082,north+.039,apron,.048,stone)
 f.box((east+right)/2,.058,center,east-right,.241,south-north+.016,warm,M.STUCCO)
 f.box(east+.093,(apron+.091)*.5,center,.192,.091-apron,south-north,stone,M.CONCRETE)
 for(const a of [north,south])f.box((east+right)/2,(apron+.092)*.5,a,east-right,.096-apron,.138,stone,M.CONCRETE)
 f.box(east+.097,(apron+low)/2,center,.165,apron-low+.126,south-north,cement,M.CONCRETE)
 f.box((east+right)/2,(apron+low)/2,south+.078,east-right,.119+apron-low,.153,stone,M.CONCRETE)
 f.box((edge+right)/2,(apron+low)/2,north-.072,edge-right,.126+apron-low,.144,stone,M.CONCRETE)
}


function emitSubway(b,_,l){
 const f=new Frame(b)
 passage(f,l);westEntry(f,l);eastEntry(f,l)
}
export function depotPassage(world,insert){
 insert(-217,center,emitSubway,null,23.1)
 insert(-211.782,-97,stairsAndRails,null,56.35)
 for(let x of [-233.871,-229.727,-224.878,-218.916,-213.56,-208.177,-203.771])world.light.add(x,center,3.21,.479)
}
