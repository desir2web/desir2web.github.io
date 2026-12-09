"""Rebuild standalone prototype.html from editable HTML and cropped screenshot assets."""
from pathlib import Path
import base64, subprocess, re
ROOT=Path(__file__).resolve().parent.parent
# Coordinates are in the prototype's 1180 × 820 coordinate space.
CROPS={
 'soon-megaphone':('02',354,472,20,20),
 'results-score-stars':('04',403,135,22,27),
 'results-accuracy':('04',117,202,19,20),
 'results-line-quality':('04',356,202,20,20),
 'results-first-attempt':('04',639,201,21,22),
 'results-time':('04',920,202,19,20),
 'status-active-flame':('06',973,39,18,22),
 'daily-countdown':('01',342,291,66,24),
 'results-complete':('04',429,50,43,44),
 'results-share-note':('04',906,480,169,290),
 'results-share-button':('04',1068,700,72,72),
 'next-close':('05',1095,40,45,45),
 'next-score-icon':('05',214,291,13,17),
 'draw-menu':('03',6,17,36,37),
 'draw-undo':('03',6,61,36,37),
 'draw-redo':('03',6,105,36,37),
 'draw-picker':('03',6,235,36,36),
 'draw-color':('03',6,284,36,49),
 'draw-size':('03',6,343,36,141),
 'draw-brush':('03',6,493,36,36),
 'draw-fill':('03',6,541,36,36),
 'draw-eraser':('03',6,587,36,36),
 'draw-fullscreen':('03',6,777,36,30),
 'draw-finish':('03',980,16,92,94),
 'draw-add':('03',1086,9,92,38),
 'draw-collapse':('03',1050,732,34,69),
 'draw-brush-0':('03',55,373,36,36),
 'draw-brush-1':('03',55,413,36,36),
 'draw-brush-2':('03',55,453,36,36),
 'draw-brush-3':('03',55,493,36,36),
 'draw-brush-4':('03',55,533,36,36),
 'draw-brush-5':('03',55,573,36,36),
 'draw-brush-6':('03',55,613,36,36),
 'draw-layer-0':('03',1086,50,92,69),
 'draw-layer-1':('03',1086,120,92,69),
 'draw-layer-2':('03',1086,190,92,69),
 'draw-layer-3':('03',1086,260,92,69),
 'draw-layer-4':('03',1086,330,92,69),
 'draw-layer-5':('03',1086,400,92,69),
 'draw-layer-6':('03',1086,470,92,69),
 'draw-layer-7':('03',1086,540,92,69),
 'draw-layer-8':('03',1086,610,92,69),
 'draw-layer-9':('03',1086,680,92,69),
 'draw-layer-10':('03',1086,750,92,69),

 'nav-profile':('01',16,25,50,50), 'nav-courses':('01',16,91,50,50),
 'nav-multiplayer':('01',16,157,50,50), 'nav-winx':('01',16,223,50,50),
 'nav-gallery':('01',16,289,50,50), 'nav-settings':('01',16,740,50,50),
 'status-energy':('01',862,30,115,40), 'status-pro':('01',992,30,102,40),
 'status-robot':('01',1107,27,46,46),
 'fort':('02',72,320,210,145), 'twilight':('02',345,306,217,160),
 'balcony':('02',630,290,201,177), 'fox':('02',902,321,205,141),
 'advent':('01',638,91,236,236),'christmas':('01',914,91,236,236),
 'botanical':('01',86,403,236,236),'monsters':('01',362,403,236,236),
 'thanks':('01',638,403,236,236),'band':('01',914,403,236,236),
 'butterfly':('05',211,302,210,167),'crocus':('05',478,299,225,170),
 'pumpkin':('05',752,306,228,164),
 'drawing':('03',210,125,760,565),'share':('04',448,267,284,505),
}
for name,(source,x,y,w,h) in CROPS.items():
 out=ROOT/'assets'/f'{name}.png'
 if not out.exists():
  subprocess.run(['sips','-c',str(h*2),str(w*2),'--cropOffset',str(y*2),str(x*2),str(ROOT/'Screenshots'/f'{source}.png'),'--out',str(out)],check=True,stdout=subprocess.DEVNULL)
html=(ROOT/'prototype.source.html').read_text()
missing=[name for name in set(re.findall(r'assets/[a-zA-Z0-9-]+\.png',html)) if not (ROOT/name).exists()]
if missing:
 raise FileNotFoundError('Missing assets: '+', '.join(sorted(missing)))
for path in (ROOT/'assets').glob('*.png'):
 html=html.replace(f'assets/{path.name}','data:image/png;base64,'+base64.b64encode(path.read_bytes()).decode())
(ROOT/'prototype.html').write_text(html)
print('Built prototype.html')
