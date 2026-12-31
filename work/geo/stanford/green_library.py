"""Green Library. Fit the public rooms and entrances to the survey.

Only the approach and the occupied route through the building change.
Retain the surveyed roof, upper elevation, ribs, windows, planted walks
and the adjacent Education building. See references/greenLibrary.md.
"""
import numpy as np

from green_library_site import coupa, east, local, west
import green_library_east as portal

paths = 'ground/ground-bundle-png.glb'
halls = (west,east,coupa,paths,portal.soil)
ironbarks = {'ground_76932870','ground_8b156686','ground_ed20e297'}


def trim_wall(v,ix,pick,space,box):
    """Cut an opening, including on the long brick faces shared with upstairs.

    Split the few crossing triangles in barycentric coordinates. Keep the
    exterior pieces with their original mortar UVs, colours and normals.
    """
    low,high=box
    faces=space[ix]
    lo=faces.min(axis=1)
    hi=faces.max(axis=1)
    overlap=pick&np.all((hi>low)&(lo<high),axis=1)
    if not overlap.any():
        return v,ix
    cross=overlap&np.any((lo<low)|(hi>high),axis=1)
    extra=[]
    for indices in ix[cross]:
        tri=space[indices]
        part=np.eye(3)
        for plane in range(2*len(low)):
            j=plane//2
            cut,s=(high[j],-1) if plane%2 else (low[j],1)
            d=np.einsum('ij,j->i',part,(tri[:,j]-cut)*s)
            if (d>=0.).all():
                continue
            inside=[]
            outside=[]
            for k,pt in enumerate(part):
                a=d[k-1]
                b=d[k]
                if (b>0. and a<0.) or (b<0. and a>0.):
                    q=(a*pt-b*part[k-1])/(a-b)
                    inside.append(q)
                    outside.append(q)
                if b>=0.:
                    inside.append(pt)
                if b<=0.:
                    outside.append(pt)
            for k in range(2,len(outside)):
                weights=np.array([outside[0],outside[k-1],outside[k]])
                if abs(np.linalg.det(weights))<.00000001:
                    continue
                clipped=v[indices].copy()
                for key in ('p','uv','c','n'):
                    values=np.einsum('ij,jk->ik',weights,clipped[key])
                    clipped[key]=np.rint(values) if key in ('n','c') else values
                extra.append(clipped)
            if len(inside)<3:
                break
            part=np.array(inside)
    ix=ix[~overlap]
    if extra:
        more=np.concatenate(extra)
        add=np.arange(len(v),len(v)+len(more),dtype=ix.dtype).reshape(-1,3)
        return np.concatenate((v,more)),np.vstack((ix,add))
    return v,ix


def retain(name,material,v,ix):
    if name==paths and material in ironbarks:
        # The Crothers windbreak has its own leafy mesh on top of the
        # instanced trees in grove.bin. Prune whole leaves and twigs at
        # the stone, including those hanging into the reading room.
        x,y,z=local(v['p']).T
        inside=(x> -29.154)&(x< -16.)&(y<22.7)&(z> -69.3)&(z< -1.26)
        return v,ix[~inside[ix].any(axis=1)]
    v,ix=portal.retain(name,material,v,ix,trim_wall)
    if name!=west or not len(ix):
        return v,ix
    xyz=local(v['p'])
    tri=xyz[ix]
    x,y,z=tri.min(axis=1).T
    X,Y,Z=tri.max(axis=1).T
    key=(material or '').removeprefix('bing_sol_')
    if key in ('red_membrane','gray_membrane'):
        # Let the lantern open into the rotunda. Clip in the eight planes
        # of the octagonal drum, well inside the retaining brick walls.
        x0,z0=xyz[:,0]+.2,xyz[:,2]+42.281
        drum=np.column_stack((x0,xyz[:,1],z0,x0+z0,x0-z0))
        return trim_wall(v,ix,np.ones(len(ix),bool),drum,
                         ((-3.67,22.25,-3.67,-5.19,-5.19),
                          (3.67,22.72,3.67,5.19,5.19)))
    # The survey bakes the jets, water and seating into this same mesh.
    drop=z>19.
    # Open all six double doors, leaving the pilasters and trefoils.
    front=(x> -13.4)&(X<13.4)&(z>-.2)&(Z<2.)&(y<10.78)
    if key.startswith(('doorglass','wood','shadow')):
        drop|=front
    if key=='bronze':
        drop|=front|((z>3.5)&(Z<6.5)&(Y<8.))
    if key=='reveal':
        drop|=front&(z<.1)
    if key=='dressed':
        drop|=front&(z>1.939)&(Z<1.943)&(X-x<.5)&(Y>10.7)
        drop|=(z<0.)&(Z>4.38)&(Z<4.41)&(Y<6.78)
    if key in ('dressed','reveal'):
        drop|=(z>1.93)&(Z<3.07)&(y>6.768)&(Y<6.78)&(X-x>6.)
    if key in ('dressed','plinth'):
        drop|=(z>4.32)&(Z<6.8)&(Y<6.80)
    # Set the actual transparent north windows inside the existing iron
    # glazing bars and retain the entire arched brick reveal.
    if key.startswith('cool_'):
        drop|=(X< -28.82)&(Z< -13.3)&(y>12.40)
    # North and south returns connect the door bays behind the buttresses.
    # The cornice and tile roof remain exactly where the survey put them.
    wings=((x> -29.7)&(X< -16.30))|((x>16.30)&(X<29.24))
    if key=='brick':
        # Open the link facing the East Wing walk under its pitched roof.
        drop|=(x>28.90)&(X>36.45)&(Z< -6.39)&(z> -6.41)
    return trim_wall(v,ix[~drop],wings[~drop],xyz,
                     ((-29.71,3.,-1.99),(29.25,10.57,3.17)))


def planting(plant,keys,models,bounds):
    from green_library_garden import planting as arrange
    from green_library_escondido import patio_grove
    return patio_grove(arrange(plant,keys,models,bounds),keys,bounds)


def install(scene,name):
    if name==west:
        import green_library_front as front
        import green_library_court as court
        import green_library_garden as garden
        import green_library_inside as inside
        import green_library_link as link
        import green_library_munger as munger
        import green_library_lane as lane
        scene.overlay(None,court.apron(),'ground','Green Library approach')
        scene.overlay(None,court.fountain_court(),'buildings','Class of 1934 fountain')
        scene.overlay(None,garden.garden(),'buildings','Green Library garden')
        scene.overlay(None,front.walks(),'ground','Green Library west portal')
        scene.overlay(None,front.loggia(),'buildings','Green Library loggia')
        scene.overlay(None,front.doors(),'buildings','Green Library oak doors')

        scene.overlay(None,inside.floors(),'ground','Green Library Grand Stair')
        scene.overlay(None,inside.foyer(),'buildings','Green Library entrance hall')
        scene.overlay(None,link.floors(),'ground','Bing first floor')
        scene.overlay(None,link.passage(),'buildings','Green Library passage')
        scene.overlay(None,inside.stair_hall(),'buildings','Peterson Gallery')
        scene.overlay(None,munger.hall(),'buildings','Munger Rotunda')
        scene.overlay(None,lane.floors(),'ground','Lane carpet')
        scene.overlay(None,lane.room(),'buildings','Lane Reading Room')
        scene.overlay(None,lane.furnishings(),'buildings','Lane study tables')
    elif name==east:
        import green_library_escondido as terrace
        import green_library_hohbach as hall
        scene.overlay(None,terrace.walks(),'ground','Escondido Mall landing')
        scene.overlay(None,terrace.fixtures(),'buildings','Green East approach')
        scene.overlay(None,portal.surround(),'buildings','Green East portal')
        scene.overlay(None,portal.doors(),'buildings','Green East automatic doors')
        scene.overlay(None,hall.floors(),'ground','Hohbach Hall carpets')
        scene.overlay(None,hall.hall(),'buildings','Hohbach Hall')
    elif name==coupa:
        import green_library_coupa as kiosk
        scene.overlay(None,kiosk.walks(),'ground','Coupa patio')
        scene.overlay(None,kiosk.kiosk(),'buildings','Coupa Café')
