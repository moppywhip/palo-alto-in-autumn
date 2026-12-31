// Terracotta sunshades are open. Looking out through them from the
// stairs gives a second reading of the irregular square panels, which
// turn from horizontal to vertical or disappear over a landing.
import {pi,M,mix,rng,tint} from './palette.js'
import {decks} from './calBirchGaragePlan.js'
import {west,north,south,southWest,east,split} from './calBirchGarageDecks.js'
import {steel} from './calBirchGarageSteps.js'

const brick=0x9f5035,iron=0x443a36,slate=0x39404a
function shade(q,l,w,y,h,seed,layout){
 const random=rng(seed),n=layout[0].length,d=w/n,k=h/layout.length
 for(let i=0;i<=n;i++){
  if(l<1&&i%3&&i<n)continue
  const z=i%3===0?-.094:-.051
  q.box(i*d,y+h*.5,z,i%3===0?.071:.027,h+.081,i%3===0?.122:.048,iron,M.METAL,l===2?15:3)
 }
 for(let j=0;j<=layout.length;j++)q.box(w/2,y+h-j*k,-.022,w,.038,.056,0x773b2a,M.METAL,l===2?51:3)
 for(let [j,row]of layout.entries()){
  const b=y+h-(j+1)*k
  for(let i=0;i<n;){
   const v=row[i],vertical=v==='|'
   if(!v||v==='.'){i++;continue}
   let count=1
   while(i+count<n&&row[i+count]===v)count++
   const bars=vertical?[2,4,6][l]*count:[3,6,11][l]
   const s=vertical?d*count/bars:k/bars
   const t=s*(l===0?.579:vertical?.299:.497)
   for(let a=0;a<bars;a++){
    const x=vertical?i*d+(a+.5)*s:(i+count*.5)*d
    const Y=vertical?b+k*.5:b+(a+.5)*s
    q.box(x,Y,.049,vertical?t:d*count-.039,vertical?k-.037:t,.078,
     tint(brick,random.b(.887,1.235)),M.MATTE,l===2?vertical?15:51:3)
   }
   i+=count
  }
 }
}
const ash=[
 '-----------------','------||----|||--','---|----|--------',
 '---|----|--------','-----|--|------|-','-----|-----------']
const birch=[
 '..-||-----.--|||-','---...-|-||---||-','-||-||-|--.--||--',
 '.--|-..|---|..-|-','..----||-..--||-|','...---.-|-.--.|||']
const southLeft=[
 '-----||-||||','-----|||---|','-----|||----',
 '-----||--|--','-----||--|--','------------']
const southRight=[
 '-------|-------|||--','----||-|--------||--','-------|------------',
 '--|----|--------|---','--|-------------|---','------------........']
const backLeft=['---|||--','-||-----','-------|','|---|||.','|--..---','--....--']
const backRight=['---||-','---|--','-|-|--','-|----','------','------']
export function sunshades(f,l){
 shade(f.sub(west-.386,north,pi/2),l,31.414,2.199,9.385,54,ash)
 shade(f.sub(102.602,93.966,-pi/2),l,31.363,2.337,9.285,71,birch)
 shade(f.sub(southWest+.202,south+.492),l,21.552,2.238,9.263,21,southLeft)
 shade(f.sub(58.198,south+.491),l,36.018,2.304,9.199,27,southRight)
 shade(f.sub(93.917,north-.346,pi),l,15.865,2.539,8.947,81,backLeft)
 shade(f.sub(21.397,north-.335,pi),l,11.792,2.213,9.27,61,backRight)
}

// Five long solar awnings separated by strips of open sky. Keep
// connections on the same column grid as the levels below.
const racks=[[15.037,26.765],[32.572,44.137],[49.929,61.488],[67.314,78.783],[84.431,96.024]]
function solar(f,l,a,b,index){
 const z=57.618,Z=96.489
 const d=Z-z,w=b-a+.684,x=(a+b)*.5,v=(z+Z)/2,h=13.901
 for(let u of [a,b]){
  for(let p of [north+.195,split,south-.224]){
   const y=decks[3]+1.024,T=13.426
   f.box(u,(y+T)/2,p,.163,T-y,.208,steel,M.METAL,15)
   if(!l)continue
   f.box(u,y+.031,p,.324,.106,.317,0x656566,M.METAL,31)
   f.box(u,T-.112,p,.317,.163,.379,slate,M.METAL,47)
  }
  f.box(u,h-.331,v,.228,.337,d,slate,M.METAL,47)
 }
 const n=l?20:7
 for(let j=0;j<=n;j++)f.box(x,h-.135,mix(z,Z,j/n),w,.177,.071,steel,M.METAL,47)
 if(!l){
  f.box(x,h-.037,v,w,.083,d,0x414c5b,M.METAL,63)
  return
 }
 f.box(x,h-.039,v,w,.075,d,0x6c7172,M.METAL,47)
 const r=rng(index+300),counts=l===2?12:6
 for(let i=0;i<counts;i++){
  const u=x+w*((i+.5)/counts-.5)
  for(let j=0;j<20;j++){
   const p=z+d*(j+.5)/20
   f.flat(u,h,p,w/counts-.032,d/20-.045,r.pick([0x334254,0x3d4b5d,0x364356,0x344153]),M.METAL)
  }
  if(l===2)f.flat(u,h+.004,v,.015,d-.054,0x76838b,M.METAL)
 }
 for(let j=0;j<=10;j++)f.box(x,h-.081,z+d*j*.1,w+.021,.072,.034,0x656b6f,M.METAL,15)
}
export function solarRoof(f,l){
 for(let [j,[a,b]]of racks.entries())solar(f,l,a,b,j)
 const u=(east+102.934)*.5,v=76.371
 for(let x of [east,102.719]){
  f.box(x,13.67,v,.174,.232,37.221,steel,M.METAL)
  if(x===east)continue
  for(let z of [58.186,67.776,76.692,84.692,94.697])f.box(x,6.937,z,.143,13.299,.173,steel,M.METAL,15)
 }
 f.box(u,13.818,v,3.534,.058,37.188,0xd9d3bd,M.MATTE)
 for(let i=0;i<=20;i++)f.box(u,13.552,57.95+i*1.857,3.638,.124,.061,steel,M.METAL,47)
 if(l)for(let x of [u-.764,u+.764])f.box(x,13.731,v,.053,.084,37.135,slate,M.METAL,15)
}
