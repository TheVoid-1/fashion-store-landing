import numpy as np
from PIL import Image
S='/tmp/claude-0/s/911702191253/scratchpad'
def mono(i,white=None,black=None):
    im=Image.open(f'{S}/orig/{i}.jpg').convert('L'); a=np.array(im,np.float32)
    lo=np.percentile(a,0.3) if black is None else black
    hi=np.percentile(a,99.6) if white is None else white
    x=np.clip((a-lo)/(hi-lo),0,1)
    x=x*0.75+0.25*(x*x*(3-2*x))   # one mild contrast curve for every photo
    Image.fromarray((x*255).round().astype(np.uint8)).save(f'{S}/master/{i}.png')
for i in [16832529,27051909,20087351,20868085,26100318,20496636,12324552]:
    a=np.array(Image.open(f'{S}/orig/{i}.jpg').convert('L'))
    print(i,[np.percentile(a,p) for p in (1,50,99)],a[20,20],a[20,-20])
    mono(i)
