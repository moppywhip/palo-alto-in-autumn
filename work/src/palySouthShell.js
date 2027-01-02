// Churchill faces the back of Paly. The origin, angle, eaves and the wall
// beneath each pitch are shared by the roof, the joinery and the walking
// surface. F is indexed in perimeter order. +z faces out of that wall.
import {churchillRoofs} from '../geo/palySouth.js'
import {Frame,edge} from './mesh.js'
import {M,pi,sin,cos,tint,min,max,abs,round} from './palette.js'
import {roof,wall,roofProfile,clearance} from './roof.js'
import {sash} from './carpentry.js'
import {downspout,sconce,transomDoor} from './woodwork.js'

export const snow=0xf4f0e4,pearl=0xe6e3d9,smoke=0x677573,bronze=0x373735
export const stone=0xac9b83,brick=0xa2644c

export function survey(id,[color,trim,shingles,base=.338,side=M.STUCCO,finish=M.ROOF],details,serviceEntries=[]){
 const [angle,outline,geom]=churchillRoofs[id]
 const row={0:id,1:0,9:[angle],10:geom}
 let height=0
 for(let j=2;j<geom[2].length;j+=3)height=max(height,geom[2][j]*.001)
 const sections=geom[4].map((_,i)=>{
  const e=edge(outline,i)
  return {...e,knots:roofProfile(row,i,e.w)}
 })
 const palette={color,trim,shingles,finish,side,chimney:false}
 const frames=b=>sections.map(({cx,cz,a,w,knots})=>{
  const f=new Frame(b,cx,cz,a)
  f.w=w;f.knots=knots
  return f
 })
 return {
  id,frames,base,serviceEntries,
  prepare(data,rec){
   rec[2]=height
   rec[4]=outline
  },
  walls(g,rec){g.poly(rec[4],.046)},
  draw(b,rec,l){
   const F=frames(b),q=new Frame(b,geom[0],geom[1],angle)
   const foot=side===M.BRICK?tint(color,.83):0x958778
   for(const f of F)wall(f,f.knots,base,color,side,foot)
   roof(b,row,l,palette)
   const s={id,b,l,F,q,base,...palette}
   details(s)
   for(const [i,x,c] of serviceEntries){
    const t=F[i].sub(x,0)
    transomDoor(t,0,base,c,trim,l)
    if(l===2)sconce(t,.784,base+1.87,0,l)
   }
  }
 }
}

// Side and rear openings are located explicitly. Glass on the most distant
// elevations is kept, while the stops and mullions fall away first.
export function windows({F,l,trim},groups,panes=1,t=trim,glass=0x929e99){
 for(const [i,y,w,h,n,...centres] of groups){
  const f=F[i]
  for(const x of centres){
   const high=clearance(f.knots,x,w+.14)-.26
   if(high<y-h/2+.31||abs(x)+w/2>f.w/2+.025)continue
   const H=min(high,y+h/2)-(y-h/2)
   sash(f,x,y+(H-h)*.5,0,w,H,n,t,l,panes,glass)
  }
 }
}

export function drains({F,l,trim},ends,offset=.298,c=trim){
 if(l!==2)return
 for(const end of ends){
  const f=F[abs(end)-1]
  const x=(end<0?-1:1)*(f.w*.5-.141)
  downspout(f,x,0,clearance(f.knots,x)-.148,c,l,offset)
 }
}

export function shutters(f,x,y,w,h,c,l,wide=.413){
 for(const side of [-1,1]){
  const t=f.sub(x+side*(w/2+wide/2+.084),.036,0,y)
  t.box(0,0,0,wide,h+.127,.081,c,M.PLANK,29)
  if(!l)continue
  const n=round(h/.093)
  for(const s of [-1,1]){
   t.box(s*(wide*.5-.034),0,.044,.055,h+.131,.025,tint(c,1.09),M.PLANK,29)
   t.box(0,s*h/2,.051,wide,.112,.042,c,M.PLANK,29)
  }
  t.box(0,.015,.051,wide,.081,.039,c,M.PLANK,29)
  if(l===2)for(let j=1;j<n;j++)if(abs(n/2-j)>.584)
   t.front(0,h*(j/n-.5),.056,wide-.111,.038,tint(c,.782),M.PLANK)
 }
}

export function attic(f,x,y,w,h,t,l,slats=6){
 const g=f.sub(x,.015,0,y)
 g.box(0,0,.01,w+.106,h+.099,.072,t,M.PLANK,29)
 g.front(0,0,.05,w,h,0x353634)
 if(!l)return
 for(let j=1;j<slats;j++)g.box(0,h*(j/slats-.5),.061,w,h*.56/slats,.039,tint(t,.693),M.PLANK,29)
}

// Pressed metal cap and separate flues. The bottom can sit below an eave
// (a full-height fireplace) or within the pitch (a rooftop stack).
export function stack(f,x,z,top,w,d,c,l,m=M.BRICK,bottom=.09,flues=1){
 const t=f.sub(x,z,0,top)
 t.box(0,(bottom-top)/2,0,w,top-bottom,d,c,m,31)
 t.box(0,-.047,0,w+.17,.094,d+.15,tint(c,1.114),M.CONCRETE)
 if(!l)return
 t.box(0,-.208,0,w+.077,.096,d+.075,c,m)
 for(let j=0;j<flues;j++){
  const X=(j-(flues-1)*.5)*min(w*.38,.349)
  t.box(X,.114,0,.247,.225,.228,0x64483b,M.BRICK,31)
  if(l===2){
   t.box(X,.26,0,.222,.081,.214,bronze,M.IRON)
   t.box(X,.317,0,.331,.044,.309,0x5d5a52,M.METAL)
  }
 }
}

export function panelDoor(f,x,y,w,h,c,t,l,lights=2){
 const q=f.sub(x,.014,0,y)
 q.box(0,h/2,.035,w+.226,h+.16,.111,t,M.PLANK,29)
 q.front(0,h*.5,.093,w+.054,h+.048,0x362e26)
 q.front(0,h*.5,.099,w,h,c,M.PLANK)
 if(!l)return
 q.box(0,h+.113,.078,w+.32,.085,.143,t,M.PLANK)
 q.box(0,.021,.11,w+.106,.049,.217,0x786f61,M.METAL)
 for(let j=0;j<lights;j++){
  const u=(w-.156)/lights,X=u*(j+.5-lights*.5)
  q.front(X,h-.336,.11,u-.043,.408,tint(c,.745))
  q.front(X,h-.336,.114,u-.096,.35,0x8b9c98,M.WINDOW)
  if(l===2)q.box(X,h-.526,.126,u-.044,.035,.039,tint(c,1.193),M.PLANK)
 }
 const head=h-(lights?.679:.138)
 for(const side of [-1,1])for(const [a,b] of [[.145,.705],[.804,head]]){
  const W=w*.5-.152,H=b-a,X=side*(w*.25-.014)
  q.front(X,(a+b)*.5,.112,W,H,tint(c,.831),M.PLANK)
  if(l===2){
   q.box(X,(a+b)*.5,.117,W-.062,H-.069,.02,tint(c,1.026),M.PLANK,29)
   q.front(X,b-.019,.13,W-.045,.02,tint(c,.717))
   q.front(X,a+.019,.13,W-.01,.019,tint(c,1.267))
  }
 }
 q.box(w*.411,1.029,.129,.076,.234,.052,0xad956b,M.METAL)
 if(l===2)q.ball(w*.411,1.017,.189,.05,0xd5b06d,M.METAL)
}

// Arcuated entrance with a separate returned soffit. Keep the arch itself
// in the low detail silhouette so the Tudor and brick entries stay legible.
export function archDoor(f,x,y,w,h,c,t,l,mat=M.STUCCO,glazed=false){
 const q=f.sub(x,.012,0,y),r=w/2,Y=h-r,B=.154
 q.arch(0,-.016,.014,w+.077,h+.064,0x3d342b,M.PLANK)
 q.arch(0,0,.027,w-.023,h,c,M.PLANK)
 q.ring(0,Y,.148,r,r,B,t,mat,l===2?19:10)
 for(const s of [-1,1])q.box(s*(r+B*.5),Y*.5,.077,B,Y+.023,.149,t,mat,29)
 if(l){
  let count=l===2?19:10
  for(let j=0;j<count;j++){
   const a=pi*j/count,b=pi*(j+1)/count
   for(const R of [r,r+B]){
    const p=(u,d)=>q.p(R*cos(u),Y+R*sin(u),d)
    if(R===r)q.b.quad(p(a,.148),p(b,.148),p(b,.029),p(a,.029),tint(t,.728),mat)
    else q.b.quad(p(a,.012),p(b,.012),p(b,.148),p(a,.148),t,mat)
   }
   if(mat===M.BRICK&&l===2)q.beam([r*cos(a),Y+r*sin(a),.152],[(r+B)*cos(a),Y+(r+B)*sin(a),.152],.011,.009,0xc0ab92,M.CONCRETE)
  }
  for(let j=-3;j<=3;j++){
   let X=j*r*.247,top=Y+Math.sqrt(r*r-X*X)-.087
   q.front(X,top*.5,.039,.013,top-.088,tint(c,.68))
  }
  if(glazed){
   q.arch(0,1.126,.042,w*.584,h-1.307,0x758379,M.WINDOW)
   for(let j=-1;j<=1;j++)q.box(j*w*.142,(h+.879)*.5,.067,.034,h-1.399,.043,c,M.PLANK,29)
   q.box(0,Y,.067,w*.592,.041,.043,c,M.PLANK,29)
  }
  q.box(w*.397,.996,.064,.077,.282,.041,0xb49559,M.METAL)
  if(l===2)q.ball(w*.397,.955,.112,.046,0xc9a977,M.METAL)
 }
}

export function garage(f,x,w,h,c,trim,l,lights=0){
 const q=f.sub(x,0,0,.133)
 q.b.observeGarage?.(q,w)
 q.box(0,h*.5,.047,w+.27,h+.165,.122,trim,M.PLANK,29)
 q.front(0,h*.5,.114,w+.041,h+.058,0x423c35)
 q.front(0,h*.5,.119,w,h,c,M.PLANK)
 if(!l)return
 const n=max(3,round(w/.751)),dy=h*.25
 for(let j=0;j<=4;j++)q.box(0,j*dy,.14,w+.019,.044,.037,tint(c,.894),M.PLANK,29)
 for(let j=0;j<4;j++){
  const count=j===3&&lights?lights:n,dx=w/count
  for(let i=0;i<count;i++){
   const X=dx*(i+.5)-w/2,Y=dy*(j+.5)
   if(j===3&&lights){
    q.front(X,Y,.124,dx-.143,dy-.148,tint(c,.633))
    q.front(X,Y,.127,dx-.184,dy-.19,0x869390,M.WINDOW)
   }else if(l===2){
    q.front(X,Y,.123,dx-.115,dy-.139,tint(c,.867),M.PLANK)
    q.box(X,Y,.131,dx-.184,dy-.202,.015,c,M.PLANK,29)
   }
  }
 }
}

export function iron(f,x,z,y,w,l,cross=true,rise=0,c=0x403e37,h=.915){
 const t=f.sub(x,z,0,y),n=max(1,round(w/1.063))
 const p=(u,v)=>[w*(u-.5),rise*u+v,0]
 t.beam(p(0,h),p(1,h),.054,.066,c,M.METAL)
 t.beam(p(0,.093),p(1,.093),.039,.04,c,M.METAL)
 for(let j=0;j<=n;j++){
  t.beam(p(j/n,0),p(j/n,h),.039,.038,c,M.METAL)
  if(j===n||!l)continue
  if(cross){
   t.beam(p(j/n,.105),p((j+1)/n,h-.039),.027,.027,c,M.METAL)
   t.beam(p((j+1)/n,.105),p(j/n,h-.039),.027,.027,c,M.METAL)
  }else for(let k=l===2?1:2;k<6;k+=l===2?1:2)
   t.beam(p((j+k/6)/n,.105),p((j+k/6)/n,h-.021),.021,.023,c,M.METAL)
 }
}

// Slim rolled steel sections. Leave the large opening lights intact and
// subdivide only the transom where the lower panes are single sheets.
export function casement(f,x,y,z,w,h,n,rows,t,l,glaze=0x80918d,upper=0){
 const q=f.sub(x,z,0,y),dx=w/n
 q.front(0,0,.014,w+.11,h+.106,0x3b3830,M.METAL)
 q.front(0,0,.027,w,h,glaze,M.WINDOW)
 if(!l)return
 for(let j=0;j<=n;j++)q.box(j*dx-w*.5,0,.048,j%n?.047:.068,h+.092,.062,t,M.METAL,29)
 for(const u of [-1,1])q.box(0,u*h*.5,.05,w+.086,.063,.071,t,M.METAL,29)
 if(upper)q.box(0,h*.5-upper,.054,w+.009,.046,.064,t,M.METAL,29)
 if(l===2){
  for(let j=1;j<rows;j++){
   const Y=h*.5-(upper||h)*j/rows
   q.box(0,Y,.047,w,.026,.032,t,M.METAL,29)
  }
  for(let i=0;i<n;i++){
   const X=(i+.5)*dx-w*.5
   if(upper)q.box(X,(h-upper)*.5,.048,.023,upper,.033,t,M.METAL,29)
   if(i===0||i===n-1)q.box(X+(i?-.39:.39)*dx,-h*.156,.086,.028,.118,.031,tint(t,1.476),M.METAL,29)
  }
 }
}

export function fanlight(f,x,y,z,w,c,l){
 const q=f.sub(x,z,0,y)
 q.arch(0,-.034,.036,w,w*.537,0x79908e,M.WINDOW,16)
 q.ring(0,0,.078,w*.5,w*.5,.083,c,M.PLANK,16)
 q.box(0,.006,.066,w+.178,.086,.082,c,M.PLANK)
 if(l)for(const a of [.25,.5,.75])q.beam([0,0,.069],[w*.5*cos(a*pi),w*.5*sin(a*pi),.069],.035,.041,c,M.PLANK)
}
