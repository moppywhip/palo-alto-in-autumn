// The small green directional on the inside of the Wellesley turn
// is mounted separately from the tall outreach lamp on California.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {ash,bollard} from './calAshPlan.js'
import {light} from './calYaleSouthLight.js'

const east=-496.732,south=-10.961
const mast=f=>f.sub(-486.762,-8.216,pi/2+.0057,.105)
export function lampGlow(w){
 const q=mast(ash(null)).sub(3.61,0)
 w.light?.add(q.x,q.z,9.772,.524)
}
export function street(f,l,g){
 const fixture=mast(f)
 if(g){
  g.disc(fixture.x,fixture.z,.182)
  bollard(g,f,east,south,.041)
  return
 }
 light(fixture,l)
 const q=f.sub(east,south,.137)
 q.pole(0,0,.114,2.019,.026,0xb5aa82,M.METAL,.027,7)
 q.box(0,1.922,.036,.868,.842,.039,0x999a91,M.METAL,63)
 q.front(0,1.922,.062,.851,.82,0xe8e6d9,M.MATTE)
 q.front(0,1.922,.065,.811,.784,0x16615b,M.PLA)
 if(l){
  for(let [y,w,s] of [[2.222,.739,'COLLEGE TERRACE'],[2.071,.666,'BRANCH LIBRARY'],[1.767,.722,'COLLEGE TERRACE'],[1.621,.756,'CHILD CARE CENTER']])
   sign(q,0,y,.07,w,.102,s,0xf5f0e2,'Narrow',763,4)
  sign(q,-.017,1.921,.07,.211,.103,'AND',0xf5f0e2,'Narrow',763,4)
  q.front(-.213,1.911,.071,.131,.041,0xf5f0e2,M.MATTE)
  q.b.tri(q.p(-.352,1.911,.073),q.p(-.241,1.851,.073),q.p(-.241,1.972,.073),0xf5f0e2,M.MATTE)
 }
}
