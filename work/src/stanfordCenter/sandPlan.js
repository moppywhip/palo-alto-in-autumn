// North side of Sand Hill Walk. Survey axes run through the shared
// party walls. The front of 800 looks across the circular corner.
import {pi} from '../palette.js'
import {site,arc,room,footprint,point,local} from '../stanfordMall/axis.js'
import {boutique} from './leases.js'

const corner=arc(-129.273,-124.453,9.294,0,pi/2,3)
const barnOutline=[
 corner.at(-1),[-129.273,-95.667],[-112.724,-95.667],[-110.112,-95.667],
 [-110.112,-95.146],[-106.123,-95.146],[-106.123,-95.667],[-99.747,-95.667],
 [-99.747,-96.497],[-95.294,-96.497],[-95.294,-112.137],[-97.956,-112.137],
 [-97.956,-120.08],[-95.926,-120.08],[-95.926,-124.453],...corner.slice(0,3)
]
export const pottery=boutique('Pottery Barn','800',barnOutline,2.405,2.047,3.405,-1.86,16)
export const barnBase=[.162,5.618]
export const atriumAt=[-116.494,-106.461]
export const rotunda=site(null,barnBase[0]).sub(...atriumAt)
export const sweep={
 q:rotunda,from:0,to:1,width:1.717,run:11.374,
 turn:{radius:3.303,start:-.696,rest:1.566},head:1.951,foot:2.023
}

// V820B, the inner lease line is almost six metres behind the last
// colonnade. The upstairs design rooms span the covered arcade.
const base=site(null,.162).sub(-120.057,-64.616)
export const designLevels=[.162,6.258]
const designRear=[
 [24.608,0],[24.608,-7.242],[24.923,-7.242],[24.923,-12.463],[22.353,-12.463],
 [22.353,-20.345],[24.853,-20.345],[24.853,-24.434],[20.343,-24.434],
 [20.343,-31.045],[13.99,-31.045],[13.99,-30.489],[10.011,-30.489],
 [10.011,-31.045],[7.361,-31.045],[7.361,-24.828],[3.775,-24.828],
 [3.775,-23.338],[1.451,-23.338],[1.451,-24.828]
]
export const arDoor=14.497,arSide=7.798
const lower=[[0,0],...designRear,[0,-24.828]]
export const loggia=-5.97
export const designOutline=[[loggia,0],[24.608,0],[24.608,-7.242],
 [24.923,-7.242],[24.923,-12.463],[22.353,-12.463],[22.353,-24.828],[loggia,-24.828]]
export const arhaus=boutique('Arhaus','820B',lower.map(t=>local(...point(base,...t))),arDoor,1.889,3.284,-1.483)
export const designRoom=room(arhaus.name,footprint(base,designOutline),point(base,10.03,-15.678),designLevels[1])
const pitch=1.148,leg=4.441
export const returnStair={
 q:base.sub(11.762,-14.682),width:1.722,run:2*leg+pi*pitch,from:0,to:1,
 head:1.546,foot:1.984,fold:{pitch,leg,depth:1.951}
}

// 840B. The second south opening faces the gap between the two
// planting beds. The east wall steps back before it meets 840E.
export const balance=boutique('New Balance','840B',[
 [-92.557,-72.104],[-77.263,-72.104],[-77.263,-73.336],[-71.086,-73.336],
 [-70.547,-79.493],[-69.322,-79.395],[-69.077,-82.203],[-69.42,-82.252],
 [-68.978,-87.523],[-68.586,-87.523],[-68.488,-88.951],[-77.753,-88.951],
 [-77.753,-83.877],[-92.557,-83.877]
],10.995,2.146,2.549,-1.712)
