// The low building opposite 611 has a deep, tree-shaded notch in the
// street frontage. Immediately north, two drives meet the same sidewalk.
// Crossing the one-way ramp and the flat aisle at one grade hides an
// entire storey of the measured retaining walls.
import {Frame} from './mesh.js'
import {pi,M,tint,rng} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {sign} from './atlas.js'
import {entry,glazing,room} from './display.js'
import {tuft,pots} from './garden.js'
import {letters,grille} from './eastMasonry.js'
import {profile,sash} from './carpentry.js'
import {pair,skin,border,cart} from './eastHomeParts.js'
import {cooler,touchpad} from './eastHomeModern.js'
import {overheadPanels} from './eastHomeEmma.js'

const h=pi/2,steel=0x52554e,ink=0x323934,cream=0xe1d7be,sand=0xbca98d
const sage=0x486155,walnut=0x8a6343,plaster=0xd2c9b4
const stucco=0xeee8df,brown=0x504742,bronze=0x4b443f,umber=0x56453a
const nickel=0xa6a89b,glaze=0x869493,slat=0x9d998b,curb=0xbcb3a2
const verge=0x686d3f,deck=0xc7bbaa,slab=0xb4a996,soil=0x6d4731
const concrete=0xcbbca6,bitumen=0x7b736c,silver=0x939587
const base=486.856,top=502.262,left=193.125,right=196.592
const grade=[[base,-2.417],[487.54,-2.315],[497.712,-.298],[500.417,.014],[top,.143]]
const plate=[482.207,203.757,500.831,203.757,500.831,217.411,494.868,217.411,494.868,225.879,482.207,225.879]
export function cowperDepth(x,z){
 if(x<463||x>504||z<191||z>227.668)return null
 if(x>494.863&&x<503.47&&z>218.147&&z<221.634)return .155
 if(x>480.897&&x<=503.478&&z>197.671&&z<203.681)return .135
 if(x>top&&x<503.466&&z>=left&&z<=right)return .149
 if(x>464.117&&x<=473.335&&z>217.661&&z<220.841)return .148
 if(z<left||z>right||x<base||x>top)return null
 for(let i=1;i<grade.length;i++){
  let [a,y]=grade[i-1],[b,t]=grade[i]
  if(x<=b)return y+(t-y)*(x-a)/(b-a)
 }
 return null
}
export function survey630(data){
 const office=data.b.find(r=>r[0]===51720)
 if(!office)return
 office[4]=plate.slice()
 // Tree crowns at the bend overlap the taller redwood to the west.
 for(let [x,z,y,r,d] of [[499.777,222.872,13.128,5.247,.401],[502.632,216.792,14.977,5.571,.633]]){
  if(!data.t.some(([u,v])=>Math.hypot(x-u,z-v)<.85))data.t.push([x,z,3,y,r,d,3,0,[3,43,23,-81,76,-39,-72]])
 }
 const lamp=data.features?.street_lamp
 if(lamp&&!lamp.some(([u,v])=>Math.hypot(506.246-u,226.983-v)<2.14))lamp.push([506.246,226.983])
 // Ground returns put the collection box in the verge, clear of the walk.
 const mail=data.features?.post_box?.find(([x,z])=>x===504.9&&z===226.6)
 if(mail){mail[0]=505.612;mail[1]=228.431}
 const gable=data.b.find(r=>r[0]===51723)
 if(gable)gable[2]=5.569
 // Keep the entrance across the first two stalls clear. The published
 // parking polygon follows the outer asphalt around the corner. Leave
 // turning room at the two garage leaves at the other end of the lane.
 const park=data.lots?.find(([n,p])=>p[0]===481.2&&p[1]===226.24&&p[2]===481.05)
 if(park)park[1]=[481.2,226.24,481.083,203.191,475.476,203.169,475.452,195.663,...park[1].slice(4,10),462.017,213.468,474.811,213.468,...park[1].slice(-2)]
 if(!data.s||!data.k)return
 surveyAprons(data,[
  [506.821,194.85,h,2.247,1.774,.426],
  [506.814,200.343,h,2.774,1.778,.412]
 ],51720)
 // Add a fully internal hole under the ramp. Keep the sidewalk at
 // street level, and retain the apron notches in both source rings.
 let found=0
 for(let i=0;i<data.s.length;i++){
  const [kind,p]=data.s[i]
  if(kind!==0||p[0]!==456||p[1]!==152||p[3]!==228)continue
  const row=(data.cutwalk[i]||[data.s[i]])[0]
  data.cutwalk[i]=[[...row,[base-.078,left-.082,top,left-.082,top,right+.082,base-.078,right+.082]]]
  found++
 }
 if(found!==1)throw Error('Cowper garage does not match its sidewalk cell')
}
function sunkenDrive(q,l,g){
 const center=(left+right)/2,d=right-left,w=top-base,mid=(top+base)/2
 if(g){
  g.rect(q,base-.057,center,.388,d+.346)
  for(let z of [left,right])g.rect(q,mid,z,w,.166)
  g.rect(q,493.234,197.203,13.943,.619)
  return
 }
 for(let i=1;i<grade.length;i++){
  const [a,y]=grade[i-1],[b,t]=grade[i]
  q.b.quad(q.p(a,y,right+.116),q.p(b,t,right+.116),q.p(b,t,left-.116),q.p(a,y,left-.116),slab,M.AGGREGATE)
  if(l){
   const n=Math.ceil((b-a)/.473)
   for(let j=0;j<n;j++){
    let x=a+(b-a)*j/n,H=y+(t-y)*j/n
    q.flat(x,H+.004,center,.014,d-.119,0x948779,M.AGGREGATE)
   }
  }
 }
 for(let s of pair){
  let z=center+s*d/2
  q.box(mid,-1.085,z,w+.116,2.81,.197,concrete,M.AGGREGATE)
  q.box(mid,.329,z,w+.189,.076,.243,deck,M.AGGREGATE,31)
  q.box(mid,.396,z,w+.06,.057,.231,slab,M.STONE)
  // Both retaining walls step down before the open rails at street level.
  q.box(493.093,.832,z,12.683,.845,.229,concrete,M.AGGREGATE)
  q.box(493.093,1.253,z,12.723,.079,.272,cream,M.AGGREGATE)
  if(l){
   for(let j=0;j<2;j++){
    let x=499.576+j*2.458
    q.box(x,.798,z,.039,.853,.048,ink,M.METAL)
    if(l===2)q.box(x,.438,z,.094,.046,.112,nickel,M.METAL)
   }
   for(let t of [.531,.878,1.216])q.pipe([499.355,t,z],[502.033,t,z],.029,steel,M.METAL,.029,8)
   for(let x of [488.361,491.573,494.833,498.176]){
    let a=q.sub(x,z-s*.101,s===1?pi:0)
    a.box(0,.206,0,.296,.139,.041,steel,M.METAL,31)
    a.front(0,.194,.022,.209,.048,0xffda9b,M.GLOW)
   }
  }
 }
 q.box(base-.089,-1.061,center,.277,2.877,d+.159,steel,M.METAL)
 const gate=q.sub(base+.065,center,-h)
 grille(gate,0,-1.178,0,d-.191,2.399,0x737471,l)
 gate.box(0,.154,.067,d+.112,.199,.241,concrete,M.AGGREGATE)
 for(let s of pair)gate.box(s*(d*.5-.132),-1.12,.091,.189,2.739,.319,concrete,M.AGGREGATE)
 gate.box(0,.088,.228,d-.383,.146,.035,0xc49545,M.METAL)
 if(l){
  for(let j=-4;j<=4;j++)gate.beam([j*.317-.082,.021,.25],[j*.317+.082,.149,.25],.093,.023,ink,M.METAL)
  gate.box(0,.283,.077,d+.226,.147,.244,deck,M.AGGREGATE)
 }
 // The raised planting strip sits between the garage drive and
 // the adjacent surface parking access.
 const a=q.sub(493.307,197.275)
 border(a,l,11.86,.861,1.239,verge,0,63011,true)
 q.box(493.632,.218,197.791,14.763,.181,.124,deck,M.AGGREGATE)
 q.flat(493.578,.146,shiftN,17.381,2.449,0x827a71,M.ROAD)
 q.flat(502.861,.149,center,1.201,d+.215,slab,M.AGGREGATE)
}
const shiftN=191.813
function lights(q,l,w,n,b=.828,t=2.986,seed=630){
 let R=rng(seed),d=w/n
 q.box(0,(t+b)/2,.017,w+.143,t-b+.154,.146,steel,M.METAL,31)
 for(let i=0;i<n;i++){
  let x=d*((i+.5)-n*.5)
  q.front(x,(t+b)*.5,.097,d-.018,t-b,tint(glaze,R.b(.921,1.049)),M.WINDOW,[0,0,1,1])
  if(!l)continue
  let drop=R.pick([.186,.241,.335,.713,.912])
  q.front(x,t-(t-b)*drop*.5,.101,d-.069,(t-b)*drop,tint(slat,R.b(.986,1.073)),M.BLINDS,[0,0,1,drop])
  q.box(x,t-(t-b)*drop,.112,d-.037,.046,.029,steel,M.METAL,17)
  q.box(x-d*.5,(t+b)*.5,.111,.048,t-b,.081,nickel,M.METAL,29)
 }
 q.box(w*.5,(t+b)*.5,.111,.054,t-b,.081,nickel,M.METAL,29)
 q.box(0,b-.086,.087,w+.201,.107,.239,cream,M.AGGREGATE)
 if(l)q.box(0,t-.287,.126,w,.044,.074,nickel,M.METAL)
}
function lobby(q,l){
 room(q,4.168,3.034,3.334,0xcabd9f,0xbeb5a3,0xe4dbcb,.174)
 entry(q,-.318,-.019,1.969,2.989,steel,l,null,true,2.394,.177)
 glazing(q,-1.696,.752,.216,3.002,1,steel,l,0,2.397)
 glazing(q,1.372,1.373,.211,3.002,2,steel,l,0,2.398)
 q.box(.91,.613,-2.231,2.016,.912,.691,0x946a43,M.PLANK)
 q.box(.905,1.082,-2.223,2.087,.073,.757,cream,M.MAPLE)
 q.box(1.209,1.234,-2.473,.053,.312,.075,slate,M.METAL)
 q.box(1.209,1.444,-2.461,.498,.318,.066,ink,M.METAL)
 q.front(1.277,1.465,-2.416,.48,.291,0x505957,M.GLASS)
 q.box(-.988,1.347,-3.269,1.483,2.518,.125,walnut,M.PLANK)
 q.box(-.952,1.239,-3.112,.806,.039,.138,nickel,M.CHROME)
 for(let s of pair){
  q.box(s*1.043,2.974,-1.306,.939,.056,.254,0xffe1b6,M.GLOW)
  q.box(s*2.106,1.566,.032,.128,2.978,.171,sage,M.METAL)
 }
 if(l){
  let R=rng(63093)
  pots(q,-1.693,-1.054,R,l,.839)
  q.box(-.337,.188,.456,1.924,.021,.891,0x504e41,M.FABRIC)
  sign(q,-.311,2.693,.037,.612,.204,'630',0xf8f4e9,'Sans',677,6)
  touchpad(q.sub(-1.426,.064),l)
  q.box(-1.693,1.638,.061,.419,.371,.027,plaster,M.METAL)
  for(let y of [1.727,1.633,1.576,1.526])q.front(-1.691,y,.079,y>1.66?.286:.335,.018,steel)
 }
}
const slate=0x646357

function wing(q,l,x,X,z,Z){
 let w=X-x,d=Z-z,a=q.sub((x+X)*.5,(z+Z)*.5)
 a.box(0,1.655,0,w,3.259,d,stucco,M.STUCCO,31)
 a.box(0,.14,.014,w+.041,.208,d+.044,0xa8a9a4,M.AGGREGATE,31)
}
function coping(q,l,x,X,z,Z,H){
 let w=X-x,d=Z-z,a=q.sub((x+X)*.5,(z+Z)*.5)
 a.box(0,H-.261,0,w-.18,.344,d-.172,cream,M.PLANK)
 a.box(0,H-.157,0,w,.326,d,brown,M.METAL)
 if(l)for(let j=0;j<3;j++)a.box(0,H-.043-.106*j,0,w+.026,.025,d+.027,0x71645a,M.METAL)
 a.box(0,H-.324,0,w+.046,.054,d+.053,ink,M.METAL)
 a.box(0,H+.017,0,w+.061,.053,d+.062,brown,M.METAL)
 a.box(0,H-.397,0,w-.149,.091,d-.175,stucco,M.STUCCO)
 a.flat(0,H+.053,0,w-.175,d-.158,0xbcb6ab,M.GRAVEL)
 if(l)a.flat(0,H+.055,0,w-.426,d-.407,0xbeb8ad,M.GRAVEL)
}
function services(q,l){
 for(let [x,z,w,d,y] of [[484.284,206.509,2.017,1.048,3.78],[488.917,210.455,1.285,1.712,3.778],[490.778,215.422,1.956,1.097,3.768],[486.713,219.007,1.596,1.143,3.68]]){
  cooler(q.sub(x,z,0,y),l,w,d,.874)
 }
 if(!l)return
 for(let [x,z,w,d] of [[491.521,206.665,14.625,.369],[488.237,216.168,.422,14.641],[497.692,210.47,.306,7.897],[485.683,219.036,5.375,.388]]){
  q.box(x,3.886,z,w,.301,d,silver,M.METAL,31)
  if(l===2){
   let n=Math.floor(Math.max(w,d)*.931)
   for(let i=1;i<n;i++)q.box(x+(w>d?w:0)*(i/n-.5),3.899,z+(d>w?d:0)*(i/n-.5),w>d?.044:w+.043,.326,d>w?.044:d+.034,nickel,M.METAL)
  }
 }
 for(let x of [482.993,493.624,495.794,499.76])q.pole(x,204.723,3.731,.526,.083,steel,M.METAL)
}
function court(q,l){
 const R=rng(630630)
 q.flat(499.171,.144,222.479,8.832,10.438,soil,M.SOIL)
 q.flat(499.205,.147,219.983,8.698,3.548,slab,M.AGGREGATE)
 q.flat(496.617,.152,222.496,3.296,4.228,concrete,M.AGGREGATE)
 q.flat(502.416,.148,222.991,2.129,4.643,concrete,M.AGGREGATE)
 q.flat(496.821,.155,220.194,3.537,2.585,deck,M.TERRAZZO)
 q.flat(500.517,.151,220.121,3.953,2.691,concrete,M.AGGREGATE)
 q.flat(498.416,.15,224.792,7.051,5.635,soil,M.SOIL)
 q.flat(499.937,.166,222.945,2.509,2.812,0x57412d,M.SOIL)
 for(let x of [498.479,501.331])q.box(x,.171,223.059,.127,.111,2.947,curb,M.AGGREGATE)
 for(let z of [221.606,224.499])q.box(499.91,.174,z,2.979,.119,.114,curb,M.AGGREGATE)
 const canopy=q.sub(497.909,220.074)
 canopy.box(0,2.952,0,6.726,.099,3.197,walnut,M.PLANK)
 canopy.box(0,3.081,0,6.789,.189,3.246,brown,M.PLANK)
 canopy.box(0,3.181,0,6.854,.05,3.315,umber,M.METAL)
 for(let s of pair){
  canopy.box(3.008,1.578,s*1.31,.109,2.913,.109,sage,M.METAL)
  canopy.box(3.011,.219,s*1.31,.217,.145,.217,concrete,M.AGGREGATE)
 }
 if(l){
  for(let i=-3;i<=3;i++)canopy.box(i*.868,2.876,.023,.098,.069,3.12,cream,M.PLANK)
  for(let s of pair)canopy.pole(s*1.287,0,2.851,.058,.175,0xffe2ad,M.GLOW,.178,11)
  for(let x of [496.822,498.684,500.577,502.441])q.flat(x,.162,220.056,.014,2.626,0x838174,M.CONCRETE)
  for(let z of [219.364,220.664])q.flat(499.614,.161,z,7.206,.018,0x888274,M.CONCRETE)
  for(let i=0;i<12;i++){
   let a=i*2.4,r=.687+R()*.507
   tuft(q,499.885+r*Math.cos(a),.172,223.015+r*Math.sin(a),R.b(.371,.622),R.b(.324,.558),tint(0x838442,R.b(.784,1.111)),R)
  }
  pots(q,495.32,218.05,R,l,.941,0xd68753,.168)
  pots(q,495.798,222.476,R,l,.904)
  pots(q,495.678,223.085,R,l,.632,0xf1db97)
 }
 border(q.sub(498.988,226.388,0,.038),l,7.088,2.678,.544,0x526238,0xccbe7b,630221)
 border(q.sub(502.423,226.21,-h,.043),l,2.718,2.142,.503,0x435938,0,630222)
}
function garden(q,l){
 const R=rng(63033)
 // Short breaks in the planting leave the outer edge of the paving
 // visible behind the three principal clumps and sidewalk tree.
 q.flat(502.116,.128,210.662,2.688,14.057,soil,M.SOIL)
 for(let [z,w,t,c] of [[205.751,3.91,.592,0x577138],[210.325,4.897,.754,0x6a7437],[215.064,4.201,.471,0x45532e]]){
  border(q.sub(501.782,z,h,.011),l,w,1.482,t,c,0,630*z)
 }
 q.box(503.229,.156,210.737,.114,.076,14.654,curb,M.CONCRETE)
 if(l)for(let i=0;i<23;i++){
  let z=204.105+i*.58
  if(Math.abs(z-216.872)<.527)continue
  let c=R.pick([0x678447,0x899854,0x7e814e,0x6c763d,0xa68d46])
  tuft(q,R.b(502.315,503.156),.141,z,R.b(.497,.86),R.b(.283,.652),c,R)
 }
 q.flat(487.551,.13,226.914,15.017,1.954,0x897664,M.CONCRETE)
 q.flat(481.721,.137,214.774,1.498,22.931,slab,M.AGGREGATE)
 q.flat(491.942,.133,200.612,22.884,5.769,bitumen,M.ROAD)
 q.flat(491.954,.141,203.111,22.978,1.196,slab,M.CONCRETE)
 q.flat(502.875,.147,200.304,1.442,5.091,slab,M.AGGREGATE)

 if(l){
  for(let i=0;i<8;i++)q.flat(481.428+i*3.113,.144,203.136,.016,1.152,0x92877a,M.AGGREGATE)
  for(let i=0;i<3;i++)q.flat(502.976,.151,198.434+i*1.761,1.348,.017,0x927b61,M.AGGREGATE)
  for(let z of [199.414,201.147])q.flat(494.194,.138,z,15.271,.219,0x716961,M.ROAD)
 }
}
export function office630(b,r,l,g){
 const q=new Frame(b,0,0)
 sunkenDrive(q,l,g)
 courtScreen(q,l,g)
 if(g){
  for(let z of [218.764,221.384])g.post(q,500.919,z,.106)
  g.post(q,495.32,218.05,.267)
  g.post(q,495.798,222.476,.263)
  g.rect(q,502.079,210.586,1.891,13.648)
  g.rect(q,498.933,226.233,7.739,2.525)
  return
 }
 wing(q,l,482.207,500.831,203.757,217.411)
 wing(q,l,482.207,491.371,217.409,225.879)
 wing(q,l,491.369,494.868,217.41,218.027)
 wing(q,l,491.368,494.868,222.257,225.879)
 q.box(493.124,3.179,220.139,3.502,.339,4.263,stucco,M.STUCCO)
 coping(q,l,481.788,501.834,203.063,218.199,3.658)
 coping(q,l,481.772,495.266,218.145,226.434,3.59)
 clerestory(q,l)
 lights(q.sub(497.986,217.413),l,4.114,4,.726,2.868,63021)
 lights(q.sub(494.869,224.047,-h),l,2.976,3,.695,2.88,63022)
 lobby(q.sub(494.875,220.141,-h),l)
 garden(q,l)
 court(q,l)
 services(q,l)
 for(let z of [206.634,211.142,220.433,223.584])lights(q.sub(482.203,z,h),l,z>219?2.271:3.193,z>219?2:3,1.012,2.837,z)
 for(let x of [485.403,490.433])lights(q.sub(x,225.886),l,3.432,3,1.474,2.869,x)
 const back=q.sub(482.211,216.213,h)
 back.box(0,1.258,.034,1.26,2.263,.137,sage,M.PLANK)
 back.front(0,1.808,.11,.976,.853,glaze,M.BLINDS,[0,0,1,1])
 grille(back,0,.55,.115,.755,.336,nickel,l)
 if(l){
  back.pole(.451,.171,1.029,.379,.028,silver,M.METAL)
  for(let y of [1.067,1.369])back.pipe([.452,y,.083],[.451,y,.174],.017,steel,M.METAL)
  back.box(-.818,1.697,.097,.192,.389,.203,steel,M.METAL)
  for(let x of [482.891,491.278,499.945])q.pole(x,203.509,.166,3.256,.057,cream,M.METAL)
 }
}
export function carriage630(b,r,l,g){
 const q=new Frame(b,473.19,225.181,-h)
 const side=q.sub(2.673,-3.302,h)
 if(g){
  g.post(q,-2.737,-2.711,.449)
  g.post(q,-2.729,-3.422,.437)
  g.rect(q,5.515,-7.783,1.28,2.631)
  g.rect(q,4.761,.819,1.221,3.516)
  return
 }
 skin(q,0,-4.566,5.243,9.133,.033,3.946,sand,M.STUCCO)
 profile(q,[[-2.912,3.921],[0,5.591],[2.96,3.921]],9.134,0x70665a,sand,cream,l,M.STUCCO,M.ROOF,.342)
 sash(q,0,4.511,.017,1.416,.773,2,cream,l,3,0xa3a59b)
 skin(side,0,-.077,6.424,.196,.064,2.481,plaster,M.PLANK)
 side.box(0,2.483,-.087,6.74,.143,.515,cream,M.PLANK)
 const hood=q.sub(3.633,-3.275)
 hood.b.quad(hood.p(-1.424,2.92,3.391),hood.p(1.148,2.527,3.391),hood.p(1.148,2.527,-3.384),hood.p(-1.424,2.92,-3.384),0x8e8a81,M.ROOF)
 hood.box(1.151,2.399,-.01,.122,.272,6.795,cream,M.PLANK)
 hood.box(.267,1.33,3.234,2.114,2.295,.15,plaster,M.CLAP)
 for(let u of [-3.339,3.291])hood.beam([-1.258,2.879,u],[1.162,2.518,u],.087,.131,cream,M.PLANK)
 const wide=q.sub(4.409,-3.297, -h)
 wide.box(0,1.284,-.074,6.543,2.443,.162,plaster,M.PLANK)
 overheadPanels(wide,l,5.611,2.13,0xe2dbc9,false,7,4)
 q.flat(6.018,.148,-3.874,3.186,8.685,slab,M.AGGREGATE)
 q.flat(5.968,.156,-3.269,3.111,6.507,deck,M.AGGREGATE)
 if(l)for(let x of [4.743,6.11,7.48])q.flat(x,.161,-3.254,.019,6.385,0x948976,M.AGGREGATE)
 border(q.sub(5.515,-7.783,h,.017),l,2.694,1.587,.556,0x5c6c37,0,630852)
 border(q.sub(4.761,.819,-h,.019),l,3.665,1.293,.608,0x788342,0,630856)
 if(l){
  cart(q.sub(-2.736,-2.711),l)
  cart(q.sub(-2.729,-3.422),l,0x325746)
  q.pole(4.817,-6.341,.121,2.291,.047,cream,M.METAL)
  q.pole(-2.747,-6.772,.169,3.829,.061,cream,M.METAL)
  for(let x of [-1.222,1.324])sash(q,x,2.033,.017,1.527,1.603,2,cream,l,2,0x878c8b)
 }
}

function band(q,l,w,n,b,t){
 // Narrow fixed lights touch the soffit. Leave the plaster below unbroken.
 const frame=0x453f36,pane=0x77807c,pitch=w/n
 const H=t-b,y=(t+b)*.5
 q.box(0,y,.034,w+.051,H+.054,.113,frame,M.METAL)
 if(!l){
  q.front(0,y,.093,w,H,pane,M.WINDOW,[0,0,n,1])
  return
 }
 const R=rng(630+n)
 for(let i=0;i<n;i++){
  let x=pitch*(i+.5)-w/2
  q.front(x,y,.097,pitch-.052,H-.038,tint(pane,R.b(.81,1.07)),M.WINDOW,[0,0,1,1])
  q.box(x-pitch*.5,y,.123,.069,H+.055,.098,frame,M.METAL,29)
  if(l===2&&n<11&&i%3!==0){
   let d=i===2||i===3?.33:.708
   q.front(x,t-d*H*.5,.102,pitch-.084,d*H,0x9d9d89,M.BLINDS,[0,0,1,d])
   q.box(x,t-d*H,.11,pitch-.07,.035,.036,slat,M.METAL)
  }
 }
 q.box(w*.5,y,.123,.069,H+.055,.098,frame,M.METAL,29)
 q.box(0,b-.028,.108,w+.133,.047,.182,brown,M.METAL,29)
 q.box(0,b-.068,.027,w+.177,.049,.137,0xd0cac1,M.STUCCO,29)
}
function clerestory(q,l){
 const front=q.sub(500.833,210.45,-h)
 band(front,l,11.913,11,2.463,3.154)
 letters(front,.669,2.148,.012,.543,.218,'630',ink,'Sans',573,7)
 for(let s of pair)front.box(s*6.314,1.667,.139,.767,3.115,.316,stucco,M.STUCCO,31)
 grille(front,6.329,2.805,.302,.306,.393,nickel,l)
 if(l){
  const a=front.sub(6.093,1.159)
  a.pole(0,0,.135,.817,.026,steel,M.METAL)
  a.box(0,.928,0,.423,.311,.037,0x7f3932,M.METAL)
  a.box(0,.739,0,.386,.073,.039,0xb39754,M.METAL)
  for(let i=0;i<3;i++)a.front(0,1.004-i*.074,.021,i===2?.337:.291,.025,cream)
 }
 const side=q.sub(491.421,203.755,pi)
 band(side,l,13.403,9,1.698,3.095)
 for(let s of pair){
  side.box(s*8.33,1.548,.091,1.017,2.95,.181,stucco,M.STUCCO)
  side.box(s*8.336,1.451,.187,.069,2.619,.041,0xb4b3ac,M.METAL)
  if(l){
   side.box(s*8.48,1.082,.198,.241,.376,.074,0xc2c1b8,M.METAL)
   side.box(s*8.48,1.081,.237,.159,.287,.033,0x9e9e94,M.METAL)
  }
 }
 if(l)for(let u of [-6.713,-3.733,-.749,2.228,5.215,6.697]){
  side.box(u,2.38,.192,.113,1.453,.067,bronze,M.METAL,29)
 }
 // Conduit and equipment are behind a folded strip of white sheet metal.
 // Only three straight runs clear the surrounding canopy in the survey.
 for(let [x,z,w,d] of [[491.355,206.609,16.492,.144],[499.547,209.132,.122,5.153],[483.204,211.835,.142,10.59]]){
  q.box(x,4.323,z,w,1.287,d,0xece9e0,M.STUCCO)
  q.box(x,4.972,z,w+.062,.056,d+.054,0xe3e1d9,M.METAL)
  if(l){
   let n=Math.max(1,Math.round(Math.max(w,d)*.714))
   for(let j=1;j<n;j++){
    const a=(j/n-.5)
    q.box(x+(w>d?w:0)*a,4.317,z+(d>w?d:0)*a,w>d?.012:w+.006,1.264,d>w?.012:d+.006,0xc1c3bb,M.METAL,29)
   }
  }
 }
}
function courtScreen(q,l,g){
 // A narrow opening leaves the address visible from Cowper. Slats on
 // both sides screen the windows from a pedestrian on the sidewalk.
 const f=q.sub(500.927,220.118,-h)
 for(let [x,w] of [[-2.641,3.576],[1.864,2.026]]){
  if(g){g.rect(f,x,.031,w,.182);continue}
  let a=f.sub(x,.018)
  a.box(0,.321,-.022,w,.126,.147,umber,M.PLANK)
  a.box(0,1.872,-.022,w,.118,.147,umber,M.PLANK)
  if(!l){
   a.box(0,1.094,.064,w,1.576,.069,0x7e6c55,M.PLANK)
   continue
  }
  let n=Math.round(w/.104)
  for(let i=0;i<n;i++){
   let u=w*((i+.5)/n-.5),k=i%4
   a.sub(u,.071,.256).box(0,1.103,0,.079,1.779,.069,tint(0x88725a,.957+.029*k),M.PLANK)
  }
 }
 if(g){
  g.rect(f,-5.396,.041,2.079,.227)
  g.rect(f,-6.363,-2.947,.215,6.146)
  for(let s of pair)g.post(f,.826*s,.039,.083)
  return
 }
 f.box(-5.396,1.08,.041,2.079,1.958,.227,stucco,M.STUCCO,31)
 f.box(-5.396,2.071,.041,2.121,.074,.25,cream,M.AGGREGATE)
 f.box(-6.363,1.026,-2.947,.215,1.885,6.146,stucco,M.STUCCO,31)
 for(let s of pair)f.box(.826*s,1.093,.039,.136,1.911,.136,brown,M.METAL)
 if(!l)return
 const panel=f.sub(.822,.148)
 panel.box(0,1.348,0,.158,.344,.108,ink,M.METAL)
 panel.front(0,1.41,.056,.119,.09,0x788270,M.GLASS)
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)panel.front(i*.032,1.338-j*.036,.057,.019,.024,nickel)
}
