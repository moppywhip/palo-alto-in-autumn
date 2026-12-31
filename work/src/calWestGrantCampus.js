import {M,pi,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {site} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {plaza,plazaGrade,plazaPavement} from './calWestGrantPlaza.js'
import {spine} from './calWestGrantSpine.js'

const gray=0x8a8982,bronze=0x3b3830,trim=0x56544d
function lamps(f,l,g){
 const east=f.sub(-151.683,113.434,pi),west=f.sub(-179.552,185.116,pi/2)
 if(g){
  g.post(east,0,0,.123)
  g.post(west,0,0,.167)
  return
 }
 east.pole(0,0,.099,7.218,.113,gray,M.METAL,.064,l?11:7)
 east.pole(0,0,.111,.105,.171,trim,M.METAL,.173,8)
 const a=t=>[0,7.226+1.43*sin(t),1.828*(1-cos(t))]
 for(let i=0;i<9;i++)east.pipe(a(i*pi/18),a((i+1)*pi/18),.059,gray,M.METAL,.057,6,false)
 east.ball(0,8.655,2.133,.177,gray,M.METAL,.077,.367,l?11:7)
 east.ball(0,8.61,2.141,.159,0xffedc4,M.GLOW,.055,.294,l?10:6)
 west.pole(0,0,.119,7.122,.126,bronze,M.METAL,.068,9)
 west.pole(0,0,.111,.576,.187,trim,M.METAL,.164,9)
 west.pole(0,0,.676,.129,.161,bronze,M.METAL,.127,9)
 west.pole(0,0,7.137,.271,.094,trim,M.METAL,.087,9)
 const b=t=>[0,6.738+1.152*sin(t),2.985*(1-cos(t))]
 for(let i=0;i<12;i++)west.pipe(b(i*pi/24),b((i+1)*pi/24),.046,bronze,M.METAL,.045,7,false)
 west.pipe([0,7.278,0],[0,7.702,1.367],.029,trim,M.METAL,.027,6)
 west.pole(0,2.968,7.746,.228,.044,bronze,M.METAL,.044,7)
 west.ball(0,8.021,2.968,.069,bronze,M.METAL,.078,.069,7)
 west.pole(0,2.968,7.617,.166,.327,trim,M.METAL,.083,10)
 west.pole(0,2.968,7.124,.514,.179,0xffedbf,M.GLOW,.282,10)
 west.pole(0,2.968,7.079,.074,.133,trim,M.METAL,.2,10)
 if(l)for(let i=0;i<6;i++){
  const a=pi*i/3,p=(h,r)=>[r*cos(a),h,2.968+r*sin(a)]
  west.pipe(p(7.098,.173),p(7.636,.291),.011,bronze,M.METAL,.011,5)
 }
 const name=west.sub(0,0,-pi/2)
 name.box(0,3.148,.162,1.343,.251,.043,0xe7e6dc,M.METAL)
 sign(name,0,3.148,.188,1.192,.141,'GRANT AV',0x2b352d,'Sans',728,2)
}
function racks(f,l,g){
 for(let [x,z,a]of [[-157.693,116.871,.011],[-162.741,189.721,pi/2]]){
  const p=f.sub(x,z,a)
  if(g){g.rect(p,0,0,1.154,.798,.022);continue}
  for(let j of [-.519,.519]){
   for(let z of [-.372,.372]){
    p.pole(j,z,.13,.756,.028,gray,M.CHROME,.028,7,false)
    p.pole(j,z,.15,.031,.067,trim,M.METAL,.067,7)
   }
   const point=t=>[j,.886+.193*sin(t),.372*cos(t)]
   for(let i=0;i<7;i++)p.pipe(point(pi*i/7),point(pi*(i+1)/7),.028,gray,M.CHROME,.028,7,false)
  }
 }
}
function features(f,l,g){
 plaza(f,l,g)
 spine(f,l,g)
 lamps(f,l,g)
 racks(f,l,g)
}
const ground=yard(plazaPavement,features,{grade:plazaGrade,draw(){},block(){}})
export const linkageSite=site(65646,(b,r,l)=>ground.draw(cal(b),l),ground.block,ground.grade,ground.extent)
