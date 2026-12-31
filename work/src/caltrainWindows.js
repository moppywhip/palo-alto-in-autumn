// The side view from the platform. Keep the glass, seat backs and light
// rail at different depths so the line of sight moves past the seats.
// The fully furnished lower saloon is assembled in caltrainCoach.js.
import {pi,min,max,M} from './palette.js'
import {tintedPane} from './shuttleCabin.js'

const body=0xf0f1ef,steel=0x93989b,trim=0x30363b,black=0x181e23
const red=0xc42225,lining=0xd7d4ce

function band(q,l,left,right,base,top,y,h,count,step,width,shift=0){
 const w=right-left,c=(left+right)/2,low=y-h/2,high=y+h/2
 const upper=base>3
 q.box(c,(base+low)*.5,0,w,low-base,2.997,body,58)
 q.box(c,(top+high)*.5,0,w,top-high,2.997,body,58)
 q.box(c,y,0,w,h,2.27,lining,M.MATTE)
 // End walls are seen obliquely through the next pair of sliding doors.
 for(const x of [left+.019,right-.019])q.box(x,y,0,.038,h,2.984,lining,M.MATTE)
 for(const side of [1,-1]){
  const f=q.sub(0,0,side>0?0:pi)
  const mid=c*side,from=mid-w*.5,to=mid+w*.5
  for(const s of [-1,1])f.front(mid,y+s*(h*.5+.031),1.503,w,.066,black,58)
  if(!upper){
   f.front(mid,.841,1.504,w,.428,red,58)
   f.front(mid,1.132,1.504,w,.125,trim,58)
   f.front(mid,.669,1.511,w,.069,black,58)
  }
  f.front(mid,y,1.149,w,h,upper?0x434c50:0x394349,M.GLOW)
  f.front(mid,high-.107,1.177,w,.144,0x545755,M.GLOW)
  f.front(mid,high-.151,1.214,w,.031,0xb3ab97,M.GLOW)
  let last=from
  function pillar(x){
   if(x>last)f.front((x+last)/2,y,1.505,x-last,h+.008,black,58)
  }
  for(let i=0;i<count;i++){
   const x=mid+shift*side+step*(i-(count-1)/2)
   const a=max(from+.042,x-width/2),b=min(to-.042,x+width/2)
   pillar(a);last=b
   const u=(a+b)/2,span=b-a
   tintedPane(f,u,y,1.508,span,h,.535)
   // Seat pairs and steel grab rails seen across the aisle.
   for(const s of [-1,1]){
    const seat=u+span*.244*s,shoulder=min(.257,span*.186)
    const height=h*(.426+.038*((i+s+2)%3))
    const p=(x,y)=>f.p(seat+x*shoulder,low+height+y,1.342)
    const color=(i+s)%2?0x24303c:0x2b3a43
    f.b.quad(p(-1,-height),p(1,-height),p(.927,-.076),p(-.927,-.076),color,M.MATTE)
    f.b.quad(p(-.927,-.076),p(.927,-.076),p(.738,-.014),p(-.738,-.014),color,M.MATTE)
    if(l===2){
     f.front(seat,low+height-.014,1.357,shoulder*1.433,.028,0x697275,M.METAL)
     f.front(seat,low+height-.071,1.356,shoulder*1.774,.014,0x973535,M.MATTE)
    }
   }
   if(l===2){
    f.front(u+span*.409,y,1.279,.032,h,0x9dabb3,M.METAL)
    f.front(u,high-.053,1.513,span,.028,steel,M.METAL)
    f.front(u,low+.008,1.513,span,.016,steel,M.METAL)
   }
  }
  pillar(to)
 }
}

export function displayDecks(q,l,lo,hi,key,open){
 const cab=hi<11
 // The two leading cabs and the trailing one have one fewer upper pane.
 const n=cab?12:13
 band(q,l,lo,hi,3.003,4.262,3.593,.951,n,1.765,1.638,cab?-.8825-.5*(lo+hi):0)
 for(const d of [-1,1]){
  const end=q.sub(0,0,d>0?0:pi)
  if(cab&&d>0)end.box(8.668,1.852,0,3.065,2.302,2.997,body,58)
  else band(end,l,7.135,12.613,.7015,3.003,2.123,.884,3,1.461,1.347,.014)
 }
 if(open)return
 band(q,l,-5.504,5.504,.7015,3.003,1.865,.951,key===16?5:7,1.765,1.638)
 q.box((lo+hi)*.5,.665,0,hi-lo,.073,2.997,steel,M.METAL)
 for(const d of [-1,1]){
  const f=q.sub(6.318*d,0,d>0?0:pi)
  f.box(0,.697,0,1.636,.016,2.95,0x4d5458,M.MATTE)
  f.box(0,2.929,0,1.637,.15,2.95,lining,M.MATTE)
  f.box(0,2.841,0,1.397,.023,.113,0xffeed7,M.GLOW)
  for(const side of [-1,1]){
   const wall=f.sub(.797*side,0,side*pi/2)
   wall.front(0,1.777,0,2.812,2.148,lining,M.MATTE)
   wall.front(0,1.943,.004,1.185,1.742,0x38424c,M.MATTE)
   wall.front(0,2.718,.012,1.115,.056,0xa4a39b,M.GLOW)
   for(const v of [-1,1]){
    wall.front(.599*v,1.839,.009,.054,1.962,steel,M.METAL)
    wall.front(.747*v,1.882,.009,.113,.179,0xc44642,M.MATTE)
   }
   if(l===2)for(let i=0;i<4;i++)
    wall.front(0,1.164+i*.133,.011,1.08,.038,steel,M.METAL)
  }
 }
}

// The opposite leaf remains closed across the three-metre-deep vestibule.
// As in the centre car, only parts outside 1.53 m slide with the doorway.
export function doorway(q,x,l){
 q.box(x,2.914,1.422,1.639,.203,.191,black,M.METAL)
 q.box(x,2.759,1.357,1.444,.028,.069,0xfff1d5,M.GLOW)
 q.box(x,.653,1.516,1.813,.078,.134,steel,M.METAL)
 q.flat(x,.707,1.281,1.44,.411,0xebaf3c)
 q.box(x,.445,1.519,1.373,.057,.2,steel,M.METAL)
 q.flat(x,.476,1.581,1.356,.076,0xe0ad3a)
 for(const s of [-1,1]){
  q.box(x+s*.778,1.757,1.437,.068,2.121,.166,trim,M.METAL)
  q.box(x+s*.746,1.788,1.231,.036,1.346,.036,steel,M.METAL)
  const u=x+s*.396
  q.front(u,1.852,1.574,.785,2.319,red,58)
  q.front(u,2.075,1.58,.469,1.149,black)
  q.front(u,2.084,1.586,.409,1.067,0x304352,59)
  const back=q.sub(0,0,pi)
  back.front(-u,1.852,-1.541,.785,2.319,lining,M.MATTE)
  back.front(-u,2.077,-1.536,.446,1.138,0x36434d,59)
  back.front(-u-s*.371,1.852,-1.535,.037,2.319,trim)
  if(l===2)q.disk(u+s*.304,1.433,1.591,.048,.048,0xffcb42,M.METAL,9)
 }
}
