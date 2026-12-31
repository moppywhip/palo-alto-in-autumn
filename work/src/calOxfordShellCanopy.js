import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {site} from './calAshPlan.js'
import {shellMark,vPower,fuelReadout,octanes} from './calOxfordShellPrint.js'

const red=0xbf242c,yellow=0xf2bb31,white=0xf0f0ea,cream=0xd3cfc3
const silver=0x9b9f9b,frame=0xbebfbd,wire=0x292b2d
export const pumps=f=>f.sub(-203.14,-167.016,.24194)
function crown(q,l){
 // 3DEP traces a top seam between 5.26 and 5.45 metres at
 // the canopy rim and a slightly lower inner roof pan.
 q.box(0,4.761,0,15.688,.232,7.433,white,M.METAL,47)
 q.flat(0,4.878,0,15.692,7.439,cream,M.TIN)
 for(let s of [-1,1]){
  for(let k of [0,1]){
   const w=k?7.373:15.728
   const a=k?q.sub(7.817*s,0,-s*pi/2):q.sub(0,3.684*s,s===1?0:pi)
   a.box(0,5.023,0,w,.767,.175,white,M.METAL,k?51:63)
   a.box(0,4.813,.119,w-.323,.179,.096,red,M.METAL,61)
   a.box(0,5.083,.129,w-.302,.367,.121,yellow,M.METAL,61)
   if(k&&s===-1)continue
   const m=k?-1.71:-3.462*s
   a.box(m,5.004,.158,1.117,.831,.139,white,M.METAL)
   if(l)a.front(m,5.004,.235,.826,.768,white,M.LIT,shellMark())
   else a.disk(m,5.023,.236,.303,.292,yellow,M.MATTE,7)
  }
  q.box(4.742*s,2.433,0,.378,4.506,.348,white,M.METAL,15)
  q.box(4.742*s,4.49,0,.676,.342,.643,white,M.METAL,47)
  q.box(4.742*s,.443,0,.414,.503,.386,silver,M.METAL,31)
 }
 q.box(0,4.501,0,14.531,.349,.394,0xdeddd6,M.METAL,47)
 if(!l)return
 for(let x of [-6.454,-2.371,2.371,6.454])for(let s of [-1,1]){
  q.box(x,4.614,2.194*s,.543,.088,.519,frame,M.METAL,47)
  q.box(x,4.568,2.194*s,.424,.014,.409,0xfff2d3,M.GLOW,47)
 }
 for(let i=-3;i<=3;i++)q.box(i*2.14,4.964,0,.127,.19,7.291,frame,M.METAL,29)
}
function guard(p,l){
 // U-shaped pipe rail, rolled corners and two flush base flanges.
 const bits=[[-.319,.166],[-.319,.817],[-.288,.896],[-.221,.927],[.221,.927],
  [.288,.896],[.319,.817],[.319,.166]]
 if(l===2)for(let s of [-1,1])p.pole(.319*s,0,.15,.044,.116,frame,M.METAL,.114,8,'end')
 for(let i=0;i<bits.length-1;i++){
  const [x,y]=bits[i],[X,Y]=bits[i+1]
  p.pipe([x,y,0],[X,Y,0],.053,white,M.METAL,.053,l===2?8:5,false)
 }
}
function hose(p){
 const chain=[[.427,2.227,.102],[.526,2.167,.116],[.683,1.637,.125],[.713,.802,.131],
  [.707,.539,.129],[.662,.424,.129],[.548,.381,.13],[.475,.438,.136],[.431,.662,.182],[.406,1.015,.224]]
 for(let i=0;i<chain.length-1;i++)
  p.pipe(chain[i],chain[i+1],.018,wire,M.MATTE,.018,5,false)
 p.box(.332,1.162,.272,.142,.488,.061,wire,M.MATTE)
 p.beam([.373,1.351,.352],[.423,.996,.33],.083,.076,wire,M.MATTE)
 p.beam([.357,1.347,.349],[.312,1.294,.296],.074,.069,silver,M.METAL)
 p.box(.354,1.234,.349,.084,.143,.073,0x474c4d,M.METAL)
 p.box(.312,1.122,.331,.041,.147,.036,silver,M.CHROME)
}
function pump(q,l,num){
 q.box(0,.262,0,1.083,.239,.521,wire,M.METAL,31)
 q.box(0,.983,0,1.068,1.419,.474,white,M.METAL,31)
 q.box(0,1.875,0,.924,.469,.106,white,M.METAL,3)
 q.box(0,2.239,0,1.398,.286,.492,white,M.METAL)
 for(let s of [-1,1]){
  q.box(.492*s,1.926,0,.097,.529,.416,frame,M.METAL,15)
  const p=q.sub(0,0,s===1?0:pi)
  p.front(0,.56,.242,1.013,.401,yellow,M.MATTE)
  p.front(-.329,.56,.247,.258,.403,red,M.MATTE)
  p.box(-.045,1.231,.247,.511,.882,.051,frame,M.METAL,61)
  p.front(-.047,1.428,.281,.456,.333,wire,M.MATTE)
  if(!l){p.front(0,2.239,.256,1.328,.239,red,M.MATTE);continue}
  p.front(.003,2.239,.258,1.328,.249,white,M.SIGN,vPower())
  p.front(-.047,1.428,.291,.392,.262,white,M.SIGN,fuelReadout())
  p.front(-.056,.897,.287,.469,.187,white,M.SIGN,octanes())
  p.box(-.015,1.111,.296,.232,.148,.053,wire,M.MATTE)
  p.front(-.021,1.129,.329,.154,.054,0x9faea1,M.MATTE)
  p.front(.396,1.548,.247,.217,.236,yellow,M.MATTE)
  sign(p,.396,1.559,.254,.157,.172,String(num+(s<0?1:0)),red,'Sans',772)
  if(l===2){
   hose(p)
   for(let i=0;i<3;i++)p.front(-.36,.988+i*.123,.246,.187,.087,
    [0x286499,0x7bb4ca,0x8e4970][i],M.MATTE)
  }
 }
}
function station(q,l,s){
 const a=q.sub(4.742*s,0)
 for(let t of [-1,1]){
  const h=a.sub(0,1.934*t,-pi/2)
  pump(h,l,(t===1?3:1)+(s===1?0:4))
  const p=a.sub(0,.348*t,t===1?0:pi)
  p.box(0,2.819,0,.699,.317,.203,yellow,M.METAL)
  if(l){
   const card=t===1?4:2
   sign(p,-.012,2.823,.114,.514,.235,[card+(s>0?0:4),card-1+(s>0?0:4)].join('  '),red,'Sans',812,6)
   guard(a.sub(0,.827*t),l)
  }
  // Windshield squeegee and two service bins beside the pump.
  const b=a.sub(0,2.957*t,t===1?0:pi)
  b.box(0,.543,0,.684,.786,.421,wire,M.MATTE,31)
  b.box(0,.964,0,.714,.119,.453,0x565555,M.MATTE)
  if(!l)continue
  b.front(0,.584,.219,.611,.564,0xd4d5d3,M.MATTE)
  b.front(.004,.585,.231,.578,.161,0x3c704c,M.MATTE)
  b.box(.009,1.029,0,.501,.013,.213,wire,M.MATTE)
  b.pipe([.164,.86,.073],[.082,1.289,.073],.012,wire,M.MATTE,.012,5,false)
  b.box(.083,1.291,.072,.217,.032,.043,wire,M.MATTE)
  if(l===2){
   sign(b,0,.579,.237,.487,.082,'RECYCLE',white,'Narrow',712)
   for(let r of [-1,1]){
    const v=b.sub(.346*r,0,-r*pi/2)
    v.front(0,.554,0,.364,.588,0xe1e5df,M.MATTE)
    v.front(0,.585,.007,.351,.151,0x406444,M.MATTE)
    sign(v,0,.588,.013,.317,.07,'RECYCLE',white,'Narrow',719)
   }
  }
 }
}
function canopy(f,l,g){
 const q=pumps(f)
 if(!g)crown(q,l)
 for(let s of [-1,1]){
  if(g)g.rect(q,4.742*s,0,.811,6.427,.043)
  else station(q,l,s)
 }
}
export const shellCanopy=site(44604,canopy,(f,g)=>canopy(f,0,g))
