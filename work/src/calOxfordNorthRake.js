// The tall rake above Oxford belongs to a separate two-storey
// building. The broad plane behind falls only 0.27 m towards the rear.
import {M,pi,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {downpipe} from './calAshMasonry.js'
import {solids} from './calAshPlan.js'
import {sign} from './atlas.js'
import {sash,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'

const w=18.957,d=15.349,metal=0x77533e,fascia=0xe4d1b1,roof=0x954c36,
 plaster=0xddc39b,cocoa=0x9b5743,frame=0xf2ede0,green=0x385648,cream=0xf2e3cc
export const rakeFrame=f=>f.sub(-257.723,-319.061,.0043)
export function rakeRoof(q,l){
 const h=(x,z)=>5.891+z*.0178+x*.0026
 const height=(x,z)=>6.515-1.466*z
 facet(q,[-.155,-d-.079,w+.16,-d-.079,w+.16,-.071,-.155,-.071],
  h,0x8c8679,M.ROOF,.159,fascia)
 for(let x of [-.118,w+.123])
  q.beam([x,h(x,-d)-.066,-d-.15],[x,h(x,-.119)-.058,-.119],.218,.143,fascia,M.PLANK)
 q.box(w*.5,5.533,-d-.052,w+.382,.211,.171,metal,M.PLANK)
 const p=[-.173,.788,w+.163,.788,w+.163,-.276,-.173,-.276]
 facet(q,p,height,0x773a2c,M.SHAKE,.138,metal)
 clay(q,l,height)
 q.box(w*.5,5.274,.773,w+.45,.184,.125,metal,M.PLANK)
 q.box(w*.5,6.882,-.279,w+.425,.083,.19,metal,M.METAL)
 q.box(w*.5,6.337,-.261,w+.328,1.079,.112,metal,M.PLANK,3)
 // Triangular end boards close the gap to the gently pitched cap.
 for(let s of [-1,1]){
  const x=s<0?-.164:w+.163,r=q.sub(x,0,-s*pi/2)
  const end=[r.p(-.769*s,5.332,0),r.p(.267*s,5.331,0),r.p(.267*s,6.859,0)]
  if(s<0)end.reverse()
  r.b.tri(...end,fascia,M.PLANK)
  q.beam([x,5.301,.786],[x,6.851,-.274],.159,.127,metal,M.PLANK)
  downpipe(q.sub(0,-d+.143,pi),l,s<0?-.297:-14.461,5.646,.087,0x968e82)
 }
 if(!l)return
 for(let [x,z]of [[4.511,-7.901],[6.162,-7.916],[11.218,-7.837],[13.782,-7.865]]){
  const p=q.sub(x,z,0,h(x,z))
  p.box(0,.297,0,.921,.638,.831,0x958d7d,M.METAL,31)
  p.box(0,.629,0,.968,.064,.927,0xd2c9bb,M.METAL)
  if(l===2)for(let s of [-1,1])p.sub(0,0,s*pi/2).front(0,.343,.479,.635,.422,0x646360,M.BLINDS)
 }
 for(let [x,z]of [[11.631,-8.669],[13.603,-7.655],[7.132,-5.324],[5.855,-10.697],[12.903,-12.192]])
  stovepipe(q,l,x,z,h(x,z),.476,0x817565,true)
}
// Recess the rear delivery threshold beneath the roof's lower edge.
// Side walls use the surveyed fall rather than a second rim at the
// same height as the sloping cap.
function bearings(q,l,c=plaster){
 const D=d-.283
 const ends=[q.sub(.174,0,pi/2),q.sub(w-.169,0,-pi/2)]
 for(let side of [-1,1]){
  const r=ends[side<0?0:1]
  const s=-side
  const P=[r.p(s*-D,.04,0),r.p(s*-.241,.04,0),r.p(s*-.241,5.881,0),r.p(s*-D,5.611,0)]
  if(side>0)P.reverse()
  r.b.quad(...P,c,M.STUCCO)
  r.box(-s*(D+.176)*.5,.288,.032,D-.183,.518,.091,0xa39987,M.STUCCO,29)
  r.box(-s*(D+.154)*.5,3.037,.019,D-.116,.129,.091,fascia,M.CONCRETE,29)
  if(l)r.box(-s*(D-.044),2.887,.067,.139,5.245,.16,fascia,M.CONCRETE,29)
 }
 const b=q.sub(0,-D,pi)
 b.box(-w/2,4.122,-.083,w-.343,3.012,.166,c,M.STUCCO,39)
 b.box(-7.427,1.345,-.083,14.531,2.591,.167,cocoa,M.BRICK,7)
 b.box(-7.427,.292,.023,14.553,.358,.073,0xafa18b,M.STUCCO,29)
 b.box(-18.644,1.347,-.089,.337,2.617,.177,cocoa,M.BRICK,15)
 for(let x of [1.141,3.103,6.126,8.057,11.679,13.467,16.644]){
  sash(b,l,-x,4.144,x>15?2.349:1.357,1.396,2,x>8?.171:.624,frame)
  if(x<11.487&&x!==6.126)sash(b,l,-x,1.622,1.337,1.441,2,.352,frame)
 }
 cottageDoor(b,l,-5.052,.178,green,1.003,frame)
 cottageDoor(b,l,-11.749,.178,green,1.139,frame)
 for(let s of [-1,1]){
  const a=ends[s<0?0:1]
  for(let z of [2.939,5.983,8.127,11.332,13.497]){
   sash(a,l,z*s,4.083,1.471,1.332,2,.591,frame)
   if(s<0)sash(a,l,z*s,1.562,1.333,1.255,2,.216,frame)
  }
 }
}
function clay(q,l,h){
 // Seven shallow shingle courses overlap the slant. Every second
 // joint is offset to break the vertical seams below the coping.
 for(let i=0;i<7;i++){
  const z=.783-i*.151,Z=z-.138
  const p=[-.167,z,w+.151,z,w+.151,Z,-.167,Z]
  facet(q,p,(x,t)=>h(x,t)+.016+(t-Z)*.176,tint(roof,[1.13,1.069,.984][i%3]),M.SHAKE)
  if(l)q.box(w*.5,h(0,z)+.014,z,w+.297,.047,.037,0x7a3c29,M.PLANK,49)
  if(l===2)for(let x=.732+(i%2)*.613;x<w;x+=1.273)
   q.beam([x,h(x,z)+.037,z],[x,h(x,Z)+.021,Z],.011,.012,0x6d352b,M.PLANK)
 }
 q.box(9.471,5.242,.227,19.158,.069,.992,fascia,M.STUCCO,47)
}
function casement(q,l,x,y,w,split,drop,h=1.511){
 const p=q.sub(x,.046,0,y),div=split?.056:0
 p.box(0,0,.011,w+.109,h+.107,.101,0x705f56,M.PLANK,29)
 const W=w-.043,H=h-.047
 p.front(0,-drop*H/2,.067,W,H*(1-drop),drop<.24?0x324253:0x4c555a,M.WINDOW)
 p.front(0,H*(1-drop)/2,.069,W,H*drop,0x92958d,M.BLINDS)
 for(let side of [-1,1]){
  p.box(side*(w-.011)/2,0,.064,.063,h+.043,.051,frame,M.METAL,13)
  p.box(0,side*h/2,.067,w+.055,.058,.053,frame,M.METAL,61)
 }
 if(split)p.box(0,0,.069,div,h,.061,frame,M.METAL,13)
 if(l)p.box(0,-h/2-.057,.072,w+.133,.089,.158,0xe0cfc2,M.PLANK,61)
}
function pair(q,l,x,n){
 const p=q.sub(x,.034)
 for(let i=0;i<n;i++){
  const a=p.sub((i-(n-1)*.5)*.941,.009)
  a.box(0,1.292,.018,1.051,2.304,.093,0x473834,M.METAL,29)
  a.front(0,1.303,.074,.919,2.153,green,M.PLANK)
  if(!l)continue
  for(let s of [-1,1]){
   a.front(.211*s,.802,.079,.349,.822,0x29493a,M.PLANK)
   a.front(.211*s,.807,.084,.313,.775,0x466554,M.PLANK)
  }
  const u=i===1||n===1?-.372:.372
  a.box(u,1.256,.092,.071,.277,.031,0xbca167,M.METAL,29)
  a.ball(u,1.315,.139,.031,0xe7d6ab,M.CHROME,.036,.041,7)
  a.pipe([u,1.242,.158],[u-.117*Math.sign(u),1.25,.17],.017,0xb5aa96,M.CHROME,.023,6)
 }
 p.box(0,.179,.111,n*.961+.121,.08,.395,0xba856b,M.BRICK,31)
 if(n===2){
  sign(p,0,2.764,.031,.593,.227,'560',cream,'Serif',657,3)
  if(l){
   p.box(1.055,2.717,.092,.232,.081,.256,metal,M.METAL)
   p.box(1.055,2.67,.135,.132,.037,.112,cream,M.GLOW,47)
  }
 }
}
function passage(q,l){
 // The eastern bay is open the full depth of the building.
 q.box(16.582,2.704,-7.607,4.062,.167,14.959,0x988675,M.STUCCO,47)
 q.box(18.681,1.339,-7.647,.221,2.62,14.846,0xb3967c,M.STUCCO,13)
 q.box(14.447,1.342,-7.676,.495,2.63,14.763,0xbfaa89,M.STUCCO,5)
 for(let x of [14.479,18.642])q.box(x,1.364,-.397,.351,2.666,.912,cocoa,M.BRICK,15)
 q.box(16.603,2.749,-.493,3.984,.363,.287,plaster,M.STUCCO,47)
 q.box(16.609,2.731,-.327,2.719,.215,.078,0x594333,M.PLANK)
 sign(q,16.612,2.738,-.281,1.331,.16,'PARKING',cream,'Narrow',648,2)
 if(!l)return
 for(let z of [-2.152,-5.583,-9.347,-13.56]){
  q.box(16.628,2.542,z,.704,.051,.243,0x756b5b,M.METAL,47)
  q.box(16.628,2.509,z,.632,.033,.176,0xffe9c5,M.GLOW,47)
 }
 for(let [x,z] of [[14.837,-7.592],[18.506,-7.629]])
  q.box(x,.311,z,.068,.229,14.539,0x857567,M.CONCRETE,29)
 if(l===2){
  q.pipe([14.842,2.466,-.906],[14.842,2.466,-14.896],.044,0x796a54,M.METAL,.039,5)
  q.box(18.523,1.361,-1.18,.132,.563,.304,metal,M.METAL)
  q.box(18.419,1.345,-1.18,.103,.389,.284,0xa5a494,M.METAL)
 }
}
function street(q,l){
 const p=q.sub(0,-1.262)
 q.box(7.263,1.502,-1.586,14.233,2.98,.648,cocoa,M.BRICK,13)
 q.box(.276,1.518,-.649,.222,3.047,1.312,cocoa,M.BRICK,15)
 q.box(14.311,1.478,-.748,.493,2.969,1.283,cocoa,M.BRICK,15)
 q.box(12.856,4.069,-1.352,2.625,3.524,.193,cocoa,M.BRICK,13)
 q.box(5.831,4.287,-.727,11.327,3.017,1.671,plaster,M.STUCCO,45)
 q.box(16.336,4.274,-.729,4.929,3.002,1.685,plaster,M.STUCCO,45)
 for(let [i,list] of [[0,[1.157,2.453,3.758,5.059]],[1,[7.214,8.487,9.777,11.042]]]){
  for(let [j,x]of list.entries()){
   casement(q.sub(0,.117),l,x,4.234,.923,j%2===1,.137+((i*3+j)%4)*.141)
   if(i||j!==3)casement(p,l,x,1.642,.917,j!==1,.122+j*.138)
  }
 }
 casement(p,l,12.806,4.067,1.904,false,.176,1.934)
 for(let x of [14.689,15.944,17.244])casement(q.sub(0,.124),l,x,4.172,.971,true,.016)
 pair(p,l,5.186,1)
 pair(p,l,12.863,2)
 if(!l)return
 for(let x of [1.822,4.194,7.823,10.982])p.box(x,2.703,.309,.274,.048,.234,tint(frame,.842),M.METAL)
 for(let x of [5.151,12.868]){
  p.box(x,.163,.632,.77,.024,.475,0x634632,M.MATTE,31)
  p.box(x-.913,1.246,.113,.211,.109,.247,0x77746c,M.METAL,29)
 }
}
export function office(q,l,g){
 if(g){
  solids(g,q,[[.166,14.662,-15.082,-1.212],[.165,.389,-1.37,.013],
    [14.08,14.692,-1.266,.065],[18.544,18.807,-15.054,.053]])
  return
 }
 rakeRoof(q,l)
 bearings(q,l)
 street(q,l)
 passage(q,l)
}
