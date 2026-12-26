import math
for n in (100,200,400,800,1600,3200,6400):
    pts=','.join('(%.6f,%.6f)'%((1+.3*math.sin(5*a)+.1*math.sin(37*a)+.004*(i%2))*math.cos(a),(1+.3*math.sin(5*a)+.1*math.sin(37*a)+.004*(i%2))*math.sin(a)) for i in range(n) for a in [2*math.pi*i/n])
    open(f'build/o{n}.txt','w').write(f'model m\nstyle soft=0 mat=steel\np: extrude points=[{pts}] 1 bevel=0\n')
h=''.join(' M%g %g'%(i+.5+.3,k+.5)+''.join(' L%g %g'%(i+.5+.3*math.cos(-t*math.pi/16),k+.5+.3*math.sin(-t*math.pi/16)) for t in range(1,32))+' Z' for i in range(10) for k in range(10))
open('build/oplate.txt','w').write(f'model m\nstyle soft=0 mat=steel\np: extrude path="M0 0 L10 0 L10 10 L0 10 Z{h}" 1 bevel=0\n')
