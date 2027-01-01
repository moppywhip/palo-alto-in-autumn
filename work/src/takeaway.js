// Right hand. The cup and fingers share the wrist joint. In this rest
// frame positive X runs along the cup and Y points back to the drinker.
import {TAU,pi,cos,sin,mix,smooth,tint,blend} from './palette.js'
import {patch,thread,lineOf,bell,curve} from './tailor.js'
import {normal,sub} from './mesh.js'

export const cupCenter=.753,cupSide=-.049
export const rim=[.079,cupCenter+.0415-.843,cupSide]
/** @param {number} k @returns {import('../types/geometry.js').Point} */
export const lips=k=>k===38?[.1067,1.5504,0]:[.1024,1.5537,0]
/** @param {number} k */
export const hasCup=k=>k===38||k===39

/** @param {number} time @param {number} phase @param {boolean} [active] */
export function sipAt(time,phase,active=true){
 // Give each cup its own interval and speed. The wrist settles first,
 // then the lid tilts and the head comes back for a small swallow.
 const gap=14.109+3.055*sin(phase*3.49)
 const t=(time+phase*2.343)%gap*(1+.092*sin(phase))
 const near=active?smooth(.264,1.673,t)*(1-smooth(2.627,4.132,t)):0
 const tip=active?smooth(1.57,2.178,t)*(1-smooth(2.27,2.736,t)):0
 const glance=active?smooth(0,.526,t)*(1-smooth(1.234,1.738,t)):0
 const swallow=active?smooth(2.209,2.79,t)*(1-smooth(2.819,3.26,t)):0
 return {near,tip,glance,swallow}
}

/**
 * @param {ReturnType<typeof sipAt>} q @param {import('../types/geometry.js').Vector} mouth
 * @param {number} beat @param {boolean} sit
 */
export function cupWrist(q,mouth,beat,sit){
 const {near,tip}=q
 const hand=pi*.5+.194*near+.371*tip
 const az=-.41-.098*near+.032*beat
 const [dx,dy,dz]=rim,C=cos(az),S=sin(az)
 const offset=dx*cos(hand)-dy*sin(hand)
 const lift=dx*sin(hand)+dy*cos(hand)
 const swing=sin(pi*near)
 const x=mix((sit?.267:.213)+.0191*beat,mouth[0]-offset*C+dz*S,near)+.086*swing
 const y=mix((sit?.881:1.141)+.018*beat,mouth[1]-lift,near)
 const z=mix(.174+.019*beat,mouth[2]-offset*S-dz*C,near)+.029*swing
 return {hand,az,x,y,z}
}

const skin=76,paper=77
function hand(b,z,tone,fine){
 // The palm arches back from the sleeve. Four fingers wrap the front
 // and the thumb reaches across the rear of the cup.
 const palm=[
  [.738,0,-.001,.025,.004],[.747,-.001,.001,.035,.007],
  [.758,0,.003,.039,.011],[.779,.002,.003,.039,.014],
  [.796,.003,.001,.039,.017],[.825,.002,0,.031,.021],
  [.845,0,0,.028,.022],[.867,0,0,.028,.023]
 ]
 patch(b,fine?24:12,fine?16:8,(u,t)=>{
  const y=.738+.129*t,a=u*TAU,[x,k,w,r]=curve(palm,y)
  return [[x+w*cos(a),y,z+k+r*sin(a)],tone,skin,.93+.064*sin(a)]
 })
 const nail=blend(tone,0xf0aea1,.303)
 const finger=(path,thumb=false)=>{
  const rows=fine?16:9
  const ring=t=>{
   const [x,y,h,r]=curve(path,t)
   const v=sub(curve(path,t+.0061),curve(path,t-.0061))
   const u=normal([1,0,0],v),n=normal(v,u)
   return (angle,extra=0)=>{
    const X=(r+extra)*cos(angle),Y=(r+extra)*sin(angle)
    return [x+n[0]*X+u[0]*Y,y+n[1]*X+u[1]*Y,z+h+n[2]*X+u[2]*Y]
   }
  }
  const rings=lineOf(rows+1,ring)
  patch(b,fine?10:6,rows,(s,t,i,j)=>{
   const warm=.198*bell(t-.356,.127)+.151*bell(t-.681,.097)
   return [rings[j](s*TAU),blend(tone,0xb05745,warm),skin,.831+.162*smooth(.02,.37,t)]
  })
  if(fine)patch(b,6,5,(s,v)=>{
   const t=.737+.201*v,a=(thumb?-1:1)*pi*.5+(s-.5)*(1.105+.406*sin(v*pi))
   return [ring(t)(a,.00053),nail,skin]
  },false,thumb)
 }
 for(let j=0;j<4;j++){
  const x=[.029,.0105,-.0085,-.026][j]
  const radius=[.00945,.00965,.009,.00816][j]
  const length=[1.89,2.023,1.91,1.58][j]
  const path=lineOf(10,t=>{
   const a=t*length-.132
   const r=.046+.109*x
   const h=cupSide+r*cos(a)+.0056*bell(t,.175)
   return [t,x+.0038*sin(pi*t)-t*.002*j,cupCenter-r*sin(a),h,radius*(1-.203*t)]
  })
  const tip=path.at(-1)
  for(const row of path)row[0]*=.933
  path.push([1,tip[1],tip[2]-.005*cos(length-.132),tip[3]-.005*sin(length-.132),.0001])
  finger(path)
 }
 finger([[0,.006,.822,-.005,.018],[.224,.022,.803,-.023,.0164],[.527,.034,.797,-.055,.0126],
  [.749,.038,.785,-.085,.0107],[.94,.035,.767,-.096,.009],[1,.034,.761,-.098,.00031]],true)
}

export function takeaway(b,level,z,tone,light){
 const n=level===2?36:level?19:10
 const rimColor=light?0xeee5d0:0x2c2420,seal=light?0xbdab8f:0x191616
 const at=(x,r,t)=>[x,cupCenter+r*cos(t),z+cupSide-r*sin(t)]
 const ring=(x,h,c,m=paper,r=.00149,count=n)=>thread(b,lineOf(count+1,t=>at(x,h,t*TAU)),r,c,m,5)
 const pipe=(x,X,r,R,c,end=true)=>b.tube(at(x,0,0),at(X,0,0),r,R,c,paper,n,end)
 const fill=light?0x327064:0x91522d
 hand(b,z,tone,level===2)
 pipe(-.062,.059,.0294,.0432,0xf6ead3)
 pipe(-.064,-.059,.02966,.03,0xd6c6ad)
 pipe(-.031,.028,.0348,.0416,fill)
 pipe(.059,.066,.0451,.0451,seal)
 pipe(.065,.075,.0446,.0421,rimColor)
 pipe(.075,.077,.0422,.0417,rimColor)
 if(level){
  ring(.0768,.0406,rimColor,paper,.00215)
  ring(.0766,.0331,seal,paper,.00136)
  ring(.066,.0449,rimColor)
  const spout=at(.0783,.0384,0)
  b.ball(spout,.00071,.0025,.0061,0x1d1816,paper,10,4)
  b.ball(at(.077,.026,pi),.00072,.00115,.00115,seal,paper,8,4)
  ring(.029,.0411,tint(fill,1.136))
  ring(-.031,.0344,tint(fill,.812))
  if(level===2){
   // Pressed fibre sleeve with two hand-drawn ridges on the far side.
   const letter=(a,h,x=0)=>at(h,.03911+h*.111+x,a)
   for(let i=0;i<77;i++){
    const a=i*TAU/77
    thread(b,[letter(a,-.03,-.00088),letter(a,.028,-.00089)],.00046,tint(fill,1.103),paper,4)
   }
   const accent=light?0xf5deb0:0xf6b665
   const x=letter(pi+.459,.005)
   b.ball(x,.008,.0014,.0072,accent,paper,12,6)
   for(let j=0;j<2;j++){
    const pts=lineOf(29,t=>letter(pi-.946+t*2.418,-.015+.006*j+.00427*sin(10.1*t-2.22*j-.367),.0013))
    thread(b,pts,.00161,j?0xf4dea6:0x302d23,paper,5)
   }
  }
 }
}
