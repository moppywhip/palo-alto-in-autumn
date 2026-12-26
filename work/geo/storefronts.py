"""Separate the ground floor from projecting eaves in the roof survey.
Replace the clipped corner at the entrance to No.185 with the corner drum.
"""
from base import *
data=get('world')
b={v[0]:v for v in data['b']}
b[59628][4:8]=[[-31.71,-114.48,-30.88,-87.63,-9.87,-87.85,-9.58,-102.89,-9.17,-103.13,-9.17,-114.49],2,3.61,[2,4]]
b[64445][4:8]=[[-9.19,-131.19,-30.61,-130.86,-31.8,-114.54,-9.16,-114.54],3,3.09,[3,0]]
arc=[(round(-12.28+math.sin(a)*3.749,3),round(-15.155+math.cos(a)*3.749,3)) for a in np.linspace(0,math.pi/2,13)]
b[59625][4:8]=[[-8.59,-39.42,-23.68,-39.66,-23.81,-11.43]+[v for t in arc for v in t],2,3.81,[2,15]]
# The south face of the 200 block. The older roof outlines are offset into
# the lots and leave gaps between the common walls. Follow the right-of-way
# and tax parcel lines, keeping the measured 45 degree return at Ramona.
for i,x,X,h in [(59637,35.08,42.7,5.92),(59636,42.7,50.32,6.48),(59635,50.32,65.56,6.29)]:
 b[i][2]=h
 b[i][4:8]=[[x,11.47,x,41.89,X,41.89,X,11.47],3,3.849,[3,0] if i==59637 else [3]]
b[51652][4:8]=[[73.61,11.47,65.56,11.47,65.56,41.89,76.25,41.89,76.25,14.2],0,3.84,[0,3,4]]
# The City roof polygons at Plaza Ramona include the bridge over the paseo.
# Ground-level outline from the setbacks in the OSM survey, snapped to the
# public right of way. Keep both Centennial Walk and the Ramona–Bryant cut.
b[1012][2:9]=[15.32,0,[124.08,11.47,99.35,11.47,99.35,13.67,96.72,13.67,
 96.72,16.3,94.52,16.3,94.52,31.53,96.62,31.53,96.62,37.98,99.76,37.98,
 99.76,40.44,100.42,41.37,115.51,41.37,115.51,38.47,122.6,38.47,122.6,28.51,
 123.96,28.51,123.96,22.63,119.54,22.63,119.54,19.63,124.08,19.63],
 0,3.84,[0,5,7,9,11,12,13,14,16,20],"plaza"]
b[1013][2:9]=[11.33,0,[117.55,46.71,99.02,46.71,99.02,51.4,94.52,51.4,
 94.52,71.59,125.06,71.59,125.06,51.66,121.94,51.66],3,3.84,[0,1,2,3,5,6,7],"plaza"]
b[59401][2:9]=[10.84,0,[143.07,11.47,128.24,11.47,128.24,41.51,143.07,41.51],0,3.84,[0,1,2],"lens"]
b[59404][2:9]=[15.14,0,[159.61,41.51,159.61,11.47,143.07,11.47,143.07,41.51],1,3.84,[0,1,3],"keen"]
# Recessed entries, paired angled display windows and the tall portal off
# Centennial Walk. The collision line follows the doors rather than the eave.
b[59687][2:9]=[7.59,0,[131.05,63.28,159.79,63.28,159.79,60.573,
 158.653,60.154,158.653,57.648,159.79,57.229,159.79,52.676,
 158.653,52.257,158.653,49.751,159.79,49.332,159.79,46.62,
 139.37,46.62,139.37,48.199,134.43,48.199,134.43,46.62,131.05,46.62],1,4.51,[1,5,9,10,14,15],"ettan"]
# The 2012 glass hall opposite Florence has no roof outline over the main
# floor. Keep its 50-foot frontage and put the ground plane at the lot line.
b[1014][2:8]=[9.144,0,[264.62,11.47,249.38,11.47,249.38,67.732,264.62,67.732],0,3.84,[0,2]]
# Adjacent brick row and the tall grid window at 338 University. Entrances
# alternate between pull-back steel frames and a deep stucco arch.
def stepped(i,h,R,L,z,depth,opens):
    P=[R,11.47]
    faces=[]
    for a,c,back in opens:
        faces.append(len(P)//2+1)
        P += [round(R-a,3),11.47,round(R-a,3),round(11.47+back,3),
              round(R-c,3),round(11.47+back,3),round(R-c,3),11.47]
    P += [L,11.47,L,z,R,z]
    b[i][2:8]=[h,0,P,faces[0],depth,faces]
stepped(59385,7.74,249.38,229.90,40.4,3.84,[
    (.68,6.42,1.13),(7.51,10.37,.34),(11.25,15.235,.49),(15.59,19.22,.49)])
stepped(59383,7.05,229.90,210.40,40.37,3.84,[
    (.32,4.85,.65),(5.46,9.53,.368),(10.15,14.629,.76),(15.31,19.12,1.087)])
# 300–310 University shares a cooling plant recessed from the corner.
# Capture the two back-steps either side of the diagonal gallery door.
b[64450][2:8]=[13.62,0,[210.40,11.47,209.648,11.47,209.648,12.579,
 204.449,12.579,204.449,11.47,184.807,11.47,184.807,12.782,
 182.011,15.578,180.699,15.578,180.699,27.33,181.246,27.33,181.246,37.969,
 182.13,37.969,182.13,41.671,186.631,41.671,186.631,44.66,
 205.67,44.66,205.67,39.144,210.4,39.144],4,3.85,[2,4,6,8,10]]
# Woolworth parcel and its former rear loading area at 352.
b[59386][2:8]=[9.95,0,[292.70,11.47,290.976,11.47,290.976,12.22,286.972,12.22,
 286.972,11.47,272.561,11.47,272.561,12.375,267.631,12.375,267.631,11.47,
 264.62,11.47,264.62,67.73,282.31,67.73,286.60,57.20,286.60,40.4,292.7,40.4],4,3.84,[2,4,6,12,13,14]]
# Shared party walls at 370, 374 and 382, aligned to the surveyed parcels.
for i,x,X,h in [(59387,292.70,301.81,6.48),(59388,301.81,309.42,6.95),(59389,309.42,317.0,9.15)]:
    b[i][2:8]=[h,0,[X,11.47,x,11.47,x,40.4,X,40.4],0,3.84,[0,2]]
# Decker Oak, including the arched stationery entry and upstairs door.
b[59390][2:8]=[10.353,0,[332.30,40.4,332.30,19.154,331.273,19.154,
 331.273,17.199,332.30,17.199,332.30,11.47,324.942,11.47,324.942,12.593,
 323.165,12.593,323.165,11.47,320.999,11.47,320.999,12.292,319.928,12.292,
 319.928,11.47,318.663,11.47,318.663,12.353,317.59,12.353,317.59,11.47,
 317.0,11.47,317.0,40.4],5,3.84,[0,2,4,5,7,9,11,13,15,17]]
save('world',data)
