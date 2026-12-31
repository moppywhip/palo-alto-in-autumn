// A low white-flowering bed separates the two curb cuts. The
// accessible approach comes in across its northern side, alongside
// the short bent-tube stand and the two painted queue crossings.
import {M,rng,tint,pi} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {lip} from './calYaleLots.js'
import {cabinet} from './calOxfordJackPrint.js'
import {bollard} from './calAshPlan.js'
const steel=0x979e9b,white=0xf4edde,dark=0x423f40
const roses=[-4.881,2.107,3.551,2.102,6.348,4.357,5.242,6.612,-1.117,6.413,-2.332,5.611]
const corner=[-217.91,-108.147,-217.927,-109.173,-216.149,-109.401,
 -213.334,-110.356,-211.352,-111.031,-210.712,-109.537,-211.825,-108.109]
const along=[-243.583,-108.329,-243.293,-109.207,-241.638,-110.985,-239.026,-112.277,
 -236.927,-112.718,-235.784,-113.093,-228.737,-111.617,-229.311,-108.242]
const border=[-208.481,-140.231,-201.586,-140.12,-202.734,-135.371,-203.818,-135.808,-206.545,-137.026]
export function walkPaving(p,f,q){
 p.put(q,roses,.183,0x824932,M.SOIL)
 p.put(f,corner,.177,0x755437,M.SOIL)
 p.put(f,along,.176,0x939053,M.GRASS)
 p.put(f,border,.181,0x885b3b,M.SOIL)
 const sidewalk=[3.527,2.066,5.49,2.069,5.43,.083,7.297,.135,13.671,1.026,13.014,2.738,
  8.949,1.946,6.437,4.182]
 p.put(q,sidewalk,.158,0xbdb6ac,M.CONCRETE)
}
function rack(q,g,l){
 const a=q.sub(5.483,3.875,-.814)
 if(g)return g.rect(a,0,0,1.807,.237,.038)
 for(let s of [-1,1]){
  a.pole(.878*s,0,.136,.441,.039,steel,M.METAL,.039,7,false)
  a.pipe([.878*s,.569,0],[.794*s,.662,0],.039,steel,M.METAL,.039,7,false)
  a.pole(.878*s,0,.151,.035,.081,steel,M.METAL,.081,8)
 }
 a.pipe([-.796,.66,0],[.796,.66,0],.039,steel,M.METAL,.039,8,false)
 if(l===2)for(let i of [-1,0,1])a.pole(i*.652,0,.165,.494,.019,steel,M.METAL,.019,6,false)
}
export function hydrant(q,l){
 const yellow=0xe5ae28,edge=0xefbe43
 q.pole(0,0,0,.724,.132,yellow,M.METAL,.142,9)
 q.pole(0,0,.689,.174,.179,edge,M.METAL,.056,10)
 q.pipe([-.219,.567,0],[.218,.567,0],.085,yellow,M.METAL)
 q.pipe([0,.413,.091],[0,.413,.257],.103,yellow,M.METAL)
 if(l){
  q.pipe([0,.419,.215],[0,.419,.251],.123,edge,M.METAL)
  q.pipe([0,.419,.236],[0,.419,.298],.043,0x997435,M.METAL,.032,5)
  q.pole(0,0,.032,.071,.166,0x9f803f,M.METAL,.168,8)
 }
}
function board(f,g,l){
 if(g){
  bollard(g,f,-212.949,-109.865,.164)
  bollard(g,f,-214.118,-109.013,.091)
  bollard(g,f,-212.243,-110.221,.042)
  bollard(g,f,-214.013,-106.266,.196)
  return
 }
 const a=f.sub(-212.949,-109.865,-.588)
 a.box(0,2.242,0,.22,4.376,.231,dark,M.METAL,31)
 a.box(0,.267,0,.379,.211,.354,steel,M.METAL,31)
 cabinet(a.sub(0,.319,0,3.983),l,1.658,.333)
 cabinet(a.sub(0,-.308,pi,3.983),l,1.651,.302)
 const b=f.sub(-212.243,-110.221,-1.406)
 b.pole(0,0,.149,2.422,.034,steel,M.METAL,.034,6)
 b.box(0,2.322,0,.812,.696,.039,white,M.METAL)
 b.disk(0,2.322,.036,.342,.326,0xbe5451,M.MATTE,18)
 b.front(0,2.321,.041,.569,.114,white,M.MATTE)
 if(l){
  sign(b,0,2.486,.046,.48,.069,'DO NOT',white,'Sans',718,5)
  sign(b,0,2.147,.046,.481,.081,'ENTER',white,'Sans',718,5)
 }
 const v=f.sub(-214.118,-109.013)
 v.pole(0,0,.149,6.706,.056,0xc7c7c2,M.METAL,.032,8)
 v.pole(0,0,6.833,.117,.053,steel,M.METAL,.019,6)
 hydrant(f.sub(-214.013,-106.266,-.12,.139),l)
}
export function walkDetails(f,q,l,g){
 board(f,g,l)
 rack(q,g,l)
 const edge=(r,p,h)=>{
  for(let j=0;j<p.length-2;j+=2){
   lip(r,g,l,p[j],p[j+1],p[j+2],p[j+3],h,.063)
  }
 }
 edge(q,roses,.176);edge(f,corner,.163);edge(f,border,.17);edge(f,along,.148)
 if(g)return
 const rand=rng(228041)
 let sprays=0
 for(let [x,z]of [[-3.742,2.771],[-2.375,2.806],[-1.541,4.357],[.139,3.291],[.255,5.533],
  [1.789,2.816],[2.047,4.727],[3.031,5.878],[3.494,3.774],[4.747,5.073]]){
  bush(q,x,.179,z,.353,.618,tint(0x486c2c,rand.b(.763,1.117)),rand,l===2?2:1,0xfff3d4)
  // The blooms in the original planter show even from the bike lane.
  // Give each cluster a different orientation and height.
  if(l)for(let i=0;i<(l===2?12:7);i++){
   const j=sprays++*2.399,dy=.213*Math.sin(j*.561),r=.31-Math.abs(dy)*.36
   const b=q.sub(x+Math.cos(j)*r,z+Math.sin(j)*r,j-pi*.5)
   b.disk(0,.565+dy,0,.047,.043,0xfff3da,M.MATTE,6)
   if(l===2)b.disk(0,.565+dy,.006,.016,.015,0xe5ba55,M.MATTE,5)
  }
 }
 if(!l)return
 for(let [x,z]of [[-216.293,-108.92],[-214.134,-109.015],[-212.29,-109.481],
  [-211.649,-109.686],[-203.163,-138.099],[-205.086,-139.144],[-204.092,-137.774]]){
  bush(f,x,.179,z,.433,.569,0x45572f,rand,1)
 }
 for(let i=0;i<15;i++){
  const x=-240.731+.789*i
  tuft(f,x,.17,-109.121-.682*rand(),.437,.421,rand.pick([0x938b44,0x868344]),rand)
 }
}
