// Palantine passes under the translucent barrel at the west edge of
// C. On the east side the open sidewalk is divided by the cafe tables
// and the white planter groups along the fire lane.
import {pi,TAU,M,sin,cos,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {site,point} from './axis.js'
import {cpC} from './cornerPlan.js'
import {outdoorBowl,iceDish} from './cornerTaste.js'
import {streetItem,slat,border} from './walk.js'
import {lined,paving,splines,bed,cube,dish} from './pavers.js'
import {tables,beech,bistro,outdoor,terrace} from './table.js'
import {milk,black,glow,brass,chrome,rail} from './shopfront.js'
import {box} from './retail.js'
const P=pi/2,y=.146,red=0xac4336,pavingColor=0xd8c7af,slate=0x7e7969,green=0x829843
const outside=[
 [7.124,-21.174,.12,.782,[25,29],0,terrace,true,iceDish],
 [7.159,-23.428,-.262,.744,[24,31],0,terrace,true,iceDish],
 [7.084,-27.477,.151,.711,[0,35],0,terrace,true,iceDish],
 [6.817,-30.319,.08,.812,[26,0],0,terrace,true,iceDish],
 [7.229,-33.204,.26,.745,[22,29],0,terrace,true,iceDish],
 [6.919,-35.574,.09,.742,[21,27],0,terrace,true,iceDish],
 [6.948,-39.333,.035,.757,[29,25],0,beech,true,outdoorBowl],
 [6.944,-41.641,.098,.772,[0,27],0,beech,true,outdoorBowl],
 [6.953,-44.032,-.15,.806,[34,21],0,beech,true,outdoorBowl]]
function displays(b,k,l){
 const p=site(b,y)
 tables(p,l,null,outside,terrace)
 const f=p.sub(7.946,-34.693),n=l?12:6
 f.pole(0,0,.001,.166,.254,0x6f6b64,M.METAL,.113,11)
 f.pole(0,0,.132,2.714,.031,chrome,M.METAL,.029,9)
 const edge=(i,d=1,y=0)=>[d*1.392*cos(TAU*i/n),2.296+y,d*1.392*sin(TAU*i/n)]
 for(let i=0;i<n;i++){
  let a=edge(i),b=edge(i+1)
  f.b.tri(f.p(...a),f.p(...b),f.p(0,2.781,0),green,M.FABRIC)
  f.b.tri(f.p(...edge(i+1,1,.031)),f.p(...edge(i,1,.031)),f.p(0,2.811,0),i%2?green:0x88ac4c,M.FABRIC)
  f.b.quad(f.p(...a),f.p(...b),f.p(...edge(i+1,1,-.14)),f.p(...edge(i,1,-.14)),green,M.FABRIC)
  if(l)f.pipe([0,2.729,0],edge(i,1,-.019),.012,chrome,M.METAL)
 }
 const h=p.sub(8.545,-56.046)
 h.pole(0,0,.001,.187,.202,slate,M.METAL,.17,12)
 h.pole(0,0,.162,.676,.125,0xe3ad42,M.METAL,.123,11)
 h.pole(0,0,.726,.094,.161,0xd9a239,M.METAL,.157,12)
 h.ball(0,.81,0,.143,0xf2bd4a,M.METAL,.097,.146,11)
 for(let a of [-P,P,pi]){
  const t=h.sub(0,0,a)
  t.pipe([0,.594,.037],[0,.594,.224],.093,0xe4b549,M.METAL)
  t.disk(0,.594,.23,.077,.077,slate,M.METAL,9)
  t.box(0,.596,.253,.06,.065,.056,0xf2bc4f,M.METAL)
 }
}
function lane(plan){
 lined(plan,[5.891,-14.628],[5.373,-67.941],6.531,.148)
 slat(plan,[9.919,-15.769],[9.768,-36.022],.11,.156,red,M.CONCRETE)
 slat(plan,[9.767,-36.022],[9.286,-63.023],.11,.156,red,M.CONCRETE)
 slat(plan,[9.284,-63.023],[9.147,-67.982],.109,.156,red,M.CONCRETE)
 slat(plan,[5.975,-15.339],[5.454,-67.912],.084,.157,pavingColor,M.CUT_STONE)
 for(let [x,z,w,k]of [
  [9.088,-20.362,1.079,0],[9.068,-21.424,1.026,3],[9.041,-22.48,1.037,2],[9.031,-23.547,1.051,0],
  [8.986,-26.874,1.062,1],[8.936,-27.952,1.063,4],[8.901,-29.022,1.049,0],[8.868,-30.123,1.081,3],
  [8.779,-33.064,1.06,2],[8.744,-36.473,.986,1],[8.716,-37.503,1.023,2],
  [8.66,-39.414,1.09,0],[8.621,-40.474,1.021,3],[8.598,-41.542,1.083,4]
 ])cube(plan,x,z,k,w,y,.011)
 plan.add(7.312,-38.623,19.862,displays)
 const f=site(null,y)
 tables(f,0,plan,outside,terrace)
 for(let [x,z,r]of [[7.946,-34.693,.297],[8.545,-56.046,.355]])box(plan,f,x,z,r,r)
 for(let [x,z]of [[8.945,-25.119],[8.701,-38.475],[8.378,-49.736],[8.159,-64.328]])dish(plan,x,z,.169,4.552,y)
 for(let [x,z,t]of [[8.756,-18.252,'bin'],[8.994,-31.37,'bins'],[8.653,-42.836,'bins'],[8.469,-51.111,'bikes'],[8.076,-58.349,'bin']])streetItem(plan,x,z,P,t,t==='bikes'?2:0,y)
 // The old shade tree on the right of the UO canopy sits in one long
 // raised bed rather than two individual wells.
 bed(plan,6.294,-66.164,1.243,3.351,3,.012,0,y,.14)
 plan.tree(6.243,-66.314,17,10.376,3.51,.321)
 for(let [x,z,a,k]of [[5.615,-18.526,1.349,29],[6.396,-17.915,3.339,33],[6.738,-25.126,-1.107,26],[7.837,-25.945,2.826,31],[5.948,-28.805,-.966,26],[6.807,-31.918,1.652,30],[5.91,-37.551,-2.317,25],[6.783,-46.203,2.264,31],[5.334,-47.456,.287,24],[6.584,-55.608,.787,33],[7.364,-54.933,-2.761,38],[5.898,-59.651,1.613,26],[4.521,-64.463,2.365,39]])plan.stand(f.sub(x,z,a),k)
 plan.stroll(4.461,-12.661,3.996,-44.984,.369,13.013)
 plan.stroll(5.009,-44.368,5.279,-13.218,.287,12.739)
 plan.stroll(4.107,-44.879,3.795,-67.731,.312,11.736)
 plan.stroll(5.128,-67.629,5.384,-43.841,.247,14.729)
}
export function cornerWalk(plan){
 lane(plan)
 const f=site(null,y)
 lined(plan,[-47.146,-11.803],[-47.529,-56.213],5.74,.148,1)
 for(let x of [-49.134,-45.331])slat(plan,[x,-9.111],[x-.397,-52.319],.176,.159,pavingColor,M.LIMESTONE)
 for(let z of [-13.714,-17.687,-21.452,-25.327,-29.247,-33.178,-36.919,-40.731,-44.685,-48.461,-52.433])slat(plan,[-50.127,z],[-44.387,z-.046],.088,.157,slate,M.AGGREGATE)
 for(let [x,z,a,k]of [[-48.758,-14.564,1.414,24],[-45.97,-17.474,.978,31],[-48.26,-23.412,2.847,25],[-48.622,-24.316,-.667,38],[-45.506,-30.747,-2.733,26],[-48.21,-37.561,2.146,32],[-48.113,-38.467,-1.145,30],[-46.111,-42.071,.769,36],[-45.968,-48.37,1.694,34],[-47.954,-49.744,2.613,31]])plan.stand(f.sub(x,z,a),k)
 for(let [x,z,a,t]of [[-49.776,-14.217,-P,'bin'],[-49.601,-26.451,-P,'bench'],[-44.939,-36.21,P,'bench'],[-49.753,-45.424,-P,'bin']])streetItem(plan,x,z,a,t,0,y)
 for(let [x,z,k]of [[-44.763,-14.068,2],[-49.662,-22.812,0],[-44.887,-31.543,4],[-49.828,-39.817,3],[-44.918,-46.23,1]])cube(plan,x,z,k,.868,y,.043)
 plan.stroll(-46.769,-12.168,-47.176,-54.786,.317,12.354)
 plan.stroll(-48.189,-54.881,-47.714,-12.056,.288,13.482)
}
