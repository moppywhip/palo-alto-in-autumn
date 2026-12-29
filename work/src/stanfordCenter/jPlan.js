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
