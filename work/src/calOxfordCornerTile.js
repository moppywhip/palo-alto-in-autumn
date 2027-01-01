// Oxford elevation of 2098. The last few feet before the blue
// canopy have no tile. The return is high and almost square.
import {M,tint,rng} from './palette.js'
import {facet,skirt} from './willowApproachCraft.js'
import {glass} from './display.js'
import {bush} from './garden.js'
import {hedge} from './calYaleLots.js'
import {side,cream,bronze,ink,tile} from './calOxfordWestPlan.js'

const sand=0xe9d6b7,light=0xf5efde
function tiles(q,l){
 const a=-11.681,b=10.691
 const y=(x,z)=>4.674-(z-.305)*.656
 const rect=[a,.305,b,.305,b,-2.976,a,-2.976]
 facet(q,rect,y,tile,M.FRENCH_TILE,.139,cream)
 skirt(q,rect,y,.139,0x8a4733,M.TILE)
 q.box((a+b)/2,4.525,.127,b-a,.119,.239,cream,M.STUCCO,33)
 q.pipe([a-.048,6.806,-2.96],[b+.048,6.806,-2.96],.102,0x974d39,M.TILE,.104,8)
 if(!l)return
 // Curved starters show their cut ends below the first course. Keep
 // the dark hollows visible when looking straight up from the hedge.
 const r=rng(2098),n=81
 for(let j=0;j<n;j++){
  const x=a+(b-a)*(j+.5)/n,c=tint(tile,r.b(.889,1.214))
  q.pipe([x,4.631,.358],[x,4.894,-.047],.084,c,M.FRENCH_TILE,.074,l===2?8:5)
  if(l===2){
   q.disk(x,4.631,.412,.066,.047,0x5e372a,M.TILE,9)
   for(let i=1;i<7;i++){
    const z=.268-i*.466
    q.pipe([x,y(x,z)-.043,z],[x,y(x,z-.489)-.062,z-.489],
     .088,tint(c,r.b(.943,1.064)),M.FRENCH_TILE,.076,6,false)
   }
  }
 }
}

function opening(q,l,x,w,h,service=false){
 const a=q.sub(x,0),s=w*.5,b=service?.195:.883
 const dark=0x61564b,cove=0xd4bd9a
 const top=h-.154
 // The diagonal cut at each spring line is large enough to cast a
 // wedge of shadow. Only the head and jambs have this deep reveal.
 const ring=(k,z)=>{
  const r=s+k,Y=h+k,e=.261+k*.334
  return [[-r,b,z],[-r,Y-e,z],[-r+e,Y,z],[r-e,Y,z],[r,Y-e,z],[r,b,z]]
 }
 const I=ring(0,.017),O=ring(.152,.178)
 for(let i=0;i<5;i++){
  a.b.quad(a.p(...O[i]),a.p(...I[i]),a.p(...I[i+1]),a.p(...O[i+1]),cove,M.STUCCO)
  const t=O[i],u=O[i+1]
  a.b.quad(a.p(...u),a.p(...t),a.p(t[0],t[1],-.01),a.p(u[0],u[1],-.01),sand,M.STUCCO)
 }
 a.front(0,(b+h)/2,.011,w,h-b,dark,M.STUCCO)
 const width=w-.228
 for(let u of [-width/2,0,width/2]){
  a.box(u,(b+top)/2,.066,.084,top-b,.082,bronze,M.METAL,13)
  if(l===2)a.front(u,(b+top)/2,.109,.021,top-b,0x61554a,M.METAL)
 }
 for(let y of [b+.039,top])a.box(0,y,.067,width+.111,.078,.097,bronze,M.METAL,61)
 for(const s of [-1,1]){
  const u=s*width*.25,v=width*.5-.077
  a.front(u,(b+top)/2,.031,v,top-b,service?0x9eaca7:0xcdd4c8,M.MATTE)
  glass(a,u,v,b+.047,top-.031,.073,service?.372:.302)
  if(l===2){
   a.front(u+v*.253,(b+top)/2,.0329,.019,top-b-.144,0xbfc7bd,M.MATTE)
   if(service)for(let j=0;j<=4;j++)
    a.box(u+v*(j-2)/5,(b+top-.49)/2,.125,.024,top-b-.49,.024,ink,M.METAL,15)
  }
 }
 if(service){
  a.box(0,top-.516,.088,width,.073,.107,bronze,M.METAL,49)
  a.box(0,.328,.076,width,.231,.104,bronze,M.METAL,1)
  if(l)a.pipe([-.117,1.045,.191],[-.117,1.538,.191],.023,bronze,M.METAL,.023,7)
 }else{
  a.box(0,b-.068,.091,w+.338,.127,.219,sand,M.CONCRETE,61)
 }
}
export function tiledReturn(f,l,g){
 hedge(f,g,l,-169.301,-318.095,-155.978,-318.012,1.061,1.547,.172)
 if(g)return
 const q=side(f),a=-q.len/2,b=q.len/2
 q.box(0,2.267,-.167,q.len,4.636,.334,cream,M.STUCCO,13)
 tiles(q,l)
 for(const [x,w,door]of [[-10.284,1.705],[-7.338,2.954,true],[-3.221,3.439],
  [1.152,3.626],[5.577,3.604]]){
  opening(q,l,x,w,3.476,door)
 }
 q.box(a+.253,3.469,-1.393,.497,6.957,2.807,sand,M.STUCCO,61)
 q.box(b-.462,3.443,-1.817,.929,6.925,3.684,cream,M.STUCCO,61)
 q.box(b-.47,6.922,-1.823,1.031,.145,3.79,sand,M.CONCRETE,61)
 if(!l)return
 const r=rng(2981)
 for(let j=0;j<13;j++){
  const u=-3.819+1.057*j
  bush(q,u,.867,.481,r.b(.361,.551),r.b(.697,1.367),
   r.pick([0x697935,0x70872e,0x63813a,0x455a26]),r,1)
 }
 // Low distribution cabinet and the braided service into the end
 // pier beside the narrow west opening.
 q.box(-11.169,1.354,.118,.324,.487,.286,0x938977,M.METAL,29)
 q.pole(-11.102,.101,1.556,2.843,.026,0x988e80,M.METAL,.026,6)
 q.front(-11.17,1.271,.264,.21,.126,0xc3bdb4,M.MATTE)
 for(let x of [-11.243,-11.167,-11.09])q.disk(x,1.434,.267,.014,.014,light,M.METAL,6)
}
