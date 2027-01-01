// Rear house seen at the far end of the two little drives.
// The eastern garage roof has a much lower, separate ridge.
import {M,pi,rng,tint} from './palette.js'
import {apron,site,solids} from './calAshPlan.js'
import {cottageDoor,postLight,sash,stovepipe} from './calOxfordNorthJoinery.js'
import {gable} from './calYaleSouthRakes.js'
import {fence} from './calYaleEastBlockDetail.js'
import {facet,skirt} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'

const gray=0x786e65,sand=0xddd3bb,olive=0x788173,white=0xeeeada,graphite=0x333d3b
const court=apron()
court.slab(-348.274,-342.677,-69.159,-62.383,0xa49888,M.GRAVEL,.144)
court.slab(-359.517,-344.944,-63.482,-61.901,0xb5aa95,M.CONCRETE,.154)
court.slab(-356.823,-349.758,-76.073,-72.24,0x766345,M.SOIL,.148)
court.slab(-360.17,-355.492,-66.712,-62.079,0xb9af9c,M.CONCRETE,.151)

export function sectional(q,l,w,h,c,trim,m=4,n=4){
 q.box(0,h/2,-.07,w+.13,h,.174,tint(c,.837),M.PLANK,15)
 q.front(0,h/2,.032,w,h-.084,c,M.PLANK)
 for(let s of [-1,1])q.box(s*(w/2+.034),h/2,.036,.141,h,.174,trim,M.PLANK,29)
 q.box(0,h-.038,.03,w+.281,.126,.237,trim,M.PLANK,29)
 if(l){
  const A=(h-.166)/n,D=(w-.188)/m
  for(let i=0;i<n;i++){
   for(let j=0;j<m;j++){
    const x=(j+.5-m/2)*D,y=.065+(i+.5)*A
    q.front(x,y,.039,D-.088,A-.078,tint(c,.775),M.PLANK)
    q.front(x,y,.043,D-.139,A-.121,tint(c,1.048),M.PLANK)
   }
   q.front(0,.081+A*i,.047,w-.1,.018,tint(c,.769),M.PLANK)
  }
  q.box(0,h*.389,.082,.183,.043,.088,graphite,M.METAL)
 }
}
function porchRoof(f,l){
 const plane=[-359.142,-65.772,-350.575,-65.767,-350.602,-62.873,-359.12,-62.912]
 const y=(x,z)=>2.757-.393*(z+62.905)
 facet(f,plane,y,gray,M.SHAKE,.124,white)
 skirt(f,plane,y,.157,white)
 for(let x of [-358.889,-355.765,-352.821,-350.798]){
  f.box(x,1.362,-63.113,.142,2.552,.142,olive,M.PLANK,13)
  f.box(x,.484,-63.114,.281,.704,.282,sand,M.STUCCO,31)
  if(l)f.box(x,.856,-63.114,.311,.087,.31,white,M.STONE,31)
 }
 f.box(-354.858,2.61,-63.067,8.357,.183,.167,white,M.PLANK,13)
}
function rear(f,l,g){
 if(g){
  solids(g,f,[[-359.172,-350.749,-71.984,-64.637],[-353.758,-350.731,-66.453,-63.176],
   [-350.911,-345.181,-69.146,-63.332]])
  for(let x of [-358.889,-355.765,-352.821,-350.798])g.rect(f,x,-63.113,.302,.301,.03)
 }else{
  const q=f.sub(-350.749,-68.31,-pi/2)
  q.box(0,2.614,-4.211,7.347,5.192,8.423,sand,M.CLAP,15)
  gable(q,l,7.347,8.423,5.108,6.58,{c:gray,side:sand,trim:white,vent:true,base:5.175,rake:.341})
  sash(q,l,.181,4.209,1.813,1.632,2,.214,white)
  const r=f.sub(-345.173,-66.271,-pi/2+.014)
  r.box(0,1.324,-2.857,5.74,2.612,5.714,olive,M.CLAP,15)
  gable(r,l,5.74,5.719,2.713,3.758,{c:gray,trim:white,side:olive,over:.322,base:2.621})
  sectional(r,l,4.62,2.391,0xc4bda7,white,5,4)
  postLight(r,l,2.673,2.049)
  const side=f.sub(-355.011,-64.636)
  for(let x of [-2.668,.194,2.976])sash(side,l,x,4.252,1.374,1.299,2,.623,white)
  side.box(2.781,1.377,.289,2.957,2.683,2.345,sand,M.CLAP,29)
  cottageDoor(side,l,-.523,.159,graphite,.879,white)
  sash(side,l,-2.844,1.531,1.487,1.321,2,.46,white)
  porchRoof(f,l)
  stovepipe(f,l,-354.494,-68.863,6.221,.989,0x66645d,true)
  if(l){
   const R=rng(866)
   for(let k=0;k<5;k++)bush(f,-356.729+k*1.67,.134,-72.626,.617,1.18,0x58733a,R,1)
   for(let x of [-359.447,-357.541,-354.26])tuft(f,x,.137,-62.497,.648,.452,0x799248,R)
  }
 }
 fence(f,l,g,-346.984,-76.233,-359.946,-76.281,1.74,0x826048,.133,.009)
}
export const yaleRear=site(59066,rear,(f,g)=>rear(f,0,g),court)
