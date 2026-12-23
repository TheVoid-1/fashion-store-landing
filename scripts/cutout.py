import numpy as np, sys, gc
from PIL import Image
import onnxruntime as ort
o=ort.SessionOptions(); o.enable_cpu_mem_arena=False; o.enable_mem_pattern=False; o.intra_op_num_threads=4
s=ort.InferenceSession('/root/.rembg/models/birefnet-portrait/birefnet-portrait.onnx',o,providers=['CPUExecutionProvider'])
def matte(img):
  x=np.array(img.resize((1024,1024),Image.LANCZOS),np.float32)/255
  x=(x-np.array([0.485,0.456,0.406],np.float32))/np.array([0.229,0.224,0.225],np.float32)
  y=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0]
  y=1/(1+np.exp(-y))
  return np.array(Image.fromarray(y.astype(np.float32),'F').resize(img.size,Image.BICUBIC)).clip(0,1)
def tiled(src,box,prefix,T=None):
  crop=Image.open(src).convert('RGB').crop(box); W,H=crop.size
  base=matte(crop); np.save(prefix+'_base.npy',base)
  T=T or min(1500,W)
  xs=sorted({0,W-T}); n=max(2,int(np.ceil((H-T)/(T*0.7)))+1); ys=[round(i*(H-T)/(n-1)) for i in range(n)]
  acc=np.zeros((H,W),np.float32); ws=np.zeros((H,W),np.float32)
  r=np.clip(np.minimum(np.arange(T),np.arange(T)[::-1])/250,0.01,1).astype(np.float32); w=np.outer(r,r)
  for y in ys:
    for x in xs:
      acc[y:y+T,x:x+T]+=matte(crop.crop((x,y,x+T,y+T)))*w; ws[y:y+T,x:x+T]+=w
      print(x,y,flush=True)
  tile=acc/ws; np.save(prefix+'_tile.npy',tile)
  Image.fromarray((base*255).astype(np.uint8)).save(prefix+'_base.png')
  Image.fromarray((tile*255).astype(np.uint8)).save(prefix+'_tile.png')
if __name__=='__main__':
  tiled('orig/34578763.jpg',(1240,1340,3340,5600),'h')
