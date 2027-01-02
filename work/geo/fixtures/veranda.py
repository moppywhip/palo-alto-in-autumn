"""Painted timber gate pier and an aged bronze porch light in metres."""
from parts import block, part

white = (0xeee8d7, 'MATTE')
cream = (0xd7ceba, 'PLANK')
bronze = (0x423932, 'METAL')
reed = (0x78634b, 'METAL')
ivory = (0xffe3ab, 'GLOW')


def moulding(group, name, material, rings, depth=0):
    """Stack mitred square profiles without hidden overlapping caps."""
    points = [(i*r, j*r-depth, z) for z,r in rings
              for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
    faces = [(0,3,2,1)]
    for k in range(0,len(points)-4,4):
        for j in range(4):
            a, b = k+j, k+(j+1)%4
            faces.append((a,b,b+4,a+4))
    faces.append(tuple(range(len(points)-4,len(points))))
    part(group,name,material,points,faces)


def light(g,l):
    # Mount against the wall at Y=0, with the lamp facing out of the block.
    if not l:
        block(g,'Lamp body',bronze,(0,-.096,.184),(.174,.184,.34))
        block(g,'Shade',ivory,(0,-.190,.182),(.119,.014,.205))
        return
    block(g,'Escutcheon',bronze,(0,-.016,.206),(.129,.042,.26),.009 if l==2 else 0)
    block(g,'Bracket',reed,(0,-.074,.243),(.039,.105,.042))
    moulding(g,'Shoe',bronze,[(.007,.029),(.048,.082),(.065,.082)],.179)
    moulding(g,'Seeded glass',ivory,[(.064,.067),(.302,.084)],.179)
    moulding(g,'Cornice',bronze,[(.298,.094),(.322,.094),(.328,.111),(.397,.028)],.179)
    for i in (-1,1):
        for j in (-1,1):
            bar = block(g,'Corner stile',bronze,(i*.0779,j*.0779-.179,.181),
                        (.013,.013,.243),.0019 if l==2 else 0)
            bar.rotation_euler = (-j*.071,i*.071,0)
    if l==2:
        moulding(g,'Weather cap',reed,[(.396,.031),(.403,.031),(.408,.016),
                                      (.421,.016),(.44,.004)],.179)
        moulding(g,'Skirt',reed,[(.319,.097),(.324,.112),(.330,.112)],.179)
        moulding(g,'Foot',reed,[(.061,.084),(.069,.084),(.073,.071)],.179)
        for z in (.107,.247):
            r = .069+(z-.064)*.071
            for i in [-1,1]:
                block(g,'Rail',bronze,(0,i*r-.179,z),(2*r,.006,.008))
                block(g,'Rail',bronze,(i*r,-.179,z),(.006,2*r,.008))
        for i in (-1,1):
            for j in (-1,1):
                lead = block(g,'Leaded side',reed,(i*.043,j*.077-.179,.177),
                             (.005,.005,.143))
                lead.rotation_euler.x = -j*.071
                lead = block(g,'Leaded face',reed,(j*.077,-.179+i*.043,.177),
                             (.005,.005,.143))
                lead.rotation_euler.y = j*.071


def post(g,l):
    block(g,'Post',cream,(0,0,.565),(.163,.163,1.13),.004 if l==2 else 0)
    if l<2:
        moulding(g,'Weather cap',white,[(1.13,.111),(1.174,.111),(1.219,.021)])
        if l:
            block(g,'Plinth',white,(0,0,.119),(.193,.193,.238))
            block(g,'Fillet',white,(0,0,1.075),(.181,.181,.037))
        return
    moulding(g,'Skirt board',white,[(0,.098),(.203,.098),(.219,.102),(.233,.102),
                                   (.248,.086),(.261,.086)])
    moulding(g,'Cornice',white,[(1.036,.082),(1.041,.089),(1.054,.089),(1.057,.082),
                               (1.092,.082),(1.097,.09),(1.113,.091),(1.129,.106),
                               (1.136,.106),(1.137,.112),(1.168,.112),(1.173,.109),
                               (1.219,.012)])
