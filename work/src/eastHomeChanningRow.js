// Channing from Cowper towards Webster. Each of the five rows has
// shallower roofs at the ends. The ridges of those end units climb
// towards the back lane, almost perpendicular to their neighbours.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,abs,max,min,ceil,tint,rng,hypot} from './palette.js'
import {sign} from './atlas.js'
import {skin,pair,landing,pave,border,cart} from './eastHomeParts.js'
import {sconce,downspout} from './woodwork.js'
import {profile} from './carpentry.js'
import {slider,boxDoor,rail} from './eastHomeModern.js'
import {fittedGarage} from './eastHome911.js'
import {bush,tuft,pots} from './garden.js'
import {chair,iron} from './props.js'

const h=pi*.5,white=0xf5f2e8,trim=0xe9e3d7,cedar=0xab9478,shade=0x69574a,ash=0x937e6b
const cladding=0xb7ae9b,base=0x817462,pine=0x7f725e,sand=0xc7bba2,soil=0x70523a
const roof=0x625d58,sill=0x897c6a,glass=0x798085,brick=0x94543e,nickel=0x7f7c70
const door=0x5b4635,walnut=0x5f4635,shale=0x74645a,pale=0xb69c78,coal=0x443b33
const dark=0x353939,granite=0x706b64,lead=0x535659,date=0x95813d,fern=0x5b7437
const bay=0x4c632d,fir=0x344f26,lime=0x929c45,straw=0xb79952,plum=0x77283c
const ruby=0x9a2e39,gum=0x657435,water=0x358792,concrete=0xbbac96

// left and right edges of the dwellings on the street facade, in
// metres. Reversing the local frame also reverses address order.
const layouts=[
 [55905,538.904,551.578,.00068,10.386,[-15.222,-9.11,-3.018,3.084,9.175,15.218],[501,503,505,507,509]],
 [55982,576.509,551.919,.01156,10.534,[-14.931,-9.341,-3.213,2.838,8.889,14.946],[511,513,515,517,519]],
 [55906,538.878,526.211,pi-.01142,9.916,[-15.143,-9.144,-2.919,3.196,9.145,15.152],[529,527,525,523,521]],
 [55912,578.156,526.363,pi-.00316,9.399,[-14.741,-9.556,-3.484,2.696,8.771,14.72],[539,537,535,533,531]],
 [55911,582.197,509.009,h-.0012,10.832,[-11.868,-6.824,-.783,5.334,11.951],[547,545,543,541]]
]
function gableEnd(f,l,w,d,s){
 // The ridge rises a metre and a half towards the back. Keep the little
 // slope above the party wall where the main roof rises away from it.
 let t=w*.5,k=d
 const sides=[[-s*t,-s*(t+.069),6.546,8.047],[s*t,s*(t+.297),5.707,7.424]]
 let A=[.173*s,7.41,.111],B=[.173*s,9.157,-k-.119]
 for(let [x,u,y,Y]of sides){
  let outer=x*s>0
  let O=[u,y,.117],P=[u,Y,-k-.116]
  const N=unit(f.u*(outer?s*.548:-s*.357)-f.v*.164,1,f.v*(outer?s*.548:-s*.357)+f.u*.164)
  f.b.quad(...[A,B,P,O].map(p=>f.p(...p)),roof,M.ROOF,N,[0,0,d/2.474,w*.232])
  for(let [L,R,z]of [[A,O,.019],[B,P,-d-.02]]){
   f.b.quad(f.p(.17*s,5.483,z),f.p(.17*s,L[1]-.023,z),f.p(x,R[1]-.043,z),f.p(x,5.483,z),cladding,M.CLAP)
   f.beam(L,R,.217,.178,trim,M.PLANK)
   if(l){
    let z0=L[2]+(z<0?-.071:.074)
    f.beam([L[0],L[1]+.065,z0],[R[0],R[1]+.065,z0],.083,.083,shale,M.METAL)
    f.beam([L[0],L[1]-.163,z0],[R[0],R[1]-.163,z0],.06,.11,ash,M.PLANK)
   }
  }
  f.b.quad(f.p(x,5.413,0),f.p(x,y-.022,0),f.p(x,Y-.021,-d),f.p(x,5.413,-d),tint(cladding,.971),M.CLAP)
  if(outer){
   f.beam([u,y-.094,.102],[u,Y-.094,-k-.146],.174,.141,trim,M.PLANK)
   f.b.quad(f.p(x,y-.166,.014),f.p(u,y-.152,.021),f.p(u,Y-.152,-d-.077),f.p(x,Y-.143,-d-.063),ash,M.PLANK)
   if(l)f.beam([u+s*.079,y-.033,.121],[u+s*.079,Y-.033,-k-.14],.105,.157,shale,M.METAL)
  }
 }
 f.beam(A,B,.099,.211,roof,M.ROOF)
 if(l){
  for(let z of [-.27*d,-.61*d]){
   let x=z<-.4*d?1.123:-1.097,y=7.381-z*.163-abs(x)*.49
   vent(f,l,x*s,y,z,.086,.615)
  }
 }
}
function vent(f,l,x,y,z,r,t){
 f.pole(x,z,y-.237,t+.237,r,lead,M.METAL,r*.93,7)
 f.pole(x,z,y+t-.188,.12,r*1.22,dark,M.METAL,r*1.202,7)
 if(l)f.pole(x,z,y+t-.036,.117,r*1.528,nickel,M.METAL,r*1.233,8)
}
function middleRoof(q,l,w,d,n,a){
 let f=q.sub(-w*.5,-d*.485,h)
 let lo=-d*.515-.389,hi=d*.485+.511,peak=.015
 if(a===55911){lo-=.131;hi+=.973;peak=.441}
 profile(f,[[lo,7.844],[peak,8.987],[hi,6.242]],w,roof,cladding,trim,l,M.CLAP,M.ROOF,.079)
 if(!l)return
 for(let j=0;j<n;j++){
  let r=q.sub(((j+.5)/n-.5)*w,-d*.485)
  vent(r,l,.49,8.596,-1.431,.127,.704)
  vent(r,l,-.848,8.791,-.824,.063,.433)
  vent(r,l,-.629,8.468,-2.216,.061,.742)
  if(j%2)vent(r,l,1.447,8.491,-1.944,.059,.46)
 }
}


// The returns onto Cowper have one small garden window and a much
// broader canted bay under a sloping metal cap. The endmost bay sticks
// well past the light render between the downspout and the garage lane.
function bayLight(q,l,w,t,off,depth,blind,tall=false){
 const f=q.sub(0,.013,0,off)
 const u=w*.5,d=depth,x=u-.417
 const c=tall?trim:white
 f.box(0,-t*.5-.081,d*.47,w-.38,.183,d*.997,cladding,M.STUCCO)
 f.box(0,t*.5+.141,d*.46,w-.599,.258,d*.992,trim,M.STUCCO)
 f.box(0,t*.5-.103,d*.87,w-.69,.143,.184,shade,M.PLANK)
 slider(f,l,0,0,d,x*2-.045,t,2,c,blind,glass)
 for(let s of pair){
  let a=[x*s,d],b=[u*s,0],p=f.sub((a[0]+b[0])*.5,d*.5,-s*Math.atan2(d,.417))
  let q=hypot(.417,d)
  p.box(0,-.016,.012,q+.047,t+.147,.063,trim,M.PLANK)
  slider(p,l,0,0,.045,q-.083,t-.011,1,c,blind,glass)
  p.box(0,-t*.5-.065,.093,q+.077,.097,.15,c,M.PLANK)
  p.box(0,t*.5+.041,.106,q+.066,.096,.163,c,M.PLANK)
  if(l===2)p.box(q*.497*s,-.004,.116,.074,t+.188,.101,c,M.PLANK)
 }
 let a=f.p(-u-.066,t*.5+.451,0),b=f.p(u+.066,t*.5+.451,0),p=f.p(x+.104,t*.5+.12,d+.161),r=f.p(-x-.104,t*.5+.12,d+.161)
 f.b.quad(a,b,p,r,ash,M.METAL,unit(-f.v*.434,1,f.u*.434))
 f.box(0,-t*.5-.059,d+.071,2*x+.187,.106,.154,c,M.PLANK)
 f.box(0,t*.5+.082,d+.112,2*x+.233,.11,.165,c,M.PLANK)
 if(l){
  for(let s of pair){
   f.beam([s*(u+.047),t*.5+.425,.035],[s*(x+.066),t*.5+.113,d+.127],.137,.115,c,M.PLANK)
   f.box(x*s,0,d+.077,.086,t+.216,.137,c,M.PLANK)
  }
  f.box(0,-t*.5-.218,d*.418,x*1.815,.119,d*.896,sill,M.PLANK)
  for(let i=-1;i<=1;i++)f.beam([i*x*.79,t*.5+.462,.018],[i*x*.79,t*.5+.143,d+.142],.033,.043,nickel,M.METAL)
 }
}
function eyebrow(q,l,w){
 let t=w*.5
 q.b.quad(q.p(-t,.396,.014),q.p(t,.396,.014),q.p(t,.068,.887),q.p(-t,.068,.887),roof,M.ROOF,unit(-q.v*.371,1,q.u*.371))
 q.box(0,.035,.871,w+.047,.129,.114,trim,M.PLANK)
 for(let s of pair){
  q.beam([t*s,.346,.029],[t*s,.029,.866],.121,.115,trim,M.PLANK)
  q.box(t*s-.183*s,-.066,.349,.074,.137,.693,shade,M.PLANK)
  q.beam([t*s-.183*s,-.127,.678],[t*s-.183*s,-.416,.076],.071,.076,shade,M.PLANK)
 }
 if(l)q.box(0,.022,.413,w-.111,.076,.723,tint(cedar,.917),M.PLANK)
}
function windowHood(q,l,w,d,t,blind){
 q.box(0,0,d*.486,w+.131,t+.143,d,cream,M.PLANK)
 q.box(0,-t*.5-.063,d*.603,w+.246,.108,d+.133,white,M.PLANK)
 q.box(0,t*.5+.031,d*.605,w+.161,.074,d+.161,white,M.PLANK)
 if(l){
  slider(q,l,0,.012,d,w,t,2,trim,blind,glass)
  for(let s of pair){
   let p=q.sub((w*.5+.071)*s,.171,-s*h)
   slider(p,l,0,.018,.017,.207,t-.107,1,trim,blind,glass)
  }
 }else q.front(0,0,d+.04,w,t,glass,M.WINDOW)
}
const cream=0xf2ead8
function sideWall(f,l,d,num,s){
 // The side goes up another half-storey at the rear in the section.
 let p=f.sub(0,0)
 p.box(0,.766,.038,d,1.379,.086,tint(cladding,.878),M.STUCCO)
 p.box(0,3.707,.042,d,.058,.087,trim,M.STUCCO)
 const projected=(num===501||num===521)
 let sign=s>0?1:-1,glassLevel=2.645
 windowHood(f.sub(-3.006*sign,.053,0,glassLevel),l,1.431,.327,1.248,num===521?.249:.731)
 bayLight(f.sub(.411*sign,.013),l,3.023,1.684,glassLevel,.692,num===521?-.61:.37,true)
 p.box(3.532*sign,5.139,.281,.989,4.057,.576,cladding,M.STUCCO)
 p.box(3.535*sign,7.164,.309,1.151,.148,.643,trim,M.STONE)
 p.box(3.529*sign,7.297,.287,.849,.179,.494,dark,M.METAL)
 p.box(3.528*sign,7.468,.311,.979,.107,.511,nickel,M.METAL)
 if(!projected)slider(p,l,-2.923*sign,5.315,.137,1.424,1.056,2,trim,.49)
 if(l){
  downspout(p,(d*.5-.243)*sign,.062,7.191,trim,l,.159)
  downspout(p,(-d*.5+.202)*sign,.091,5.413,trim,l,.144)
  let R=rng(72681+num)
  if(num===521){
   border(f.sub(-5.326,.039),l,2.426,1.246,2.291,bay,0,521771,true)
   bush(f,-5.731,.11,.06,.99,2.421,fern,R,l)
  }
  p.flat(0,.124,.823,d-.138,1.612,soil,M.SOIL)
  for(let j=0;j<6;j++){
   let width=R.b(1.241,1.631),height=R.b(.74,1.427)
   bush(p,((j+.5)/6-.5)*(d-.328),.132,.822,width*.61,height,R.pick([bay,fern,fir,gum]),R,l,j===4?plum:0)
  }
  if(l===2)for(let j=0;j<17;j++)tuft(p,R.b(-d*.5,d*.5),.137,R.b(1.129,1.486),R.b(.258,.437),R.b(.184,.323),R.pick([fern,gum,date,straw]),R)
 }
}
function porch(q,l,s,num,compact){
 // On the north side of Channing a narrow garden embankment rises
 // from grade. Both the steps and the wood landing meet its slope.
 const width=compact?1.181:1.341,t=compact?.798:1.022,depth=compact?1.021:1.339
 let f=q.sub(.042*s,.036)
 f.box(0,t*.5,.424,width+.162,t,.916,base,M.STUCCO)
 f.box(0,t-.011,.469,width+.209,.119,1.034,sand,M.STONE)
 f.box(0,t+.073,.433,.814,.032,.527,[0x72614d,0x7a624a,0x7d7765][(num>>1)%3],M.FABRIC)
 landing(f.sub(0,.911),l,width,depth,t+.041,compact?4:5,concrete,num===509?0x9f9b87:iron)
 boxDoor(f.sub(0,.018,0,t+.059),l,[door,0x475344,0x603c32,0x563326,0x49463d][(num>>1)%5],num%7<2)
 eyebrow(f.sub(0,.024,0,3.48),l,width+.436)
 if(!l)return
 let R=rng(4100+num)
 let x=.687*s
 f.box(x,2.296,.075,.329,.173,.076,trim,M.PLANK)
 sign(f,x,2.296,.121,.296,.13,String(num),walnut,'Sans',636,3)
 sconce(f,x,2.792,.037,l)
 f.box(x,1.876,.079,.283,.198,.143,shade,M.METAL)
 f.box(x,1.979,.095,.324,.047,.182,lead,M.METAL)
 if(num%6!==3)pots(f,-.749*s,1.127,R,l,R.b(.572,1.013),R.pick([plum,straw,0,ruby]),.16)
 for(let k of pair){
  f.box((width*.5-.069)*k,t+.529,.631,.041,.991,.043,iron,M.METAL)
  f.box((width*.5-.051)*k,t+.941,.456,.064,.063,.918,iron,M.METAL)
 }
}
function entry(q,l,num,w,s,compact){
 const t=compact?.798:1.022,Y=t+1.443
 const R=rng(num*31.936)
 let u=s*w*.239,v=-s*w*.153
 porch(q.sub(u,.026),l,s,num,compact)
 if(w>5.761||num===511){
  bayLight(q.sub(v,.024),l,w*.494,1.531,Y,.566,R.pick([-.427,.417,.746,.149]))
 }else{
  windowHood(q.sub(v,.033,0,Y),l,w*.398,.433,1.445,R.pick([.12,.32,-.48]))
 }
 let outer=[501,509,511,519,521,529,531,539,541,547].includes(num)
 if(outer){
  slider(q,l,s*.19,4.907,.091,w*.419,1.485,2,trim,R.pick([.183,-.41,.637,.833]),glass)
  q.box(.141*s,6.591,.124,.783,.227,.163,ash,M.PLANK)
  if(l)for(let j=0;j<4;j++)q.front(.142*s,6.529+.044*j,.213,.711,.019,dark)
 }else{
  slider(q,l,-s*1.126,4.733,.113,w*.414,1.517,3,trim,R.pick([.822,-.671,.151,.441]),glass)
  slider(q,l,s*1.615,4.768,.091,w*.236,1.282,2,trim,R.pick([.673,.111,-.529,.384]),glass)
 }
 if(!l)return
 if(!outer){
  q.box(.007,5.875,.291,w+.077,.105,.537,ash,M.PLANK)
  if(l===2)for(let i=0;i<8;i++)q.box(w*((i+.5)/8-.5),5.819,.379,.066,.069,.472,trim,M.PLANK)
 }
 q.box(.012,3.695,.034,w,.084,.071,tint(cladding,.931),M.STUCCO)
 if(s<0||outer)downspout(q,w*.5-.14,.069,outer?5.67:6.153,trim,l,.18)
}
function garage(q,l,w,num,end){
 let width=min(w-.522,4.936),R=rng(33597+num)
 q.box(0,1.463,.043,w,2.667,.126,base,M.STUCCO)
 fittedGarage(q.sub(0,.099),l,width,tint(trim,R.b(.849,1.08)),2.259)
 q.box(0,2.669,.136,w-.043,.211,.431,cladding,M.CLAP)
 for(let side of pair){
  let size=side<0?1.559:2.214
  slider(q,l,side*w*.225,4.062,.088,size,1.412,side<0?2:3,trim,R.pick([.61,.168,-.657]),glass)
 }
 slider(q,l,.078,6.747,.09,w*(end?.408:.547),1.417,3,trim,R.pick([.482,-.514,.793]),glass)
 if(!l)return
 q.flat(0,.167,.297,w-.032,.467,sand,M.AGGREGATE)
 q.front(0,2.554,.36,.497,.189,shade,M.PLANK)
 sign(q,0,2.555,.368,.346,.153,String(num),cream,'Sans',651,3)
 let x=w*.5-.191
 sconce(q,x,2.157,.137,l)
 q.box(x,1.384,.173,.167,.279,.176,lead,M.METAL)
 q.box(x,1.387,.269,.138,.241,.055,granite,M.METAL)
 q.box(x,.713,.097,.046,1.199,.053,nickel,M.METAL)
 if(l===2)for(let j=0;j<4;j++)q.box(x,1.306+j*.054,.309,.091,.023,.012,trim,M.METAL)
 if(num%4===3){
  q.box(-x,1.479,.151,.17,.182,.277,ash,M.METAL)
  q.pole(-x,.143,.136,1.321,.027,nickel,M.METAL,.028,7)
  q.disk(-x,1.47,.297,.064,.064,sill,M.METAL,9)
  downspout(q,-x-.091,.191,end?7.599:7.737,trim,l,.122)
 }
}


function approach(f,l,w,s,num,compact){
 let v=s*(w*.239+.042),z=compact?1.935:2.341
 const D=compact?2.716:num>=511?2.708:2.936
 const width=compact?1.14:1.381
 let R=rng(720845+num)
 f.flat(0,.122,D*.49,w-.006,D+.081,soil,M.SOIL)
 // Very shallow turf berms rise towards each recessed entry.
 for(let k of pair){
  let a=k<0?-w*.5:v+width*.563,b=k<0?v-width*.563:w*.5
  let t=min(.868,.416+.109*(b-a)),x=(a+b)*.5
  let lean=unit(-f.v*t/D,1,f.u*t/D)
  f.b.quad(f.p(a,.143,D),f.p(b,.143,D),f.p(b,t,.092),f.p(a,t,.092),tint(gum,R.b(.771,1.12)),M.GRASS,lean)
  f.b.quad(f.p(a,.144,D),f.p(a,t,.085),f.p(a,.097,.091),f.p(a,.099,D),base,M.STONE)
  f.b.quad(f.p(b,.146,D),f.p(b,t,.081),f.p(b,.109,.087),f.p(b,.11,D),base,M.STONE)
  if(l){
   let n=ceil((b-a)/1.293)
   for(let j=0;j<n;j++){
    let u=a+(b-a)*(j+.5)/n
    let tc=R.pick([fir,bay,bay,fern,gum])
    bush(f,u,.364,.756,R.b(.584,.772),R.b(.829,num%4===1?1.316:1.198),tc,R,l,j%4===1&&num%4===1?plum:0)
   }
   if(num%4===3&&b-a>1.042){
    let z0=R.b(1.512,1.891)
    bush(f,x,.232,z0,min(.807,(b-a)*.412),R.b(.429,.817),R.pick([gum,lime,fern]),R,l,R.pick([straw,ruby,0,0]))
   }
   if(l===2)for(let j=0;j<(b-a)*1.721;j++)tuft(f,R.b(a,b),.167,R.b(D-.493,D+.026),R.b(.171,.379),R.b(.116,.223),R.pick([date,fern,lime]),R)
  }
 }
 let p=f.sub(v,z-.094)
 pave(p,width,D-z+.193,.146,concrete,M.AGGREGATE,1)
 if(l){
  for(let k of pair){
   let a=v+width*k*.536
   f.beam([a,.838,.393],[a,.159,D-.093],.168,.119,concrete,M.CONCRETE)
  }
  if(!compact&&num%3===0){
   let r=f.sub(v-s*.841,2.069)
   r.pole(0,0,.248,.449,.029,iron,M.METAL,.029,6)
   r.pole(0,0,.655,.115,.051,0xede0b3,M.GLOW,.097,7)
   r.pole(0,0,.767,.066,.144,iron,M.METAL,.023,8)
  }
 }
}
function buildRow(b,r,l,nav){
 let [id,x,z,a,d,U,addresses]=layouts.find(([key])=>key===r[0])
 let f=new Frame(b,x,z,a),n=addresses.length,compact=id===55906||id===55912
 const width=U[n-1]-U[1],mid=(U[1]+U[n-1])*.5
 let center=f.sub(mid,0)
 if(!nav){
  skin(center,0,-d*.5,width,d,.091,6.387,cladding,M.STUCCO)
  skin(center,0,-d*.771,width,d*.461,6.256,7.903,cladding,M.STUCCO)
  middleRoof(center,l,width,d,n-2,id)
  let rear=center.sub(0,-d,pi)
  rear.box(0,7.726,.198,width+.052,.174,.472,trim,M.PLANK)
  for(let s of pair){
   let outer=s<0?U[0]:U[n]
   let v=f.sub(outer,-d*.499,-s*h)
   sideWall(v,l,d,addresses[s<0?0:n-1],s)
  }
 }
 for(let i=0;i<n;i++){
  let num=addresses[i],w=U[i+1]-U[i],u=(U[i]+U[i+1])*.5
  let s=i===0?1:i===n-1?-1:num%4===3?1:-1
  let forward=id===55911&&!([541,547].includes(num))?.936:0
  let back=id===55912&&num>=537?.493:0
  let q=f.sub(u,forward),depth=d+forward+back
  if(nav){
   nav.rect(q,(.239*w+.042)*s,compact?.943:1.103,compact?1.249:1.458,compact?1.894:2.202,.029)
   if(forward)nav.rect(f,u,.455,w,forward,.029)
   if(back)nav.rect(f,u,-d-back*.501,w,back,.04)
   if(i===0||i===n-1){
    let p=f.sub(i===0?U[0]:U[n],-d*.493,(i===0?1:-1)*h)
    nav.rect(p,0,.414,d-.228,.831,.048)
   }
   continue
  }
  let outer=i===0||i===n-1
  if(outer){
   skin(q,0,-depth*.5,w-.013,depth,.091,5.489,cladding,M.STUCCO)
   gableEnd(q,l,w,depth,i?1:-1)
  }else{
   if(forward>0)skin(q,0,-.5*forward,w-.01,forward+.006,.086,6.224,cladding,M.STUCCO)
   if(back>0)skin(q,0,-d-.501*back,w-.012,back+.009,.089,7.835,cladding,M.STUCCO)
  }
  entry(q,l,num,w,s,compact)
  approach(q,l,w,s,num,compact)
  garage(q.sub(0,-depth-.024,pi),l,w,num,outer)
 }
}
function railings(q,l,w){
 const N=ceil(w/1.794)
 for(let j=0;j<=N;j++)q.box((j/N-.5)*w,.928,0,.069,1.529,.068,iron,M.METAL)
 q.box(0,.305,0,w,.046,.052,iron,M.METAL)
 q.box(0,1.567,0,w,.054,.069,iron,M.METAL)
 const n=ceil(w/(l===2?.144:.224))
 for(let i=0;i<n;i++)q.box(w*((i+.5)/n-.5),.932,.024,.028,1.394,.025,iron,M.METAL)
}
function pool(q,l){
 // The pool is just west of 531. Its shallow rounded stair is inset
 // against the right edge. The surrounding fence meets the side walls.
 q.flat(0,.145,.211,8.874,9.784,concrete,M.AGGREGATE)
 let center=q.p(-.926,.178,0)
 let R=rng(91841)
 function outline(i,w,h){
  let a=i*pi/24,s=sin(a),c=cos(a)
  return q.p(-.746+Math.sign(c)*(abs(c)**.663)*(2.781+w)+.564*max(0,c)**6+.157*s,h,Math.sign(s)*(abs(s)**.673)*(2.591+w)+.15*c)
 }
 for(let i=0;i<48;i++){
  let A=outline(i,0,.178),B=outline(i+1,0,.178)
  q.b.tri(center,B,A,water,M.GLASS,[0,1,0])
  q.b.quad(A,B,outline(i+1,.007,.237),outline(i,.007,.237),0xa5c6be,M.TILE)
  q.b.quad(outline(i,.014,.236),outline(i+1,.014,.236),outline(i+1,.226,.236),outline(i,.226,.236),tint(cream,R.b(.894,1.013)),M.TRAVERTINE)
  q.b.quad(outline(i,.226,.236),outline(i+1,.226,.236),outline(i+1,.226,.138),outline(i,.226,.138),ash,M.CONCRETE)
 }
 for(let s of pair)railings(q.sub(0,s*4.397),l,8.841)
 if(!l)return
 // A small gate, depth tiles, paired rails and the white drain covers
 // stand out clearly from both the side gardens and the central walk.
 for(let x of [-.094,1.209])q.box(x,.967,4.418,.074,1.639,.079,lead,M.METAL)
 q.box(-.062,1.479,4.469,.152,.161,.098,0x756b55,M.METAL)
 q.box(-.835,1.184,4.483,1.064,.484,.047,trim,M.PLANK)
 q.front(-.836,1.332,4.512,.983,.123,0x873626)
 sign(q,-.833,1.325,4.529,.764,.092,'NOTICE',cream,'Sans',747,2)
 sign(q,-.833,1.164,4.527,.846,.081,'SWIMMING POOL',iron,'Sans',694,3)
 for(let j=0;j<3;j++)q.front(-.836,1.064-j*.032,4.522,.627-.089*j,.015,lead)
 for(let s of pair){
  let p=q.sub(2.581,s*.37)
  p.pipe([.142,.225,0],[.079,.948,0],.034,nickel,M.CHROME,.033,7)
  p.pipe([.079,.948,0],[-.221,.961,0],.034,nickel,M.CHROME,.033,7)
  p.pipe([-.221,.961,0],[-.395,.653,0],.034,nickel,M.CHROME,.033,7)
  p.pipe([-.395,.653,0],[-.425,.163,0],.034,nickel,M.CHROME,.033,7)
  q.flat(-.809,.242,2.703*s,.317,.119,water,M.TILE)
  q.pole(2.904,s*1.941,.147,.015,.135,trim,M.METAL,.135,11)
 }
 for(let [x,z,a]of [[-2.638,3.486,.49],[-1.517,3.544,.31],[2.612,-2.939,-1.404]])chair(q.sub(x,z,a,.147),l,pale)
 for(let [x,z]of [[-3.839,3.802],[2.927,3.88],[3.695,-3.561]])pots(q,x,z,R,l,1.461,R.pick([ruby,date,0]),.173)
 let p=q.sub(3.164,2.73)
 p.pole(0,0,.142,.761,.058,lead,M.METAL)
 p.pole(0,0,.884,.066,.568,pale,M.PLANK,.565,11)
 p.pole(0,0,.947,1.391,.031,shade,M.PLANK)
 for(let i=0;i<9;i++){
  let angle=2*pi/9
  let tip=(j,y)=>p.p(1.153*cos(j*angle),y,1.153*sin(j*angle))
  let A=p.p(0,2.433,0),B=tip(i,1.984),C=tip(i+1,1.984)
  p.b.tri(A,B,C,i%2?0xc3b194:0x8c6041,M.FABRIC)
  p.b.quad(B,C,tip(i+1,1.868),tip(i,1.868),i%2?0xc3b194:0x8c6041,M.FABRIC)
 }
}
function courtGarden(q,l,nav){
 if(nav){
  nav.rect(q,558.871,531.401,8.72,8.94,.038)
  for(let s of pair)for(let k of pair)nav.rect(q,558.231+1.286*s,538.878+1.798*k,.136,1.926,.023)
  nav.rect(q,555.447,544.828,1.422,6.484,.047)
  nav.rect(q,560.314,542.587,1.399,2.748,.043)
  nav.rect(q,555.842,550.729,1.797,2.69,.043)
  nav.rect(q,559.863,551.625,1.519,3.819,.052)
  nav.rect(q,555.624,537.308,1.119,1.376,.042)
  nav.rect(q,560.814,540.531,1.773,1.296,.043)
  return
 }
 pool(q.sub(558.871,531.4),l)
 let R=rng(9546613)
 // A narrow garden separates the two groups of facing garage doors.
 // Paved passage over the drive follows the grade of the sidewalk.
 pave(q.sub(558.187,535.848),2.317,18.869,.154,sand,M.AGGREGATE,13)
 pave(q.sub(558.93,521.966),2.341,5.092,.146,sand,M.AGGREGATE,4)
 for(let s of pair){
  let p=q.sub(558.231+1.286*s,538.878,h*s)
  for(let k of pair){
   rail(p.sub(1.798*k,0),l,1.926,.132,1.102,lead,5)
   p.box(1.798*k,.194,.02,1.937,.214,.158,concrete,M.CONCRETE)
   if(l)for(let i of pair)p.box(1.798*k+i*.906,1.114,.047,.139,.197,.124,0xb3a882,M.METAL)
  }
 }
 for(let [x,z,w,d]of [[555.624,537.308,1.119,1.376],[560.814,540.531,1.773,1.296]]){
  q.box(x,.218,z,w,.162,d,concrete,M.CONCRETE)
  q.flat(x,.301,z,w-.143,d-.148,soil,M.SOIL)
 }
 if(!l)return
 for(let [x,z,w,d,t,c]of [[555.479,544.613,1.629,6.864,1.862,fir],[560.306,543.951,1.416,5.109,1.314,bay],[555.87,550.818,2.114,3.405,1.687,fern],[560.539,551.479,1.693,3.911,1.125,bay],[555.617,537.242,.908,1.283,.614,gum],[560.723,540.427,1.419,1.141,.81,fern]]){
  border(q.sub(x,z,h),l,d,w,t,c,R.pick([straw,plum,0,0,0]),R()*31937,true)
 }
 for(let i=0;i<13;i++){
  let x=R.pick([556.792,559.502])+R.b(-.215,.306)
  tuft(q,x,.168,R.b(542.151,553.068),R.b(.271,.622),R.b(.187,.443),R.pick([fern,date,lime]),R)
 }
 q.box(555.497,.691,549.568,.791,1.081,.637,0x65735f,M.METAL)
 q.box(555.494,1.311,549.564,.853,.167,.711,0x475240,M.METAL)
}


function driveSurfaces(q,l,nav,id){
 if(id===55911){
  if(!nav)q.flat(595.237,.144,508.804,4.387,28.207,granite,M.ROAD)
  return
 }
 let west=id===55906
 let bins=(west?[[533.167,536.682],[549.198,536.617]]:[[579.609,536.448],[592.37,536.259]])
 if(nav){
  if(west)nav.rect(q,522.314,534.913,2.619,.18,.038)
  if(west)nav.rect(q,522.187,542.947,2.561,.192,.037)
  for(let [x,z]of bins)nav.rect(q,x,z,1.158,.441,.018)
  return
 }
 // Level garage lanes at walk height. The low coping either side of
 // the Cowper throat rises towards the gables.
 if(west){
 q.flat(538.887,.148,538.697,36.627,5.689,granite,M.ROAD)
 q.flat(522.135,.151,538.901,3.371,7.841,granite,M.ROAD)
 q.flat(520.369,.153,538.869,1.787,6.732,concrete,M.AGGREGATE)
 for(let s of pair){
  let g=q.sub(522.246,538.909+s*4.017)
  g.beam([-1.273,.226,0],[1.49,.721,0],.158,.232,sand,M.AGGREGATE)
  g.box(.378,.253,0,1.856,.318,.219,base,M.CONCRETE)
  g.box(1.003,.411,0,.613,.322,.217,base,M.CONCRETE)
 }
 }else{
  q.flat(578.575,.149,538.732,37.836,5.933,granite,M.ROAD)
  q.flat(594.268,.143,538.742,5.98,8.183,granite,M.ROAD)
 }
 if(!l)return
 for(let [x,z]of bins){
  cart(q.sub(x-.283,z,h-.037),l,0x424348)
  cart(q.sub(x+.296,z,h+.048),l,0x386349)
 }
 for(let [x,z]of [[524.146,538.453],[540.633,539.173],[554.363,538.436],[563.661,538.777],[577.741,539.114],[593.228,539.137]]){
  if((x<558.15)!==west)continue
  let p=q.sub(x,z)
  p.flat(0,.154,0,.641,.542,nickel,M.METAL)
  p.flat(0,.157,0,.537,.446,dark,M.METAL)
  for(let i=0;i<9;i++)p.flat(-.243+.061*i,.16,0,.03,.411,lead,M.METAL)
 }
 for(let x of west?[522.627,535.123,549.991]:[571.439,584.339]){
  q.flat(x,.151,538.069,.041,4.52,lead,M.ROAD)
 }
}
function northPaths(q,l,nav,id){
 if(nav)return
 let R=rng(5351)
 // The openings to the north courtyard pass between three of the
 // surveyed maples. Keep a clear band around the rear of 837 Cowper.
 if(id===55906)q.flat(539.737,.137,523.157,37.963,1.136,concrete,M.AGGREGATE)
 if(id===55912)q.flat(577.263,.142,522.968,37.426,1.389,concrete,M.AGGREGATE)
 if(id===55911)q.flat(577.819,.136,509.958,1.573,25.716,sand,M.AGGREGATE)
 for(let u of id===55906?[548.022]:id===55912?[568.92,582.782]:[])q.flat(u,.144,523.328,.036,.938,shale,M.CONCRETE)
 if(!l)return
 for(let [x,z,w,d,c]of [[524.107,522.075,3.912,1.074,fern],[535.552,521.793,5.753,.762,bay],[556.706,522.127,3.042,.749,gum],[569.613,521.294,8.366,1.803,fir],[592.72,521.629,3.454,.733,fern],[572.91,510.992,6.414,1.139,fern]]){
  if(id!==(x<558?55906:x===572.91?55911:55912))continue
  border(q.sub(x,z,x===572.91?h:0),l,w,d,R.b(.876,1.612),c,R.pick([0,straw,0]),x*811)
 }
 if(id!==55911)return
 for(let i=0;i<4;i++){
  let z=i*5.306+501.462
  border(q.sub(576.247,z,h),l,4.849,1.054,R.b(.461,1.358),R.pick([bay,fir,gum]),i===1?plum:0,z*61)
  let p=q.sub(576.927,z)
  p.pole(0,0,.143,.731,.043,iron,M.METAL,.041,7)
  p.pole(0,0,.847,.136,.086,0xffdeaf,M.GLOW,.083,7)
  p.pole(0,0,.983,.034,.099,iron,M.METAL,.031,7)
 }
 q.box(576.746,.669,508.249,.629,1.044,1.287,0x65715d,M.METAL)
 for(let i=0;i<7;i++)q.box(577.08,.781+i*.047,508.243,.027,.024,1.226,0x505944,M.METAL)
}
function channingGroup(b,r,l,nav){
 let q=new Frame(b)
 buildRow(b,r,l,nav)
 if(r[0]===55906)courtGarden(q,l,nav)
 if(r[0]===55906||r[0]===55912||r[0]===55911){
  // Share terrain only within the same streaming cell as the elevation
  // it serves. Bound the long hardscape strips to their respective row.
  driveSurfaces(q,l,nav,r[0])
  northPaths(q,l,nav,r[0])
 }
}
export const channingRow=Object.fromEntries(layouts.map(([id])=>[id,channingGroup]))
