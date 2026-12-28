// The last shop at the Varsity. Device bays on adjustable chrome
// standards, an open notebook, an illuminated repair bench and separate
// diagnostic equipment beyond the glass pass-through at 476.
import {M,pi,TAU,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {atPair} from './university460Plan.js'
import {phone,consult476} from './university468Plan.js'
import {keys,device,diagnostic,serviceBoard,sampleCase,repairMat} from './caliphoniaArt.js'

const black=0x161b23,navy=0x20354e,gray=0x44474e,slate=0x505964
const shell=0xe9e7e1,silver=0xa9acb2,white=0xf6f6ef,orange=0xe66227,teal=0x497e76
const gold=0xc59642,solder=0x869b9f,foam=0xd9d8d3,red=0xae2625
const metal=M.METAL,vinyl=M.VINYL,chrome=M.CHROME,sides=[-1,1]
function laptop(p,l,k=1){
 const w=.362*k,H=.233*k
 p.box(0,.008,0,w,.018,.235*k,silver,metal)
 p.box(0,.014,-.122*k,w-.029,.022,.021*k,black,vinyl)
 p.flat(0,.019,0,w-.021,.216*k,shell,M.SIGN,keys())
 const a=p.sub(0,-.12*k)
 a.box(0,H*.51,0,w,H,.011,silver,metal,31)
 a.front(0,H*.53,.007,w-.009,H-.013,black)
 if(l){
  a.front(0,H*.526,.009,w-.019,H-.024,shell,M.LIT,diagnostic())
  a.front(0,H+.001,.008,.003,.003,black)
 }
}
function monitor(p,l,w){
 const h=w*.63
 p.box(0,.022,-.011,.208,.029,.178,gray,metal)
 p.box(0,.197,-.018,.053,.382,.066,black,metal)
 p.box(0,.297,0,w,h,.044,black,metal)
 p.box(0,.302,-.024,w*.585,h*.62,.047,gray,metal)
 if(l)p.front(0,.297,.024,w-.024,h-.029,shell,M.LIT,diagnostic())
 p.box(w*.387,.311-h*.5,.027,.018,.004,.007,0x9ee4b6,M.GLOW)
 p.box(-.008,.017,.159,.361,.02,.127,black,vinyl)
 if(l)p.flat(-.008,.029,.166,.343,.116,silver,M.SIGN,keys())
}
function windowCounters(f,l){
 for(let s of sides){
  const x=s<0?-1.349:1.646,w=s<0?.786:.619
  f.box(x,.251,-.815,w,.51,1.239,navy,vinyl)
  f.box(x,.504,-.819,w-.006,.026,1.229,silver,metal)
  f.box(x,.877,-1.321,w,.79,.073,black,metal)
  for(let i=0;i<2;i++){
   const p=f.sub(x,-.958,0,.527+i*.323)
   p.box(0,0,0,w-.003,.024,.741,gray,metal)
   p.box(0,.009,.361,w,.017,.037,orange,metal)
   if(!l)continue
   for(let j=0;j<4;j++){
    const q=p.sub((j-1.5)*(w-.081)/4,.172,j*.081-.121,.016)
    q.box(0,.064,-.022,.043,.121,.058,white,vinyl)
    sampleCase(q.sub(0,.019,0,.093),l,j+i*3)
    device(q.sub(0,.137,0,.003),l,i*4+j,i!==j)
   }
  }
 }
}
function packages(p,l,i,c){
 const f=p.sub(0,0,0,.147)
 f.box(0,0,0,.137,.238,.046,white,vinyl)
 f.box(0,.101,.019,.141,.046,.026,c,vinyl)
 f.box(0,.117,-.027,.043,.061,.012,silver,metal)
 f.front(0,.046,.024,.091,.013,navy)
 if(i%3===1){
  f.ring(0,-.011,.026,.041,.043,.009,navy,vinyl,10,0,TAU)
  f.box(.028,-.054,.031,.019,.043,.017,gray,metal)
 }else{
  f.box(0,-.031,.026,.067,.086,.017,c,metal)
  f.box(.008,-.004,.036,.017,.009,.014,silver,metal)
 }
 if(l===2){
  for(let x of [-.023,.018])f.front(x,-.097,.026,.031,.004,gray)
 }
}
function wallCases(p,l,key){
 const R=rng(key+109)
 p.box(0,1.203,.024,1.943,2.362,.111,foam,metal,29)
 for(let s of sides)p.box(s*.934,1.236,.107,.036,2.258,.117,black,metal)
 p.box(0,.307,.241,1.808,.581,.389,gray,metal)
 p.box(0,.608,.233,1.832,.048,.423,orange,metal)
 p.box(0,2.198,.15,1.862,.241,.138,navy,metal)
 p.box(0,2.039,.221,1.822,.014,.037,0xfff9e8,M.GLOW)
 sign(p,0,2.199,.229,1.73,.152,['CABLES  +  POWER','PHONE CASES','TABLET  +  LAPTOP'][key],white,'Sans',637,2)
 if(l)for(let i=0;i<=10;i++)p.front(0,.698+i*.144,.081,1.834,.012,0x8c8583,metal)
 for(let i=0;i<5;i++){
  const H=.633+i*.28
  const t=p.sub(0,.231,0,H)
  t.box(0,0,0,1.821,.019,.262,gray,metal)
  t.box(0,.007,.129,1.812,.031,.012,silver,metal)
  if(!l)continue
  const n=key===1?11:9
  for(let j=0;j<n;j++){
   if(R()<.124)continue
   const x=(j+.5-n/2)*1.702/n
   const a=t.sub(x,R.b(-.052,.059),R.b(-.089,.073),.021)
   if(key===0)packages(a,l,j+i,[navy,orange,teal,silver][(i+j)%4])
   else{
    const k=j*2+3*i
    const u=key===2?.097:.089
    sampleCase(a.sub(0,0,0,u),l,k,key===2)
    if(l===2){
     a.box(0,.201,-.019,.079,.068,.021,[navy,shell,orange][k%3],metal)
     a.box(0,.228,-.029,.034,.035,.017,black,vinyl)
    }
   }
   if(j%3===0){
    t.front(x,.006,.141,.093,.027,j%2?white:0xffcf69)
    if(l===2){
     t.front(x-.008,.011,.143,.054,.004,navy)
     t.front(x-.012,.001,.143,.043,.004,gray)
    }
   }
  }
 }
 for(let i=0;i<3;i++){
  const x=i*.584-.584
  p.box(x,.346,.431,.549,.433,.031,slate,metal)
  p.box(x,.536,.464,.17,.015,.037,silver,chrome)
 }
}
function counter(p,l){
 // Glass display case and a white, deeper inset for the bench laptop.
 const c=navy
 p.box(0,.169,0,3.361,.338,.635,c,vinyl,31)
 p.box(0,.318,0,3.429,.048,.667,silver,metal)
 p.box(0,.928,0,3.406,.072,.689,black,metal)
 p.box(0,.966,0,3.384,.027,.661,silver,chrome)
 p.box(0,.888,.327,3.381,.028,.029,0xf5fbff,M.GLOW)
 p.front(0,.609,-.301,3.328,.538,0x828996,metal)
 glass(p,0,3.371,.334,.901,.322,.225)
 for(let j=-2;j<=2;j++){
  p.box(j*.836,.614,.327,.023,.557,.033,silver,metal)
 }
 for(let j=0;j<2;j++){
  const h=.348+.253*j
  p.box(0,h,0,3.36,.013,.594,shell,M.VINYL)
  if(l)for(let i=0;i<21;i++){
   const x=.154*(i-10)
   if(i===4+j||i===18-j*2)continue
   const q=p.sub(x,.094,.02*sin(i*2.671),h+.009)
   q.box(0,.084,-.014,.061,.166,.054,black,metal)
   sampleCase(q.sub(0,.029,0,.103),l,i+j*3,j===0&&i%3===0)
   q.box(0,.021,.112,.099,.038,.037,white,vinyl)
   if(l===2)q.front(0,.024,.133,.067,.012,black)
  }
 }
 p.box(0,.201,.333,1.869,.187,.039,orange,metal)
 sign(p,0,.202,.361,1.678,.156,'CaliPhonia',shell,'Sans',703,3,true)
 const top=p.sub(0,0,0,.984)
 top.flat(-.912,.002,.036,.956,.496,white,M.SIGN,repairMat())
 if(l){
  laptop(top.sub(-.977,-.027,-.244,.011),l)
  device(top.sub(-.647,.102,-.162,.006),l,1)
  device(top.sub(-1.248,.023,.134,.007),l)
  for(let i=0;i<4;i++){
   top.pipe([-1.335+.053*i,.024,.166],[-1.301+.051*i,.018,.037],.009,i===1?red:gray,metal)
  }
  top.box(-.201,.027,.076,.172,.053,.183,black,vinyl)
  top.flat(-.201,.056,.103,.131,.098,white,M.LIT,keys())
  top.box(.317,.074,-.037,.298,.134,.195,shell,metal)
  top.front(.317,.108,.063,.236,.013,navy)
  top.flat(.317,.144,-.066,.254,.076,0x28272d)
  for(let k=0;k<4;k++)top.flat(.318,.145,-.044-k*.011,.235,.002,silver)
  const r=top.sub(-1.536,-.039,-.035,.016)
  r.box(0,.136,0,.227,.259,.059,black,metal)
  r.front(0,.137,.032,.213,.246,white,M.SIGN,serviceBoard())
 }
}
function microscope(q,l){
 // Optical stand, ring, focus knobs and binoculars, rising out of a
 // blue anti-static mat with an open handset beside the task lamp.
 q.flat(0,.009,0,.661,.372,shell,M.SIGN,repairMat())
 q.pole(-.233,.036,.013,.47,.019,silver,chrome)
 q.box(-.106,.386,.035,.286,.075,.065,gray,metal)
 q.pole(.031,.036,.186,.229,.065,white,M.VINYL,.074,11)
 q.pole(.031,.036,.177,.032,.077,black,M.VINYL,.079,12)
 q.pole(.031,.036,.172,.013,.061,0xfef7f2,M.GLOW,.062,10)
 for(let s of sides){
  q.pipe([.031,.391,.036],[.031+s*.051,.478,-.054],.037,shell,metal)
  q.pipe([.031+s*.051,.478,-.054],[.031+s*.059,.506,-.086],.029,black,vinyl)
  q.pipe([.031+s*.063,.277,.036],[.031+s*.09,.277,.036],.033,black,metal)
 }
 q.box(.017,.023,.051,.087,.016,.155,black,metal)
 if(!l)return
 q.flat(.017,.032,.051,.079,.143,teal)
 q.box(.021,.034,.026,.066,.016,.083,silver,metal)
 for(let i=0;i<7;i++)q.box(-.009+i*.009,.036,.087,.004,.007,.014,gold,metal)
}

function leads(f,l){
 if(!l)return
 for(let [i,u]of [-.125,.081,.173].entries()){
  const c=i===1?black:0xf2eee3
  let last=[u,.029,.102]
  for(let j=1;j<=13;j++){
   const t=j/13
   const next=[u+.091*sin(t*TAU),.029+.021*sin(t*pi),.102-t*.233]
   f.pipe(last,next,.0028,c,vinyl,.003,5,false)
   last=next
  }
  f.box(u,.036,-.143,.012,.008,.029,c,vinyl)
  f.box(u,.034,-.159,.009,.006,.011,silver,metal)
 }
}
function repairBench(f,l){
 const q=consult476(f)
 q.box(0,.881,-.069,1.336,.096,.511,gray,metal)
 q.box(0,.94,-.046,1.337,.033,.571,foam,vinyl)
 q.box(.483,.442,-.066,.387,.871,.409,slate,metal,31)
 q.box(-.531,.448,-.069,.186,.874,.411,gray,metal,31)
 const u=q.sub(0,-.053,0,.957)
 microscope(u.sub(.093,0),l)
 leads(u.sub(-.218,-.029),l)
 u.pole(.532,.026,0,.541,.014,silver,metal)
 u.pipe([.532,.536,.023],[.229,.633,-.013],.013,silver,chrome)
 u.pole(.234,0,.545,.102,.086,gray,metal,.058,11,false)
 u.pole(.234,0,.546,.012,.078,0xffefde,M.GLOW,.074,11)
 u.box(-.401,.088,.034,.219,.177,.163,gray,metal)
 u.front(-.401,.112,.117,.179,.083,black)
 if(l){
  sign(u,-.401,.112,.122,.157,.064,'03.6 V',0xd9f39c,'Narrow',533,3,true)
  u.disk(-.387,.049,.127,.023,.023,silver,chrome,9)
  for(let s of sides)u.disk(-.391+s*.066,.047,.121,.009,.009,s===1?black:red,metal,8)
 }
}
function backWall(f,l){
 const p=f.sub(0,-10.401)
 p.box(-.085,1.61,.048,3.872,1.693,.135,0xdad7d3,metal)
 p.box(-.048,2.317,.116,3.908,.303,.101,orange,metal)
 p.box(-.041,2.131,.123,3.888,.036,.093,navy,metal)
 sign(p,0,2.32,.178,3.393,.234,'CaliPhonia',white,'Sans',711,1)
 p.box(.109,.747,.291,3.735,.154,.535,black,metal)
 p.box(.086,.836,.291,3.791,.037,.56,silver,metal)
 for(let i=-2;i<=2;i++){
  const x=i*.684
  p.box(x,.343,.252,.632,.671,.415,gray,metal,31)
  if(l)for(let j=0;j<4;j++){
   p.box(x,.119+j*.146,.463,.603,.129,.021,slate,metal)
   p.box(x,.148+j*.146,.494,.193,.019,.051,silver,metal)
  }
 }
 for(let x of [-1.441,-.926,.806,1.418]){
  const t=p.sub(x,.14)
  t.box(0,1.471,0,.511,1.162,.038,solder,metal)
  for(let j=0;j<3;j++){
   const u=t.sub(0,.036,0,.889+j*.363)
   u.box(0,0,.062,.543,.046,.191,black,metal)
   if(!l)continue
   for(let i=-2;i<=2;i++){
    const c=[navy,gray,teal][(i+j+3)%3]
    u.box(i*.093,.103,.08,.087,.161,.129,c,vinyl)
    u.front(i*.093,.119,.147,.062,.031,shell)
   }
  }
 }
 const a=p.sub(-.037,.276,-.044,.857)
 monitor(a,l,.716)
 if(l){
  a.box(-.166,.796,-.079,.345,.206,.033,black,metal)
  a.front(-.166,.795,-.061,.323,.188,white,M.LIT,diagnostic())
  a.box(.215,.821,-.078,.373,.233,.04,black,metal)
  a.front(.215,.816,-.053,.351,.21,white,M.LIT,keys())
  device(a.sub(-.352,.145,-.15),l,3)
 }
}
function side476(f,l){
 const R=f.sub(phone.u,-4.778,pi/2)
 for(let i=0;i<3;i++)wallCases(R.sub((1-i)*1.944,0),l,i)
 const L=f.sub(-phone.u,-3.781,-pi/2)
 for(let [i,x]of [[0,.06],[1,1.065]]){
  const p=L.sub(x,.057)
  p.box(0,1.792,0,.856,1.162,.086,black,metal)
  if(!i)p.front(0,1.793,.047,.812,1.119,white,M.SIGN,serviceBoard())
  else{
   const words=['REPAIR','ON SITE','PHONES','COMPUTERS','TABLETS']
   for(let [j,t]of words.entries())sign(p,0,2.157-j*.178,.049,.787,j<2?.158:.108,t,j===1?orange:white,'Narrow',605,6)
  }
 }
 const b=L.sub(-1.409,0)
 b.box(0,.621,.245,1.261,1.223,.477,navy,metal,31)
 b.box(0,1.223,.245,1.326,.048,.483,silver,metal)
 b.box(0,.644,.489,1.077,.927,.052,black,metal)
 b.front(0,.634,.518,1.014,.862,0xd8d7d2)
 sign(b,0,.762,.521,.904,.176,'DATA',0x232634,'Sans',696,2)
 sign(b,0,.572,.521,.918,.167,'RECOVERY',0xd36520,'Sans',696,1)
 const p=b.sub(-.146,.245,.073,1.252)
 laptop(p,l,1.116)
 device(p.sub(.329,-.004,-.086),l,4,true,1.547)
 b.box(-.048,1.897,.116,1.313,.778,.117,black,metal)
 b.front(-.049,1.903,.178,1.281,.721,shell,M.LIT,diagnostic())
 const a=L.sub(2.683,.033)
 a.box(0,.441,.183,1.351,.875,.401,shell,metal)
 a.box(0,.888,.219,1.383,.035,.451,black,metal)
 a.box(0,1.789,.053,1.181,1.136,.113,silver,metal)
 a.box(0,1.799,.116,1.132,1.059,.043,navy,metal)
 for(let z=0;z<3;z++){
  const p=a.sub(0,.197,0,1.312+.304*z)
  p.box(0,0,.033,1.119,.022,.183,orange,metal)
  if(l)for(let i=0;i<6;i++)packages(p.sub((i-2.5)*.16,.036),1,3*i+z,[orange,teal,black][(i+z)%3])
 }
 a.box(.302,1.047,.216,.442,.269,.31,shell,metal)
 a.box(.303,1.117,.377,.391,.074,.032,gray,metal)
 a.box(.313,1.101,.409,.31,.011,.043,white,vinyl)
}
export function phone476(b,l){
 const f=atPair(b,phone)
 windowCounters(f,l)
 side476(f,l)
 counter(f.sub(0,-7.828),l)
 repairBench(f,l)
 backWall(f,l)
}
