import {M,pi,sin,cos,tint,TAU,rng} from '../palette.js'
import {tablet} from '../display.js'
import {sign} from '../atlas.js'
import {fitOut} from './lease.js'
import {H0,poke,wrapps,lady} from './ladyPlan.js'
import {portal,litShop,blade,rowLamps,boxSign} from './boutique.js'
import {letters,boards,black,milk,chrome,brass,glow,wall,rail} from './shopfront.js'
import {mixing,prep,takeout,cold,menu,espresso} from './counter.js'
import {ring,leafPot} from './salon.js'
import {casework,globe,runway,worker} from './retail.js'
import {spots} from './fittings.js'
import {tables,beech,outdoor,bistro} from './table.js'
import {salad} from './pearDining.js'
import {bottle} from './merch.js'
const P=pi*.5,white=0xf5ebd4,sea=0x167c89,ink=0x2a3737,coral=0xd56042,wood=0xb2713e,brick=0xb84324,olive=0x666e3d,ochre=0xe4962d
const fish=[0xdc8864,0x9a3b32,0x83a13c,0xa83f32,0xc08c6a,0x2a4025],veg=[0x859943,0x679845,0x933f27,0xc5a356,0x47612f,0xe4c68f]
function pokeMeal(q,l,d,full,R){
 if(!full||l<2)return
 const p=q.sub(0,0,-.109,.779)
 p.pole(0,0,.009,.094,.074,white,M.MATTE,.132,12)
 p.pole(0,0,.103,.021,.12,0xe8d1a8,M.PLA,.116,10)
 for(let j=0;j<25;j++){
  let a=j*2.451,r=R.b(.014,.101)
  p.box(r*cos(a),.125+r*.101,r*sin(a),.031,.029,.034,R.pick(fish),M.PLA,31)
 }
 for(let x of [.146,.171])p.box(x,.021,0,.008,.017,.223,wood,M.MAPLE)
 takeout(p.sub(-.189,.073),l,milk,sea,.9)
}
function roll(q,l,d,full,R){
 if(!full||l<2)return
 const p=q.sub(0,0,.237,.781)
 p.box(0,.017,0,.287,.031,.193,0xd2b38e,M.MATTE)
 for(let z of [-.053,.05]){
  p.pipe([-.11,.087,z],[.112,.087,z],.048,0xe1c389,M.PLA,.048,8)
  p.pipe([-.127,.087,z],[.04,.087,z],.051,white,M.PLA,.051,8)
  p.pipe([.097,.087,z],[.12,.087,z],.041,olive,M.PLA,.041,8)
 }
 takeout(p.sub(-.196,.087),l,white,brick)
}
const counter=[
 [6.295,-.94,1.27,.732,0,'pot'],[1.134,-.858,1.131,.827,0,'bin'],
 [1.01,-9.100,1.136,1.47,0,'cold'],
 [4.849,-6.865,5.819,.853,P,'mixer'],[4.843,-10.613,1.598,.843,P,'order'],
 [7.363,-7.677,6.941,.743,P,'prep'],[6.251,-11.837,2.536,.951,0,'drinks'],
 [4.405,-13.461,6.667,.737,0,'shelves'],[1.483,-11.634,1.753,.751,0,'goods']]
const pokeRows=[[1.504,-2.594,P,.796,[25,29],0,beech,true,pokeMeal],[1.512,-4.037,P,.751,[0,21],0,beech,true,pokeMeal],[1.504,-5.541,P,.756,[35,31],0,beech,true,pokeMeal],[1.497,-7.121,P,.754,[0,26],0,beech,true,pokeMeal],[6.232,-2.442,0,1.32,[30,22,0,21],0,beech,false,pokeMeal]]
const deck=[[1.579,1.297,0,.738,[21,27],0,outdoor,true,pokeMeal],[6.397,1.275,0,.735,[29],0,outdoor,true,pokeMeal]]
function outline(p,l,k=1,c=ink){
 for(let s of [-1,1]){
  p.beam([-.42*k,0,0],[-.149*k,.247*k*s,0],.037*k,.029*k,c,M.METAL)
  p.beam([-.153*k,.247*k*s,0],[.149*k,.201*k*s,0],.041*k,.031*k,c,M.METAL)
  p.beam([.142*k,.204*k*s,0],[.511*k,.146*k*-s,0],.037*k,.031*k,c,M.METAL)
 }
 p.beam([.513*k,.149*k,0],[.513*k,-.149*k,0],.033*k,.029*k,c,M.METAL)
 p.disk(-.18*k,.049*k,.023,.039*k,.039*k,c,M.MATTE,8)
}
function station(p,l,w,d,k,ink,colors){
 if(k==='pot')return leafPot(p,l,1.339,olive)
 if(k==='cold')return cold(p,l,w,2.311,ink)
 if(k==='order'){
  prep(p,l,w,ink,M.METAL,milk)
  tablet(p,.14,0,.954,l)
  for(let j=0;j<3;j++)takeout(p.sub(-.578,0,0,.962+j*.037),l,white,ink,.889)
  return
 }
 if(k==='mixer'){
  mixing(p,l,w,.954,chrome,colors)
  boards(p,-w*.5,w*.5,.044,.829,.129,l,wood,.493,M.MAPLE,.075)
  return
 }
 casework(p,w,.954,d,ink,M.METAL,milk)
 if(k==='bin')p.box(0,.949,.037,w*.646,.046,d*.376,0x1b1d20,M.MATTE)
 if(k==='shelves'){
  for(let y of [1.32,1.814,2.228]){
   p.box(0,y,0,w,.067,d-.066,wood,M.MAPLE)
   for(let i=0;i<14;i++){
    let x=w*(i-6.5)/15
    p.box(x,y+.186,0,w/16.56,.263,.272,i%3?white:ink,M.MATTE)
    p.box(x,y+.203,.139,w/19,.064,.018,i%3?ink:chrome,M.MATTE)
   }
  }
 }
 if(k==='drinks'){
  p.box(0,1.437,0,w-.321,.969,.53,ink,M.METAL)
  for(let j=0;j<6;j++)p.pole(w*(j-2.5)/7,.282,1.341,.462,.063,chrome,M.CHROME)
 }
 if(k==='prep'){
  let n=Math.ceil(w/.652)
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5)
   if(i%3===2){
    for(let j=0;j<5;j++)p.pole(x,.011,.953+j*.054,.129,.107,milk,M.MATTE,.164,7)
   }else p.box(x,1.114,.039,w/n-.049,.353,.449,chrome,M.METAL)
  }
 }
 if(k==='goods')for(let j=0;j<8;j++)bottle(p.sub((j-3.5)*.195,.087,0,.958),colors[j%colors.length],l,1.32)
}
function ahi(q,l,u){
 let {w,d}=u
 portal(q,l,u,H0,white,M.STUCCO,ink,3.054,.309,2,.257,0,-.126,false,1.069)
 outline(q.sub(1.747,.145,0,3.584),l,1.238,sea)
 letters(q,4.781,3.644,.104,4.386,.493,'GO FISH',sea,'Sans',831,8,false)
 sign(q,4.772,3.293,.149,2.268,.144,'POKE BAR',ink,'Sans',662,6)
 blade(q,l,w-.511,3.151,.416,sea,'GO FISH',white)
 litShop(q,l,u,3.613,0xece4cf,M.TILE,ink,3)
 if(!l)return
 tables(q,l,null,pokeRows)
 tables(q.sub(0,0,0,-.016),l,null,deck)
 spots(q,l,counter,(p,w,d,k)=>station(p,l,w,d,k,ink,fish))
 const s=q.sub(w-.221,-7.204,P,2.511)
 menu(s,l,6.796,1.093,ink,white,['BASE','FISH','MIX-INS','SAUCES','TOPPINGS'])
 let r=q.sub(.159,-5.893,-P)
 r.box(0,2.071,0,5.964,2.697,.053,0x43777a,M.MATTE)
 for(let i=0;i<13;i++){
  let x=2.22*cos(i*2.389),y=.97*sin(i*.609)
  outline(r.sub(x,.065,0,2.038+y),l,.64+.034*i,i%3?white:coral)
 }
 for(let z of [-4.528,-6.381,-8.277,-10.595])globe(q,4.819,2.393,z,.123,sea,3.588,l)
}
const wrapSeats=[[.969,-2.559,0,.71,[23,30],0,beech,true,roll],[.947,-4.872,0,.731,[35],0,beech,true,roll]]
const wrapFixtures=[[4.18,-1.416,.89,.825,0,'pot'],[4.223,-3.721,1.748,.716,P,'cold'],[3.112,-5.238,1.354,.754,P,'order'],
 [3.127,-8.144,4.474,.84,P,'mixer'],[4.398,-8.571,6.384,.733,P,'prep'],
 [3.374,-11.654,1.662,.878,0,'drinks'],[2.389,-13.296,3.832,.727,0,'shelves'],
 [.557,-9.278,3.451,.553,-P,'goods'],[.538,-.831,.666,.576,0,'bin']]
function wrapp(q,l,u){
 const {w}=u
 portal(q,l,u,H0,white,M.STUCCO,ink,2.984,.288,1,.266,0,-.102,true,1.079)
 q.box(w*.5,3.548,.082,w-.213,.988,.123,0xf4e9ce,M.MATTE)
 letters(q,w*.5+.319,3.593,.177,3.439,.347,'WORLD WRAPPS',ink,'Narrow',743,2,false)
 const x=.604,y=3.569
 q.disk(x,y,.166,.299,.312,0xe16c30,M.MATTE,15)
 for(let s of [-1,1])q.beam([x,y-.153,.181],[x+.134*s,y+.101,.181],.051,.031,cream,M.METAL)
 blade(q,l,w-.241,3.084,.379,brick,'WRAPPS',milk)
 litShop(q,l,u,3.461,0xeae0ca,M.STUCCO,ink,2)
 if(!l)return
 tables(q,l,null,wrapSeats)
 spots(q,l,wrapFixtures,(p,w,d,k)=>station(p,l,w,d,k,olive,veg))
 menu(q.sub(w-.173,-7.935,P,2.571),l,5.896,1.073,0x3e4540,white,['WRAPPS','BOWLS','SIDES','DRINKS'])
 for(let x of [1.462,3.211])globe(q,x,2.367,-4.843,.105,ochre,3.434,l)
 for(let j=0;j<4;j++){
  let f=q.sub(.187,-2.158-j*1.203,-P,1.848)
  f.box(0,0,0,1.107,1.172,.065,wood,M.MAPLE)
  f.box(0,0,.044,.976,1.055,.022,[coral,brick,olive,ochre][j],M.MATTE)
  f.disk(0,0,.087,.303,.313,white,M.MATTE,17)
  for(let i=0;i<7;i++)f.disk(.156*cos(i*.892),.17*sin(i*.892),.115,.077,.084,veg[(i+j)%6],M.MATTE,7)
 }
}
const cream=0xe8d8c1
const azmoor=[[1.273,1.24,P,.747,[29],0,outdoor,true],[3.519,1.287,P,.713,[0,24],0,outdoor,true],[5.688,1.242,P,.714,[22,27],0,outdoor,true]]
export function goFish(plan){
 fitOut(plan,poke,ahi,counter,[[5.947,-5.492,1.526,26,ink],[5.919,-9.686,1.503,22,ink],[3.879,-6.654,-1.672,32],[3.895,-10.38,-1.586,29],[3.437,-4.411,2.782,28]],rowLamps(poke,[1.672,5.234]),M.TERRAZZO,0xcbbfae)
 tables(poke.q,null,plan,pokeRows)
 tables(poke.q.sub(0,0,0,-.016),null,plan,deck)
 fitOut(plan,wrapps,wrapp,wrapFixtures,[[2.129,-5.466,-1.315,28],[2.229,-7.468,-1.547,39],[1.813,-11.536,-1.856,27,black]],rowLamps(wrapps,[2.356]),M.CUT_STONE,0xc7b59a)
 tables(wrapps.q,null,plan,wrapSeats)
 // The small tables flanking Pressed occupy the short bay on Azmoor.
 let z=lady(null,.146).sub(0,23.541,P)
 tables(z,null,plan,azmoor)
 worker(plan,z,6.82,3,(f,l)=>{if(l)tables(f,l,null,azmoor)},null,3.539,1.253)
}
