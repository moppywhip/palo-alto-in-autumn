// University at Ramona. Three shops face University. The corner entrance is
// tucked under the campanile and the last pair of arches steps back half
// a metre. Distances below go into the shop from the public wall line.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swingPair} from './doors.js'

export const y0=.162
export const tea={
 name:'Maruwu Seicha',suite:101,x:103.283,z:11.47,w:7.066,door:5.431,recess:2.516,opening:1.802,
 grid:[96.125,9.375,89,105,9,3],
 contains:(x,z)=>x>=96.36&&x<=106.82&&z<=21.826&&
   (x>=99.397?z>=11.714:z>=13.901&&z<=16.299),
 guests:[
  [-.416,4.998,-1.117,1,36,.957],
  [.278,5.123,.286,2,22],
  [2.475,5.137,-1.451,0,33,1.01],
  [3.496,5.04,.211,1,37,.931],
  [4.109,3.292,-.954,2,27],
  [-2.554,4.57,-.767,0,35,1.023],
  [2.546,7.832,1.494,2,49],
  [.476,7.913,1.89,0,44,.955],
  [-1.304,8.111,1.365,0,45,.925],
  // People waiting for drinks under the tower and on the sidewalk.
  [1.777,-1.183,2.994,4,39,.961],
  [.956,-1.389,.154,2,26]
 ]
}
export const shades={
 name:'The Shade Store',suite:109,x:110.687,z:11.47,w:7.101,door:0,recess:.407,opening:1.89,
 grid:[106.875,9.375,62,123,31,3],
 contains:(x,z)=>x>107.1&&x<114.28&&z>11.783&&z<24.258,
 guests:[
  [-1.746,3.288,-.265,0,28,.941],
  [1.456,5.178,-2.153,2,31,1.017],
  [.146,6.582,1.163,3,33],
  [-1.219,9.58,-.555,2,30]
 ]
}
export const scoop={
 name:'Salt & Straw',suite:110,x:118.708,z:11.96,w:7.554,door:1.773,recess:.295,opening:1.826,
 grid:[114.5,9.375,68,131,19,3],
 contains:(x,z)=>x>114.91&&x<122.55&&z>=12.165&&z<(x>119.467?19.53:24.26),
 guests:[
  [-2.918,1.92,-2.084,4,38,.984],
  [-2.454,2.787,.047,2,28,.931],
  [-1.658,2.906,-2.792,1,37,1.012],
  [.28,3.417,-.103,0,25,.978],
  [-2.594,5.611,-1.379,0,29],
  [.429,5.784,.177,2,33,1.02],
  [2.479,3.66,3.146,2,44],
  [2.351,5.541,-2.6,0,45,.975],
  [2.397,9.146,3.019,0,48],
  [-.701,-1.278,-2.965,4,38],
  [-1.661,-1.144,.25,2,32,.955]
 ]
}
export const plazaShops=[tea,shades,scoop]
export const unit=(b,s)=>new Frame(b,s.x,s.z,pi,y0)
export function plazaGuests(at){
 for(let s of plazaShops){
  const f=unit(null,s)
  for(let [x,d,a,p,k,v=1]of s.guests)at(d<0?f.sub(0,0,0,.139-y0):f,x,-d,a,p,k,v)
 }
}
export function plazaWalls(g){
 // Unopened ground-floor units, the upstairs landing and the returns
 // of the public passage. The setback follows the east wall survey.
 g.poly([94.52,16.3,94.52,31.53,96.62,31.53,96.62,37.98,99.76,37.98,
    99.76,40.44,100.42,41.37,115.51,41.37,115.51,38.47,122.6,38.47,122.6,28.51,
    123.96,28.51,123.96,22.63,119.54,22.63,119.54,19.63,122.862,19.63,
    122.862,19.477,119.383,19.477,119.383,24.253,106.948,24.253,
    106.948,21.789,99.535,21.789,99.535,16.30],.084)
 const v=new Frame(null)
 function area(a,t,b,d){
  g.rect(v,(a+b)/2,(t+d)/2,b-a,d-t,.047)
 }
 for(let s of plazaShops){
  const q=unit(null,s)
  swingPair(q.sub(s.door,-s.recess),0,g,s.opening)
  const x=s.x-s.door,u=s.opening/2
  if(s!==tea){
   area(s.x-s.w/2-.16,s.z,x-u,s.z+s.recess+.06)
   area(x+u,s.z,s.x+s.w/2+.18,s.z+s.recess+.06)
  }
 }
 // Back face of the sheltered corner. Keep the diagonal public
 // route through the two outside arches clear of both door leaves.
 area(96.302,13.927,96.957,16.391)
 area(94.674,15.68,96.315,16.307)
 area(98.753,13.918,99.534,14.061)
 area(98.61,11.464,99.556,13.989)
 area(98.33,11.47,98.677,11.881)
 area(94.523,15.253,94.952,16.312)
 area(99.408,11.458,106.922,11.866)
 for(let x of [101.25,104.683])area(x-1.123,10.841,x+1.123,11.494)
 area(106.8,11.449,107.168,24.26)
 area(114.196,11.451,114.974,24.26)
 area(122.427,11.961,122.873,19.648)
 // Maruwu. Window seating, two-tops, merchandise wall and the full
 // service bar with an employee aisle behind the glass case.
 area(99.647,11.845,106.733,12.299)
 for(let i=0;i<6;i++)g.disc(100.579+i*1.049,12.739,.237)
 area(105.872,16.76,106.827,21.793)
 area(99.512,17.726,104.824,21.794)
 area(104.694,20.167,106.017,21.789)
 area(96.499,15.726,98.296,16.314)
 area(106.393,12.375,106.816,16.75)
 area(105.54,12.876,106.633,13.583)
 area(105.729,14.225,106.538,15.238)
 // The Shade Store. Both display windows, running sample boards,
 // consultation desk, sample trolley and the material library.
 for(let k of [-1,1]){
  const x=shades.x
  g.rect(v,x+k*2.242,12.269,2.221,.821,.052)
  g.rect(v,x+k*3.211,17.857,.726,10.753,.055)
 }
 area(109.522,15.94,111.851,17.359)
 area(109.64,17.331,110.117,17.928)
 area(111.066,15.361,111.621,15.982)
 area(109.998,19.64,111.368,20.437)
 area(107.135,23.647,114.298,24.317)
 // Salt & Straw. Register, two banks of wells, waffle station,
 // two rows of red stools and take-away case along the jog.
 area(114.935,14.764,117.958,24.28)
 area(114.904,12.444,115.169,14.791)
 area(114.981,14.094,115.981,14.808)
 area(119.275,12.295,122.097,12.813)
 for(let i=0;i<3;i++)g.disc(119.816+i*.876,13.182,.203)
 area(119.416,18.424,122.5,19.584)
 area(122.276,13.098,122.531,18.791)
 area(117.949,23.093,119.417,24.31)
 plazaGuests((q,x,z)=>{if(z<0)g.post(q,x,z,.216)})
}
