"""Inner Quad, late autumn. See references/memorialCourt.md for the survey.

The roster follows Stanford's October 2025 tree map, including its later
erratum for circle 5. Offsets run east and north of each stone circle.
Heights and spreads are estimates, especially beneath the date palms.
"""
import numpy as np

from memorial import anchor, axes
from quad_gardens import beds, mulch
from quad_lamps import offsets, projectors
from quad_walk import local


# Species, u, d, top and horizontal reach in metres. Fit the older canopy
# returns first and use the later map to resolve renewals and removals.
roster={
    1: [
        ('drive_high',4.63,-.68,24.18,5.10),
        ('bay',-2.51,6.37,6.45,2.80),('bay',2.18,5.98,7.76,3.56),
        ('bay',.67,-6.26,4.53,2.98),('pindo',-3.45,1.38,5.46,2.66),
        ('camellia',-.24,.66,5.07,2.81),('cordyline',5.78,1.34,6.46,1.98),
        ('ponytail',-4.22,-2.88,2.72,1.43),('pomegranate',6.91,-1.27,4.16,2.16)
    ],
    2: [
        ('california_fan_palm_1',.08,-.29,22.69,2.89),
        ('beargrass',1.46,7.21,5.071,3.11),('bay',-4.65,4.23,5.66,3.25),
        ('flame',-3.12,2.57,10.94,4.04),('bottle',-5.10,-4.17,8.69,4.56),
        ('blue fan',5.08,-2.22,4.73,2.51),
        ('cordyline',.22,1.71,6.71,1.71),('young cordyline',.22,1.06,6.33,1.42),
        ('young cordyline',1.91,-.37,5.34,1.38),('cordyline',2.41,2.26,8.74,1.76),
        ('cordyline',3.17,2.27,8.45,1.74),('young cordyline',5.93,3.49,6.89,1.85),
        ('young cordyline',6.59,-1.31,5.27,1.49),('young cordyline',3.46,-1.06,5.44,1.44),
        ('cordyline',2.74,-4.09,4.62,1.58),('young cordyline',2.72,-5.22,4.21,1.03)
    ],
    3: [
        ('mexican_fan_palm_0',-1.63,6.66,21.72,2.65),
        ('mexican_fan_palm_2',-1.78,3.71,19.82,2.40),
        ('drive_middle_fruit',-5.69,-.66,13.14,5.02),
        ('bay',-5.09,2.33,5.29,2.82),('kurrajong',6.61,2.67,5.23,2.97),
        ('kurrajong',7.72,-2.09,6.29,2.72),('sweet viburnum',-.83,-3.69,5.5,3.29),
        ('cordyline',3.04,.48,8.12,2.01),('desert spoon',5.04,-4.86,1.55,1.03),
        ('cycad_1',-1.31,-7.16,1.46,1.21),('cycad_0',-2.66,-6.94,1.52,1.28),
        ('cycad_0',.79,-7.86,1.35,.87)
    ],
    4: [
        ('california_fan_palm_0',-2.22,2.86,20.37,2.88),
        ('california_fan_palm_1',-4.13,-2.57,20.62,2.97),
        ('drive_high_fruit',5.91,-.86,18.53,4.96),
        ('buckthorn',-4.14,4.86,5.17,2.76),('bay',2.06,2.58,6.63,3.88),
        ('pink flame',-2.51,-5.97,3.74,1.61),('floss silk',2.38,-5.91,8.03,4.13),
        ('kermadec',.73,-4.39,3.62,1.96)
    ],
    5: [
        ('california_fan_palm_1',-.17,.15,21.96,2.99),
        ('california_fan_palm_0',-5.27,.61,20.83,2.88),
        ('pindo',-1.37,6.13,3.24,1.62),('bay',-6.14,2.42,6.38,3.43),
        ('camellia',1.35,1.17,5.49,2.42),('mulberry',-6.62,-3.33,7.52,4.68),
        ('young cordyline',-1.06,-2.03,4.99,1.58),('pomegranate',2.20,-2.25,4.92,2.72),
        ('cabbage palm',3.23,-3.46,14.23,3.25),
        ('cycad_0',.56,6.63,1.94,1.41),('cycad_2',2.11,5.02,2.34,2.09),
        ('cycad_1',3.42,6.24,1.92,1.31)
    ],
    6: [
        ('drive_high_fruit',-3.65,2.59,21.18,4.93),('drive_high',3.39,-.97,18.29,4.84),
        ('california_fan_palm_1',2.17,5.96,21.57,2.94),
        ('camphor_0',6.87,2.81,11.18,5.71),('camphor_1',4.62,-6.71,10.95,5.59),
        ('southern_magnolia_1',-3.29,-3.36,5.07,3.21),
        ('windmill',-4.82,-5.51,7.64,1.72),('ponytail',-.17,-5.46,3.43,1.95),
        ('cycad_1',-5.69,4.53,1.34,.92),('cycad_0',-5.15,5.07,1.86,1.42),
        ('cycad_1',-3.74,6.01,1.33,.94),('cycad_0',-2.49,6.82,1.62,1.35),
        ('cycad_1',-.41,7.57,1.73,1.05)
    ],
    7: [
        ('california_fan_palm_1',.37,-.06,20.18,3.11),
        ('california_fan_palm_0',-2.27,-3.63,20.39,2.82),
        ('windmill',-.78,3.35,9.21,2.11),('bottle',4.92,2.16,7.33,3.32),
        ('jacaranda',5.15,-3.83,11.66,6.01),('empress',1.78,-5.06,13.63,5.31),
        ('crape_myrtle_0',-3.12,-5.98,7.42,3.8),('juniper_1',-2.66,2.86,1.22,1.98),
        ('young cordyline',-6.64,.82,4.19,1.44),('cordyline',-6.04,2.54,5.26,1.68),
        ('young cordyline',-3.31,4.05,4.65,1.57),('young cordyline',-2.79,4.37,4.22,1.17),
        ('cordyline',2.39,5.24,6.22,1.68),('young cordyline',-2.82,-.52,4.85,1.40),
        ('young cordyline',-.74,-2.11,4.88,1.26),('young cordyline',2.47,-1.67,4.64,1.47)
    ],
    8: [
        ('drive_high',2.12,-5.44,21.13,4.93),('mexican_fan_palm_0',.98,5.09,22.18,2.64),
        ('flame',-3.41,2.53,9.42,4.52),('ponytail',4.96,2.64,4.01,1.79),
        ('bay',-5.58,-1.94,6.56,4.16),('bay',4.74,-4.41,4.91,2.49),
        ('cycad_2',-2.16,5.21,2.11,1.97),('cycad_1',.29,6.98,1.45,1.12),
        ('cycad_1',3.11,6.29,1.48,1.2),('cycad_0',3.76,4.14,1.83,1.31),
        ('cycad_1',1.34,1.97,1.28,1.21),('cycad_0',-.88,2.41,1.96,1.56),
        ('japanese cedar',6.56,1.54,1.84,1.41),('japanese cedar',5.87,.04,.65,1.35),
        ('japanese cedar',6.72,-1.75,1.93,1.55)
    ]
}


# Swaths along the low walls. Angles are degrees from the east side,
# counterclockwise about the local centre, viewed from above.
swaths={
    1: [('escallonia',14,58,.99),('bougainvillea',203,237,1.11),
        ('lantana',236,266,.66)],
    2: [('escallonia',207,235,.78),('lantana',237,262,.68),('lantana',280,302,.67)],
    3: [('bougainvillea',282,319,1.23),('lantana',-4,23,.96)],
    4: [('lantana',250,305,.66),('lantana',-13,27,.82)],
    5: [('lantana',14,45,.84),('lantana',229,303,.88)],
    6: [('lantana',228,303,.71)],
    7: [('lantana',-17,12,.82),('fuchsia',19,41,1.12),
        ('escallonia',68,116,.98),('lantana',119,155,.81),('lantana',185,213,.76)],
    8: [('lantana',18,59,.73),('lantana',234,302,.79)]
}
spikes={
    1:[('clivia',3.95,-4.93,.51)],
    2:[('aloe',5.76,1.81,.83)],
    3:[('agave_0',3.61,5.42,1.08),('agave_1',.43,-1.68,.77),
       ('flax',-6.18,.87,.93),('agapanthus',3.03,-1.53,.54)],
    4:[('aloe',-7.27,-1.05,.67)],
    7:[('aloe',-5.86,-4.11,.69)]
}


def islands(plant,keys,models,bounds):
    xmin,zmin,xmax,zmax=bounds
    mapped=local(plant[:,:3])[:,::2]
    q=np.where((abs(mapped[:,0])<80.)&(mapped[:,1]>40.)&(mapped[:,1]<94.))[0]
    keep=np.ones(len(plant),dtype=bool)
    for c in beds.values():
        keep[q[np.linalg.norm(mapped[q]-c,axis=1)<9.28]]=False
    added=[]
    for number,c in beds.items():
        rng=np.random.default_rng(8021+number)

        def place(species,u,d,height,reach,tint=1.):
            x,y,z=anchor+(c[0]+u)*axes[0]+(c[1]+d)*axes[2]+mulch*axes[1]
            if not (xmin<=x<xmax and zmin<=z<zmax):
                return
            tag=keys[species] if species in keys else keys['quad '+species]
            _,h,w,_=models[tag]
            a=rng.uniform(0.,2.*np.pi)
            if species=='beargrass':
                # Keep the fork parallel to the edge, low root facing into the bed.
                a=np.arctan2(axes[0,2],axes[0,0])+np.pi+.09
            if height<2.4:
                reach=min(reach,8.828-np.hypot(u,d))
            added.append((x,y,z,height/h,np.cos(a)*reach/w,np.sin(a)*reach/w,tint,tag))

        def open_bed(u,d,pad):
            if number==6 and np.hypot(u+.22,d-.14)<1.93+pad:
                return False
            if np.any(np.linalg.norm(offsets-[u,d],axis=1)<pad+.21):
                return False
            if number in projectors and np.linalg.norm(np.subtract(projectors[number],[u,d]))<.15+pad:
                return False
            return True

        for item in roster[number]:
            place(*item)
        for leaf,x,z,scale in spikes.get(number,[]):
            for j in range(7):
                a=j*2.4
                u,d=[x,z]+np.array([np.cos(a),np.sin(a)])*.435*np.sqrt(j)
                if np.hypot(u,d)<8.39 and open_bed(u,d,.36):
                    h=scale*rng.uniform(.75,1.31)
                    place(leaf,u,d,h,h*rng.uniform(.72,1.13),.79)
        for kind,lo,hi,height in swaths[number]:
            for r,count in [(7.05,round((hi-lo)/7)),(8.05,round((hi-lo)/6))]:
                for a in np.deg2rad(np.linspace(lo,hi,count)):
                    a+=rng.uniform(-.037,.037)
                    u,d=(r+rng.uniform(-.22,.19))*np.array([np.cos(a),np.sin(a)])
                    if not open_bed(u,d,.38):
                        continue
                    height_scale=.83+np.sin(a*7.4)*.116+rng.uniform(0.,.18)
                    width=rng.uniform(1.03,1.56)
                    place(kind,u,d,height*height_scale,width,rng.uniform(.78,.99))

        # Fit low continuous mats under the taller clumps, thinning
        # locally on the west side of circle 4 after replanting.
        for j in range(-11,12):
            for i in range(-10,11):
                u,d=np.array([.849*(i+.45*(j%2)),.741*j])+rng.uniform(-.14,.14,2)
                r=np.hypot(u,d)
                if r>8.48 or not open_bed(u,d,.05):
                    continue
                if number==2 and ((u-1.53)/2.38)**2+((d-6.61)/2.19)**2<1.:
                    continue
                if number==4 and np.hypot(u+6.65,d-1.67)<1.64 and rng.random()<.63:
                    continue
                size=rng.uniform(1.07,1.35)
                h=rng.uniform(.184,.317)+.062*np.cos(u*1.3+d*.95)
                if (number in (4,5) and d>-.6) or number==4 and u<-4:
                    kind='ivy'
                elif number==6 and u>4. or number==2 and abs(d)>4.:
                    kind='jasmine'
                else:
                    kind='carpet'
                place(kind,u,d,h,size,rng.uniform(.73,.969))
    if not added:
        return plant[keep]
    return np.vstack([plant[keep],np.array(added,dtype='<f4')])



def train_crowns(models,plant):
    """Leave space for the actual lanterns. Pull branch tips in next to
    each pole, allowing them to fan out around and above the glass. Work
    in metres, accounting for each tree's separate width and height.
    """
    uv=local(plant[:,:3])[:,::2]
    candidates=np.where((abs(uv[:,0])<78.)&(uv[:,1]>41.)&(uv[:,1]<92.))[0]
    for number,c in beds.items():
        poles=list(offsets)
        if number in projectors:
            poles.append(np.array(projectors[number]))
        for i in candidates[np.linalg.norm(uv[candidates]-c,axis=1)<9.23]:
            row=plant[i]
            root=uv[i]-c
            name,high,radius,levels=models[int(row[7])]
            height,x,z=map(float,row[3:6])
            width=np.hypot(x,z)
            if high*height<1.2:
                continue
            # Map a unit vector in the garden chart back to model space.
            axis=np.einsum('ij,jk->ik',np.array([[x,z],[-z,x]]),axes[::2,::2].T)/width
            cuts=[]
            for j,pole in enumerate(poles):
                radial=pole-root
                r=np.linalg.norm(radial)
                space=.361 if j==4 else .309 if high*height>2.6 else .171
                if r>radius*width+space:
                    continue
                assert r>space
                direction=np.einsum('ij,j->i',axis,radial/r)
                cuts.append((direction,r-space,3.97 if j==4 else 3.68))
            if not cuts:
                continue
            changed=False
            result=[]
            for src,idx in levels:
                v=src.copy()
                for direction,limit,top in cuts:
                    changed|=shape(v,width,height,direction,limit,top)
                result.append((v,idx))
            if changed:
                row[7]=len(models)
                models.append(('garden '+name,high,radius,result))
    assert len(models)<=256


def shape(v,width,height,direction,limit,top):
    """Smoothly compress only the portion facing a lamp. The inverse
    transpose of this deformation keeps the normal on each leaf.
    """
    side=np.array([-direction[1],direction[0]])
    xz=v['p'][:,::2]*width
    a=np.einsum('ij,j->i',xz,direction)
    b=np.einsum('ij,j->i',xz,side)
    y=np.maximum(0.,v['p'][:,1]*height-top)
    # A parabola makes a local indentation with gently rounded shoulders.
    penetration=a-(limit+.61*b**2+.89*y**2)
    if penetration.max()<-.051:
        return False
    span=min(.517,.584*limit)
    m=penetration>-span
    excess=penetration[m]+span
    factor=(1.+(excess/span)**2)**-.5
    v['p'][np.ix_(m,[0,2])]+=((factor-1.)*excess/width)[:,None]*direction
    n=v['n'][m,:3].astype(float)
    grad=np.zeros_like(n)
    grad[:,::2]=direction-1.22*b[m,None]*side
    grad[:,1]=-1.78*y[m]*height/width
    slope=np.einsum('ij,j->i',n[:,::2],direction)*(factor**-3-1.)
    n+=slope[:,None]*grad
    v['n'][m,:3]=np.rint(n*(126./np.maximum(.0001,np.linalg.norm(n,axis=1,keepdims=True))))
    return True
