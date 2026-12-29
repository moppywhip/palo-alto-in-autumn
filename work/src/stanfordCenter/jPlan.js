// Garden Walk turns to face the entrance of Pavilion 3. Coordinates
// around the corner are shared by the two stores, masks and drop-off.
import {boutique} from './leases.js'
const corner=[-189.91,-3.089],back=[-189.91,-19.937]
export const tiffany=boutique('Tiffany & Co.','149',[
 [-212.802,11.246],[-199.567,11.246],[-199.567,6.664],corner,
 back,[-210.89,-19.937],[-210.89,-18.065],[-212.802,-18.065]
],6.863,2.818,7.93,-1.697,2)
export const jShops=[tiffany]

export const panerai=boutique('Panerai','149A',[
 [-188.733,-4.222],[-183.684,-4.222],[-183.684,-19.937],back,corner
],2.574,2.28,5.121,-1.927)
jShops.push(panerai)

// The two long home shops are perpendicular. Keep the step in the
// west wall just behind the Frette showroom at the Clarion passage.
export const lovesac=boutique('Lovesac','145',[
 [-183.684,-19.937],[-183.684,-26.242],[-212.802,-26.242],[-212.802,-19.838],
 [-210.89,-19.838],[-210.89,-19.937]
],3.18,2.17,4.702,-1.775)
export const frette=boutique('Frette','159',[
 [-242.802,11.344],[-237.753,11.344],[-237.753,-7.227],[-244.077,-7.227],
 [-244.077,5.334],[-242.802,5.334]
],2.562,1.967,4.358,-1.874)
jShops.push(lovesac,frette)

// Consecutive Garden Walk leases. Zegna wraps behind the west return,
// CH's stockroom follows two jogs in the dividing wall at the rear.
export const premier=boutique('CH Premier Jewelers','155',[
 [-230.155,11.788],[-221.92,11.788],[-221.92,-7.473],[-224.371,-7.473],
 [-224.371,-12.055],[-221.969,-12.055],[-221.969,-13.582],[-227.753,-13.582],
 [-227.753,-10.183],[-230.155,-10.183]
],4.08,2.548,3.411,-1.683)
export const zegna=boutique('Zegna','157A',[
 [-237.753,11.837],[-230.155,11.837],[-230.155,-10.183],[-227.753,-10.183],
 [-227.753,-13.582],[-222.361,-13.582],[-222.361,-17.276],[-230.057,-17.276],
 [-230.057,-13.582],[-244.077,-13.582],[-244.077,-7.227],[-237.753,-7.227]
],3.716,2.238,4.685,-1.765)
export const peserico=boutique('Peserico','153',[
 [-221.92,12.132],[-214.714,12.132],[-214.714,-12.055],[-224.371,-12.055],
 [-224.371,-7.473],[-221.92,-7.473]
],4.583,2.23,3.686,-1.662)
jShops.push(premier,zegna,peserico)
