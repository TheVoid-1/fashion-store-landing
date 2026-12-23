"""Black-and-white masters from the Pexels originals.  Usage: python3 scripts/master.py <work>
Reads <work>/orig/<id>.jpg, writes <work>/master/<id>.png. The same mild curve for every photo;
the two white-backdrop shots also get their backdrop lifted to paper white (tone only)."""
import sys, os
import numpy as np
from PIL import Image

work = sys.argv[1]
os.makedirs(f'{work}/master', exist_ok=True)
WHITE = {'16832529': 235, '27051909': 233}
BLACK = {'20087351': 24}  # backdrop to true black, so it sits on the black page
CROP = {'16832529': (560, 640, 3360, 5184), '20087351': (350, 1150, 2950, 4550)}  # framing only
for i in ['16832529', '27051909', '20087351', '20868085', '26100318', '20496636', '12324552']:
    a = np.array(Image.open(f'{work}/orig/{i}.jpg').convert('L'), np.float32)
    lo = BLACK.get(i, np.percentile(a, 0.3))
    hi = WHITE.get(i, np.percentile(a, 99.6))
    x = np.clip((a - lo) / (hi - lo), 0, 1)
    x = x * 0.75 + 0.25 * (x * x * (3 - 2 * x))
    Image.fromarray((x * 255).round().astype(np.uint8)).crop(CROP.get(i, (0, 0, a.shape[1], a.shape[0]))).save(f'{work}/master/{i}.png')
