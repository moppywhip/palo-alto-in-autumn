import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'
import {card488,upholstery,carving} from './graduatePrint.js'
import {smallTables,sofas,libraryTable,lobby,lobbyPlants,seatGraduate} from './graduatePlan.js'

export const walnut=0x4c281c,oak=0x935029,umber=0x361f18,copper=0xa06637,brass=0xc4964c,
 cream=0xf3dcae,linen=0xf1e5c8,shell=0xe8d4bc,wax=0xffdb99,iron=0x312929,bone=0xd6c7aa
const pair=[-1,1],ivory=0xf9ecd4
const turned=[[.637,0,.63],[.348,.085],[.774,.119],[.439,.43],[.724,.581],[.36,.642],[.896,.724],[.525,.842],[.811,1]]
const leg=(q,x,z,h,w,c,l)=>{
 if(l===2)vessel(q,x,.008,z,w,h-.008,w,c,M.MAPLE,turned,7)
 else q.pole(x,z,.008,h-.008,w*.282,c,M.MAPLE,w*.38,6)
}
const puff=[[.723,0,.644],[.94,.112,.725],[1,.426],[.968,.725],[.899,.912],[.707,1]]
export function cushion(f,x,y,z,w,h,d,c,l,shape=.56){
 if(l)vessel(f,x,y,z,w,h,d,c,M.FABRIC,puff,l===2?16:10,shape)
 else f.box(x,y+h/2,z,w*.948,h,d*.95,c,M.FABRIC)
}

export function frameArt(f,x,y,z,w,h,k,l,c=walnut){
 const face=f.sub(x,z)
 face.box(0,y,0,w,h,.053,c,M.PLANK)
 const iw=w*.87,ih=h-.13*w
 if(l){
  face.front(0,y,.029,iw+.034,ih+.036,k%3?brass:copper,M.METAL)
  face.front(0,y,.031,iw,ih,ivory,M.STUCCO)
  if(l===2)for(let s of pair){
   face.box(s*(w*.5-.019),y,.019,.031,h+.015,.052,tint(c,1.142),M.PLANK)
   face.box(0,y+s*(h*.5-.013),.026,w-.019,.027,.059,tint(c,1.182),M.PLANK)
  }
 }
 const m=k%4===0?1:.887
 face.front(0,y,.037,iw*m,ih*m,0xfff4d7,M.SIGN,card488(k))
}

export function vase(f,x,y,z,h,l,blossoms=false){
 const c=blossoms?0x5f7656:0x33476e
 const p=f.sub(x,z,0,y)
 vessel(p,0,0,0,h*.506,h,h*.502,c,M.GLAZE,
  [[.588,0],[.719,.194],[1,.518],[.843,.672],[.446,.794],[.402,.858],[.532,.962],[.56,1],[.42,.98],[.301,.746,.581]],
  l===2?13:8)
 if(l)for(let j=0;j<3;j++){
  const a=.235+j*.13,d=.193+.027*j
  p.pole(0,0,h*a,.049*h,d*h,blossoms?0x8d9f76:0xbac7d1,M.GLAZE,h*(d+.007),10,false)
 }
 if(blossoms&&l){
  const R=rng(f.x+z)
  for(let j=0;j<(l===2?17:6);j++){
   const a=R()*TAU,r=R.b(.078,.606)*h,X=r*cos(a),Z=r*sin(a),H=R.b(1.13,1.692)*h
   p.pipe([0,h*.792,0],[X,H,Z],.005,0x59652e,M.FABRIC,.003,4)
   p.ball(X,H,Z,R.b(.029,.059),R.pick([0xcb8634,0xcf693c,0x902a3b,0xb66040,0xefdfbf,0xb29335]),M.FABRIC,.038,.045,6)
  }
 }
}

export function plant488(q,h,l,index){
 const R=rng(index+1393),w=.452
 const c=[0x915c37,0x8d5439,0x745334,0xa6744d][index%4]
 vessel(q,0,.016,0,w,.398,w,c,M.FABRIC,[[.806,0,.663],[1,.287],[.836,.681],[.962,1],[.88,.994],[.773,.932,.71,0x463629]],12)
 if(l===2){
  for(let j=0;j<8;j++){
   let y=.104+j*.031,d=.215-.008*(j>=4?j-2:j)
   q.pole(0,0,y,.013,d,tint(c,1.186),M.MAPLE,d,13,false)
  }
 }
 for(let i=0;i<(l?5:3);i++){
  const a=i*2.4,r=R.b(.048,.175),x=r*cos(a),z=r*sin(a),y=R.b(.442,.973)*h
  q.pipe([x*.314,.324,z*.314],[x,y,z],.025,0x60482d,M.MAPLE,.008,6)
  const n=l===2?16:l?10:4,palm=index%3===0
  for(let j=0;j<n;j++){
   const b=a+j*2.4,A=R.b(.152,.287),H=R.b(-.08,.323)
   const c=R.pick([0x42572a,0x617437,0x6d8238,0x4a6221,0x334621])
   const p=q.p(x,y,z),t=q.p(x+A*cos(b),y+H,z+A*sin(b)),d=palm?.029:.071
   const v=(s,u)=>q.p(x+.542*A*cos(b)+s*d*sin(b),y+.574*H+u,z+.542*A*sin(b)-s*d*cos(b))
   for(let s of pair){
    const mid=v(0,.057),e=v(s,.036)
    q.b.tri(p,e,mid,c,M.FABRIC);q.b.tri(t,mid,e,tint(c,1.147),M.FABRIC)
    if(l){
     q.b.tri(p,mid,e,c,M.FABRIC);q.b.tri(t,e,mid,tint(c,1.024),M.FABRIC)
    }
   }
  }
 }
}
export function redLamp(q,l,c=0x951429){
 q.pipe([0,4.694,0],[0,3.067,0],.011,iron,M.METAL,.012,6)
 q.pole(0,0,3.018,.106,.049,brass,M.METAL,.054,8)
 q.pole(0,0,2.681,.326,.418,c,M.FABRIC,.124,8,false)
 q.pole(0,0,2.608,.083,.415,tint(c,.869),M.FABRIC,.417,8,false)
 q.pole(0,0,2.621,.056,.326,wax,M.GLOW,.331,8)
 if(l===2)for(let i=0;i<88;i++){
  const a=TAU*i/88,d=.397+.028*cos(a*8)
  q.pole(d*cos(a),d*sin(a),2.463+.014*sin(i*9),.18,.008,tint(c,1.057+.201*cos(i)),M.FABRIC,.011,4,false)
 }
}
export function cup488(q,x,y,z,l,c=ivory){
 if(!l)return
 const f=q.sub(x,z,.512,y)
 f.pole(0,0,.003,.012,.061,c,M.GLAZE,.081,12)
 vessel(f,0,.013,0,.106,.086,.106,c,M.GLAZE,[[.626,0],[.914,.396],[1,.938],[.931,1],[.874,.841,.78,0x5a2f19]],l===2?15:8)
 if(l===2){
  f.ring(.052,.065,0,.026,.021,.009,c,M.GLAZE,9,0,TAU)
  f.pole(0,0,.087,.002,.037,0x7f4125,M.GLAZE,.037,13)
  f.pole(.011,-.01,.089,.001,.013,0xd6a782,M.GLAZE,.016,7)
 }
}
export function deskLamp(f,l){
 if(!l)return
 f.pole(0,0,0,.031,.106,0x883b25,M.METAL,.082,12)
 f.pole(0,0,.032,.318,.009,brass,M.METAL,.009,7)
 f.pipe([0,.344,0],[0,.384,.069],.011,brass,M.METAL,.012,7)
 f.pipe([0,.386,.068],[0,.295,.132],.043,0x93412b,M.GLAZE,.084,14)
 f.pipe([0,.294,.133],[0,.287,.137],.071,0xffdb84,M.GLOW,.073,12)
 f.ball(0,.385,.058,.026,brass,M.METAL,.021,.032,7)
}
function backChair(q,l,type,c){
 const high=type==='fringe',rail=type==='refectory',open=type==='bent',end=type==='end'
 const h=high?.714:.449
 const w=high?.539:end?.496:.458
 if(rail)c=0x563020
 const m=high?c:walnut
 for(let s of pair)for(let r of pair)leg(q,s*(w*.5-.04),r*.197,h-.029,.065,open?iron:walnut,l)
 q.box(0,h-.065,0,w,.069,.478,m,M.MAPLE)
 cushion(q,0,h-.045,0,w,.068,.463,c,l,.471)
 if(high){
  q.box(0,.257,.29,w-.017,.031,.033,brass,M.METAL)
  for(let s of pair)q.box(s*(w*.5-.04),.253,.035,.036,.04,.536,walnut,M.MAPLE)
 }
 const H=h+(high?.457:.488)
 if(open){
  q.ring(0,h+.179,-.196,.216,.274,.033,iron,M.METAL,15)
  q.ring(0,h+.093,-.192,.153,.28,.033,iron,M.METAL,15)
  for(let s of pair)q.pole(s*.197,-.197,h-.063,.267,.017,iron,M.METAL,.017,7)
  return
 }
 for(let s of pair){
  q.box(s*(w/2-.032),(h+H)/2,-.223,.046,H-h+.136,.049,walnut,M.MAPLE)
  if(l&&rail)q.ball(s*(w/2-.029),H+.066,-.222,.035,copper,M.METAL,.041,.035,7)
 }
 if(type==='slat'){
  q.box(0,H-.024,-.219,w,.084,.059,walnut,M.MAPLE)
  if(l)for(let i=-2;i<=2;i++)q.box(i*.068,(h+H)*.5,-.232,.029,H-h-.011,.027,walnut,M.PLANK)
 }else if(high){
  cushion(q,0,H-.326,-.217,w+.04,.338,.144,c,l)
  q.box(0,H-.211,-.242,w,.257,.127,c,M.FABRIC)
  if(l)for(let j=0;j<(l===2?28:11);j++){
   const x=(j/(l===2?27:10)-.5)*w
   q.pole(x,-.32,H-.393+.011*cos(j),.193,.008,j%2?bone:ivory,M.FABRIC,.011,4,false)
  }
  q.pipe([-w/2,H-.193,-.327],[w/2,H-.193,-.327],.013,linen,M.FABRIC,.014,7)
 }else{
  q.box(0,H-.159,-.223,w-.011,.331,.061,c,M.FABRIC)
  if(rail){
   const w2=w-.085
   q.box(0,H-.307,-.218,w2,.208,.099,c,M.MAPLE)
   q.box(0,H-.163,-.225,w2,.253,.078,c,M.FABRIC)
   if(l)for(let j=-2;j<=2;j++){
    q.box(j*.057,H-.302,-.225,.029,.214,.114,walnut,M.MAPLE)
    q.pole(j*.059,-.229,H-.321,.097,.016,oak,M.PLANK,.02,7)
   }
  }
  if(l&&end)for(let s of pair)q.sub(0,-.223,s<0?pi:0).front(0,H-.158,.033,w-.014,.317,ivory,M.SIGN,upholstery(3))
 }
 if(l)for(let s of pair)q.box(s*(w*.5-.043),.157,0,.032,.032,.389,walnut,M.MAPLE)
}
function clubChair(q,l,type,c){
 const wing=type==='wing',slip=type==='slipper',arm=wing?.371:.315
 const W=wing?.798:slip?.591:.712,D=wing?.719:.621,H=wing?1.152:slip?.902:.874
 if(wing)c=0xebdcc2
 if(slip)q.pole(0,0,.02,.164,.293,0xb08945,M.FABRIC,.282,16)
 else for(let s of pair)for(let r of pair)leg(q,s*W*.344,r*D*.374,.266,.073,walnut,l)
 cushion(q,0,slip?.136:.207,0,W,.194,D,c,l)
 cushion(q,0,.302,.064,W*.918,.15,D*.853,tint(c,1.087),l)
 cushion(q,0,.369,-D*.376,W*.963,H-.369,.227,c,l,.381)
 if(l&&(wing||slip)){
  let print=upholstery(wing?1:2)
  q.front(0,(H+.404)*.5,-D*.376+.122,W*.811,H-.469,wing?ivory:tint(c,1.278),M.SIGN,print)
  q.sub(0,-D*.376,pi).front(0,(H+.381)*.5,.122,W*.791,H-.478,ivory,M.SIGN,print)
 }
 if(!slip)for(let s of pair){
  cushion(q,s*arm,.32,.019,.119,.344,D*.94,c,l)
  q.box(s*arm,.665,.013,.108,.062,D*.916,wing?c:walnut,wing?M.FABRIC:M.PLANK)
  if(wing){
   cushion(q,s*.334,.571,-.139,.135,.461,.293,c,l)
   q.sub(s*arm,.017,-s*pi/2).front(0,.498,.067,.536,.352,ivory,M.SIGN,upholstery(1))
   q.sub(s*.336,-.129,-s*pi/2).front(0,.851,.078,.213,.327,ivory,M.SIGN,upholstery(1))
   q.front(s*arm,.503,.363,.109,.282,ivory,M.SIGN,upholstery(1))
   q.flat(s*arm,.697,.054,.104,.543,ivory,M.SIGN,upholstery(1))
   if(s>0)q.flat(0,.455,.064,.535,.503,ivory,M.SIGN,upholstery(1))
  }else if(l){
   leg(q,s*arm,.274,.64,.075,walnut,l)
   q.ball(s*arm,.654,.271,.044,copper,M.GLAZE,.043,.066,7)
  }
 }
}
function sofa(q,l,w,c){
 for(let s of pair)for(let r of pair)leg(q,s*(w*.5-.137),r*.297,.237,.106,walnut,l)
 q.box(0,.265,0,w,.163,.748,walnut,M.PLANK)
 q.box(0,.601,-.325,w,.627,.124,walnut,M.MAPLE)
 q.box(0,.918,-.333,w+.052,.067,.192,umber,M.PLANK)
 for(let s of pair){
  cushion(q,s*w*.221,.326,.074,w*.436,.142,.613,c,l)
  cushion(q,s*w*.221,.447,-.228,w*.429,.418,.184,tint(c,1.04),l)
  cushion(q,s*(w*.5-.06),.296,0,.135,.363,.763,c,l)
  q.pole(s*(w*.5-.048),-.331,.644,.286,.051,walnut,M.MAPLE,.047,7)
  q.ball(s*(w*.5-.051),.99,-.331,.052,copper,M.MAPLE,.084,.052,8)
  const a=q.sub(s*(w*.5-.343),-.053,s*.304)
  cushion(a,0,.456,0,.346,.348,.152,ivory,l)
  if(l)a.front(0,.612,.078,.273,.258,ivory,M.SIGN,upholstery(3))
 }
 if(l)q.sub(0,-.392,pi).front(0,.616,.006,w-.075,.526,0x947252,M.SIGN,carving())
}
function tabletop(q,l,w,h,type,i){
 const dining=type==='dining',dark=type==='bistro'||dining,stained=type==='timber'
 let c=dark?0x3b3225:stained?0x814327:0xdfc9ae
 if(type==='chest'){
  q.box(0,h*.5,0,w,h,.551,walnut,M.MAPLE)
  q.box(0,h-.017,0,w+.046,.056,.577,umber,M.MAPLE)
  if(l)q.sub(0,-.277,pi).front(0,h*.494,.005,w-.024,h-.109,cream,M.SIGN,carving())
 }else if(dining){
  q.box(0,h-.037,0,w,.061,w,0x4e6048,M.GLAZE)
  for(let s of pair)for(let t of pair)leg(q,s*.267,t*.267,h-.042,.05,iron,l)
 }else{
  const radius=w/2
  q.pole(0,0,.019,.034,radius*.662,c,M.GLAZE,radius*.571,12)
  q.pole(0,0,.046,h-.064,radius*(dark?.159:.492),c,dark?M.METAL:M.TRAVERTINE,radius*(dark?.132:.395),10,false)
  q.pole(0,0,h-.058,.058,radius,c,dark?M.METAL:M.TRAVERTINE,radius,l===2?23:12)
  if(l)q.pole(0,0,h-.04,.009,radius+.003,brass,M.METAL,radius+.003,16,false)
 }
 if(!l)return
 const f=q.sub(0,0,.174+i,.002+h)
 if(dark){
  vase(f,.077,0,-.136,.103,l,true)
  f.pole(-.098,.068,0,.104,.047,0xb63123,M.GLAZE,.049,9)
  f.pole(-.098,.068,.098,.016,.039,0xffac63,M.GLOW,.037,9)
  if(i%3)cup488(f,-.111,0,-.108,l)
 }else if(i%2===0){
  for(let j of [0,1,2]){
   const a=f.sub(0,.043,.054*j)
   a.box(0,.017+.035*j,0,.196,.033,.128,[0x9d503f,0x225549,0xcf9846][j],M.FABRIC)
   a.front(0,.017+.035*j,.066,.181,.022,ivory,M.FABRIC)
  }
  if(w>.68)vase(f,.147,0,-.107,.163,l,true)
 }else cup488(f,.067,0,.051,l)
}
function reading(b,l){
 const f=libraryTable(b)
 f.box(0,.694,0,4.452,.111,.986,0x914927,M.MAPLE)
 f.box(0,.763,0,4.494,.047,1.013,0xaf5a2b,M.MAPLE)
 for(let x of [-1.874,0,1.874]){
  for(let s of pair)leg(f,x,s*.382,.671,.134,walnut,l)
  f.box(x,.181,0,.064,.085,.821,walnut,M.PLANK)
 }
 f.box(0,.174,0,3.864,.071,.062,umber,M.MAPLE)
 if(l)for(let i=0;i<3;i++)for(let s of pair){
  const x=1.436-i*1.427+s*.164
  deskLamp(f.sub(x,.067*s,s===1?.379:pi+.313,.786),l)
 }
 if(l===2){
  for(let [x,z,n]of [[1.075,-.371,0],[-1.769,.365,1],[.348,.356,2],[.344,-.348,3]]){
   const a=f.sub(x,z,z<0?pi:0,.789)
   a.box(0,.011,0,.302,.02,.203,0x898582,M.METAL)
   if(n%2===0){
    a.box(0,.109,-.105,.297,.196,.014,0x8b9196,M.METAL)
    a.front(0,.111,-.097,.287,.168,0x27383b,M.METAL)
    for(let i=0;i<9;i++)a.front(-.127+i%3*.024,.044+i*.016,-.095,.138+i%4*.033,.007,0xced9d8,M.GLOW)
   }else{
    a.flat(0,.023,0,.298,.204,ivory,M.FABRIC)
    a.pipe([-.056,.031,-.029],[.093,.031,.053],.006,0x3a3a35,M.METAL,.007,7)
   }
   cup488(a,.242,0,-.038,l)
  }
 }
}
export function furnishings488(b,l){
 reading(b,l)
 for(let [x,z,a,w,c]of sofas)sofa(lobby(b,x,z,a),l,w,c)
 let i=0
 for(let [x,z,w,h,type]of smallTables)tabletop(lobby(b,x,z),l,w,h,type,i++)
 seatGraduate(b,(q,k,type,c)=>{
  if(type==='slipper'||type==='club'||type==='wing')clubChair(q,l,type,c)
  else backChair(q,l,type,c)
 })
 let n=0
 for(let [x,z,h]of lobbyPlants)plant488(lobby(b,x,z),h,l,n++)
}

// Short orange tongues pick up the projected light from the open grate.
export function fire488(f,l,w=1.082,h=.694){
 f.front(0,.153+h*.5,.016,w,h,0x30241f,M.METAL)
 f.box(0,.117,.206,w+.276,.134,.466,0x6e4431,M.BRICK)
 if(!l)return
 const R=rng(f.x)
 for(let j=0;j<7;j++){
  const x=(j-3)*w*.097
  f.pipe([x,.176,.111],[x+.041,.207,.329],.057,j%2?walnut:0x4c3221,M.BARK,.051,7)
 }
 for(let i=0;i<(l===2?27:11);i++){
  const x=R.b(-.367,.373)*w,z=R.b(.127,.271),y=R.b(.281,.528)
  f.pipe([x,.203,z],[x+R.b(-.067,.047),y,z-.025],R.b(.024,.061),R.pick([0xef7024,0xfea035,0xff9031,0xffdf7e]),M.GLOW,.004,5)
 }
 if(l===2)for(let i=-4;i<=4;i++){
  const x=.097*i
  f.pipe([x,.124,.369],[x,.307,.369],.009,iron,M.METAL,.016,6)
 }
 f.box(0,.269,.376,w-.147,.017,.015,iron,M.METAL)
}
