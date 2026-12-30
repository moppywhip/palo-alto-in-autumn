// Two very different treatments of stucco at the Cowper end of Lincoln.
// The shallow tiled arcade faces the long lawn. The jettied upper room
// on the next lot carries dark timber around three separate casements.
import {M,pi,sin,cos,tint} from './palette.js'
import {dividedLight as light,doorLight,wood,fascia,gardenWalk} from './porchFrame.js'
import {sash,pediment} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {tiles} from './millwork.js'
import {vault} from './mission.js'
import {fanlight} from './fanlight.js'
import {clipped} from './lincolnDetails.js'
import {ivy} from './emersonWest.js'
import {bush,tuft,pots} from './garden.js'
import {sign} from './atlas.js'

const porcelain=0xf0e9d9,sea=0x2b534e,straw=0xdacea6,walnut=0x6f3824
const plaster=0xd4c5a1,timber=0x363c42,oak=0x423127,iron=0x2f2925,brick=0x97503c
const laurel=0x3f552b,clay=0xa16048,honeysuckle=0xb6555d,slate=0x61544b,sage=0x77814a
export const lincolnArcade={
 50979:{side:M.STUCCO,color:porcelain,trim:porcelain,casing:sea,shingles:0xb6613f,
  finish:M.TILE,skirt:0xe0d8c5,base:.574,ceiling:2.943,deck:clay,panes:0,
  inset:[-1.714,.416,.934],step:[-.589,1.903,3,.321],landing:.48,treads:clay,
  walkMaterial:M.BRICKWALK,walk:0xba7b61,curved:true,stepMaterial:M.BRICK,
  detail:arcade},
 51039:{side:M.STUCCO,color:plaster,trim:timber,glass:0x839398,shingles:slate,
  skirt:0xc4b697,sill:0xab9275,base:.511,ceiling:2.964,panes:2,deck:0xa5937c,
  inset:[-.812,.939,.582],step:[.066,2.759,2,.344],landing:1.037,treads:0x9d7a63,
  walk:0xbda98d,walkMaterial:M.CONCRETE,casing:timber,sideLights:{6:false,8:false},
  detail:jetty}
}

// Trained along a wire below the windows. Retain the woody twists in
// the fall, with only a few clusters hanging from the outer tips.
function creeper(f,l,r){
 if(!l)return
 let t=0
 for(const [dx,h] of [[.069,3.466],[-.089,3.866],[.111,3.641]]){
  const c=r.pick([0x604738,0x6e4c33,oak])
  let p=[.683+dx,.174,.925]
  for(let i=1;i<=17;i++){
   const a=i/17
   let q=[.684+dx+sin(t+a*10)*.113-.256*a*a,.127+a*h,.922+.087*cos(t+a*11)]
   f.pipe(p,q,.054-.027*a,c,M.BARK,.053-.028*a,6)
   p=q
  }
  for(let j=0;j<22;j++){
   const a=j/22,q=[p[0]-.252+r.b(-.12,.071),3.708+.083*sin(t+a*16),.817+.153*cos(t+a*10)]
   const width=.044-.028*a
   f.pipe(p,q,width,c,M.BARK,width,6)
   if(l===2){
    let v=[q[0]-.277,q[1]+r.b(-.18,.348),q[2]+r.b(-.156,.19)]
    f.pipe(q,v,.013,c,M.BARK,.004,5)
    f.pipe(v,[v[0]-.166,v[1]+r.b(-.143,.21),v[2]-.132],.009,c,M.BARK,.002,4)
   }
   if(a>.46&&r()<.633)bush(f,q[0],q[1]-.16,q[2],.312,.352,r.pick([laurel,0x7c6a2b,0x986133]),r,l)
   p=q
  }
  t+=2.099
 }
}

function arcade({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[5.882,.982,5.857,12.125,1.484,1.168],[5.77,12.112,4.438,15.358,1.158,.972]],laurel)
 if(nav){
  nav.rect(f,-.611,.252,2.716,.554)
  nav.rect(f,-3.071,1.271,2.947,1.63)
  return
 }
 doorLight(rear,-.589,o.base,walnut,walnut,l,0)
 light(f,-3.548,1.661,2.827,2.052,3,0,sea,l)
 light(f,3.112,1.712,2.211,2.139,2,0,sea,l)
 light(f,-3.538,4.728,1.823,1.381,2,1,sea,l)
 light(f,3.075,4.338,1.185,1.838,1,1,sea,l)
 fanlight(f,l,-.803,.025,4.071,5.289,.589,sea,0x718789,1)
 // The entry sits behind a heavy white arcade, with a low relief
 // scallop above the dark green bead at its spring.
 f.box(-.652,.279,.251,2.954,.563,.509,brick,M.BRICK)
 f.box(-.652,.553,.224,3.021,.079,.617,clay,M.BRICKWALK)
 f.box(-2.112,3.162,.359,6.351,1.118,.889,porcelain,M.STUCCO)
 f.box(-2.134,3.707,.364,6.478,.099,.954,sea,M.PLANK)
 for(let [x,w] of [[-5.099,.379],[-1.945,.667],[.681,.745]]){
  f.box(x,1.465,.357,w,2.468,.879,porcelain,M.STUCCO)
  f.box(x,2.595,.404,w+.067,.129,.896,sea,M.PLANK)
  f.box(x,.334,.396,w+.091,.293,.968,tint(porcelain,.861),M.STUCCO)
 }
 f.ring(-.609,2.741,.834,.632,.322,.047,straw,M.STUCCO,21)
 for(let s of [-1,1])f.ring(-.609+s*.649,2.713,.836,.169,.11,.033,straw,M.STUCCO,12)
 if(!l)return
 // The brick walk swings toward the side drive before it meets the sidewalk.
 gardenWalk(f,l,[[-.589,1.341],[-1.35,2.894],[-4.346,6.719],[-4.969,12.306],[-4.969,17.369]],1.471,0xb17053,false,M.BRICKWALK)
 fascia(f,0,11.102,5.432,porcelain,l)
 tiles(f,0,5.629,-.368,11.306,.898,.317,0xb36140,l)
 downspout(f,1.388,0,5.52,0xaeaaa0,l,.3)
 sign(f,-1.931,2.052,.812,.422,.172,'451',iron,'Serif',570,1)
 creeper(f,l,r)
 ivy(f,3.635,.644,3.677,l,r)
 ivy(f,-3.195,1.663,2.777,l,r)
 for(let [x,z,h]of [[-2.692,1.501,1.104],[-3.376,1.683,1.388],[-4.142,1.786,1.247],
  [-5.08,1.041,1.278],[.609,1.371,1.015],[1.443,1.075,1.228],[4.611,.87,.978]]){
  bush(f,x,.154,z,.622,h,laurel,r,l,h>1.02?honeysuckle:0)
 }
 pots(f,.858,1.147,r,l,1.014,0xd7444a)
 sconce(rear,.135,2.159,.038,l)
}

function dormer(f,l,x,z,y,w,roof,h){
 const q=f.sub(x,z)
 q.box(0,y+.556,-.822,w,1.416,1.645,plaster,M.STUCCO)
 sash(q,0,y+.579,.036,w-.312,1.057,1,timber,l,3)
 pediment(q,0,y+1.332,.058,w+.08,h,1.962,timber,plaster,roof,l,M.STUCCO)
 for(const s of [-1,1])wood(q,s*(w*.5-.055),y+.581,.031,.09,1.413,.085,slate)
}

function jetty({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[-11.291,-.951,-11.044,6.704,1.946,1.352],
  [-10.991,6.694,-8.579,8.55,.978,1.067],[6.345,-2.483,6.653,6.929,1.676,1.559]],laurel)
 if(nav){
  nav.rect(f,.061,.662,3.988,1.293)
  return
 }
 const B=o.base,x=.067
 doorLight(rear,x,B,oak,oak,l,0)
 vault(f,x,2.343,.093,1.759,.63,.496,plaster,l?19:7,.352)
 wood(f,x,2.722,.075,1.944,.148,.176,timber)
 f.box(x,2.653,.171,.132,.253,.087,0xc8ae81,M.STONE)
 f.ring(x,2.343,.153,.88,.351,.111,timber,M.PLANK,21)
 f.ring(x,2.339,.142,.803,.324,.048,0xc7ae84,M.STUCCO,21)
 f.box(x,.251,.513,3.693,.512,1.061,0xbda98c,M.CONCRETE)
 f.box(x,.471,.512,3.834,.091,1.161,0xbda492,M.STONE)
 for(let s of [-1,1]){
  wood(f,x+.938*s,1.428,.072,.143,1.839,.174,timber)
  f.box(x+1.648*s,.457,.591,.532,.887,1.218,0xb19782,M.BRICK)
  for(let i=0;i<2;i++)f.box(x+1.648*s,.851+i*.139,.608,.594,.071,1.264,0x88513a,M.BRICKWALK)
  f.box(x+1.647*s,1.066,.609,.741,.114,1.297,0xcfb99d,M.STONE)
  light(f,x+3.097*s,1.568,1.704,1.676,2,3,timber,l)
  light(f,x+3.087*s,4.351,1.193,1.306,2,2,timber,l)
 }
 // The centre gable comes forward to meet the overhanging verge.
 const q=f.sub(x,.587)
 pediment(q,0,5.161,-.003,3.952,1.917,1.792,timber,plaster,slate,l,M.STUCCO)
 q.box(0,4.032,-.314,3.732,2.276,.634,plaster,M.STUCCO)
 for(let s of [-1,1]){
  wood(q,1.801*s,4.037,.043,.182,2.183,.133,timber)
  wood(q,1.076*s,4.413,.067,.141,2.861,.128,timber)
  wood(q,.366*s,4.656,.067,.127,3.395,.122,timber)
  for(let dx of [1.341,1.583]){
   wood(q,s*dx,2.851,-.206,.123,.322,.554,timber)
   if(l)q.beam([s*dx,2.508,-.54],[s*dx,2.878,-.069],.129,.107,timber,M.PLANK)
  }
 }
 wood(q,0,2.995,.081,3.998,.212,.236,timber)
 wood(q,0,5.124,.084,3.746,.127,.153,timber)
 wood(q,0,3.813,.082,2.233,.109,.131,timber)
 for(let i=-1;i<=1;i++)sash(q,i*.702,4.471,.125,.608,1.133,1,timber,l,2)
 // West library and the lower three-sided bay.
 const bay=f.sub(-6.023,1.759,.003)
 light(bay,0,1.589,2.811,1.619,3,3,timber,l)
 for(let s of [-1,1]){
  light(bay.sub(s*1.536,-.65,-s*pi/2),0,1.606,1.043,1.566,1,3,timber,l)
 }
 light(f.sub(-8.547,.425),0,1.567,1.473,1.557,2,3,timber,l)
 light(f.sub(-6.422,.546),0,4.126,2.055,1.137,3,2,timber,l)
 dormer(f,l,-2.935,-1.616,6.314,1.233,slate,.657)
 dormer(f,l,2.826,-1.602,6.329,1.386,slate,.719)
 f.box(-8.917,7.864,-3.597,.606,2.594,.977,plaster,M.STUCCO)
 f.box(-8.917,9.141,-3.597,.688,.112,1.019,0xc5baa2,M.STONE)
 if(!l)return
 for(let s of [-1,1]){
  downspout(f,4.261*s,.013,4.764,0x453d34,l)
  for(let j=0;j<12;j++)f.flat(x+1.153*s,.146,1.927+.719*j,.322,.707,clay,M.BRICKWALK)
 }
 // Suspended lantern under the projecting middle room.
 q.pole(0,.195,2.343,.707,.024,iron,M.IRON)
 q.pole(0,.194,2.337,.279,.095,0xdebf86,M.GLASS,.133,6)
 q.pole(0,.193,2.61,.136,.137,iron,M.METAL,.047,6)
 q.pole(0,.193,2.299,.052,.107,iron,M.METAL,.103,6)
 sign(f,1.322,2.002,.022,.439,.137,'467',timber,'Serif',590,1)
 ivy(f,-6.418,2.374,3.728,l,r)
 for(let s of [-1,1]){
  bush(f,x+s*1.937,.148,1.623,.551,.827,laurel,r,l)
  for(let i=0;i<9;i++){
   const X=s*(2.668+i*.713)
   bush(f,X,.151,r.b(2.937,3.749),r.b(.384,.614),r.b(.361,.926),i%4?laurel:sage,r,l)
   if(i%3===0)tuft(f,X,.176,3.791,.961,.573,sage,r)
  }
 }
}
