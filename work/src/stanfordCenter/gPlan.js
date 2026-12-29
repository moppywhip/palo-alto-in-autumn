// Leases between Azmoor Place and Street Market Plaza. One shop has
// an extra return on the way to the corner restaurant. Keep the real
// alignment of the glass and side awnings across each step.
import {boutique} from './leases.js'
export const kitchen=boutique('Williams Sonoma','701',[
 [-183.684,-26.242],[-183.684,-36.784],[-186.233,-36.784],[-186.233,-50.331],
 [-192.361,-50.331],[-192.361,-46.439],[-221.135,-46.439],[-221.135,-26.045],
 [-212.802,-26.045],[-212.802,-26.242]
],4.936,2.283,3.385,-1.792)
export const gShops=[kitchen]

// The north doors are opposite the north lot. On the Sushi Roku
// drawing +x heads toward The Melt, and -z heads into the dining room.
export const roku=boutique('Sushi Roku','700B',[
 [-186.233,-63.385],[-203.39,-63.385],[-203.831,-62.991],[-203.831,-50.232],
 [-218.096,-50.232],[-218.096,-53.188],[-221.135,-53.188],[-221.135,-46.439],
 [-192.361,-46.439],[-192.361,-50.331],[-186.233,-50.331]
],2.113,1.91,3.063,-.915)
gShops.push(roku)
