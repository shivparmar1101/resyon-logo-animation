/* RESYON DESIGNED FLUID VARIANT. File > Scripts > Run Script File.
   Original master PDF assets; measured motion. No native AEP is supplied.
   After Effects execution is not tested in this environment. */
(function(){
 app.beginUndoGroup('RESYON Logo Reconstruction');
 try {
 if(!app.project)app.newProject();var base=File($.fileName).parent.parent;
 function read(file){if(!file.exists)throw new Error('Missing file: '+file.fsName);if(!file.open('r'))throw new Error('Cannot read: '+file.fsName);var text=file.read();file.close();return eval('('+text+')');}
 var D=read(File(base.fsName+'/source/motion.json'));
 var comp=app.project.items.addComp('RESYON_Logo_Fluid_60fps',1920,1080,1,8,60);
 var bg=comp.layers.addSolid([1,1,1],'BACKGROUND – white / disable for transparency',1920,1080,1,8);bg.moveToEnd();
 var names=['frame-top-left','frame-top-right','frame-bottom-left','frame-bottom-right','eye-left','eye-right','letter-R','letter-E','letter-S','letter-Y','letter-O','letter-N'];
 var layers=[];
 for(var k=0;k<names.length;k++){var io=new ImportOptions(File(base.fsName+'/assets/'+names[k]+'-original.pdf'));var footage=app.project.importFile(io);var l=comp.layers.add(footage);l.name=names[k]+' · ORIGINAL MASTER PDF';try{l.collapseTransformation=true;}catch(e){}layers.push(l);}
 function val(l,n,t,v){l.property('ADBE Transform Group').property(n).setValueAtTime(t,v);}
 function affine(l,t,m,b){var cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;val(l,'ADBE Position',t,[m[0]*cx+m[2]*cy+m[4],m[1]*cx+m[3]*cy+m[5]]);val(l,'ADBE Scale',t,[100*Math.sqrt(m[0]*m[0]+m[1]*m[1])*(b[2]-b[0])/l.source.width,100*Math.sqrt(m[2]*m[2]+m[3]*m[3])*(b[3]-b[1])/l.source.height]);val(l,'ADBE Rotate Z',t,Math.atan2(m[1],m[0])*180/Math.PI);val(l,'ADBE Opacity',t,100);}
 function rect(l,t,b,opacity){val(l,'ADBE Position',t,[b[0]+b[2]/2,b[1]+b[3]/2]);val(l,'ADBE Scale',t,[100*b[2]/l.source.width,100*b[3]/l.source.height]);val(l,'ADBE Opacity',t,opacity);}
 var transitionLayers=[];var colors=[[76/255,202/255,172/255],[5/255,99/255,82/255],[2/255,164/255,144/255],[254/255,156/255,41/255]];
 for(k=0;k<4;k++){var l=comp.layers.addShape();l.name=names[k]+' · TRANSITION MASK (flat colour)';l.property('ADBE Transform Group').property('ADBE Position').setValue([0,0]);var group=l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');var g=group.property('ADBE Vectors Group');var path=g.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape');g.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(colors[k]);path=g.property('ADBE Vector Shape - Group').property('ADBE Vector Shape');l.outPoint=193/60;transitionLayers.push({layer:l,path:path});}
 var wink=comp.layers.addShape();wink.name='Right-eye wink · measured transition';wink.property('ADBE Transform Group').property('ADBE Position').setValue([0,0]);var wg=wink.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group').property('ADBE Vectors Group');var wp=wg.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape');wg.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([8/255,47/255,42/255]);wp=wg.property('ADBE Vector Shape - Group').property('ADBE Vector Shape');
 var s=304/293.046,tx=200+s*732.143,ty=540;
 // Original guide letter extents in embedded-master coordinates.
 var LB=[[-357.9985,-93.5059,-196.5395,93.506],[-164.0737,-93.5058,-24.2617,93.5062],[-.1921,-95.6642,156.4459,95.6638],[164.3548,-93.5056,350.4408,93.5064],[353.2378,-95.6636,542.9498,95.6644],[574.6752,-93.5055,737.1422,93.5065]];
 for(var f=0;f<480;f++){var t=f/60,F=D.frames[f];for(k=0;k<4;k++){var q=F.segments[k];if(q){if(q.affine)affine(layers[k],t,q.affine,D.boxes[k]);else rect(layers[k],t,q.box,f<193?0:100);if(q.mask)val(layers[k],'ADBE Opacity',t,0);if(f<193&&!q.mask)val(transitionLayers[k].layer,'ADBE Opacity',t,0);if(f<193&&q.mask){var b=D.boxes[k],v=[];for(var j=0;j<q.mask.length;j++){var pt=q.mask[j];if(q.affine){var m=q.affine;v.push([m[0]*pt[0]+m[2]*pt[1]+m[4],m[1]*pt[0]+m[3]*pt[1]+m[5]]);}else v.push([q.box[0]+(pt[0]-b[0])/(b[2]-b[0])*q.box[2],q.box[1]+(pt[1]-b[1])/(b[3]-b[1])*q.box[3]]);}var sh=new Shape();sh.vertices=v;sh.closed=true;var z=[];for(j=0;j<v.length;j++)z.push([0,0]);sh.inTangents=z;sh.outTangents=z;if(q.fluid){var ins=[],outs=[];for(j=0;j<v.length;j++){var prev=v[(j+v.length-1)%v.length],next=v[(j+1)%v.length];outs.push([(next[0]-prev[0])/6,(next[1]-prev[1])/6]);ins.push([-(next[0]-prev[0])/6,-(next[1]-prev[1])/6]);}sh.inTangents=ins;sh.outTangents=outs;}transitionLayers[k].path.setValueAtTime(t,sh);val(transitionLayers[k].layer,'ADBE Opacity',t,100);}}else{val(layers[k],'ADBE Opacity',t,0);if(f<193)val(transitionLayers[k].layer,'ADBE Opacity',t,0);}}
 for(k=0;k<2;k++){q=F.eyes[k];if(q)rect(layers[k+4],t,q,F.eyeMorphs[k]?0:100);else val(layers[k+4],'ADBE Opacity',t,0);}
 var v=F.eyeMorphs[1];val(wink,'ADBE Opacity',t,v?100:0);if(v){var sh=new Shape();sh.vertices=v;sh.closed=true;var z=[];for(var j=0;j<v.length;j++)z.push([0,0]);sh.inTangents=z;sh.outTangents=z;wp.setValueAtTime(t,sh);}
 for(k=0;k<6;k++){var b=LB[k],q=F.letters[k];rect(layers[k+6],t,[tx+s*b[0]+(q[2]||0),ty+s*b[1]+q[1],s*(b[2]-b[0]),s*(b[3]-b[1])],100*q[0]);}}
 // Hold interpolation reproduces sampled 60 fps; interpolation must not invent overshoot.
 function holds(p){for(var i=1;i<=p.numKeys;i++)p.setInterpolationTypeAtKey(i,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);}
 for(k=0;k<layers.length;k++){var tr=layers[k].property('ADBE Transform Group');holds(tr.property('ADBE Position'));holds(tr.property('ADBE Scale'));holds(tr.property('ADBE Opacity'));holds(tr.property('ADBE Rotate Z'));}
 for(k=0;k<4;k++){holds(transitionLayers[k].path);holds(transitionLayers[k].layer.property('ADBE Transform Group').property('ADBE Opacity'));}
 holds(wp);holds(wink.property('ADBE Transform Group').property('ADBE Opacity'));comp.openInViewer();alert('RESYON imported. Save the new project as .aep. Transition colours are simplified; browser version preserves the mesh-based appearance.');
 }catch(e){alert('RESYON import: '+e.toString()+'\nScript line: '+(e.line||'unknown'));}finally{app.endUndoGroup();}
})();
