// Individual three-light heads above buried lower sashes. The uneven
// screen heights and dark wine-red exterior frames are visible from
// both the gravel walk and the bend around the library.
import {M,pi} from './palette.js'
import {entry,trim,red,black,shell,soffit} from './calWellesleyGablesPlan.js'
const wood=0x773632,bayGlass=0x454345,sun=0xe2d5b7
function sash(q,l,w,h,n,shade=[]){
 const step=w/n,H=h-.114,light=H*.272,bottom=H*.5-light
 q.box(0,0,.042,w+.131,h+.154,.116,trim,M.PLANK,61)
 const pair=(x,Z,y,d,ht,c,m)=>q.box(x,y,Z,d,ht,.049,c,m,61)
 for(let i=0;i<n;i++){
  const x=step*(i+.5-.5*n),t=q.sub(x,.113),b=shade[i]??0
  t.front(0,0,0,step-.02,h,black,M.MATTE)
  t.front(0,.003,.004,step-.023,h-.011,red,M.PLANK)
  const clear=step-.127
  t.front(0,bottom+light*.5,.011,clear,light-.019,bayGlass,M.WINDOW)
  const z=(H-light)*b
  t.front(0,-(light+z)*.5,.012,clear,H-light-z,0x484b48,M.WINDOW)
  if(b){
   const v=bottom-.5*z
   t.front(0,v,.014,clear,z,shade.includes(.947)?sun:0xb8ab91,M.BLINDS)
   if(b>.386)t.front(0,bottom+.5*light,.014,clear,light-.027,0xcac19f,M.BLINDS)
   if(l)t.front(0,bottom-z,.026,clear,.029,0xd0bc9e,M.MATTE)
  }
  if(!l)continue
  for(let s of [-1,1]){
   t.box(s*(step-.068)/2,0,.017,.059,h-.017,.053,wood,M.PLANK,13)
   t.box(s*clear/6,bottom+light*.5,.032,.021,light,.019,red,M.PLANK,13)
  }
  pair(x,.146,bottom+.002,clear+.012,.048,wood,M.PLANK)
  if(l===2){
   t.front(0,-h*.5+.067,.027,clear,.031,0x8f4f42,M.PLANK)
   t.front(0,bottom-.023,.054,.14,.036,0x937459,M.METAL)
   if(b>.384)t.front(0,bottom+.173,.048,clear,.025,red,M.PLANK)
  }
 }
 if(!l)return
 for(let s of [-1,1])
  q.box(0,s*(h+.091)*.5,.127,w+.155,.083,.113,trim,M.PLANK,61)
 q.box(0,-h*.5-.081,.16,w+.227,.069,.157,0xdad0bf,M.PLANK,61)
}
function smallService(q,l){
 const silver=0x958c7e
 q.box(.091,.906,.032,.531,.785,.097,shell,M.PLANK,61)
 q.box(.083,1.073,.114,.453,.278,.117,0x817e74,M.METAL)
 q.box(.054,1.097,.179,.237,.066,.021,0xbfb8a9,M.METAL,61)
 if(!l)return
 for(let s of [-1,1]){
  q.pole(s*.108,.142,.16,.837,.025,silver,M.METAL,.027,6)
  q.box(s*.124,.461,.142,.097,.147,.121,0xb4aa94,M.METAL)
 }
}
export function casements(f,l){
 const west=(x,z,y,w,h,n,b)=>sash(entry(f,x,z).sub(0,0,0,y),l,w,h,n,b)
 west(-.339,2.088,1.792,2.802,1.554,3,[.828,.947,.727])
 west(-.339,2.088,4.639,2.823,1.501,3,[.014,.063,0])
 west(1.232,-2.692,4.548,1.601,1.307,2,[.299,0])
 const south=(x,y,w,h,n,b)=>sash(f.sub(x,4.678,0,y),l,w,h,n,b)
 south(.946,1.779,1.134,1.539,2,[.484,.583])
 south(1.103,4.611,1.671,1.501,2,[0,.23])
 south(4.785,4.653,1.649,1.383,2,[.333,.43])
 south(9.171,4.654,2.623,1.383,3,[.189,.205,.299])
 south(13.829,4.665,2.232,1.294,3,[.562,.61,.61])
 south(14.783,1.733,2.276,1.367,3,[.816,.846,.846])
 south(6.316,2.146,.657,.545,1,[.837])
 const side=f.sub(8.354,4.678)
 side.front(0,1.363,.011,.994,2.202,0x8d7465,M.PLANK)
 side.front(0,1.344,.021,.858,2.172,0xd1c3ae,M.CLAP)
 for(let s of [-1,1])side.box(s*.517,1.383,.073,.067,2.244,.094,trim,M.PLANK,13)
 side.box(0,2.504,.249,1.354,.131,.528,soffit,M.PLANK)
 side.box(.343,1.437,.115,.072,.061,.151,0x5b4730,M.METAL,61)
 smallService(f.sub(3.016,4.678),l)
 for(let x of [.383,2.836,5.312,10.05,14.741]){
  const q=f.sub(x,4.712)
  q.front(0,.238,0,.374,.169,0x4b4138,M.MATTE)
  if(l)for(let i=0;i<3;i++)q.box(0,.186+.048*i,.013,.362,.024,.023,0xbeb7a5,M.METAL,13)
 }
 const north=(x,z,y,w,h,n,b)=>sash(f.sub(x,z,pi,y),l,w,h,n,b)
 north(3.222,-4.669,1.652,1.873,1.429,2,[.411,.481])
 north(3.215,-4.669,4.622,1.962,1.151,2,[.141,.016])
 north(6.447,-4.669,4.622,1.48,1.152,2,[.711,.647])
 north(9.683,-5.185,1.703,1.891,1.427,2,[.468,.512])
 north(14.462,-5.185,1.695,1.914,1.427,2,[.51,.622])
 const rear=(z,y,w,h,n,b)=>sash(f.sub(16.783,z,-pi/2,y),l,w,h,n,b)
 rear(1.922,4.443,2.385,1.483,3,[.214,.614,.234])
 rear(-3.054,1.683,2.151,1.162,3,[.799,.645,.244])
 rear(2.968,1.712,1.655,1.346,2,[.381,.399])
}
