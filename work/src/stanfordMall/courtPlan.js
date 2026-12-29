// Stanford's building D has a pedestrian passage through its middle.
// Two separate map footprints share a continuous roof. Except for the
// extended northwest corner (Delarosa), z runs from zero to −46.44 m.
import {pi} from '../palette.js'
import {site,point,local} from './axis.js'
import {suite} from './lease.js'
export const A=-.007742
export const court=(b,y=.162)=>site(b,y).sub(-177.229,-4.865,A)
export const cp=(x,z)=>local(...point(court(null),x,z))
export const E=70.284,F=76.432,W=127.115,D=46.441,Q=58.197,C=18.431,H=7.894,T=6.568
export const sw=[0,9.536,13.882,C,24.598,30.738,39.908,47.534,53.667,61.553,E]
export const se=[F,82.652,88.757,94.961,107.281,114.902,121.013,W]
export const side=[19.011,24.728,31.972,37.824,43.756,Q]
export const nw=[19.962,33.011,40.143,48.141,48.751,53.588,54.422,E]
export const ne=[F,84.761,se[3],se[4],se[5],W]
export const west=[[0,0],[E,0],[E,-D],[C,-D],[C,-Q],[0,-Q]]
export const east=[[F,.757],[87.387,.757],[88.481,1.593],[90.473,1.593],[93.944,0],[W,0],[W,-D],[F,-D]]
function front(bays,i,name,no,d,e,width=2.074,z=0,reach=2.471){
 return suite(name,no,court,bays[i],z,0,bays[i+1]-bays[i],d,e,width,reach)
}
function north(x,X,name,no,d,entry,w=2.017,reach=2.33){
 return suite(name,no,court,X,-D,pi,X-x,d,entry,w,reach)
}
function azmoor(i,name,no,d,entry,w=1.979,reach=1.951){
 return suite(name,no,court,0,-side[i+1],pi/2,side[i+1]-side[i],d,entry,w,reach,-1.266)
}
export const shreve=front(sw,0,'Shreve & Co.','129E',side[0],4.789,2.223)
export const iwc=front(sw,1,'IWC Schaffhausen','129F',11.595,2.233,1.713)
export const aesop=front(sw,2,'Aesop','126C',23.448,2.987,1.83)
export const rodd=front(sw,3,'Rodd & Gunn','126B',23.534,3.072)
export const frame=front(sw,4,'FRAME',124,22.381,3.014)
export const everlane=front(sw,5,'Everlane','122A',25.218,4.614,2.367)
export const nespresso=front(sw,6,'Nespresso',120,24.976,3.714,2.417)
export const meem=front(sw,7,'ME+EM',119,24.862,3.074,1.964)
export const beard=front(sw,8,'Veronica Beard',115,25.117,4.073)
export const yurman=front(sw,9,'David Yurman',114,29.731,4.37,2.286)
export const maxmara=front(se,0,'Max Mara',113,28.182,3.046,1.994,.757)
export const gleim=front(se,1,'Gleim the Jeweler',111,26.553,2.663,1.872,.757)
export const vince=front(se,2,'Vince',110,24.741,2.898,1.942)
export const kids=front(se,3,'Pottery Barn Kids',88,D,6.08,2.715)
export const fisher=front(se,4,'Eileen Fisher',91,37.752,3.607,2.153)
export const vintage=front(se,5,'American Vintage','101A',20.018,3.368)
export const reform=front(se,6,'Reformation','101B',24.723,3.237,1.976)
export const cuyana=azmoor(0,'Cuyana','129D',13.696,2.871)
export const sees=azmoor(1,"See’s Candies",131,16.702,3.563)
export const reed=azmoor(2,'Madison Reed',132,C,2.861)
export const galanter=azmoor(3,'Galanter & Jones','136A',7.772,2.926,1.964)
export const delarosa=suite('Delarosa','136B',court,C,-Q,pi,C,19.638,1.957,2.143,2.383,-1.411,
 [[0,0],[C,0],[C,-(Q-side[4])],[C-galanter.d,-(Q-side[4])],[C-galanter.d,-19.638],[0,-19.638]])
export const brilliant=north(nw[0],nw[1],'Brilliant Earth',71,17.408,9.894,2.367)
export const hastens=north(nw[1],nw[2],'Hästens','74A',18.421,3.559,1.971)
export const brighton=north(nw[2],nw[3],'Brighton Collectibles','74B',13.727,4.001,2.189)
export const rabbit=north(nw[4],nw[5],'Rabbit Rabbit Cream',78,17.763,1.537,1.772)
export const gregory=north(nw[6],E,'Gregorys Coffee',79,10.514,6.482,2.311,2.62)
export const tumi=north(F,ne[1],'TUMI',83,18.586,4.046,1.964)
export const herman=north(ne[1],ne[2],'Herman Miller',87,20.081,5.136,2.233)
export const tempur=north(ne[4],W,'Tempur-Pedic','99A',19.514,5.844,2.236)
export const gardenD=[shreve,iwc,aesop,rodd,frame,everlane,nespresso,meem,beard,yurman,maxmara,gleim,vince,kids,fisher,vintage,reform]
export const sandHill=[delarosa,brilliant,hastens,brighton,rabbit,gregory,tumi,herman,tempur]
