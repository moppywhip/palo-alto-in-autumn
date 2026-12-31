// The two crossarms and transformer sit over the planting strip at the
// boundary between 310 and 2257. The short drop terminates on 310's roof.
import {M} from './palette.js'

const timber=0x846548,metal=0x979991,iron=0x554e42,cable=0x2d2d2b
const base=[176.652,.099,2470.526],head=[176.742,13.104,2469.972]
const stay=[176.716,.141,2474.67]

const top=[head[0],13.025,head[2],1.051]
const lower=[176.722,11.225,2470.217,1.03]
export const servicePost=[base[0],base[2],top[1],-3,lower[1]]
export function serviceTip(which,side){
 if(which===2)return [176.702-side*.293,9.327,2470.13]
 const [x,h,z,offset]=which?lower:top
 return [x-side*offset,h+.205,z]
}

function arm(f,l,x,y,z,r){
 f.box(x,y,z,2.41,.136,.131,timber,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  const u=x+s*r
  f.pipe([x,y-.617,z+.035],[x+s*.823,y-.011,z+.035],.022,iron,M.METAL,.022,5)
  f.pole(u,z,y+.066,.111,.028,iron,M.METAL,.028,6)
  f.pole(u,z,y+.159,.077,.043,0x493e35,M.IRON,.041,6)
  if(l===2)for(let j=0;j<2;j++)f.pole(u,z,y+.143+j*.048,.037,.073,0x554e45,M.IRON,.056,7)
 }
}

function service(f,l){
 const x=187.289,z=2467.371,h=6.325
 f.pole(x,z,5.027,h-5.024,.039,iron,M.METAL,.039,6)
 f.box(x,h-.032,z,.209,.123,.124,iron,M.METAL)
 const n=l===2?12:6
 for(let s of l===2?[-1,1]:[1]){
  const a=176.719,b=2470.087+s*.098,t=9.327+s*.079
  const p=u=>[a+(x-a)*u,t+(h-t)*u-1.927*u*(1-u),b+(z-b)*u]
  for(let i=0;i<n;i++)f.pipe(p(i/n),p((i+1)/n),.011,cable,M.METAL,.011,4,false)
 }
}

export function utility(f,l,nav){
 if(nav){
  nav.post(f,base[0],base[2],.193)
  // Keep the sloping stay on the dirt side of the through sidewalk.
  nav.rect(f,176.716,2474.294,.082,.806,.029)
  return
 }
 f.pipe(base,head,.178,timber,M.PLANK,.109,l===2?11:7)
 arm(f,l,...top)
 arm(f,l,...lower)
 const x=176.421,z=2470.518
 f.pole(x,z,11.605,.808,.356,metal,M.METAL,.356,l===2?14:9)
 f.pole(x,z,12.398,.063,.386,0xc9c7ba,M.METAL,.377,10)
 f.pipe(stay,[176.716,9.409,2470.129],.014,cable,M.METAL,.014,5)
 f.pipe(stay,[176.716,1.69,2473.911],.039,0x988568,M.METAL,.031,6)
 if(!l)return
 service(f,l)
 for(let i=0;i<3;i++)f.pole(x,z,11.677+i*.32,.037,.368,0x69695f,M.METAL,.368,11)
 for(let s of [-1,1]){
  const u=x+s*.183
  f.pole(u,z,12.451,.154,.037,0x534435,M.IRON,.048,6)
  f.pipe([u,12.567,z],[u,12.774,z-.265],.014,cable,M.METAL,.014,4)
  f.pipe([u,12.774,z-.265],[176.742+s*1.051,13.23,2469.972],.014,cable,M.METAL,.014,4)
 }
 const foot=f.sub(base[0]-.15,base[2],Math.PI/2)
 foot.box(0,2.051,.018,.091,.143,.034,0x65594c,M.METAL)
 if(l===2){
  for(let s of [-1,1])foot.disk(0,2.051+s*.054,.038,.007,.007,metal,M.METAL,5)
  for(let i=0;i<9;i++){
   const h=3.884+i*.461,s=i%2?1:-1
   f.pipe([176.702,h,2470.53-h*.043],[176.702+s*.293,h+.027,2470.53-h*.043],.014,iron,M.METAL,.013,5)
  }
  for(let y of [8.572,9.25,10.21])f.pole(176.716,2470.529-y*.044,y,.045,.142,iron,M.METAL,.142,9)
 }
}
