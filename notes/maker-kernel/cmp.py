import sys
def rd(f):
    d={}
    for l in open(f):
        w=l.split()
        if 'tris' in w: d[w[0].split('/')[-1]]=(int(w[w.index('tris')+1]),int(w[w.index('open')+1]),float(w[w.index('vol')+1]),float(w[w.index('first')+1]))
        else: d[w[0].split('/')[-1]]=' '.join(w[1:])[:150]
    return d
a,b=rd(sys.argv[1]),rd(sys.argv[2])
n=0
for k in sorted(set(a)|set(b)):
    x,y=a.get(k),b.get(k)
    if x is None or y is None: continue
    if isinstance(x,str) or isinstance(y,str):
        if x!=y: print(k,x,'->',y)
        continue
    dv=(y[2]-x[2])/(abs(x[2])+1e-12); dt=y[0]/max(1,x[0])-1
    if x[0]==y[0] and abs(dv)<1e-5 and x[1]==y[1]: n+=1; continue
    print(f"{k:40s} tris {x[0]:7d}->{y[0]:7d} {dt*100:+6.1f}% open {x[1]}->{y[1]} vol {dv*100:+.4f}% ms {x[3]:.1f}->{y[3]:.1f}")
print('same',n, 'sum ms',sum(v[3] for v in a.values() if not isinstance(v,str)),sum(v[3] for v in b.values() if not isinstance(v,str)))
