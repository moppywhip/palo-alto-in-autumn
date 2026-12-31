// Green Library seats are in the same local frame as the public rooms.
// Each Lane row gives chair type, centre, facing unit vector, approach
// side and guest outfit. Zero leaves the seat free for a visitor.
import seats from '../geo/stanford/green-library-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {cos,sin,atan2,pi,rng} from './palette.js'
import {seated,looking,browsing,talk} from './pose.js'

const [x0,z0,frame]=seats.frame,c=cos(frame),s=sin(frame)
const entry=6.77,upper=11.72
function point(x,z){
 return {x:x0+c*x-s*z,z:z0+s*x+c*z}
}

// The ground floor and the exhibition rooms occupy the same part of
// the map. Use eye height to distinguish the two levels.
export function libraryArea(x,z,y){
 if(x< -1945||x> -1760||z<795||z>1005)return
 const u=c*(x-x0)+s*(z-z0),v=c*(z-z0)-s*(x-x0)
 if(u>58&&u<68&&v> -117&&v< -103)return 'Coupa Café'
 if(y>10.8){
  if(u> -28.9&&u< -16.55&&v> -66.8&&v< -12.86)return 'Lane Reading Room'
  if(u> -16.55&&u<13.8&&v> -53.24&&v< -36.46)return 'Munger Rotunda'
  if(Math.abs(u)<8.2&&v> -36.46&&v< -12.86)return 'Peterson Gallery'
 }
 if(u> -36.4&&u<37.2&&v> -76.2&&v<19.4||u*u+(v-32.36)**2<14.5**2)return 'Green Library'
 if(u> -26.4&&u<56.1&&v> -142&&v< -62)return 'Green Library'
}

export function libraryVisitors(crowd){
 if(!connected)return
 const rows=crowd.nav.seatRows??=[],original=crowd.r
 crowd.r=rng(19341919)
 function chair(x,z,angle,side,base,height,style,kind){
  const center=frame+angle,u=cos(center),v=sin(center)
  const screen=kind==='screen',desk=screen||kind==='oak'||kind==='swivel'
  const foot=screen?.281:0
  if(!style){
   rows.push({...point(x,z),site:'Green Library',center,u,v,base,side,layer:0,
    raise:height-.465,foot,survey:true,aisle:desk,corner:desk,tilt:screen?-.193:desk?-.423:.058})
   return
  }
  const reader=crowd.design(seated,style)
  const support={raise:height/reader.s-.465,foot:foot/reader.s,bench:true,lap:'both'}
  if(desk){
   // The wrists rest at the keyboard or at the edge of a splayed book.
   const top=(screen?1.063:.839)/reader.s
   support.lap=screen?0:-1
   support.side=side
   support.leadHand=1
   support.rests=[screen?[.422/reader.s,top,-.115/reader.s]:null,
                  [.402/reader.s,top,.131/reader.s]]
   if(!screen)support.table={plate:{y:base+.839}}
  }
  crowd.static.push({...reader,...point(x,z),y:base,a:center,support})
 }
 // Two curved stone benches face the scalloped fountain.
 for(let arc=0;arc<2;arc++){
  for(let j=-5;j<=5;j++){
   const a=arc*pi+j*.198
   const k=arc?(j===-3?22:j===2?29:0):(j===-1?27:j===0?25:0)
   chair(-.158+9.273*cos(a),32.359+9.273*sin(a),a+pi,j<0?1:-1,6.217,.484,k)
  }
 }
 for(const [i,[x,z,u,v,y]] of seats.garden.entries()){
  for(const sign of [-1,1]){
   chair(x+u*sign*.411-v*.023,z+v*sign*.411+u*.023,atan2(u,-v),-sign,
         y,.498,i===1&&sign>0?35:0)
  }
 }
 // Benches across the quiet ends of the entrance hall.
 for(const x of [-12.19,12.19])for(const z of [-4.78,-9.848]){
  for(const sign of [-1,1])chair(x+sign*.474,z-.022,-pi/2,sign,entry,.543,0)
 }
 const level={oak:.496,swivel:.47,screen:.734,lounge:.468}
 for(const [kind,x,z,dx,dz,side,style] of seats.lane){
  chair(x,z,atan2(dz,dx),side,upper,level[kind],style,kind)
 }
 function guest(x,z,y,a,act,k,colour){
  crowd.static.push({...crowd.design(act,k),...point(x,z),y,a:a+frame,c:colour})
 }
 // Keep the broad stair, the six doorways and the corners of the
 // exhibition route clear. Two visitors are reading the case labels.
 guest(-.83,-6.29,entry,1.293,talk,32,0x4b5458)
 guest(-.144,-4.341,entry,-1.866,talk,27,0x8a4935)
 guest(-6.343,-19.849,upper,3.076,browsing,31,0x445953)
 guest(6.284,-29.774,upper,.127,browsing,26,0x6b4235)
 guest(4.553,-51.67,upper,-1.754,looking,30,0x9e663c)
 guest(-27.438,-30.26,upper,3.014,looking,25,0x415c76)
 guest(-17.961,-38.986,upper,.08,browsing,21,0x74474c)
 crowd.r=original
}
