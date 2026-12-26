import sys
from PIL import Image, ImageChops
a,b=Image.open(sys.argv[1]).convert('RGB'),Image.open(sys.argv[2]).convert('RGB')
d=ImageChops.difference(a,b)
w=Image.new('RGB',(a.width,a.height*3)); w.paste(a,(0,0)); w.paste(b,(0,a.height)); w.paste(d.point(lambda v:min(255,v*4)),(0,a.height*2)); w.save(sys.argv[3])
