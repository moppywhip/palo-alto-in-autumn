// Madrono to Castilleja. The three gates and the raised beds have
// different profiles even when seen from well down the block.
import {M,pi,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {bush,pots} from './garden.js'
import {chair,canopy,bench} from './props.js'
import {drift,yew,bay,privet,laurel,olive,cream,panel} from './palySouthGarden.js'

const brick=0xa86248
function patio(f,l){
 if(!l)return
 const q=f.sub(0,0,.22,.135)
 canopy(q,1.489,2.539,0x94c2b9,l,false)
 q.pole(0,0,.727,.048,.557,0x866545,M.PLANK,.56,14)
 q.pole(0,0,.774,.02,.528,0x8fa8a3,M.GLASS,.525,14)
 for(let i=0;i<4;i++){
  const t=q.sub(0,0,i*pi/2)
  t.beam([0,.004,.319],[0,.736,.227],.039,.033,0xb89058,M.METAL)
  const s=t.sub(.034,-.751,i%2?.163:-.081)
  chair(s,l,0x46474a,0xb58f62)
  if(l===2)for(const x of [-.207,.207]){
   s.beam([x,.619,.154],[x,.693,-.166],.039,.035,0xc7a471,M.METAL)
   s.beam([x,.413,.124],[x,.646,.139],.034,.032,0xb68b59,M.METAL)
  }
 }
 for(const [x,z] of [[-.204,.131],[.169,.192]]){
  q.pole(x,z,.802,.125,.055,0x525755,M.METAL,.069,7)
  q.pole(x,z,.927,.031,.079,0xcac2a4,M.METAL,.035,7)
 }
}

function thirty(p){
 p.lamp(-426.63,1410.329)
 const y=p.y,t=y.F[0].sub(-1.291,0)
 // Two raised brick beds run down the stairs. The western one turns
 // right and continues under the window opposite the woven chair.
 for(const sign of [-1,1]){
  const x=sign<0?-1.256:2.424,w=sign<0?.862:3.192
  p.barriers.push(g=>g.rect(t,x,2.142,w,1.486,.024))
  p.plan.push((b,l)=>{
   const f=new Frame(b,t.x,t.z,t.a),r=rng(2718+sign)
   f.box(x,.385,2.142,w,.567,1.489,brick,M.BRICK,31)
   f.box(x,.679,2.142,w+.056,.066,1.529,0x985839,M.BRICK,31)
   f.flat(x,.714,2.142,w-.185,1.307,0x59422e,M.SOIL)
   drift(f,x,2.166,w-.069,1.181,.594,privet,r,l,0xf9ead5,.716)
   if(l)for(let j=0;j<(sign<0?4:11);j++){
    const a=x+r.b(-.394,.394)*w,v=r.b(1.86,2.72),h=r.b(1.223,1.526)
    f.beam([a,.71,v],[a+.096,h,v+.056],.011,.012,laurel)
    f.ball(a+.096,h,v+.056,r.b(.029,.051),0xf3eadb,M.FLOWER,.037,.049,5)
   }
  })
 }
 p.barriers.push(g=>g.post(y.F[0],.614,.747,.362))
 p.barriers.push(g=>g.post(y.F[0],-2.437,.573,.189))
 // Continuous wood-chip bed to the edge of both sidewalks. There is
 // a second strip of chips between the sycamore and the crossing.
 p.plan.push(b=>b.poly([[-425.899,1413.082,-410.795,1413.082,-410.762,1421.688,-423.012,1421.746,-423.02,1424.642,-428.166,1424.642,-426.326,1413.687]],.112,0x75553d,M.SOIL))
 p.stone(-419.334,1410.333,15.376,1.416,0x956f4d,M.SOIL,.112)
 p.at(t.x,t.z,t.a,(f,l)=>{
  const r=rng(2713)
  for(const s of [-1,1]){
   drift(f,s*2.016,3.508,1.777,1.014,.836,olive,r,l,0x9782b2)
   drift(f,s*1.708,4.946,1.582,1.036,.646,0x95a38d,r,l,0xe6d0da)
   drift(f,s*2.524,6.514,3.317,1.004,.732,0x7e8b60,r,l,0x997bad)
  }
  drift(f,-4.648,3.388,3.276,1.135,.794,0x7d865e,r,l)
  drift(f,4.475,3.846,3.432,1.276,.891,yew,r,l,0xe9dacc)
  for(const x of [-3.311,-4.575,-5.726])
   bush(f,x,.117,3.121,.352,1.533,0x996d3f,r,l)
 })
 p.spire(-425.289,1419.798,7.443,1.194,1.061,.203)
 p.spire(-425.521,1419.728,8.532,1.113,-1.323,-.121,0x304434)
 p.spire(-425.316,1420.139,8.251,.941,.018)
 p.spire(-425.156,1424.221,7.672,1.149,-1.172,.252,0x42523b)
 p.rail(-428.701,1427.856,-430.76,1440.254,1.901,'boards',0x76503b)
 p.rail(-430.761,1440.254,-417.369,1440.113,1.884,'boards',0x836148)
 p.border(-424.089,1425.242,-424.093,1432.747,.893,1.456,laurel,0xceb79f)
 p.hedge(-428.047,1428.336,-429.651,1438.853,1.231,.984,bay)
 p.rail(-407.494,1418.621,-407.432,1438.281,1.884,'boards',0x744e3b)
 p.at(-410.427,1430.937,.02,patio)
 p.barrier(-410.427,1430.937,.903)
 p.at(-411.938,1432.801,-pi/2,(q,l)=>pots(q,0,0,rng(203),l,1.373))
}

// A little house-shaped book cabinet on the edge of the hedge.
function bookBox(f,l){
 const pine=0x7b452b,c=0xc87143
 f.box(0,.625,0,.125,1.071,.129,pine,M.PLANK)
 f.box(0,1.298,0,.691,.596,.369,c,M.PLANK,31)
 f.box(0,1.008,.014,.776,.061,.468,pine,M.PLANK)
 f.b.tri(f.p(-.336,1.587,.186),f.p(.336,1.587,.186),f.p(0,1.826,.186),c,M.PLANK)
 for(const sign of [-1,1]){
  f.beam([0,1.83,0],[sign*.409,1.565,0],.063,.514,0x8b4835,M.PLANK)
  f.front(sign*.153,1.312,.187,.255,.461,0x3d4b48,M.MATTE)
 }
 if(l){
  const r=rng(3317)
  for(let i=0;i<11;i++){
   const x=(i-5)*.049,h=r.b(.183,.368)
   if(!x)continue
   f.box(x,1.081+h/2,.195,.041,h,.021,r.pick([0x9d3435,0x6b8265,0x678888,0xd8c195,0xa95d3d]),M.PLANK)
   f.front(x,1.134,.208,.037,.015,cream)
  }
  f.box(0,1.339,.211,.037,.512,.046,pine,M.PLANK)
  f.disk(0,1.691,.189,.052,.052,pine,M.METAL)
 }
}

function thirtySix(p){
 const y=p.y
 // Gate opening and curved white caps between the lower brick returns.
 const rim=0xe4d8c5
 for(const x of [-396.513,-394.688])p.pier(x,1413.663,.371,.928,rim)
 // The side-hung gate rests open against the return of the hedge.
 p.at(-394.632,1414.426,pi*.489,(q,l)=>panel(q,1.449,.736,rim,l,.269))
 p.line(-394.659,1413.738,-394.599,1415.111,.045)
 p.wall(-403.575,1413.667,-396.679,1413.667,.416,brick,.257,M.BRICK)
 p.wall(-394.535,1413.666,-388.007,1413.661,.421,brick,.254,M.BRICK)
 p.hedge(-403.241,1414.064,-396.941,1414.081,.817,.982,yew)
 p.hedge(-394.161,1414.114,-388.401,1414.12,1.034,1.051,yew)
 p.hedge(-403.357,1414.298,-403.346,1419.472,.964,.912,privet)
 p.hedge(-388.303,1414.167,-388.617,1422.803,1.654,1.163,privet)
 p.plant(-396.976,1415.439,.588,.967,laurel)
 p.plant(-394.157,1415.917,.575,.85,privet)
 p.border(-402.731,1418.163,-396.768,1418.16,.602,1.028,bay,0xe4dad1)
 p.border(-394.688,1418.136,-390.785,1418.23,.853,1.101,laurel,0xc97454)
 p.at(-400.928,1413.413,pi,bookBox)
 p.barrier(-400.928,1413.413,.193)
 // Taller matching gate at the car court, behind the street parking.
 for(const x of [-407.237,-404.047])p.pier(x,1421.966,.266,1.794,rim)
 p.at(-405.642,1421.966,pi,(q,l)=>panel(q,2.913,1.578,cream,l,.335))
 p.line(-407.241,1421.966,-404.028,1421.966,.072)
 p.rail(-388.007,1422.626,-388.019,1431.789,1.816,'boards',0x5f4736)
 p.border(-403.561,1426.813,-401.384,1426.647,1.097,1.276,0x586b4b)
 y.car(-405.667,1417.958,-pi/2-.002,2,0x2f363d)
}

function fifty(p){
 const y=p.y,grey=0x746451
 p.rail(-387.811,1413.567,-384.551,1413.567,.893,'diamond',grey)
 p.rail(-378.884,1413.572,-370.312,1413.572,.889,'diamond',grey)
 p.rail(-368.397,1413.578,-358.674,1413.578,.909,'diamond',grey)
 p.rail(-358.677,1413.573,-358.939,1421.375,.888,'diamond',grey)
 p.pier(-370.242,1413.567,.244,.947,grey,false,M.PLANK)
 p.pier(-368.46,1413.567,.244,.947,grey,false,M.PLANK)
 p.hedge(-378.257,1414.095,-370.841,1414.102,.616,.821,privet)
 p.hedge(-368.151,1414.195,-359.709,1414.309,.653,.917,privet)
 p.hedge(-385.179,1414.231,-385.206,1421.87,.967,.855,yew)
 p.border(-377.642,1419.146,-370.867,1419.26,.847,1.218,laurel,0xe2d9ab)
 p.border(-367.887,1419.435,-364.367,1419.47,.626,.941,privet,0xcb6872)
 p.border(-361.613,1420.059,-359.278,1420.146,1.361,1.755,laurel)
 p.plant(-377.864,1415.877,.653,.832,yew)
 p.plant(-370.91,1415.74,.779,.847,privet)
 p.plant(-367.857,1415.897,.703,.867,privet)
 p.tree(-361.815,1415.312,3.979,2.126,0xc98339)
 p.rail(-358.961,1421.355,-359.187,1443.032,1.835,'boards',0x7d5035)
 y.path(-364.375,1419.967,-369.053,1416.131,1.046,0xaaa08b,M.AGGREGATE,.133)
 y.car(-382.472,1419.749,-pi/2-.007,3,0x46515c)
 y.car(-379.86,1419.584,-pi/2+.032,4,0x3a4142)
}

function fiftyGarden(p){
 const y=p.y
 // Long narrow reflecting pool and pale surround of the new rear wing.
 y.path(-381.668,1439.91,-361.588,1440.027,5.667,0xd9ceba,M.TRAVERTINE,.155)
 y.path(-372.351,1430.876,-372.436,1437.631,11.389,0xc7bda7,M.TRAVERTINE,.148)
 p.at(-373.061,1440.509,.006,(q,l)=>{
  q.flat(0,.173,0,14.437,2.325,0x47989c,M.MILLPOND)
  for(const x of [-7.277,7.277])q.box(x,.169,0,.164,.065,2.591,cream,M.TRAVERTINE,31)
  for(const z of [-1.231,1.231])q.box(0,.169,z,14.397,.065,.164,cream,M.TRAVERTINE,31)
  if(l===2)for(let j=0;j<4;j++)q.flat(-6.862+j*.348,.176,0,.337,2.202,tint(0x5bacae,1.051-j*.041),M.MILLPOND)
 })
 p.solid(-373.067,1440.509,14.67,2.49,.006)
 p.at(-367.874,1435.947,pi*.41,(q,l)=>patio(q,l))
 p.barrier(-367.874,1435.947,.892)
 p.border(-380.369,1443.788,-361.895,1443.912,.801,1.222,laurel,0xe8c9a3)
 p.hedge(-360.527,1429.686,-360.718,1444.578,1.608,1.164,bay)
 p.rail(-389.838,1444.572,-359.587,1444.749,1.783,'boards',0x805639)
 p.rail(-390.019,1433.884,-389.857,1444.573,1.74,'boards',0x79583d)
}

function fiftyFour(p){
 p.hedge(-347.551,1418.903,-344.271,1418.893,.823,.952,yew)
 p.hedge(-341.473,1418.906,-337.87,1418.96,.914,1.055,yew)
 p.hedge(-348.156,1413.606,-348.249,1418.642,.664,1.141,privet)
 p.border(-347.143,1413.939,-343.822,1413.938,.721,1.247,0x807a51,0xe2b78c)
 p.border(-341.351,1413.91,-336.794,1413.826,.645,1.258,0x6e7f52,0xb87070)
 p.plant(-344.226,1417.779,.739,.757,laurel)
 p.plant(-341.305,1417.733,.719,.755,laurel)
 p.plant(-349.011,1421.151,.817,1.139,yew)
 p.spire(-347.579,1418.478,6.417,1.034,.121,.291,0x3a5737)
 p.spire(-337.612,1419.241,5.894,1.068,-.021,-.131,0x4a623c)
 p.hedge(-335.932,1418.852,-334.214,1422.602,1.803,1.342,laurel)
 p.hedge(-334.246,1422.644,-334.257,1437.522,1.891,1.281,laurel)
 p.rail(-334.964,1423.902,-334.798,1445.141,1.896,'boards',0x76503a)
 p.rail(-334.798,1445.141,-357.853,1445.045,1.766,'boards',0x846148)
 p.hedge(-357.326,1420.347,-357.585,1440.64,1.836,1.678,yew)
 p.border(-335.373,1419.326,-333.842,1414.626,1.024,1.177,privet,0xd1968d)
 p.at(-344.936,1430.772,.103,(f,l)=>bench(f,1.994,l))
 p.solid(-344.936,1430.772,1.931,.512,.103)
 p.y.car(-353.667,1419.076,-pi/2+.004,0,0xe5e4de)
}

export const middleYards={49840:thirty,49917:thirtySix,49933:fifty,65882:fiftyGarden,49865:fiftyFour}
