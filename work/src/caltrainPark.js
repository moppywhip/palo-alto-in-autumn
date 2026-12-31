// South end of Park Boulevard, beyond the playable edge at Sheridan.
// Local u is distance south along Park, v is positive towards Stanford.
// The southbound cycle lane splits the two approaches to Page Mill.
import {Frame,segment} from './mesh.js'
import {M,ceil,hypot,pi} from './palette.js'
import {pic,textFit} from './atlas.js'
import {bikeMark,blade,head,stopWord,stopPost} from './junctions.js'
import {turn} from './calAvenuePaint.js'

const white=0xebe6d8,gold=0xe5b248,cycle=0x5d936b,half=pi*.5
const angle=1.484027
const park=b=>new Frame(b,-312.124,2795.022,angle)

function stripe(q,u,v,U,V,w=.116,c=white,h=.015){
 const [x,,z]=q.p(u,0,v),[X,,Z]=q.p(U,0,V),s=segment(q.b,x,z,X,Z)
 s.flat(0,h,0,s.len,w,c,M.WHITELINE)
}
function axial(f,u,U,v,w=.117,c=white,h=.015){
 f.flat((u+U)/2,h,v,U-u,w,c,M.WHITELINE)
}
function stencil(f,u,v,a,t){
 const img=t==='only'?pic('Park/ONLY',145,201,c=>
  textFit(c,'ONLY',72,100,134,197,'Narrow',700,'#f1efdf',2)):t==='stop'?stopWord():turn(t)
 const q=f.sub(u,v,a)
 q.flat(0,.023,0,t==='stop'?2.18:2.013,t==='stop'?1.94:t==='only'?2.24:2.94,white,M.SIGN,img)
}
function bridge(b,_,l){
 const f=park(b)
 // Dashed conflict area on the north approach. The solid green
 // resumes at the near guard and goes right across the bridge.
 for(let k=0;k<6;k++){
  const u=-10.772+k*3.69,v=3.231-k*.142
  axial(f,u-.708,u+.708,v,1.773,cycle,.011)
  for(const s of [-1,1])axial(f,u-.729,u+.729,v+.895*s,.124)
 }
 axial(f,9.588,56,2.486,1.786,cycle,.011)
 for(const v of [1.593,3.379])axial(f,9.588,56,v,.143)
 for(const h of [-.115,.115]){
  axial(f,-47.1,-28.93,h,.097,gold)
  stripe(f,-28.93,h,-1.308,-1.749+h,.097,gold)
  axial(f,-1.308,56,-1.749+h,.097,gold)
 }
 for(const s of [-1,1])axial(f,-47.1,-28.93,s*3.035)
 stripe(f,-28.93,-3.035,3.923,-5.152)
 axial(f,3.923,23.316,-5.152)
 for(let u=24.6;u<47;u+=4.51)axial(f,u,u+1.54,-5.152)
 axial(f,48.585,56,-5.152)
 stripe(f,31.64,-10.411,34.88,-11.476,.263)
 for(const h of [-.102,.102])stripe(f,34.92+h,-11.563,22.91+h,-31.365,.104,gold)
 if(l){
  stencil(f,10.86,5.005,half,'only')
  stencil(f,15.932,5.005,half,'right')
  stencil(f,11.716,.029,half,'split')
  stencil(f,33.049,-14.586,2.598,'stop')
  bikeMark(f.sub(-23.674,-5.346,-half),l)
  bikeMark(f.sub(18.04,2.474,half),l)
 }
}

function ladder(f,u,v,a,n,width,pitch){
 const q=f.sub(u,v,a)
 for(let i=0;i<n;i++)q.flat(0,.017,(i-(n-1)/2)*pitch,width,.544,white,M.WHITELINE)
 for(const s of [-1,1])q.flat(width*s*.5,.019,0,.126,pitch*n-.334,white,M.WHITELINE)
}
function mill(b,_,l){
 const f=park(b)
 axial(f,56,92.644,2.486,1.786,cycle,.011)
 for(const v of [1.593,3.379])axial(f,56,92.644,v,.143)
 axial(f,56,92.644,-5.152)
 for(const s of [-1,1])axial(f,56,92.644,-1.749+s*.115,.097,gold)
 axial(f,92.752,93.018,2.456,8.212,white,.018)
 axial(f,114.005,114.258,-2.816,5.301,white,.018)
 for(const [u,v,w] of [[102.528,-11.862,7.177],[109.66,10.653,6.484]])
  f.flat(u,.018,v,w,.221,white,M.WHITELINE)
 ladder(f,94.66,-.023,0,11,2.61,1.241)
 ladder(f,112.368,.062,0,10,2.608,1.168)
 ladder(f,104.445,-10.075,half,10,2.736,1.16)
 ladder(f,104.831,8.951,half,10,2.807,1.189)
 for(const v of [-.112,.112]){
  f.flat(106.243+v,.015,22.08,.109,22.64,gold,M.WHITELINE)
  f.flat(106.243+v,.015,-25.25,.109,26.46,gold,M.WHITELINE)
 }
 f.flat(102.803,.015,-20.16,.118,16.4,white,M.WHITELINE)
 f.flat(109.518,.015,17.82,.115,13.83,white,M.WHITELINE)
 if(l){
  stencil(f,87.596,4.983,half,'right')
  stencil(f,87.852,.006,half,'split')
  stencil(f,104.541,-15.294,pi,'left')
  stencil(f,101.306,-15.484,pi,'straight')
  stencil(f,107.95,14.617,0,'left')
  bikeMark(f.sub(82.16,2.46,half),l)
 }
}


function millTail(b){
 const f=park(b)
 // The south approach loses its left-turn pocket at the second
 // kerb bay. The yellow divider shifts back toward the centre.
 for(const s of [-1,1]){
  axial(f,114.284,128,-1.368+s*.118,.104,gold)
  stripe(f,128,-1.368+s*.118,146,.073+s*.115,.106,gold)
  axial(f,146,204,.073+s*.115,.106,gold)
 }
 axial(f,114.284,137.962,-4.491)
 axial(f,114.284,138.082,3.712)
 axial(f,139.96,204,-3.253)
 axial(f,139.96,204,3.214)
}
// Four separately surveyed crossings, including the one broken up by
// the turn pocket. The poles sit outside the kerbs. The heads share
// the clock with the crossing at Bryant farther east.
const signals=[
 [94.284,-8.675,-half,7.112,false],
 [96.474,11.14,pi,8.641,true],
 [115.313,8.221,half,8.627,false],
 [115.134,-10.64,0,8.351,true]
]
function mast(b,[u,v,a,length,axis,ground],l){
 const f=park(b).sub(u,v,a,ground)
 const steel=0x9a9a91
 f.pole(0,0,-.15,.452,.2,steel,M.METAL,.168,7)
 f.pole(0,0,.278,7.492,.11,steel,M.METAL,.056,7)
 f.pipe([0,5.764,0],[-length,6.191,0],.086,steel,M.METAL,.058,6)
 f.pipe([0,7.053,0],[-length*.526,5.989,0],.032,steel,M.METAL,.038,6)
 for(const i of [.495,.969])head(f.sub(-i*length,.061,0,5.731+i*.453),l,axis)
 if(l){
  head(f.sub(0,.071,0,3.734),l,axis)
  f.box(-2.084,6.147,.051,.102,.501,.074,steel,M.METAL)
  blade(f.sub(-2.084,.116),axis?'Park Boulevard':'Page Mill Road',6.343)
 }
}

// The east and west approaches to Park do not line up. Both stop,
// as do Colorado at Alma and High at the end of the block.
const branches=[
 [-323.50,2802.06,1.491,'Sheridan Avenue','Park Boulevard',
  [-323.04,2795.723,-322.667,2801.091]],
 [-299.30,2824.16,4.082,'Sheridan Avenue','Park Boulevard'],
 [-147.22,2816.31,-1.278,'Colorado Avenue','Alma Street',
  [-147.68,2817.32,-149.299,2821.73]],
 [-100.76,2827.38,-2.848,'High Street','Colorado Avenue',
  [-97.831,2825.855,-93.87,2827.038]]
]
function sideStop(b,[entry,h],l){
 const [x,z,a,name,cross,line]=entry
 stopPost(new Frame(b,x,z,a,h),{name,cross,stop:true},l)
 if(line)stripe(new Frame(b),...line,.264)
 if(l&&name==='High Street')stencil(new Frame(b),-94.919,2823.04,a,'stop')
}
const cream=0xd7cdbc,trim=0xb8b5a8,steel=0x686865,blue=0x506874
function balcony(q,x,y,w,l){
 q.box(x,y,.406,w,.181,.982,cream,M.CONCRETE,31)
 q.box(x,y+.614,.84,w,.79,.099,0x73898c,M.GLASS,31)
 q.box(x,y+1.041,.84,w,.061,.117,steel,M.METAL,31)
 if(l)for(const s of [-1,1])q.box(x+s*w*.473,y+.614,.52,.064,.94,.687,steel,M.METAL,31)
}
function flats(q,n,w,l){
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*w
  const rust=i%4===2
  q.front(x,5.857,.03,w,11.691,rust?0xb87855:i%4===1?trim:cream,rust?M.METAL:M.STUCCO)
  const off=rust?-.564:.178
  for(const y of [2.225,5.854,9.501]){
   q.front(x+off,y,.048,w*.641,2.651,0x474d4d,M.METAL)
   q.front(x+off,y,.068,w*.599,2.492,blue,M.GLASS)
   q.front(x+off,y,.081,.098,2.493,trim,M.METAL)
   if(l)q.front(x+off,y+.591,.088,w*.603,.089,trim,M.METAL)
   if(y>4&&!rust&&i%3!==1)balcony(q,x+off,y-1.395,w*.748,l)
  }
 }
}
// The north corner, two arms of the entrance and the courtyard at
// 2865 Park Boulevard. BuildingRoof 65718 has two rings. Keep its
// eastern returns visible from the train right through to the back.
const plazaOutline=[
 [-220.52,2904.97],[-278.5,2909.72],[-278.18,2915.37],[-289.68,2916.04],
 [-288.51,2931.49],[-280.72,2930.31],[-279.11,2942.46],[-288.04,2943.42],
 [-284.14,2979.91],[-281.74,3004.21],[-273.24,3003.97],[-271.54,3021.7],[-280.08,3022.28],
 [-278.16,3042.32],[-218.47,3038.02],[-222.43,2999.12],[-219.06,2998.55],
 [-221.09,2975.04],[-217.78,2975.07],[-220.69,2952.82],[-217.41,2953.14]
]
const court=[
 [-230.34,3018.19],[-232.57,2971.04],[-229.27,2971.07],
 [-230.31,2927.05],[-268.54,2928.81],[-259.65,3019.49]
]
const roof=11.816
function plazaCover(b){
 b.poly([plazaOutline.flat(),court.flat()],roof,0xbfbab1,M.CONCRETE)
 for(let i=0;i<court.length;i++){
  const q=segment(b,...court[(i+1)%court.length],...court[i])
  q.front(0,roof/2,0,q.len,roof,trim,M.STUCCO)
 }
 const f=new Frame(b,-289.68,2916.04,-.0824)
 for(const [u,v,w,d] of [[14.27,56.46,5.94,27.08],[59.28,19.5,6.2,14.68],[25.09,5.04,8.49,3.23]])
  f.box(u,12.205,v,w,.961,d,trim,M.METAL,31)
}
function plazaWall(b,i,l){
 const q=segment(b,...plazaOutline[i],...plazaOutline[(i+1)%plazaOutline.length])
 const w=q.len,wall=i===5?blue:i===1||i===6?0xbb7656:cream
 q.front(0,roof/2,0,w,roof,wall,i===5?M.GLASS:M.STUCCO)
 q.box(0,roof,.019,w+.189,.332,.384,trim,M.METAL,31)
 if(i===5){
  // The covered entrance projects over the carriage drive.
  q.box(0,7.825,1.915,w,7.822,3.859,blue,M.GLASS,31)
  for(const y of [3.926,7.816,11.676])q.box(0,y,1.886,w+.023,.193,4.073,cream,M.CONCRETE,31)
  for(const s of [-1,1])q.pole(s*4.451,3.548,0,4.007,.212,cream,M.CONCRETE,.212,8)
  if(l)for(let j=-3;j<=3;j++)q.front(j*1.59,7.786,3.864,.089,7.621,steel,M.METAL)
 }else if(i===2||i===3){
  const h=15.141,c=i===2?6.932:8.835,x=(w-c)*(i===2?.5:-.5)
  q.front(x,h/2,.232,c,h,blue,M.GLASS)
  for(const y of [3.909,7.711,11.482,15.102])q.box(x,y,.24,c+.074,.177,.287,steel,M.METAL,31)
  for(let j=0,n=ceil(c/1.487);j<=n;j++)q.front(x+(j/n-.5)*c,h/2,.258,.077,h,steel,M.METAL)
  if(i===3)q.box(x,13.482,-3.271,c,3.352,6.933,blue,M.GLASS,31)
 }else if((i===0||i===7||i===8||i===10||i===12)&&w>5){
  const n=ceil(w/6.192)
  flats(q,n,(w-.067)/n,l)
 }else if(i>=13&&w>6){
  // Only the rear elevation faces the railroad.
  for(let j=0;j<3;j++)q.front(0,2.364+j*3.675,.038,w-.524,2.361,0x53616b,M.GLASS)
  for(let j=1,n=ceil(w/5.412);j<n;j++)q.front((j/n-.5)*w,5.923,.049,.538,11.487,cream,M.CONCRETE)
 }
}

// The first bays of the broad research building opposite Park Plaza.
// The main roof is fifteen metres over the street. The plant screen
// is recessed a full window bay behind the east parapet.
function labs(b,_,l){
 const f=new Frame(b,-321.72,2931.26,-.086)
 f.box(-16.32,7.475,32.869,32.64,14.95,65.738,0xbdb6a5,M.CONCRETE,31)
 const east=f.sub(0,32.862,-half)
 for(const [q,w,n] of [[f.sub(-16.32,0,pi),32.64,8],[east,65.63,16]]){
  for(const h of [2.46,7.188,11.92]){
   q.front(0,h,.04,w-.651,3.29,0x49636c,M.GLASS)
   q.box(0,h+1.746,.17,w,.293,.591,0xd8d5cb,M.CONCRETE,31)
  }
  for(let i=0;i<=n;i++)q.box((i/n-.5)*w,7.223,.088,.244,14.446,.37,cream,M.CONCRETE,31)
  if(l)for(let i=0;i<n;i++)q.front(((i+.5)/n-.5)*w,7.18,.052,.097,14.36,steel,M.METAL)
 }
 f.box(-17.6,16.48,29.63,18.01,3.426,43.473,trim,M.METAL,31)
 for(const s of [-1,1])for(let i=0;i<5;i++)
  f.box(-17.6+s*4.63,18.262,11.43+i*9.485,7.509,.528,4.068,steel,M.METAL,31)
}


// Roof groups seen beyond the trees at Colorado Avenue. The first row
// at Alma is in caltrainHorizon. High Street runs just behind it.
const colorado=[
 [-63.24,2743.24,-.005,11.56,13.62,5.56,1.38,0xcebe9a,0x73685c,4.88],
 [-62.3,2763.97,.004,11.27,16.11,5.56,1.32,0xd5cdb9,0x75695b,4.44],
 [-59.1,2790.41,.295,20.86,21.88,2.769,1.97,0xd0ba97,0x7a6659,6.413],
 [-72.83,2816.31,.274,8.16,21.707,5.477,1.34,0xbab4a5,0x968a79,2.416],
 [-63.34,2819.82,.297,4.613,17.3,2.798,1.28,0xbab1a5,0x906e50,1.657],
 [-52.3,2824.14,.274,10.541,15.7,2.843,2.14,0xd1be99,0x86796a,4.96],
 [-128.97,2857.67,.292,5.234,22.35,2.64,1.065,0xc5bfa9,0x6c6458,2.306],
 [-118.67,2861.34,.294,9.267,19.641,5.217,1.736,0xd2c4aa,0x735045,3.674],
 [-101.75,2862.85,.307,9.502,13.4,2.696,1.711,0xbcb499,0x686359,4.194],
 [-111.17,2874.71,.301,5.283,6.577,2.644,1.176,0xb99a7e,0x74564c,2.095],
 [-94.18,2872.79,.305,6.036,8.021,2.623,1.263,0xcbb994,0x95765d,2.65],
 [-76.19,2864.03,.307,13.571,12.119,2.72,1.745,0xcab698,0x705e4a,4.821],
 [-80.48,2880.22,.321,10.368,11.305,5.748,2.341,0xcfc1a8,0x665e56,3.452],
 [-83.01,2898.85,-.035,12.81,19.62,5.303,1.576,0xb8a58c,0x796c5d,4.537],
 [-124.23,2883.98,.021,6.26,11.01,5.379,1.18,0xbcac9f,0x856e56,2.713],
 [-115.82,2901.7,-.003,6.46,13.04,2.532,1.34,0xc8aa82,0x70564d,2.32],
 [-106.69,2903.52,.013,7.739,12.653,2.411,1.38,0xcab89c,0x776860,2.75],
 [-131.51,2915.09,.003,29.028,6.027,2.576,.429,0xd0c8b9,0x9b938a,.503],
 [-129.97,2927.59,.01,29.941,11.521,2.507,.474,0xc5b291,0x887668,.514]
]
export const hasParkPlaza=data=>data.r?.some(r=>r[0]==='Park Boulevard'&&r[6][r[6].length-1]>=3033)
export function parkDistrict(insert,world,house){
 if(!hasParkPlaza(world.data))return
 const f=park(null)
 for(const [u,fn,r] of [[4,bridge,53],[88,mill,46],[159,millTail,47]]){
  const [x,,z]=f.p(u,0,0)
  insert(x,z,fn,null,r)
 }
 for(const p of branches)insert(p[0],p[1],sideStop,[p,world.nav?.height(p[0],p[1])??.105],10)
 for(const row of signals){
  const [x,,z]=f.p(row[0],0,row[1])
  insert(x,z,mast,[...row,world.nav?.height(x,z)??.105],row[3]+1)
 }
 insert(-253.42,2973.68,plazaCover,null,79)
 for(let i=0;i<plazaOutline.length;i++){
  const [x,z]=plazaOutline[i],[X,Z]=plazaOutline[(i+1)%plazaOutline.length]
  insert((x+X)/2,(z+Z)/2,plazaWall,i,hypot(X-x,Z-z)/2+5.73)
 }
 insert(-335.157,2965.213,labs,null,39)
 for(const p of colorado)insert(p[0],p[1],house,p,hypot(p[3],p[4])/2+3)
}
