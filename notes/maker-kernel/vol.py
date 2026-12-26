import sys,struct,numpy as np
def rd(f):
    o={};n=None;P=[]
    for l in open(f):
        w=l.split()
        if w[0]=='o': n=w[1]; k=n;i=1
        if w[0]=='o':
            while k in o: i+=1;k=n+'#%d'%i
            o[k]=([],[])
            cur=o[k]
        elif w[0]=='v': cur[0].append([struct.unpack('f',struct.pack('I',int(x)))[0] for x in w[1:]])
        else: cur[1].append([int(x) for x in w[1:]])
    return o
def vol(m):
    p=np.array(m[0]);t=np.array(m[1]);a,b,c=p[t[:,0]],p[t[:,1]],p[t[:,2]]
    return (a*np.cross(b,c)).sum()/6
a,b=rd(sys.argv[1]),rd(sys.argv[2])
for k in a:
    x,y=vol(a[k]),vol(b[k])
    if abs(x-y)>1e-4*abs(x): print(k,x,y,len(a[k][1]),len(b[k][1]))
