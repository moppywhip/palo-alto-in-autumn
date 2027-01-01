"""Palm ranks, clipped borders, and climbing ivy outside the two gates."""
import numpy as np

from memorial import anchor, axes
from quad_aisles import aisles
from quad_walk import local


# Root near the gallery, canopy height and diameter. Tops and spreads
# are estimated from the same point cloud as the Inner Quad circles.
# The original object list loses the first two trees in the SE rank.
ranks={
    (999,1):[(98.2,23.42,4.36),(103.65,22.29,4.07),(109.84,22.68,4.16),
             (119.45,21.66,4.45),(126.63,22.70,5.13),(132.41,21.04,4.25)],
    (999,-1):[(97.96,24.29,4.01),(104.63,21.67,4.46),(110.18,22.19,3.93),
              (119.54,19.74,4.91),(126.35,21.75,5.32),(132.61,21.01,4.39)],
    (1007,1):[(99.72,21.62,3.96),(105.11,18.43,5.59),(110.78,23.86,3.82),
              (120.81,22.59,4.02),(127.85,19.52,4.87),(134.85,22.24,3.98)],
    (1007,-1):[(99.55,18.93,4.03),(104.61,17.91,5.68),(110.53,23.20,4.03),
               (120.43,24.61,4.36),(127.62,18.03,5.49),(134.07,23.75,4.31)]
}


def approaches(plant,keys,models,bounds):
    xmin,zmin,xmax,zmax=bounds
    keep=np.ones(len(plant),dtype=bool)
    u,_,d=local(plant[:,:3]).T
    tags=plant[:,7].astype(int)
    old=[k for name,k in keys.items() if name.startswith(
        ('hedge_','perennial_','vine_','mexican_fan_palm_'))]
    footprint=((u>95.1)&(u<140.62)&(d>58.76)&(d<75.01))|(
               (u< -98.35)&(u> -142.23)&(d>59.51)&(d<75.58))
    keep[footprint&np.isin(tags,old)]=False
    # Two younger trees are placed *in* a window return in the survey.
    # Keep their crowns clear of both the wall and the centre path.
    courts=((u>110.)&(u<118.23)&(((d>31.11)&(d<52.57))|((d>82.14)&(d<103.27))))
    keep[courts&np.isin(tags,[keys['privet_1'],keys['young_tree_0']])]=False
    rng=np.random.default_rng(18910514)
    new=[]
    def plant_at(kind,x,h,z,height,reach,tint):
        key=keys[kind]
        _,mh,mw,_=models[key]
        a=rng.uniform(-np.pi,np.pi)
        X,Y,Z=anchor+axes[0]*x+axes[2]*z+axes[1]*h
        if xmin<=X<xmax and zmin<=Z<zmax:
            new.append([X,Y,Z,height/mh,np.cos(a)*reach/mw,np.sin(a)*reach/mw,tint,key])
    for (node,side),palms in ranks.items():
        aisle=aisles[node]
        def add(kind,s,offset,height,reach,tint):
            z=aisle.front(s,side)-side*offset
            plant_at(kind,s*aisle.sign,aisle.height(s,z)-.055,z,height,reach,tint)
        for x,height,width in palms:
            variety=0 if width<4.27 else 1 if width<4.7 else 2
            add('mexican_fan_palm_'+str(variety),x,rng.uniform(1.08,1.42),
                height,width*.526,rng.uniform(.84,1.036))
        # Separate groups of dark, clipped shrubs with bark exposed in
        # front of the trunks and two breaks at the transverse walks.
        def border(start,end,offset,scale):
            count=int(np.ceil((end-start)/.434))
            for j,s in enumerate(np.linspace(start,end,count)):
                if min(abs(s-x) for x,_,_ in palms)<.33:
                    continue
                tip=.845 if j in (0,count-1) else 1.
                add('quad escallonia',s,offset+rng.uniform(-.148,.148),
                    tip*scale*rng.uniform(.68,.82),rng.uniform(.61,.81),rng.uniform(.71,.864))
                if rng.random()<.46:
                    add('quad carpet',s-.11,offset+.29,.235,.43,rng.uniform(.6,.76))
        border(aisle.start+1.46,aisle.cross-5.45,1.26,.936)
        border(aisle.cross-4.65,aisle.cross-2.27,1.38,.83)
        border(aisle.cross+2.33,aisle.cross+4.61,1.37,.94)
        border(aisle.cross+5.26,aisle.outer-2.5,1.33,1.045)
    for x,z,y,h,r in [(112.32,46.84,6.84,5.11,1.41),(116.48,47.22,6.86,6.12,1.29),
                      (116.36,33.13,6.84,5.18,1.24),(115.88,100.,6.84,4.22,1.24),
                      (112.08,89.2,6.82,5.26,1.36)]:
        plant_at('privet_1' if h<5.17 else 'young_tree_0',x,y,z,h,r,.857)
    # The four enclosed paths have straight, clipped edges up to the
    # window returns. Keep the clear walking width through the trim.
    for x0,z0,x1,z1,y in [(114.46,31.2,114.2,52.47,6.953),
                         (113.94,82.17,113.83,103.19,6.943),
                         (-115.94,31.25,-116.18,52.55,7.004),
                         (-116.52,83.,-116.74,104.02,6.989)]:
        for side in [-1,1]:
            for d0 in np.arange(z0+1.17,z1-1.11,.42):
                x=np.interp(d0,[z0,z1],[x0,x1])
                plant_at('quad escallonia',x+side*1.62,y-.124,d0,
                         rng.uniform(.89,1.095),rng.uniform(.72,.813),rng.uniform(.73,.847))
    # Train one living wall from the ground up. Keeping a single root is
    # important because the final terrain fit seats every plant on soil.
    X,Y,Z=anchor+95.2536*axes[0]+66.83*axes[2]+6.89*axes[1]
    if xmin<=X<xmax and zmin<=Z<zmax:
        new.append([X,Y,Z,1.,1.,0.,.927,keys['quad archivolt ivy']])
    if not new:
        return plant[keep]
    return np.vstack([plant[keep],np.array(new,dtype='<f4')])

def climber(mesh):
    """A continuous horseshoe of ivy over and around the east arch."""
    rng=np.random.default_rng(189701)
    spread=[]
    for side,end in ((1,7.48),(-1,6.34)):
        # Lower wings spread nearly to the corners of each return.
        count=int((end-3.28)*860)
        z=rng.uniform(3.29,end,count)
        top=4.463+.214*np.sin(z*4.73)+.124*np.sin(z*8.74)+.15*rng.normal(size=count)
        spread.append((z*side,rng.uniform(.028,1.,count)*top))
        # The legs of the horseshoe are a little narrower than the halo.
        t=rng.uniform(4.12,5.47,448)
        spread.append((side*rng.uniform(3.3,4.67,len(t)),t))
    ang=rng.uniform(0.,np.pi,4950)
    radius=rng.uniform(3.21,4.731,len(ang))+.124*np.sin(ang*14.)+.052*np.cos(ang*31.)
    spread.append((radius*np.cos(ang),4.278+radius*np.sin(ang)))
    z,y=np.concatenate([np.stack(band,1) for band in spread]).T
    depth=(rng.uniform(.049,.432,len(z))+.074*np.sin(4.*z+2.*y)+
           .041*np.sin(8.1*z-7.6*y)+.00354*z)
    loc=z[:,None]*axes[2]+y[:,None]*axes[1]+depth[:,None]*axes[0]
    tint=(.81+.43*depth+.058*np.sin(z+y)+rng.uniform(-.17,.07,len(z)))[:,None]
    hue=np.array([153.,190.,142.])*tint
    span=rng.uniform(.282,.516,len(loc))
    if not mesh.near:
        loc,hue,span=loc[::3],hue[::3],span[::3]*1.637
    mesh.sprigs(rng,loc,span,(20,20,56,37),hue,1.193)
