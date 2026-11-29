#!/usr/bin/env python3
"""Remove a logo/print from a photo (e.g. a third-party brand on a shirt in a 'raw' before-shot).
Usage: python3 scripts/inpaint-region.py in.jpg out.jpg X0 Y0 X1 Y1   (pixel box of the print, add a small margin)
Needs opencv-python and Pillow. Inpaints the box, then softens the seam."""
import sys, numpy as np, cv2
from PIL import Image, ImageFilter
src, dst, x0, y0, x1, y1 = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7])
im = Image.open(src).convert('RGB'); a = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
m = np.zeros(a.shape[:2], np.uint8); m[y0:y1, x0:x1] = 255
out = Image.fromarray(cv2.cvtColor(cv2.inpaint(a, m, 9, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB))
mask = Image.new('L', im.size, 0); mask.paste(255, (x0, y0, x1, y1)); mask = mask.filter(ImageFilter.GaussianBlur(10))
Image.composite(out.filter(ImageFilter.GaussianBlur(6)), out, mask).save(dst, quality=95)
print('ok', dst)
