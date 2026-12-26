// Two rooms with continuous public entrances on University and Florence.
// Coordinates at 335 and 339 are measured from each western shop jamb.
// Furniture bounds follow the same placement functions as the renderer.
import {tables335,georgian} from './bevri.js'
import {dining339,indian} from './khazana.js'

export const bevri=(x,z)=>x>225.773&&x<233.39&&z<=-11.43&&z>-22.01
export const khazana=(x,z)=>x>=233.39&&x<248.522&&z<=-11.43&&z>-26.5

function bevriWalls(g){
 const f=georgian(null)
 const fill=(a,b,d,t,r=.037)=>g.rect(f,(a+b)/2,-(d+t)/2,b-a,t-d,r)
 // Host plinth and plaster screen. Wine service behind the bar is private.
 fill(0,1.155,-.151,.309)
 fill(2.36,7.617,-.088,.286)
 fill(2.36,2.997,0,.546)
 fill(0,.248,0,10.939)
 fill(0,.517,5.484,9.229)
 fill(7.294,7.617,0,10.572)
 fill(0,7.617,10.214,30.461)
 fill(3.531,7.617,9.519,11.557)
 fill(4.511,7.617,7.041,10.62)
 for(let x of [.407,3.427,7.202])g.post(f,x,-4.977,.149)
 for(let x of [5.038,6.545])g.post(f,x,-6.581,.268)
 tables335(null,v=>g.rect(v,0,0,1.525,.8,.038))
}

function khazanaWalls(g){
 const f=indian(null)
 const fill=(a,b,d,t,r=.037)=>g.rect(f,(a+b)/2,-(d+t)/2,b-a,t-d,r)
 fill(0,.246,0,17.2)
 fill(0,6.327,-.215,.464)
 fill(8.369,9.58,-.012,.341)
 // Swing space is kept clear up to the outermost point of each door grip.
 for(let x of [6.307,8.413])fill(x-.081,x+.081,.274,1.464,.079)
 fill(9.508,9.963,.271,1.218)
 fill(14.246,14.694,.293,1.215)
 fill(14.644,15.132,0,.484)
 fill(13.891,14.902,.431,.912)
 fill(13.891,14.911,4.084,4.51)
 fill(14.683,15.132,4.442,17.113)
 // Remaining Florence bays are fixed glazing with an inset of .32 m.
 fill(0,15.132,14.736,30.461)
 fill(0,5.546,2.217,3.029)
 fill(0,6.259,3.003,4.212)
 for(let x of [1.236,2.945])g.post(f,x,-2.101,.369)
 fill(0,4.668,4.134,12.695)
 fill(0,5.729,4.111,4.295)
 fill(0,5.729,12.521,12.726)
 for(let j=-3;j<=3;j++)g.post(f,4.868,-8.418-j*1.023,.302)
 fill(7.434,9.619,4.046,4.953)
 dining339(null,q=>g.rect(q,0,0,1.775,1.214,.03))
}
export function restaurantWalls(g){
 bevriWalls(g)
 khazanaWalls(g)
}

