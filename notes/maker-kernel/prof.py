import sys,subprocess,bisect,collections
b,s=sys.argv[1:3]
sy=[]
for l in subprocess.run(['nm','-n','-C',b],capture_output=True,text=True).stdout.splitlines():
    a=l.split(None,2)
    if len(a)==3 and a[1] in 'tTwW': sy.append((int(a[0],16),a[2]))
k=[x[0] for x in sy]; c=collections.Counter(); n=0
for l in open(s):
    p=int(l,16); i=bisect.bisect(k,p)-1; n+=1
    c[sy[i][1][:90] if 0<=i and p<k[-1]+99999 else 'lib']+=1
for f,v in c.most_common(int(sys.argv[3]) if len(sys.argv)>3 else 9): print(f'{100*v/n:5.1f} % {f}')
