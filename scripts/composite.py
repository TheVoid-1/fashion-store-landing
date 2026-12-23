"""Cut-out from the mattes.  Usage: python3 scripts/composite.py <work>
Whole-figure matte inside, tiled matte on the edge band, dark-backdrop colour removed
from edge pixels, grayscale. Writes <work>/master/hero.png."""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion, binary_dilation, gaussian_filter
from pymatting import estimate_foreground_ml

work = sys.argv[1]
base = np.load(f'{work}/h_base.npy'); tile = np.load(f'{work}/h_tile.npy')
hard = base > 0.5
band = (binary_dilation(hard, iterations=40) & ~binary_erosion(hard, iterations=40)).astype(np.float32)
band = gaussian_filter(band, 8)
a = np.clip((base * (1 - band) + tile * band - 0.03) / 0.94, 0, 1)
rgb = np.array(Image.open(f'{work}/orig/34578763.jpg').convert('RGB').crop((1240, 1340, 3340, 5600)), np.float64) / 255
g = (estimate_foreground_ml(rgb, a.astype(np.float64)) @ np.array([0.299, 0.587, 0.114])).clip(0, 1)
im = Image.fromarray(np.dstack([g * 255, g * 255, g * 255, a * 255]).round().astype(np.uint8), 'RGBA')
bb = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
im.crop((max(bb[0] - 10, 0), max(bb[1] - 10, 0), min(bb[2] + 10, im.width), min(bb[3] + 10, im.height))).save(f'{work}/master/hero.png')
