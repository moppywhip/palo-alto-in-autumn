// What is visible through the large panes at 310–320. The corner has two
// exposures, with a view from California through to the sidewalk on Birch.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {espresso} from './cookware.js'
import {room,paper,metal,ink,dark} from './calBirchJoinery.js'
const steel=0x626668,black=0x262826,blue=0x405574,oak=0x986144,stool=0x583e30
function treadmill(q,l){
 q.box(0,.112,0,.804,.167,1.926,black,M.MATTE)
 q.box(0,.197,0,.619,.035,1.883,0x4a4b4a,M.MATTE)
 q.box(0,.232,.767,.728,.111,.38,steel,M.METAL)
 for(let s of [-1,1]){
  const u=s*.382
  q.beam([u,.126,.802],[u,1.266,.54],.071,.083,steel,M.METAL)
  q.pipe([u,1.093,.53],[u,.947,-.126],.039,black,M.MATTE,.029,7)
  q.pipe([u,1.09,.53],[u,.995,.22],.041,metal,M.CHROME,.041,7,false)
 }
 q.box(0,1.182,.551,.813,.183,.211,black,M.METAL)
 q.box(0,1.434,.533,.471,.361,.122,dark,M.METAL)
 q.front(0,1.416,.597,.411,.262,0x292d2c,M.MATTE)
 if(l<2)return
 for(let j=0;j<8;j++)q.front((j-3.5)*.043,1.393,.601,.027,.042+(j*29%84)*.001,0x7a918d)
 q.disk(.247,1.201,.66,.039,.039,0x983f31,M.MATTE,7)
}
function rack(q,l,c){
 for(let s of [-1,1]){
  const u=.571*s
  q.box(u,.078,0,.128,.154,1.581,c,M.METAL,31)
  for(let z of [-.51,.516]){
   q.box(u,1.267,z,.069,2.326,.073,c,M.METAL,31)
   if(l===2)for(let i=0;i<14;i++)q.disk(u,.579+i*.097,z+.041,.012,.012,ink,M.METAL,6)
  }
  q.box(u,2.385,.003,.074,.079,1.128,0x38393b,M.METAL,15)
  q.box(u,1.179,.631,.083,.069,.245,0x5b5b55,M.METAL)
 }
 q.box(0,2.39,-.511,1.086,.136,.078,c,M.METAL,51)
 q.pipe([-.56,2.361,.501],[.56,2.361,.501],.027,steel,M.METAL)
 q.pipe([-1.097,1.249,.637],[1.097,1.249,.637],.023,metal,M.CHROME)
 for(let s of [-1,1]){
  const x=s*.718
  q.pipe([x,1.249,.637],[s*.978,1.249,.637],.034,steel,M.CHROME)
  for(let j=0;j<2;j++){
   const a=s*(.75+j*.089)
   q.pipe([a,1.249,.637],[a+s*.067,1.249,.637],.222,j?blue:0x43403c,M.MATTE,.222,l===2?14:8)
  }
  q.box(0,.237,s*.507,.351,.389,.079,steel,M.METAL,15)
 }
 q.box(0,.444,0,.354,.11,1.241,black,M.FABRIC,31)
}
function weights(q,l){
 for(let s of [-1,1])q.beam([1.188*s,.034,.347],[1.188*s,1.011,-.207],.104,.098,steel,M.METAL)
 for(let i=0;i<3;i++){
  const h=.34+i*.307,z=.12-.177*i
  q.box(0,h,z,2.44,.053,.302,dark,M.METAL)
  for(let j=0;j<8;j++){
   const x=(j-3.5)*.272,r=.091-.011*i
   const a=h+.025+r
   if(l===2)q.pipe([x,a,z-.138],[x,a,z+.138],.019,metal,M.CHROME,.019,6)
   for(let s of [-1,1]){
    q.pipe([x,a,z+.078*s],[x,a,z+.159*s],r,black,M.MATTE,r,7)
   }
  }
 }
}
export function club(q,l){
 if(!l)return
 room(q,l,88.151,103.33,4.111,12.834,0xaaa395,0x353938,M.MATTE,1)
 q.flat(99.515,.168,-6.236,2.936,11.091,0x5d8149,M.GRASS)
 for(let i=0;i<11;i++)q.flat(98.387,.17,-1.134-i, i%5?.451:1.064,.062,0xded9c0,M.MATTE)
 q.front(95.711,2.123,-12.826,10.119,3.352,0x64696a,M.MIRROR)
 for(let x of [90.305,94.701,98.993,102.091]){
  q.box(x,3.644,-6.27,.129,.037,9.671,0xfff0d6,M.GLOW)
  for(let z of [-2.421,-10.539])q.pole(x,z,3.654,.488,.012,dark,M.METAL,.012,6)
 }
 for(let x of [89.521,90.636,91.751])treadmill(q.sub(x,-2.035,-.163,.157),l)
 for(let [x,z,a,c] of [[94.254,-5.184,.046,blue],[91.161,-6.753,.318,steel],[101.891,-6.013,-pi/2,blue]])rack(q.sub(x,z,a,.157),l,c)
 weights(q.sub(96.209,-9.724,.102,.157),l)
 // Front desk and stacked towels inside the door.
 q.box(93.682,.642,-2.059,1.574,.952,.654,oak,M.VERTICAL_SIDING)
 q.box(93.682,1.146,-2.059,1.703,.067,.703,0xd1c7b4,M.STONE)
 q.box(93.208,1.298,-2.149,.39,.231,.047,dark,M.METAL)
 for(let i=0;i<3;i++)q.box(94.093,1.224+i*.084,-2.031,.336,.079,.301,paper,M.FABRIC)
}
function stools(q,l){
 const w=0x936545
 q.pole(0,0,.001,.059,.196,steel,M.METAL,.127,8)
 q.pole(0,0,.04,.704,.048,dark,M.METAL,.052,8)
 q.pole(0,0,.717,.044,.413,w,M.MAPLE,.418,12)
 for(let s of [-1,1]){
  const f=q.sub(s*.586,0,s*pi/2)
  f.box(0,.446,0,.399,.063,.398,stool,M.MAPLE,31)
  f.box(0,.743,-.188,.418,.19,.061,oak,M.MAPLE)
  for(let x of [-.161,.161]){
   f.box(x,.406,-.184,.039,.808,.04,stool,M.MAPLE,15)
   f.box(x,.217,.171,.042,.435,.04,stool,M.MAPLE,15)
  }
  if(l===2){
   q.pole(.191*s,0,.762,.11,.037,tint(paper,.973),M.GLAZE,.043,9)
   q.pole(.191*s,0,.87,.006,.039,0x5d3724,M.MATTE,.039,9)
  }
 }
}
export function cafe(q,l){
 if(!l)return
 room(q,l,76.236,87.569,3.446,8.317,0xe9d6b7,0xc49b70,M.STRIP_OAK)
 for(let u of [77.796,79.694,84.605,86.553]){
  stools(q.sub(u,-1.141,.075*u,.157),l)
  q.pole(u,-1.191,2.366,1.112,.012,dark,M.METAL,.012,5)
  q.pole(u,-1.191,2.192,.197,.189,0xd1a878,M.METAL,.072,12)
  q.pole(u,-1.191,2.171,.026,.148,0xffd295,M.GLOW,.145,9)
 }
 q.box(82.541,.611,-4.562,7.133,.928,.782,0x935535,M.VERTICAL_SIDING,31)
 q.box(82.54,1.103,-4.559,7.266,.09,.934,0xe4cba1,M.STONE)
 for(let x of [82.915,83.494])espresso(q,1,x,1.149,-4.565,metal)
 for(let j=0;j<3;j++){
  const x=80.816+j*1.754
  q.box(x,2.146,-7.569,1.518,1.325,.123,0x332d25,M.PLANK)
  sign(q,x,2.588,-7.495,1.248,.22,['ESPRESSO','POUR OVER','CHOCOLATE'][j],paper,'Serif',650,3)
  for(let i=0;i<6;i++){
   q.front(x-.173,2.362-i*.123,-7.487,.799-.104*(i%3),.026,0xe1be8c)
   q.front(x+.526,2.362-i*.123,-7.487,.167,.024,paper)
  }
 }
 // Three warm wooden shelves for roaster bags.
 for(let i=0;i<3;i++){
  const x=78.355,y=1.144+i*.392
  q.box(x,y,-7.21,2.041,.065,.337,oak,M.MAPLE)
  for(let j=0;j<7;j++){
   const u=x+(j-3)*.246
   q.box(u,y+.158,-7.149,.172,.256,.156,(j+i)%2?0x9f5f3c:0xa98354,M.MATTE,29)
   q.front(u,y+.156,-7.066,.102,.087,paper)
  }
 }
}
