// The first-floor drawing reproduced by Page & Turnbull (fig. 16) is
// registered to the two survey elevations. They share a single origin.
// The exterior returns, door motion, walkable outlines and fixtures all
// come from this plan. Upper hotel floors remain private.
import {Frame} from './mesh.js'
import {pi,abs} from './palette.js'
import {swing,swingPair} from './doors.js'

export const west=43.532,east=76.248,north=99.783,south=133.129,level=.162
export const axis=(east+west)/2
export const hallWidth=4.384,sideWidth=2.762,hallEnd=11.373,loungeEnd=25.874
export const sideAxis=16.227,hotelHalf=6.959
export const Ramona=b=>new Frame(b,east,south,-pi/2,level)
export const Hamilton=b=>new Frame(b,west,south,0,level)
export const corner=b=>new Frame(b,axis,south,0,level)
const sideDoor=b=>Ramona(b).sub(sideAxis,-1.339)
const hallDoor=b=>corner(b).sub(0,-2.211)

export const entrances235=[
 {frame:hallDoor,opening:2.076,span:hallWidth,main:true},
 {frame:sideDoor,opening:1.823,span:sideWidth,main:false}
]
export const walnut235=0x724426
export function hotelDoors(b,l,g,main,panels){
 const {frame,opening}=entrances235[main?0:1]
 swingPair(frame(b),l,g,opening,2.517,walnut235,0xc49c5b,panels)
}
const left=axis-hotelHalf,right=axis+hotelHalf
const sx=sideWidth/2,southReturn=south-sideAxis+sx,northReturn=south-sideAxis-sx
const a=0,y=level
const contains=(X,Z)=>{
 const d=south-Z,u=X-axis
 if(d<=0||d>=loungeEnd)return false
 if(d<hallEnd)return abs(u)<hallWidth*.5
 return abs(u)<hotelHalf||u>=hotelHalf&&X<east&&abs(d-sideAxis)<sx
}
export const lobby235={name:'Cardinal Hotel',x:axis,z:south,a,y,contains,hinges:4,frame:corner,half:east-axis,depth:loungeEnd,grid:[52,106.5,208,228,63,222],ceiling:4.692,lights:[]}
export const beamX=2.696
export const landing=[11.762,14.546,18.663,21.903,25.53]
export const chairs235=[]
for(let s of [-1,1]){
 chairs235.push([s*3.462,17.89,pi+s*.027],[s*5.526,17.882,pi-s*.031],
  [s*3.437,21.667,-s*.019],[s*5.446,21.68,s*.044])
}
export function lobbyGuests(dine,stand){
 const f=corner(null)
 stand(f.sub(-4.081,-13.136,.077),49)
 for(let [index,k] of [[0,27],[2,31],[5,35]]){
  const [x,d,a]=chairs235[index]
  dine(f.sub(x,-d,a),k)
 }
}
export const bigLights=[[0,5.621],[0,9.521],[-4.812,15.643],[4.806,15.643],[-4.806,21.841],[4.804,21.841],[9.721,sideAxis],[13.443,sideAxis]]
// Split the fixture volume into the same three rectangles as the floor
// so the bright skylight does not bleed into the dimmer corner restaurant.
const zones=[[-hotelHalf,hotelHalf,hallEnd,loungeEnd],[-hallWidth/2,hallWidth/2,0,hallEnd],[hotelHalf,east-axis,sideAxis-sx,sideAxis+sx]]
export const hallZones=zones.map(([u,U,d,D])=>({x:axis+(u+U)*.5,y,z:south-d,a,half:(U-u)/2,depth:D-d,ceiling:4.679,lights:[]}))
function light(u,d,h,r,k,c){
 const lamp=[...corner(null).p(u,h,-d),r,k,c]
 lobby235.lights.push(lamp)
 for(let i=0;i<zones.length;i++){
  const [x,X,z,Z]=zones[i]
  if(x<u&&u<X&&z<d&&d<Z)hallZones[i].lights.push(lamp)
 }
}
for(let [x,d]of bigLights)light(x,d,3.158,4.779,1.049,0xffdc9e)
for(let s of [-1,1]){
 for(let d of [3.414,7.552,10.386])light(s*1.688,d,2.438,3.842,.568,0xffd493)
 for(let d of [12.47,18.641,24.296])light(s*6.288,d,2.413,3.988,.592,0xffd89d)
 light(s*2.348,24.73,2.371,3.061,.804,0xffde9f)
 light(s*4.424,17.86,1.439,2.608,.487,0xffefcf)
 light(s*2.781,12.289,2.835,3.779,.685,0xffc77c)
}
light(.002,25.126,.602,3.546,1.792,0xff9847)
light(-3.997,12.679,2.941,3.629,1.074,0xffe6b8)
light(-4.362,13.543,2.099,2.598,.622,0xffd59d)
light(12.136,sideAxis,3.022,3.907,.667,0xffdba9)

// The remaining three large masses enclose the lobby. Each street shop
// cuts a room out of its particular wing.
export const hotelOutline={left,right,northReturn,southReturn}
function wall(g,x,z,X,Z){g.wall(x,z,X,Z,.094)}
export function lobbyFoot(g){
 const q=corner(null)
 const rect=(x,d,w,D)=>g.rect(q,x,-d,w,D,.031)
 for(let s of [-1,1]){
  rect(s*(hallWidth*.5+.062),hallEnd/2,.218,hallEnd)
  rect(s*1.903,.369,.512,.643)
  rect(s*1.753,1.252,.824,1.694)
  rect(s*(hallWidth*.25+.519),2.163,hallWidth*.5-1.023,.239)
  rect(s*2.69,11.967,.867,1.072)
  rect(s*2.69,14.597,.844,.814)
  rect(s*2.696,25.52,.774,.706)
  rect(s*4.526,19.762,3.384,4.782)
  rect(s*2.484,24.981,1.453,1.081)
  rect(s*5.097,25.429,2.803,.796)
  rect(s*6.772,19.926,.417,4.413)
  rect(s*2.696,21.903,.833,.831)
  rect(15.647,sideAxis+s*(sideWidth/2+.133),1.401,.363)
  rect(15.016,sideAxis+s*1.126,.233,.516)
 }
 // The stair is beyond the guest side of the desk. Keep its curved
 // bottom tread clear of the route toward Ramona.
 rect(-4.718,13.186,4.47,3.648)
 rect(4.693,13.117,4.46,3.534)
 rect(3.547,14.706,2.327,.693)
 rect(6.111,23.736,1.597,3.574)
 rect(4.735,25.263,1.857,1.154)
 rect(0,25.241,3.699,1.309)
 rect(-6.55,19.583,.86,4.267)
 rect(-6.596,22.859,.613,1.729)
 for(let m of [true,false])hotelDoors(null,0,g,m)
 wall(g,left,south-loungeEnd,right,south-loungeEnd)
 wall(g,left,south-loungeEnd,left,south-hallEnd)
 wall(g,right,south-loungeEnd,right,northReturn)
 wall(g,right,south-hallEnd,right,southReturn)
 for(let z of [northReturn,southReturn])wall(g,right,z,east,z)
 wall(g,left,south-hallEnd,axis-hallWidth*.5,south-hallEnd)
 wall(g,axis+hallWidth*.5,south-hallEnd,right,south-hallEnd)
}

export function cardShop(name,x,z,a,width,depth,door,offset,opening,grid,w=0x543e2a,hinge=0,height=2.35){
 const frame=b=>new Frame(b,x,z,a,y),half=width/2
 const point=frame(null)
 const lights=[],lamp=(u,d,h,r,k,c)=>lights.push([...point.p(u,h,-d),r,k,c])
 const contains=(X,Z)=>{
  const U=X-x,V=Z-z,d=U*point.v-V*point.u
  return d>0&&d<depth&&abs(U*point.u+V*point.v)<half
 }
 const entrance=(b,l,g,panel)=>swing(frame(b).sub(door,-offset),l,g,opening,height,w,0xb59a74,hinge,panel)
 const stop=point.sub(door,1.014)
 return {x,z,y,a,frame,door,name,hinges:hinge?1:2,depth,width,half,opening,offset,height,contains,grid,ceiling:4.377,lights,lamp,entrance,stop}
}
export function shopWalls(q,g){
 const v=q.frame(null),{door,opening,offset,half}=q
 for(let s of [-1,1]){
  const edge=door+s*opening*.5
  g.rect(v,(edge+half*s)/2,-.051,abs(half*s-edge),.136,.054)
  if(offset>.204)g.rect(v,edge,-.5*offset,.081,offset,.054)
 }
 q.entrance(null,0,g)
}
