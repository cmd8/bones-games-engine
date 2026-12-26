# pairs and chains of cuts, placed on a coarse grid (flush often) and freely
import random,sys,os
o=sys.argv[1]; os.makedirs(o,exist_ok=True); r=random.Random(7)
def n(x): return ('%.4f'%x).rstrip('0').rstrip('.')
def shape(g):
    s=lambda: n(r.choice([.25,.5,.75,1])) if g else n(r.uniform(.15,1.1))
    k=r.randrange(9)
    return ['box (%s,%s,%s)'%(s(),s(),s()),'cylinder %s %s sides=%d'%(s(),s(),r.choice([8,12,20])),'ball %s detail=%d'%(s(),r.choice([6,10])),'cone %s %s sides=%d'%(s(),s(),r.choice([8,16])),'tube %s %s %s sides=12'%(n(.5),n(.25),s()),'prism 6 %s %s'%(s(),s()),'wedge (%s,%s,%s)'%(s(),s(),s()),'torus 0.5 0.15 sides=10','star 5 0.5 0.25 0.4'][k]+' bevel=0'
def at(g):
    return 'at=(%s,%s,%s)'%tuple(n(r.randrange(-4,5)*.125) if g else n(r.uniform(-.6,.6)) for _ in range(3))
def rot(g):
    if r.random()<.5: return ''
    return ' rot=(%s,%s,%s)'%tuple(n(r.choice([0,45,90])) if g else n(r.uniform(0,180)) for _ in range(3))
H='model m\nstyle soft=0 mat=steel\n'
for i in range(400):
    g=i%2==0; open(f'{o}/pair{i:03d}.txt','w').write(H+'p: %s\n%s p: %s %s%s\n'%(shape(g),r.choice(['cut','join','common']),shape(g),at(g),rot(g)))
for i in range(400):
    g=i%2==0; t=H+'p: box (2,1,1.5) bevel=0\n'
    for _ in range(12): t+='%s p: %s at=(%s,%s,%s)%s\n'%(r.choice(['cut','join']),shape(g),*((n(r.randrange(-8,9)*.125),n(r.randrange(-4,5)*.125),n(r.randrange(-6,7)*.125)) if g else (n(r.uniform(-1,1)),n(r.uniform(-.5,.5)),n(r.uniform(-.7,.7)))),rot(g))
    open(f'{o}/chain{i:03d}.txt','w').write(t)
