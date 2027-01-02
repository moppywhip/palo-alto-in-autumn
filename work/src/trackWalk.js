// Embarcadero Bike Path. The centre takes two bends alongside the
// clinic and a shallow offset at Stanford Stadium. Retain the through
// line outside the cut at Homer, including the sidewalk to the clinic.
import {abs,atan2,cos,sin,min,max,pi,hypot,smooth,clamp,ceil,mix,M} from './palette.js'
import {Frame} from './mesh.js'
import {westApproach,ramps} from './homerPlan.js'
import {level,ribbon,buildPatch,position,between,wall} from './pathPaving.js'
const nodes=[
 [-230.264,55.262],[-230.256,83.98],[-230.068,172],[-229.802,249],[-229.347,294.4],
 [-227.8,329.52],[-226.338,357.86],[-225.31,375],[-225.11,381.5],[-224.79,391.08],
 [-224.82,403.78],[-224.713,412.392],[-224.453,416.38],[-222.69,426.48],
 [-220.413,444.11],[-219.056,457.29],[-218.12,483.71],[-218.48,512.73],[-217.478,518.8],
 [-214.61,528.98],[-211.433,546.02],[-207.703,563.27],[-205.197,574.74],[-204.673,597.235],
 [-205.765,619.496],[-205.914,650.587],[-205.11,705.29],[-205.59,767.066],[-206.022,823.603],
 [-204.126,872.63],[-203.785,876.907],[-203.785,908.805],[-203.375,922.379],[-203.403,947.734],
 [-203.199,1027.721],[-203.502,1032.53],[-204.837,1040.67],[-205.219,1045.01],[-205.479,1052.712],
 [-204.71,1109.607],[-204.97,1158.003],[-205.301,1207.648],[-204.624,1265.447],
 [-205.266,1315.025],[-204.928,1360.402],[-204.269,1368.969],[-206.877,1394.113]
]
export const alongTrack=nodes
const links=[]
for(let i=1;i<nodes.length;i++){
 let [x,z]=nodes[i-1],[X,Z]=nodes[i]
 links.push({x,z,X,Z,slope:(X-x)/(Z-z)})
}
export const trailX=z=>{
 const q=links.find(t=>z<=t.Z)||links.at(-1)
 return q.x+(z-q.z)*q.slope
}
// At the south ramp the parking court and bike lane descend together.
export const trailY=z=>z<84?(z<=57.936?.455:z<60.555?mix(.455,.311,(z-57.936)/2.619):
 z<64.442?mix(.311,level,(z-60.555)/3.887):level):z>848?level+.273*smooth(859,881,z)*smooth(930,909,z):westApproach(z)
export const trailWidth=1.524
export function nearTrail(x,z,pad=0){
 return x>=-235-pad&&x<=-199+pad&&z>55-pad&&z<1394.16+pad&&abs(x-trailX(z))<trailWidth+pad
}
// The rail path lands above the kerb. Wheel around on the level
// asphalt before descending the vehicle apron to the Churchill crossing.
// Keep the path mesh at the surveyed corner. Its guide continues over
// the school drive's existing pavement.
const churchillApproach=[[-206.903,1394.103],[-212.487,1392.38],[-231.86,1391.749],[-271.203,1392.04],[-315.17,1392.812]]
const crossing=[-323.48,1396.22]
export const bankCrossings=[
 [[-227.783,329.5],[-241,329.874]],
 [[-224.72,412.42],[-226.375,412.414],[-233.816,411.994],[-242.412,410.704]],
 [[-211.454,546.024],[-219.41,547.761],[-223.199,546.73],[-226.878,542.923],[-230.15,538.043],[-231.886,532.579],[-231.521,528.03],[-226.57,515.061],[-227.416,511.69],[-231.095,507.626],[-239.521,501.482]],
 [[-205.79,619.51],[-218.88,619.417]],
 // Ease south of the market's small traffic island. End on the
 // wide landing at the yellow crosswalk, clear across both edges.
 [[-204.212,872.631],[-209.58,870.091],[-292.416,817.917],[-301.547,813.716],[-308.31,809.073]],
 [[-203.404,922.408],[-214.176,922.778]],
 [...churchillApproach,[-317.12,1391.57],[-318.28,1390.31],[-318.988,1389.991],[-319.87,1390.112],[-320.817,1391.207],[-322.196,1393.761],crossing]
]
export const plinth=[]
const gray=0x646365
const trim=0x999688
const label='Embarcadero Bike Path'
export const embPathName=label
const marks=new Set([...nodes.map(q=>q[1]),57.936,60.555,64.442,407.75,420,383,443,455,506,849,859,881,909,930])
for(let z=56;z<1394;z+=z<84||z>318&&z<510||z>850&&z<930?2:11)marks.add(z)
const cross=[...marks].sort((a,b)=>a-b)
for(let i=1;i<cross.length;i++){
 const z=cross[i-1],Z=cross[i],MZ=(z+Z)/2,lo=trailX(z),hi=trailX(Z),a=trailY(z),b=trailY(Z)
 const span=(c,d,y,h,color,mat,weight,tag=label,opt={})=>ribbon([lo+c,z],[lo+d,z],[hi+d,Z],[hi+c,Z],y,h,tag,color,mat,weight,opt)
 const w=trailWidth
 const concrete=MZ<84||MZ>876.9&&MZ<908.805
 const asphalt=MZ>319.5&&MZ<382?0x736f68:gray
 span(-w,w,a,b,concrete?0xb9b5aa:asphalt,concrete?M.CONCRETE:M.ROAD,8,label,{cut:true})
 for(let s of [-1,1]){
  span(s*w,s*(w+.077),a-.003,b-.003,trim,M.STONE,9)
  if(MZ<84||MZ>863&&MZ<919)continue
  const outer=w+.77
  const gap=MZ>=379&&MZ<392||MZ>=445&&MZ<461
  if(s>0&&gap)continue
  const crossway=s<0&&MZ>407&&MZ<418
  if(crossway)continue
  const u=s*(w+.077),v=s*outer
  const Y=max(a-.034,.115),H=max(b-.034,.115)
  span(u,v,Y,H,0x73563b,M.SOIL,24,'shoulder')
  if(a>.176||b>.176)plinth.push([[lo+v,z],[hi+v,Z],Y,H])
 }
}
function branch(axes,w,i){
 const offsets=[]
 for(let j=0;j<axes.length;j++){
  const [x,z]=axes[j],a=axes[max(0,j-1)],b=axes[min(axes.length-1,j+1)]
  const f=new Frame(null,x,z,atan2(b[1]-a[1],b[0]-a[0]))
  const offset=v=>[x-f.v*v,z+f.u*v]
  const y=j===0?trailY(z)-.009:i===1?[1.608,1.604,.965,.156][j]:i===4?.173:level-.009
  offsets.push([offset(-w),offset(w),y])
 }
 for(let j=1;j<offsets.length;j++){
  const [a,b,y]=offsets[j-1],[d,c,Y]=offsets[j]
  if(i===6&&j===axes.length-1){
   // The curved sidewalk at Churchill is part of stadiumDrive. Stop
   // the track here so the concrete has one continuous surface.
   const near=a[1]<b[1]?a:b
   // Continue the two-way path onto the corner through the planting
   // strip. Its two ends meet the stadium and track paving respectively.
   const back=[-314.0464,1389.0687],front=[-319.1389,1389.0605]
   buildPatch([position(back,.127),position(front,.127),
    position([-319.105,1390.295],.098),position([-319.077,1391.291],.139),position(near,y)],'link',0x85817c,M.ROAD,10,{skin:5})
   continue
  }
  ribbon(a,b,c,d,y,Y,i===1?'PAMF':'link',i<2?0xb5af9f:0x787571,i<2?M.CONCRETE:M.ROAD,10)
  if(i===1){plinth.push([a,d,y,Y],[b,c,y,Y])}
 }
}
for(let [i,p]of bankCrossings.entries())branch(i===6?[...churchillApproach,crossing]:p,[1.51,1.764,1.384,1.357,1.41,1.427,1.52][i],i)
for(let {west,rows,s,end} of ramps)if(west){
 const {C,D}=rows.at(-1)
 const z=D[1]+s*7.81,x=trailX(z)
 // Diverging pavement at the ends of the planted islands.
 const a=[x+.525,z],b=[x+2.213,z]
 ribbon(D,C,b,a,end-.001,trailY(z)-.013,'fork',0xb4b1a5,M.CONCRETE,10)
 const t=[trailX(D[1])+.924,D[1]]
 buildPatch([position(t,trailY(t[1])-.012),position(D,end-.005),position(a,trailY(z)-.013)],'fork',0xb3b2a5,M.CONCRETE,10)
 plinth.push([C,b,end,trailY(z)])
}
