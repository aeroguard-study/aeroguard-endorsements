(function(){
var $=function(i){return document.getElementById(i)},NS='http://www.w3.org/2000/svg',D=Math.PI/180;
function n360(a){return((a%360)+360)%360}
function pol(cx,cy,r,deg){return[cx+r*Math.sin(deg*D),cy-r*Math.cos(deg*D)]}
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function r1(x){return Math.round(x*10)/10}
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var SC=lsGet('aeroguard-e6b-trainer',{c:[0,0],w:[0,0]});
/* tabs */
var names=['Calculator side','Wind side','How to use'];names.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='tabx';b.textContent=t;b.onclick=function(){show(i)};$('tb').appendChild(b)});
function show(k){names.forEach(function(_,i){$('p'+i).hidden=i!==k;$('tb').children[i].setAttribute('aria-pressed',i===k)})}show(0);
function ptr(svg,e){var r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return[(e.clientX-r.left)*vb.width/r.width,(e.clientY-r.top)*vb.height/r.height]}
function anim(from,to,ms,fn,done){var t0=performance.now();(function f(t){var u=Math.min(1,(t-t0)/ms),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;fn(from.map(function(a,i){return a+(to[i]-a)*e}));if(u<1)requestAnimationFrame(f);else if(done)done()})(t0)}
function shortest(from,to){var d=n360(to-from);if(d>180)d-=360;return from+d}

/* ================= calculator side ================= */
var CX=260,CY=260,al=0,ph=0,csvg=$('csvg');
function th(v){return 360*Math.log10(v/10)}
function norm(x){while(x<10)x*=10;while(x>=100)x/=10;return x}
function buildScale(g,base,dir,labR,size,cls){var d='',v=10;
 while(v<99.999){var vr=Math.round(v*100)/100,isInt=Math.abs(vr-Math.round(vr))<1e-6,isHalf=!isInt&&Math.abs(vr*2-Math.round(vr*2))<1e-6,a=th(vr),len=isInt?(vr>=60&&Math.round(vr)%5===0?12:(vr>=60?8:10)):(isHalf?7:4),p1=pol(CX,CY,base,a),p2=pol(CX,CY,base+dir*len,a);
  d+='M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+'L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1);
  var rv=Math.round(vr);if(isInt&&(vr<30||(vr<40&&rv%2===0)||rv%5===0)){var q=pol(CX,CY,labR,a),t=el('text',{x:q[0].toFixed(1),y:(q[1]+size*.35).toFixed(1),'text-anchor':'middle','font-size':size,'font-weight':700,transform:'rotate('+a.toFixed(2)+' '+q[0].toFixed(1)+' '+q[1].toFixed(1)+')','class':cls||''},g);t.textContent=rv===100?'10':rv}
  v+=vr<20?.1:vr<40?.2:vr<60?.5:1}
 el('path',{d:d,stroke:cls==='rt'?'#fff':'currentColor','stroke-width':1,fill:'none'},g)}
var gOut=el('g',{style:'color:var(--ink)'},csvg);
el('circle',{cx:CX,cy:CY,r:246,fill:'var(--card)',stroke:'var(--line)'},gOut);
buildScale(gOut,200,1,226,11,'');
var gIn=el('g',{},csvg);
el('circle',{cx:CX,cy:CY,r:200,fill:'#1f3b63',stroke:'#0d1f38','stroke-width':2},gIn);
buildScale(gIn,198,-1,172,10,'rt');
/* hours ring */
[60,65,70,75,80,85,90,95].forEach(function(m){lab(m,m,Math.floor(m/60)+':'+('0'+(m%60)).slice(-2))});
[100,110,120,130,140,150,160,170,180,190,200,210,220,230,240].forEach(function(m){lab(m,m/10,Math.floor(m/60)+':'+('0'+(m%60)).slice(-2))});
function lab(m,v,t){var a=th(v),q=pol(CX,CY,148,a),e=el('text',{x:q[0].toFixed(1),y:(q[1]+3).toFixed(1),'text-anchor':'middle','font-size':9,'font-weight':700,'class':'og',transform:'rotate('+a.toFixed(2)+' '+q[0].toFixed(1)+' '+q[1].toFixed(1)+')'},gIn);e.textContent=t}
el('circle',{cx:CX,cy:CY,r:160,fill:'none',stroke:'#f0922a','stroke-width':.8,'stroke-dasharray':'2 3'},gIn);
var tx=el('text',{x:CX,y:CY-96,'text-anchor':'middle','font-size':13,'font-weight':800,'class':'rt'},gIn);tx.textContent='AEROGUARD E6B';
var tx2=el('text',{x:CX,y:CY-80,'text-anchor':'middle','font-size':9,'class':'rt'},gIn);tx2.textContent='time ring: hours : minutes';
[[10,'#2e9e5b','INDEX'],[60,'#f0922a','RATE']].forEach(function(m){var a=th(m[0]),p=pol(CX,CY,196,a),p1=pol(CX,CY,174,a-3.2),p2=pol(CX,CY,174,a+3.2);el('path',{d:'M'+p[0]+' '+p[1]+'L'+p1[0]+' '+p1[1]+'L'+p2[0]+' '+p2[1]+'Z',fill:m[1],stroke:'#fff','stroke-width':.8},gIn);var q=pol(CX,CY,124,a),t=el('text',{x:q[0],y:q[1]+3,'text-anchor':'middle','font-size':9,'font-weight':800,fill:m[1],transform:'rotate('+a+' '+q[0]+' '+q[1]+')'},gIn);t.textContent=m[2]});
el('circle',{cx:CX,cy:CY,r:9,fill:'#0d1f38',stroke:'#fff'},csvg);
var gCur=el('g',{},csvg);el('line',{x1:CX,y1:CY,x2:CX,y2:CY-252,stroke:'#e0322a','stroke-width':1.6},gCur);el('circle',{cx:CX,cy:CY-252,r:5,fill:'#e0322a'},gCur);
function cdraw(){gIn.setAttribute('transform','rotate('+al+' '+CX+' '+CY+')');gCur.setAttribute('transform','rotate('+ph+' '+CX+' '+CY+')');$('c_al').value=n360(al);$('c_ph').value=n360(ph);
 var o=10*Math.pow(10,n360(ph)/360),i=10*Math.pow(10,n360(ph-al)/360);$('c_rd').innerHTML='Under the cursor: outer <b>'+o.toFixed(2)+'</b> &nbsp; inner <b>'+i.toFixed(2)+'</b>'}
var cdrag=null;
csvg.addEventListener('pointerdown',function(e){var p=ptr(csvg,e),dx=p[0]-CX,dy=p[1]-CY,r=Math.hypot(dx,dy),a=Math.atan2(dx,-dy)/D;cdrag={m:r<=200?'d':'c',a:a};if(cdrag.m==='c'){ph=a;cdraw()}csvg.setPointerCapture(e.pointerId);e.preventDefault()});
csvg.addEventListener('pointermove',function(e){if(!cdrag)return;var p=ptr(csvg,e),a=Math.atan2(p[0]-CX,-(p[1]-CY))/D;if(cdrag.m==='d'){var d=a-cdrag.a;if(d>180)d-=360;if(d<-180)d+=360;al+=d;cdrag.a=a}else ph=a;cdraw()});
['pointerup','pointercancel'].forEach(function(t){csvg.addEventListener(t,function(){cdrag=null})});
csvg.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){al+=.5}else if(e.key==='ArrowLeft'){al-=.5}else return;e.preventDefault();cdraw()});
$('c_al').oninput=function(){al=+this.value;cdraw()};$('c_ph').oninput=function(){ph=+this.value;cdraw()};
$('c_help').onchange=function(){$('c_rd').hidden=!this.checked};
$('c_rs').onclick=function(){al=0;ph=0;cdraw()};
/* problems */
var cp=null;
function gen(t){if(t==='any')t=pick(['time','dist','gs','fuel','endur','fuelwt','pa','isa','da','tod','rod','grad','cf','nmsm','tas']);var a,b,gs,d,tm,rt,el_,alt,oat,qnh,pa;

 if(t==='fuelwt'){var g=ri(12,48);return{t:t,q:'You are carrying '+g+' gallons of 100LL (6.0 lb per gallon). What is the fuel weight?',ans:g*6,u:'lb',g:g}}
 if(t==='pa'){el_=ri(2,60)*100;qnh=pick([29.62,29.72,29.82,29.92,30.02,30.12,30.22,30.32]);return{t:t,q:'Field elevation '+el_+' ft, altimeter setting '+qnh.toFixed(2)+' inHg. What is the pressure altitude?',ans:el_+(29.92-qnh)*1000,u:'ft',el:el_,qnh:qnh}}
 if(t==='isa'){alt=ri(1,12)*1000;var isa=15-2*alt/1000;oat=isa+pick([-12,-9,-6,-3,3,6,9,12,15,18]);return{t:t,q:'At '+alt+' ft the outside air temperature is '+oat+'\u00b0C. What is the ISA deviation (use + for warmer than standard)?',ans:oat-isa,u:'\u00b0C',alt:alt,oat:oat,isa:isa,tol:1}}
 if(t==='da'){el_=ri(5,60)*100;qnh=pick([29.72,29.82,29.92,30.02,30.12]);oat=ri(2,38);pa=el_+(29.92-qnh)*1000;var isa2=15-2*pa/1000;return{t:t,q:'Field elevation '+el_+' ft, altimeter '+qnh.toFixed(2)+' inHg, temperature '+oat+'\u00b0C. What is the density altitude (use DA = PA + 120 \u00d7 ISA deviation)?',ans:pa+120*(oat-isa2),u:'ft',el:el_,qnh:qnh,oat:oat,pa:pa,isa:isa2,tol:150}}
 if(t==='tod'){var cur=ri(4,12)*1000,tgt=ri(1,3)*1000;return{t:t,q:'You are at '+cur+' ft and want to be at '+tgt+' ft. At what distance from the fix do you start a 3\u00b0 descent (3 NM per 1,000 ft)?',ans:(cur-tgt)/1000*3,u:'NM',cur:cur,tgt:tgt,tol:1}}
 if(t==='rod'){gs=pick([80,90,100,110,120,130,140]);return{t:t,q:'Groundspeed '+gs+' kt. What descent rate holds a 3\u00b0 glidepath (rule of thumb: groundspeed \u00d7 5)?',ans:gs*5,u:'ft/min',gs:gs,tol:10}}
 if(t==='grad'){gs=pick([70,80,90,100,110]);var gr=pick([200,250,300,350,400,500]);return{t:t,q:'A departure procedure requires '+gr+' ft per NM. Groundspeed '+gs+' kt. What climb rate is needed (gradient \u00d7 groundspeed \u00f7 60)?',ans:gr*gs/60,u:'ft/min',gr:gr,gs:gs,tol:10}}
 if(t==='cf'){var c=pick([-10,-5,0,5,10,15,20,25,30,35]);return{t:t,q:'Convert '+c+'\u00b0C to degrees Fahrenheit.',ans:c*9/5+32,u:'\u00b0F',c:c,tol:1}}
 if(t==='nmsm'){d=ri(8,40)*5;return{t:t,q:'Convert '+d+' nautical miles to statute miles (1 NM = 1.15 SM).',ans:d*1.15,u:'SM',d:d}}
 if(t==='tas'){var cas=pick([90,100,110,120,130,140]);alt=ri(2,10)*1000;return{t:t,q:'Calibrated airspeed '+cas+' kt at '+alt+' ft. Estimate true airspeed (add about 2% per 1,000 ft).',ans:cas*(1+0.02*alt/1000),u:'kt',cas:cas,alt:alt,tol:2}}
 if(t==='time'){gs=pick([85,95,100,105,110,115,120,125,130,140,150]);d=ri(8,55)*5;return{t:t,q:'Groundspeed '+gs+' kt. How long to fly '+d+' NM?',ans:d/gs*60,u:'minutes',gs:gs,d:d}}
 if(t==='dist'){gs=pick([85,95,100,105,110,115,120,125,130,140,150]);tm=ri(12,110);return{t:t,q:'Groundspeed '+gs+' kt. How far in '+tm+' minutes?',ans:gs*tm/60,u:'NM',gs:gs,tm:tm}}
 if(t==='gs'){tm=ri(15,90);gs=ri(70,160);d=Math.round(gs*tm/60);return{t:t,q:'You flew '+d+' NM in '+tm+' minutes. What was your groundspeed?',ans:60*d/tm,u:'kt',d:d,tm:tm}}
 if(t==='fuel'){rt=pick([8.5,9,9.5,10,10.5,11,12,14]);tm=ri(15,150);return{t:t,q:'Fuel burn '+rt+' gal/hr. How much fuel in '+tm+' minutes?',ans:rt*tm/60,u:'gallons',rt:rt,tm:tm}}
 rt=pick([8.5,9,9.5,10,10.5,11,12]);var g=ri(15,48);return{t:'endur',q:g+' gallons usable at '+rt+' gal/hr. How many minutes of fuel?',ans:g/rt*60,u:'minutes',rt:rt,g:g}}
function cnew(){cp=gen($('c_ty').value);$('c_q').textContent=cp.q;$('c_u').textContent=cp.u;$('c_a').value='';['c_m','c_ex'].forEach(function(i){$(i).hidden=true});cp.tries=0;csc()}
function csc(){$('c_sc').textContent='Solved '+SC.c[0]+' of '+SC.c[1]+' problems checked so far.'}
$('c_ty').onchange=cnew;$('c_new').onclick=cnew;
$('c_ck').onclick=function(){var v=parseFloat(String($('c_a').value).replace(',','.')),m=$('c_m');if(isNaN(v)){m.hidden=false;m.className='msg bad';m.textContent='Type a number first.';return}
 var ok=Math.abs(v-cp.ans)<=(cp.tol!=null?cp.tol:Math.max(0.02*Math.abs(cp.ans),0.5));cp.tries++;m.hidden=false;
 if(!cp.done){SC.c[1]++;if(ok){SC.c[0]++;cp.done=1}lsSet('aeroguard-e6b-trainer',SC);csc()}
 if(ok){m.className='msg ok';m.innerHTML='<b class="good">Correct.</b> The exact answer is '+(Math.round(cp.ans*100)/100)+(cp.u?' '+cp.u:'')+'.'}else{m.className='msg bad';m.textContent=cp.tries>1?'Still off. Press Show me to see the setup.':'Not quite. Check the decimal place and try again, or press Show me.'}};
$('c_a').addEventListener('keydown',function(e){if(e.key==='Enter')$('c_ck').click()});
var TH60=th(60);
var FS={fuelwt:function(p){return'1. Weight = gallons \u00d7 6.0 lb/gal.<br>2. '+p.g+' \u00d7 6 = <b>'+p.g*6+' lb</b>.'},
 pa:function(p){return'1. Pressure altitude = field elevation + (29.92 \u2212 altimeter) \u00d7 1,000.<br>2. (29.92 \u2212 '+p.qnh.toFixed(2)+') \u00d7 1,000 = '+Math.round((29.92-p.qnh)*1000)+' ft.<br>3. '+p.el+' + ('+Math.round((29.92-p.qnh)*1000)+') = <b>'+Math.round(p.ans)+' ft</b>. A lower setting means a higher pressure altitude.'},
 isa:function(p){return'1. ISA temperature = 15\u00b0C \u2212 2\u00b0C per 1,000 ft.<br>2. At '+p.alt+' ft: 15 \u2212 '+2*p.alt/1000+' = '+p.isa+'\u00b0C.<br>3. Deviation = OAT \u2212 ISA = '+p.oat+' \u2212 ('+p.isa+') = <b>'+(p.oat-p.isa)+'\u00b0C</b>.'},
 da:function(p){return'1. Pressure altitude = '+p.el+' + (29.92 \u2212 '+p.qnh.toFixed(2)+') \u00d7 1,000 = '+Math.round(p.pa)+' ft.<br>2. ISA at that altitude = 15 \u2212 2 \u00d7 '+(p.pa/1000).toFixed(1)+' = '+r1(p.isa)+'\u00b0C.<br>3. Deviation = '+p.oat+' \u2212 '+r1(p.isa)+' = '+r1(p.oat-p.isa)+'\u00b0C.<br>4. DA = PA + 120 \u00d7 deviation = '+Math.round(p.pa)+' + '+Math.round(120*(p.oat-p.isa))+' = <b>'+Math.round(p.ans)+' ft</b>.'},
 tod:function(p){return'1. Altitude to lose = '+p.cur+' \u2212 '+p.tgt+' = '+(p.cur-p.tgt)+' ft.<br>2. Thousands of feet = '+(p.cur-p.tgt)/1000+'.<br>3. \u00d7 3 NM per 1,000 ft = <b>'+p.ans+' NM</b> before the fix.'},
 rod:function(p){return'1. A 3\u00b0 path needs about 5 ft of descent per 1 kt of groundspeed each minute.<br>2. '+p.gs+' \u00d7 5 = <b>'+p.gs*5+' ft/min</b>.'},
 grad:function(p){return'1. Climb rate = gradient \u00d7 groundspeed \u00f7 60.<br>2. '+p.gr+' \u00d7 '+p.gs+' \u00f7 60 = <b>'+Math.round(p.ans)+' ft/min</b>. Round up to a whole number.'},
 cf:function(p){return'1. \u00b0F = \u00b0C \u00d7 9 \u00f7 5 + 32 (or double it, subtract 10%, add 32).<br>2. '+p.c+' \u00d7 1.8 = '+p.c*1.8+', plus 32 = <b>'+(p.c*1.8+32)+'\u00b0F</b>.'},
 nmsm:function(p){return'1. SM = NM \u00d7 1.15.<br>2. '+p.d+' \u00d7 1.15 = <b>'+r1(p.ans)+' SM</b>.'},
 tas:function(p){return'1. Add 2% for each 1,000 ft of altitude: '+p.alt/1000+' \u00d7 2% = '+p.alt/1000*2+'%.<br>2. '+p.cas+' \u00d7 '+(1+0.02*p.alt/1000).toFixed(2)+' = <b>'+Math.round(p.ans)+' kt</b>. (A computer or the wind side of the E6B gives an exact value from pressure altitude and temperature.)'}};
$('c_show').onclick=function(){var p=cp;if(FS[p.t]){var ex0=$('c_ex');ex0.hidden=false;ex0.innerHTML=FS[p.t](p);return}
 var a,f,txt,fa=p.ans;
 if(p.t==='time'){a=th(norm(p.gs))-TH60;f=th(norm(p.d));txt='1. Turn the disc so the orange rate arrow (60) sits under '+p.gs+' on the outer scale.<br>2. Find '+p.d+' on the outer scale (red cursor).<br>3. Read minutes on the inner scale under the cursor: digits '+norm(p.ans).toPrecision(3)+'.<br>4. About '+r1(p.ans)+' minutes.'}
 else if(p.t==='dist'){a=th(norm(p.gs))-TH60;f=th(norm(p.tm))+a;txt='1. Turn the disc so the rate arrow sits under '+p.gs+'.<br>2. Find '+p.tm+' minutes on the inner scale.<br>3. Read miles on the outer scale at the cursor: digits '+norm(p.ans).toPrecision(3)+'.<br>4. About '+r1(p.ans)+' NM.'}
 else if(p.t==='gs'){a=th(norm(p.d))-th(norm(p.tm));f=TH60+a;txt='1. Turn the disc so '+p.tm+' minutes (inner) sits under '+p.d+' NM (outer).<br>2. Read the outer scale above the orange rate arrow: digits '+norm(p.ans).toPrecision(3)+'.<br>3. About '+r1(p.ans)+' kt.'}
 else if(p.t==='fuel'){a=th(norm(p.rt))-TH60;f=th(norm(p.tm))+a;txt='1. Treat gal/hr like groundspeed: turn the disc so the rate arrow sits under '+p.rt+'.<br>2. Find '+p.tm+' minutes on the inner scale.<br>3. Read gallons on the outer scale at the cursor: digits '+norm(p.ans).toPrecision(3)+'.<br>4. About '+r1(p.ans)+' gallons.'}
 else{a=th(norm(p.rt))-TH60;f=th(norm(p.g));txt='1. Turn the disc so the rate arrow sits under '+p.rt+' gal/hr.<br>2. Find '+p.g+' gallons on the outer scale (red cursor).<br>3. Read minutes on the inner scale under the cursor: digits '+norm(p.ans).toPrecision(3)+'.<br>4. About '+Math.round(p.ans)+' minutes ('+Math.floor(p.ans/60)+' h '+Math.round(p.ans%60)+' min).'}
 var ex=$('c_ex');ex.hidden=false;ex.innerHTML=txt;anim([al,ph],[shortest(al,a),shortest(ph,f)],800,function(v){al=v[0];ph=v[1];cdraw()})};

/* ================= wind side ================= */
var WC=280,WY=290,WK=2,GR=205,RR=262,rho=0,dgs=100,dots=[],tool='slide',wp=null,wsvg=$('wsvg');
var defs=el('defs',{},wsvg),cp2=el('clipPath',{id:'wclip'},defs);el('circle',{cx:WC,cy:WY,r:GR},cp2);
var gGrid=el('g',{'clip-path':'url(#wclip)'},wsvg),gRose=el('g',{},wsvg),gDots=el('g',{},wsvg);
el('circle',{cx:WC,cy:WY,r:GR,fill:'none',stroke:'var(--line)'},wsvg);
var idx=el('path',{d:'M'+(WC-10)+' 3L'+(WC+10)+' 3L'+WC+' 25Z',fill:'#e0322a'},wsvg);var it=el('text',{x:WC+16,y:16,'font-size':10,'font-weight':800},wsvg);it.textContent='TRUE INDEX';
/* rose (static art, rotated as a group) */
el('path',{d:'M'+(WC-RR)+' '+WY+'a'+RR+' '+RR+' 0 1 0 '+(2*RR)+' 0a'+RR+' '+RR+' 0 1 0 '+(-2*RR)+' 0ZM'+(WC-GR-2)+' '+WY+'a'+(GR+2)+' '+(GR+2)+' 0 1 0 '+(2*GR+4)+' 0a'+(GR+2)+' '+(GR+2)+' 0 1 0 '+(-2*GR-4)+' 0Z','fill-rule':'evenodd',fill:'#1f3b63',stroke:'#0d1f38','stroke-width':2},gRose);el('circle',{cx:WC,cy:WY,r:GR+2,fill:'none',stroke:'#0d1f38'},gRose);
(function(){var d='';for(var h=0;h<360;h+=2){var a=h,len=h%10===0?14:(h%5===0?10:5),p1=pol(WC,WY,RR-3,a),p2=pol(WC,WY,RR-3-len,a);d+='M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1)+'L'+p2[0].toFixed(1)+' '+p2[1].toFixed(1);
 if(h%10===0){var q=pol(WC,WY,RR-27,a),L=h===0?'N':h===90?'E':h===180?'S':h===270?'W':String(h/10),t=el('text',{x:q[0].toFixed(1),y:(q[1]+4).toFixed(1),'text-anchor':'middle','font-size':12,'font-weight':800,'class':'rt',transform:'rotate('+a+' '+q[0].toFixed(1)+' '+q[1].toFixed(1)+')'},gRose);t.textContent=L}}
 el('path',{d:d,stroke:'#fff','stroke-width':1,fill:'none'},gRose)})();
/* grid */
var gl=[];
function wdraw(){var h=dgs*WK,Py=WY+h,g=gGrid;while(g.firstChild)g.removeChild(g.firstChild);
 el('rect',{x:WC-GR,y:WY-GR,width:2*GR,height:2*GR,fill:'var(--card)',opacity:.55},g);
 if(wp&&wp.mode==='comp'){var d='';for(var k=-30;k<=30;k+=5){var x=WC+k*WK,y=WY+k*WK;d+='M'+x+' '+(WY-GR)+'L'+x+' '+(WY+GR)+'M'+(WC-GR)+' '+y+'L'+(WC+GR)+' '+y}el('path',{d:d,stroke:'#5b8bd6','stroke-width':.6,opacity:.5,fill:'none'},g)}
 for(var v=10;v<=330;v+=10){el('circle',{cx:WC,cy:Py,r:v*WK,fill:'none',stroke:v%50===0?'#7a7a80':'#a9a9ae','stroke-width':v%50===0?1:.6},g);var ly=Py-v*WK;if(Math.abs(ly-WY)<GR-9){var t=el('text',{x:WC+3,y:ly-2,'font-size':9,'font-weight':700},g);t.textContent=v}}
 for(var a=-24;a<=24;a+=2){var u=[Math.sin(a*D),-Math.cos(a*D)];el('line',{x1:WC,y1:Py,x2:WC+u[0]*700,y2:Py+u[1]*700,stroke:a===0?'#2e9e5b':(a%10===0?'#c9524a':'#d99'),'stroke-width':a===0?1.4:(a%10===0?.9:.5)},g);
  if(a!==0&&a%4===0){var rr=GR-16,c=h*Math.cos(a*D),sq=h*h*Math.cos(a*D)*Math.cos(a*D)-h*h+rr*rr;if(sq>=0){var tt=c+Math.sqrt(sq),lx=WC+u[0]*tt,ly2=Py+u[1]*tt,t2=el('text',{x:lx,y:ly2+3,'text-anchor':'middle','font-size':9,'font-weight':800,fill:'#c9524a'},g);t2.textContent=Math.abs(a)+'\u00b0'+(a<0?'L':'R')}}}
 el('rect',{x:WC-1,y:WY-GR,width:2,height:2*GR,fill:'none'},g);
 gRose.setAttribute('transform','rotate('+rho+' '+WC+' '+WY+')');
 while(gDots.firstChild)gDots.removeChild(gDots.firstChild);var gp=el('g',{transform:'rotate('+rho+' '+WC+' '+WY+')'},gDots);dots.forEach(function(p,i){el('circle',{cx:WC+p[0],cy:WY+p[1],r:i===dots.length-1?5.5:4,fill:'#ee9232',stroke:'#fff','stroke-width':1.5},gp)});
 el('circle',{cx:WC,cy:WY,r:6,fill:'#222',stroke:'#fff','stroke-width':1.5},gDots);el('circle',{cx:WC,cy:WY,r:1.6,fill:'#fff'},gDots);
 $('w_ro').value=n360(-rho);$('w_gs').value=dgs;$('o_top').innerHTML=Math.round(n360(-rho)*10)/10+'&deg;';$('o_gs').textContent=r1(dgs);
 var s=sdot();if(s){var wca=Math.atan2(s.x,-(s.y-h))/D,tas=Math.hypot(s.x,s.y-h)/WK;if(wp&&wp.mode==='comp'){$('o_dot').textContent='H '+r1(-s.y/WK)+' / X '+r1(s.x/WK);$('o_dotl').textContent='dot: head / cross (kt)'}else{$('o_dot').textContent=r1(wca)+'\u00b0 / '+r1(tas);$('o_dotl').textContent='dot: angle / speed arc'}}else{$('o_dot').textContent='-';$('o_dotl').textContent='no wind dot yet'}
 wsteps()}
function sdot(){if(!dots.length)return null;var p=dots[dots.length-1],c=Math.cos(rho*D),s=Math.sin(rho*D);return{x:p[0]*c-p[1]*s,y:p[0]*s+p[1]*c}}
function toPlate(sx,sy){var c=Math.cos(rho*D),s=Math.sin(rho*D);return[sx*c+sy*s,-sx*s+sy*c]}
var wdrag=null;
wsvg.addEventListener('pointerdown',function(e){var p=ptr(wsvg,e),dx=p[0]-WC,dy=p[1]-WY,r=Math.hypot(dx,dy),a=Math.atan2(dx,-dy)/D;
 if(r>GR+3){wdrag={m:'r',a:a}}else if(tool==='plot'){dots.push(toPlate(dx,dy));wdrag={m:'p'};wdraw()}else{wdrag={m:'s',y:p[1]}}wsvg.setPointerCapture(e.pointerId);e.preventDefault()});
wsvg.addEventListener('pointermove',function(e){if(!wdrag)return;var p=ptr(wsvg,e),dx=p[0]-WC,dy=p[1]-WY;
 if(wdrag.m==='r'){var a=Math.atan2(dx,-dy)/D,d=a-wdrag.a;if(d>180)d-=360;if(d<-180)d+=360;rho+=d;wdrag.a=a}
 else if(wdrag.m==='s'){dgs=Math.max(10,Math.min(330,dgs+(p[1]-wdrag.y)/WK));wdrag.y=p[1]}
 else if(wdrag.m==='p'&&dots.length){dots[dots.length-1]=toPlate(dx,dy)}wdraw()});
['pointerup','pointercancel'].forEach(function(t){wsvg.addEventListener(t,function(){wdrag=null})});
wsvg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')rho+=.5;else if(e.key==='ArrowLeft')rho-=.5;else if(e.key==='ArrowUp')dgs-=.5;else if(e.key==='ArrowDown')dgs+=.5;else return;e.preventDefault();wdraw()});
$('w_ro').oninput=function(){rho=-this.value;wdraw()};$('w_gs').oninput=function(){dgs=+this.value;wdraw()};
function setTool(t){tool=t;$('w_t1').setAttribute('aria-pressed',t==='slide');$('w_t2').setAttribute('aria-pressed',t==='plot')}
$('w_t1').onclick=function(){setTool('slide')};$('w_t2').onclick=function(){setTool('plot')};
$('w_un').onclick=function(){dots.pop();wdraw()};$('w_cl').onclick=function(){dots=[];wdraw()};
$('w_rs').onclick=function(){rho=0;dgs=100;dots=[];wdraw()};
/* wind problems */
function wnew(){var mode=$('w_ty').value;
 if(mode==='wca'){var tas,w,c,W;do{c=ri(0,35)*10;tas=ri(18,30)*5;W=ri(0,35)*10;w=ri(2,7)*5}while(Math.abs(w*Math.sin((W-c)*D)/tas)>.45||Math.abs(Math.sin((W-c)*D))<.2||Math.abs(W-c)%180===0);
  var wca=Math.asin(w*Math.sin((W-c)*D)/tas)/D,gs=tas*Math.cos(wca*D)-w*Math.cos((W-c)*D);wp={mode:mode,c:c,tas:tas,W:W,w:w,wca:wca,gs:gs};
  $('w_q').textContent='True course '+pad(c)+'\u00b0, true airspeed '+tas+' kt, wind from '+pad(W)+'\u00b0 at '+w+' kt.';
  $('w_st').innerHTML='<li id="s1">Plot the wind dot: rose to '+pad(W)+'\u00b0, dot '+w+' kt above the grommet</li><li id="s2">Turn the rose to your course, '+pad(c)+'\u00b0</li><li id="s3">Slide the card so the dot sits on the '+tas+' kt arc</li>';
  $('w_ans').innerHTML='<label class="sl" style="margin:0">WCA (deg, right +, left \u2212)<input id="a1" type="text" inputmode="decimal" class="mono"></label><label class="sl" style="margin:0">Groundspeed (kt)<input id="a2" type="text" inputmode="decimal" class="mono"></label>'}
 else{var R,W2,w2;do{R=ri(1,36)*10;W2=ri(0,35)*10;w2=ri(2,7)*5;var df=Math.abs(n360(W2-R+180)-180)}while(df<20||df>150);R=n360(R);
  wp={mode:mode,R:R,W:W2,w:w2,head:w2*Math.cos((W2-R)*D),cross:w2*Math.sin((W2-R)*D)};
  $('w_q').textContent='Runway '+pad(R/10)+' (heading '+pad(R)+'\u00b0). Wind from '+pad(W2)+'\u00b0 at '+w2+' kt.';
  $('w_st').innerHTML='<li id="s1">Plot the wind dot: rose to '+pad(W2)+'\u00b0, dot '+w2+' kt above the grommet</li><li id="s2">Turn the rose to the runway heading, '+pad(R)+'\u00b0</li><li id="s3">Read the dot against the grid (each small square is 5 kt)</li>';
  $('w_ans').innerHTML='<label class="sl" style="margin:0">Headwind (kt, tailwind \u2212)<input id="a1" type="text" inputmode="decimal" class="mono"></label><label class="sl" style="margin:0">Crosswind (kt, from right +, left \u2212)<input id="a2" type="text" inputmode="decimal" class="mono"></label>'}
 ['w_m','w_ex'].forEach(function(i){$(i).hidden=true});wp.done=0;rho=0;dgs=100;dots=[];wsc();wdraw()}
function pad(n){n=Math.round(n);return('00'+n).slice(-3)}
function wsc(){$('w_sc').textContent='Solved '+SC.w[0]+' of '+SC.w[1]+' problems checked so far.'}
function wsteps(){if(!wp)return;var s1=document.getElementById('s1'),s2=document.getElementById('s2'),s3=document.getElementById('s3');if(!s1)return;var ok1=false,h=dgs*WK;
 dots.forEach(function(p){var len=Math.hypot(p[0],p[1])/WK,ang=Math.atan2(p[0],-p[1])/D,dd=Math.abs(n360(ang-wp.W+180)-180);if(Math.abs(len-wp.w)<=2.5&&dd<=3)ok1=true});
 var top=n360(-rho),tgt=wp.mode==='wca'?wp.c:wp.R,ok2=Math.abs(n360(top-tgt+180)-180)<=2,ok3=false,s=sdot();
 if(s){if(wp.mode==='wca')ok3=Math.abs(Math.hypot(s.x,s.y-h)/WK-wp.tas)<=2;else ok3=ok1&&ok2}
 s1.className=ok1?'done':'';s2.className=ok2?'done':'';s3.className=ok3?'done':''}
$('w_ty').onchange=wnew;$('w_new').onclick=wnew;
$('w_ck').onclick=function(){var a=parseFloat(String($('a1').value).replace(',','.')),b=parseFloat(String($('a2').value).replace(',','.')),m=$('w_m');m.hidden=false;
 if(isNaN(a)||isNaN(b)){m.className='msg bad';m.textContent='Fill in both answers.';return}
 var e1,e2,t1=2,t2=wp.mode==='wca'?3:2;if(wp.mode==='wca'){e1=wp.wca;e2=wp.gs}else{e1=wp.head;e2=wp.cross}
 var ok=Math.abs(a-e1)<=t1&&Math.abs(b-e2)<=t2;if(!wp.done){SC.w[1]++;if(ok){SC.w[0]++;wp.done=1}lsSet('aeroguard-e6b-trainer',SC);wsc()}
 if(ok){m.className='msg ok';m.innerHTML=wp.mode==='wca'?'<b class="good">Correct.</b> WCA '+r1(wp.wca)+'\u00b0 ('+(wp.wca>=0?'right':'left')+'), groundspeed '+Math.round(wp.gs)+' kt, true heading '+pad(n360(wp.c+wp.wca))+'\u00b0.':'<b class="good">Correct.</b> '+(wp.head>=0?'Headwind ':'Tailwind ')+Math.abs(Math.round(wp.head))+' kt, crosswind '+Math.abs(Math.round(wp.cross))+' kt from the '+(wp.cross>=0?'right':'left')+'.'}
 else{m.className='msg bad';m.textContent='Not quite. Check the signs and which step you are on, or press Show me.'}};
$('w_show').onclick=function(){if(!wp)return;var tgtRho,tgtD,txt;
 var pl=[wp.w*WK*Math.sin(wp.W*D),-wp.w*WK*Math.cos(wp.W*D)];dots=[pl];
 if(wp.mode==='wca'){tgtRho=-wp.c;tgtD=wp.gs;txt='1. Turn the rose until '+pad(wp.W)+'\u00b0 (wind direction) is under the index. Plot the dot '+wp.w+' kt above the grommet.<br>2. Turn the rose until '+pad(wp.c)+'\u00b0 (course) is under the index. The dot swings with the rose.<br>3. Slide the card until the dot sits on the '+wp.tas+' kt arc.<br>4. Groundspeed under the grommet: <b>'+Math.round(wp.gs)+' kt</b>. The dot sits '+r1(Math.abs(wp.wca))+'\u00b0 '+(wp.wca>=0?'right':'left')+' of the center line: WCA <b>'+r1(wp.wca)+'\u00b0</b>, heading '+pad(n360(wp.c+wp.wca))+'\u00b0.'}
 else{tgtRho=-wp.R;tgtD=dgs;txt='1. Plot the dot with '+pad(wp.W)+'\u00b0 under the index, '+wp.w+' kt above the grommet.<br>2. Turn the rose to the runway heading, '+pad(wp.R)+'\u00b0.<br>3. The dot is <b>'+Math.abs(Math.round(wp.head))+' kt</b> '+(wp.head>=0?'above (headwind)':'below (tailwind)')+' the grommet and <b>'+Math.abs(Math.round(wp.cross))+' kt</b> to the '+(wp.cross>=0?'right':'left')+'.'}
 var ex=$('w_ex');ex.hidden=false;ex.innerHTML=txt;anim([rho,dgs],[shortest(rho,tgtRho),tgtD],900,function(v){rho=v[0];dgs=v[1];wdraw()})};
cnew();cdraw();wnew();
})();
