// Passenger subway at the north end of the depot. Coordinates in the
// track frame. West ramp returns on itself. The east ramp climbs to the
// lower plaza, which has a separate flight of steps up to the platform.
import {pi,sin,cos,min,max,mix,clamp,M,abs} from './palette.js'
import {pathLevel,buildPatch,wall,ribbon,position} from './pathPaving.js'
import {platformY,eastJoin} from './stationPlan.js'
export const low=-2.944,apron=-.932
export const north=-113.176,south=-109.75,center=(north+south)/2
export const west=-235.621,east=-198.652
export const westLip=-226.969,westWall=-232.058
export const topWest=-115.287,bottomWest=-137.198,endWest=-139.72
export const eastLip=eastJoin,right=-202.324
export const edge=-201.118
export const cutName='Depot passage'
export const subway={street:cutName,grade:(x,z)=>pathLevel(x,z,true)?.y??low}
export const atDepot=(x,z)=>x>=west-.02&&x<=east+.02&&z>=-142.04&&z< -100.13&&!!pathLevel(x,z,true)
export const aboveDepot=(x,z)=>x>=west&&x<=eastLip&&z>=north&&z<=south||
 x>=-229.396&&x<=westLip&&z>=topWest&&z<north
const paving=0xbaa997,sidewalk=0xc1bcb2,weathered=0xb4a994
const lower={lower:true,cut:true},raised={upper:true,cut:true},excavate={cut:true}
const rectangle=(a,b,z,Z,y,h,col,w,opt,name=cutName)=>
 ribbon([a,z],[b,z],[b,Z],[a,Z],y,h,name,col,M.CONCRETE,w,opt)
const deck=(a,b,z,Z,y=platformY,h=y)=>rectangle(a,b,z,Z,y,h,sidewalk,10,raised,'Depot platform')
const path=(a,b,z,Z,y,h=y)=>rectangle(a,b,z,Z,y,h,paving,9,lower)
export const retaining=[],stairs=[],rails=[]
const under=(a,b,c,d,r=.108)=>wall([a,b],[c,d],r,-1)
const fence=(a,b,c,d,r=.085)=>wall([a,b],[c,d],r,1)
function guard(a,b,c,d,y,h=y,level=0,hand=true){
 wall([a,b],[c,d],.088,level)
 rails.push([[a,y,b],[c,h,d],hand])
}
function side(a,b,c,d,y,h,v,w,level=0,hand=true){
 retaining.push([[a,y,b],[c,h,d],[c,w,d],[a,v,b]])
 guard(a,b,c,d,v,w,level,hand)
}
// The level passage, with two square panels of pavement lights in its
// roof, runs under both tracks. All staircases turn through 90 degrees.
rectangle(west,eastLip,north,south,low,low,paving,9,{...lower,roofed:true})
path(eastLip,east,north,south,low)
under(west,north,-229.396,north)
under(westLip,north,eastLip,north)
under(right,north,edge,north)
under(-232.482,south,eastLip,south)
under(right,south,east,south)
under(west,north,west,south)
under(east,north,east,south)

// Direction follows z from the landing at the tunnel to the upper end.
function flight(x,X,z,Z,n,y,h,landing=0){
 const step=(Z-z-landing)/n,lift=(h-y)/n
 const marks=[]
 let a=z
 for(let j=0;j<n;j++){
  const Y=y+(j+1)*lift
  if(landing&&j===Math.floor(n/2)){
   path(x,X,a,a+landing,Y-lift)
   a+=landing
  }
  rectangle(x,X,a,a+step,Y,Y,j%3?weathered:0xb4aa96,17,lower)
  marks.push([a,a+step,Y-lift,Y])
  a+=step
 }
 stairs.push({x,X,z,Z,n,y,h,marks})
 under(x,z,x,Z,.125);under(X,z,X,Z,.125)
}
flight(west,-232.482,south,-101.465,21,low,platformY,1.321)
path(west,-232.482,-101.465,-100.224,platformY)
under(west,-101.465,west,-100.224)
under(-232.482,-101.465,-232.482,-100.224)
fence(west,south,-232.482,south)
flight(eastLip,right,north,-121.603,21,low,platformY,-1.369)
flight(eastLip,right,south,-105.702,12,low,apron)

// Double run between the southbound platform and the station lot.
const turn=-1.254
path(-229.396,westLip,north,-115.079,low)
path(-229.396,westLip,-115.079,bottomWest,low,turn)
path(westWall,westLip,bottomWest,endWest,turn)
path(westWall,-229.591,bottomWest,topWest,turn,platformY)
side(westLip,north,westLip,-115.079,low,low,platformY,platformY,-1,false)
side(westLip,-115.079,westLip,bottomWest,low,turn,platformY,platformY)
side(westLip,bottomWest,westLip,endWest,turn,turn,platformY,platformY)
side(westLip,endWest,westWall,endWest,turn,turn,platformY,.137)
side(westWall,endWest,westWall,bottomWest,turn,turn,.137,.137)
side(westWall,bottomWest,westWall,topWest,turn,platformY,.137,platformY)
// Close the volume right down to the inner edge of the lower flight.
side(-229.396,bottomWest,-229.396,topWest,turn,low,turn,platformY)
buildPatch([[-229.591,turn,bottomWest],[-229.396,turn,bottomWest],[-229.396,platformY,topWest],[-229.591,platformY,topWest]],
 'Ramp divider',0xbab3a4,M.CONCRETE,33,{cut:true})
under(-229.396,topWest,-229.396,north)
guard(-229.493,topWest,westLip,topWest,platformY,platformY,1)
deck(-235,westWall,-126.181,-122.187,.139,platformY)
deck(-235,westWall,-122.187,topWest)
deck(westWall,westLip,endWest,-144,platformY,.146)
deck(-236.154,westLip,topWest,south)
deck(-236.154,west,south,-100.224)
deck(-232.482,westLip,south,-100.224)
deck(-236.154,westLip,-100.224,-53.068)
for(const x of [west,-232.482])fence(x,south,x,-100.224,.129)

// The east portal's sealed sides separate the ramp from two flights.
// Keep the low opening under the glass-block window clear on the landing.
path(edge,east,north,-115.237,low)
path(edge,east,-115.237,-140.107,low,apron)
side(east,north,east,-115.237,low,low,apron,apron)
side(east,-115.237,east,-140.107,low,apron,apron,apron)
side(edge,north,edge,-115.237,low,low,apron,apron)
side(edge,-115.237,edge,-140.107,low,apron,apron,apron)
guard(east,south,east,north,apron)
guard(right,south,east,south,apron)
for(const x of [eastLip,right]){
 fence(x,-121.603,x,-105.702,.125)
}
deck(eastLip,right,-144,-121.603)
side(right,-144,right,-140.107,.137,apron,platformY,platformY)
side(right,-140.107,right,-121.603,apron,apron,platformY,platformY)
side(eastLip,-105.702,eastLip,-98.818,apron,apron,platformY,platformY)
const plaza=(x,X,z,Z,y=apron,h=y)=>rectangle(x,X,z,Z,y,h,0xb9b3a6,11,excavate,'Alma forecourt')
plaza(right,-192.782,-144,-140.107,.139,apron)
plaza(right,edge,-140.107,north)
plaza(east,-192.782,-140.107,north)
plaza(east,-192.782,north,south)
plaza(right,-192.782,south,-98.818)
plaza(eastLip,right,-105.702,-98.818)
// Outside the pickup lane the ground returns to the game's street datum.
function slope(x,X,z,Z,y,h,Y,H,grass=false){
 return buildPatch([[x,y,z],[X,h,z],[X,H,Z],[x,Y,Z]],grass?'Alma bank':'Alma forecourt',
   grass?0x8e924c:0xb5ac9e,grass?M.GRASS:M.CONCRETE,grass?32:11,{cut:true,skin:grass?0:2})
}
// The short passenger loading bay is two car widths. Flatten both
// wheel tracks and keep the vertical transition in the eastern bank.
export const taxiY=apron-.111,taxiX=-192.782,outerX=-186.551
const radius=-89.632
const lanes=[[-144,.139,.139,outerX],[-140.107,taxiY,apron,outerX],[-119.1,taxiY,apron,outerX],
 [-101.93,taxiY,apron,outerX],[-98.818,taxiY,apron,outerX],[-94.82,-.762,apron,-187.12],
 [-91.144,-.498,apron,-188.799],[radius,apron,apron,-189.753]]
for(let i=1;i<lanes.length;i++){
 const [z,y,h,x]=lanes[i-1],[Z,Y,H,X]=lanes[i]
 // Gradually return to the sloped walk north of the old cedar.
 const pickup=i>=5
 const lane=[[taxiX,y,z],[x,y,z],[X,Y,Z],[taxiX,Y,Z]]
 const l=i>=6?mix(taxiX,x,.243):taxiX,r=i>=5?mix(taxiX,X,.243):taxiX
 if(pickup)buildPatch([[taxiX,h,z],[l,y,z],[r,Y,Z],[taxiX,H,Z]],'Forecourt',sidewalk,M.CONCRETE,11,excavate)
 lane[0][0]=l;lane[3][0]=r
 buildPatch(lane,'Loading zone',0x6d6968,M.ROAD,23,{cut:true,skin:1})
 slopeAt(x,X,z,Z,y,Y)
}
function slopeAt(x,X,z,Z,y,Y){
 buildPatch([[x,y,z],[-182.53,.139,z],[-182.53,.139,Z],[X,Y,Z]],'Alma walk',sidewalk,M.CONCRETE,11,excavate)
}


// The concave corner at the foot of the east headhouse is paved. A
// quarter-round stair turns from facing the shed to facing Alma Street.
export const fanX=-202.861,fanZ=-95.599,fanInner=.645,fanOuter=3.219
export const arc=(r,a)=>[fanX+r*cos(a),fanZ-r*sin(a)]
export const fanRows=[]
deck(eastLip,fanX,fanZ-fanInner,radius)
deck(fanX,fanX+fanInner,fanZ,radius)
const bands=9
for(let i=0;i<=bands;i++){
 const r=i?mix(fanInner,fanOuter,(i-1)/bands):0
 const R=i?mix(fanInner,fanOuter,i/bands):fanInner
 const y=mix(platformY,apron,i/bands)
 const row=[]
 for(let j=0;j<12;j++){
  const a=j*pi/24,b=(j+1)*pi/24
  const u=arc(r,a),v=arc(r,b),U=arc(R,a),V=arc(R,b)
  ribbon(u,v,V,U,y,y,'Alma steps',sidewalk,M.CONCRETE,17,excavate)
  row.push([u,v,U,V])
  if(i===bands){
   const perimeter=(t)=>[mix(fanX+fanOuter,fanX,clamp(t*2-1)),mix(fanZ,fanZ-fanOuter,clamp(t*2))]
   ribbon(U,V,perimeter((j+1)/12),perimeter(j/12),apron,apron,'Alma forecourt',sidewalk,M.CONCRETE,10,excavate)
  }
 }
 if(!i)continue
 plaza(eastLip,fanX,fanZ-r,fanZ-R,y)
 plaza(fanX+r,fanX+R,fanZ,radius,y)
 fanRows.push({r,R,y,row})
}
plaza(fanX+fanOuter,-192.782,-98.818,radius)

retaining.push([[eastLip,apron,fanZ-fanOuter],[eastLip,platformY,fanZ-fanInner],[eastLip,platformY,fanZ-fanInner],[eastLip,platformY,fanZ-fanOuter]])
guard(eastLip,fanZ-fanOuter,eastLip,fanZ-fanInner,platformY,platformY)
for(const x of [-204.528,-202.421,-200.942]){
 const a=x<fanX?[x,fanZ-fanInner]:[fanX+fanInner,-92.486]
 const b=x<fanX?[x,fanZ-fanOuter]:[fanX+fanOuter,-92.486]
 guard(...a,...b,platformY,apron)
}
guard(...arc(fanInner,.741),...arc(fanOuter,.741),platformY,apron)
side(fanX+fanInner,radius,fanX+fanOuter,radius,apron,apron,platformY,apron)

// The separate steps off the short end of the waiting shelter.
const lead=-198.73,foot=-195.202
export const courtStep={lead,foot,z:-55.533,Z:-52.069,n:10,h:-1.036}
const {z,Z,n,h}=courtStep
deck(-200.588,lead,z,Z)
for(let i=0;i<n;i++){
 const x=mix(lead,foot,i/n),X=mix(lead,foot,(i+1)/n),y=mix(platformY,h,(i+1)/n)
 plaza(x,X,z,Z,y)
}
for(const v of [z,Z]){
 guard(lead,v,foot,v,platformY,h)
 guard(-200.588,v,lead,v,platformY)
}
const turnCourt=-192.889
slope(foot,turnCourt,z,Z,h,-.725,h,-.725)
slope(turnCourt,-190.195,z,Z,-.725,.118,-.725,.118)
// The shade of the trees and fallen needles cover this sloping bank.
const sheet=(x,X,z,Z,y,h,Y,H)=>slope(x,X,z,Z,y,h,Y,H,true)
sheet(-200.588,-195.202,-52.069,-46.74,.097,h,.105,.105)
sheet(-195.202,turnCourt,-52.069,-46.74,h,-.725,.105,.105)
sheet(turnCourt,-190.195,-52.069,-46.74,-.725,.118,.105,.109)
const grades=[
 [radius,apron,apron,apron],[-83.316,.147,-.732,-.916],[-76.203,.294,-.491,-.736],
 [-70.432,.423,-.359,-.592],[-63.165,.427,-.477,-.791],[-58.227,.376,-.691,-.942],
 [z,platformY,h,-.725]
]
for(let i=1;i<grades.length;i++){
 const [a,u,v,w]=grades[i-1],[b,U,V,W]=grades[i]
 sheet(-200.588,-195.202,a,b,u,v,U,V)
 sheet(-195.202,turnCourt,a,b,v,w,V,W)
 const e=t=>-182.53-min(7.665,max(0,(t+75)*.397))
 const pts=[[turnCourt,w,a]]
 if(i===1)pts.push([taxiX,apron,a],[-189.753,apron,a])
 pts.push([e(a),.119,a],[e(b),.119,b],[turnCourt,W,b])
 buildPatch(pts,'Alma bank',0x899149,M.GRASS,31,{skin:0,cut:true})
}
// Retaining cheek along the north side of the shelter.
guard(fanX+fanInner,radius,-200.588,radius,platformY)
for(const [a,b] of [[radius,-72.813],[-55.615,z]]){
 guard(-200.588,a,-200.588,b,platformY,platformY,1)
 retaining.push([[-200.588,apron,a],[-200.588,apron,b],[-200.588,platformY,b],[-200.588,platformY,a]])
}
for(const j of [z,Z]){
 const h0=j===z?-.035:.097
 retaining.push([[-200.588,h0,j],[lead,h0,j],[lead,platformY,j],[-200.588,platformY,j]])
 retaining.push([[lead,h0,j],[foot,h,j],[foot,h,j],[lead,platformY,j]])
}
retaining.push([[fanX+fanOuter,apron,radius],[-200.588,apron,radius],[-200.588,platformY,radius],[fanX+fanOuter,apron,radius]])
