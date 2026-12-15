# ghép vài ảnh chụp thành một tờ để xem nhanh
import sys
from PIL import Image
out=sys.argv[1];cols=int(sys.argv[2]);w=int(sys.argv[3]);files=sys.argv[4:]
ims=[]
for f in files:
    im=Image.open(f).convert('RGB');im=im.resize((w,round(im.height*w/im.width)));ims.append(im)
rows=(len(ims)+cols-1)//cols;h=max(i.height for i in ims)
sheet=Image.new('RGB',(cols*w+(cols-1)*6,rows*h+(rows-1)*6),'white')
for k,im in enumerate(ims):sheet.paste(im,((k%cols)*(w+6),(k//cols)*(h+6)))
sheet.save(out,quality=74)
