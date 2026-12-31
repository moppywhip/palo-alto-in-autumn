// 2257 Bryant. The old cottage and detached garage no longer stand.
// A tall stucco band ties the entry and the recessed drive wall together.
import {Frame,edge} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {slider} from './eastHomeModern.js'
import {streetRoof,solarGables} from './bryantCaliforniaSolar.js'

const alabaster=0xede9df,putty=0xb7a695,trim=0x372f29,frame=0x292e2c
const stone=0xc6b9a6,sill=0x817566,green=0x839c92,walnut=0x644330
const top=4.201,under=3.021,threshold=.477

// Independent dark tracks and deep jambs around each of the six
// upper lights. The shades on the flanking panes close over the edges.
function triplet(f,l,w,y,h){
 f.front(0,y,.011,w+.077,h+.062,0x232522,M.MATTE)
 const dx=w/3
 for(let i=-1;i<=1;i++){
  f.front(dx*i,y,.022,w/3-.031,h-.038,i?0x5f6e65:green,M.WINDOW)
  if(l&&i)f.front(dx*i,y+.019,.029,w/3-.047,h-.107,0x635e52,M.BLINDS)
 }
 if(!l)return
 for(let s of [-1,1]){
  f.box(0,y+s*h/2,.045,w+.113,.068,.105,frame,M.METAL)
  f.box(s*w/2,y,.05,.065,h,.121,frame,M.METAL)
  f.box(s*w/6,y,.047,.036,h,.087,frame,M.METAL)
  if(l===2)f.box(s*(w/6+.022),y+.153,.096,.019,.104,.037,0x433e36,M.IRON)
 }
 f.box(0,y-h/2-.029,.093,w+.161,.042,.137,trim,M.METAL)
}

function west(f,l){
 const upper=f.sub(streetRoof.front,streetRoof.z,pi/2)
 for(let s of [-1,1])triplet(upper.sub(s*1.213,0),l,2.043,4.966,1.762)
 const q=f.sub(186.28,2477.353,pi/2)
 // Horizontal shades over the larger pane, short opening sash below.
 slider(q,l,0,1.821,0,2.676,2.295,1,frame,0,0x78a59e)
 q.box(0,.988,.046,2.672,.069,.094,frame,M.METAL)
 q.box(0,2.998,.06,2.917,.168,.121,trim,M.METAL)
 if(l){
  q.front(0,1.995,.027,2.596,1.871,0x729792,M.BLINDS)
  for(let i=0;i<7;i++){
   const y=2.444+i*.113
   q.box(0,y,.133,2.724,.034,.163,i===6?frame:0x514943,M.METAL,63,.931)
  }
  for(let u of [-1.378,1.378]){
   q.box(u,2.853,.141,.053,.762,.183,trim,M.METAL)
   q.beam([u,2.821,.07],[u,3.082,.664],.049,.051,frame,M.IRON)
  }
 }
 q.box(0,3.122,.341,3.175,.06,.767,trim,M.METAL)
 q.box(0,3.14,.714,3.231,.079,.059,frame,M.METAL)
 const badge=q.sub(-2.208,0)
 badge.box(0,2.454,.038,.664,.253,.092,0x514b40,M.METAL)
 if(!l)return
 sign(badge,0,2.445,.088,.522,.128,'2257',0xf6f2dc,'Sans',530,4)
 // Shallow cap and narrow slot on the outer face of the letter box.
 badge.box(0,2.586,.085,.705,.049,.158,trim,M.METAL)
 badge.front(0,2.544,.09,.516,.021,0x222326)
 const lamp=q.sub(-3.254,0)
 lamp.disk(0,2.471,.044,.094,.094,frame,M.IRON)
 lamp.ball(0,2.49,.082,.092,alabaster,M.METAL,.081,.101)
 lamp.disk(0,2.462,.169,.057,.043,0xffe4b1,M.GLASS)
}

function porch(f,l){
 // Inside the opening the dark entry is offset from the driveway.
 // The two slender posts align with the edge of the paved landing.
 const q=f.sub(187.984,2480.907,pi/2)
 const h=2.416,y=threshold+h/2
 q.front(0,y,.017,1.957,h+.124,0x2d2d29)
 q.box(.224,y,.054,1.019,h,.077,0x43362e,M.PLANK)
 q.front(.224,y,.1,.799,h-.231,0x454b44,M.WINDOW)
 q.front(-.618,y,.048,.534,h-.058,0x56645d,M.WINDOW)
 q.front(.837,y,.048,.181,h-.058,0x57615c,M.WINDOW)
 if(l){
  for(let u of [-.928,-.318,.747,.955])q.box(u,y,.081,.071,h+.083,.126,frame,M.METAL)
  for(let s of [-1,1])q.box(0,y+s*(h/2+.009),.075,1.956,.085,.117,frame,M.METAL)
  const bronze=0x9d855c
  q.pole(-.214,.183,1.055,.786,.019,bronze,M.METAL)
  for(let v of [1.111,1.794])q.pipe([-.214,v,.088],[-.214,v,.189],.017,bronze,M.METAL)
  q.box(-.997,1.761,.071,.046,.145,.054,frame,M.IRON)
  q.disk(-.997,1.744,.101,.016,.016,0xd6c394)
  q.flat(.009,threshold+.004,.481,1.226,.698,0x5d5143,M.FABRIC)
  q.flat(0,under-.014,.933,.177,.179,0xffe7ba,M.GLASS)
 }
 // Inner return and flush glass in the side wall of the porch.
 const g=f.sub(187.095,2479.862)
 slider(g,l,0,1.763,0,1.401,2.328,2,frame,0,0x52635c)
 for(let x of [186.047,190.683]){
  f.box(x,(under+.162)/2,2482.033,.126,under-.161,.132,0x877b68,M.METAL)
  if(l)f.box(x,.525,2482.033,.163,.137,.182,sill,M.METAL)
 }
}

function band(f,l){
 // Continuous parapet with a fine black coping on the street and
 // driveway sides. Recess the underside at the entry.
 const x=185.936,X=193.104,z=2473.887,Z=2482.126,y=(under+top)/2
 f.box((x+X)/2,y,(z+Z)/2,X-x,top-under,Z-z,putty,M.STUCCO)
 f.box((x+X)/2,top+.016,(z+Z)/2,X-x+.061,.044,Z-z+.061,frame,M.METAL)
 if(!l)return
 f.front((x+X)/2,under+.035,Z+.002,X-x,.054,tint(putty,.862),M.STUCCO)
 f.flat(187.041,under-.008,2480.971,2.139,2.226,0xa79785,M.PLANK)
 for(let X of [186.084,190.724]){
  f.pole(X,2482.161,.177,top-.154,.03,0x847666,M.METAL,.03,7)
  if(l===2)for(let v of [.434,2.15,3.901])f.pole(X,2482.161,v,.044,.043,frame,M.METAL,.043,7)
 }
}

function sides(f,l){
 const south=f.sub(0,2481.374)
 const north=f.sub(0,2474.99,pi)
 // A high strip and a taller narrow light flank the corner. The
 // adjoining wall has one small horizontal window under the rake.
 slider(south,l,187.872,6.095,0,1.963,.665,2,frame,.424)
 slider(south,l,187.021,5.064,0,.291,1.584,1,frame,.12)
 slider(south,l,191.186,5.458,0,.486,2.156,1,frame)
 slider(north,l,-188.633,6.024,0,1.837,.669,2,frame,.281)
 const drive=f.sub(0,2481.95)
 slider(drive,l,192.316,2.056,0,1.795,1.183,2,frame,.217)
 const door=drive.sub(189.794,0)
 door.box(0,1.628,.017,1.107,2.371,.052,trim,M.METAL)
 door.front(0,1.632,.056,.991,2.271,walnut,M.PLANK)
 if(l){
  for(let i=1;i<=8;i++)door.front(0,.504+i*.25,.061,.978,.013,trim)
  door.box(.389,1.57,.095,.047,.539,.078,0x343332,M.METAL)
 }
 // Narrow punched windows on the garden wing. The two additional
 // lights at the back and the placement of the garden door are estimates.
 const wing=f.sub(0,2479.925)
 for(let x of [195.706,201.646,203.494])slider(wing,l,x,1.941,0,.634,1.726,1,frame)
 const side=f.sub(0,2479.218)
 for(let x of [196.68,200.313])slider(side,l,x,5.469,0,1.965,1.347,2,frame,.13)
 const rear=f.sub(204.431,2477.053,-pi/2)
 slider(rear,l,0,1.762,0,4.786,2.612,4,frame,0,green)
 const second=f.sub(202.34,2477.162,-pi/2)
 slider(second,l,0,5.464,0,2.757,1.773,3,frame,.174,green)
 const back=f.sub(0,2474.227,pi)
 for(let x of [194.32,198.182,202.289])slider(back,l,-x,2.287,0,1.451,.961,2,frame)
 if(l){
  for(let x of [195.652,203.811])wing.pole(x,.119,.127,3.911,.047,0xa49781,M.METAL,.047,7)
  wing.box(195.95,.59,.164,.418,.692,.176,stone,M.METAL)
  wing.disk(195.95,.673,.261,.114,.114,frame,M.METAL)
  wing.disk(195.95,.673,.265,.078,.078,green,M.GLASS)
 }
}

export function bryantHouse(f,row,l){
 const p=row[4]
 for(let i=0;i<p.length/2;i++){
  const {cx,cz,a,w}=edge(p,i)
  const q=f.sub(cx,cz,a)
  q.front(0,1.995,0,w,3.99,cx<186.4?putty:alabaster,M.STUCCO,null,[.786,.786,1,1])
  q.front(0,.265,.005,w,.53,stone,M.STUCCO)
 }
 f.b.poly([p],3.988,0x988e7f,M.GRAVEL)
 west(f,l)
 porch(f,l)
 band(f,l)
 sides(f,l)
 solarGables(f,l)
}
