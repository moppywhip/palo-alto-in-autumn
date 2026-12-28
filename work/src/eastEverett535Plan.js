// The Mia, 535 Everett. The two pedestrian approaches climb to the same
// podium. The garage driveway in between drops into the ground below it.
import {pi,clamp} from './palette.js'
import {surveyAprons} from './surveyAprons.js'

export const deck=1.524,street=.15,walk=-291.467
export const cabana=[569.581,574.438,-323.546,-307.835]
export const stair={x:574.185,w:2.069,start:-293.857,end:-297.839,gate:-299.699,count:10}
export const drive={x:579.375,w:6.186,start:-291.773,end:-299.905,gate:-301.482,y:-1.103}
export const incline={x:593.499,w:8.408,start:-292.79,end:-302.532,gate:-304.543}
export const gateZ=-299.961,edge=582.061,wall=-301.614
const land=-352.461
const house=[
 edge,-344.072,583.443,-344.072,583.443,-347.462,589.106,-347.462,
 589.106,-345.76,599.249,-345.76,599.249,-346.83,604.389,-346.83,
 604.389,-344.187,605.324,-344.187,605.324,-301.899,604.014,-301.899,
 604.014,-298.637,598.695,-298.637,598.695,incline.gate,588.961,incline.gate,
 588.961,wall,edge,wall
]
export const slope=(z,r)=>street+((r.y??deck)-street)*clamp((z-r.start)/(r.end-r.start))
export function grade535(x,z){
 if(x<567||x>612.749||z>walk||z<incline.gate-.121)return null
 if(Math.abs(x-drive.x)<drive.w*.5+.061&&z>=drive.gate-.121)return slope(z,drive)
 if(Math.abs(x-stair.x)<stair.w*.5+.071&&z>=stair.gate-.092)return slope(z,stair)
 if(Math.abs(x-incline.x)<incline.w*.5+.08)return slope(z,incline)
 if(x>568.258&&x<575.251&&z>stair.start)return street
 return null
}
export function install535(d){
 const main=d.b.find(r=>r[0]===65480)
 if(!main)return
 main[2]=25.894
 main[4]=house.slice()
 main[5]=6
 main[6]=12.226
 main[7]=[12,14,15,16]
 // The small building is a single-storey amenity room over the garage,
 // on the same parcel. Keep the survey type for the housing indexes.
 const low=d.b.find(r=>r[0]===57839)
 if(low){
  const [x,X,z,Z]=cabana
  low[2]=4.819
  low[3]=0
  low[4]=[X,z,x,z,x,Z,X,Z]
 }
 // Move two isolated canopy centroids to their planting beds. Preserve
 // the city's surveyed line of three street magnolias.
 if(d.t)for(let t of d.t){
  if(t[0]===597&&t[1]===-296)t[0]=598.714
  if(t[0]===611.75&&t[1]===-336.25)t[0]=611.291
 }
 if(!d.s||!d.k)return
 surveyAprons(d,[[drive.x,-288.068,pi+.001245,drive.w*.5+.516,1.429,.515]],65480)
 // The vehicle ramp is wholly inside this tile. Keep the sidewalk and
 // the cuts made for other apartments on Everett.
 const i=d.s.findIndex(([k,p])=>k===0&&p[0]===532&&p[1]===-304)
 if(i<0)throw Error('The 535 Everett garage needs its land tile')
 const a=drive.x-drive.w*.5,b=drive.x+drive.w*.5,t=drive.start,n=drive.gate-.103
 d.cutwalk[i]=(d.cutwalk[i]||[d.s[i]]).map(([k,p,...holes])=>[
  k,p,...holes,[a,n,b,n,b,t,a,t]
 ])
}
export function walls535(f,g){
 const block=(x,X,z,Z,r=.036)=>g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r)
 // Retaining walls with a clear passage up both stairs and down to the
 // grille. Only the public side of the three entrances is accessible.
 block(567.178,611.885,land,-305.162)
 block(567.213,573.11,-306.111,-296.393)
 block(571.651,573.152,-296.565,-294.393)
 block(575.213,576.311,-304.392,-292.387)
 block(582.411,589.287,-305.912,-294.186)
 block(582.434,583.731,-294.399,-292.131)
 block(597.695,610.662,-305.418,-294.414)
 block(573.056,576.184,-305.194,-299.711)
 block(574.333,581.77,-305.344,-301.617)
 block(581.646,588.977,-305.429,-301.591)
 block(604.174,611.836,-305.169,-301.896)
 for(let r of [drive,stair,incline]){
  const {x,w,gate}=r
  g.wall(x-w*.5,gate,x+w*.5,gate,.109)
 }
 g.wall(567.174,-352.417,567.174,-298.331,.069)
 g.wall(611.834,-352.407,611.834,-301.731,.088)
 g.wall(567.174,-352.427,611.791,-352.427,.082)
}
