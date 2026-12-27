// The Tall Tree block at Homer. Set out from the joint site plan for
// 260 Homer & 819 Ramona. See references/commerce.md. Origins on the
// actual street walls, each frame's positive Z points to the pavement.
import {Frame,segment,bounds,inside} from './mesh.js'
import {M,pi,cos,sin,min,max,rng,round,ceil,tint,hypot} from './palette.js'
import {glazing,entry,glass,room,counter,tablet} from './display.js'
import {pane,silver,iron,paper} from './millwork.js'
import {wall,openings,letters} from './eastMasonry.js'
import {chair} from './props.js'
import {tuft,bush} from './garden.js'

const ivory=0xe8dfca,travertine=0xdbcab1,clay=0xcb8760,sand=0xd9b88d,ash=0xaa9884,
 white=0xf2eee1,coal=0x252a29,teak=0x905e39,bronze=0x565047,ironBlue=0x374145
const F=.154,Y=8.386,K=12.117
const X=95.245,Z=433.226,T=455.262,S=115.702
const R=127.365,B=431.958,U=132.414,H=451.786
const jarHomer=[4.199,7.446,10.852,13.963,17.076]
const jarRamona=[3.972,7.265,10.476,13.687,16.814,20.918]
const homer=b=>new Frame(b,S,Z,pi)
const ramona=b=>new Frame(b,X,Z,pi/2)
const ew=(b,x,z,u,v)=>segment(b,x,z,u,v).sub(-hypot(u-x,v-z)/2,0)
const aPlan=[
 X,Z,X,T,94.584,T,94.584,460.972,100.149,460.972,100.149,460.551,
 106.087,460.551,106.087,462.203,112.752,462.203,112.752,460.647,
 127.264,460.647,127.264,466.318,140.781,466.318,140.781,464.841,
 154.173,464.841,154.173,465.89,159.368,465.89,159.368,461.905,
 157.977,461.905,157.977,455.23,157.073,455.23,157.073,442.472,
 156.741,442.472,156.741,437.644,152.187,437.644,152.187,441.78,
 147.088,441.78,147.088,442.674,U,442.674,U,H,
 R,H,R,451.424,S,451.424,S,Z
]
const upper=[
 99.342,437.514,99.342,451.372,104.527,451.372,104.527,453.172,
 108.933,453.172,108.933,458.487,118.948,458.487,118.948,456.714,
 124.064,456.714,124.064,460.881,129.335,460.881,129.335,456.926,
 133.122,456.926,133.122,457.91,138.084,457.91,138.084,459.262,
 148.777,459.262,148.777,457.945,154.784,457.945,154.784,455.174,
 156.547,455.174,156.547,440.139,151.936,440.139,151.936,443.283,
 133.098,443.283,133.098,451.742,S,451.742,S,437.514
]
const southFlats=[112.752,460.647,112.752,472.886,124.277,472.886,124.277,460.647]
// The two arcs are the inside edges of the pedestrian court on A1.01.
// Occupied soil takes the place of inferred individual shrubs here.
function arc(x,z,r,angle,sign){
 let p=[]
 for(let j=0;j<=18;j++){
  const a=angle+sign*j*pi/36
  p.push(x+r*cos(a),z+r*sin(a))
 }
 return p
}
const court=[
 [132.476,437.831,136.176,437.831,136.176,438.387,...arc(143.642,434.836,3.551,pi/2,-1),
  147.193,432.184,150.516,432.184,150.516,437.928,147.193,437.928,147.193,441.672,132.476,441.672],
 [150.516,432.184,155.394,432.184,...arc(155.394,439.034,4.789,-pi/2,1),
  161.116,439.034,161.116,446.897,157.136,446.897,157.136,442.217,156.782,442.217,156.782,437.608,151.014,437.608,151.014,437.928,150.516,437.928]
]
const urns=(b,fn)=>{
 for(let x of jarHomer)fn(homer(b),x)
 for(let x of jarRamona)fn(ramona(b),x)
}
// A1.01 has two adjacent benches across from the entry, one in
// the return, and street pairs near Bryant. Local +z
// points in the sitter's direction.
const seats=[
 [137.646,437.406,pi],[141.214,437.433,pi],[146.437,434.381,pi/2],
 [155.774,432.842,-pi/2],[157.465,433.557,-.962],
 [161.478,448.245,-pi/2],[161.478,450.382,-pi/2]
]
function bench(q,l){
 const silvered=0xc59d66,core=0x9e7851
 for(let s of [-1,1]){
  const x=s*.838
  q.box(x,.344,.246,.068,.684,.072,core,M.PLANK)
  q.beam([x,.008,-.213],[x,.924,-.32],.073,.073,core,M.PLANK)
  q.box(x,.371,0,.079,.097,.579,core,M.PLANK)
  q.box(x,.678,-.011,.081,.05,.592,silvered,M.PLANK)
  if(l===2)for(let y of [.372,.636])q.disk(x,y,.284,.009,.009,bronze,M.METAL,6)
 }
 q.box(0,.916,-.318,1.761,.091,.075,silvered,M.PLANK)
 q.box(0,.477,-.255,1.695,.082,.073,silvered,M.PLANK)
 q.box(0,.381,.227,1.669,.066,.044,silvered,M.PLANK)
 for(let i=0;i<18;i++){
  const x=(i/17-.5)*1.502
  q.beam([x,.508,-.259],[x,.881,-.314],.049,.039,tint(silvered,.962+.08*sin(i)),M.PLANK)
 }
 for(let i=0;i<7;i++)q.box(0,.431+.011*cos(i),.241-i*.074,1.608,.044,.065,tint(silvered,1+.072*sin(i)),M.PLANK)
 if(l===2){
  q.box(.234,.918,-.274,.176,.046,.006,0xbd9c61,M.CHROME)
  q.front(.234,.915,-.268,.131,.01,0x5c4d33,M.METAL)
 }
}
function rect(g,x,z,a,b){g.rect(new Frame(null,x,z),(a-x)/2,(b-z)/2,a-x,b-z,.064)}
export function homerWalls(g){
 g.poly(aPlan,.069)
 g.poly(southFlats,.067)
 rect(g,S,B,R,451.424)
 for(let p of court)g.poly(p,.056)
 for(let [x,z,a]of seats)g.rect(new Frame(null,x,z,a),0,-.019,1.769,.576,.056)
 urns(null,(f,x)=>g.post(f,x,.557,.308))
 rect(g,134.946,436.801,136.973,437.326)
 for(let z of [436.915,441.589,446.114,450.485])rect(g,R,z-.34,R+.321,z+.34)
}
export function homerHeight(x,z){
 if(x<92.858||x>162.942||z<430.443||z>474.032||z>462.338&&x<111.713)return null
 return F
}

function loop(b,p,fn){
 for(let i=0;i<p.length;i+=2){
  const x=p[i],z=p[i+1],u=p[(i+2)%p.length],v=p[(i+3)%p.length]
  const w=hypot(u-x,v-z)
  fn(ew(b,x,z,u,v),w,x,z,u,v,i/2)
 }
}
function outline(q,x,w,b,t,d=.068,m=ironBlue){
 for(let s of [-1,1]){
  q.box(x+w*s/2,(b+t)/2,.015,d,t-b,d*1.257,m,M.METAL)
  q.box(x,s<0?b:t,.021,w+d,d,d*1.272,m,M.METAL)
 }
}
function jar(q,x,l){
 if(!l)return
 const v=q.sub(x,.557),R=rng(x+q.a)
 const c=R.pick([0x70ada6,0x60a394,0x62a6a7,0x7bb7ad])
 let profile=[[.156,.218],[.37,.287],[.652,.327],[.758,.315],[.822,.248],[.853,.249]]
 for(let i=0;i<profile.length-1;i++){
  const [b,w]=profile[i],[y,r]=profile[i+1]
  v.pole(0,0,b,y-b,w,tint(c,.92+i*.026),M.VINYL,r,l===2?16:8,false)
 }
 v.pole(0,0,.824,.032,.244,0x584639,M.SOIL)
 v.pole(0,0,.852,.031,.268,c,M.STAINED,.271,14,false)
 if(l===2){
  for(let i=0;i<21;i++){
   let a=2*pi*i/21,r=R.b(.208,.412),t=R.b(.967,1.342),k=R.pick([0x933b28,0xb0693c,0x785035,0x677042])
   let u=v.sub(0,0,a)
   u.b.quad(u.p(.082,.821,0),u.p(.148,.817,0),u.p(r,t,0),u.p(r-.018,t-.017,0),k,M.SHRUB)
   u.pipe([.103,.835,0],[r,t,0],.016,k,M.PLANK,.002,4)
  }
 }else tuft(v,0,.847,0,.631,.468,0xb5593f,R)
}

// Full-depth furnished office bays on the public ground floor. The split
// between the occupied strip and terrace glazing is visible across Ramona.
function room260(q,l,i,xDoor){
 const w=q.w,b=q.s,t=q.h
 const v=q.sub(0,0)
 const d=i===0?1.493:2.97
 room(v,w+.135,t+.197,d,0xd3c3ae,0xaeaba1,0xd7cebe,b-.019,.048)
 if(xDoor){
  entry(v,0,0,w,t,coal,l,'',true,2.564,b)
 }else{
  glazing(v,0,w,b,t,1,coal,l,0,2.53,.081,.712)
  for(let s of [-1,1])v.box(s*w*.319,1.317,.019,.061,2.383,.077,bronze,M.METAL)
  v.box(0,b+.106,.018,w,.207,.114,0x302f2c,M.METAL)
 }
 const back=v.sub(0,-d)
 back.box(0,2.998,.185,w-.23,.063,.117,0xf2dfbf,M.GLOW)
 if(!l)return
 const R=rng(i+v.x)
 if(xDoor){
  counter(back.sub(0,.728),w-.397,1.117,.582,teak,ivory,M.PLANK,F)
  tablet(back,-.309,.873,1.123,l,1)
  back.box(0,.173,2.455,w-.171,.027,.889,iron,M.FABRIC)
 }else if(i%3===0){
  back.box(0,.46,.568,w-.331,.442,.882,R.pick([0x8d3524,0xa78f76,0xb08e36]),M.FABRIC)
  back.box(0,.874,.241,w-.384,.513,.227,0xb38971,M.FABRIC)
  back.box(0,1.991,.077,1.194,.876,.057,0x594c39,M.PLANK)
  back.front(0,1.991,.113,1.092,.781,0xead9c5)
  for(let j=0;j<8;j++)back.disk(R.b(-.352,.344),R.b(1.837,2.182),.126+j*.007,R.b(.033,.154),R.b(.073,.17),R.pick([0x933c2c,0xab9a74,0x6b6f57,0x6b624e]))
 }else{
  back.box(0,.915,1.193,w-.361,.053,.867,ash,M.PLANK)
  for(let x of [-.728,.728])back.box(x,.514,1.2,.081,.812,.744,bronze,M.METAL)
  const s=i%2?1:-1
  chair(back.sub(s*.132,.538,.124*s,F),l,0x8a8d86)
  back.box(-s*.224,1.361,1.347,.69,.4,.043,coal,M.METAL)
  back.box(-s*.224,1.064,1.364,.093,.238,.044,bronze,M.METAL)
  back.box(-s*.224,.956,1.356,.3,.027,.142,iron,M.METAL)
  back.pole(s*.613,1.451,.942,.134,.08,0xe6ceaa,M.VINYL,.093)
  if(l===2){
   back.box(0,2.259,.224,w-.352,.069,.379,teak,M.PLANK)
   let v=R.b(-.741,-.344)
   for(let j=0;j<10&&v<w*.47-.275;j++){
    let h=R.b(.232,.367),e=R.b(.031,.094)
    back.box(v,2.292+h*.5,.187,e,h,.193,R.pick([0x8b5544,0x6f7c80,0x998961,0xb89f73,0x885939]),M.VINYL)
    v+=e+.008
   }
  }
 }
 if(i%2===0&&l===2){
  let z=i===0?1.197:d-.49
  back.pole(-.644,z,b,.588,.148,0xe1ccaa,M.STONE,.193)
  bush(back,-.644,b+.486,z,.365,.745,0x74804d,R,l)
 }
}

// Negative texture coordinate denotes coursed stone. The joints use
// fragment footprint coverage, so they continue around the recesses and
// attenuate smoothly with distance instead of breaking up into dots.
function veneer(q,first,style){
 const b=q.b
 for(let i=first;i<b.vi;i++)if(b.n[i*4+3]===M.LIMESTONE)b.v[i*5+3]=style?-73:-70
}
function rail(q,w,y,l){
 if(!l)return
 const k=ceil(w/1.512)
 for(let i=0;i<k;i++){
  const x=w*(i+.5)/k
  q.box(x,y+.164,.19,w/k-.012,.094,.096,ironBlue,M.METAL)
  glass(q,x,w/k-.01,y+.194,y+1.113,.196,.686)
  q.box(w*i/k,y+.664,.18,.016,1.009,.019,silver,M.METAL)
 }
 q.box(w*.5,y+1.104,.197,w,.027,.028,ironBlue,M.METAL)
}
function strip(q,l,width,homerSide){
 // Six windows in each course, narrow stone strips alternating with
 // strips wide enough to flower. Home office lobby windows run to grade.
 const centers=homerSide?[2.448,5.839,9.148,12.422,15.605,18.836]:[2.271,5.665,8.916,12.073,15.281,18.867]
 const w=homerSide?2.161:2.197
 for(let u of [0,1]){
  const cuts=centers.map((x,i)=>[x-w/2,x+w/2,u?5.01:F, u?7.246:3.193,u?.177:.259])
  const start=q.b.vi
  const bays=openings(q,width,u?4.164:0,u?Y-.127:4.164,0xe1d5c4,M.LIMESTONE,cuts)
  veneer(q,start,0)
  for(let [i,v]of bays.entries()){
   if(u){
    pane(v,0,w,v.s,v.h,1,ironBlue,M.WINDOW,l,0,6.574,.073,i%3?0xa6a5a0:0xb3b5b0)
    if(l)for(let s of [-1,1])v.box(s*w*.328,5.808,.049,.046,1.568,.078,ironBlue,M.METAL)
   }else room260(v,l,homerSide?5-i:i,homerSide&&i===3)
  }
 }
 q.box(width/2,Y-.078,.161,width+.28,.177,.534,bronze,M.METAL)
 q.box(width/2,Y+.014,.148,width+.35,.03,.622,0x777875,M.METAL)
 rail(q.sub(.902,-.327),width-1.74,Y,l)
 if(!l)return
 const R=rng(width)
 for(let i of (homerSide?[1,2,5]:[0,2,4,5])){
  const x=centers[i]
  // Keep the central entrance clear of groundcover.
  if(homerSide&&i===4)continue
  q.flat(x,.169,.532,w-.232,1.043,0x745b40,M.SOIL)
  for(let j=0;j<19;j++)tuft(q,x+R.b(-.951,.943),.178,R.b(.198,.914),.351,R.b(.37,.851),R.pick([0x6c7a3d,0x74823b,0x917742]),R)
 }
}

// Preserved facade of the 1931 Cardinal French Laundry, including
// clipped shoulders over the openings and bands of translucent glass.
const sage=0x657263,feldspar=0xb49780
function steel(q,w,b,t,n,k,l,clear=false){
 q.front(0,(b+t)/2,0,w,t-b,clear?0x475048:0x85877d,M.GLASS)
 outline(q,0,w,b,t,.043,sage)
 if(!l)return
 for(let j=1;j<n;j++){
  const x=w*(j/n-.5)
  q.box(x,(b+t)/2,.021,.026,t-b,.049,sage,M.METAL)
  if(l===2)q.front(x,(b+t)/2,.051,.011,t-b,0xb3bca6,M.METAL)
 }
 for(let i=1;i<k;i++)q.box(0,b+(t-b)*i/k,.029,w,i===k/2?.043:.025,.049,sage,M.METAL)
}
function laundryDoor(q,l,w,x=0,z=0,h=2.409){
 const v=q.sub(x,z)
 v.box(0,(h+F)*.5,0,w,h-F,.099,sage,M.PLANK)
 steel(v.sub(0,.054),w-.259,F+.244,h-.119,2,4,l,true)
 if(!l)return
 v.box(0,F+.143,.054,w-.217,.182,.029,0x748676,M.PLANK)
 v.ball(-w*.371,1.143,.141,.057,bronze,M.METAL,.063,.061,10)
 v.box(-w*.371,1.124,.086,.088,.171,.052,silver,M.STAINED)
}
function highCorners(q,w,y,d,l){
 for(let s of [-1,1]){
  q.b.tri(q.p(s*w*.5,y-.314,0),q.p(s*w*.5,y,0),q.p(s*(w/2-.243),y,0),white,M.STUCCO,[ -q.v,0,q.u ])
  q.b.quad(q.p(s*w/2,y-.314,0),q.p(s*(w/2-.243),y,0),q.p(s*(w/2-.243),y,-d),q.p(s*w/2,y-.314,-d),ivory,M.STUCCO)
  if(!l)continue
  for(let j=0;j<4;j++){
   let z=y-.337+j*.053,u=.132+.074*j
   q.box(s*(w/2-.008-j*.041),z,.031,u*.637,.053,.12+j*.011,white,M.STUCCO)
  }
 }
}
function skirting(q,l,w,x=0){
 q.box(x,.418,.018,w,.543,.076,feldspar,M.STONE)
 if(l!==2)return
 for(let i=1;i<7;i++)q.front(x,.153+i*.075,.061,w,.004,0xd8c1ad)
 let n=round(w/.083)
 for(let j=1;j<n;j++)q.front(x+(j/n-.5)*w,.417,.061,.004,.53,0xd8c1ad)
 q.box(x,.699,.049,w+.016,.032,.082,sage,M.METAL)
}
function laundry(b,l){
 const q=new Frame(b,R,B,pi),w=R-S,t=2.856,k=5.152
 const cuts=[
  [.298,1.279,F,t,.177],[1.715,4.682,F,t,.199],[5.141,6.59,F,t,.181],
  [7.026,8.038,F,t,.204],[8.527,11.243,F,t,.221]]
 const bays=openings(q,w,0,3.176,white,M.STUCCO,cuts)
 for(let [i,v]of bays.entries()){
  highCorners(q.sub((cuts[i][0]+cuts[i][1])*.5,0),v.w,t,cuts[i][4],l)
  if(i===4){
   v.front(0,1.504,0,v.w,2.718,0xe1dbcf,M.STUCCO)
   if(l)for(let j=0;j<46;j++)v.front(0,.192+j*.057,.012,v.w,.009,0xb3afa0,M.METAL)
   v.box(0,.193,.029,v.w,.079,.048,ash,M.METAL)
   q.box(9.884,2.856,.079,2.285,.086,.189,white,M.STUCCO)
  }else if(i===1){
   room(v,v.w+.137,2.956,2.58,ivory,0xbcb2a7,white,F)
   skirting(v,l,1.858,-.566)
   glass(v,-.562,1.847,.688,t,0,.617)
   v.box(.393,1.531,-.236,.135,2.810,.767,white,M.STUCCO)
   v.flat(.962,.172,-.199,1.164,.833,0xd6d3c5,M.STONE)
   laundryDoor(v,l,1.023,.968,-.597)
   steel(v.sub(.968,-.596),1.07,2.407,t,2,1,l)
   if(l){
    v.box(-.586,2.699,-1.146,.996,.043,.109,0xf5e3c4,M.GLOW)
    v.box(-.472,.889,-1.633,1.833,.086,.861,0x9d7952,M.PLANK)
    for(let x of [-1.196,.236])v.box(x,.488,-1.654,.146,.801,.71,0x51463b,M.PLANK)
    chair(v.sub(-.721,-2.165,.236,F),l,0xb5894b)
    tablet(v,-.214,-1.485,.942,l)
   }
  }else if(i===2){
   steel(v,v.w,.678,t,4,4,l)
   skirting(v,l,v.w)
  }else{
   steel(v,v.w,2.376,t,2,1,l)
   laundryDoor(v,l,v.w,0,.017,2.395)
   if(l){
    v.box(0,2.618,.072,v.w-.07,.042,.084,sage,M.METAL)
    for(let s of [-1,1])v.beam([0,2.42,.082],[s*.395,2.814,.082],.039,.052,sage,M.PLANK)
   }
  }
 }
 const lights=openings(q,w,3.176,k,white,M.STUCCO,
  [[.295,4.375,3.294,4.524,.157],[4.746,7.193,3.294,4.524,.157],[7.568,11.339,3.294,4.524,.157]])
 for(let [i,v]of lights.entries())steel(v,v.w,v.s,v.h,i===1?6:10,2,l)
 for(let [y,d]of [[4.976,.172],[5.017,.213],[5.103,.267]])q.box(w/2,y,.041,w+.048,.071,d,white,M.STUCCO)
 // Terracotta coping on the two street edges. The rest of the roof is flat.
 q.flat(w/2,4.969,-9.722,w,19.48,0xb6ac99,M.GRAVEL)
 for(let s of [-1,1]){
  const v=q.sub(s>0?w:0,s>0?0:B-H,-s*pi/2)
  if(s===-1){
   const width=H-B
   eastLaundry(v,width,l)
   v.box(width/2,5.107,.028,width,.094,.107,white,M.STUCCO)
  }else v.front(.641,2.574,0,1.298,5.148,white,M.STUCCO)
 }
 q.box(w*.5,k-.074,-.332,w,.193,.688,ivory,M.STUCCO)
 const R0=rng(1931)
 q.b.quad(q.p(0,k,.229),q.p(w,k,.229),q.p(w,k+.241,-.57),q.p(0,k+.241,-.57),clay,M.TILE)
 if(l)for(let i=0;i<=56;i++){
  const x=w*i/56
  q.pipe([x,k+.018,.253],[x,k+.262,-.571],.079,tint(clay,R0.b(.784,1.096)),M.STUCCO,.076,8,false)
  if(l===2)q.pipe([x,k+.027,.231],[x,k+.036,.192],.066,0x674632,M.STUCCO,.065,8)
 }
}

function lowRail(q,l,w,h,y=0,c=ironBlue){
 if(l===2){
  const k=ceil(w/.137)
  for(let i=0;i<=k;i++)q.box(i*w/k,y+h/2,0,i%9?.023:.04,h,.03,c,M.METAL)
 }
 for(let a of [y+.094,y+h])q.box(w/2,a,0,w,.054,.065,c,M.METAL)
}
function patioDoor(q,l,i){
 const w=q.w,b=q.s,t=q.h,y=t-.462
 room(q,w+.09,t+.072,2.909,0xcfc0a7,0xa08e75,ivory,b)
 entry(q,0,0,w,t,coal,l,'',w>1.689,y,b)
 if(!l)return
 const r=rng(q.x)
 q.box(.059,2.862,-1.148,1.311,.042,.172,0xffddb2,M.GLOW)
 q.box(-.974,1.476,-1.787,.113,2.581,1.567,0xdfceae,M.PLANK)
 q.box(0,b+.017,-.62,w-.123,.03,1.082,0x423733,M.FABRIC)
 q.pole(w*.223,-2.375,b,.543,.223,sand,M.STONE,.28)
 bush(q,w*.223,b+.382,-2.375,.321,1.234,0x60774c,r,l)
 if(i){
  letters(q,0,3.138,.114,.367,.142,'260',paper,'Sans',541,1)
  q.box(0,3.769,.582,w+.769,.109,1.593,ironBlue,M.METAL)
  for(let s of [-1,1])q.pipe([s*.984,3.784,1.277],[s*.984,4.597,.159],.024,bronze,M.METAL)
 }
}
function envelope(b,l){
 b.poly([aPlan],Y,0xcabfab,M.ROOF)
 b.poly([upper],K,0xc5b8a7,M.GRAVEL)
 const glassTower=(x,z,w,h,origin=false)=>{
  let q=new Frame(b,x,z),d=K-h
  q.box(0,h+(d-.114)*.5,0,w,d-.114,w,0x4b6370,M.GLASS)
  for(let s=0;s<4;s++){
   const u=q.sub(0,0,pi*s*.5).sub(0,w/2)
   u.box(0,h+.988,.032,w,.142,.066,ironBlue,M.METAL)
   u.box(0,K-.561,.023,w,.147,.097,coal,M.METAL)
   for(let i=0;i<4;i++){
    const j=(i/3-.5)*w
    u.box(j,(K+h)/2,.036,.116,d,.105,ironBlue,M.METAL)
   }
   if(l){
    for(let i of [-1,0,1])u.front(i*w/3,K-.237,.042,w/3-.143,.381,0x799094,M.GLASS)
    if(origin)u.box(0,K-.103,.142,w+.082,.165,.367,ironBlue,M.METAL)
   }
  }
  q.box(0,K+.015,0,w+.52,.226,w+.52,coal,M.METAL)
 }
 glassTower(97.374,458.142,4.755,Y,true)
 loop(b,aPlan,(q,w,x,z,u,v,i)=>{
  if(i===0){strip(q,l,w,false);return}
  if(i===aPlan.length/2-1){strip(q,l,w,true);return}
  if(x===S){
   wall(q,0,w,4.922,Y,ivory)
   q.box(w/2,Y-.046,.009,w,.144,.289,travertine,M.STONE)
   return
  }
  if(w<2.701||x===R&&u===R||z===451.424&&z===v){
   wall(q,0,w,0,Y,ivory)
   q.box(w/2,Y-.044,.039,w+.041,.138,.262,travertine,M.STONE)
   return
  }
  const tower=x===94.584||z===460.972&&v===z
  const patio=x>=U&&z<=442.68,corner=i>=22&&i<=24,shade=i===25
  const balcony=x>=147&&u>=147&&z!==v
  const n=tower?1:max(1,round((w-.376)/(shade?3.439:3.646)))
  const dx=(w-(corner?1.61:.613))/n
  const wt=tower?1.833:corner?min(3.356,dx-.135):min(2.132,dx*.614)
  const c=corner?0xe0be95:patio?0xe3d3b7:0xe9ddc9
  const rows=[0,1]
  for(let row of rows){
   const cuts=Array.from({length:n},(_,j)=>{
    let a=(j+.5-n*.5)*dx+w/2
    return [a-wt/2,a+wt/2,row?4.826:tower||shade&&j===0?F:.961,row?7.287:3.386,.183]
   })
   const first=b.vi
   const views=openings(q,w,row*4.113,row?Y:4.113,c,corner?M.LIMESTONE:M.STUCCO,cuts)
   if(corner)veneer(q,first,1)
   for(let [j,v]of views.entries()){
    let a=(j+.5-n*.5)*dx+w/2
    if(v.s===F)patioDoor(v,l,shade)
    else pane(v,0,v.w,v.s,v.h,corner?2:1,ironBlue,M.WINDOW,l,0,v.h-.564,.074,row?0xa09d98:0xb4aa94)
    if(l&&balcony&&!corner&&row){
     let t=q.sub(a-v.w*.5-.041,.292)
     lowRail(t,l,v.w+.082,1.011,4.742)
     t.box(v.w/2,4.749,-.115,v.w+.172,.087,.494,bronze,M.METAL)
     for(let s of [-1,1])t.box(v.w*.5+s*(v.w/2+.039),5.747,-.164,.042,.043,.331,ironBlue,M.METAL)
    }
   }
  }
  q.box(w/2,Y-.061,.045,w+.21,.193,.446,sand,M.STONE)
  q.box(w/2,Y+.064,.053,w+.25,.04,.485,ivory,M.LIMESTONE)
  if(corner){
   // A single projecting steel brow wraps two faces of the corner bay.
   if(i!==24){
    const over=i===23?.876:0
    q.box(w/2-over*.5,3.824,.379,w+over,.125,.988,ironBlue,M.METAL)
    q.box(w/2-over*.5,3.759,.859,w+over,.133,.081,coal,M.METAL)
    if(l)for(let t of [.716,w-.711])q.box(t,3.672,.448,.07,.162,.868,coal,M.METAL)
   }
   const first=b.vi
   for(let a of [.393,w-.393]){
    q.box(a,4.034,.038,.792,8.062,.19,0xe0c19a,M.LIMESTONE)
    q.box(a,.877,.081,.895,.105,.237,sand,M.LIMESTONE)
   }
   q.box(w*.5,.48,.017,w+.19,.68,.299,0xcabb9e,M.LIMESTONE)
   q.box(w/2,7.715,.054,w+.31,.115,.224,sand,M.LIMESTONE)
   for(let t of [7.627,7.795,8.102])q.box(w/2,t,.061,w+.319,.058,.257,0xdcc098,M.LIMESTONE)
   veneer(q,first,1)
   lowRail(q.sub(.485,.043),l,w-.97,.794,Y)
  }
 })
 loop(b,upper,(q,w,x,z,u,v,i)=>{
  const nw=x===99.342||z===437.514&&v===z
  const n=round((w-.874)/3.719),k=w/(n||1)
  const cuts=[]
  for(let j=0;j<n;j++){
   const width=nw&&(i===0?j===0:j===n-1)?k-.046:k*.506
   let center=k*(j+.5)
   cuts.push([center-width/2,center+width/2,8.976,11.246,.14])
  }
  const windows=openings(q,w,Y,K,ivory,M.STUCCO,cuts)
  for(let [j,o]of windows.entries()){
   pane(o,0,o.w,o.s,o.h,o.w>2.1?3:2,ironBlue,M.WINDOW,l,0,10.748,.055,0x928a7c)
   if(l&&nw){
    const a=k*(j+.5)
    q.box(a,11.319,.52,o.w+.481,.034,1.056,0xc2d3cd,M.GLASS)
    for(let s of [-1,1]){
     q.box(a+s*o.w*.429,11.285,.528,.048,.061,1.087,silver,M.METAL)
     q.pipe([a+s*o.w*.429,11.949,.011],[a+s*o.w*.429,11.342,.983],.016,silver,M.METAL)
    }
   }
  }
  q.box(w/2,K-.092,.083,w+.152,.238,.296,ivory,M.LIMESTONE)
  q.box(w/2,K-.269,.041,w+.091,.051,.157,bronze,M.METAL)
 })
 if(l){
  for(let [x,z,ct]of [[100.877,439.367,5],[135.78,445.877,7],[148.073,445.877,3]]){
   for(let j=0;j<ct;j++){
    let q=new Frame(b,x+j*(ct===5?2.431:1.674),z,0,K)
    q.box(0,.236,4.162,1.307,.428,8.308,silver,M.METAL)
    for(let k=0;k<5;k++)q.box(0,.488,.866+k*1.669,1.244,.072,1.638,0x394752,M.GLASS)
   }
  }
 }
}

function eastLaundry(q,w,l){
 const centers=[448.346,443.841,439.198,434.631]
 const openingsE=centers.map((z,j)=>{
  const x=H-z,rad=j>1?.926:.858
  return [x-rad,x+rad,j>1?F:.951,2.811,.18]
 })
 const sashes=openings(q,w,0,5.152,white,M.STUCCO,openingsE)
 for(let [i,v]of sashes.entries()){
  let x=H-centers[i]
  if(i>1){
   laundryDoor(v,l,v.w/2,-v.w/4,-.057,2.413)
   laundryDoor(v,l,v.w/2,v.w/4,-.057,2.413)
   steel(v,v.w,2.409,2.818,4,1,l)
  }else steel(v,v.w,v.s,v.h,4,3,l)
  if(!l)continue
  v.box(0,2.616,.951,2.075,.108,.082,ironBlue,M.METAL)
  v.b.quad(v.p(-1.036,2.663,.974),v.p(1.036,2.663,.974),
   v.p(1.036,2.918,.161),v.p(-1.036,2.918,.161),0xa09073,M.FABRIC)
  for(let a of [-.992,.992]){
   v.beam([a,2.893,.167],[a,2.604,.947],.066,.076,ironBlue,M.METAL)
   v.pipe([a,2.627,.881],[a,3.337,.184],.016,ironBlue,M.METAL)
  }
  v.box(0,2.914,.178,2.111,.08,.121,ironBlue,M.METAL)
  q.box(x,.323,.024,v.w+.112,.235,.104,ash,M.STONE)
 }
 const R0=rng(443.8)
 if(l)for(let z of [436.915,441.589,446.114,450.485]){
  const v=q.sub(H-z,0)
  v.box(0,.321,.174,.611,.334,.313,0xa79b8c,M.STONE)
  for(let x of [-.319,0,.319])v.box(x,1.771,.211,.033,2.803,.04,coal,M.METAL)
  for(let x=0;x<10;x++)v.box(0,.477+x*.296,.221,.676,.028,.029,bronze,M.METAL)
  v.box(0,3.611,.071,.266,.611,.204,ivory,M.STUCCO)
  v.front(0,3.54,.179,.184,.414,0xf2d499,M.GLOW)
  for(let j=0;j<13;j++){
   const y=R0.b(.466,2.947)
   v.ball(R0.b(-.253,.253),y,R0.b(.198,.287),.061,R0.pick([0x8b8134,0x496135,0x7b663a]),M.SHRUB,.086,.064,6)
  }
 }
 q.box(w*.5,4.954,.047,w,.054,.123,ivory,M.STUCCO)
}
function homes(b,l){
 const y=7.731,dark=0x534331
 b.poly([southFlats],y,0xbcb2a4,M.ROOF)
 loop(b,southFlats,(q,w,x,z,u,v,i)=>{
  if(i===3)return
  const sd=i===1,dx=w/(sd?4:3)
  for(let story=0;story<2;story++){
   const slots=[]
   for(let j=0;j<(sd?4:3);j++){
    if(i===0&&j===0)continue
    const door=sd&&!story&&(j===1||j===2)
    let x=dx*(j+.5),s=door?.518:.782
    slots.push([x-s,x+s,story?4.653:door?F:1.031,story?6.648:2.788,.217])
   }
   const views=openings(q,w,3.659*story,story?y:3.659,0xd7b78f,M.STUCCO,slots)
   for(let v of views){
    if(v.s===F)laundryDoor(v,l,v.w)
    else pane(v,0,v.w,v.s,v.h,2,dark,M.BLINDS,l,0,v.h-.444,.063,0xa2927e)
    v.box(0,v.h+.13,.212,v.w+.226,.114,.352,ivory,M.STONE)
   }
  }
  q.box(w/2,7.656,.085,w+.165,.159,.381,ivory,M.STONE)
  q.box(w/2,3.737,.053,w+.091,.131,.209,0xad8a66,M.STONE)
 })
}
function bed(q,p,l,j){
 const r=rng(p[0]+p[1]),y=j?.278:.558,
       surface=0x8d5f46,loam=0x62412c,limestone=0xc7b297
 q.b.poly([p],y,surface,M.SOIL)
 loop(q.b,p,(f,w,x,z,u,v,i)=>{
  if(!j&&i===23||j&&i===p.length/2-1)return
  f.front(w/2,(F+y)*.5,0,w,y-F,limestone,M.LIMESTONE)
  f.box(w/2,y+.009,0,w+.008,.056,j?.115:.189,ivory,M.LIMESTONE)
  if(!l)return
  if(!j&&i>19&&i<=23){
   f.box(w/2,.387,.014,.203,.058,.032,bronze,M.METAL)
   f.front(w/2,.38,.033,.158,.026,0xf3dfb2,M.GLOW)
  }
 })
 if(!l)return
 const [x,z,a,b]=bounds(p)
 const size=(a-x)*(b-z)
 for(let i=0;i<size*1.562;i++){
  let u=r.b(x+.183,a-.174),v=r.b(z+.161,b-.197)
  if(!inside(u,v,p))continue
  const k=r.pick([0x727e48,0x817936,0x8a6b31,0x827036,0x828749,0x919048,0x88925b])
  q.flat(u,y+.002+i*.00004,v,.163,.134,loam,M.SOIL)
  if(l===2||i%3===1)tuft(q,u,y+.019,v,r.b(.102,.26),r.b(.108,.268),k,r)
 }
 const hedges=j?
  [[151.898,435.331,.697,.71],[153.379,436.078,.748,.948],[155.609,436.901,.946,1.192],
   [157.736,439.544,.874,.99],[157.941,441.024,.796,.871],[158.03,443.643,1.127,1.068],
   [158.264,445.58,.828,1.402],[151.567,436.618,.719,.853],[158.558,444.208,.65,.641]]:
  [[145.832,437.996,1.013,1.084],[148.258,433.688,.733,.875],[148.671,435.74,.713,.774],
   [145.493,439.685,.777,.763],[142.15,440.148,.844,.984],[147.817,436.882,.619,.658],
   [132.911,440.933,.456,.461],[133.718,438.798,.541,.487],[140.165,439.184,.523,.617]]
 for(let [u,v,w,h]of hedges){
  const c=r.pick([0x7b692d,0x913925,0x853d31,0x914630,0x405437,0x566941,0x709048])
  bush(q,u,y+.009,v,w,h,c,r,l,j&&u>157?0xbb8064:0)
  if(l===2)for(let t=0;t<4;t++){
   let dx=r.b(-.26,.26),dz=r.b(-.27,.27)
   q.pipe([u+dx*.2,y,v+dz*.2],[u+dx,y+h*.693,v+dz],.025,0x735a3f,M.BARK,.012,5,false)
  }
 }
}
function courtyard(b,l){
 const f=new Frame(b)
 // Several different sidewalk surfaces meet here and at the church.
 const flat=(x,z,u,v,c,m=M.CONCRETE,y=F)=>f.flat((x+u)/2,y,(z+v)/2,u-x,v-z,c,m)
 flat(92.861,430.384,R,433.236,0xccc3b1)
 flat(92.861,433.236,X,460.734,0xd5cbbb)
 flat(R,430.384,162.914,431.997,0xcdc3b4)
 flat(R,431.997,U,H,0xab8273,M.HERRINGBONE)
 flat(U,431.997,162.914,442.848,0xd3c8b6,M.AGGREGATE)
 flat(156.787,442.848,162.914,466.344,0xcabca9,M.CONCRETE)
 flat(111.811,466.344,162.914,474.021,0xb4aa99)
 flat(124.168,460.621,127.341,466.344,0xb4aa99)
 flat(111.814,462.186,112.799,466.344,0xc5b8a3)
 flat(140.647,464.821,156.787,466.344,0xada390)
 for(let [i,p]of court.entries())bed(f,p,l,i)
 const p=new Frame(b,135.959,437.015,pi)
 p.box(0,.31,0,2.025,.328,.513,0x675446,M.STONE)
 p.box(0,.856,0,1.944,.804,.453,0xcbbaa0,M.LIMESTONE)
 p.box(0,1.265,0,2.03,.11,.529,0x84705b,M.STONE)
 p.front(-.365,.951,.24,1.012,.397,0x403d32,M.METAL)
 if(!l)return
 letters(p,.546,.952,.255,.647,.198,'260',bronze,'Sans',594,7)
 letters(p,.543,.724,.259,.624,.062,'HOMER',bronze,'Sans',571,4)
 for(let i=0;i<4;i++)p.front(-.371,1.068-.08*i,.25,.841,.013,0x8a8674,M.METAL)
 for(let [x,z,a]of seats)bench(new Frame(b,x,z,a,F),l)
 urns(b,(f,x)=>jar(f,x,l))
}
export function homer260(b,rec,l){
 courtyard(b,l)
 envelope(b,l)
 homes(b,l)
 laundry(b,l)
}

