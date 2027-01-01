// The three silver poles on California share tapered shafts, a
// curved mast arm and the same flat shoe over the light source.
import {M,pi} from './palette.js'
import {bollard} from './calAshPlan.js'
import {sign} from './atlas.js'
const steel=0x9d9d95,alum=0xb4b7b2,ink=0x292928

export function light(q,l){
 const n=l?10:7
 q.pole(0,0,-.014,.091,.201,steel,M.METAL,.186,n,'end')
 q.pole(0,0,.069,8.644,.15,alum,M.METAL,.073,n,'end')
 const tube=[[0,8.514],[.39,8.946],[.818,9.268],[1.266,9.49],
   [1.914,9.698],[2.479,9.792],[3.244,9.806]]
 for(let i=1;i<tube.length;i++)q.pipe([...tube[i-1],0],[...tube[i],0],.051,alum,M.METAL,.051,l?7:5,false)
 q.pole(0,0,8.471,.167,.09,steel,M.METAL,.093,n,false)
 q.box(3.457,9.816,0,.576,.123,.264,steel,M.METAL,63)
 q.pole(3.612,0,9.723,.161,.161,steel,M.METAL,.218,n,false)
 q.pole(3.611,0,9.876,.094,.214,alum,M.METAL,.133,n,'end')
 q.pole(3.61,0,9.624,.104,.099,0xffe4b5,M.GLOW,.148,n)
 if(l){
  q.box(-.139,.746,.003,.042,.378,.124,steel,M.METAL,63)
  for(let a of [1.812,2.104,2.675])q.pole(0,0,a,.037,.145,steel,M.METAL,.146,9,false)
 }
}

export function speedPlate(f,l,g){
 const x=-356.754,z=-7.481
 if(g)return bollard(g,f,x,z,.201)
 const q=f.sub(x,z,pi/2+.009,.105)
 light(q,l)
 const r=q.sub(0,0,pi-.019)
 r.box(0,2.665,.137,.602,.781,.044,0xbab8ae,M.METAL)
 r.front(0,2.665,.166,.598,.778,0xeae8df,M.MATTE)
 if(!l)return
 r.front(0,2.665,.171,.575,.758,ink,M.MATTE)
 r.front(0,2.665,.179,.546,.732,0xf1efea,M.MATTE)
 for(const [w,h,y,text] of [[.421,.115,2.934,'SPEED'],[.368,.109,2.783,'LIMIT'],[.468,.339,2.51,'25']])
  sign(r,0,y,.185,w,h,text,ink,'Narrow',706)
 for(let y of [2.451,2.937])r.disk(0,y,.194,.009,.009,0x77786e,M.METAL,6)
}
