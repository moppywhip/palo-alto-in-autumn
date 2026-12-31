// Small courtyard building, four cottages and the Madrono apartment.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {pots} from './garden.js'
import {bench} from './props.js'
import {yew,bay,privet,laurel,olive,iron} from './palySouthGarden.js'

const dark=0x354833,clay=0xad6c4b

// Two wheels, the raised lip of the lid and a little recessed grab rail.
export function cart(f,l,c){
 for(const x of [-.247,.247])f.pipe([x-.044,.204,-.223],[x+.044,.204,-.223],.096,0x343433,M.MATTE,.097,8)
 f.box(0,.659,0,.524,.855,.552,c,M.MATTE,31)
 f.box(0,1.095,0,.582,.061,.614,tint(c,1.137),M.MATTE,31)
 if(!l)return
 f.box(0,1.129,-.239,.617,.079,.083,tint(c,.79),M.MATTE)
 f.box(0,1.117,.308,.233,.033,.064,c,M.MATTE)
 f.front(0,.874,.281,.16,.101,0xcdd2be)
 f.front(0,.871,.284,.138,.079,c)
 for(const x of [-.241,.241])f.box(x,.667,.283,.026,.803,.04,tint(c,1.132),M.MATTE)
}

function court(p){
 const y=p.y
 // The route into this court is through a covered opening. The side
 // path follows the angle of the outer wall.
 y.path(-570.083,1427.917,-569.217,1442.459,1.442,0xc0ae95)
 y.path(-569.764,1432.387,-566.636,1432.337,1.211,0xc0ae95,M.CONCRETE,.141)
 y.path(-575.642,1434.719,-565.962,1435.472,1.182,0xb18767,M.BRICKWALK,.137)
 y.path(-555.986,1419.626,-556.487,1440.573,1.228,0xab9a83)
 p.hedge(-580.723,1416.534,-571.851,1417.264,.892,.868)
 p.hedge(-568.234,1417.541,-557.461,1418.347,.94,.905,privet)
 p.border(-577.834,1415.657,-571.644,1416.093,.59,1.274,laurel,0xd9b19e)
 p.border(-568.412,1416.32,-560.736,1416.857,.661,1.534,olive,0xe3bd7d)
 p.tree(-577.642,1414.387,3.365,1.983,0xbd6533)
 p.plant(-558.433,1415.851,1.113,1.942,laurel)
 p.plant(-579.998,1414.178,.881,1.181,privet)
 p.border(-574.623,1429.366,-575.419,1440.853,.729,1.712,bay,0xb09ac7)
 p.border(-567.104,1429.809,-567.279,1431.074,.937,1.391,yew,0xcd6754)
 p.border(-568.039,1437.631,-568.213,1441.92,.718,1.743,laurel)
 p.at(-574.005,1432.355,-pi*.472,(q,l)=>bench(q,1.632,l))
 p.solid(-574.005,1432.355,.692,1.68)
 p.hedge(-543.973,1414.846,-544.451,1443.066,1.436,1.146,dark)
 p.rail(-543.381,1417.711,-543.703,1446.185,1.968,'boards',0x76543e)
 p.hedge(-555.351,1414.305,-555.525,1418.577,1.254,.984)
 // Pavement stripes mark the row of spaces along the east hedge.
 const row=new Frame(null,-547.501,1416.294,.015)
 for(let j=0;j<=9;j++){
  const t=row.sub(0,2.817*j)
  p.stone(t.x,t.z,4.44,.074,0xd6cba8,M.WHITELINE,.138,t.a)
  const [x,,z]=t.p(1.607,0,1.408)
  if(j<9)p.at(x,z,t.a,(q,l)=>{if(l)q.box(0,.207,0,.159,.148,1.645,0x989086,M.CONCRETE,31)})
 }
 for(const [j,k,c]of [[0,3,0xb3b3b0],[2,2,0x434744],[3,0,0xdedcce],[7,1,0x3c5562]]){
  const t=row.sub(-.046,2.817*(j+.5))
  y.car(t.x,t.z,t.a+(j===3?pi:0),k,c,.13)
 }
}

function twelve(p){
 p.border(-538.353,1418.653,-533.801,1418.383,.989,1.539,yew,0xcc7655)
 p.border(-531.441,1418.923,-528.539,1418.908,.911,1.495,privet)
 p.border(-537.963,1413.807,-533.634,1413.815,.712,1.106,laurel,0xe6d39a)
 p.border(-531.259,1413.831,-526.724,1413.758,.719,1.047,laurel)
 p.hedge(-527.974,1419.564,-528.087,1423.745,1.706,1.142,dark)
 p.hedge(-539.524,1417.585,-539.437,1434.992,1.348,1.371,bay)
 p.spire(-528.375,1417.55,7.917,1.164,-.876,.22)
 p.spire(-528.003,1417.763,7.343,1.008,1.073,.108)
 p.spire(-528.035,1418.201,8.631,.817,.395,-.34)
 p.rail(-522.272,1418.927,-522.15,1438.528,1.772,'boards',0x86614a)
 p.rail(-539.632,1435.047,-539.776,1445.581,1.712)
 p.at(-528.312,1433.228,-pi/2,(q,l)=>cart(q,l,0x41554c))
 p.barrier(-528.312,1433.228,.291)
 p.y.path(-527.881,1424.964,-526.191,1424.947,1.101,0xb9a990)
 p.y.car(-524.308,1434.028,-pi/2-.008,6,0xb1b4ad)
}

function sixteen(p){
 p.border(-519.867,1418.65,-515.204,1418.629,.665,1.24,privet,0xd8ce97)
 p.plant(-517.839,1417.897,.833,1.436,laurel)
 p.plant(-519.346,1417.313,.951,.838,0xb6694a)
 p.border(-513.198,1418.631,-510.238,1418.576,.64,1.214,yew)
 p.hedge(-509.285,1419.434,-509.185,1429.126,1.173,1.092,bay)
 p.tree(-509.343,1416.559,3.45,1.698,0x893d36)
 p.hedge(-520.439,1424.298,-520.007,1430.883,1.642,1.173,yew)
 p.rail(-521.865,1434.436,-521.909,1445.387,1.741)
 p.rail(-520.055,1444.312,-508.525,1444.319,1.697)
 p.border(-509.136,1432.916,-509.108,1438.076,.622,.985,laurel,0xd7816e)
 p.y.car(-505.563,1425.501,pi/2+.044,2,0x596672)
}

// A furled market umbrella between the two shutters.
function parasol(f,l){
 f.pole(0,0,0,2.194,.031,iron,M.METAL,.028,7)
 f.pole(0,0,.004,.078,.273,iron,M.METAL,.174,8)
 f.pole(0,0,.82,1.345,.212,dark,M.FABRIC,.069,9)
 f.pole(0,0,1.267,.087,.177,0x263c31,M.FABRIC,.17,9)
 f.ball(0,2.186,0,.042,iron,M.METAL,.072,.042,6)
 if(l)for(let i=0;i<8;i++){
  const q=f.sub(0,0,pi*i*.25)
  q.beam([.075,2.106,0],[.218,.774,0],.048,.047,tint(dark,i%2?1.164:1.052),M.FABRIC)
 }
}

function twenty(p){
 p.lamp(-501.438,1410.329)
 p.plant(-500.645,1418.091,1.171,1.399,privet)
 p.border(-499.969,1418.564,-496.674,1418.464,.817,1.128,laurel,0xda7259)
 p.border(-494.965,1418.856,-491.617,1418.743,.637,1.066,bay)
 p.plant(-492.73,1415.851,.698,.862,yew)
 p.tree(-492.252,1416.146,3.855,1.672,0x9d5437)
 p.at(-498.561,1418.31,0,parasol)
 p.barrier(-498.561,1418.31,.239)
 p.hedge(-502.136,1419.823,-502.044,1429.72,1.233,.816,laurel)
 p.rail(-485.414,1415.466,-485.845,1437.478,1.644,'boards',0x995230)
 p.hedge(-490.397,1419.922,-490.92,1427.296,1.165,1.019,privet)
 p.rail(-501.901,1430.28,-501.841,1436.57,1.709)
 p.rail(-501.841,1436.57,-500.906,1436.57,1.709)
 p.rail(-500.906,1436.57,-500.843,1444.251,1.709)
 p.border(-500.604,1441.322,-493.501,1441.334,.739,1.173,yew)
 for(let j=0;j<2;j++){
  const z=1432.237+j*.783
  p.at(-490.851,z,-pi/2,(q,l)=>cart(q,l,[0x334b5d,0x3c5041][j]))
  p.barrier(-490.851,z,.274)
 }
 p.y.path(-492.261,1434.794,-492.243,1442.83,6.403,0xbdae96,M.CONCRETE,.131)
 p.y.car(-487.797,1425.946,-pi/2+.024,1,0xb6bdba)
}

function twentyFour(p){
 p.border(-483.296,1418.731,-479.161,1418.757,.558,.958,0x64774a,0xe0c4b7)
 p.border(-477.329,1417.635,-473.703,1417.661,.561,.909,bay)
 p.plant(-473.916,1417.45,.658,1.846,yew)
 p.plant(-482.379,1418.478,.859,1.099,laurel)
 p.hedge(-471.875,1421.899,-472.103,1427.917,.834,.831,bay)
 p.rail(-467.404,1419.435,-467.033,1438.361,1.732,'boards',0x9f7050)
 p.rail(-485.816,1437.537,-485.613,1444.746,1.643)
 p.rail(-485.664,1444.728,-474.369,1444.766,1.704)
 p.border(-467.648,1423.567,-467.764,1430.984,.79,.688,0x7f833e,0xc7865b)
 p.at(-473.134,1436.795,-pi/2,(f,l)=>pots(f,0,0,rng(246),l,1.059,0xdf9061))
}

function madrono(p){
 const y=p.y,f=y.F[9]
 // These alternating flights connect the apartments. Only the ground
 // door and its lower landing are reachable from the pavement.
 p.barriers.push(g=>g.rect(f,-2.917,1.076,3.028,2.156,.032))
 p.barriers.push(g=>g.rect(f,-.088,.829,2.699,1.154,.031))
 for(const [x,z] of [[1.251,1.282],[4.284,1.279]])y.post(9,x,z,.083)
 p.hedge(-465.011,1417.971,-456.978,1418.069,.743,.927,yew)
 p.hedge(-456.956,1417.991,-454.341,1417.94,.841,1.017,bay)
 p.hedge(-453.684,1418.247,-452.543,1419.27,1.132,1.173,laurel)
 p.hedge(-452.514,1419.311,-452.527,1423.13,1.201,1.028,laurel)
 p.border(-464.64,1417.134,-457.439,1417.216,.574,.901,privet,0xd67a65)
 p.border(-452.349,1422.656,-452.09,1424.275,.811,1.159,laurel,0xc87557)
 p.border(-453.407,1426.403,-453.119,1429.773,.755,1.124,0x627a53)
 p.hedge(-451.86,1430.413,-451.423,1436.997,1.255,1.093,yew)
 p.border(-450.892,1431.321,-450.839,1437.055,.758,1.221,bay,0xf1cec1)
 p.plant(-452.477,1418.147,.687,1.883,yew)
 p.plant(-449.872,1437.65,.931,1.62,0x866640)
 p.hedge(-465.621,1418.687,-465.69,1430.091,1.516,1.22,dark)
 p.rail(-466.711,1437.918,-466.515,1444.394,1.571)
 // Shared back court, paved up to both three-door rows.
 y.path(-466.456,1443.526,-452.112,1443.605,9.1,0xada493,M.CONCRETE,.144,9.036)
 for(let i=0;i<5;i++){
  const z=1440.251+.712*i
  p.at(-465.835,z,-pi/2,(f,l)=>cart(f,l,[0x40493b,0x254e5f,0x344e40][i%3]))
  p.barrier(-465.835,z,.302)
 }
 p.at(-452.091,1437.93,-pi/2,(f,l)=>{
  for(let i=0;i<3;i++){
   const x=.326*i
   f.box(x,1.15,.217,.265,.485,.191,0xa6a593,M.METAL,29)
   f.disk(x,1.237,.321,.084,.084,0x434a45,M.METAL)
   f.pole(x,.232,.113,.824,.033,0x978e78,M.METAL)
  }
 })
}

export const westYards={49847:court,49846:twelve,49845:sixteen,49843:twenty,49836:twentyFour,49834:madrono}
