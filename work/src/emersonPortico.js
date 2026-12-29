// Emerson at the south end of the Lincoln block. The two opposing
// porches have nearly the same cornice height but quite different plans.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {stairRun,sconce,transomDoor,downspout} from './woodwork.js'
import {shell,cedarFence,clipped,barge} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {bush,gardenTree,greens,pots} from './garden.js'
import {strapLeaves,agave} from './straps.js'
import {roof} from './roof.js'
import {sign} from './atlas.js'

const trim=0xede8da,cream=0xdcd5c2,umber=0x513a2b,smoke=0x5b5145,iron=0x38322a
const oak=0x97603a,brass=0xb7945a,brindle=0x7e6352,storm=0x594c49,glass=0x8da19b
const clay=0x965240,soot=0x423936,fog=0xbab5a3,pebbles=0xb4a388,grass=0x777f42
const warmGlass=0xe2c68b
export const porticoHomes={50443:portico,50612:gallery}

export function porticoLawns(data){
 // Crown centroids of the conifer and broadleaf extend over the approach.
 // Keep the trunks inside the beds so the gravel stays walkable.
 for(const t of data.t){
  if(t[0]===-12.75&&t[1]===877.25){
   t[1]=878.958
   if(t[8])t[8][2]-=171
  }
  if(t[0]===-12.48&&t[1]===889.84){
   t.splice(0,2,-11.238,892.283)
   if(t[8])t[8].splice(1,2,-4,-202)
  }
 }
 if(data.shrub){
  let out=[]
  for(let j=0;j<data.shrub.length;j+=3){
   const x=data.shrub[j]/8,z=data.shrub[j+1]/8
   if(x<-8.924&&x>-43.422&&z>868.064&&z<898.38)continue
   if(x>8.993&&x<43.387&&z>883.326&&z<903.52)continue
   out.push(...data.shrub.slice(j,j+3))
  }
  data.shrub=out
 }
}

// The narrow top light above each casement sits high, just below
// the header. At street distance it reads as a single horizontal bar.
function light(f,x,y,w,h,n,l,div=1,t=trim){
 sash(f,x,y,.024,w,h,n,t,l,0,glass)
 if(!l)return
 for(let i=0;i<n;i++){
  let cx=x+((i+.5)/n-.5)*w,u=w/n-.097
  f.box(cx,y+h*.273,.104,u,.043,.057,t,M.PLANK)
  if(l===2)for(let k=1;k<div;k++)f.box(cx+u*(k/div-.5),y+h*.379,.106,.021,h*.185,.033,t,M.PLANK)
 }
}

function column(q,x,z,lo,hi,l){
 const top=hi-.147,base=lo+.118
 q.box(x,lo+.044,z,.332,.092,.33,cream,M.PLANK)
 q.pole(x,z,base-.047,top-base+.086,.132,trim,M.PLANK,.105,l===2?16:8,false)
 q.box(x,hi-.033,z,.347,.074,.348,trim,M.PLANK)
 if(l)for(let [y,h,r,R]of [
  [base-.046,.051,.161,.159],[base+.005,.043,.153,.137],
  [top-.051,.022,.12,.12],[top+.012,.041,.114,.138],[top+.051,.033,.146,.165]
 ])q.pole(x,z,y,h,r,cream,M.PLANK,R,l===2?14:8)
}

function lamps(q,h,l){
 if(!l)return
 q.pole(0,0,h-.188,.202,.014,iron,M.METAL)
 q.ball(0,h-.017,0,.08,iron,M.METAL,.03)
 q.ball(0,h-.194,0,.044,brass,M.METAL,.047)
 for(let x of [-.105,0,.105]){
  let z=x===0?.123:-.058
  q.pipe([0,h-.191,0],[x,h-.209,z],.012,brass,M.METAL)
  q.pole(x,z,h-.278,.076,.027,brass,M.METAL)
  q.pole(x,z,h-.37,.105,.065,trim,M.PLANK,.03,10)
  q.ball(x,h-.367,z,.03,warmGlass,M.GLOW,.04)
 }
}

function entry1118(q,l){
 const floor=.936
 // A deep, very shallow pediment with stepped cornice returns on both sides.
 q.box(0,.486,.713,2.649,.826,1.437,smoke,M.PLANK)
 q.box(0,.88,.724,2.693,.112,1.488,0x635446,M.PLANK)
 const step=q.sub(0,1.439)
 for(let i=0;i<5;i++){
  let top=floor-.159*i,d=.314*(i+.5)
  step.box(0,(top+.075)/2,d,2.077,top-.075,.318,smoke,M.PLANK,29)
  if(l){
   step.box(0,top-.023,d+.021,2.121,.048,.339,0x6e604e,M.PLANK,31)
   step.front(0,top-.069,d+.166,2.069,.039,0x403427)
  }
 }
 for(let s of [-1,1]){
  column(q,1.139*s,1.226,floor,3.424,l)
  q.box(1.139*s,2.173,.08,.225,2.474,.212,trim,M.PLANK)
 }
 q.box(0,3.559,.781,2.628,.284,1.609,cream,M.PLANK)
 q.box(0,3.747,.829,2.964,.085,1.714,trim,M.PLANK)
 for(let s of [-1,1]){
  q.beam([0,4.062,.817],[1.472*s,3.79,.817],.058,1.742,0x51493f,M.METAL)
  if(l)q.beam([0,4.014,1.682],[1.457*s,3.751,1.682],.067,.035,trim,M.PLANK)
 }
 q.b.tri(q.p(-1.448,3.762,1.635),q.p(1.448,3.762,1.635),q.p(0,4.029,1.635),trim,M.PLANK)
 // A flush oak door, narrow divided sidelights and a brass mail slot.
 q.box(0,2.052,.058,1.947,2.251,.174,trim,M.PLANK)
 q.box(0,2.024,.134,1.024,2.175,.094,oak,M.PLANK)
 q.box(0,3.187,.123,2.006,.109,.121,cream,M.PLANK)
 for(let s of [-1,1]){
  q.front(.734*s,2.205,.157,.346,1.811,glass,M.WINDOW,[0,0,1,1])
  if(!l)continue
  q.box(.734*s,2.205,.176,.023,1.808,.034,trim,M.PLANK)
  for(let i=0;i<=3;i++)q.box(.734*s,1.318+i*.593,.18,.365,.028,.04,trim,M.PLANK)
  q.front(.738*s,1.14,.151,.339,.218,0xc8bdab,M.PLANK)
  q.box(.534*s,2.037,.18,.035,2.16,.035,cream,M.PLANK)
 }
 if(!l)return
 for(let [y,w,d,h]of [[3.428,2.732,1.623,.068],[3.487,2.677,1.604,.039],[3.656,2.741,1.654,.04],[3.699,2.833,1.68,.043]]){
  q.box(0,y,d*.5-.013,w,h,d,trim,M.PLANK)
 }
 q.box(.327,1.814,.2,.273,.093,.034,brass,M.METAL)
 q.box(.327,1.812,.223,.232,.046,.018,iron,M.METAL)
 q.box(-.425,1.947,.197,.081,.235,.025,brass,M.METAL)
 q.ball(-.425,1.923,.249,.047,brass,M.METAL)
 sign(q,0,2.056,.191,.294,.102,'1118',brass,'Fraunces',640,4)
 q.flat(.001,.95,.601,1.042,.53,0x8c6138,M.FABRIC)
 lamps(q.sub(0,.624),3.418,l)
 const r=rng(31882)
 pots(q,1.231,.828,r,l,.681,0xa4a85b,floor)
 pots(q,-1.253,.914,r,l,.553,0xc79783,floor)
 // Fall leaves in the little twisted wreath, hung above the mail slot.
 if(l===2)for(let k=0;k<25;k++){
  const a=k*2*pi/25,rad=r.b(.204,.236)
  q.ball(rad*cos(a),2.603+rad*sin(a),r.b(.22,.241),.062,r.pick([0x593127,0x713d29,0x65442b,0x754634]),M.BARK,.059,.041,5)
  if(r()<.6)q.ball(rad*cos(a),2.603+rad*sin(a),.279,.018,0xa34c29,M.STONE)
 }
}


function portico(b,row,l,nav){
 const f=new Frame(b)
 garden1118(f,l,nav)
 if(nav){
  for(let name of ['1118sun','1118shop'])nav.poly(lincolnRoofs[name][0],.071)
  nav.rect(f,-16.191,886.229,1.556,2.673,.045)
  nav.rect(f,-14.706,886.229,1.535,2.156,.027)
  nav.rect(f,-19.084,894.126,4.452,2.062,.058)
  nav.rect(f,-22.403,884.665,2.91,1.71,.068)
  return
 }
 const [front,north,,end,,,west,,,side,,south]=shell(b,50443,l,brindle,umber,0x6f6559,.746)
 const [n,dorm]=shell(b,'1118north',l,brindle,umber,0x6f6559,3.723,M.SHAKE,M.ROOF,null)
 const [,,bay,,back]=shell(b,'1118sun',l,0x816554,umber,0x79695a,.623)
 const [workshop,returnBay,,,,rear]=shell(b,'1118shop',l,0x715c4a,trim,0x706154,.22)
 // Windows are set towards the upper edges of the two shingle fields.
 for(let z of [886.229,890.736])light(front,888.7705-z,5.001,1.146,1.599,2,l)
 light(front,-1.966,2.195,2.743,1.824,4,l)
 coursing(front,8.865,.792,6.022,brindle,l)
 front.box(0,3.726,.083,8.951,.17,.182,0x49382c,M.PLANK)
 front.box(0,3.816,.077,8.975,.054,.216,0x665144,M.PLANK)
 entry1118(f.sub(-16.932,886.229,-pi/2),l)
 light(north,.269,2.538,1.458,.731,2,l)
 downspout(north,1.906,.046,5.973,smoke,l,.907)
 transomDoor(end,.024,.628,umber,cream,l)
 stairRun(end.sub(0,.214),1.079,.631,3,.264,smoke,umber,l,true,false)
 light(n,0,5.099,.806,1.023,1,l)
 light(dorm,0,5.12,1.238,1.444,2,l)
 barge(f.sub(-22.539,883.003,pi),4.388,6.342,1.05,umber,l)
 for(let x of [-1.108,1.19]){
  light(west,x,2.091,1.311,1.488,2,l)
  light(west,x,5.009,1.286,1.391,2,l)
 }
 light(south,.082,5.041,1.416,1.356,2,l)
 light(bay,0,2.104,2.487,1.426,3,l)
 light(back,.206,2.011,4.723,1.514,6,l)
 // The one-storey extension wraps the corner below an open upper deck.
 const deck=f.sub(-18.997,895.126),cap=3.823
 deck.box(0,2.058,-.992,4.167,3.315,1.989,brindle,M.SHAKE)
 deck.box(0,.45,-.994,4.198,.478,2.018,0x7b7266,M.STONE)
 deck.box(0,3.761,-.978,4.293,.127,2.118,umber,M.PLANK)
 light(deck,0,2.221,2.746,1.774,4,l)
 light(deck.sub(2.084,-.967,-pi/2),.001,2.21,1.292,1.771,2,l)
 spindles(deck,0,-.038,cap,4.06,.952,trim,l,false)
 for(let s of [-1,1]){
  let x=s*2.023
  spindles(deck.sub(x,-.954,pi/2),0,0,cap,1.845,.952,trim,l,false)
  deck.box(x,4.331,-.022,.118,1.038,.132,trim,M.PLANK)
 }
 for(let x of [-.62,.585])light(deck.sub(0,-1.919),x,4.831,1.036,1.931,2,l,2)
 // The upper windows are flush to the original wall, behind the rail.
 for(let x of [-1.223,1.228])light(workshop,x,1.851,1.269,1.564,2,l)
 barge(f.sub(-28.331,876.569,-pi/2),6.169,2.783,1.563,cream,l)
 light(returnBay,0,1.72,1.613,1.34,2,l)
 light(rear,0,1.811,1.04,1.243,1,l)
 sconce(workshop,1.979,2.48,.022,l)
 if(!l)return
 for(let s of [-1,1]){
  const x=s*4.371
  front.box(x,3.352,.059,.074,5.134,.086,smoke,M.PLANK)
 }
 // The warm, dark band below the projecting eaves continues onto the return.
 north.box(0,3.711,.088,4.332,.159,.202,umber,M.PLANK)
 light(side,0,5.152,1.713,1.134,3,l)
 front.box(-1.957,1.647,.112,2.756,.019,.027,trim,M.PLANK)
 downspout(front,-4.281,.091,6.016,smoke,l,.862)
}


function lowGarden(f,r,l,flowers,rows){
 for(let [x,z,w,d,n]of rows){
  f.flat(x,.123,z,w,d,0x684b37,M.SOIL)
  for(let i=0;i<n;i++){
   let u=x+w*r.b(-.444,.444),v=z+d*r.b(-.415,.415),h=r.b(.238,.638)
   const c=r.pick(greens)
   if(l===2&&i%3===0)strapLeaves(f,u,.124,v,h*r.b(.71,1.008),h,c,r)
   else bush(f,u,.122,v,h*r.b(.52,.83),h,c,r,l,i%4?r.pick(flowers):0)
  }
 }
}

function garden1118(f,l,nav){
 clipped(f,l,nav,[
  [-9.477,868.88,-17.639,868.177,2.445,1.443,0x57633a],
  [-17.652,868.137,-34.029,868.337,3.665,1.179,0x424e26],
  [-10.436,870.215,-10.438,874.665,2.103,1.437,0x536734],
  [-9.921,879.043,-9.963,883.477,2.112,1.08,0x535f30],
  [-9.487,897.676,-24.692,897.904,2.168,1.107,0x415831],
  [-24.598,897.913,-42.556,897.805,2.556,.948,0x566438]
 ])
 cedarFence(f.sub(-42.804,883.056,pi/2),30.112,1.768,l,nav,0x85573d)
 cedarFence(f.sub(-36.165,868.076),13.026,1.764,l,nav)
 if(nav){
  nav.disc(-14.862,888.909,.475)
  nav.disc(-15.658,894.176,.503)
  return
 }
 // Pale gravel, stacked edge stones and a dry bed alongside the drive.
 let r=rng(308931)
 f.flat(-18.856,.115,876.733,19.736,3.654,pebbles,M.GRAVEL)
 f.flat(-23.199,.118,880.264,7.451,3.538,pebbles,M.GRAVEL)
 f.flat(-24.118,.122,882.699,9.163,1.566,pebbles,M.GRAVEL)
 f.flat(-11.608,.118,886.231,5.398,1.512,0xae9681,M.AGGREGATE)
 f.flat(-13.522,.12,884.383,1.342,3.255,pebbles,M.GRAVEL)
 f.flat(-18.139,.116,882.446,10.619,1.524,pebbles,M.GRAVEL)
 f.flat(-12.948,.106,891.584,7.605,8.933,grass,M.GRASS)
 if(!l)return
 for(let i=0;i<17;i++){
  let z=878.901+.173*i
  f.ball(-19.263+.487*sin(i*.186),.167,z,r.b(.191,.284),r.pick([fog,0xc9b392,0x957c66]),M.STONE,r.b(.109,.242),.183,6)
 }
 for(let [x,z,w,h,c]of [
  [-12.065,870.27,1.18,2.35,0x475c29],[-15.129,871.18,1.838,3.321,0x5b6a2e],
  [-16.098,873.531,1.446,1.654,0x40532a],[-24.191,873.848,.788,.838,0x937840],
  [-21.423,872.836,1.21,1.582,0x607338],[-12.497,879.892,1.225,1.812,0x617348],
  [-14.862,888.909,.747,1.631,0x546437],[-15.658,894.176,.861,1.944,0x596327],
  [-11.016,895.518,1.338,1.966,0x92432b],[-10.748,893.689,.781,.881,0x5d6038],
  [-16.114,890.633,.639,.728,0x63772e],[-15.883,884.393,.56,1.143,0x466132]
 ])bush(f,x,.123,z,w,h,c,r,l)
 gardenTree(f,-26.528,871.621,6.181,2.732,0x9f3c1f,318,l)
 gardenTree(f,-27.02,881.354,4.438,1.694,0x808033,810,l)
 for(let [x,z,w]of [[-15.819,880.297,.763],[-17.977,879.457,.636],[-16.707,881.073,.478],[-12.343,884.711,.554]]){
  agave(f,l,x,.136,z,w,0x6d8451,r)
 }
 lowGarden(f,r,l,[0xb47baf,0xd3bf8a,0x916e9b,0xcdc49a,0x9c96a6],[
  [-15.564,890.855,2.478,6.276,33],[-12.423,887.742,3.99,1.448,14],
  [-11.128,892.584,2.619,6.553,21],[-16.284,880.238,4.387,2.773,25],
  [-10.914,884.391,2.784,1.888,15],[-18.347,896.413,7.886,1.139,17]
 ])
}


function lampPost(q,h,l){
 q.pole(0,0,.145,h-.319,.034,iron,M.METAL,.022,8)
 q.pole(0,0,.13,.248,.103,iron,M.METAL,.055,8)
 const cap=q.sub(0,0,pi/4,h-.175)
 cap.pole(0,0,0,.319,.083,0xdccfa4,M.GLASS,.143,4)
 cap.pole(0,0,-.073,.085,.043,iron,M.METAL,.095,4)
 cap.pole(0,0,.31,.121,.176,iron,M.METAL,.022,4)
 if(!l)return
 for(let a=0;a<4;a++)cap.sub(0,0,a*pi/2).pipe([.082,.01,0],[.145,.326,0],.011,iron,M.METAL)
 cap.pole(0,0,.403,.117,.017,iron,M.METAL,.008)
 cap.ball(0,.449,0,.038,iron,M.METAL)
 cap.ball(0,.134,0,.038,0xf3da9a,M.GLOW,.078)
}

function chair(q,l){
 if(!l)return
 q.box(0,.459,0,.557,.082,.538,0x49362b,M.PLANK)
 for(let x of [-.244,.244]){
  for(let d of [-1,1])q.beam([x,.022,.271*d],[x,.691,.191*d],.041,.046,iron,M.METAL)
  q.box(x,.68,0,.064,.042,.546,0x503526,M.PLANK)
 }
 q.box(0,.69,-.201,.526,.062,.053,0x493226,M.PLANK)
 q.beam([0,.519,-.244],[0,.686,-.201],.107,.037,iron,M.METAL)
 let end
 for(let i=-3;i<4;i++){
  let x=i*.077,a=[x,.686,-.201],b=[x*1.09,1.04-i*i*.008,-.327]
  q.beam(a,b,.028,.034,0x3d3025,M.PLANK)
  if(end)q.beam(end,b,.043,.056,smoke,M.PLANK)
  end=b
 }
 q.box(0,.508,.011,.483,.067,.444,0x998761,M.FABRIC)
}

function porch1121(f,q,l){
 const floor=.683,apron=2.968,side=2.709
 // Flat centre behind a short shingled skirt. The thin white bands
 // on both sides of the skirt are visible through the hanging boughs.
 roof(f.b,{9:[0],10:lincolnRoofs['1121porch'][1]},l,{trim:cream,side:M.SHAKE,shingles:storm,color:storm,finish:M.ROOF})
 q.box(0,.362,1.501,5.632,.602,3.025,storm,M.SHAKE)
 q.box(0,.656,1.523,5.663,.063,3.06,0x785540,M.PLANK)
 q.box(0,3.075,1.512,5.697,.363,3.081,soot,M.SHAKE)
 q.box(0,3.343,1.571,6.082,.087,3.241,trim,M.PLANK)
 q.box(0,2.892,1.511,5.711,.085,3.089,cream,M.PLANK)
 q.box(0,4.004,2.717,5.293,.417,.196,storm,M.SHAKE)
 q.box(0,4.224,2.712,5.398,.119,.24,cream,M.PLANK)
 for(let s of [-1,1]){
  let x=s*2.54
  q.box(x,4.022,1.318,.212,.381,2.678,storm,M.SHAKE)
  q.box(x,4.233,1.333,.251,.113,2.767,trim,M.PLANK)
  q.box(s*2.644,.999,1.415,.275,.692,2.864,storm,M.SHAKE)
  q.box(s*2.637,1.381,1.429,.356,.081,2.958,cream,M.PLANK)
  q.box(s*1.976,1.007,2.834,1.542,.667,.331,storm,M.SHAKE)
  q.box(s*1.977,1.371,2.832,1.649,.083,.411,trim,M.PLANK)
  for(let [u,z]of [[1.414,2.82],[2.585,2.817],[2.586,.231]]){
   q.box(s*u,2.126,z,.244,1.478,.235,trim,M.PLANK)
   if(!l)continue
   for(let [y,w,h]of [[1.436,.327,.111],[1.507,.283,.044],[2.742,.307,.066],[2.818,.35,.093]]){
    q.box(s*u,y,z,w,h,w,cream,M.PLANK)
   }
  }
  // Shingle plinth to each side of the broad, red steps.
  q.box(s*1.71,.435,3.327,.721,.737,.608,0x865141,M.BRICK)
  q.box(s*1.711,.794,3.333,.767,.076,.661,0x98624c,M.BRICKWALK)
  if(!l)continue
  q.beam([s*1.136,1.463,apron],[s*1.136,1.086,3.897],.031,.035,iron,M.METAL)
  for(let z of [apron,3.897])q.pole(s*1.136,z,z===apron?.681:.284,.806,.016,iron,M.METAL)
  q.box(s*side,2.945,1.463,.231,.107,2.806,cream,M.PLANK)
 }
 stairRun(q.sub(0,3.023),2.364,.683,3,.337,clay,cream,l,false,false)
 // Full-height glazed door with divided side panels, framed in
 // ivory, below the small clerestory on the dark recessed porch.
 q.box(0,1.776,.076,2.685,2.283,.153,cream,M.PLANK)
 q.box(0,1.742,.139,1.186,2.11,.136,0x553429,M.PLANK)
 q.front(0,2.058,.219,.921,1.226,0x676e6a,M.WINDOW,[0,0,1,1])
 for(let s of [-1,1]){
  sash(q,.949*s,1.893,.13,.593,1.773,1,trim,l,-3,glass)
  sconce(q,s*1.64,2.329,.092,l)
 }
 if(!l)return
 q.box(0,1.058,.232,.971,.491,.049,0x482d24,M.PLANK)
 q.box(0,1.06,.253,.886,.412,.027,0x684236,M.PLANK)
 for(let i=-1;i<=1;i++){
  q.box(i*.232,2.055,.232,.022,1.242,.043,umber,M.PLANK)
  q.box(0,2.057+i*.316,.241,.932,.029,.031,umber,M.PLANK)
 }
 q.ball(.502,1.693,.262,.05,brass,M.METAL)
 chair(q.sub(1.879,1.694,.446,floor),l)
 chair(q.sub(-1.887,1.084,-.381,floor),l)
 q.flat(0,.699,.644,1.328,.636,0x705030,M.FABRIC)
 lamps(q.sub(0,1.305),2.89,l)
 sign(q,0,3.062,3.065,.531,.136,'1121',brass,'Fraunces',651,5)
 const r=rng(11814)
 for(let s of [-1,1]){
  const p=q.sub(s*1.708,3.323,0,.831)
  p.pole(0,0,0,.168,.168,0x9d6146,M.STONE,.22,10)
  p.pole(0,0,.148,.056,.248,0xb57551,M.STONE,.244,10)
  for(let i=0;i<5;i++)strapLeaves(p,r.b(-.087,.103),.182,r.b(-.075,.094),r.b(.243,.398),r.b(.317,.678),r.pick(greens),r)
  bush(p,0,.249,0,.29,.349,0x476530,r,l,0xb34835)
  pots(q,s*2.084,2.868,r,l,.53,0xd9896e,1.421)
 }
 lampPost(q.sub(-2.818,3.889),2.393,l)
 // Short white pedestal in the garden immediately behind the lamp.
 const bird=q.sub(-2.181,3.89)
 bird.pole(0,0,.146,.108,.217,cream,M.STONE,.207,10)
 bird.pole(0,0,.236,.206,.202,trim,M.STONE,.084,10)
 bird.pole(0,0,.44,.296,.082,cream,M.STONE,.063,10)
 bird.pole(0,0,.711,.16,.065,trim,M.STONE,.284,10)
 bird.pole(0,0,.858,.061,.293,cream,M.STONE,.306,12)
 bird.pole(0,0,.916,.011,.266,glass,M.GLASS,.266,12)
}

function gallery(b,row,l,nav){
 const f=new Frame(b)
 garden1121(f,l,nav)
 if(nav){
  for(let key of ['1121flat','1121garage','1121back'])nav.poly(lincolnRoofs[key][0],.046)
  nav.rect(f,18.207,893.619,3.129,5.656,.062)
  nav.rect(f,16.275,893.619,1.126,3.887,.045)
  nav.disc(15.854,890.801,.093)
  for(let x of [20.676,25.346,29.58])nav.disc(x,902.307,.165)
  return
 }
 const [front,south,,north]=shell(b,50612,l,storm,cream,0x705f54,.494)
 const [,end,back]=shell(b,'1121back',l,storm,cream,0x6d6559,.498)
 const [,,rear,flank]=shell(b,'1121flat',l,storm,cream,0x797165,.513)
 const [garage,,work]=shell(b,'1121garage',l,0x655047,cream,0x796653,.218)
 // Porte cochere. Keep the light under the roof open through to the garage.
 roof(b,{9:[0],10:lincolnRoofs['1121drive'][1]},l,{color:storm,side:M.SHAKE,trim,shingles:0x756257,finish:M.ROOF})
 for(let x of [20.676,25.346,29.58]){
  f.box(x,1.548,902.307,.232,2.966,.238,cream,M.PLANK)
  f.box(x,.518,902.309,.36,.84,.356,clay,M.BRICK)
  if(l)f.box(x,.951,902.307,.399,.087,.402,trim,M.PLANK)
 }
 f.box(26.013,3.006,902.306,11.108,.171,.214,cream,M.PLANK)
 const q=f.sub(19.742,893.619,pi/2)
 coursing(front,12.989,.6,5.994,storm,l)
 for(let x of [-4.491,4.445]){
  sash(q,x,1.948,.032,2.65,1.579,3,trim,l,-2,glass)
  light(q,x,4.85,1.733,1.57,1,l,4)
 }
 light(q,0,4.935,2.318,1.319,2,l,3)
 porch1121(f,q,l)
 for(let s of [south,north]){
  for(let x of [-2.83,.066,2.746]){
   light(s,x,4.739,1.404,1.496,2,l,2,cream)
   sash(s,x,1.978,.013,1.533,1.489,2,cream,l,2,glass)
  }
  downspout(s,4.254,.021,5.943,iron,l,.642)
 }
 for(let x of [-2.516,.144,2.622])light(back,x,4.64,1.572,1.24,2,l)
 light(end,.382,4.802,1.269,1.399,2,l)
 light(rear,0,1.983,2.658,1.204,4,l)
 light(flank,.344,1.779,2.484,1.273,3,l)
 light(work,.081,1.986,2.611,1.011,4,l)
 garage.box(1.834,1.337,.051,3.067,2.548,.129,cream,M.PLANK)
 garage.box(1.835,1.279,.106,2.829,2.313,.096,0x755142,M.PLANK)
 transomDoor(garage.sub(-1.986,0),.015,.165,0x684434,cream,l,3)
 if(!l)return
 for(let i=-2;i<=2;i++)garage.box(1.835,1.286+i*.405,.166,2.834,.041,.039,0x573a31,M.PLANK)
 for(let i=-1;i<=1;i++){
  garage.front(1.835+i*.885,2.204,.177,.754,.223,glass,M.WINDOW,[0,0,1,1])
 }
 for(let x of [-6.328,6.399])q.box(x,3.198,.076,.089,5.439,.094,soot,M.PLANK)
 downspout(q,6.209,.109,5.957,smoke,l,.75)
}


function garden1121(f,l,nav){
 // Narrow side yard on the Lincoln side, brick-edged beds flanking
 // the front walk, and the long shared line of paving beside the house.
 clipped(f,l,nav,[
  [9.953,884.116,16.494,884.099,2.283,1.244,0x4c6631],
  [16.495,884.054,28.793,884.098,2.735,1.056,0x43502e],
  [9.797,885.106,9.991,888.939,1.544,1.043,0x546831],
  [26.319,903.325,40.777,903.31,1.815,.866,0x4e622d],
  [40.724,902.879,40.614,884.594,2.331,.986,0x4f683c]
 ])
 cedarFence(f.sub(41.153,893.554,pi/2),20.193,1.897,l,nav,0x71513e)
 cedarFence(f.sub(32.988,903.418),16.361,1.806,l,nav,0x754834)
 if(nav){
  nav.disc(14.697,887.884,.433)
  nav.disc(17.169,898.449,.412)
  nav.disc(11.552,897.121,.246)
  nav.disc(12.801,896.147,.143)
  nav.disc(15.85,891.438,.178)
  return
 }
 f.flat(20.502,.118,900.762,22.991,2.946,0x9d9587,M.AGGREGATE)
 for(let i=0;i<11;i++){
  const x=9.012+(i+.5)*2.087
  f.flat(x,.122,900.755,2.062,2.913,i%2?0xb7ad99:0xada28f,M.CONCRETE)
 }
 f.flat(12.943,.113,893.514,8.118,10.509,0x657639,M.GRASS)
 f.flat(12.592,.121,893.624,7.637,1.713,0x92604c,M.BRICKWALK)
 f.flat(15.314,.125,893.675,1.161,5.69,0x815343,M.BRICKWALK)
 f.flat(17.702,.119,886.988,8.78,1.122,0x92725a,M.GRAVEL)
 f.flat(17.85,.128,898.673,6.461,1.244,0xa8826c,M.BRICKWALK)
 f.flat(16.188,.12,884.773,9.46,.878,pebbles,M.GRAVEL)
 if(!l)return
 const r=rng(32647)
 for(let z of [892.766,894.473])for(let i=0;i<29;i++){
  let x=9.014+(i+.5)*.197
  f.box(x,.144,z,.19,.058,.106,tint(clay,r.b(.781,1.23)),M.BRICKWALK,31)
 }
 for(let [x,z,w,h,c]of [
  [14.697,887.884,1.383,2.396,0x5a7235],[13.662,886.193,1.572,2.248,0x566632],
  [15.494,888.375,.649,1.135,0x967932],[17.169,898.449,1.237,1.83,0x645934],
  [11.552,897.121,.855,1.617,0x6c6938],[12.619,897.947,1.162,1.712,0x685727],
  [16.301,890.633,.526,.731,0x687239],[17.269,889.196,.871,1.247,0x657235]
 ])bush(f,x,.119,z,w,h,c,r,l)
 gardenTree(f,17.358,885.636,5.389,2.23,0x99923c,191,l)
 gardenTree(f,12.801,896.147,6.188,3.263,0x818744,3171,l)
 if(l===2){
  for(let i=0;i<5;i++)strapLeaves(f,15.341+.317*i,.131,890.755,.452,.669,r.pick(greens),r)
 }
 lowGarden(f,r,l,[0xce8977,0xcd4834,0xc89b73,0xe0c68d,0xb0718f],[
  [17.143,889.201,4.053,2.29,26],[17.019,897.499,4.663,1.981,24],
  [14.302,890.717,2.392,2.32,19],[14.349,896.684,1.317,1.333,6],
  [10.61,889.781,2.747,1.743,13],[11.932,898.301,5.475,1.546,17]
 ])
}
