// [solidcore] floor, 499 University. Build from the same local frames
// that reserve the aisles for walking. Heights here start at the mat.
import {pi,sin,cos,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {S,desk,studio,lockersAt,equipment,waters,lights499,lobbyLights,clearEnd} from './university499Plan.js'
import {lockers} from './lockers.js'
import {pots} from './garden.js'
const black=0x151824,graphite=0x24232b,rubber=0x302f37,trim=0x464854,pad=0x454651,
 nickel=0x8a8991,electric=0x194ffe,white=0xe8ebfc,ink=0x292a37,warm=0xe1dacb
const sides=[-1,1]

function machine(q,i,l){
 const blueEnd=0x244bad
 // Recessed well between the continuous rails, flanged steel legs
 // and padded footplates ahead of two separate cable wheels.
 q.box(0,.211,0,.564,.051,2.547,black,M.METAL,31)
 for(let s of sides){
  q.box(.306*s,.292,0,.061,.184,2.745,graphite,M.METAL,31)
  q.box(.302*s,.391,0,.043,.021,2.244,nickel,M.CHROME)
  q.box(0,.302,s*1.211,.684,.122,.412,black,M.METAL,31)
  q.box(0,.377,s*1.191,.649,.056,.379,s>0?blueEnd:trim,M.METAL,31)
  q.box(0,.438,s*1.197,.636,.066,.344,s>0?0x202b4a:rubber,M.FABRIC)
  for(let k of sides){
   const u=k*.284
   q.box(u,.145,s*1.146,.083,.231,.181,black,M.METAL,31)
   q.box(u,.029,s*1.146,.102,.044,.203,rubber,M.MATTE,31)
   if(!l)continue
   q.pipe([u,.33,1.254*s],[k*.357,.83,1.186*s],.031,graphite,M.METAL,.034,7)
   q.pipe([k*.357,.833,1.186*s],[k*.271,.933,1.142*s],.035,graphite,M.METAL)
   q.pipe([k*.271,.928,s*.932],[k*.271,.928,s*1.327],.034,rubber,M.MATTE,.035,8)
   if(l===2){
    q.pipe([k*.271,.928,s*.901],[k*.271,.928,s*.949],.035,nickel,M.METAL)
    q.pipe([k*.271,.928,s*1.34],[k*.271,.928,s*1.308],.036,trim,M.METAL)
    q.pipe([k*.292,.36,s*.951],[k*.292,.446,s*1.266],.013,black,M.METAL)
    q.disk(k*.221,.25,s*1.431,.024,.026,nickel,M.METAL,8)
    q.pipe([k*.196,.326,s*1.353],[k*.262,.326,s*1.353],.067,trim,M.METAL,.067,11)
    q.box(k*.228,.452,s*1.081,.053,.036,.281,black,M.FABRIC)
    q.pipe([u,.402,s*1.374],[u,.472,s*1.163],.018,black,M.MATTE)
   }
  }
 }
 const off=[-.178,-.169,-.217,-.228,-.19][i%5]
 const c=q.sub(0,off)
 c.box(0,.432,0,.532,.053,1.32,trim,M.METAL,31)
 c.box(0,.482,0,.533,.065,1.316,pad,M.FABRIC,31)
 if(!l)return
 // Recessed strap and triangular grip, draped across the edge of the pad.
 for(let k of sides){
  const z=.406-k*.032
  c.pipe([k*.267,.5,z],[k*.142,.543,z-.154],.008,black,M.FABRIC,.008,5)
  c.pipe([k*.267,.5,z],[k*.222,.541,z-.211],.009,black,M.FABRIC,.009,5)
  c.pipe([k*.142,.544,z-.154],[k*.222,.541,z-.211],.017,graphite,M.MATTE)
 }
 for(let j=-2;j<=2;j++)c.box(0,.516,j*.247,.524,.005,j===0?.033:.012,tint(white,.786),M.VINYL,16)
 for(let k of sides){
  c.box(.256*k,.514,0,.011,.008,1.299,nickel,M.MATTE)
  c.box(.341*k,.476,0,.029,.029,1.291,black,M.METAL)
  for(let s of sides){
   c.box(k*.278,.491,s*.476,.123,.057,.082,black,M.METAL)
   c.box(k*.232,.537,s*.496,.103,.053,.064,trim,M.FABRIC)
   if(l===2){
    let a=c.sub(k*.293,s*.313,k*pi/2)
    a.ring(0,.554,0,.077,.126,.019,0x1a1922,M.FABRIC,12)
    a.ring(0,.554,.013,.077,.126,.019,0x1a1922,M.FABRIC,12)
    a.box(0,.681,.005,.096,.029,.041,0x343440,M.FABRIC)
   }
  }
  if(l===2){
   let x=k*.259
   q.pipe([x,.381,1.329],[x,.37,.423],.007,trim,M.FABRIC,.007,4,false)
   q.pipe([x,.381,-1.329],[x,.37,-.557],.007,trim,M.FABRIC,.007,4,false)
   q.pipe([x,.474,-1.259],[x,.361,-.9],.01,black,M.MATTE,.01,5,false)
  }
 }
 for(let j=0;j<5;j++){
  const x=(j-2)*.076
  q.pipe([x,.319,.288],[x,.319,1.007],.016,nickel,M.METAL,.016,6)
  if(l===2){
   for(let k=0;k<7;k++)q.pipe([x,.319,.555+k*.054],[x,.319,.586+k*.054],.022,trim,M.METAL,.021,6,false)
   q.ball(x,.342,.979,.029,[0xaba62e,0xf0da4e,0x4981d6,0x303445,0xb84b34][j],M.METAL,.026,.038,5)
  }
 }
 if(l===2){
  const v=q.sub(0,1.427)
  v.box(0,.312,.003,.251,.084,.014,graphite,M.METAL)
  sign(v,0,.311,.013,.217,.044,'[solidcore]',white,'Sans',740,1)
 }
}

function classRoom(f,l){
 const left=-7.852,right=.04,middle=-3.906
 f.box(middle,-.057,-8.449,7.859,.114,16.337,0x88827a,M.CONCRETE)
 f.box(middle,4.195,-8.422,7.929,.137,16.435,black,M.MATTE)
 f.box(left,2.064,-8.415,.181,4.201,16.267,graphite,M.EGGSHELL)
 const end=f.sub(middle,-16.565)
 end.box(0,2.078,0,7.904,4.294,.149,black,M.MATTE)
 for(let i=0;i<24;i++){
  const c=i%2?0x212333:0x292c3a
  end.box(0,.126+i*.168,.078,7.829,.154,.047,c,M.PLANK)
 }
 sign(end,0,2.258,.123,5.708,.989,'[solidcore]',0xf8f9ff,'Sans',740,1,true,true)
 // Timber-like slats, with the light-strip motion visible in the
 // full-height mirror on each side of the carriage run.
 function mirror(u,d,D,angle){
  let q=f.sub(u,-(d+D)/2,angle)
  const w=D-d,n=Math.ceil(w/1.526)
  for(let j=0;j<n;j++){
   let x=w*((j+.5)/n-.5)
   q.front(x,1.701,.028,w/n-.009,2.736,0x9ea1b2,M.MIRROR)
   q.box(x-w/(2*n),1.701,.019,.011,2.763,.038,trim,M.METAL)
  }
  for(let y of [.254,3.144]){
   q.box(0,y,.029,w,.113,.136,black,M.METAL)
   q.box(0,y,.102,w,.039,.034,electric,M.GLOW)
   q.box(0,y,.123,w,.012,.012,0x7d9cff,M.GLOW)
  }
  if(!l)return
  for(let i=0;i<5;i++)q.box(0,3.347+i*.172,.023,w,.158,.071,i%2?0x222335:ink,M.EGGSHELL)
  for(let j=0;j<round(w/2.414);j++)q.box((j+.5)*w/round(w/2.414)-.5*w,3.698,.118,.483,.251,.263,graphite,M.MATTE)
 }
 mirror(left+.107,.648,16.493,-pi/2)
 mirror(-.132,.587,2.592,pi/2)
 mirror(-.132,5.169,16.493,pi/2)
 f.box(.052,2.068,-1.404,.254,4.227,2.514,ink,M.MATTE)
 f.box(.051,2.068,-10.842,.254,4.227,11.458,ink,M.MATTE)
 f.box(.073,3.533,-3.881,.283,1.367,2.55,ink,M.MATTE)
 for(let d of [2.692,5.089])f.box(.051,1.435,-d,.397,2.878,.125,black,M.METAL)
 for(let [j,d] of lights499.entries()){
  f.box(middle,3.976,-d,7.799,.286,.211,black,M.METAL)
  for(let k of sides){
   let q=f.sub(middle+k*1.854,-d+.113,k*.109)
   q.box(0,3.704,0,2.928,.132,.111,graphite,M.METAL)
   q.box(0,3.636,0,j%2?.941:2.803,.069,.064,0xb6c8ff,M.GLOW)
   if(l)for(let i of sides)q.pole(i,0,3.694,.464,.013,trim,M.METAL)
  }
 }
 for(let s of sides)f.box(middle+s*2.842,3.509,-8.501,.18,.105,15.686,black,M.METAL)
 if(l){
  for(let s of sides){
   const u=middle+s*2.217
   f.pipe([u,3.495,-.652],[u,3.495,-16.419],.173,ink,M.METAL,.173,12)
   for(let k=0;k<7;k++){
    const d=-1.477-k*2.296
    f.pipe([u,3.495,d],[u,3.495,d-.043],.19,trim,M.METAL,.19,12)
    f.box(u,3.369,d-.495,.287,.073,.498,trim,M.METAL)
    for(let j=0;j<7;j++)f.box(u,3.324,d-.293-j*.066,.241,.024,.031,ink,M.METAL)
   }
  }
 }
 equipment(f.b,(q,i)=>machine(q,i,l))
 // Pad rack and a wipe dispenser at the coach's end of the aisle.
 let t=f.sub(-7.246,-15.886)
 t.box(0,.568,0,.841,1.123,.821,ink,M.MATTE)
 for(let i=0;i<5;i++)t.box(0,.411+i*.137,.416,.758,.067,.026,0x37394c,M.FABRIC)
 t.box(0,1.181,0,.937,.093,.894,graphite,M.METAL)
 t.pole(.288,0,1.231,.24,.084,white,M.MATTE)
 t.pole(.288,0,1.471,.033,.085,0x3a546c,M.MATTE)
 let phone=t.sub(-.123,0,.137)
 phone.box(0,1.353,0,.399,.21,.03,black,M.METAL)
 phone.front(0,1.347,.022,.358,.169,0x8ca9e6,M.GLOW)
 if(l)for(let j=0;j<3;j++)phone.box(-.071,1.298+j*.04,.032,.117+j*.022,.012,.015,0x395b83,M.MATTE)
}

function reception(q,l){
 // Ribbed oak front with a flat check-in top, bag cubbies for the staff
 // and two dark-backed displays facing into the curve.
 const oak=0xa47e5e
 q.box(0,.493,0,2.813,.979,.711,0x523d2a,M.MAPLE)
 q.box(0,.53,.156,2.828,.858,.482,oak,M.MAPLE)
 q.box(0,1.036,0,2.944,.108,.839,0xe4ddce,M.TERRAZZO)
 q.box(0,.937,.413,2.804,.036,.027,0xf8d195,M.GLOW)
 if(l)for(let j=0;j<44;j++)q.box((j-21.5)*.063,.509,.398,.038,.815,.041,tint(oak,.956+.032*(j%4)),M.MAPLE)
 q.box(0,.552,.446,1.899,.512,.046,ink,M.MATTE)
 sign(q,0,.556,.476,1.629,.294,'[solidcore]',white,'Sans',754,1)
 if(!l)return
 for(let i of [-1,1]){
  const v=q.sub(i*.734,-.056,.173*i)
  v.box(0,1.116,0,.186,.037,.202,graphite,M.METAL)
  v.box(0,1.18,.012,.052,.151,.067,graphite,M.METAL)
  v.box(0,1.313,0,.362,.228,.054,black,M.METAL)
  v.box(0,1.313,-.03,.326,.19,.012,0xb7c4ce,M.GLOW)
  let a=v.sub(0,-.047,pi)
  a.front(-.136,1.315,0,.059,.193,electric,M.MATTE)
  for(let j=0;j<6;j++)a.front(.014,1.235+j*.027,0,j%3?.192:.114,.009,ink,M.MATTE)
  v.disk(0,1.314,.042,.024,.024,trim,M.METAL,9)
  v.box(0,1.109,-.23,.338,.027,.133,graphite,M.METAL)
 }
 q.pole(-1.241,.159,1.099,.155,.027,white,M.GLAZE,.036)
 q.pole(-1.241,.159,1.252,.016,.042,rubber,M.MATTE)
 q.pole(.216,.258,1.089,.166,.053,0x937750,M.METAL,.045)
 for(let i=0;i<6;i++)q.pipe([.216,1.24,.258],[.216+.045*cos(i),1.29+i*.013,.258+.039*sin(i)],.006,black,M.METAL)
 for(let i=0;i<3;i++){
  q.box(-.316+i*.004,1.1+i*.008,.129,.248,.007,.168,i?white:ink,M.MATTE)
 }
}
function bottle(q,x,y,z,i){
 const c=[0x80919b,0x384145,0xc5a996,0xebe2d2,0x948386,0x697367][i%6]
 q.pole(x,z,y,.198,.039,c,M.METAL,.039,10)
 q.pole(x,z,y+.198,.031,.041,tint(c,.92),M.METAL,.02,10)
 q.pole(x,z,y+.229,.028,.021,ink,M.FABRIC,.021,9)
}
function clothes(q,l){
 // Street-facing apparel rail. Open necks, hem seams, wooden hangers
 // and different shoulders on the sweatshirts and training tops.
 q.box(0,.079,0,2.977,.124,.668,0x987052,M.MAPLE)
 q.box(0,.313,0,2.931,.389,.594,0x674833,M.MAPLE)
 for(let s of sides){
  q.pole(s*1.369,0,.447,1.316,.022,graphite,M.METAL)
  q.box(.697*s,.312,.302,1.324,.319,.045,0x8c694c,M.MAPLE)
 }
 q.pipe([-1.369,1.749,0],[1.369,1.749,0],.022,ink,M.METAL)
 if(!l)return
 for(let j=0;j<13;j++){
  const p=q.sub((j-6)*.197,.001,1.074+.1*cos(j*.8))
  const shade=[0x757b7d,0x757b7d,0x262a33,0x262a33,0x262a33,0x8a959d,0x567088,0xa99a90,0xa99a90,0xc7bb9f,0xb8ac90,0x3c4343,0x242d2b][j]
  p.pipe([0,1.747,0],[0,1.598,0],.008,nickel,M.METAL)
  p.ring(0,1.742,0,.028,.033,.009,nickel,M.CHROME,7)
  const h=j%4?.604:.487
  for(let s of sides){
   p.beam([0,1.628,0],[s*.246,1.511,0],.021,.028,0x875e3a,M.MAPLE)
   p.beam([s*.136,1.525,0],[s*.234,1.432,0],.136,.092,shade,M.FABRIC)
   p.beam([s*.229,1.45,0],[s*.266,j<5?1.096:1.287,.021],.107,.083,tint(shade,.943),M.FABRIC)
  }
  p.box(0,1.567-h*.5,.001,.356,h,.111,shade,M.FABRIC)
  p.box(0,1.579-h,.001,.367,.025,.123,tint(shade,.849),M.FABRIC)
  p.disk(0,1.549,.059,.074,.041,ink,M.FABRIC,9)
  if(l===2&&j%4===0)sign(p,0,1.437,.063,.272,.054,'[solidcore]',white,'Sans',650,1)
 }
}
function amenities(f,l){
 const d=lockersAt(f.b)
 lockers(d,5.462,l,0x9aa19d,2.162)
 d.box(0,.069,.01,5.495,.131,.484,ink,M.MATTE)
 d.box(0,2.326,0,5.561,.122,.516,0x946d4d,M.MAPLE)
 d.box(0,2.397,.139,5.491,.018,.066,0xffdfac,M.GLOW)
 if(l)for(let i=0;i<2;i++)pots(d,i*.621+.58,.028,rng(52637+i),l,.485,0,2.384)
 if(l){
  for(let i=-7;i<=8;i++)for(let j=0;j<2;j++){
   const x=i*(5.426/16)-.169
   d.box(x,.533+1.031*j,.25,.061,.043,.019,0x755039,M.METAL)
   const n=i+8+16*j
   sign(d,x,.536+1.031*j,.269,.044,.024,String(n),white,'Sans',704,2)
  }
 }
 const tap=waters(f.b)
 tap.box(0,1.171,0,1.433,2.285,.546,0x9c7454,M.MAPLE)
 tap.box(0,1.423,.256,.696,1.304,.107,nickel,M.METAL)
 tap.box(0,1.483,.319,.537,.792,.048,ink,M.METAL)
 tap.box(0,1.109,.362,.607,.055,.113,trim,M.METAL)
 tap.box(0,1.923,.362,.631,.133,.126,black,M.METAL)
 tap.box(0,1.953,.449,.146,.044,.053,0x9bcaca,M.GLOW)
 if(l)bottle(tap,.039,1.141,.373,1)
 const shelf=f.sub(6.062,-13.432)
 shelf.box(0,1.266,0,2.147,2.444,.455,0x685038,M.MAPLE)
 for(let i=0;i<5;i++){
  shelf.box(0,.462+i*.412,.23,2.149,.044,.366,0xac8861,M.MAPLE)
  if(i>0)shelf.box(0,.413+i*.412,.292,1.923,.015,.018,0xffdfa4,M.GLOW)
  for(let j=0;j<6;j++){
   const q=shelf.sub((j-2.5)*.313,.321)
   if(i===1){
    if(j!==1&&j!==4)bottle(q,0,.902,.003,j)
    if(l)bottle(q,.093,.902,-.032,j+1)
   }else{
    if(j===3&&i%2===0)continue
    for(let k=0;k<2+j%2;k++){
     const c=[0xcec1ae,ink,0x8a8781,0x536788,0xc1ac98][(j+i)%5]
     const p=q.sub(.007*sin(i+j*2+k),.02*cos(j+k),.086*cos(i+k))
     let h=.527+i*.412+k*.079
     p.box(0,h,-.029,.244,.068,.207,c,M.FABRIC)
     p.pipe([-.118,h,.069],[.118,h,.069],.035,tint(c,1.06),M.FABRIC,.037,8)
     if(l===2)p.box(.065,h,.104,.048,.022,.008,0xedeada,M.FABRIC)
    }
   }
  }
 }
 const bench=f.sub(7.232,-10.482,pi/2)
 bench.box(0,.421,0,4.381,.104,.583,0x9f7655,M.MAPLE)
 for(let x of [-2.049,-.71,.71,2.049])bench.box(x,.219,0,.086,.416,.538,0x956746,M.MAPLE)
 bench.box(0,.128,0,4.204,.061,.536,0x5d493e,M.MAPLE)
 if(l){
  for(let i=0;i<3;i++){
   let c=[0xe6ddd2,0x27323c,0x968579][i],x=[-1.607,1.563,.362][i]
   for(let s of sides){
    let q=bench.sub(x+.084*s,0,s*.063)
    q.ball(0,.212,0,.061,c,M.FABRIC,.055,.154)
    q.ball(0,.188,.023,.067,0xa4a09a,M.MATTE,.026,.161)
    q.ball(0,.263,-.064,.054,ink,M.FABRIC,.017,.049)
   }
  }
  bottle(bench,-1.941,.474,0,2)
 }
}


export function studioEntry(h,l){
 const p=h.sub(studio.door,-studio.offset,0,studio.y)
 studio.entrance(h.b,l,null)
 glazing(p,0,studio.opening,studio.height,3.654,2,0x323631,l,0,0,.061,.466)
 sign(p,0,2.86,.082,.471,.152,'499',white,'Sans',597,12)
 if(l){
  p.box(-.902,1.248,.101,.083,.114,.053,trim,M.METAL)
  p.box(-.902,1.268,.133,.062,.029,.017,nickel,M.METAL)
 }
}
function rounded(f,top){
 const left=.123,r=5.364,arcX=2.018,Y=top?4.18:0
 const a=(x,d)=>f.p(x,Y,-d)
 const points=[a(.114,.18),a(arcX,.18)]
 for(let i=1;i<=19;i++){
  let angle=i*pi/38
  points.push(a(arcX+r*sin(angle),5.521-r*cos(angle)))
 }
 points.push(a(7.891,5.521),a(7.891,clearEnd+.119),a(left,clearEnd+.119))
 const c=a(3.62,6.722),col=top?0xe6dfd4:0xb9aa96
 for(let i=0;i<points.length;i++){
  let A=points[i],B=points[(i+1)%points.length],args=top?[A,B]:[B,A]
  f.b.tri(c,...args,col,top?M.EGGSHELL:M.TERRAZZO,[0,top?-1:1,0])
 }
}
function lobby(f,l){
 rounded(f,true)
 rounded(f,false)
 f.box(4.095,2.079,-13.867,8.107,4.238,.231,warm,M.EGGSHELL)
 f.box(7.623,2.09,-6.588,.362,4.216,2.194,warm,M.EGGSHELL)
 f.box(7.809,.447,-10.654,.199,.936,6.414,warm,M.EGGSHELL)
 f.box(7.813,3.823,-10.614,.215,.759,6.354,warm,M.EGGSHELL)
 f.box(7.541,2.079,-13.636,.741,4.194,.258,warm,M.EGGSHELL)
 f.box(7.394,2.077,-5.514,.192,4.19,.208,warm,M.EGGSHELL)
 f.box(.149,2.107,-8.349,.175,4.331,6.192,warm,M.EGGSHELL)
 f.box(.149,2.061,-12.548,.177,4.283,2.377,warm,M.EGGSHELL)
 f.box(1.059,.007,-1.132,1.67,.014,1.409,graphite,M.FABRIC)
 const back=f.sub(3.246,-13.692)
 back.box(0,1.237,.028,1.409,2.534,.108,0x886148,M.MAPLE)
 back.box(0,1.196,.095,1.241,2.447,.079,0xa67d5b,M.MAPLE)
 back.box(.422,.976,.153,.069,.269,.042,graphite,M.METAL)
 back.box(.359,1.023,.207,.172,.033,.046,trim,M.METAL)
 back.box(0,1.679,.151,.372,.217,.022,black,M.MATTE)
 sign(back,0,1.689,.169,.287,.068,'STAFF',white,'Sans',580,6)
 // Inward-facing lining of the curved window and abutments.
 const n=l?13:7
 for(let i=0;i<n;i++){
  const a=(i+.5)*pi/(2*n),p=f.sub(2.018+5.309*sin(a),-5.521+5.309*cos(a),pi-a)
  const w=2*5.433*sin(pi/(4*n))
  for(let y of [.061,3.803])p.box(0,y,.012,w+.061,y>1?.991:.144,.125,warm,M.EGGSHELL)
  if(Math.abs((i+.5)/n-.5)>=.361)p.box(0,2.067,.051,w+.067,4.311,.126,warm,M.EGGSHELL)
 }
 f.box(.317,1.941,-.144,.356,3.882,.112,warm,M.EGGSHELL)
 for(let d of [2.206,5.153,8.707,12.243]){
  const k=d<4?4.31:7.566
  f.box(k*.5,4.003,-d,k,.328,.239,0xd8cabc,M.EGGSHELL)
 }
 for(let [u,d] of lobbyLights){
  const q=f.sub(u,-d)
  q.pole(0,0,3.529,.65,.013,trim,M.METAL)
  q.pole(0,0,3.473,.213,.186,ink,M.METAL,.104,16)
  q.pole(0,0,3.438,.043,.157,0xffe8c4,M.GLOW,.163,17)
 }
 reception(desk(f.b),l)
 amenities(f,l)
 clothes(f.sub(6.9,-6.656,pi/2),l)
 pots(f,6.139,-6.523,rng(432),l,1.346,0,0)
}
export function equipmentAndLobby(b,l){
 if(l){
  let f=S(b)
  lobby(f,l)
  classRoom(f,l)
 }else{
  const f=S(b)
  f.box(-.379,1.981,-9.705,15.522,4.212,10.517,0x39383d,M.EGGSHELL)
  f.box(4.73,1.981,-5.512,3.871,4.181,2.394,0xa09281,M.EGGSHELL)
  f.box(.046,1.981,-2.507,.172,4.137,4.282,black,M.MATTE)
  f.box(.074,-.038,-6.406,15.047,.083,12.084,0x807978,M.VINYL)
 }
}
