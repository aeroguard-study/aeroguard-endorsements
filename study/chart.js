/* Chart viewer with a plotter. Works in chart pixels; s = pixels per nautical mile on that chart. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg',MEM={key:null,v:null},NOMAP=false;
var css='.cv{margin:10px 0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card)}'
+'.cvb{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-bottom:1px solid var(--line)}'
+'.cvb button,.cvb a{touch-action:manipulation;font-family:inherit;font-size:14px;font-weight:600;line-height:1;min-height:44px;min-width:44px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}'
+'.cvb button[aria-pressed=true]{background:var(--btn);color:var(--btnink);border-color:var(--btn)}'
+'.cvp{position:relative;height:min(68vh,760px);overflow:hidden;touch-action:none;background:#cfd6de;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'
+'.cvs{position:absolute;left:0;top:0;transform-origin:0 0}.cvs img{display:block;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;pointer-events:none;width:100%;height:100%}'
+'.cvs svg{position:absolute;left:0;top:0;overflow:visible}.cvh{padding:8px 12px;font-size:14px;color:var(--mut)}.cvh summary{cursor:pointer;font-weight:600;min-height:28px}.cvh ol{margin:6px 0;padding-left:20px}'
+'@media(max-width:600px){.cvb{gap:5px;padding:6px}.cvb button{padding:6px 9px;font-size:13px;min-height:42px;min-width:40px}.cvp{height:56vh}}'
+'.cvm{position:absolute;left:10px;bottom:10px;border:2px solid #16181c;border-radius:6px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.35);touch-action:none;cursor:pointer;background:#fff}.cvm img{display:block;width:100%;height:100%;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;pointer-events:none}.cvm i{position:absolute;border:2.5px solid #d0021b;background:rgba(208,2,27,.14);box-sizing:border-box;pointer-events:none}.cvm.off{display:none}'
+'.cvq{display:none;padding:10px 12px 0;font-weight:600;font-size:15px;line-height:1.35}'
+'.cv.full{position:fixed;inset:0;z-index:200;margin:0;border:0;border-radius:0;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}.cv.full .cvp{flex:1;height:auto;min-height:0}.cv.full .cvh{display:none}.cv.full .cvq{display:block}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(n,a,p,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;if(p)p.appendChild(e);return e}
function norm(a){return ((a+180)%360+360)%360-180}
function drawPlotter(g,s){
 g.textContent='';var R=300,H=132,sm=s/1.15078,len=25*s,i,K='#16181c',D=Math.PI/180;
 function pol(r,a){return [(r*Math.cos(a*D)).toFixed(2),(-r*Math.sin(a*D)).toFixed(2)]}
 function ring(r1,r2,a1,a2,o){var p=pol(r1,a1),q=pol(r1,a2),u=pol(r2,a2),v=pol(r2,a1);el('path',{d:'M'+p+'A'+r1+' '+r1+' 0 0 0 '+q+'L'+u+'A'+r2+' '+r2+' 0 0 1 '+v+'Z',fill:'#fff','fill-opacity':o},g)}
 function arc(r,a1,a2,w){el('path',{d:'M'+pol(r,a1)+'A'+r+' '+r+' 0 0 0 '+pol(r,a2),fill:'none',stroke:K,'stroke-width':w||1},g)}
 function rad(r1,r2,a,w,o){var p=pol(r1,a),q=pol(r2,a);el('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:K,'stroke-width':w,opacity:o||1},g)}
 function num(r,a,t,z){var p=pol(r,a);el('text',{x:p[0],y:p[1],'font-size':z,'font-weight':600,fill:K,'text-anchor':'middle','dominant-baseline':'central',transform:'rotate('+(90-a)+' '+p+')'},g,t)}
 function txt(x,y,t,z,o){el('text',{x:x,y:y,'font-size':z,'font-weight':600,fill:K,'text-anchor':'middle','letter-spacing':o||0},g,t)}
 function three(n){return ('00'+((n+360)%360||360)).slice(-3)}
 // clear plastic body
 el('path',{d:'M'+(-R)+' 0A'+R+' '+R+' 0 0 1 '+R+' 0Z',fill:'#eaf4fb','fill-opacity':.2},g);
 el('rect',{x:-len-26,y:0,width:2*len+52,height:H,rx:3,fill:'#eaf4fb','fill-opacity':.24},g);
 // main protractor: two white rings
 ring(R,R-44,0,180,.84);ring(R-52,R-82,0,180,.84);arc(R,0,180,1.6);arc(R-44,0,180,1);arc(R-52,0,180,1);arc(R-82,0,180,1);
 for(i=0;i<=180;i++)rad(R,R-(i%10===0?20:i%5===0?16:10),i,i%5===0?1.7:1);
 for(i=0;i<=180;i+=10){rad(R-82,i%30===0?17:60,i,i%30===0?1.3:.9,.72);if(i>0&&i<180){num(R-32,i,three(i),16);num(R-67,i,three(i+180),15.5)}}
 // direction arrows on each ring
 [25,65,115,155].forEach(function(a){num(R-32,a,'\u2192',15);num(R-67,a,'\u2190',15)});
 // inner scale for courses near north and south, read at a parallel of latitude
 ring(206,134,50,130,.84);arc(206,50,130,1);arc(170,50,130,1);arc(134,50,130,1);
 for(i=50;i<=130;i++){rad(170,170+(i%10===0?12:i%5===0?9:6),i,i%5===0?1.2:.7);rad(170,170-(i%10===0?12:i%5===0?9:6),i,i%5===0?1.2:.7)}
 for(i=60;i<=120;i+=10){num(194,i,three(i+90),14);num(147,i,three(i-90),12.5)}
 // rulers: NM from the hole on the top edge, statute and nautical on the lower white band
 el('rect',{x:-len-26,y:0,width:2*len+52,height:34,fill:'#fff','fill-opacity':.9},g);
 el('rect',{x:-len-26,y:62,width:2*len+52,height:70,fill:'#fff','fill-opacity':.9},g);
 el('line',{x1:-len-26,y1:48,x2:len+26,y2:48,stroke:K,'stroke-width':1.1,'stroke-dasharray':'12 6'},g);
 el('line',{x1:-len-26,y1:97,x2:len+26,y2:97,stroke:K,'stroke-width':.7,'stroke-dasharray':'8 5',opacity:.7},g);
 function tick(x,y,dir,k){el('line',{x1:x,y1:y,x2:x,y2:y+dir*(k%10===0?17:k%5===0?14:9),stroke:K,'stroke-width':k%5===0?1.8:1.1},g)}
 for(i=-25;i<=25;i++){tick(i*s,0,1,i);if(i%5===0&&i)txt(i*s,30,Math.abs(i),15)}
 for(i=0;i<=50;i++){tick(-len+i*s,H,-1,i);if(i%5===0)txt(-len+i*s,H-19,i,16)}
 for(i=0;i*sm<=2*len;i++){tick(-len+i*sm,62,1,i);if(i%5===0)txt(-len+i*sm,91,i,14)}
 txt(-len+2.5*s,H-20,'NAUT',13);txt(-len+2.5*sm,91,'STAT',12);
 txt(-len*.62,58,'SECTIONAL  1:500,000',12,1);txt(len*.62,58,'SECTIONAL  1:500,000',12,1);
 // outline of the plastic
 el('path',{d:'M'+(-R)+' 0A'+R+' '+R+' 0 0 1 '+R+' 0H'+(len+26)+'V'+H+'H'+(-len-26)+'V0Z',fill:'none',stroke:K,'stroke-width':1.6},g);
 // center hole
 el('circle',{cx:0,cy:0,r:15,fill:'#fff','fill-opacity':.55,stroke:K,'stroke-width':1},g);el('circle',{cx:0,cy:0,r:8,fill:'#fff','fill-opacity':.35,stroke:'#c8102e','stroke-width':2.4},g);el('path',{d:'M-8 0H8M0 -8V8',stroke:'#c8102e','stroke-width':1},g);
 var k=el('g',{'data-h':'rot',style:'cursor:grab'},g);el('circle',{cx:0,cy:-R-56,r:72,fill:'#000','fill-opacity':0,'pointer-events':'all'},k);el('circle',{cx:0,cy:-R-42,r:30,fill:'#ee9232','fill-opacity':.95,stroke:K,'stroke-width':1.5},k);el('text',{x:0,y:-R-40,'font-size':32,'font-weight':700,'text-anchor':'middle','dominant-baseline':'central',fill:K},k,'\u21bb');
}
function mount(host,c,key,qtext){
 var fresh=MEM.key!==key;if(fresh)MEM={key:key,v:{z:0,x:0,y:0,plot:true,line:false,unit:'NM',px:c.w/2,py:c.h/2,pa:0,A:[c.w*.35,c.h*.55],B:[c.w*.65,c.h*.45],full:false}};
 var V=MEM.v,box=document.createElement('div');box.className='cv'+(V.full?' full':'');
 box.innerHTML='<div class="cvq"></div><div class="cvb" role="toolbar" aria-label="Chart tools"><button type="button" data-a="plot">Plotter</button><button type="button" data-a="line">Course line</button><button type="button" data-a="ccw" aria-label="Rotate plotter 1 degree left">\u21ba 1\u00b0</button><button type="button" data-a="cw" aria-label="Rotate plotter 1 degree right">\u21bb 1\u00b0</button><button type="button" data-a="out" aria-label="Zoom out">\u2212</button><button type="button" data-a="in" aria-label="Zoom in">+</button><button type="button" data-a="fit">Whole chart</button><button type="button" data-a="here">Plotter here</button><button type="button" data-a="map">Small map</button><button type="button" data-a="full"></button></div>'
 +'<div class="cvp" tabindex="0" aria-label="Sectional chart. Drag or scroll to move. Pinch, hold Ctrl and scroll, or use the plus and minus buttons to zoom. Arrow keys move the plotter."><div class="cvs"><img alt="" draggable="false"></div><div class="cvm" title="Small map. The red box is the part you see. Tap to jump."><img alt="" draggable="false"><i></i></div></div>'
 +'<details class="cvh"><summary>How to use the plotter</summary><ol><li>Move the chart by dragging it or scrolling. Zoom with + and \u2212, a pinch, or Ctrl and scroll. The small map in the corner shows where you are. Tap it to jump.</li><li>Tap <b>Course line</b> and drag the two rings onto the airports.</li><li>Drag the plotter so its bottom edge lies along the line. Use the orange knob to turn it all the way around, or the 1\u00b0 buttons for small steps.</li><li>True course: keep the edge on the line and slide the plotter until the red center hole is over a meridian (a north-south line with tick marks). Read the ring where that meridian crosses it. Flying to the right, use the outer ring (\u2192). Flying to the left, use the ring just inside it (\u2190). If the plotter is upside down, the arrows are reversed, so pick the number that fits your direction.</li><li>Courses near north or south: put the hole over a parallel (an east-west line) instead and read the small inner scale. Pick the number that fits your direction.</li><li>Distance: put the 0 at the left end of the NAUT scale on the first airport and read the bottom edge at the second. STAT is statute miles.</li></ol></details>';
 host.appendChild(box);box.querySelector('.cvq').textContent=qtext||'';
 var P=box.querySelector('.cvp'),S=box.querySelector('.cvs'),im=box.querySelector('img');im.src='figs/'+c.f;var MM=box.querySelector('.cvm'),mi=MM.querySelector('i');MM.querySelector('img').src='figs/'+c.f;im.alt='Sectional chart excerpt from the FAA testing supplement';
 S.style.width=c.w+'px';S.style.height=c.h+'px';
 var svg=el('svg',{width:c.w,height:c.h,viewBox:'0 0 '+c.w+' '+c.h},S),gp=el('g',{},svg),gl=el('g',{},svg);
 var ln0=el('line',{stroke:'#fff','stroke-width':6,opacity:.8,'pointer-events':'none'},gl),ln=el('line',{stroke:'#d0021b','stroke-width':2.5,'pointer-events':'none'},gl),pins=['A','B'].map(function(k){var g=el('g',{'data-h':k,style:'cursor:move'},gl);el('circle',{r:46,fill:'#d0021b','fill-opacity':.08,stroke:'#d0021b','stroke-width':3.5},g);el('path',{d:'M-46 0H-8M8 0H46M0 -46V-8M0 8V46',stroke:'#d0021b','stroke-width':2},g);el('circle',{r:2.5,fill:'#d0021b'},g);return g});
 function fitZ(){return Math.min(P.clientWidth/c.w,P.clientHeight/c.h)}
 function fit(){V.z=fitZ();V.x=(P.clientWidth-c.w*V.z)/2;V.y=(P.clientHeight-c.h*V.z)/2}
 function lim(v,view,size){var m=24;return size<=view?(view-size)/2:Math.min(m,Math.max(view-size-m,v))}
 function clamp(){V.x=lim(V.x,P.clientWidth,c.w*V.z);V.y=lim(V.y,P.clientHeight,c.h*V.z)}
 function mini(){var W=P.clientWidth,H=P.clientHeight,k=Math.min((W<600?84:130)/c.w,(W<600?104:160)/c.h),x0=Math.max(0,-V.x/V.z),y0=Math.max(0,-V.y/V.z),x1=Math.min(c.w,(W-V.x)/V.z),y1=Math.min(c.h,(H-V.y)/V.z);MM.style.width=c.w*k+'px';MM.style.height=c.h*k+'px';mi.style.cssText='left:'+x0*k+'px;top:'+y0*k+'px;width:'+(x1-x0)*k+'px;height:'+(y1-y0)*k+'px';MM.className='cvm'+(NOMAP||(x1-x0)*(y1-y0)>.97*c.w*c.h?' off':'');return k}
 function paint(){clamp();mini();S.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.z+')';
  gp.style.display=V.plot?'':'none';gl.style.display=V.line?'':'none';gp.setAttribute('transform','translate('+V.px+' '+V.py+') rotate('+V.pa+')');
  [ln0,ln].forEach(function(l){l.setAttribute('x1',V.A[0]);l.setAttribute('y1',V.A[1]);l.setAttribute('x2',V.B[0]);l.setAttribute('y2',V.B[1])});
  pins[0].setAttribute('transform','translate('+V.A+')');pins[1].setAttribute('transform','translate('+V.B+')');
  b('plot').setAttribute('aria-pressed',V.plot);b('line').setAttribute('aria-pressed',V.line);b('map').setAttribute('aria-pressed',!NOMAP);b('full').textContent=V.full?'Close':'Full screen'}
 function b(a){return box.querySelector('[data-a='+a+']')}
 function zoom(f,cx,cy){var z=Math.min(3,Math.max(fitZ(),V.z*f));f=z/V.z;V.x=cx-(cx-V.x)*f;V.y=cy-(cy-V.y)*f;V.z=z;paint()}
 function mid(){return [(P.clientWidth/2-V.x)/V.z,(P.clientHeight/2-V.y)/V.z]}
 drawPlotter(gp,c.s);
 box.querySelector('.cvb').onclick=function(e){var t=e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a'),m;
  if(a==='plot')V.plot=!V.plot;else if(a==='map')NOMAP=!NOMAP;else if(a==='line'){V.line=!V.line;if(V.line&&!V.lset){V.lset=1;m=mid();var w=Math.min(300,P.clientWidth*.3/V.z);V.A=[m[0]-w,m[1]+w*.3];V.B=[m[0]+w,m[1]-w*.3]}}
  else if(a==='cw')V.pa=norm(V.pa+1);else if(a==='ccw')V.pa=norm(V.pa-1);
  else if(a==='in')return zoom(1.35,P.clientWidth/2,P.clientHeight/2);else if(a==='out')return zoom(1/1.35,P.clientWidth/2,P.clientHeight/2);else if(a==='fit')fit();
  else if(a==='here'){m=mid();V.px=m[0];V.py=m[1];V.plot=true}
  else if(a==='full'){m=mid();V.full=!V.full;box.classList.toggle('full',V.full);document.body.style.overflow=V.full?'hidden':'';V.x=P.clientWidth/2-m[0]*V.z;V.y=P.clientHeight/2-m[1]*V.z}
  paint()};
 var pt={},act=null;
 function ang(l){return Math.atan2(l[0]-V.x-V.px*V.z,V.y+V.py*V.z-l[1])*180/Math.PI}
 function loc(e){var r=P.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 P.addEventListener('pointerdown',function(e){var l=loc(e);pt[e.pointerId]=l;try{P.setPointerCapture(e.pointerId)}catch(_){ }
  var ids=Object.keys(pt);if(ids.length===2){var p=pt[ids[0]],q=pt[ids[1]];act={t:'pinch',d:Math.hypot(p[0]-q[0],p[1]-q[1]),m:[(p[0]+q[0])/2,(p[1]+q[1])/2]};return}
  if(ids.length>2)return;
  var h=e.target.closest&&e.target.closest('[data-h]');
  act=h?{t:h.getAttribute('data-h')}:(gp.contains(e.target)?{t:'plot'}:{t:'pan'});act.l=l;if(act.t==='rot')act.o=ang(l)-V.pa;e.preventDefault();P.focus({preventScroll:true})});
 P.addEventListener('pointermove',function(e){if(!pt[e.pointerId]||!act)return;var l=loc(e);pt[e.pointerId]=l;
  if(act.t==='pinch'){var i=Object.keys(pt);if(i.length<2)return;var p=pt[i[0]],q=pt[i[1]],d=Math.hypot(p[0]-q[0],p[1]-q[1]),m=[(p[0]+q[0])/2,(p[1]+q[1])/2];V.x+=m[0]-act.m[0];V.y+=m[1]-act.m[1];act.m=m;var f=d/act.d;act.d=d;return zoom(f,m[0],m[1])}
  var dx=l[0]-act.l[0],dy=l[1]-act.l[1];act.l=l;
  if(act.t==='pan'){V.x+=dx;V.y+=dy}else if(act.t==='plot'){V.px+=dx/V.z;V.py+=dy/V.z}
  else if(act.t==='rot')V.pa=norm(ang(l)-act.o)
  else{V[act.t][0]+=dx/V.z;V[act.t][1]+=dy/V.z}
  paint()});
 function up(e){delete pt[e.pointerId];var i=Object.keys(pt);act=i.length===1?{t:'pan',l:pt[i[0]]}:null}
 P.addEventListener('pointerup',up);P.addEventListener('pointercancel',up);
 P.addEventListener('wheel',function(e){e.preventDefault();var l=loc(e),u=e.deltaMode===1?18:e.deltaMode===2?P.clientHeight*.8:1,dx=e.deltaX*u,dy=e.deltaY*u;if(e.ctrlKey||e.metaKey)return zoom(Math.exp(-Math.max(-60,Math.min(60,dy))*.006),l[0],l[1]);if(e.shiftKey&&!dx){dx=dy;dy=0}V.x-=dx;V.y-=dy;paint()},{passive:false});
 function jump(e){var r=MM.getBoundingClientRect(),k=mini();V.x=P.clientWidth/2-(e.clientX-r.left)/k*V.z;V.y=P.clientHeight/2-(e.clientY-r.top)/k*V.z;paint()}
 MM.addEventListener('pointerdown',function(e){e.stopPropagation();e.preventDefault();try{MM.setPointerCapture(e.pointerId)}catch(_){ }MM.dn=1;jump(e)});MM.addEventListener('pointermove',function(e){e.stopPropagation();if(MM.dn)jump(e)});['pointerup','pointercancel'].forEach(function(n){MM.addEventListener(n,function(e){e.stopPropagation();MM.dn=0})});
 if(window.ResizeObserver){var pw=0,ph=0;new ResizeObserver(function(){if(!P.isConnected)return;var w=P.clientWidth,h=P.clientHeight;if(pw&&(w!==pw||h!==ph)){V.x+=(w-pw)/2;V.y+=(h-ph)/2}pw=w;ph=h;paint()}).observe(P)}
 P.addEventListener('keydown',function(e){var k={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(!k)return;V.px+=k[0];V.py+=k[1];paint();e.preventDefault();e.stopPropagation()});
 if(!V.z){fit();V.z=Math.max(V.z,.4,Math.min(.62,P.clientWidth/c.w));V.x=(P.clientWidth-c.w*V.z)/2;V.y=(P.clientHeight-c.h*V.z)/2;if(V.z*c.h<P.clientHeight)V.y=0}
 document.body.style.overflow=V.full?'hidden':'';paint();
}
window.AGChart={mount:mount,unlock:function(){document.body.style.overflow=''},state:function(){return MEM.v}};
})();
