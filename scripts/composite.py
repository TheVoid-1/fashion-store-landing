import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import binary_erosion, binary_dilation, gaussian_filter
base=np.load('h_base.npy'); tile=np.load('h_tile.npy')
hard=base>0.5
inner=binary_erosion(hard,iterations=40); outer=binary_dilation(hard,iterations=40)
band=(outer&~inner).astype(np.float32); band=gaussian_filter(band,8)
a=base*(1-band)+tile*band
a=np.clip((a-0.03)/0.94,0,1)
np.save('h_alpha.npy',a)
rgb=np.array(Image.open('orig/34578763.jpg').convert('RGB').crop((1240,1340,3340,5600)),np.float64)/255
from pymatting import estimate_foreground_ml
fg=estimate_foreground_ml(rgb,a.astype(np.float64))
g=(fg@np.array([0.299,0.587,0.114])).clip(0,1)
out=np.dstack([g*255,g*255,g*255,a*255]).round().astype(np.uint8)
im=Image.fromarray(out,'RGBA'); bb=Image.fromarray((a*255).astype(np.uint8)).point(lambda v:255 if v>8 else 0).getbbox()
print(bb); 
im=im.crop((max(bb[0]-10,0),max(bb[1]-10,0),min(bb[2]+10,im.width),min(bb[3]+10,im.height))); print(im.size)
im.save('hero.png')
bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im); bg.convert('L').save('hero_white.png')
# halves over letters-like background
bg=Image.new('RGBA',im.size,(0,0,0,255))
from PIL import ImageDraw
d=ImageDraw.Draw(bg)
for y in range(0,im.height,600): d.rectangle([0,y,im.width,y+300],fill=(255,255,255,255))
bg.alpha_composite(im); bg.convert('L').save('hero_stripes.png')
