// The Castilleja carport, the front and side gardens at 92, and the
// small walled court of the converted garage across Mariposa.
import {M,pi,rng,sin,cos} from './palette.js'
import {Frame} from './mesh.js'
import {pots} from './garden.js'
import {bench} from './props.js'
import {basket} from './sport.js'
import {yew,bay,privet,laurel,olive,cream,cedar,iron,panel} from './palySouthGarden.js'
import {cart} from './palySouthWestYards.js'

const wine=0x874737,sage=0x88967c,plaster=0xe5cebc,plum=0x69382f

function sixtyTwo(p){
 const y=p.y
 // Queen palm and heavy planting visible across the corner.
 p.hedge(-313.853,1414.437,-306.137,1414.411,1.69,1.277,yew)
 p.hedge(-306.041,1414.417,-305.013,1414.496,1.486,1.109,bay)
 p.hedge(-302.671,1414.116,-296.817,1414.197,1.306,1.354,laurel)
 p.hedge(-296.842,1414.236,-295.153,1416.341,1.59,1.49,laurel)
 p.hedge(-294.996,1416.333,-294.574,1422.38,1.807,1.153,privet)
 p.hedge(-314.139,1415.093,-313.96,1424.39,1.862,1.24,bay)
 p.hedge(-313.981,1424.407,-313.845,1437.018,2.006,1.284,yew)
 p.border(-312.069,1415.534,-306.84,1415.632,1.946,1.381,0x7c633c,0xc56f5e,false)
 p.border(-302.354,1418.341,-297.926,1418.414,.967,1.161,laurel,0xb17486)
 p.border(-306.019,1416.212,-305.098,1417.968,.874,1.368,0x627e53,0xd4904d)
 p.border(-310.21,1425.124,-305.127,1424.978,1.186,1.356,0x748551)
 p.plant(-312.262,1416.143,1.149,2.416,laurel,0xe0b47a)
 p.plant(-309.868,1416.449,.97,1.666,wine)
 p.plant(-302.135,1416.035,.861,1.221,0x7e543f)
 p.tree(-311.729,1431.871,4.306,2.097,0x566b42)
 p.rail(-294.005,1421.831,-293.94,1444.762,1.849,'boards',0x744c32)
 p.rail(-293.922,1444.594,-314.198,1444.671,1.787,'boards',0x956245)
 p.hedge(-314.195,1441.938,-314.175,1445.367,2.331,1.426,privet)
 // White twin slatted gate across the front of the carport.
 p.at(-313.911,1439.578,pi/2,(f,l)=>{
  for(const side of [-1,1]){
   const t=f.sub(side*1.177,0)
   t.box(0,.708,0,2.327,1.143,.087,0xc4bbb3,M.VERTICAL_SIDING,31)
   for(const x of [-1.171,1.171])t.box(x,.737,0,.081,1.209,.113,cream,M.METAL)
   if(l)for(let i=-10;i<=10;i++)
    t.box(i*.109,.748,.048,.061,1.157,.033,cream,M.METAL,29)
  }
 })
 p.line(-313.915,1437.233,-313.909,1441.911,.068)
 const q=new Frame(null,-301.48,1431.71,.0164),f=q.sub(-6.212,8.242,pi/2)
 p.barriers.push(g=>{
  for(const u of [-2.642,2.642])for(const v of [-2.273,2.928])g.post(f,u,v,.112)
  for(const k of [-1,1])g.post(q,-.132+k*2.896,7.996,.082)
 })
 y.path(-305.218,1439.688,-299.181,1439.855,4.081,0xb7a78f,M.AGGREGATE,.143)
 y.path(-301.761,1430.037,-301.809,1441.739,1.496,0xbaa485,M.AGGREGATE,.146)
 y.car(-308.21,1438.494,pi+.006,1,0xc5bfaa)
 y.car(-308.212,1440.834,pi-.015,3,0x3e4548)
}

function eightySix(p){
 // Bright silvery perennials in front of the timbers, filtered green
 // behind. A pair of hipped pillars flanks the side gate at the rear.
 p.border(-289.543,1416.859,-285.432,1416.875,1.637,1.673,0x919f8a,0xe4e0c1)
 p.border(-283.465,1417.248,-279.179,1417.197,1.581,1.626,sage,0xf3eedb)
 p.border(-289.517,1414.388,-286.073,1414.278,.728,1.148,0x6c7d51,0xa797b2)
 p.border(-283.597,1414.823,-279.168,1414.83,.826,1.031,0x687b4a,0xce846d)
 p.hedge(-289.641,1419.821,-289.747,1427.329,1.416,.836,privet)
 p.hedge(-278.183,1416.843,-278.256,1426.486,1.652,1.124,yew)
 p.tree(-288.376,1417.283,3.841,1.31,0xb7803d)
 p.plant(-290.018,1418.757,.736,1.625,0x718450)
 p.plant(-281.809,1418.239,.958,1.195,laurel)
 p.rail(-277.137,1427.124,-277.129,1445.777,1.763,'boards',0x75604b)
 p.rail(-286.107,1445.653,-277.129,1445.777,1.857)
 p.border(-283.865,1433.721,-280.117,1433.639,.785,1.467,laurel,0xe6b582)
 p.border(-288.643,1433.81,-286.417,1433.777,.785,1.292,laurel,0xe6b582)
 for(const [z,c] of [[1431.238,0x20495e],[1432.062,0x395346]]){
  p.at(-293.511,z,-pi/2,(q,l)=>cart(q,l,c))
  p.barrier(-293.511,z,.315)
 }
 p.y.path(-285.152,1433.702,-285.203,1435.945,1.148,0xc5b799)
}

// Low white pickets follow the clipped corner on both streets. Front
// pillars and lanterns face Churchill, the garage door faces Mariposa.
function ninetyTwo(p){
 const y=p.y,white=0xecece5,c=0xc39d7e
 p.rail(-276.217,1413.665,-267.446,1413.669,.871,'pickets',white)
 p.rail(-265.546,1413.66,-257.591,1413.682,.869,'pickets',white)
 p.rail(-257.591,1413.682,-256.917,1414.417,.87,'pickets',white)
 p.rail(-256.917,1414.417,-256.886,1430.041,.867,'pickets',white)
 p.rail(-256.879,1431.771,-256.888,1434.232,.902,'pickets',white)
 p.rail(-256.888,1434.232,-261.48,1434.104,.941,'pickets',white)
 for(const x of [-267.427,-265.57])p.pier(x,1413.682,.394,1.244,c,true)
 p.rail(-265.673,1413.861,-265.443,1415.233,.976,'pickets',white)
 p.rail(-276.248,1413.706,-276.176,1429.846,.876,'pickets',white)
 p.hedge(-258.107,1415.235,-258.059,1419.218,1.698,1.052,privet)
 p.hedge(-257.964,1419.099,-257.937,1426.766,1.661,1.193,laurel)
 p.hedge(-257.893,1426.802,-257.881,1429.741,1.147,1.035,bay)
 p.border(-273.419,1415.073,-267.958,1415.024,1.116,1.292,0x65744e,0xc99093)
 p.border(-264.938,1414.983,-259.351,1414.977,1.338,1.273,0x72845f,0xe6b781)
 p.border(-270.796,1418.829,-266.919,1418.981,.789,1.292,yew)
 p.border(-265.773,1418.909,-262.128,1418.785,.827,1.069,laurel,0xeeb5b3)
 p.border(-260.103,1423.073,-260.003,1429.047,.666,.794,bay,0xe9b494)
 p.plant(-263.387,1415.688,.986,1.743,laurel)
 p.plant(-272.178,1415.034,.961,1.473,yew)
 p.plant(-258.032,1420.693,.853,2.224,privet)
 p.tree(-272.716,1416.392,3.462,1.258,0x8f5441)
 p.tree(-262.074,1415.524,3.113,1.495,0xb17835)
 y.path(-266.627,1417.151,-259.088,1417.201,1.103,0xb18467,M.BRICKWALK,.141)
 y.path(-259.388,1417.094,-259.219,1430.898,1.204,0xba8868,M.BRICKWALK,.14)
 p.rail(-276.234,1429.861,-276.107,1444.961,1.784,'boards',0x865c41)
 p.rail(-276.107,1444.961,-258.855,1444.836,1.805,'boards',0x73604b)
 p.border(-261.562,1443.716,-257.929,1443.704,.732,1.188,privet)
 p.at(-260.012,1442.915,.123,(q,l)=>pots(q,0,0,rng(9293),l,1.315,0xb9634e))
 y.car(-259.076,1436.649,pi-.018,1,0xe5e5dc)
}

// The retaining wall of 96 curves inward along the orange pavers.
function gateReturn(p,x,z,side){
 let a=x,b=z
 for(let j=1;j<=6;j++){
  const angle=j*pi/12,X=x+.857*(1-cos(angle)),Z=z-side*.857*sin(angle)
  p.wall(a,b,X,Z,1.101,plaster,.252)
  p.at(X,Z,0,f=>f.pole(0,0,.101,1.104,.129,plaster,M.STUCCO,.129,7))
  a=X;b=Z
 }
 p.wall(a,b,a+1.126,b,1.102,plaster,.252)
}

function ninetySix(p){
 const y=p.y
 p.wall(-238.036,1414.864,-238.03,1433.065,1.133,plaster,.241)
 p.wall(-238.034,1438.423,-238.033,1443.483,1.139,plaster,.239)
 gateReturn(p,-238.032,1433.065,-1)
 gateReturn(p,-238.033,1438.423,1)
 p.hedge(-238.342,1414.856,-238.344,1433.627,1.187,.771,yew)
 p.hedge(-238.335,1438.101,-238.317,1443.463,1.175,.738,yew)
 p.wall(-238.021,1414.808,-237.048,1413.709,1.145,plaster,.232)
 p.wall(-237.048,1413.709,-229.796,1413.701,1.145,plaster,.232)
 p.wall(-227.994,1413.704,-206.104,1413.731,1.149,plaster,.234)
 p.hedge(-226.464,1414.539,-210.864,1414.521,1.598,1.095,laurel)
 p.border(-236.987,1415.282,-230.466,1415.243,1.244,1.359,privet,0xdec7ae)
 p.border(-236.863,1419.966,-236.939,1431.114,1.627,1.365,yew)
 p.border(-233.811,1430.452,-233.831,1433.223,.768,1.019,laurel,0xd37c6d)
 p.border(-233.872,1438.76,-233.793,1442.717,.997,.938,bay,0xd36851)
 for(const [x,z] of [[-229.776,1413.709],[-228.047,1413.71]])
  p.pier(x,z,.254,1.137,plaster)
 // Heavy rounded cedar gate. The smaller leaf opens onto the tile walk.
 p.at(-229.796,1414.443,pi/2,(q,l)=>panel(q,1.491,1.131,0x785139,l,.212))
 p.line(-229.796,1413.685,-229.796,1415.189,.074)
 y.path(-228.939,1413.039,-228.902,1429.03,1.353,0xb58867,M.HERRINGBONE,.141)
 y.path(-235.26,1435.692,-235.961,1427.645,1.191,0xb78967,M.HERRINGBONE,.128)
 y.path(-236.482,1427.631,-228.775,1427.642,1.172,0xb78967,M.HERRINGBONE,.131)
 y.path(-228.945,1427.22,-220.632,1427.198,2.916,0xc79571,M.TRAVERTINE,.132)
 p.rail(-238.03,1443.573,-207.054,1443.736,1.871,'boards',0x785746)
 p.rail(-205.94,1414.016,-205.893,1443.74,1.935,'boards',0x816553)
 p.at(-234.139,1434.467,pi/2,(q,l)=>pots(q,0,0,rng(961),l,1.572,0xeac4ab))
 p.at(-234.117,1437.518,pi/2,(q,l)=>pots(q,0,0,rng(962),l,1.267,0xefb5a5))
 p.barrier(-234.139,1434.467,.261)
 p.barrier(-234.117,1437.518,.213)
 p.tree(-234.603,1432.487,5.997,2.711,0x859147)
 p.tree(-234.517,1420.622,4.252,2.371,0x586e45)
 p.tree(-223.811,1416.916,3.476,1.615,0x787846)
 p.plant(-236.086,1432.828,.691,.863,privet,0xdd735c)
 p.plant(-236.019,1438.361,.813,.917,privet,0xee9171)
 p.plant(-231.168,1428.142,.904,1.119,laurel)
 p.border(-220.343,1418.744,-210.346,1418.796,.828,1.164,laurel,0xc6abb9)
 p.at(-223.626,1425.931,pi,(q,l)=>bench(q,1.813,l))
 p.solid(-223.626,1425.931,1.801,.534)
 p.at(-226.918,1428.575,.085,(q,l)=>pots(q,0,0,rng(969),l,1.328,0xf7c185))
}

function mission(p){
 const y=p.y
 y.post(3,-4.614,1.106,.134)
 y.post(3,-1.107,1.106,.13)
 p.wall(-431.303,1444.994,-426.938,1445.619,1.79,0xebce9c,.294,M.STUCCO,0xa85542)
 p.rail(-431.301,1444.945,-431.807,1448.011,.747,'iron',iron)
 p.rail(-432.357,1451.607,-433.469,1458.215,.796,'iron',iron)
 p.border(-430.73,1445.658,-427.631,1446.108,1.315,1.626,0x757949)
 p.border(-431.784,1452.161,-432.708,1457.619,.924,1.093,privet,0xd86957)
 p.tree(-430.106,1446.916,4.194,1.87,olive)
 p.plant(-428.508,1451.1,.899,1.039,0x8f4e40)
}

function castillejaGrey(p){
 p.wall(-314.645,1449.781,-314.704,1455.019,.474,0xb59977,.214,M.STONE)
 p.border(-313.346,1450.369,-313.384,1454.226,.573,1.214,0x81945a)
 p.rail(-298.439,1444.877,-293.593,1444.861,1.668,'boards',cedar)
 p.stone(-313.216,1452.102,2.984,4.497,0xb39b74,M.GRAVEL)
 p.y.car(-308.348,1447.106,pi-.073,2,0xd3d2c7)
}

function picketHouse(p){
 p.rail(-265.883,1445.76,-256.92,1445.731,1.005,'pickets',cream)
 p.rail(-256.921,1445.731,-256.93,1453.383,.967,'pickets',cream)
 p.rail(-256.929,1455.006,-256.967,1460.036,.969,'pickets',cream)
 p.border(-265.757,1448.153,-265.725,1452.823,.837,1.073,laurel,0xd47158)
 p.plant(-265.281,1448.131,.878,1.012,yew)
 p.plant(-259.261,1446.858,.921,.914,privet)
 p.tree(-263.127,1448.269,3.796,1.277,0xc2823e)
}

function clerestory(p){
 const y=p.y
 for(const x of [-2.117,.203,2.369,5.282])y.post(3,x,1.177,.066)
 p.wall(-238.102,1444.196,-238.117,1452.39,.411,0xa28a6e,.381,M.STONE)
 p.border(-237.529,1444.411,-237.562,1452.267,.674,1.026,bay,0xe48273)
 p.border(-236.313,1445.293,-236.301,1451.193,.782,1.629,0x75876d,0xc0aea0)
 p.tree(-234.864,1447.744,4.265,1.313,0xaf5940)
 p.at(-235.028,1451.031,pi,(f,l)=>basket(f,l,null,.214))
 p.barrier(-235.028,1450.046,.15)
}

export const eastYards={
 49899:sixtyTwo,49935:eightySix,49857:ninetyTwo,49856:ninetySix,
 49916:mission,49934:castillejaGrey,49918:picketHouse,66789:clerestory
}
