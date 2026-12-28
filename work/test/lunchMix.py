# Reuse the ambient recordings and the app's short foot/road/plate effects.
import sys,subprocess,os,numpy as np
from scipy.io import wavfile
rate=48000
if sys.argv[1:] not in [[],['--wildseed']]:
 raise SystemExit('Optional argument --wildseed')
wild=bool(sys.argv[1:])
duration=30 if wild else 36
time=np.arange(duration*rate)/rate
def read(f):
 data=subprocess.check_output([os.environ.get('FFMPEG','ffmpeg'),'-v','error','-i',f,'-ar',str(rate),'-ac','2','-f','f32le','-'])
 return np.frombuffer(data,np.float32).reshape(-1,2)
def smooth(x):
 x=np.clip(x,0,1)
 return x*x*(3-2*x)
def arc(a,b):
 return smooth((time-a)/(b-a))
def loop(a,fade):
 frame=round(fade*rate)
 r=np.tile(a[:len(a)-frame],(1+len(time)//(len(a)-frame),1))[:len(time)].copy()
 tile=len(a)-frame
 s=smooth(np.arange(frame)/frame)[:,None]
 for i in range(tile,len(time),tile):
  n=min(frame,len(time)-i)
  r[i:i+n]=r[i:i+n]*np.sqrt(s[:n])+a[-frame:][:n]*np.sqrt(1-s[:n])
 return r
leaves=read('assets/trees.mp3')[rate*4:rate*(4+duration)]
room=loop(read('assets/restaurant.aif'),2.1)
road=loop(read('build/lunch/foley12.wav'),.38)
if wild:
 # The arcade is set back from the curb. The last cut goes back out
 # under the trees, with voices from the open dining room still audible.
 room=room[:,::-1]
 gate=.284+.716*arc(1.81,4.707)-.443*arc(23.47,24.58)
 street=.817-.764*arc(3,4.72)+.724*arc(23.47,24.61)
 road*=.471
else:
 inside=arc(3.3,6.22)*(1-arc(25.6,26.94))
 gate=.278+.722*inside+.179*arc(29.1,30)
 street=.886-.83*inside
take=leaves*street[:,None]+room*gate[:,None]+road*(street*.074)[:,None]
def add(k,t,gain,pan=0):
 a=read('build/lunch/foley%02d.wav'%k)
 i=round(t*rate)
 take[i:i+len(a)]+=a*gain*np.array([1-pan,1+pan])
if wild:
 for i,t in enumerate([.184,.723,1.312,1.902,2.488,3.062,3.677,4.234,4.799,5.369,5.94,6.518,7.103,7.672,8.236]):
  add(i%12,t,.112 if i<7 else .078,.121*(-1)**i)
 plates=[17.5,23.75]
else:
 # Keep footsteps well under conversation, and the change of surface
 # around the open door. The walk settles on the bar at 15.5 seconds.
 for i,t in enumerate([.22,.863,1.467,2.117,2.786,3.578,4.137,4.696,5.257,5.778,6.322,6.892,7.417,7.993,8.552,9.112,9.683,10.231,10.811,11.359,11.918,12.475,13.035,13.668,14.316,15.019]):
  add(i%12,t,.123 if t<5 else .087,.119*(-1)**i)
 for i in [0,1,2,3,4]:
  add(6+i,23.327+.541*i,.066,.085*(-1)**i)
 plates=[17.25,29.5]
for place in plates:
 add(13,place+1.942,.389,.018)
 end=place+2.76
 for j in [0,1]:add(j+8,end+.345*j,.053,.128)
out=take*arc(0,.635)[:,None]*(1-arc(duration-1.15,duration))[:,None]
out*=min(1.751,.93/np.max(np.abs(out)))
print('peak',20*np.log10(np.max(np.abs(out))),'rms',20*np.log10(np.mean(out*out)**.5),'stereo',len(out)/rate)
name='terrace' if wild else 'street'
wavfile.write('build/lunch/'+name+'.wav',rate,np.int16(out*32767))
