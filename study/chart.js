/* Chart viewer with a plotter. Works in chart pixels; s = pixels per nautical mile on that chart. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg',MEM={key:null,v:null};
var css='.cv{margin:10px 0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card)}'
+'.cvb{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-bottom:1px solid var(--line)}'
+'.cvb button,.cvb a{font-family:inherit;font-size:14px;font-weight:600;line-height:1;min-height:44px;min-width:44px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}'
+'.cvb button[aria-pressed=true]{background:var(--btn);color:var(--btnink);border-color:var(--btn)}'
+'.cvp{position:relative;height:min(68vh,760px);overflow:hidden;touch-action:none;background:#cfd6de;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'
+'.cvs{position:absolute;left:0;top:0;transform-origin:0 0}.cvs img{display:block;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;pointer-events:none;width:100%;height:100%}'
+'.cvs svg{position:absolute;left:0;top:0;overflow:visible}.cvh{padding:8px 12px;font-size:14px;color:var(--mut)}.cvh summary{cursor:pointer;font-weight:600;min-height:28px}.cvh ol{margin:6px 0;padding-left:20px}'
+'@media(max-width:600px){.cvb{gap:5px;padding:6px}.cvb button{padding:6px 9px;font-size:13px;min-height:42px;min-width:40px}.cvp{height:56vh}}'
+'.cvq{display:none;padding:10px 12px 0;font-weight:600;font-size:15px;line-height:1.35}'
+'.cv.full{position:fixed;inset:0;z-index:200;margin:0;border:0;border-radius:0;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}.cv.full .cvp{flex:1;height:auto;min-height:0}.cv.full .cvh{display:none}.cv.full .cvq{display:block}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(n,a,p,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e}
function norm(a){a=((a+90)%180+180)%180-90;return a}
function drawPlotter(g,s,unit){
 g.textContent='';var R=300,u=unit==='SM'?s/1.15078:s,n=unit==='SM'?56:50,len=n*u/2,i;
 el('path',{d:'M'+(-R)+' 0A'+R+' '+R+' 0 0 1 '+R+' 0Z',fill:'#fff','fill-opacity':.22},g);
 el('path',{d:'M'+(-R)+' 0A'+R+' '+R+' 0 0 1 '+R+' 0H'+(R-74)+'A'+(R-74)+' '+(R-74)+' 0 0 0 '+(74-R)+' 0Z',fill:'#fffdf2','fill-opacity':.66,stroke:'#111','stroke-width':1.5},g);
 el('rect',{x:-len-22,y:-46,width:2*len+44,height:46,fill:'#fffdf2','fill-opacity':.72,stroke:'#111','stroke-width':1.5},g);
 for(i=0;i<=180;i++){var a=i*Math.PI/180,c=Math.cos(a),d=-Math.sin(a),l=i%10===0?20:i%5===0?14:8;
  el('line',{x1:R*c,y1:R*d,x2:(R-l)*c,y2:(R-l)*d,stroke:'#111','stroke-width':i%10===0?2:1},g);
  if(i%10===0&&i>=10&&i<=170){
   el('text',{x:(R-32)*c,y:(R-32)*d,'font-size':19,'font-weight':700,fill:'#0b3d91','text-anchor':'middle','dominant-baseline':'central',transform:'rotate('+(90-i)+' '+(R-32)*c+' '+(R-32)*d+')'},g,('00'+i).slice(-3));
   el('text',{x:(R-56)*c,y:(R-56)*d,'font-size':17,'font-weight':700,fill:'#b3261e','text-anchor':'middle','dominant-baseline':'central',transform:'rotate('+(90-i)+' '+(R-56)*c+' '+(R-56)*d+')'},g,String(i+180))}}
 for(i=0;i<=n;i++){var x=-len+i*u,h=i%10===0?24:i%5===0?18:11;el('line',{x1:x,y1:0,x2:x,y2:-h,stroke:'#111','stroke-width':i%5===0?2:1.2},g);
  if(i%5===0&&i!==n/2)el('text',{x:x,y:-28,'font-size':16,'font-weight':700,fill:'#111','text-anchor':'middle'},g,i)}
 el('text',{x:-len+2.5*u,y:-27,'font-size':15,'font-weight':700,fill:'#111','text-anchor':'middle'},g,unit);
 el('text',{x:112,y:-70,'font-size':20,'font-weight':700,fill:'#0b3d91','text-anchor':'middle'},g,'blue scale \u2192');
 el('text',{x:-112,y:-70,'font-size':20,'font-weight':700,fill:'#b3261e','text-anchor':'middle'},g,'\u2190 red scale');
 el('line',{x1:0,y1:-46,x2:0,y2:-R+74,stroke:'#111','stroke-width':1,'stroke-dasharray':'4 6',opacity:.45},g);
 el('circle',{cx:0,cy:0,r:11,fill:'#fff','fill-opacity':.25,stroke:'#b3261e','stroke-width':2.5},g);
 el('path',{d:'M-11 0H11M0 -11V11',stroke:'#b3261e','stroke-width':1.2},g);
 var k=el('g',{'data-h':'rot',style:'cursor:grab'},g);el('line',{x1:0,y1:-R,x2:0,y2:-R-26,stroke:'#111','stroke-width':3},k);el('circle',{cx:0,cy:-R-58,r:34,fill:'#ee9232',stroke:'#111','stroke-width':2},k);el('text',{x:0,y:-R-56,'font-size':36,'font-weight':700,'text-anchor':'middle','dominant-baseline':'central',fill:'#111'},k,'\u21bb');
}
function mount(host,c,key,qtext){
 var fresh=MEM.key!==key;if(fresh)MEM={key:key,v:{z:0,x:0,y:0,plot:true,line:false,unit:'NM',px:c.w/2,py:c.h/2,pa:0,A:[c.w*.35,c.h*.55],B:[c.w*.65,c.h*.45],full:false}};
 var V=MEM.v,box=document.createElement('div');box.className='cv'+(V.full?' full':'');
 box.innerHTML='<div class="cvq"></div><div class="cvb" role="toolbar" aria-label="Chart tools"><button type="button" data-a="plot">Plotter</button><button type="button" data-a="line">Course line</button><button type="button" data-a="unit"></button><button type="button" data-a="ccw" aria-label="Rotate plotter 1 degree left">\u21ba 1\u00b0</button><button type="button" data-a="cw" aria-label="Rotate plotter 1 degree right">\u21bb 1\u00b0</button><button type="button" data-a="out" aria-label="Zoom out">\u2212</button><button type="button" data-a="in" aria-label="Zoom in">+</button><button type="button" data-a="fit">Fit</button><button type="button" data-a="here">Plotter here</button><button type="button" data-a="full"></button></div>'
 +'<div class="cvp" tabindex="0" aria-label="Sectional chart. Drag to move, pinch or scroll to zoom. Arrow keys move the plotter."><div class="cvs"><img alt="" draggable="false"></div></div>'
 +'<details class="cvh"><summary>How to use the plotter</summary><ol><li>Tap <b>Course line</b> and drag the two rings onto the airports.</li><li>Drag the plotter so its bottom edge lies on the line. Use the orange knob or the 1\u00b0 buttons to turn it.</li><li>True course: slide it along the line until the red hole is over a meridian (a north-south line with tick marks). Read the scale where that meridian crosses it. Flying right, use blue. Flying left, use red.</li><li>Distance: slide the plotter so 0 is on the first airport and read the edge at the second.</li></ol></details>';
 host.appendChild(box);box.querySelector('.cvq').textContent=qtext||'';
 var P=box.querySelector('.cvp'),S=box.querySelector('.cvs'),im=box.querySelector('img');im.src='figs/'+c.f;im.alt='Sectional chart excerpt from the FAA testing supplement';
 S.style.width=c.w+'px';S.style.height=c.h+'px';
 var svg=el('svg',{width:c.w,height:c.h,viewBox:'0 0 '+c.w+' '+c.h},S),gl=el('g',{},svg),gp=el('g',{},svg);
 var ln0=el('line',{stroke:'#fff','stroke-width':6,opacity:.8},gl),ln=el('line',{stroke:'#d0021b','stroke-width':2.5},gl),pins=['A','B'].map(function(k){var g=el('g',{'data-h':k,style:'cursor:move'},gl);el('circle',{r:46,fill:'#d0021b','fill-opacity':.08,stroke:'#d0021b','stroke-width':3.5},g);el('path',{d:'M-46 0H-8M8 0H46M0 -46V-8M0 8V46',stroke:'#d0021b','stroke-width':2},g);el('circle',{r:2.5,fill:'#d0021b'},g);return g});
 function fitZ(){return Math.min(P.clientWidth/c.w,P.clientHeight/c.h)}
 function fit(){V.z=fitZ();V.x=(P.clientWidth-c.w*V.z)/2;V.y=(P.clientHeight-c.h*V.z)/2}
 function clamp(){var m=60;V.x=Math.min(P.clientWidth-m,Math.max(m-c.w*V.z,V.x));V.y=Math.min(P.clientHeight-m,Math.max(m-c.h*V.z,V.y))}
 function paint(){clamp();S.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.z+')';
  gp.style.display=V.plot?'':'none';gl.style.display=V.line?'':'none';gp.setAttribute('transform','translate('+V.px+' '+V.py+') rotate('+V.pa+')');
  [ln0,ln].forEach(function(l){l.setAttribute('x1',V.A[0]);l.setAttribute('y1',V.A[1]);l.setAttribute('x2',V.B[0]);l.setAttribute('y2',V.B[1])});
  pins[0].setAttribute('transform','translate('+V.A+')');pins[1].setAttribute('transform','translate('+V.B+')');
  b('plot').setAttribute('aria-pressed',V.plot);b('line').setAttribute('aria-pressed',V.line);b('unit').textContent=V.unit==='NM'?'Scale: NM':'Scale: SM';b('full').textContent=V.full?'Close':'Full screen'}
 function b(a){return box.querySelector('[data-a='+a+']')}
 function zoom(f,cx,cy){var z=Math.min(3,Math.max(fitZ()*.9,V.z*f));f=z/V.z;V.x=cx-(cx-V.x)*f;V.y=cy-(cy-V.y)*f;V.z=z;paint()}
 function mid(){return [(P.clientWidth/2-V.x)/V.z,(P.clientHeight/2-V.y)/V.z]}
 drawPlotter(gp,c.s,V.unit);
 box.querySelector('.cvb').onclick=function(e){var t=e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a'),m;
  if(a==='plot')V.plot=!V.plot;else if(a==='line'){V.line=!V.line;if(V.line&&!V.lset){V.lset=1;m=mid();var w=Math.min(300,P.clientWidth*.3/V.z);V.A=[m[0]-w,m[1]+w*.3];V.B=[m[0]+w,m[1]-w*.3]}}
  else if(a==='unit'){V.unit=V.unit==='NM'?'SM':'NM';drawPlotter(gp,c.s,V.unit)}else if(a==='cw')V.pa=norm(V.pa+1);else if(a==='ccw')V.pa=norm(V.pa-1);
  else if(a==='in')return zoom(1.35,P.clientWidth/2,P.clientHeight/2);else if(a==='out')return zoom(1/1.35,P.clientWidth/2,P.clientHeight/2);else if(a==='fit')fit();
  else if(a==='here'){m=mid();V.px=m[0];V.py=m[1];V.plot=true}
  else if(a==='full'){m=mid();V.full=!V.full;box.classList.toggle('full',V.full);document.body.style.overflow=V.full?'hidden':'';V.x=P.clientWidth/2-m[0]*V.z;V.y=P.clientHeight/2-m[1]*V.z}
  paint()};
 var pt={},act=null;
 function loc(e){var r=P.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 P.addEventListener('pointerdown',function(e){var l=loc(e);pt[e.pointerId]=l;try{P.setPointerCapture(e.pointerId)}catch(_){ }
  var ids=Object.keys(pt);if(ids.length===2){var p=pt[ids[0]],q=pt[ids[1]];act={t:'pinch',d:Math.hypot(p[0]-q[0],p[1]-q[1]),m:[(p[0]+q[0])/2,(p[1]+q[1])/2]};return}
  if(ids.length>2)return;
  var h=e.target.closest&&e.target.closest('[data-h]');
  act=h?{t:h.getAttribute('data-h')}:(gp.contains(e.target)?{t:'plot'}:{t:'pan'});act.l=l;e.preventDefault();P.focus({preventScroll:true})});
 P.addEventListener('pointermove',function(e){if(!pt[e.pointerId]||!act)return;var l=loc(e);pt[e.pointerId]=l;
  if(act.t==='pinch'){var i=Object.keys(pt);if(i.length<2)return;var p=pt[i[0]],q=pt[i[1]],d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];V.x+=m[0]-act.m[0];V.y+=m[1]-act.m[1];act.m=m;var f=d/act.d;act.d=d;return zoom(f,m[0],m[1])}
  var dx=l[0]-act.l[0],dy=l[1]-act.l[1];act.l=l;
  if(act.t==='pan'){V.x+=dx;V.y+=dy}else if(act.t==='plot'){V.px+=dx/V.z;V.py+=dy/V.z}
  else if(act.t==='rot'){var cx=V.x+V.px*V.z,cy=V.y+V.py*V.z;V.pa=Math.max(-90,Math.min(90,Math.atan2(l[0]-cx,cy-l[1])*180/Math.PI))}
  else{V[act.t][0]+=dx/V.z;V[act.t][1]+=dy/V.z}
  paint()});
 function up(e){delete pt[e.pointerId];act=null}
 P.addEventListener('pointerup',up);P.addEventListener('pointercancel',up);
 P.addEventListener('wheel',function(e){e.preventDefault();var l=loc(e);zoom(Math.exp(-e.deltaY*.0015),l[0],l[1])},{passive:false});
 P.addEventListener('keydown',function(e){var k={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(!k)return;V.px+=k[0];V.py+=k[1];paint();e.preventDefault();e.stopPropagation()});
 if(!V.z){fit();V.z=Math.max(V.z,.4,Math.min(.62,P.clientWidth/c.w));V.x=(P.clientWidth-c.w*V.z)/2;V.y=(P.clientHeight-c.h*V.z)/2;if(V.z*c.h<P.clientHeight)V.y=0}
 document.body.style.overflow=V.full?'hidden':'';paint();
}
window.AGChart={mount:mount,unlock:function(){document.body.style.overflow=''},state:function(){return MEM.v}};
})();
