import sys,collections
sys.path.insert(0,'build/audit/audit/sculta-shapes/tools')
from judge import *
for n,V,F in load(sys.argv[1]):
    c=collections.defaultdict(list)
    for i,f in enumerate(F):
        for k in range(3): c[(f[k],f[(k+1)%3])].append(i)
    m=0
    for e,l in c.items():
        if len(l)>1 and m<4:
            m+=1; print('edge',V[e[0]],V[e[1]])
            for i in l+c[(e[1],e[0])]: print('   ',F[i],np.round(V[F[i]],5).tolist())
