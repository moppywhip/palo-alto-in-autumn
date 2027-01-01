// The low white gate has broad boards and a narrow walk-in leaf.
// Leave the east half turned inward to reach the outbuilding.
import {M,pi,rng,tint} from './palette.js'
import {site,ash,apron,solids} from './calAshPlan.js'
import {landing} from './calYaleSouthSteps.js'
import {gable} from './calYaleSouthRakes.js'
import {cottageDoor,postLight,sash,stovepipe} from './calOxfordNorthJoinery.js'
import {downpipe,pane} from './calAshMasonry.js'
import {speedPlate} from './calYaleSouthLight.js'
import {sectional} from './calYaleSouthRear.js'
import {hedge} from './calYaleLots.js'
import {fence,vehicles,cart} from './calYaleEastBlockDetail.js'
import {bush,pots,tuft} from './garden.js'

const blue=0x427c92,ivory=0xeceadf,slate=0x71726d,ginger=0x865834,iron=0x383e41
const cider=0xe4dbba,olive=0x728445,soot=0x765d4e,darkGray=0x524f48
const drive=apron(),house=apron(),f=ash(null)
const entry=f=>f.sub(-350.391,-17.956)
const porch=landing(house,entry,{depth:1.344,width:1.671,steps:4,height:.726,metal:ivory})
const park=vehicles([-351.817,-5.854,pi+.008,0,2])
house.slab(-351.031,-349.698,-15.756,-9.836,0xb6ac99,M.CONCRETE,.151)
house.slab(-356.924,-351.181,-17.892,-10.393,0x839145,M.GRASS,.125)
house.slab(-349.373,-347.62,-17.282,-10.738,0x977759,M.SOIL,.135)
house.slab(-356.76,-347.018,-36.551,-28.084,0xa1997b,M.GRAVEL,.147)
drive.put(f,[-347.258,-8.164,-344.201,-8.143,-344.037,-11.587,-347.537,-11.604],.145,0xb2a49d,M.CONCRETE)
drive.put(f,[-347.539,-11.599,-344.045,-11.573,-343.45,-18.505,-343.684,-29.35,
 -347.343,-29.421,-346.846,-17.102],.152,0xb0a491,M.CONCRETE)
drive.put(f,[-347.344,-29.417,-343.687,-29.345,-343.641,-38.623,-347.713,-38.481,
 -348.918,-34.038],.159,0xb8aa95,M.CONCRETE)
function leaf(q,l,g,w,s){
 if(g)return g.rect(q,w*.5*s,0,w,.094,.038)
 if(l)for(let y of [.389,.926])q.box(w*.5*s,y,0,w-.022,.096,.079,ivory,M.PLANK)
 if(!l)return q.box(w*.5*s,.71,.023,w,1.073,.074,ivory,M.FENCE)
 const n=Math.round(w/.23),d=w/n
 for(let j=0;j<n;j++){
  const x=s*(j+.5)*d,t=1.048+.093*Math.abs(j/n-.5)
  q.box(x,t*.5+.166,.066,d-.036,t,.057,tint(ivory,1.012-.017*((3*j)%4)),M.PLANK,31)
 }
 q.beam([.128*s,.358,-.063],[(w-.084)*s,.96,-.063],.074,.076,0xd6d3c5,M.PLANK)
 for(let y of [.39,.917]){
  q.box(.209*s,y,.123,.373,.048,.043,iron,M.METAL)
  q.pole(0,.096,y-.081,.168,.025,iron,M.METAL,.024,6)
 }
}
function entrance(f,l,g){
 const left=-347.502,right=-344.084,z=-11.601
 for(let x of [left-.045,right+.062]){
  if(g)g.rect(f,x,z,.159,.167,.025)
  else{
   f.box(x,.737,z,.147,1.187,.143,ivory,M.PLANK,31)
   f.box(x,1.327,z,.189,.073,.193,ivory,M.PLANK)
  }
 }
 leaf(f.sub(left,z,.011),l,g,1.673,1)
 leaf(f.sub(right,z,1.396),l,g,1.676,-1)
 fence(f,l,g,-343.006,-31.342,-342.847,-45.374,1.737,0x776248,.129,.016)
 fence(f,l,g,-348.134,-45.218,-358.623,-45.326,1.624,soot,.131,.018)
 cart(f,l,g,-346.757,-12.449,0x477899,.047,.152)
 cart(f,l,g,-346.67,-13.314,0x465944,-.198,.152,true)
 if(g)return
 for(let i of [-10.276,-13.836,-16.735,-20.284,-23.995,-27.847,-31.912,-35.552])
  f.flat(-345.123,i<-29?.165:.157,i,2.416,.018,0x847a68,M.CONCRETE)
 const R=rng(585)
 if(l)for(let j=0;j<7;j++)tuft(f,-343.331,.124,-24.101+j*1.36,R.b(.316,.766),R.b(.263,.741),olive,R)
}
function garage(f,l,g){
 entrance(f,l,g)
 if(g)return solids(g,f,[[-347.457,-343.895,-43.769,-38.499]])
 const q=f.sub(-345.67,-38.494)
 q.box(0,1.18,-2.642,3.589,2.319,5.284,0xd4cbae,M.CLAP,15)
 gable(q,l,3.589,5.284,2.324,3.258,{c:0x86796a,trim:ivory,side:cider,vent:true,base:2.281})
 sectional(q,l,3.085,2.237,0xd6d3c2,ivory,5,4)
 const side=f.sub(-347.465,-41.229,pi/2)
 sash(side,l,.324,1.597,1.434,.714,2,.768,ivory)
 downpipe(q,l,1.666,2.264,.145,0xb8ada0)
}
export const yaleGate=site(44355,garage,(f,g)=>garage(f,0,g),drive)

function portico(f,l){
 const q=entry(f)
 const p=q.sub(.563,1.438)
 gable(p,l,5.387,2.691,3.086,4.325,{c:0x69736f,side:cider,trim:blue,base:3.006,
   over:.182,rake:.169,back:false})
 p.box(0,2.947,-.023,5.578,.144,.223,ivory,M.PLANK,29)
 for(let x of [-2.592,2.571]){
  p.box(x,1.517,-.137,.214,2.775,.228,ivory,M.PLANK,13)
  p.box(x,.568,-.145,.344,.828,.338,cider,M.STUCCO,29)
  p.box(x,1.044,-.149,.389,.103,.387,ivory,M.PLANK)
  if(l)p.beam([x,2.399,-.089],[x*.819,2.926,-.097],.069,.086,blue,M.PLANK)
 }
 const under=0xbca771
 for(let x of [-2.314,1.949]){
  p.box(x,.427,-.913,.741,.671,1.602,under,M.STUCCO,13)
  p.box(x,.759,-.91,.837,.132,1.638,ivory,M.PLANK)
 }
 const lantern=p.sub(.021,.154)
 lantern.box(0,3.561,0,.144,.232,.124,iron,M.METAL)
 lantern.box(0,3.42,.101,.191,.177,.179,0xfbeaa4,M.GLOW)
 lantern.box(0,3.527,.104,.259,.058,.234,iron,M.METAL)
 if(l){
  lantern.pole(0,.101,3.521,.129,.167,iron,M.METAL,.048,4)
  lantern.box(0,3.316,.102,.247,.049,.239,iron,M.METAL)
  for(let s of [-1,1])lantern.box(s*.077,3.419,.19,.025,.169,.027,iron,M.METAL,13)
 }
 cottageDoor(q,l,0,.726,0x79523e,1.018,ivory)
 postLight(q,l,.873,2.435)
 pane(q,l,1.987,1.849,.058,1.266,1.487,ivory,0x66868a,2,3)
}
function facade(f,l){
 const q=f.sub(-351.275,-17.956)
 q.box(0,1.514,-5.444,9.112,2.968,10.888,cider,M.CLAP,15)
 q.box(0,.335,-5.439,9.195,.562,10.962,0xc9b28c,M.STUCCO,29)
 gable(q,l,9.112,10.888,3.156,5.453,{c:slate,trim:0xc7c3b3,side:cider,vent:true,base:2.956,over:.301})
 q.box(.076,2.966,.039,9.276,.131,.201,ivory,M.PLANK,29)
 sash(q,l,-2.977,1.814,2.314,1.483,3,.49,ivory,2)
 for(let s of [-1,1]){
  const side=q.sub(4.559*s,-5.442,-s*pi/2)
  for(let x of [-3.974,-1.358,1.644,3.991])sash(side,l,x,1.672,1.228,1.421,2,.582,ivory)
  downpipe(side,l,-5.06,3.103,.115,ivory)
 }
 const rear=q.sub(0,-10.888,pi)
 cottageDoor(rear,l,-1.773,.223,ginger,.983,ivory)
 sash(rear,l,1.16,1.754,2.016,1.168,2,.386,ivory)
 f.box(-348.728,3.898,-19.016,.493,3.613,.631,0xb8694d,M.BRICK,13)
 f.box(-348.734,5.734,-19.02,.58,.126,.741,0x854738,M.BRICK,31)
 stovepipe(f,l,-348.775,-19.058,5.779,.236,darkGray,true)
 portico(f,l)
}
function verge(f,l,g){
 speedPlate(f,l,g)
 hedge(f,g,l,-348.293,-15.817,-348.271,-11.147,1.042,1.894,.134)
 hedge(f,g,l,-351.747,-10.821,-356.341,-10.904,1.014,1.718,.137)
 hedge(f,g,l,-343.457,-12.45,-343.013,-17.369,1.082,1.948,.121)
 hedge(f,g,l,-357.566,-12.634,-357.604,-27.863,.96,2.176,.134)
 fence(f,l,g,-356.501,-35.681,-356.433,-29.016,1.793,soot,.142,.029)
 porch.rails(f,l,g)
 if(g)return
 const R=rng(734)
 for(let [x,z,h] of [[-352.319,-13.883,2.176],[-353.581,-14.897,2.614],
  [-354.688,-13.698,2.139],[-348.517,-15.082,1.973],[-355.854,-13.246,1.795]])
   bush(f,x,.12,z,.94,h,R.pick([0x617337,0x657335,0x566b3a]),R,1,l?0xe0bd56:0)
 if(!l)return
 for(let u of [-354.73,-354.128,-353.776,-349.512])tuft(f,u,.135,-7.793,.741,.632,
   R.pick([0x8b8b42,0xc9b678]),R)
 for(let s of [-1,1])pots(f,-350.392+s*1.186,-15.87,R,l,.741,0x95714d,.132)
}
function yellow(f,l,g){
 if(g){
  solids(g,f,[[-355.831,-346.715,-28.844,-17.955],[-352.611,-352.046,-17.979,-16.56],
   [-348.342,-347.321,-18.04,-16.54]])
  park.block(g)
 }else facade(f,l)
 verge(f,l,g)
}
export const yaleYellow={...site(44354,yellow,(f,g)=>yellow(f,0,g),house),extra:park.add}
