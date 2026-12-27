"""Offline vehicle conversion, run in work/. The GLBs are not game resources.
Use python3 geo/fleet/convert.py 0 1 ... with the credited source files cached
in build/fleet and meshoptimizer 1.3 installed there.
"""
from gltf import Scene,raw,root
from collections import defaultdict
import sys
import numpy as np
import struct
import subprocess

# Swatches have an sRGB colour, shader ID and a detail priority.
paint=(0xffffff,58,5)
trim=(0x22252a,17,3)
black=(0x131619,18,2)
chrome=(0xb8babe,19,2)
metal=(0x7f878c,17,2)
alloy=(0xaeb2b5,17,3)
dark=(0x52565b,17,2)
tire=(0x27282a,18,3)
red=(0xbe181a,61,3)
amber=(0xdc701e,17,1)
head=(0xe6eef5,60,3)
lens=(0x9eaaba,19,2)
cabin=(0x383738,18,1)
seat=(0x424147,18,1)
roof=(0x1e2226,59,3)
tint=(0x131a22,59,4)
# Windshield and side glazing use the transmission pass. The high bit
# of the normal distinguishes automotive glass from architectural glass.
clear=(0x95ff00,78,4)
rear=(0xdaff00,78,4)
cover=(0x23ff00,78,2)
mirror=(0xc4d1d8,19,2)
rotor=(0x686c6d,17,1)
caliper=(0x992321,17,1)
tiny=(0x2b2a2e,18,0)
badge=(0xe4e6e9,19,1)
# Length includes both bumpers, width includes the tips of the mirrors.
# X and Z are the model's forward axis, with an optional minus sign.
# Use exact final wheel pivots from the tire meshes, independently at
# front and back. Matching the game footprint keeps parked cars inside
# their assigned curb spaces. Cars retain their individual proportions.
cars={}
def vehicle(i,key,dims,axis,rubber,spinning,materials,**other):
    cars[i]=(key,dims,axis,rubber,spinning,materials,other)

vehicle(0,'tesla30',(4.698,2.069,1.448),'Z',10,[10,11],
 [paint,trim,clear,rear,amber,mirror,chrome,head,metal,red,tire,alloy,caliper,badge,
 cabin,(0x918e84,18,1),seat,black,(0x885c36,18,1),None,None,None,None])
vehicle(1,'vwGolf13',(4.176,1.962,1.484),'Z',19,[19,20,23,24,25,26],
 [paint,black,None,trim,chrome,None,trim,mirror,trim,metal,red,amber,red,red,red,amber,
 clear,amber,trim,tire,tire,paint,head,alloy,rotor,dark,badge,caliper,seat,rear,black,tiny,black])
vehicle(2,'yModel8',(4.695,2.123,1.631),'Z',17,[16,17,3],
 [metal,dark,caliper,rotor,red,trim,clear,cabin,cover,trim,chrome,dark,chrome,head,paint,trim,
 (0x5a5f68,17,3),tire,caliper])
vehicle(3,'e530',(4.828,2.068,1.463),'-Z',13,[12,13],
 [rotor,black,clear,trim,chrome,head,seat,cabin,cabin,paint,cover,red,alloy,tire,black,tiny])
vehicle(4,'defender4',(4.844,2.278,2.286),'Z',23,[23,24,25],
 [dark,clear,trim,black,paint,metal,head,trim,alloy,amber,tire,amber,tire,dark,black,seat,red,mirror,
 trim,black,head,trim,None,tire,dark,alloy])
vehicle(5,'porsche0',(4.472,1.988,1.311),'Z',7,[7],
 [black,None,trim,alloy,paint,None,badge,tire,(0xe5a627,17,1),tint,chrome,cover,head,None])
vehicle(6,'civic0',(4.652,2.056,1.445),'-X',19,[19,20,21],
 [cover,mirror,paint,trim,amber,black,caliper,alloy,tint,red,chrome,badge,trim,black,head,alloy,amber,red,red,tire,alloy,badge])
vehicle(7,'ranger8',(5.404,2.241,1.857),'X',17,[17,18],
 [paint,trim,dark,black,tint,black,caliper,dark,cover,trim,cover,chrome,head,alloy,amber,black,dark,
 tire,(0x69717a,17,3)])
vehicle(8,'xmodel1',(4.788,2.191,1.646),'X',0,[0,2],
 [tire,alloy,dark,paint,tint,trim,cabin,mirror,red,head,cover,cover])
vehicle(9,'q71',(5.081,2.211,1.808),'Z',9,[9,11],
 [amber,alloy,red,trim,clear,amber,head,chrome,metal,tire,caliper,dark,seat,cabin,cabin,paint,mirror,mirror])
vehicle(10,'bmw39',(4.607,1.998,1.423),'Z',2,[2,16],
 [None,badge,alloy,black,black,metal,paint,black,head,metal,tint])
vehicle(11,'mini2',(3.858,1.962,1.458),'-Z',3,[2,3,4],
 [paint,cabin,alloy,tire,rotor])

def coating(key,m,name,mat):
    if key=='porsche0' and m==10 and '/Plane.001/' in name:return red
    if key=='ranger8' and m==6 and 'kuzow' in name:return dark
    if key=='vwGolf13' and m==22 and 'Headlight' not in name.split('/')[-2]:return metal
    if key=='defender4' and m==16:return cabin
    if key=='defender4':
        if m==6 and 'front' not in name:return red
        if m==20 and 'turnlight' in name:return amber
    if key=='mini2' and m==0:
        if 'window' in name.lower():return clear
        if 'headlight' in name.lower():return head
        if 'front_glass' in name.lower():return cover
        if 'object011' in name.lower():return red
        if 'roof' in name.lower():return roof
    return mat

def basis(axis):
    u=np.array([1.,0,0] if axis.endswith('X') else [0.,0,1])
    if axis.startswith('-'):u=-u
    v=np.array([0.,1,0])
    return np.stack([u,v,np.cross(u,v)])

def straighten(p,n,x,z,angle):
    u,v=np.cos(angle),np.sin(angle)
    c=(p[:,0]-x)*u-(p[:,2]-z)*v
    p[:,2]=z+(p[:,0]-x)*v+(p[:,2]-z)*u
    p[:,0]=c+x
    n[:,0],n[:,2]=n[:,0]*u-n[:,2]*v,n[:,0]*v+n[:,2]*u

def groups(scene,axis,mats):
    basis3=basis(axis)
    result=[]
    for name,m,p,n,ix,a in scene.parts():
        tag=name.split('/')[-2]
        # These models were posed for stills with the steering turned.
        # Restore their rest position before assigning live wheel pivots.
        if scene.key=='defender4' and p[:,1].max()<2.38 and m in (3,7,8,10):
            if 'tire' in tag or 'rim' in tag or 'wheelbolts_' in tag:
                m={10:23,3:24,7:25,8:25}[m]
                # Centre each axle. The additional spare stays on the tailgate.
                p[:,2]+=.0376 if 'right' in tag else -.0376
                if 'front' in tag:p[:,1]-=.034
        if scene.key=='porsche0' and tag=='Cylinder.001':
            for side in [-1,1]:
                mask=p[:,0]*side>0
                q,norm=p[mask],n[mask]
                x=-.0193+side*.7446
                z=1.27383+side*.0369
                straighten(q,norm,x,z,np.radians(-20))
                q[:,2]-=side*.0369
                p[mask]=q
                n[mask]=norm
        if scene.key=='mini2' and tag in ('Tyre_01','Tyre_04'):
            left=tag=='Tyre_01'
            straighten(p,n,14.91 if left else -14.91,-23.37 if left else -23.63,-.20944)
            p[:,2]+=-.13 if left else .13
        if scene.key=='civic0' and tag.startswith('Cylinder') and m in (3,7,11):
            number=int(tag.split('.')[1]) if '.' in tag else 0
            if number<=6 or 13<=number<=32:
                if number<=6 or 20<=number<=25:
                    left=p[:,2].mean()>0
                    straighten(p,n,14.3 if left else 13.4,103.3 if left else -103.3,.437)
                    p[:,0]+=-.45 if left else .45
                m={3:19,7:20,11:21}[m]
        mat=coating(scene.key,m,name,mats[m])
        if mat is None:continue
        if not np.isfinite(p).all() or not np.isfinite(n).all():raise ValueError(name)
        result.append((m,mat,np.einsum('ij,kj->ik',p,basis3),np.einsum('ij,kj->ik',n,basis3),ix))
    return result

def casing(x,r,z):
    # Subdivide the hard, sixteen-sided sidewall on the E90. Keep the
    # original rim and use a round shoulder and three recessed grooves.
    profile=[(.235,-.093),(.257,-.114),(.289,-.117),(.313,-.104),
             (.323,-.089),(.324,-.054),(.319,-.05),(.324,-.045),
             (.324,-.004),(.319,0),(.324,.004),(.324,.045),
             (.319,.05),(.324,.054),(.323,.089),(.313,.104),
             (.289,.117),(.257,.114),(.235,.093)]
    points=[];normals=[];indices=[]
    samples=52
    for j,(radius,side) in enumerate(profile):
        u,v=np.subtract(profile[min(j+1,len(profile)-1)],profile[max(j-1,0)])
        for k in range(samples):
            t=2*np.pi*k/samples
            c,s=np.cos(t),np.sin(t)
            points.append([x+radius*c,r+radius*s,z+side])
            normals.append([v*c,v*s,-u])
            if j:
                a=(j-1)*samples+k
                b=(j-1)*samples+(k+1)%samples
                indices.extend([[a,b,b+samples],[a,b+samples,a+samples]])
    n=np.array(normals)
    return 16,tire,np.array(points),n/np.linalg.norm(n,axis=1)[:,None],np.array(indices)

def convert(i):
    key,dims,axis,rubber,spinning,mats,opt=cars[i]
    scene=Scene(key)
    assert len(scene.mats)+(3 if i in (4,6) else 0)==len(mats)
    assert scene.extras['license'].split()[0] in ('CC-BY-4.0','CC-BY-SA-4.0','CC0-1.0')
    parts=groups(scene,axis,mats)
    lo=np.min([p.min(0)for _,_,p,_,_ in parts],0)
    hi=np.max([p.max(0)for _,_,p,_,_ in parts],0)
    if i==11:hi[1]=28.26 # do not scale the cabin height by its whip aerial
    scale=np.asarray(dims)[[0,2,1]]/(hi-lo)
    offset=.5*(hi+lo)
    offset[1]=lo[1]
    for m,mat,p,n,ix in parts:
        p[:]=(p-offset)*scale
        n/=scale
        n/=np.linalg.norm(n,axis=1)[:,None]
    wheels=np.vstack([p for m,mat,p,n,ix in parts if m==rubber])
    pivots=[]
    for d in (-1,1):
        band=wheels[(wheels[:,0]*d>0)&(wheels[:,1]<.92)]
        low=band.min(0)
        high=band.max(0)
        x=(low[0]+high[0])*.5
        r=(high[1]+low[1])*.5
        if i==10:r=.324
        if i==8:r=.3695
        pivots.extend((x,r))
    if i==10:
        parts=[item for item in parts if item[0]!=3 or len(item[4])!=256]
        for j in [0,2]:
            for z in (-.776,.776):parts.append(casing(pivots[j],pivots[j+1],z))
    print(i,key,scene.extras['source'],np.round(pivots,4),flush=True)
    by=defaultdict(list)
    for m,material,p,n,ix in parts:
        def add(mask,coat,animated=False):
            tri=ix if mask is None else ix[mask]
            if not len(tri):return
            pigment,shader,priority=coat
            indices,local=np.unique(tri.ravel(),return_inverse=True)
            q=p[indices]
            normals=n[indices]
            if animated and i!=10:
                # Fit a circular tire after the independent L/W/H scaling.
                # An elliptical tire would make the contact patch bob.
                x=np.where(q[:,0]>0,pivots[2],pivots[0])
                q[:,0]=x+(q[:,0]-x)*scale[1]/scale[0]
                normals[:,0]*=scale[0]/scale[1]
                normals/=np.linalg.norm(normals,axis=1)[:,None]
                if i==8:q[:,1]-=np.where(q[:,0]>0,0,.0058)
                if i==1:
                    # The Golf has a small contact flat baked into the tire.
                    # Remove that compression before the tire can rotate.
                    radius=np.where(q[:,0]>0,pivots[3],pivots[1])
                    d=np.hypot(q[:,0]-x,q[:,1]-radius)
                    factor=1/np.maximum(1.,d/radius)
                    q[:,0]=x+(q[:,0]-x)*factor
                    q[:,1]=radius+(q[:,1]-radius)*factor
            color=np.broadcast_to(np.array([(pigment>>k)&255 for k in (16,8,0)])/255.,q.shape)
            attributes=np.hstack((normals,color))
            ao=np.clip(.691+q[:,1]*.653,.65,1.)
            if shader==78:ao[:]=1.
            tags=np.rint(222*ao).astype('<u4')
            if animated:tags+=np.where(q[:,0]>0,512,256).astype('<u4')
            by[(shader,priority,animated)].append((q,attributes,tags,local))
        # Several source files use one chrome finish on both wheels and
        # trim. Split triangles in hub space before simplifying geometry.
        if m in {5:{3},8:{1},9:{8}}.get(i,()):
            q=p[ix].mean(1)
            dx=q[:,0]-np.where(q[:,0]>0,pivots[2],pivots[0])
            r=np.where(q[:,0]>0,pivots[3],pivots[1])
            mask=(abs(q[:,2])>.55)&(dx**2+(q[:,1]-r)**2<(r*.823)**2)
            add(mask,material,True)
            add(~mask,material)
        elif (i,m)==(7,10):
            back=p[ix,0].mean(1)<0
            add(back,red)
            add(~back,cover)
        elif (i,m)==(2,8):
            q=p[ix].mean(1)
            led=(q[:,0]>1.758)&(q[:,1]>.673)&(q[:,1]<.754)&(abs(q[:,2])>.528)
            add(led,head)
            add(~led,cover)
        elif (i,m)==(0,2):
            add(p[ix,1].mean(1)<.825,cover)
            add(p[ix,1].mean(1)>=.825,clear)
        elif (i,m) in ((0,7),(3,5),(8,9),(10,8)):
            front=p[ix,0].mean(1)>0
            add(front,head)
            add(~front,red)
        else:add(None,material,m in spinning)

    with open(raw/(key+'.buffer'),'wb')as f:
        for (shader,priority,r),items in by.items():
            vs,atts,tags,ix=zip(*items)
            n=sum(len(v) for v in vs)
            indices=np.concatenate([t+offset for t,offset in zip(ix,np.cumsum([0]+[len(v) for v in vs]))])
            f.write(struct.pack('<4I',n,len(indices),shader,priority))
            for array in (np.vstack(vs).astype('<f4'),np.vstack(atts).astype('<f4'),np.concatenate(tags),indices.astype('<u4')):array.tofile(f)
    dest=raw/(key+'.lod')
    subprocess.run(['node',str(root/'geo/fleet/reduce.mjs'),str(raw/(key+'.buffer')),str(dest)],check=True,cwd=root)
    output=root/'assets/cars'/('%02d.car'%i)
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_bytes(struct.pack('<4sI4f',b'PA01',i,*pivots)+dest.read_bytes())

if __name__=='__main__':
    for i in (map(int,sys.argv[1:]) if len(sys.argv)>1 else cars):convert(i)
