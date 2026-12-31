// The 2012 replacement at 1030–1032 has a different plan from the
// early houses. A short upper gallery overlooks the wooden front gate.
// The much narrower terrace at the back sits between two projecting wings.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {course,sconce,downspout} from './woodwork.js'
import {squarePost} from './porchFrame.js'
import {pots} from './garden.js'
import {strapLeaves} from './straps.js'
import {bay,privet,yew,laurel} from './palySouthGarden.js'
import {panelDoor} from './palySouthShell.js'
import {lot} from './ramonaAddisonLot.js'
import {ramonaAddisonRoofs} from './ramonaAddisonRoofs.js'
import {sillBand,meter} from './ramonaAddisonWood.js'

const cedar=0x925234,ridge=0x726252,cream=0xeadebc,pine=0x47513e,oak=0x7b4c2c
const casing=0xb78b62,glass=0x839392,copper=0x704734,umber=0x53382a
const top=.656,stair=1.946

function column(f,x,l){
 const z=1.67
 f.box(x,.685,z,.499,1.169,.496,cedar,M.SHAKE)
 f.box(x,1.292,z,.573,.115,.561,casing,M.PLANK)
 squarePost(f,x,z,1.34,3.075,.183,cream,l)
 if(!l)return
 f.box(x,.25,z,.546,.225,.548,0x907256,M.STONE)
 f.box(x,1.201,z,.553,.076,.544,umber,M.PLANK)
 f.box(x,1.367,z,.421,.069,.417,cream,M.PLANK)
 f.box(x,3.044,z,.34,.082,.351,cream,M.PLANK)
}

function balcony(f,l){
 // A low pent roof below the recessed gallery. A separate short
 // canopy shelters the railing, split into three bays by timber posts.
 f.beam([0,3.694,1.131],[0,3.35,2.314],.124,7.873,ridge,M.ROOF)
 f.box(0,3.243,2.276,7.984,.184,.164,pine,M.PLANK)
 f.box(0,3.151,1.689,7.563,.198,.255,pine,M.PLANK)
 f.box(0,3.395,.591,6.506,.186,1.251,oak,M.PLANK)
 f.box(0,3.576,1.133,6.518,.244,.187,pine,M.PLANK)
 f.box(0,3.692,1.234,6.618,.069,.213,casing,M.PLANK)
 for(const x of [-2.099,0,2.099]){
  sash(f,x,4.526,.024,1.649,1.774,2,casing,l,-2,glass)
  if(l)spindles(f,x,1.069,3.628,1.989,.716,pine,l,false)
  else f.box(x,4.28,1.069,2.031,.097,.118,pine,M.PLANK)
 }
 for(const x of [-3.146,-1.048,1.048,3.146]){
  f.box(x,4.589,1.077,.144,2.023,.144,umber,M.PLANK)
  if(!l)continue
  f.box(x,4.316,1.077,.193,.113,.184,copper,M.PLANK)
  f.box(x,5.459,1.077,.222,.211,.221,copper,M.PLANK)
  f.beam([x,5.373,1.092],[x,5.609,.631],.092,.088,oak,M.PLANK)
 }
 for(const s of [-1,1])if(l)spindles(f.sub(3.146*s,.556,pi/2),0,0,3.613,.974,.726,pine,l,false)
 f.beam([0,5.937,.102],[0,5.592,1.578],.094,6.761,ridge,M.ROOF)
 f.box(0,5.51,1.534,6.794,.164,.116,umber,M.PLANK)
 if(!l)return
 f.box(0,3.307,2.379,8.019,.082,.087,0x675447,M.METAL)
 for(const x of [-2.098,0,2.098]){
  f.pipe([x-1.013,5.436,1.47],[x+1.013,5.436,1.47],.071,0xab7951,M.FABRIC,.071,8)
 }
 for(let i=-5;i<=5;i++)f.box(i*.602,5.533,1.307,.113,.117,.702,oak,M.PLANK)
}

function face(f,l){
 panelDoor(f,.066,top,1.009,2.122,oak,cream,l,3)
 sconce(f,-.743,2.424,.011,l)
 balcony(f,l)
 for(const s of [-1,1]){
  const x=s*2.249
  column(f,s*1.272,l)
  column(f,s*3.349,l)
  sash(f,x,1.95,.031,1.771,1.547,2,cream,l,3,glass)
  f.box(x,.775,1.679,2.088,.979,.271,cedar,M.SHAKE,31)
  f.box(x,1.249,1.679,2.098,.109,.371,oak,M.PLANK)
  f.box(s*3.349,.763,.752,.262,1.002,1.562,cedar,M.SHAKE,31)
  f.box(s*3.349,1.249,.752,.363,.106,1.562,oak,M.PLANK)
  if(!l)continue
  f.box(x,.412,1.679,2.042,.159,.316,tint(cedar,.74),M.PLANK)
  pots(f,x,.546,rng(1030+s),l,.994,s===1?0xe0af8d:0xc55030,top)
 }
 if(l)f.flat(0,top+.005,.408,.899,.601,0x71412a,M.FABRIC)
}

function lane(F,l){
 const f=F[8],upper=f.sub(0,.197)
 // The porch roof dies into the two small wing walls. Keep the
 // casements and fascia continuous behind the two timber supports.
 f.box(0,3.18,1.92,5.994,.197,.171,pine,M.PLANK)
 f.box(0,3.322,1.924,6.087,.092,.22,copper,M.METAL)
 panelDoor(f,0,top,1.119,2.149,0x557061,cream,l,4)
 for(const s of [-1,1]){
  const u=2.476*s
  squarePost(f,u,1.758,.169,3.171,.153,cream,l)
  f.box(u,.361,1.758,.329,.482,.332,0x927053,M.STONE)
  f.box(u,.663,1.758,.404,.123,.404,casing,M.PLANK)
  sash(f,1.764*s,1.959,.012,1.231,1.437,2,casing,l,-2,glass)
  sash(upper,1.679*s,4.611,.011,1.809,1.382,2,cream,l,2,glass)
  if(l)f.beam([u,2.652,1.758],[u-s*.443,3.108,1.758],.094,.105,cream,M.PLANK)
 }
 sillBand(upper,3.612,pine,l,f.w)
 sash(F[7],-.056,2.168,.021,.808,.855,1,casing,l,-2,glass)
 sash(F[9],-.142,2.139,.023,.749,1.025,1,casing,l,-2,glass)
 meter(F[6],.037,l)
 sconce(f,-.866,2.472,.015,l)
 if(!l)return
 pots(f,-1.801,.747,rng(2369),l,.921,0xa97642,top)
 for(const i of [6,10]){
  const end=F[i]
  end.box(0,2.937,.054,end.w-.182,.354,.125,pine,M.PLANK)
  if(l===2)for(let k=0;k<5;k++){
   end.box(0,2.793+.068*k,.124,end.w-.231,.028,.066,oak,M.PLANK)
  }
 }
}

function details(F,l,b){
 face(F[0],l)
 lane(F,l)
 for(const [i,marks] of [[1,[0]],[3,[.076]],[5,[-2.652,-.376,1.364]],
                         [11,[-1.335,.699,2.586]],[13,[0]],[15,[.077]]]){
  const f=F[i]
  sillBand(f,3.32,pine,l)
  for(const [j,x] of marks.entries()){
   const wide=marks.length===1
   const n=wide?2:j===1?1:2,w=wide?1.639:j===1?.813:1.283
   sash(f,x,wide?2.133:2.351,.021,w,wide?1.298:.973,n,casing,l,2,glass)
   sash(f,x,4.614,.026,w,wide?1.539:1.278,n,cream,l,2,glass)
  }
 }
 for(const f of F){
  if(l)sillBand(f,top,oak,l)
  course(f,0,0,f.w,top+.047,3.129,cedar,l,.138)
 }
 downspout(F[1],-1.261,.033,5.671,copper,l,.317)
 downspout(F[11],-3.394,.016,3.762,copper,l,.421)
 downspout(F[15],1.68,.027,5.795,copper,l,.428)
 if(!l)return
 const q=new Frame(b,62.22,773,-.0098)
 for(const [x,z,y] of [[-1.284,-1.806,6.49],[-1.429,-.629,6.341],[2.814,-.692,6.492],[2.909,2.675,6.619]]){
  q.box(x,y+.019,z,.371,.298,.381,0x50473b,M.METAL)
  q.box(x,y+.187,z,.491,.061,.478,0x938c7a,M.METAL)
 }
}

// Timber pickets enclose only this front garden. Two short iron gate
// leaves open inwards, with the same angled lines in the walking model.
function frontGate(p){
 const gate=773.519,half=1.181,x=77.103
 for(const s of [-1,1]){
  const z=gate+half*s,a=s<0?pi-.287:pi+.287
  p.rail(x,s<0?766.603:779.228,x,z,.953,'picket',oak)
  p.at(x,z,a,(q,l)=>{
   q.box(0,.611,0,.146,1.041,.146,oak,M.PLANK)
   q.box(0,1.118,0,.207,.073,.207,casing,M.PLANK)
   for(const y of [.246,.857,.981])q.box(.579,y,0,1.127,.041,.047,umber,M.IRON)
   for(let j=0;j<=7;j++){
    const u=.087+.146*j
    q.pole(u,0,.194,.858,.012,umber,M.IRON,.012,5,false)
    if(l===2)q.ball(u,1.063,0,.024,copper,M.METAL,.057,.024,6)
   }
   q.box(1.132,.609,0,.054,.846,.048,umber,M.IRON)
  })
  p.line(x,z,x+1.131*Math.cos(a),z+1.131*Math.sin(a),.057)
 }
}

function grounds(p,F){
 const f=F[0],b=F[8]
 const foot=p.steps(f,top,stair,2.025,4,0xa77853,M.BRICK,7.043,0,.317)
 p.walk(foot,1.924,0xb69977,M.CONCRETE,773.519,1.751)
 p.steps(b,top,1.431,1.901,4,0x977553,M.PLANK,5.162,0,.298)
 p.patch([54.057,772.479,54.509,772.462,54.533,774.351,54.054,774.442],.134,0xb39e7c,M.GRAVEL)
 for(const s of [-1,1]){
  p.stop(f,s*2.281,1.647,2.562,.476)
  p.stop(f,s*3.347,.834,.321,1.643)
  p.post(b,s*2.476,1.758,.17)
 }
 frontGate(p)
 p.rail(54.127,779.35,76.958,779.35,1.718,'boards',0x885b3f)
 p.hedge(68.801,767.21,76.932,767.158,1.751,.974,bay)
 p.hedge(72.336,778.67,76.389,778.721,1.354,.886,privet)
 p.border(70.804,770.208,75.991,769.347,.664,1.131,laurel,0xe19a58)
 p.border(76.294,767.631,76.332,772.023,1.056,1.091,bay,0xe8cc8c)
 p.border(76.355,775.077,76.354,778.68,1.018,1.277,privet,0xce7e73)
 p.border(71.867,775.348,72.837,777.673,.893,1.179,yew)
 p.plant(73.438,771.266,.804,1.418,laurel)
 p.plant(72.913,775.272,.986,1.657,bay)
 p.tree(73.658,769.778,3.572,1.109,0x536342)
 p.tree(74.391,776.691,4.138,1.469,0x9b5b3a)
 p.border(54.911,768.332,64.501,768.085,.562,.844,yew)
 p.border(55.093,778.437,60.651,778.589,.809,.929,privet)
 for(const [z,h] of [[769.231,.541],[770.196,.392],[775.426,.481]]){
  p.plant(80.305,z,.316,h,0x863e37)
  p.at(80.305,z,0,(q,l)=>{if(l===2)strapLeaves(q,0,.113,0,.657,h*.893,0x783a37,rng(37*z))})
 }
}

export const thirty=lot(67373,ramonaAddisonRoofs[67373],
 {base:top,color:cedar,trim:pine,shingles:ridge,side:M.CLAP,foundation:0x93785d},grounds,details)
