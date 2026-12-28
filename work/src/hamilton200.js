// The only public entrance is under the clock. The cut in the floor
// follows the two angled sidelights, then opens up into the two former
// tenancies. The common service passage is on the far side of checkout.
import {pi,M,cos,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {tablet,tracklights} from './display.js'
import {inside200,front200,half,pair,floor,faceHamilton,faceEmerson,
 islands,wallCases,studio,wrap,mini,pillar,seats200} from './hamilton200Plan.js'
import {wallCase,island,testPart,brushes} from './hamilton200Stock.js'
import {campaign,black,cherry,white,blush,groups} from './hamilton200Print.js'

const m=M.METAL,c=M.CHROME,plastic=M.MATTE
const light=0xfff6e8,chrome=0x959699,satin=0x4d4650
const ceiling=0xece9e4,warm=0xffebcb,deep=0x2b282f,granite=0x535156
const west=3.227,east=4.187
function shell(f,l){
 f.b.poly([[14.168,152.762,28.619,152.762,28.619,168.631,
  20.387,168.631,20.387,167.185,9.714,167.185,9.714,157.135,
  11.577,157.135,14.168,154.539]],floor+.001,0xdedbd5,M.TERRAZZO)
 // Ceiling break over the old party wall. The side of the store
 // facing Emerson has a lower ceiling than the larger east room.
 f.box(15.057,west+.064,159.993,10.797,.123,14.522,ceiling,M.STUCCO,48)
 f.box(24.541,east+.061,160.681,8.227,.129,15.962,ceiling,M.STUCCO,48)
 f.box(20.466,(east+west)/2,159.936,.149,east-west+.112,14.295,ceiling,M.STUCCO,61)
 f.box(20.474,east*.5,167.994,.155,east,1.941,black,m)
 f.box(28.698,east*.5,160.578,.189,east,16.024,ceiling,M.STUCCO,15)
 f.box(15.079,west*.5,167.206,10.711,west,.137,deep,M.STUCCO,15)
 f.box(24.539,east*.5,168.706,8.317,east,.173,deep,M.STUCCO,15)
 for(let [a,b]of faceHamilton){
  const h=b<20?west:east
  f.box((a+b)/2,h*.5,152.826,b-a,h,.147,ceiling,M.STUCCO,15)
  if(l)f.box((a+b)/2,.068,152.914,b-a,.123,.049,black,m)
 }
 f.box(24.523,3.429,152.803,8.19,1.559,.163,ceiling,M.STUCCO,61)
 f.box(17.339,2.989,152.789,6.131,.552,.128,ceiling,M.STUCCO,61)
 for(let [a,b]of faceEmerson){
  const p=f.sub(9.794,(a+b)/2,-half)
  p.box(0,west*.5,0,b-a,west,.148,deep,M.STUCCO,15)
  if(l)p.box(0,.081,.081,b-a,.16,.043,black,m)
 }
 f.box(9.817,2.982,162.861,.186,.596,6.616,ceiling,M.STUCCO,61)
 f.box(14.228,west*.5,153.677,.119,west,1.853,deep,M.STUCCO,15)
 f.box(10.685,west*.5,157.224,1.867,west,.163,deep,M.STUCCO,15)
 if(!l)return
 const grout=0x938d87
 // Pale ceramic floor, with a charcoal strip and new threshold mat.
 for(let j=0;j<19;j++){
  const x=10.272+j*.978,z=x<12?157.337:x<14?168.708-x:152.912
  const end=x<20.384?167.115:168.641
  f.flat(x,.003,(z+end)/2,.006,end-z,grout,M.MATTE)
 }
 for(let j=0;j<16;j++){
  const z=153.638+j*.963,x=z<154.552?14.338:z<157.163?168.741-z:9.83
  f.flat((28.582+x)/2,.004,z,28.582-x,.007,grout,M.MATTE)
 }
 f.flat(20.193,.007,157.909,15.884,.967,0xaaa4a2,M.STONE)
 f.flat(14.678,.008,162.311,1.027,8.3,0xaaa4a2,M.STONE)
 for(let j=-7;j<=7;j++)f.flat(20.533+.975*j,.009,157.909,.009,.966,black,m)
 for(let j=-4;j<=4;j++)f.flat(14.677,.01,162.291+.962*j,1.022,.01,black,m)
 const v=front200(f.b)
 v.flat(0,.011,-.956,2.219,1.819,black,M.FABRIC)
 for(let j=-3;j<=3;j++)v.flat(0,.012,-.976+j*.245,2.176,.007,granite,M.FABRIC)
 v.flat(0,.013,-1.731,2.183,.072,0x7a756b,M.METAL)
}
function ceilingLights(f,l){
 // Separate short tracks above the rows, longer fixtures over the
 // higher original retail ceiling. Low strip at the level change.
 f.box(20.589,3.252,159.947,.113,.147,14.266,black,m)
 f.box(20.657,3.265,159.927,.033,.057,14.067,warm,M.GLOW,61)
 for(let x of [11.377,14.626,18.762,21.965,24.418,27.106]){
  const h=x<20?west:east,first=x<14?158.416:154.061
  const n=x<14?3:5
  const v=f.sub(x,first,half)
  for(let j=0;j<n;j++){
   const u=j*2.792
   tracklights(v,u,0,h-.093,1.932,4,l,black)
   v.box(u,h-.042,.511,2.79,.078,.196,deep,m,49)
   v.box(u,h-.089,.512,2.691,.029,.089,light,M.GLOW,49)
  }
 }
 for(let i=0;i<4;i++)for(let x of [15.692,17.849,23.864,25.987]){
  const z=154.869+i*3.525,h=x<20?west:east
  f.box(x,h-.021,z,.584,.06,.583,0xd0cbc4,m,45)
  for(let j=-3;j<=3;j++)f.box(x,h-.059,z+j*.069,.481,.013,.016,0x939190,m,61)
 }
}
function brandPost(q,l){
 // One structural pier falls between the two long centers. Keep its
 // two faces visible from outside, with a small beauty island behind.
 q.box(0,2.104,0,.89,4.194,.913,black,m,15)
 for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*half).sub(0,j%2?.446:.457)
  for(let i=0;i<5;i++)p.front(0,.229+.608*i,.006,j%2?.917:.89,.294,white,m)
  if(l){
   p.box(0,1.86,.03,.782,1.551,.097,black,m,29)
   p.front(0,1.86,.084,.741,1.461,white,M.LIT,campaign([5,4,0,2][j]))
  }
 }
 q.box(0,.489,.689,1.672,.919,.503,black,m,29)
 q.box(0,.962,.669,1.761,.067,.619,white,M.STONE,29)
 q.front(0,.742,.947,1.583,.059,warm,M.GLOW)
 sign(q,0,.499,.948,1.389,.124,'BEAUTY INSIDER',white,'Sans',626,6)
 if(!l)return
 const r=rng(1528)
 for(let j=-5;j<=5;j++){
  const v=q.sub(j*.139,.793,r.b(-.076,.071),.996)
  testPart(v,l,r,[1,7,4][(j+6)%3],j+7,1)
 }
 const k=q.sub(.165,1.191,pi)
 k.box(0,.338,0,.521,.658,.319,deep,m,31)
 k.box(0,.656,0,.555,.033,.345,chrome,m)
 k.flat(0,.674,0,.339,.229,black,plastic)
}
function caseFan(q,l,x,h,z,c1,c2){
 const t=q.sub(x,z,0,h)
 for(let i=0;i<6;i++){
  const p=t.sub(0,-.013*i)
  p.box(0,.067,0,.083,.138,.006,i%2?c1:c2,M.MATTE,29)
  if(l===2&&i===0)p.front(0,.078,.004,.066,.009,c2,m)
 }
}
function onArrival(f,l){
 const q=f.sub(10.194,157.58)
 q.box(0,.488,.112,.639,.929,.543,black,m,29)
 q.box(0,.969,.113,.679,.047,.562,white,m,29)
 q.flat(0,.995,.123,.412,.226,black,m)
 q.box(0,1.319,-.116,.631,.633,.062,0xeadecb,plastic)
 sign(q,0,1.443,-.082,.526,.103,'BEAUTY',deep,'Sans',676,9)
 sign(q,0,1.31,-.082,.571,.084,'(RE)PURPOSED',deep,'Sans',576,5)
 q.front(0,.617,.389,.488,.056,white,m)
 q.front(0,.271,.391,.484,.056,white,m)
 const u=f.sub(11.113,157.671,.031)
 u.box(0,.088,0,.553,.127,.556,deep,m)
 for(let i=0;i<6;i++){
  const y=.123+i*.067
  u.box(0,y+.104,0,.459,.204,.341,black,m,31)
  u.box(0,y+.21,0,.493,.039,.375,satin,m,29)
  if(l){
   for(let s of pair)u.box(0,y+.204,s*.184,.388,.019,.016,cherry,m)
   if(i===5){
    for(let j=-1;j<=1;j++)u.box(j*.111,y+.295,0,.015,.157,.023,chrome,m)
    u.front(0,y+.117,.177,.354,.047,white,M.MATTE)
   }
  }
 }
 const v=f.sub(15.765,153.009)
 v.box(0,.503,.222,1.217,.912,.521,black,m,29)
 v.box(0,.931,.253,1.34,.082,.602,white,M.TRAVERTINE)
 sign(v,0,.552,.487,.976,.133,'PICK UP',white,'Sans',605,8,true)
 v.box(0,1.741,.024,1.345,1.506,.132,black,m)
 sign(v,0,2.206,.094,1.12,.171,'IN-STORE',white,'Sans',641,5)
 sign(v,0,1.995,.095,1.096,.147,'PICK UP',white,'Sans',641,5)
 v.front(0,1.789,.097,.938,.041,cherry,m)
 if(!l)return
 tablet(v,.253,.371,.979,l)
 v.box(-.263,1.188,.241,.354,.415,.177,white,m)
 for(let i=0;i<3;i++)v.front(-.263,1.036+i*.142,.331,.354,.078,black,m)
 v.ring(-.263,1.383,.298,.093,.105,.007,cherry,m,15)
 v.ring(-.263,1.383,.171,.093,.105,.007,cherry,m,15)
 const a=f.sub(20.41,152.917)
 a.box(0,.836,.12,1.097,1.629,.291,black,m,31)
 a.front(0,1.112,.285,.946,.544,white,M.SIGN,campaign(3))
 sign(a,0,1.481,.286,.929,.081,'BEAUTY SERVICES',white,'Sans',652,4)
 a.box(0,.774,.264,1.143,.047,.344,white,m)
 for(let j=-3;j<=3;j++)caseFan(a,l,.136*j,.797,.381,j%2?black:blush,white)
 a.box(0,2.189,.064,1.089,.886,.122,white,M.MATTE,31)
 a.disk(0,2.171,.129,.342,.341,black,m,47)
 sign(a,0,2.183,.135,.337,.323,'S',white,'Sans',490)
}
export function beauty(b,l){
 const f=inside200(b)
 shell(f,l)
 if(!l)return
 ceilingLights(f,l)
 brandPost(f.sub(...pillar),l)
 onArrival(f,l)
 beautyStudio(f,l)
 checkout(f,l)
 minis(f.sub(...mini),l)
 for(let [i,[x,z,a,w,u,v]]of islands.entries())island(f.sub(x,z,a),l,w,u,v,i)
 for(let [i,[x,z,a,w,k]]of wallCases.entries())wallCase(f.sub(x,z,a),l,w,k,i)
}

function stool(q,l){
 const colour=black
 q.pole(0,0,.007,.048,.302,chrome,c,.248,16)
 q.pole(0,0,.05,.557,.041,steelTone,c,.053,11)
 q.pole(0,0,.585,.068,.184,satin,m,.181,13)
 q.box(0,.669,0,.489,.097,.457,colour,M.FABRIC)
 q.ball(0,.692,0,.246,black,M.FABRIC,.042,.239,11)
 for(let s of pair){
  q.beam([s*.209,.614,-.198],[s*.209,1.109,-.261],.023,.024,chrome,c)
  q.beam([s*.236,.685,-.092],[s*.269,.918,-.109],.024,.027,chrome,c)
  q.box(s*.263,.946,-.004,.059,.063,.368,colour,M.FABRIC)
  q.pipe([s*.153,.232,.018],[s*.148,.207,.354],.014,chrome,c)
 }
 q.pipe([-.168,.22,.355],[.168,.22,.355],.016,chrome,c)
 q.box(0,1.078,-.252,.518,.256,.081,black,M.FABRIC)
 if(l)q.box(0,1.021,-.301,.319,.046,.019,steelTone,m)
}
const steelTone=0x797a7d
function drawerRow(q,n,width,colour){
 const gap=width/n
 q.box(0,.433,.324,width,.787,.617,colour,m,29)
 for(let i=0;i<n;i++){
  const x=(i-(n-1)*.5)*gap
  q.box(x,.465,.657,gap-.019,.641,.041,colour,plastic,29)
  q.box(x,.671,.694,.215,.016,.039,chrome,c)
 }
 q.box(0,.873,.326,width+.032,.096,.714,white,M.TRAVERTINE,29)
}
function vanity(q,l,r){
 // The back of each mirror makes a second tester ledge. An inset
 // task light runs along each upright, facing the styling chair.
 q.box(0,1.529,0,1.073,1.093,.107,black,m,15)
 q.box(0,2.098,0,1.095,.079,.123,black,m)
 q.front(0,1.539,.056,1.019,.974,0xdccfc5,c)
 for(let s of pair){
  q.front(s*.447,1.541,.059,.051,.951,light,M.GLOW)
  q.box(0,1.541+s*.448,.063,.949,.043,.01,light,M.GLOW)
  q.box(s*.543,1.088,.116,.131,.211,.162,black,m)
  brushes(q.sub(s*.543,.111,0,1.192),l,s<0?5:12,r)
 }
 q.box(0,1.016,.123,.819,.034,.157,black,m)
 for(let i=-3;i<=3;i++){
  const x=i*.104
  testPart(q.sub(x,.128,.049*i,1.035),l,r,3,i+4,2)
 }
 const p=q.sub(0,0,pi)
 p.front(0,1.766,.057,.989,.607,white,plastic)
 for(let i=-1;i<=1;i++)p.front(i*.313,1.774,.061,.302,.573,white,M.SIGN,campaign((3+i*3)%5))
 p.box(0,1.206,.093,1.011,.084,.117,white,m)
 sign(p,0,1.375,.059,.843,.069,'BEAUTY LESSONS',white,'Sans',534,5,true)
 for(let i=0;i<5;i++){
  const x=(i-2)*.171
  testPart(p.sub(x,.105,.058*sin(i),1.248),l,r,i%2?0:2,i+1,3)
 }
}
function beautyStudio(f,l){
 const q=f.sub(...studio)
 q.box(0,.271,0,2.989,.342,.737,deep,m)
 q.box(0,.506,0,3.13,.874,.692,white,plastic,29)
 q.box(0,.958,0,3.171,.081,.909,0xc6c4be,M.TRAVERTINE)
 for(let s of pair){
  const side=q.sub(0,0,s<0?pi:0)
  side.front(0,.487,.349,3.121,.703,black,m)
  sign(side,0,.524,.351,1.782,.143,'BEAUTY STUDIO',white,'Sans',501,11,true)
  side.front(0,.299,.352,2.294,.028,cherry,m)
  q.box(s*1.551,.506,0,.065,.889,.836,deep,m)
  q.box(s*1.473,1.001,.031,.092,.097,.428,chrome,m)
 }
 const r=rng(322001)
 for(let s of pair)vanity(q.sub(.769*s,0),l,r)
 q.box(0,1.119,.143,.161,.202,.266,black,m)
 for(let j=0;j<7;j++)q.box(0,1.222+r.b(.001,.113),.187+.014*j,.111,.14,.009,j%2?white:blush,plastic)
 seats200(f.b,(q,k)=>stool(q,l))
 const p=f.sub(13.098,167.043,pi)
 p.box(0,1.689,.015,4.789,2.493,.097,black,m,29)
 drawerRow(p.sub(0,.059),7,4.721,black)
 p.box(0,2.577,.109,4.701,.518,.198,black,m,29)
 sign(p,0,2.581,.215,3.764,.247,'BEAUTY STUDIO',white,'Sans',530,11,true)
 const labels=['MAKEUP','BROWS','LASHES']
 for(let j=0;j<3;j++){
  let x=(j-1)*.746
  p.front(x,1.783,.069,.641,.899,white,M.LIT,campaign([0,3,1][j]))
  sign(p,x,1.222,.079,.552,.075,labels[j],white,'Sans',592,6)
 }
 for(let side of pair){
  const u=p.sub(side*1.737,.065)
  for(let i=0;i<3;i++){
   const k=u.sub(0,.14,0,1.227+i*.351)
   k.box(0,0,0,.943,.077,.301,white,m)
   k.front(0,-.024,.153,.886,.017,warm,M.GLOW)
   for(let j=-2;j<=2;j++)testPart(k.sub(.153*j,.021,r.b(-.129,.122),.039),l,r,i%2?6:7,j+3,i)
  }
 }
 // Work sink and clean brushes on the counter behind the stylist.
 p.flat(0,.923,.436,1.021,.498,chrome,m)
 p.flat(0,.924,.436,.951,.432,deep,plastic)
 p.pole(.131,.154,.924,.264,.023,chrome,c)
 p.pipe([.131,1.182,.154],[.131,1.183,.439],.018,chrome,c)
 p.pole(.131,.439,1.134,.062,.017,chrome,c)
 for(let j=0;j<12;j++){
  let x=(j-5.5)*.316
  if(Math.abs(x)>.58)testPart(p.sub(x,.418,r.b(-.129,.091),.922),l,r,j%2?5:11,j,1)
 }
 const k=f.sub(16.276,167.083,pi)
 k.box(0,1.217,.031,1.083,2.424,.094,black,m)
 k.box(0,1.136,.086,.967,2.237,.036,0x494347,m)
 k.box(.38,.94,.154,.064,.199,.101,chrome,c)
 sign(k,0,1.652,.113,.676,.074,'STAFF',white,'Sans',564,7)
}

function bag(q,l,wide=false){
 const w=wide?.416:.294,h=wide?.348:.275,b=wide?.172:.132
 q.box(0,h*.5,0,w,h,b,white,plastic,31)
 for(let s of pair){
  const r=q.sub(0,s*b*.5,s<0?pi:0)
  for(let i=0;i<3;i++)r.front(0,h*(.07+.414*i),.001,w,h*.134,black,m)
  if(l){
   r.ring(0,h-.004,0,.22*w,.11,.008,cherry,m,17,0,pi)
   r.front(0,h*.484,.002,w*.83,h*.183,black,m)
   sign(r,0,h*.484,.004,w*.735,h*.066,'SEPHORA',white,'Sans',511,8)
  }
 }
 if(l)for(let i=0;i<3;i++){
  let v=q.sub(.194*w*(i-1),.003,cos(i)*.294)
  v.beam([0,h-.008,0],[w*.141*cos(i),h+.031+.009*i,.012],w*.373,.013,i%2?0xffc6bb:cherry,M.FABRIC)
 }
}
function terminal(q,l,j){
 const steel=0x777779
 q.box(0,.028,0,.421,.037,.246,steel,m)
 q.box(0,.123,0,.106,.198,.148,black,m)
 q.box(0,.339,0,.553,.286,.063,deep,m)
 const p=q.sub(0,0,pi)
 p.front(0,.327,.033,.511,.235,0x334151,M.GLAZE)
 p.front(.063,.359,.035,.312,.155,0xa0a9a8,M.MATTE)
 for(let i=0;i<6;i++)p.front(.056,.421-i*.021,.037,.233-.017*i,.009,satin,m)
 p.box(.017,.015,.224,.337,.021,.107,black,m)
 q.front(0,.338,.034,.445,.082,black,m)
 sign(q,0,.338,.037,.377,.038,'SEPHORA',white,'Sans',514,7)
 const v=q.sub(.287,.206,-.143)
 v.box(0,.053,0,.061,.093,.068,chrome,c)
 v.box(0,.178,0,.147,.168,.066,black,m)
 v.front(0,.197,.035,.118,.08,0x94abaf,M.GLAZE)
 for(let i=-1;i<=1;i++){
  v.front(i*.032,.145,.037,.023,.011,white,m)
  v.front(i*.032,.125,.037,.024,.013,[0xb44e45,0xc89637,0x559d74][i+1],m)
 }
 q.box(-.34,.073,-.012,.177,.14,.188,deep,m)
 q.box(-.34,.119,-.016,.158,.086,.151,steel,m)
 q.box(-.34,.197,-.031,.083,.099,.01,white,M.MATTE)
 if(j===1)bag(q.sub(.482,-.054,.287),l,true)
}
function checkout(f,l){
 const [x,z]=wrap
 const q=f.sub(x,z,pi)
 q.box(0,.474,0,5.973,.799,.811,deep,m,29)
 q.box(0,.928,0,6.084,.113,.899,white,M.TRAVERTINE,29)
 q.box(0,.061,0,5.806,.104,.723,steelTone,m)
 q.front(0,.832,.408,5.873,.017,warm,M.GLOW)
 q.front(0,.213,.408,5.861,.079,white,m)
 sign(q,0,.546,.409,2.346,.224,'SEPHORA',white,'Sans',500,18)
 for(let i=0;i<3;i++){
  const u=[2.057,.341,-1.349][i]
  terminal(q.sub(u,-.01,0,.983),l,i)
  if(i===2||i===0)bag(q.sub(u-.645,.123,-.119,.985),l)
 }
 for(let s of pair){
  q.box(2.989*s,.49,-.441,.082,.829,1.699,deep,m)
  q.box(2.989*s,.929,-.441,.107,.088,1.834,white,m)
 }
 const t=f.sub(x,168.528,pi)
 drawerRow(t,8,5.922,0x373539)
 t.box(0,2.322,.145,5.929,2.668,.216,black,m)
 t.front(0,1.638,.254,5.842,.861,white,m)
 const u=t.sub(0,.365)
 u.box(0,2.65,0,5.593,.929,.232,black,m)
 sign(u,0,2.671,.121,4.234,.453,'SEPHORA',white,'Sans',513,20,true,true)
 u.front(0,3.244,.035,5.921,.136,white,M.GLOW)
 u.front(0,2.107,.059,5.843,.085,granite,m)
 for(let i=0;i<2;i++){
  const y=.918+i*.473
  t.box(0,y,.38,5.823,.039,.571,black,m)
  t.front(0,y+.448,.652,5.789,.022,warm,M.GLOW)
  for(let k=-8;k<=8;k++){
   if((i*13+k+10)%4===2)continue
   const d=k*.305
   const s=t.sub(d,.452+.041*cos(k),.119*sin(k*1.842+i),y+.019)
   if(i&&k%2===1)bag(s,l)
   else{
    s.box(0,.139,0,.226,.272,.109,deep,m)
    s.front(0,.134,.056,.227,.064,white,m)
    s.front(0,.141,.058,.168,.027,cherry,m)
    s.box(.061,.278,.013,.081,.061,.055,white,m)
   }
  }
 }
 for(let [d,mark]of [[2.046,1],[.257,2],[-1.456,3]]){
  q.pole(d,.166,2.621,1.571,.009,chrome,m)
  const head=q.sub(d,.166)
  head.box(0,2.556,0,.286,.321,.044,black,m)
  sign(head,0,2.557,.025,.197,.188,String(mark),white,'Sans',676,2,true)
 }
 const p=t.sub(3.537,.008)
 p.box(0,1.218,0,.995,2.411,.088,deep,m)
 p.box(0,1.164,.076,.86,2.285,.042,0x443f44,m)
 p.box(.344,1.018,.109,.057,.194,.071,chrome,c)
 sign(p,0,1.672,.109,.694,.076,'STAFF',white,'Sans',557,6)
 // A thin black and white return joins the east wall.
 const e=t.sub(-3.419,.014)
 for(let j=0;j<12;j++)e.front(0,.168+.328*j,.024,.762,.327,j%2?deep:white,m)
}
function minis(q,l){
 // Bins with transparent dividers run across the small queue.
 const r=rng(220021)
 q.box(0,.353,0,3.285,.528,.631,black,m)
 q.box(0,.647,0,3.397,.096,.788,white,m)
 q.box(0,.372,0,3.304,.139,.645,white,m)
 q.box(0,.876,0,3.289,.403,.128,deep,m)
 for(let s of pair){
  const p=q.sub(0,0,s<0?pi:0)
  p.box(0,1.048,.057,3.348,.267,.108,black,m)
  sign(p,0,1.054,.114,1.925,.12,'MINIS & MORE',white,'Sans',582,8,true)
  p.box(0,.749,.299,3.329,.115,.111,0xadadaa,M.GLAZE,29)
  for(let i=-6;i<=6;i++){
   const x=i*.274
   p.box(x,.802,.196,.009,.214,.265,0xb4b0a7,c,29)
   if(i===6)continue
   const id=[14,0,7,16,8,9,13,3,2,11,6,5][s<0?i+6:5-i]
   for(let j=-1;j<=1;j++){
    const u=p.sub(x+.137+j*.082,.192+.047*cos(j*3+i),r.b(-.142,.173),.697)
    const [,,tone,trim,col]=groups[id]
    if(j===-1)testPart(u,l,r,id,6+i,1)
    else{
     let h=r.b(.139,.221)
     u.box(0,h*.5,0,.058,h,.069,col[(i+j+10)%col.length],plastic,31)
     u.front(0,h*.911,.036,.054,.022,trim,m)
     u.front(0,h*.397,.037,.044,.013,tone,m)
    }
   }
   p.front(x+.134,.757,.357,.161,.037,black,m)
   p.front(x+.132,.759,.359,.109,.012,white,m)
  }
 }
}
