"""Matte for the hero photo.  Usage: python3 scripts/cutout.py <work>
Reads <work>/orig/34578763.jpg, writes h_base.npy and h_tile.npy to <work>.
Needs rembg's birefnet-portrait model (downloaded once by rembg into ~/.rembg)."""
import sys, os
import numpy as np
from PIL import Image
import onnxruntime as ort

work = sys.argv[1]
o = ort.SessionOptions()
o.enable_cpu_mem_arena = False  # without this the model exhausts 16 GB of RAM
o.enable_mem_pattern = False
s = ort.InferenceSession(os.path.expanduser('~/.rembg/models/birefnet-portrait/birefnet-portrait.onnx'), o, providers=['CPUExecutionProvider'])

def matte(img):
    x = np.array(img.resize((1024, 1024), Image.LANCZOS), np.float32) / 255
    x = (x - np.array([0.485, 0.456, 0.406], np.float32)) / np.array([0.229, 0.224, 0.225], np.float32)
    y = s.run(None, {s.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]
    y = 1 / (1 + np.exp(-y))
    return np.array(Image.fromarray(y.astype(np.float32), 'F').resize(img.size, Image.BICUBIC)).clip(0, 1)

crop = Image.open(f'{work}/orig/34578763.jpg').convert('RGB').crop((1240, 1340, 3340, 5600))
W, H = crop.size
np.save(f'{work}/h_base.npy', matte(crop))
T = 1500
n = max(2, int(np.ceil((H - T) / (T * 0.7))) + 1)
acc = np.zeros((H, W), np.float32); ws = np.zeros((H, W), np.float32)
r = np.clip(np.minimum(np.arange(T), np.arange(T)[::-1]) / 250, 0.01, 1).astype(np.float32)
w = np.outer(r, r)
for y in [round(i * (H - T) / (n - 1)) for i in range(n)]:
    for x in sorted({0, W - T}):
        acc[y:y + T, x:x + T] += matte(crop.crop((x, y, x + T, y + T))) * w
        ws[y:y + T, x:x + T] += w
np.save(f'{work}/h_tile.npy', acc / ws)
