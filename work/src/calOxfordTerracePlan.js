// College Terrace Centre. +x points northwest along El Camino Real
// toward Oxford. Place the ground-level wings separately from the
// offices above them to leave the two passages open to the lane.
import {pi} from './palette.js'

export const edge=-1.3142245361740654
export const terraceFrame=f=>f.sub(-191.183,-208.49,edge)
export const clockWall=0xcfbfa7,stone=0xb9aea2,limestone=0xddcfbc,porcelain=0xece7da,
 trim=0x3d3530,bronze=0x534438,beam=0x493a30,steel=0x908a7b,gray=0x908574,
 base=0x8a7d72,nickel=0xbcb7ae,black=0x272525,white=0xf0ebdb

// The south clock and laser bay are successively set back. The
// northeast market door opens directly onto the red awning arcade.
export const laserLine=[10.476,4.587,18.941,4.872]
export const mozartLine=[18.727,6.821,46.598,7.074]
export const groceryLine=[63.284,2.41,93.966,2.155]
export const clockDoor=[5.107,-1.066,10.549,-1.057]
export const officesLine=[-215.485,-210.618,-198.779,-210.532]
export const stauntonCorner=[-221.753,-278.573]
export const stauntonAngle=-.05135642
export const groveFrame=f=>f.sub(...stauntonCorner,stauntonAngle)
export const banner=[54.256,5.152,pi]
