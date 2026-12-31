// Wood screens divide the dining benches from a narrow sushi counter.
// The opening beside the server station connects both aisles.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {wall} from './calAshPlan.js'
import {service} from './calAshMasonry.js'
import {backWall,seatWall,barWall,divider,paperLamps,odoriFloor,
 barHeight,doorZ} from './calOxfordOdoriPlan.js'
import {paper} from './calOxfordOdoriFront.js'
import {walnut,lacquer,oak} from './calOxfordOdoriTables.js'
import {wave} from './calOxfordOdoriPrint.js'

const plaster=0xe5cba5,iron=0x292526,aluminum=0xb2ab9f
function lattice(q,l,d,D){
 const a=q.sub(divider,-(d+D)/2,pi/2),w=D-d
 a.box(0,.586,0,w,.862,.153,walnut,M.PLANK)
 for(let x of [-w/2,w/2])a.box(x,1.579,0,.111,2.844,.122,lacquer,M.PLANK)
 a.box(0,1.747,0,w-.076,1.377,.037,0xffdfa1,M.STUCCO)
 for(let y of [.942,2.473])a.box(0,y,0,w+.103,.121,.133,lacquer,M.PLANK)
 if(!l)return
 const n=Math.round(w/.182)
 for(let i=1;i<n;i++)a.box(w*(i/n-.5),1.724,0,.021,1.501,.053,walnut,M.PLANK,15)
 for(let i=1;i<7;i++)a.box(0,.998+i*.198,0,w,.025,.069,walnut,M.PLANK)
}
function bottle(q,l,x,h,z,k){
 const c=[0x353d28,0x475747,0x693c2e,0xe8d9ba,0x2b3331][k%5],a=q.sub(x,z,0,h)
 a.pole(0,0,.001,.239,.049,c,M.GLAZE,.041,6)
 a.pole(0,0,.227,.084,.02,c,M.GLAZE,.019,5,'end')
 if(l===2){
  a.front(0,.126,.051,.061,.107,k%5===3?0x9a3424:0xd8caa8,M.MATTE)
  a.front(0,.129,.055,.016,.066,k%5===3?0xdbc8a9:0x693b39)
  a.pole(0,0,.296,.039,.022,0xb38459,M.METAL,.022,5,'end')
 }
}
function fishCase(r,l){
 r.box(0,.042,0,4.472,.084,.351,aluminum,M.METAL,31)
 r.box(0,.273,-.015,4.473,.044,.36,aluminum,M.METAL)
 for(let x of [-2.211,-1.119,-.018,1.115,2.211])r.box(x,.164,0,.022,.203,.353,iron,M.METAL,15)
 glass(r,0,4.445,.076,.265,.162,.201)
 if(!l)return
 r.box(0,.227,.109,4.421,.019,.037,0xffe3bd,M.GLOW)
 const c=[0xcb5245,0xeeb07d,0xe89568,0xba4131,0xeecfa0,0xd4834f]
 for(let i=0;i<16;i++){
  const x=(i-7.5)*.274
  r.box(x,.101,0,.241,.034,.248,0x262d31,M.METAL,31)
  const t=r.sub(x,0,.001)
  if((i%4===1||i===13)&&l===2){
   for(let j of [-1,0,1])for(let k of [-1,1]){
    const a=t.sub(j*.075,k*.039)
    a.pole(0,0,.118,.056,.035,0x21312c,M.MATTE,.035,7,'end')
    a.pole(0,0,.172,.005,.03,0xf1e9d1,M.MATTE,.031,7,'end')
    a.pole(0,0,.176,.006,.017,c[(i+k+3)%6],M.MATTE,.015,6,'end')
   }
  }else{
   const a=t.sub(.002,.003,i%2?.139:-.07)
   a.box(0,.139,-.011,.191,.042,.145,tint(c[i%6],.914),M.MATTE,31)
   a.box(.003,.167,-.012,.174,.017,.136,c[i%6],M.MATTE,31)
   if(l===2)for(let j=-2;j<3;j++)a.sub(.031*j,0,-.197).flat(0,.177,-.011,.006,.121,0xecdbc6,M.MATTE)
  }
 }
}
function bar(q,l){
 const y=odoriFloor+barHeight,v=q.sub(11.637,-4.062,pi/2)
 v.box(0,(y+.103)/2,0,5.698,y-.159,.669,walnut,M.BOARD_SCREEN,15)
 v.box(0,y-.026,.075,5.777,.051,.874,oak,M.MAPLE)
 v.box(0,y-.126,.353,5.708,.082,.087,0x9e5836,M.PLANK)
 v.box(0,.355,.349,5.724,.189,.084,lacquer,M.PLANK)
 fishCase(v.sub(.073,-.195,0,y),l)
 const p=q.sub(13.375,-4.062,pi/2)
 p.box(0,.598,0,5.646,.918,.554,walnut,M.PLANK,15)
 p.box(0,1.072,0,5.667,.065,.648,aluminum,M.METAL)
 p.box(0,1.949,-.117,5.609,1.687,.234,lacquer,M.PLANK)
 for(let s of [-1,1]){
  const a=p.sub(s*1.743,.017)
  a.box(0,2.004,0,1.781,1.229,.064,0xbf8d55,M.PLANK)
  for(let i=0;i<3;i++){
   const y=1.367+i*.438
   a.box(0,y,.079,1.853,.046,.341,walnut,M.PLANK)
   a.box(0,y+.038,.084,1.694,.021,.176,0xffdfa0,M.GLOW)
   if(l)for(let k=-4;k<5;k++)bottle(a,l,k*.18,y+.053,.137,k+5+i*4)
  }
 }
 television(p,0,2.043,.15)
 for(let x of [-2.156,2.212]){
  p.box(x,1.281,.161,.291,.337,.289,cream,M.METAL)
  p.pole(x,.166,1.446,.034,.124,aluminum,M.CHROME,.134,9)
 }
 if(!l)return
 for(let x of [-2.612,2.616]){
  const a=v.sub(x,.085)
  a.pole(0,0,y,.149,.083,iron,M.GLAZE,.074,7)
  for(let i=0;i<6;i++)a.pipe([0,y+.13,0],[(i-3)*.031,y+.322-.012*(i%3),.029],.006,oak,M.PLANK,.005,4)
 }
}
const cream=0xf3ebdc
function television(q,x,y,z){
 q.box(x,y,z,1.437,.851,.096,iron,M.METAL)
 q.front(x,y,z+.052,1.381,.772,0x273034,M.GLASS)
 q.disk(x+.634,y-.403,z+.058,.007,.007,0xc3312a,M.MATTE,6)
}
const screens=[[.056,1.996],[3.326,4.672],[6.86,7.56],[9.767,backWall]]
export function diningRoom(q,l,g){
 if(g){
  wall(g,q,seatWall,-backWall,seatWall,.057,.044)
  wall(g,q,barWall,-backWall,barWall,.035,.071)
  wall(g,q,seatWall,-backWall,barWall,-backWall,.136)
  for(let [d,D]of screens)wall(g,q,divider,-D,divider,-d,.083)
  g.rect(q,12.417,-4.062,2.254,5.574,.027)
  return
 }
 q.box(divider,1.565,-backWall-.088,8.928,2.862,.177,plaster,M.STUCCO,15)
 q.box(4.728,1.531,-5.292,.154,2.851,10.591,plaster,M.STUCCO,15)
 q.box(13.73,1.517,-5.239,.137,2.946,10.673,plaster,M.STUCCO,15)
 q.box(divider,3.022,-5.218,9.005,.178,10.772,0xd3bc97,M.STUCCO,32)
 for(let x of [seatWall,barWall]){
  const a=q.sub(x,-5.618,x===seatWall?-pi/2:pi/2)
  a.box(0,.482,.033,9.806,.676,.059,walnut,M.PLANK)
  a.box(0,.831,.057,9.842,.059,.136,oak,M.PLANK)
 }
 for(let [d,D]of screens)lattice(q,l,d,D)
 bar(q,l)
 television(q,6.32,2.332,-backWall+.136)
 service(q,l,7.911,-backWall+.033,walnut,1.037,2.276)
 service(q,l,12.809,-backWall+.057,lacquer,1.074,2.342)
 if(!l)return
 const p=q.sub(seatWall+.022,-5.555,-pi/2)
 p.front(0,1.855,0,8.898,2.013,0xffffff,M.SIGN,wave())
 for(let x of [-4.479,4.479])p.box(x,1.852,.018,.068,2.064,.072,walnut,M.PLANK)
 for(let [x,d]of paperLamps)paper(q.sub(x,-d,0,2.475),l,2)
 for(let d of [1.242,3.143,5.197,7.38,9.64])
  q.box(9.221,2.864,-d,8.931,.098,.113,walnut,M.PLANK)
 q.box(7.188,2.826,-5.471,.127,.129,10.041,walnut,M.PLANK)
 const a=q.sub(8.359,doorZ-.479)
 a.flat(0,odoriFloor+.005,0,1.43,.851,0x534335,M.FABRIC)
 sign(q,7.907,2.564,-backWall+.131,.471,.147,'EXIT',0xce3f31,'Narrow',715,2,true)
}
