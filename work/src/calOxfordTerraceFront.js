// Three changes of scale across the El Camino frontage. The music
// school has broad windows below the narrower office openings.
import {M,pi,tint,rng} from './palette.js'
import {tuft} from './garden.js'
import {sign,pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {glass} from './display.js'
import {service} from './calAshMasonry.js'
import {clockDoor,mozartLine,laserLine,white,black,trim,base,stone,nickel,
 limestone,porcelain,bronze,clockWall,gray,steel} from './calOxfordTerracePlan.js'
import {pot,reveal,sconce,lobby,fullWall,run,salon,letterbox} from './calOxfordTerraceGlass.js'
import {bollard,wall} from './calAshPlan.js'

function marking(q,l,x,y){
 const a=q.sub(x,.073,0,y)
 a.box(0,0,0,1.168,1.163,.115,0x393137,M.METAL)
 if(l)for(let [x,y,c]of [[-.241,.217,'L'],[.215,-.222,'A']])sign(a,x,y,.071,.634,.543,c,white,'Serif',791)
 for(let i of [-1,1])a.front(.341*i,.178*i,.063,.179,.054,nickel)
}
function laser(q,l){
 const p=span(q,...laserLine),door=p.sub(-1.468,0)
 const whiteWall=0xe9e6dd
 fullWall(p,9.513,whiteWall,0,p.len,.273,3.441)
 run(p,l,[[-3.39,.454]],3.441,whiteWall)
 for(let j=0;j<3;j++)reveal(p,l,-2.809+j*1.351,6.028,1.165,1.619,1,1,porcelain)
 reveal(p,l,3.183,7.116,1.967,4.405,1,2,stone)
 lobby(door,l,3.841,3.438,3,'LaserAway')
 letterbox(p,l,-1.468,4.243,3.965,1.103,'LaserAway',0x44373a)
 const a=span(q,laserLine[0]-.007,laserLine[1]+.004,10.47,-1.172)
 fullWall(a,9.497,whiteWall)
 for(let j=0;j<2;j++)reveal(a,l,.984-j*1.935,6.036,1.237,1.609,1,1,whiteWall)
 const b=span(q,18.896,4.697,18.736,6.963)
 fullWall(b,9.468,whiteWall)
 if(!l)return
 for(let h of [4.648,8.189])p.front(0,h,.012,p.len-.008,.015,0xc6b999)
 salon(door,l,6.37,3.462,3.647,0xb9a592)
 door.box(.142,.643,-2.164,2.946,.966,.582,white,M.STUCCO,31)
 door.box(.142,1.169,-2.159,3.062,.092,.691,nickel,M.STONE)
 sign(door,.142,.718,-1.861,1.741,.226,'LaserAway',black,'Serif',713)
 service(door,l,-2.384,-3.638,gray,1.127,2.53)
 for(let y of [.924,1.319,1.714,2.109]){
  door.box(.577,y,-3.385,3.222,.046,.353,0x544a46,M.PLANK)
  if(l===2)for(let k=0;k<7;k++)door.box(-.692+k*.419,y+.148,-3.331,.242,.229,.137,k%3?0xdbc8a8:0xab8788,M.MATTE,29)
 }
}
function reception(q,l){
 const r=span(q,...clockDoor),w=r.len
 fullWall(r,12.762,porcelain,0,w+.167,.281,3.535)
 run(r,l,[[-1.992,1.979]],3.536,porcelain)
 lobby(r,l,3.945,3.551,4,'2100')
 r.box(0,6.022,-.05,4.322,5.331,.199,gray,M.CONCRETE,29)
 reveal(r.sub(0,.071),l,0,5.815,3.397,4.023,3,2,gray)
 reveal(r,l,-.36,10.384,3.292,2.183,2,1,porcelain)
 for(let x of [-2.383,1.689,2.416])reveal(r,l,x,10.385,.423,2.174,1,1,porcelain)
 const upper=span(q,10.402,-1.172,18.929,-1.176)
 fullWall(upper,12.696,porcelain,0,upper.len,.391,9.247)
 for(let j=-1;j<=1;j++)reveal(upper,l,j*2.68,10.657,2.179,1.83,2,1,porcelain)
 q.box(12.369,12.719,-2.307,15.913,.368,3.118,bronze,M.METAL)
 q.box(14.569,9.477,1.788,8.313,.093,5.786,0x776c64,M.ROOF)
 if(!l)return
 salon(r,l,5.094,3.631,3.203,0xae9d8a)
 r.box(.136,.653,-2.121,2.136,.973,.761,0x7d4f35,M.PLANK)
 r.box(.136,1.141,-2.121,2.266,.081,.854,stone,M.STONE)
 for(let j of [-1,1])service(r,l,j*1.632,-3.197,0x4a3830,1.022,2.494)
 sign(r,.051,2.37,-3.181,1.067,.307,'2100',white,'Serif',481,9)
 q.box(4.821,8.487,-.926,.811,8.548,.436,porcelain,M.STUCCO,15)
}
function railings(p,l){
 const iron=0x353432,w=19.062,a=.566
 p.box(0,8.405,a,w+.189,.247,1.231,bronze,M.METAL)
 p.box(0,8.232,.383,w-.226,.107,.801,0x86705d,M.PLANK)
 p.box(0,12.518,.438,w+.148,.213,1.374,iron,M.METAL)
 p.box(0,9.496,1.112,w+.116,.069,.084,iron,M.METAL)
 glass(p,0,w,8.467,9.447,1.081,.336)
 for(let i=0;i<=4;i++){
  let x=(i/4-.5)*w
  p.box(x,10.426,1.113,.1,3.979,.096,iron,M.METAL)
  p.box(x,12.491,.543,.087,.092,1.329,iron,M.METAL)
  if(i<4){
   reveal(p,l,x+w*.125,10.416,3.821,2.984,3,1,clockWall,i===1)
   if(l)for(let j=1;j<4;j++)p.box(x+w*j/16,8.984,1.097,.043,.952,.048,bronze,M.METAL,15)
  }
 }
 if(l)for(let x=-9.231;x<9.526;x+=1.324)p.box(x,12.397,.615,.058,.083,1.119,stone,M.METAL,47)
}
function piano(q,l){
 const ebony=0x24211f
 q.box(0,.775,0,1.553,1.217,.435,ebony,M.GLAZE,31)
 q.box(0,1.398,.03,1.619,.056,.529,ebony,M.GLAZE)
 q.box(0,.823,.334,1.498,.158,.419,ebony,M.GLAZE)
 q.box(0,.908,.423,1.33,.042,.157,white,M.MATTE,31)
 for(let sx of [-.716,.716])q.box(sx,.483,.413,.069,.658,.073,ebony,M.GLAZE,15)
 q.box(0,.622,.961,.821,.095,.425,0x55372a,M.FABRIC)
 for(let x of [-.335,.335])for(let z of [.884,1.048])q.box(x,.369,z,.057,.434,.067,ebony,M.PLANK,15)
 if(l===2)for(let j=0;j<51;j++)if(![2,6].includes(j%7))q.box((j-25)*.025,.937,.373,.014,.024,.101,ebony,M.MATTE,31)
}
function schoolInterior(q,l){
 salon(q,l,4.355,3.554,3.831,0x9d886f)
 q.box(-.169,1.811,-3.781,3.284,2.465,.056,0xe3d4b6,M.MATTE)
 q.box(-.169,1.795,-3.745,3.109,2.226,.027,0x725441,M.FABRIC)
 for(let j=0;j<7;j++)q.box((j%4-1.512)*.694,2.228-.908*(j>3),-3.703,.527,.729,.017,j%3?0xdeceb5:0x946764,M.MATTE)
 q.box(-.042,.706,-2.593,3.109,1.059,.796,0x915a3b,M.PLANK)
 q.box(-.042,1.254,-2.586,3.244,.072,.904,stone,M.STONE)
 q.box(.489,1.437,-2.343,.394,.293,.041,black,M.METAL)
}
function music(p,l){
 const c=0xbba792,w=p.len
 const centers=[-11.552,-6.722,-2.251,2.273,6.791,11.513]
 const openings=centers.map((x,i)=>{
  const width=i===0||i===5?2.116:3.237
  return [x-width/2,x+width/2]
 })
 fullWall(p,12.629,c,0,w,.479,3.442)
 run(p,l,openings,3.442,c)
 for(let [i,x]of centers.entries()){
  const r=p.sub(x,0),side=!i||i===5
  lobby(r,l,openings[i][1]-openings[i][0],3.451,side?2:3,'',side||i===2)
  if(side){
   for(let y of [6.206,10.387])reveal(r,l,0,y,1.926,1.943,2,1,clockWall)
  }else for(let j=-1;j<=1;j++)reveal(r,l,j*1.217,6.243,.926,2.016,1,1,c)
  if(l){
   if(i===2)schoolInterior(r,l)
   else{
    salon(r,l,side?3.241:4.169,3.511,3.507,i===3?0x9b856b:0xb5a390)
    if(i===3||i===4)piano(r.sub(i===3?.24:-.45,-2.425,i===3?.32:-.72),l)
    else{
     for(let s of [-1,1])r.box(.79*s,1.976,-3.466,.999,1.043,.054,i?0x785344:0xc4b692,M.MATTE)
     r.box(0,.53,-2.213,1.936,.714,.596,i===5?0x715442:0x8e7464,M.FABRIC)
    }
   }
  }
 }
 railings(p,l)
 marking(p,l,-11.568,4.397)
 const a=p.sub(-2.081,0)
 a.box(0,4.361,.077,5.101,1.195,.142,0x393538,M.METAL)
 if(!l)return
 sign(a,.56,4.563,.156,3.922,.588,'New Mozart',white,'Serif',665,1,false,true)
 sign(a,.56,4.056,.156,3.842,.214,'School of Music',nickel,'Serif',556,7,false,true)
 const c1=pic('Terrace keyboard',82,86,(ctx,w,h)=>{
  ctx.fillStyle='#faf0d5';ctx.fillRect(2,5,w-4,h-10)
  ctx.fillStyle='#403537'
  for(let x=1;x<w;x+=11){
   ctx.fillRect(x,3,1,79)
   if(x!==1&&x!==34)ctx.fillRect(x-3,3,7,44)
  }
 })
 a.front(-1.932,4.349,.165,.789,.715,0xffffff,M.SIGN,c1)
 for(let y of [4.992,8.223])p.front(0,y,.021,w-.049,.017,0x9b8875)
 const r=p.sub(w/2-.13,.198)
 r.box(0,3.363,0,1.027,2.166,.173,0x534e49,M.METAL)
 for(let s of [-1,1]){
  r.disk(0,3.367+s*.531,.111,.411,.411,white,M.MATTE,19)
  if(s>0)sign(r,0,3.913,.123,.529,.644,'P',0x314971,'Serif',551)
  else for(let j of [-1,1]){
   r.beam([.219*j,2.811,.125],[0,2.583,.125],.069,.021,black,M.METAL)
   if(j>0)r.box(0,2.825,.126,.073,.482,.027,black,M.METAL)
  }
 }
}
const tubs=[[5.398,.107,1],[10.062,-.455,1],[11.019,5.122,0],[16.497,5.331,0],[20.163,7.318,0],[46.235,7.498,0]]
export function storefronts(q,l,g){
 practice(span(q,...mozartLine),l,g)
 if(g){
  wall(g,q,4.703,-1.063,10.491,-1.063,.074)
  wall(g,q,10.478,-1.059,10.477,4.653,.071)
  for(let [x,z]of tubs)bollard(g,q,x,z,.281)
  return
 }
 reception(q,l)
 laser(q,l)
 music(span(q,...mozartLine),l)
 for(let [x,z,k]of tubs)pot(q.sub(x,z),l,k)
}
function practice(p,l,g){
 const trough=p.sub(.329,.49),kiosk=p.sub(8.811,.352,.048)
 if(g){
  for(let x of [-4.486,4.464])bollard(g,p,x,.377,.278)
  g.rect(trough,0,0,1.611,.634,.031)
  g.rect(kiosk,0,0,.707,.614,.027)
  return
 }
 for(let x of [-4.486,4.464])pot(p.sub(x,.377),l)
 trough.box(0,.47,0,1.631,.681,.653,0x6b6557,M.CONCRETE,31)
 kiosk.beam([-.353,.91,0],[.353,.91,0],.063,.054,trim,M.METAL)
 for(let s of [-1,1]){
  const t=kiosk.sub(0,0,s>0?0:pi)
  for(let x of [-.319,.319])t.beam([x,.886,0],[x,.139,.295],.049,.044,trim,M.METAL)
  t.b.quad(t.p(-.307,.217,.268),t.p(.307,.217,.268),t.p(.307,.862,.033),t.p(-.307,.862,.033),white,M.MATTE)
 }
 if(!l)return
 const r=rng(87)
 trough.flat(0,.814,0,1.493,.575,0x4c392c,M.SOIL)
 for(let x of [-.573,-.247,.043,.331,.569]){
  tuft(trough,x,.814,r.b(-.091,.169),.398,r.b(.432,.831),r.pick([0x48613c,0x63734c,0x617645]),r)
 }
 p.box(.017,2.031,.05,.681,.451,.074,trim,M.METAL)
 sign(p,.016,2.081,.093,.555,.193,'NMSM',white,'Serif',621)
 sign(p,.017,1.908,.093,.541,.068,'New Mozart',white,'Serif',616)
 for(let y of [1.538,1.989])for(let x of [-7.023,6.596,10.931]){
  const a=p.sub(x,.044)
  a.front(0,y,0,.332,.413,y<1.6?white:0x354858)
  sign(a,0,y+.086,.004,.276,.081,'New Mozart',y<1.6?black:white,'Serif',735)
 }
 const note=pic('Mozart sidewalk notice',90,93,(c,w,h)=>{
  c.fillStyle='#eee5ce';c.fillRect(0,0,w,h)
  c.fillStyle='#293934';c.fillRect(0,0,w,33)
  textFit(c,'New Mozart',w/2,15,w*.89,18,'Serif',717,'#f3efd9')
  textFit(c,'Music lessons',w/2,49,w*.85,15,'Serif',598,'#48362b')
  c.fillStyle='#644d37'
  for(let j=0;j<4;j++)c.fillRect(11,63+j*4,j%2?58:68,2)
 })
 kiosk.b.quad(kiosk.p(-.301,.222,.271),kiosk.p(.301,.222,.271),kiosk.p(.301,.86,.038),kiosk.p(-.301,.86,.038),0xffffff,M.SIGN,null,note)
}
