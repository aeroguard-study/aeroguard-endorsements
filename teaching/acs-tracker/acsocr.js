/* Reads ACS codes (PA.II.A.K3d) from a photo or scan of an Airman Knowledge Test Report, in the browser. */
(function(){
var ROM=/^(X?(IX|IV|V?I{0,3}))$/,TW=null;
function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('load '+src))};document.head.appendChild(s)})}
function worker(base){if(TW)return TW;TW=loadScript(base+'tesseract.min.js').then(function(){return Tesseract.createWorker('eng',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',gzip:true,workerBlobURL:false})});return TW}
function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function gray(c){var x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height).data,g=new Uint8Array(c.width*c.height);for(var i=0,j=0;i<d.length;i+=4,j++)g[j]=(d[i]*299+d[i+1]*587+d[i+2]*114)/1000;return g}
/* local-mean threshold, 1 = ink */
function binar(g,w,h,bias){bias=bias||18;var win=Math.max(15,Math.round(h/2))|1,r=win>>1,I=new Float64Array((w+1)*(h+1));for(var y=0;y<h;y++){var s=0;for(var x=0;x<w;x++){s+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+s}}
 var b=new Uint8Array(w*h);for(y=0;y<h;y++){var y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);for(x=0;x<w;x++){var x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),n=(x1-x0)*(y1-y0),m=(I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0])/n;b[y*w+x]=g[y*w+x]<m-bias?1:0}}return b}
function comps(b,w,h){var seen=new Uint8Array(w*h),out=[],st=[];for(var i=0;i<w*h;i++){if(!b[i]||seen[i])continue;var x0=w,y0=h,x1=0,y1=0,a=0;st.length=0;st.push(i);seen[i]=1;while(st.length){var p=st.pop(),px=p%w,py=(p-px)/w;a++;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;var q=ny*w+nx;if(b[q]&&!seen[q]){seen[q]=1;st.push(q)}}}
  out.push({x0:x0,y0:y0,x1:x1,y1:y1,w:x1-x0+1,h:y1-y0+1,a:a})}return out}
function med(a){a=a.slice().sort(function(x,y){return x-y});return a[a.length>>1]}
function crop(src,x0,y0,x1,y1,sc){var pad=10,w=x1-x0+1,h=y1-y0+1,c=cv(Math.round((w+2*pad)*sc),Math.round((h+2*pad)*sc)),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(src,x0,y0,w,h,pad*sc,pad*sc,w*sc,h*sc);return c}
var BASEG='';
async function ocr(wk,c,psm,wl){if(c.width<8||c.height<8||c.width>1600||c.height>800||!(c.width>0))return '';try{var dd=c.getContext('2d').getImageData(0,0,c.width,c.height).data,mn=255,mxv=0;for(var z=0;z<dd.length;z+=16){var v=dd[z];if(v<mn)mn=v;if(v>mxv)mxv=v}if(mxv-mn<45)return ''}catch(e){}var w=await worker(BASEG),to,dead=false,t0=Date.now();
 try{var r=await Promise.race([(async function(){await w.setParameters({tessedit_pageseg_mode:String(psm),tessedit_char_whitelist:wl,preserve_interword_spaces:'1'});return await w.recognize(c)})(),new Promise(function(_,rej){to=setTimeout(function(){dead=true;rej(new Error('ocr timeout'))},4000)})]);return (r.data.text||'').replace(/\s+/g,'')}
 catch(e){if(dead){try{w.terminate()}catch(_){}TW=null}return ''}finally{clearTimeout(to)}}
/* read one line (canvas region) into tokens */
function lscale(box){return Math.max(1,Math.min(3,44/Math.max(1,box.y1-box.y0)))}
async function readLine1(wk,page,box,valid,pre,bias,sk,side){var pad=Math.round((box.y1-box.y0)*.35),X0=Math.max(0,box.x0-6),Y0=Math.max(0,box.y0-pad),X1=Math.min(page.width-1,box.x1+6),Y1=Math.min(page.height-1,box.y1+pad),w=X1-X0+1,h=Y1-Y0+1;
 var SC=lscale(box),lc=crop(page,X0,Y0,X1,Y1,SC),g=gray(lc),b=binar(g,lc.width,lc.height,bias),pw=lc.width,ph=lc.height;
 // text band = longest run of rows with ink
 var rows=[];for(var y=0;y<ph;y++){var n=0;for(var x=0;x<pw;x++)n+=b[y*pw+x];rows.push(n)}var mx=Math.max.apply(null,rows),th=Math.max(2,mx*.18),best=[0,-1],s=-1;for(y=0;y<=ph;y++){var on=y<ph&&rows[y]>=th;if(on&&s<0)s=y;if(!on&&s>=0){if(y-1-s>best[1]-best[0])best=[s,y-1];s=-1}}
 var by0=Math.max(0,best[0]-Math.round(ph*.1)),by1=Math.min(ph-1,best[1]+Math.round(ph*.1));
 var all=comps(b,pw,ph).filter(function(c){return c.a>=3&&c.y1>=by0&&c.y0<=by1});if(all.length<8)return[];
 var hs=all.map(function(c){return c.h}),mxh=hs.slice().sort(function(a,b){return a-b})[Math.floor(hs.length*.9)],cap=med(all.filter(function(c){return c.h>=.7*mxh}).map(function(c){return c.h}));
 all=all.filter(function(c){return c.h>=.1*cap||c.w>=.1*cap}).sort(function(a,b){return a.x0-b.x0});
 var toks=[],t=[];all.forEach(function(c,i){if(i&&c.x0-all[i-1].x1>.95*cap){toks.push(t);t=[]}t.push(c)});if(t.length)toks.push(t);
 var out=[];
 for(var ti=0;ti<toks.length;ti++){var tk=toks[ti];if(tk.length<7)continue;var tx=tk[0].x0;
  var tk2=[];tk.forEach(function(c){if(c.h>=.7*cap&&c.w>sk*cap){var gw=Math.round(.88*cap);if(side==='l'){tk2.push({x0:c.x0,y0:c.y1-3,x1:c.x0+3,y1:c.y1,w:4,h:4,a:12});tk2.push({x0:c.x0+5,y0:c.y0,x1:c.x1,y1:c.y1,w:c.w-5,h:c.h,a:c.a})}else{tk2.push({x0:c.x0,y0:c.y0,x1:c.x0+gw-1,y1:c.y1,w:gw,h:c.h,a:c.a});tk2.push({x0:c.x1-3,y0:c.y1-3,x1:c.x1,y1:c.y1,w:4,h:4,a:12})}}else tk2.push(c)});tk=tk2;
  var fields=[[]];tk.forEach(function(c){var dot=c.h<.35*cap&&c.w<.4*cap;if(dot){fields.push([])}else fields[fields.length-1].push(c)});
  while(fields.length>4&&!fields[fields.length-1].length)fields.pop();
  var raw='';
  if(fields.length!==4||fields[0].length!==2||!fields[1].length||!fields[2].length||!fields[3].length){out.push({x:tx,code:null,raw:'?',dbg:tk.map(function(c){return c.x0+':'+c.w+'x'+c.h}).join(' ')+' || '+fields.map(function(f){return f.map(function(c){return c.w+'x'+c.h}).join(',')}).join(' / ')+' cap'+cap});continue}
  var bb=function(f){var x0=1e9,y0=1e9,x1=0,y1=0;f.forEach(function(c){x0=Math.min(x0,c.x0);y0=Math.min(y0,c.y0);x1=Math.max(x1,c.x1);y1=Math.max(y1,c.y1)});return[x0,y0,x1,y1]};
  // roman
  var rom='';for(var k=0;k<fields[1].length;k++){var c=fields[1][k];if(c.h>=.75*cap&&c.w<=.3*cap)rom+='I';else{var cc=crop(lc,c.x0,c.y0,c.x1,c.y1,4/SC);var r1=await ocr(wk,cc,10,'VX');rom+=(r1||'?')[0]}}
  var TRY=[[4,10],[6,10],[3,8],[6,8],[8,10]];
  var f2=bb(fields[2]),task='?';
  for(var q=0;q<TRY.length&&task==='?';q++){var tv=(await ocr(wk,crop(lc,f2[0],f2[1],f2[2],f2[3],TRY[q][0]/SC),TRY[q][1],'ABCDEFGHJKL'))[0];if(tv&&/^[A-L]$/.test(tv)&&(!rom||valid(rom,tv)))task=tv}
  if(task==='?'){var tv2=(await ocr(wk,crop(lc,f2[0],f2[1],f2[2],f2[3],4/SC),10,'ABCDEFGHJKL'))[0];if(tv2)task=tv2}
  var f3=bb(fields[3]),tail='',m=null;f3[2]=Math.min(toks[ti+1]?toks[ti+1][0].x0-2:pw-1,f3[2]+Math.round(.9*cap));
  for(q=0;q<TRY.length&&!m;q++){tail=await ocr(wk,crop(lc,f3[0],f3[1],f3[2],f3[3],TRY[q][0]/SC),TRY[q][1]===10?7:TRY[q][1],'KRS0123456789abcdefgh');m=tail.match(/^([KRS])(\d{1,2})([a-h])?$/)}
  var code=(ROM.test(rom)&&rom&&/^[A-L]$/.test(task)&&m)?pre+'.'+rom+'.'+task+'.'+m[1]+m[2]+(m[3]||''):null;
  out.push({x:tx,code:code,raw:pre+'.'+rom+'.'+task+'.'+tail,ok:!!(code&&valid(rom,task))})}
 return {codes:out,strip:crop(lc,0,Math.max(0,by0),pw-1,by1,2/SC)}}
async function readLine(wk,page,box,valid,pre){pre=pre||'PA';
 var combos=[[18,1.12,'r'],[18,1.0,'r'],[18,0.95,'l'],[10,1.0,'r'],[10,0.95,'l'],[6,1.0,'r'],[6,0.95,'l']],best=[],strip=null;
 var tb=Date.now();for(var i=0;i<combos.length;i++){if(i&&Date.now()-tb>9000)break;var t0=Date.now();var o=await readLine1(wk,page,box,valid,pre,combos[i][0],combos[i][1],combos[i][2]);if(!o||!o.codes)continue;if(!strip)strip=o.strip;
  o.codes.forEach(function(c){var j=-1;for(var k=0;k<best.length;k++)if(Math.abs(best[k].x-c.x)<30*lscale(box)){j=k;break}
   if(j<0)best.push(c);else{var a=best[j],sc=function(z){return z.ok?2:(z.code?1:0)};if(sc(c)>sc(a))best[j]=c}});
  if(best.length&&best.every(function(c){return c.ok}))break}
 best.sort(function(a,b){return a.x-b.x});return {codes:best,strip:strip}}
async function read(page,opt){var T0=Date.now(),base=opt.base;BASEG=base;var wk=await worker(base);
 // find candidate lines with a full-page pass
 var sc=Math.min(1,2200/page.width),pc=page;if(sc<1){pc=cv(Math.round(page.width*sc),Math.round(page.height*sc));pc.getContext('2d').drawImage(page,0,0,pc.width,pc.height)}
 await wk.setParameters({tessedit_pageseg_mode:'6',tessedit_char_whitelist:'',preserve_interword_spaces:'1'});
 var r=await wk.recognize(pc);var lines=(r.data.lines||[]).filter(function(l){var t=l.text.replace(/\s+/g,'');return /(PA|IR)[.,]?[IVXLl1|!]/.test(t)&&!/Pilot|Private|PAR\)|IRA\)/.test(t)&&t.length>8});
 var res=[],strips=[];
 for(var i=0;i<lines.length;i++){var bx=lines[i].bbox,box={x0:Math.round(bx.x0/sc),y0:Math.round(bx.y0/sc),x1:Math.round(bx.x1/sc),y1:Math.round(bx.y1/sc)};var o=await readLine(wk,page,box,opt.valid,/IR[.,]?[IVXLl1|!]/.test(lines[i].text.replace(/\s+/g,''))&&!/PA[.,]?[IVX]/.test(lines[i].text.replace(/\s+/g,''))?'IR':'PA');if(o&&o.codes){res=res.concat(o.codes);strips.push(o.strip)}}
 return {codes:res,strips:strips,lines:lines.length}}
window.ACSOCR={read:read,ROM:ROM};
})();
