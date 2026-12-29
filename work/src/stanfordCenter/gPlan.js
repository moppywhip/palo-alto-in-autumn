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

// Suite E705A has a jog around the shared back-of-house passage.
// The middle and west openings in the arched bays lift to the patio.
export const melt=boutique('The Melt','705A',[
 [-203.39,-66.439],[-221.135,-66.439],[-221.135,-58.262],[-217.557,-58.262],
 [-217.557,-58.409],[-215.008,-58.409],[-215.008,-56.34],[-215.155,-56.34],
 [-215.155,-53.828],[-211.675,-53.828],[-211.675,-52.695],[-211.527,-52.695],
 [-211.527,-50.232],[-203.831,-50.232],[-203.831,-62.991],[-203.39,-63.385]
],3.532,1.973,4.839,-1.376)
gShops.push(melt)

// The main entrance is in the chamfer looking back at Street Market
// Plaza. The window run facing the car park has its own entry.
export const pacific=boutique('Pacific Catch','711',[
 [-227.165,-66.439],[-255.351,-66.439],[-264.077,-57.671],[-255.841,-49.395],
 [-252.41,-52.892],[-229.91,-52.892],[-229.91,-52.794],[-229.027,-52.794],[-227.165,-54.124]
],10.37,1.887,3.679,-1.312,1)
gShops.push(pacific)
