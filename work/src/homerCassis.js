// Window mannequins, folded sweaters, denim tables, soft leather bags
// and suspended clothes for the two-bay shop at 206–210.
import {M,pi,TAU,sin,cos,tint,rng,round} from './palette.js'
import {sign} from './atlas.js'
import {glazing,tracklights,tablet,counter} from './display.js'
import {swingPair} from './doors.js'
import {boutique,interiorW as W,interiorD as D,hingeW,recess,fixturePlan,showcases,fixtureFrame} from './homerCassisPlan.js'
const spruce=0x233931,sea=0x394f46,drift=0xd4d6ce,warm=0xefeae0,linen=0xebe7d5,
 snow=0xfffdf9,bar=0x49463b,brass=0xd2a753,antique=0x956d37,oak=0xcb8d47,beech=0xe6b269,
 black=0x2b292b,oxblood=0x742b3c,butter=0xf0c278,blush=0xe2a78e,fog=0xbecace,
 ecru=0xe2d7c2,sky=0x6f9aac,lake=0x344565,graphite=0x50515d,plum=0x8b6673,
 moss=0x8a9260,cream=0xffedc7,leather=0x975839,olive=0x737048
const coatColors=[plum,oxblood,blush,butter,ecru,linen,fog,sky,lake,graphite,black,moss]
const jeans=[0xa3b1c0,0x7c96ac,0x637f98,0x4e6981,0x455878,0x243455,graphite,0x33343c]
const sides=[-1,1],cap=3.218
export function handpainted(q,x,y,z,w,h,c){
 sign(q,x,y,z,w,h,'Cassis',c,'Script',400,-2,false,true)
}
// Elliptical cross sections. Alternate radii lower down for fine pleats.
function form(v,levels,c,n,flute=0){
 function point(j,k){
  const [y,w,d,shift=0]=levels[j],a=TAU*k/n
  const t=1+(k%2?1:-1)*flute*(1-j/(levels.length-1))
  return v.p(w*cos(a)*t,y,shift+d*sin(a)*t)
 }
 for(let j=1;j<levels.length;j++)for(let k=0;k<n;k++){
  v.b.quad(point(j-1,k+1),point(j-1,k),point(j,k),point(j,k+1),c,M.FABRIC,null,
    [k/n,levels[j-1][0]*.81,(k+1)/n,levels[j][0]*.81])
 }
}
function dress(v,l,skirt,top,long,scarf,hat){
 v.pole(0,0,.006,.049,.212,antique,M.METAL,.211,12)
 v.pole(0,0,.053,1.038,.014,brass,M.METAL)
 const h=long?.265:.537
 form(v,[[h,.347,.26],[h+.026,.34,.253],[.871,.223,.156],[1.037,.149,.112]],skirt,l===2?22:10,.12)
 form(v,[[.969,.178,.136],[1.076,.146,.114],[1.328,.206,.147,.011],[1.429,.228,.129],[1.481,.139,.086],[1.524,.06,.048]],top,l===2?14:8)
 v.pole(0,0,1.464,.134,.071,beech,M.PLANK,.062,10)
 v.ball(0,1.605,0,.061,brass,M.CHROME,.052,.061,7)
 for(let s of sides){
  const cuff=tint(top,.844)
  v.pipe([s*.164,1.391,0],[s*.294,1.053,.074],.097,top,M.FABRIC,.066,9)
  v.pipe([s*.291,1.059,.073],[s*.306,1.016,.078],.069,cuff,M.FABRIC,.071)
  v.ball(s*.18,1.403,.004,.09,top,M.FABRIC,.071,.1,6)
 }
 if(hat){
  v.pole(0,0,1.581,.028,.171,leather,M.FABRIC,.153,14)
  v.pole(0,0,1.605,.094,.123,leather,M.FABRIC,.082,12)
  v.pole(0,0,1.623,.023,.119,black,M.FABRIC,.111,12)
 }
 if(!l)return
 form(v,[[.993,.18,.14],[1.034,.167,.132]],scarf,12)
 v.box(0,1.016,.141,.069,.051,.014,brass,M.CHROME)
 if(!hat){
  form(v,[[1.443,.163,.126],[1.497,.156,.123],[1.542,.102,.09]],scarf,14)
  v.beam([.086,1.493,.094],[.116,1.084,.157],.12,.032,scarf,M.FABRIC)
  v.beam([-.083,1.479,.104],[.088,1.293,.203],.126,.026,tint(scarf,.959),M.FABRIC)
  if(l===2)for(let k=0;k<6;k++)v.pole(.071+.018*k,.157,1.031,.074,.004,scarf,M.FABRIC,.004,4)
 }else{
  for(let k=0;k<11;k++){
   const a=(.5+k)*pi/11
   v.ball(.105*cos(a),1.465-.171*sin(a),.109+.068*sin(a),.012,brass,M.CHROME,.016,.011,5)
  }
 }
}
function satchel(q,l,w,c,long=false){
 const h=w*(long?.547:.672)
 q.box(0,h*.5,0,w-.063,h,.121,c,M.FABRIC)
 for(let s of sides)q.pole((w*.5-.038)*s,0,.003,h,.062,tint(c,.913),M.FABRIC,.05,7)
 q.box(0,h*.785,.056,w-.042,h*.411,.027,tint(c,1.062),M.FABRIC)
 q.box(0,h*.612,.076,.048,.036,.016,brass,M.CHROME)
 const point=a=>[w*.283*cos(a),h*.967+sin(a)*w*.318,.017]
 if(l)for(let i=0;i<7;i++)q.pipe(point(i*pi/7),point((i+1)*pi/7),.011,black,M.FABRIC,.011,5)
}
function boot(q,c,l,h=.211){
 q.pole(0,0,.036,h,.054,c,M.FABRIC,.081,8)
 q.pole(0,0,h+.035,.004,.067,black,M.FABRIC,.067,8)
 q.box(0,.036,.067,.109,.033,.247,black,M.FABRIC)
 q.ball(0,.065,.092,.068,c,M.FABRIC,.055,.139,7)
 if(l===2){
  q.box(0,.022,-.013,.107,.049,.103,0x392a27,M.PLANK)
  q.box(0,h-.015,.072,.034,.031,.007,brass,M.CHROME)
 }
}
function hang(q,style,h,c,l,tilt){
 const v=q.sub(0,0,tilt,h-.152),d=style==='silk',w=d?.263:.201
 const skirt=style==='denim',end=d?-1.19:style==='coats'?-.912:skirt?-1.013:-.621
 const band=style==='denim'?-.092:-.169
 // A shoulder slopes away from a wooden hanger on both sides.
 form(v,[[end,w,.065],[-.44,.18,.043],[band,.192,.063],[-.061,.059,.036]],c,8,.04)
 for(let s of sides){
  if(!skirt)v.pipe([.15*s,-.168,.013],[s*.235,style==='tees'?-.297:-.55,.079],.073,c,M.FABRIC,.049,5)
  if(l===2)v.pipe([0,-.008,0],[s*.163,band+.022,0],.013,oak,M.PLANK,.016,5)
 }
 if(l===2){
  v.pole(0,0,-.067,.231,.006,antique,M.METAL,.006,5)
  if(!skirt){
   v.beam([-.033,-.093,.057],[.036,-.291,.079],.049,.013,tint(c,1.145),M.FABRIC)
   v.box(.138,-.321,.09,.051,.079,.009,linen,M.MATTE)
  }
 }
}

function shelves(q,l,w,style,r){
 const bags=style==='bags',n=bags?5:4,peg=warm
 const d=bags?.488:.422
 for(let i=0;i<=n;i++){
  let y=.134+i*1.979/n
  q.box(0,y,-.067,w-.059,.044,d,beech,M.PLANK)
  q.box(0,y-.023,.09,w-.216,.017,.027,0xffe5bd,M.GLOW)
  if(i===n)break
  const N=bags?5:4
  for(let j=0;j<N;j++){
   const x=(j+.5)*(w-.112)/N-(w-.112)*.5,c=r.pick([oxblood,olive,black,plum,leather,butter])
   if(bags){
    const v=q.sub(x,-.066,r.b(-.395,.395),y+.021)
    if(i===0&&(j===2||j===3)||i===3&&j===1)fold(v,false,r,3,l)
    else if(i===2&&j%2===0||i===1&&j===1){
     v.pole(0,0,0,.029,.144,black,M.FABRIC,.152,15)
     v.pole(0,0,.027,.108,.112,c,M.FABRIC,.099,12)
     v.pole(0,0,.047,.034,.114,leather,M.FABRIC,.11,13)
    }else satchel(v,l,r.b(.241,.406),c,j%2)
   }
   else for(let s of sides)boot(q.sub(x+s*.079,-.15,.354,y+.024),c,l,.225+i*.021)
  }
 }
 for(let s of sides)q.box(s*(w-.052)*.5,1.118,-.067,.051,2.151,d,peg,M.PLANK)
}
function rail(q,w,l,style,r,seed){
 const h=1.796,d=style==='denim',N=round((w-.24)/.164),palette=d?jeans:coatColors
 q.box(0,.142,-.046,w-.041,.129,.61,beech,M.PLANK)
 for(let s of sides){
  q.pole(s*(w/2-.08),-.046,.176,h-.155,.021,antique,M.METAL)
  q.pipe([s*(w/2-.08),h,-.046],[s*(w/2-.08),h,-.464],.019,brass,M.METAL)
 }
 q.pipe([-w/2+.051,h,-.046],[w/2-.051,h,-.046],.02,brass,M.METAL)
 for(let k=0;k<N;k++){
  if((k+seed)%9===4)continue
  let c=palette[Math.floor(seed+k/2)%palette.length]
  const v=q.sub((w-.235)*((k+.5)/N-.5),-.047)
  hang(v,style,h,tint(c,r.b(.922,1.086)),l,k===N-1?1.091:r.b(1.264,1.475))
 }
 q.box(0,2.079,-.109,w-.076,.036,.574,oak,M.PLANK)
 q.box(0,2.048,.132,w-.264,.027,.03,0xffdfb3,M.GLOW)
 for(let j=0;j<3;j++){
  const x=w*(j-1)*.303
  if(j===1)satchel(q.sub(x,-.053,.099,2.1),l,.402,r.pick([plum,olive,leather]))
  else fold(q.sub(x,-.098,r.b(-.09,.09),2.1),d,r,j+2,l)
 }
}
function fold(q,denim,r,n,l){
 const fabric=denim?jeans:coatColors
 const k=round(r()*fabric.length),h=denim?.053:.072
 for(let j=0;j<n;j++){
  const c=fabric[(k+Math.floor(j*.62))%fabric.length]
  const v=q.sub(r.b(-.015,.015),r.b(-.012,.012),r.b(-.076,.076),h*(j+.48))
  v.box(0,0,0,.277,h*.954,.331,c,M.FABRIC)
  v.pipe([-.139,0,.157],[.139,0,.157],h*.479,c,M.FABRIC,h*.48,7)
  if(j<n-1||!l)continue
  if(denim){
   v.box(.062,.031,-.105,.09,.009,.046,leather,M.FABRIC)
   v.box(0,.031,-.062,.27,.01,.003,cream,M.FABRIC)
   v.box(.059,.033,.003,.107,.009,.093,tint(c,.93),M.FABRIC)
   for(let s of sides)v.beam([.059,.04,.071],[.059+s*.054,.04,.043],.004,.004,beech,M.FABRIC)
  }else{
   v.pole(0,-.127,h/2,.023,.068,tint(c,1.1),M.FABRIC,.06,10)
   v.pole(0,-.126,h/2+.021,.003,.048,tint(c,.54),M.FABRIC,.049,10)
  }
 }
}
function table(q,l,w,d,denim,r){
 const h=denim?.809:.723
 for(let s of sides)for(let k of sides)q.box(s*(w*.5-.085),h*.5,k*(d*.5-.082),.074,h,.071,oak,M.PLANK)
 for(let y of [h,.231]){
  q.box(0,y,0,w,.047,d,beech,M.PLANK)
  for(let i=0;i<5;i++)for(let s of sides){
   if(y===h&&((denim&&i===2&&s===1)||(!denim&&i===0&&s===-1)))continue
   const x=(w*.5-.259)*s,z=d*.189*(i-2)
   if(y===h&&i===2&&!denim)satchel(q.sub(x,z,s*1.084,.749),l,.342,s<0?plum:olive)
   else fold(q.sub(x,z,-s*1.491,y+.024),denim,r,2+round(r()*2),l)
  }
 }
}
function cashier(q,w,d,l){
 counter(q,w,1.027,d,oak,beech,M.PLANK,0)
 for(let k=0;k<3;k++){
  const v=q.sub((k-1)*.939,.396)
  v.box(0,.543,0,.881,.793,.023,beech,M.PLANK)
  v.box(0,.543,.011,.803,.714,.027,oak,M.PLANK)
 }
 tablet(q.sub(-.73,-.104,pi),0,0,1.045,l)
 tablet(q,-.594,.207,1.044,l,1)
 if(l===2){
  for(let i=0;i<5;i++)q.box(.736,1.058+i*.027,.094,.421,.025,.271,tint(warm,.94+i*.015),M.FABRIC)
  for(let x of [.026,.192]){
   q.pole(x,0,1.038,.231,.083,ecru,M.STONE,.055,10)
   for(let i=0;i<4;i++)q.pipe([x,1.201,0],[x+sin(i*2)*.047,1.396+i*.009,cos(i*2)*.037],.008,i%2?black:brass,M.METAL)
  }
 }
}
function cabinet(q,w,l){
 q.box(0,.591,0,w,1.182,.579,oak,M.PLANK)
 q.box(0,1.188,0,w+.04,.066,.622,beech,M.PLANK)
 const v=q.sub(0,-.199)
 v.box(0,1.814,-.056,1.952,1.261,.129,beech,M.PLANK)
 v.arch(0,1.142,.038,1.964,1.748,beech,M.PLANK,20)
 v.ring(0,1.897,.041,.972,.987,.047,oak,M.PLANK,26)
 handpainted(v,0,2.434,.063,1.293,.43,leather)
 for(let j=0;j<6;j++){
  const k=q.sub(j*.36-.946,.081,.032*j,1.221)
  k.box(0,.222,0,.274,.445,.119,j%2?ecru:warm,M.FABRIC)
  k.ring(0,.44,.064,.065,.087,.009,bar,M.FABRIC,8)
  if(l===2)handpainted(k,0,.241,.061,.199,.131,bar)
 }
}
function salon(q,l){
 const r=rng(206)
 for(let [s,z,w,style]of showcases){
  let v=fixtureFrame(q,s,z)
  if(style==='bags'||style==='boots')shelves(v,l,w,style,r)
  else rail(v,w,l,style,r,round(z))
 }
 for(let [kind,x,z,w,d]of fixturePlan){
  let v=q.sub(x,z)
  if(kind==='plinth'){
   v.box(0,.136,0,w,.273,d,beech,M.PLANK)
   v.box(0,.276,0,w+.018,.037,d+.007,warm,M.STONE)
   if(x<0){
    dress(v.sub(-.352,.012,.32,.294),l,sky,linen,true,plum,false)
    dress(v.sub(.341,-.199,-.21,.294),l,plum,blush,false,oxblood,true)
    satchel(v.sub(.052,.38,.032,.294),l,.379,leather)
   }else{
    dress(v.sub(-.312,-.096,-.184,.294),l,oxblood,fog,true,leather,true)
    dress(v.sub(.409,.013,.027,.39),l,linen,moss,false,cream,false)
    v.box(.409,.344,.013,.603,.102,.57,oak,M.PLANK)
    for(let s of sides)boot(v.sub(.314+s*.082,.48,-.451,.293),plum,l)
   }
  }else if(kind==='wrap')cashier(v,w,d,l)
  else if(kind==='sign')cabinet(v,w,l)
  else if(kind==='seats'){
   for(let s of sides)for(let k of sides)v.pole(s*.659,k*.284,0,.241,.034,antique,M.METAL)
   v.box(0,.303,0,w,.238,d,leather,M.FABRIC)
   for(let s of sides)v.box(.381*s,.458,0,.755,.155,d+.015,blush,M.FABRIC)
  }else if(kind==='curtain'){
   for(let i=0;i<28;i++){
    const a=(i+.5)*w/28-w*.5,b=a+.059
    const z=i%2?.331:.192
    v.b.quad(v.p(a-.056,.074,.263),v.p(b,.069,z),v.p(b,2.398,z+.017),v.p(a-.056,2.398,.28),tint(ecru,i%2?1.063:.887),M.FABRIC)
   }
   v.box(0,2.39,.317,w,.12,.18,antique,M.METAL)
   for(let x of [-.701,.701])sign(v,x,2.543,.361,1.032,.157,'Fitting room',antique,'Fraunces',582,1)
  }else table(v,l,w,d,kind==='jeans',r)
 }
}
function storefront(q,l){
 const bay=(W-1.791)*.5
 for(let s of sides){
  const v=q.sub(s*(bay+1.791)*.5,-.112)
  v.box(0,.189,0,bay,.379,.196,spruce,M.PLANK)
  v.box(0,.372,.032,bay+.026,.058,.252,sea,M.PLANK)
  v.box(0,.196,.097,bay-.203,.214,.041,sea,M.PLANK)
  v.box(0,.185,.115,bay-.252,.166,.023,spruce,M.PLANK)
  glazing(v,0,bay,.393,2.387,1,spruce,l,0,0,.068,.371)
  glazing(v,0,bay,2.429,2.976,2,spruce,l,0,0,.043,.36)
  const side=q.sub(s*.894,-recess*.5,s*pi/2)
  side.box(0,.183,0,recess,.362,.167,spruce,M.PLANK)
  glazing(side,0,recess-.119,.361,2.427,1,spruce,l,0,0,.051,.317)
  side.box(0,2.719,0,recess,.584,.146,spruce,M.PLANK)
  for(let x of [.897,W*.5-.028]){
   q.box(s*x,1.487,-.053,.157,3.022,.263,spruce,M.PLANK)
   q.box(s*x,1.585,.082,.083,2.221,.017,sea,M.PLANK)
   for(let y of [.393,2.784,2.969])q.box(s*x,y,-.027,.205,.074,.298,sea,M.PLANK)
  }
 }
 const v=q.sub(0,-recess)
 swingPair(v,l,null,hingeW,2.398,spruce,brass)
 v.box(0,2.64,.382,1.86,.472,.874,spruce,M.PLANK)

 q.box(0,2.705,-.112,1.735,.603,.119,spruce,M.PLANK)
 q.box(0,2.69,.131,1.695,.837,.097,0x282826,M.METAL)
 q.box(0,2.691,.175,1.661,.794,.047,0xf3efde,M.PLANK)
 handpainted(q,0,2.705,.212,1.583,.766,0x3c2732)
 if(l){
  sign(q,-1.938,1.287,-.087,.991,.386,'Cassis',warm,'Script',400,-2)
  q.flat(0,.013,-1.494,1.364,.791,0x695037,M.FABRIC)
  q.flat(0,.015,-1.494,1.278,.734,0x936943,M.FABRIC)
 }
 q.box(0,3.067,-.031,W,.206,.305,spruce,M.PLANK)
 q.box(0,3.168,-.011,W+.077,.062,.397,sea,M.PLANK)
}
export function cassis(b,l){
 const q=boutique(b)
 storefront(q,l)
 // Honey coloured boards, white perimeter shelves, transom daylight.
 q.box(0,-.047,-D/2-.068,W,.094,D-.148,0xe3b880,M.PLANK)
 q.box(0,cap+.041,-D/2,W+.011,.083,D,snow,M.STUCCO)
 q.box(0,cap/2,-D,W,cap,.108,warm,M.STUCCO)
 for(let s of sides){
  const v=q.sub(s*W*.5,-D*.5,s*pi/2)
  v.front(0,cap/2,0,D,cap,warm,M.STUCCO,null,[.66,.679,.898,.893])
  v.box(0,.113,.034,D,.221,.068,drift,M.PLANK)
  v.box(.364,2.82,.245,D-.814,.428,.504,snow,M.STUCCO)
  v.box(.364,2.592,.271,D-.794,.053,.529,drift,M.PLANK)
  v.box(.364,2.557,.477,D-.962,.019,.059,cream,M.GLOW)
  if(l)tracklights(q.sub(s*1.521,-D/2,-s*pi/2),0,0,cap-.064,D-1.19,10,l,snow)
 }
 if(!l)return
 for(let i=0;i<7;i++){
  const z=-2.171-i*2.109
  q.pole(0,z,cap-.043,.051,.129,drift,M.METAL,.131,10)
  q.pole(0,z,cap-.048,.007,.089,cream,M.GLOW,.089,12)
 }
 salon(q,l)
}
