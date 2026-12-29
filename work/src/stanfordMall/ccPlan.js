import {pi} from '../palette.js'
import {site,point,local,range} from './axis.js'
import {suite} from './lease.js'

// Lease geometry for the single rectangular building south of AA.
// Numbering runs from the Electioneer Court side east to Anthropologie.
const heading=-.009536
export const cc=(b,y=.162)=>site(b,y).sub(-98.614,80.031,heading)
export const cp=(x,z)=>local(...point(cc(null),x,z))
export const W=44.383,D=34.801,H=7.772,V=26.621,B=39.027
export const C=V-9.15
export const shell=range(0,0,W,D)
export const victoria=suite("Victoria’s Secret",1220,cc,V,0,pi,V,29.376,16.538,2.556,1.922)
export const jcrew=suite("J.Crew",1240,cc,B,0,pi,B-V,29.334,6.175,2.246,1.843)
