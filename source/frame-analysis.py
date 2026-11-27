import cv2,numpy as np,json,csv
from pathlib import Path
rows=[];frames=[]
for f in sorted(Path('work/frames').glob('*.png')):
 im=cv2.imread(str(f));rgb=im[:,:,::-1];bg=np.array([235,229,216]); mask=(np.max(abs(rgb.astype(float)-bg),axis=2)>38).astype('uint8')
 n,l,stats,cent=cv2.connectedComponentsWithStats(mask)
 comps=[]
 for i,(x,y,w,h,area) in enumerate(stats):
  if i==0 or area<12:continue
  col=np.median(rgb[y:y+h,x:x+w][l[y:y+h,x:x+w]==i],axis=0).astype(int).tolist();comps.append(dict(x=int(x),y=int(y),w=int(w),h=int(h),area=int(area),cx=round(float(cent[i,0]),3),cy=round(float(cent[i,1]),3),rgb=col))
 frames.append(dict(frame=int(f.stem),time=int(f.stem)/60,components=comps))
 for c in comps:rows.append([int(f.stem),int(f.stem)/60,*[c[k] for k in ['x','y','w','h','area','cx','cy']],*c['rgb']])
Path('work/frame-analysis.json').write_text(json.dumps(frames))
with open('work/frame-components.csv','w') as o:
 w=csv.writer(o);w.writerow(['frame','time_s','x','y','width','height','area','center_x','center_y','r','g','b']);w.writerows(rows)
for i in [0,10,20,40,60,80,100,120,140,160,180,190,200,210,220,240,260,270,280,300,320,360,400,440,479]:print(i,frames[i]['components'])
