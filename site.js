/* Shared header pieces: Home button, section links and the sun/moon theme switch. */
(function(){
var sc=document.currentScript,ROOT=(sc&&sc.getAttribute('data-root'))||'',KEY='aeroguard-aom-theme',doc=document.documentElement;
var css='.tgl{flex:none;position:relative;width:58px;height:30px;border-radius:15px;border:1px solid #0003;padding:0;cursor:pointer;background:#cfe6fb;transition:background .25s;display:inline-block;vertical-align:middle}'
+'.tgl[aria-checked=true]{background:#1b2a44;border-color:#ffffff40}'
+'.tgl:focus-visible{outline:3px solid #e8890c;outline-offset:2px}'
+'.tgl .i{position:absolute;top:6px;width:16px;height:16px;opacity:.55}.tgl .i.s{left:7px;color:#f59e0b}.tgl .i.m{right:7px;color:#cbd5e1}'
+'.tgl .k{position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);display:grid;place-items:center;transition:transform .25s}'
+'.tgl .i svg,.tgl .k svg{width:16px;height:16px;max-width:none;display:block}'
+'.tgl[aria-checked=true] .k{transform:translateX(28px);background:#e8eefc}'
+'.snav{display:flex;align-items:center;gap:2px;flex-wrap:wrap;margin-left:6px}.snav a{color:var(--sbf,inherit);text-decoration:none;padding:8px 11px;border-radius:6px;font-weight:600;font-size:14px}.snav a:hover,.snav a:focus-visible{background:#8883;outline:none}.snav a.cur{box-shadow:inset 0 -3px 0 var(--sbo,#e8890c)}'
+':root[data-theme=dark] .snav a:not(.sbhome){color:#fff}:root:not([data-theme=dark]) .snav a:not(.sbhome){color:#1d1d1f}'
+'.top .nav{display:flex;align-items:center;gap:4px;margin-left:8px;flex-wrap:wrap}.top .nav a{color:var(--tf,inherit);text-decoration:none;padding:8px 12px;border-radius:6px;font-weight:600;font-size:14px}.top .nav a:hover{background:#8883}'
+'.sbin{flex-wrap:wrap}.sbhome{display:inline-flex;align-items:center;box-sizing:border-box;height:36px!important;min-height:0!important;padding:0 16px!important;line-height:1!important;border-radius:18px;background:var(--sbo,#e8890c);color:#1a1100!important;text-decoration:none;font-weight:700;font-size:14px}.sbhome:hover{filter:brightness(1.08)}'
+'@media (max-width:760px){.snav{order:5;width:100%;margin:0;overflow-x:auto;flex-wrap:nowrap}.snav a{white-space:nowrap}}'
+'.dd{position:relative;display:flex;align-items:center}.dd>a{display:inline-flex!important;align-items:center}.ddm{display:none;position:absolute;left:0;top:100%;min-width:250px;padding:6px;border-radius:10px;border:1px solid #8884;box-shadow:0 12px 30px rgba(0,0,0,.28);z-index:90;flex-direction:column;gap:1px}.dd:hover>.ddm,.dd:focus-within>.ddm,.dd.open>.ddm{display:flex}.ddm a{display:block!important;white-space:nowrap;padding:9px 12px!important;border-radius:7px!important;font-weight:600!important;font-size:14px!important;text-decoration:none}.ddm a.ddh{border-bottom:1px solid #8883;border-radius:7px 7px 0 0!important;margin-bottom:3px}.ddm a:hover,.ddm a:focus-visible{background:#e8890c33!important;outline:none}.ddc{display:inline-block;margin-left:5px;width:0;height:0;border:4px solid transparent;border-top-color:currentColor;border-bottom:0;vertical-align:middle;opacity:.7}'
+':root[data-theme=dark] .ddm{background:#1c2331}:root[data-theme=dark] .ddm a{color:#fff!important}:root:not([data-theme=dark]) .ddm{background:#fff}:root:not([data-theme=dark]) .ddm a{color:#1d1d1f!important}'
+'@media (max-width:760px){.ddm,.ddc{display:none!important}}'
+'.top .in{gap:10px}.top .brand b{font-size:16px}.top .nav{margin-left:0;gap:1px;flex-wrap:nowrap}.top .nav a{padding:8px 9px;white-space:nowrap}.top .who{gap:8px}.top .who span.nm{max-width:110px}.top .in .btn{padding:6px 12px}@media (max-width:560px){.sbl b,.top .brand b{display:none}.top .in{flex-wrap:wrap;row-gap:6px}.top .in>.brand{order:1}.top .in>.sp{order:2;flex:1}.top .in>.srf,.top .in>.srb{order:3;flex:0 0 auto;min-width:0}.top .in>.tgl{order:4}.top .in>.who,.top .in>#si,.top .in>#so{order:5}.top .in>.nav{order:6;flex:0 0 100%;overflow-x:auto;margin:0}}.top .in .srf{flex-basis:150px;min-width:100px}@media (max-width:1400px){.top .who span.nm{display:none}.top .in .srf{flex-basis:120px;min-width:90px}}'
+'.snav a.snavcta,.top .nav a.snavcta{border:2px solid var(--sbo,#e8890c);color:inherit;padding:6px 12px;border-radius:18px;margin-left:4px;white-space:nowrap}.snav a.snavcta:hover,.top .nav a.snavcta:hover{background:var(--sbo,#e8890c);color:#1a1100!important}'
+'.fpop{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:70;width:min(340px,calc(100% - 32px));box-sizing:border-box;padding:16px 16px 14px;border-radius:14px;border:2px solid #e8890c;box-shadow:0 14px 40px rgba(0,0,0,.35);font-family:Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif;animation:fpin .35s ease-out}'
+'@keyframes fpin{from{transform:translateY(20px);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.fpop{animation:none}}'
+'.fpop b{display:block;font-size:17px;margin-bottom:4px;padding-right:26px}.fpop p{margin:0 0 12px;font-size:14px;line-height:1.4}.fpop .fpb{display:flex;gap:8px;flex-wrap:wrap;align-items:center}'
+'.fpop a.fpg{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:20px;background:#e8890c;color:#1a1100!important;font-weight:700;font-size:14px;text-decoration:none}.fpop button{font:600 13px inherit;background:none;border:0;color:inherit;cursor:pointer;padding:8px;text-decoration:underline;opacity:.8}.fpop .fpx{position:absolute;top:6px;right:6px;text-decoration:none;font-size:20px;line-height:1;padding:4px 9px}'
+':root[data-theme=dark] .fpop{background:#1c2331;color:#fff}:root:not([data-theme=dark]) .fpop{background:#fff;color:#1d1d1f}@media print{.fpop{display:none}}'

+'.ub{background:#0a1220;color:#b9c6da;font-size:12.5px;font-family:Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif}.ubi{max-width:1360px;margin:0 auto;padding:6px 16px;display:flex;gap:16px;justify-content:space-between;flex-wrap:wrap}.ubs{display:flex;gap:16px}.ub a{color:#dbe4f2;text-decoration:none}.ub a:hover{text-decoration:underline;color:#fff}@media (max-width:640px){.ubi>span:first-child{display:none}.ubs{margin-left:auto}}@media print{.ub,.sfoot{display:none}}'
+'.sfoot{background:#0c1522;color:#cdd6e4;margin:30px calc(-1*max(16px,env(safe-area-inset-right,0px))) -40px calc(-1*max(16px,env(safe-area-inset-left,0px)));padding:28px max(16px,env(safe-area-inset-right,0px)) 30px max(16px,env(safe-area-inset-left,0px));border-top:4px solid #e8890c;font-family:Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif;font-size:14px;line-height:1.5}.sfi{max-width:1360px;margin:0 auto}.sfc{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:24px}.sfoot h4{margin:0 0 8px;color:#fff;font-size:13px;letter-spacing:.06em;text-transform:uppercase}.sfoot a{display:block;color:#cdd6e4;text-decoration:none;padding:3px 0}.sfoot a:hover{color:#fff;text-decoration:underline}.sff{margin-top:20px;border-top:1px solid #ffffff22;padding-top:14px;font-size:12px;color:#9fb0c8}'
+'@media (prefers-reduced-motion:reduce){.tgl,.tgl .k{transition:none}}@media print{.tgl{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>';
var MOON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a.7.7 0 0 0-1-.8A9.8 9.8 0 1 0 21.3 15.2a.7.7 0 0 0-.8-1z"/></svg>';
function isDark(){return doc.getAttribute('data-theme')==='dark'}
function paint(b){var d=isDark();b.setAttribute('aria-checked',d?'true':'false');b.title=d?'Switch to day mode':'Switch to night mode';b.querySelector('.k').innerHTML=d?'<span style="color:#475a8a;display:grid">'+MOON+'</span>':'<span style="color:#f59e0b;display:grid">'+SUN+'</span>'}
function toggle(){var b=document.createElement('button');b.type='button';b.className='tgl';b.setAttribute('role','switch');b.setAttribute('aria-label','Dark mode');
 b.innerHTML='<span class="i s">'+SUN+'</span><span class="i m">'+MOON+'</span><span class="k"></span>';paint(b);
 b.onclick=function(){var n=isDark()?'light':'dark';doc.setAttribute('data-theme',n);try{localStorage.setItem(KEY,n)}catch(e){}document.querySelectorAll('.tgl').forEach(paint)};return b}
function run(){
 var path=location.pathname;
 // remove old text/floating night-mode buttons
 document.querySelectorAll('button').forEach(function(b){if(/^(Night|Day) mode$/.test(b.textContent.trim())&&!b.classList.contains('tgl')){if(b.id==='theme'&&b.closest('.top')){b.replaceWith(toggle())}else b.remove()}});
 // simple header bar
 var sb=document.querySelector('.sb');
 if(sb){var cur=function(h){return ''};
  sb.innerHTML='<div class="sbin"><a class="sbl" href="'+ROOT+'hub/"><img src="'+ROOT+'hub/logo.png?v=2" alt="AeroGuard Flight Training Center"><b>Ground Training</b></a>'
  +'<nav class="snav" aria-label="Main"><a class="sbhome" href="'+ROOT+'hub/">Home</a><a href="'+ROOT+'hub/instructors/">Instructors</a><a href="'+ROOT+'hub/students/">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a></nav><span class="sbsp"></span></div>';
  sb.querySelector('.sbin').appendChild(toggle()); (function(){var p=location.pathname.replace(/index\.html$/,'').toLowerCase(),k=null;if(/\/(study|aom|landings|videos|course|homework)\//.test(p))k='students';else if(/\/(scores|faa-reports|signature|compliance)\//.test(p))k='instructors';else if(/left-turning-tendencies|\/library\/|\/teaching\//.test(p))k='resources';else if(/\/hub\/(instructors|reports)\//.test(p))k='instructors';else if(/\/hub\/students\//.test(p))k='students';else if(/\/hub\/contact\//.test(p))k='contact';else if(/\/hub\/resources\//.test(p))k='resources';else if(!/\/hub\//.test(p)&&/\/(aeroguard-endorsements\/)?$/.test(p))k='instructors';if(!k)return;[].forEach.call(sb.querySelectorAll('.snav a'),function(a){if(a.textContent.trim().toLowerCase()===k){a.className+=' cur';a.setAttribute('aria-current','page')}})})();
 }
 // hub-style header bar: rename Hub button, add Home, nav links where missing
 var top=document.querySelector('.top');
 if(top){
  top.querySelectorAll('a').forEach(function(a){if(/Hub\s*$/.test(a.textContent)&&a.classList.contains('btn')){a.innerHTML='Home'}});
  if(!top.querySelector('.nav')){var brand=top.querySelector('.brand');if(brand){var n=document.createElement('nav');n.className='nav';n.setAttribute('aria-label','Main');
   n.innerHTML='<a href="'+ROOT+'hub/instructors/">Instructors</a><a href="'+ROOT+'hub/students/">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a>';brand.after(n)}}
  if(!top.querySelector('.tgl')){var sp=top.querySelector('.sp');var t=toggle();var last=top.querySelector('.in');(sp?sp.parentNode:last).appendChild(t)}
 }
 // Dropdowns on hover/focus for Instructors, Students and Resources
 (function(){var MENUS={Instructors:[['hub/instructors/','Instructor home',1],['','Endorsement slips'],['scores/','Practice test scores'],['faa-reports/','FAA score reports'],['signature/','E-signature'],['teaching/acs-tracker/','ACS tracker'],['hub/reports/','Power BI reports']],
  Students:[['hub/students/','Student home',1],['aom/','Archer AOM study app'],['study/','Knowledge test practice'],['course/','Private Pilot online course'],['homework/','Homework and grades'],['landings/','Landings video and quiz'],['videos/','AeroGuard videos'],['faa-reports/','FAA score reports']],
  Resources:[['hub/resources/','All resources',1],['hub/tools/','All study tools'],['library/','FAA handbook library'],['left-turning-tendencies.html','Left-turning tendencies'],['teaching/e6b-trainer/','E6B practice trainer'],['teaching/e6b/','Flight computer (E6B)'],['teaching/sectional-trainer/','Sectional chart trainer']]};
  var touch=window.matchMedia&&matchMedia('(hover:none)').matches;
  document.querySelectorAll('.snav a,.top .nav a').forEach(function(a){var items=MENUS[a.textContent.trim()];if(!items||a.parentNode.classList.contains('dd'))return;
   var w=document.createElement('span');w.className='dd';a.parentNode.insertBefore(w,a);w.appendChild(a);
   a.insertAdjacentHTML('beforeend','<i class="ddc" aria-hidden="true"></i>');a.setAttribute('aria-haspopup','true');
   var m=document.createElement('div');m.className='ddm';m.setAttribute('aria-label',a.textContent.trim()+' pages');
   m.innerHTML=items.map(function(i){return '<a'+(i[2]?' class="ddh"':'')+' href="'+ROOT+i[0]+'">'+i[1]+'</a>'}).join('');w.appendChild(m);
   a.addEventListener('click',function(e){if(touch&&!w.classList.contains('open')){document.querySelectorAll('.dd.open').forEach(function(x){x.classList.remove('open')});e.preventDefault();w.classList.add('open')}});
   document.addEventListener('click',function(e){if(!w.contains(e.target))w.classList.remove('open')});
   w.addEventListener('keydown',function(e){if(e.key==='Escape'){w.classList.remove('open');if(document.activeElement)document.activeElement.blur()}});
  })})();
 // Submit-score-report call to action: nav pill and a dismissible popup
 (function(){var path=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.snav,.top .nav').forEach(function(n){if(n.querySelector('.snavcta'))return;var c=document.createElement('a');c.className='snavcta';c.href=ROOT+'faa-reports/';c.textContent='Submit score report';n.appendChild(c)});
  var KEY='aeroguard-fbn-popup',now=Date.now(),last=0;try{last=+localStorage.getItem(KEY)||0}catch(e){}
  if(/\/faa-reports\/$/.test(path)||now<last)return;
  if(!/\/(hub\/students|hub|homework|course|study|aom|landings|videos)\/$/.test(path))return;
  if(/\/hub\/(instructors|reports|contact|bugs|tools|resources)\//.test(path))return;
  setTimeout(function(){if(document.querySelector('.fpop'))return;var d=document.createElement('div');d.className='fpop';d.setAttribute('role','complementary');d.setAttribute('aria-label','Submit your FAA written score report');
   d.innerHTML='<button type="button" class="fpx" aria-label="Close">&times;</button><b>Took your FAA written exam?</b><p>Upload your score report so your instructors have it. It takes about a minute.</p><div class="fpb"><a class="fpg" href="'+ROOT+'faa-reports/">Submit my score report</a><button type="button" class="fpn">Not now</button></div>';
   function hide(days){try{localStorage.setItem(KEY,String(Date.now()+days*864e5))}catch(e){}d.remove()}
   d.querySelector('.fpx').onclick=function(){hide(3)};d.querySelector('.fpn').onclick=function(){hide(3)};d.querySelector('.fpg').onclick=function(){try{localStorage.setItem(KEY,String(Date.now()+30*864e5))}catch(e){}};
   document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.parentNode)hide(3)});document.body.appendChild(d)},1500)})();
 // utility strip above the header
 var hdr=document.querySelector('.sb')||document.querySelector('.top');
 if(hdr&&!document.querySelector('.ub')){var ub=document.createElement('div');ub.className='ub';
  ub.innerHTML='<div class="ubi"><span>AeroGuard Flight Training Center &middot; Ground Training</span><span class="ubs"><a href="'+ROOT+'hub/contact/">Contact &amp; Help</a><a href="'+ROOT+'hub/resources/">FAA references</a><a href="https://www.flyaeroguard.com/" rel="noopener">flyaeroguard.com</a></span></div>';
  hdr.parentNode.insertBefore(ub,hdr)}
 // footer on pages that do not have one
 if(!document.querySelector('footer')){var f=document.createElement('footer');f.className='sfoot';
  f.innerHTML='<div class="sfi"><div class="sfc"><div><h4>Instructors</h4><a href="'+ROOT+'">Endorsement slips</a><a href="'+ROOT+'scores/">Practice test scores</a><a href="'+ROOT+'signature/">E-signature</a></div>'
  +'<div><h4>Students</h4><a href="'+ROOT+'aom/">Archer AOM study app</a><a href="'+ROOT+'study/">Knowledge test practice</a><a href="'+ROOT+'course/">Private Pilot online course</a><a href="'+ROOT+'homework/">Homework and grades</a><a href="'+ROOT+'landings/">Landings video and quiz</a><a href="'+ROOT+'videos/">AeroGuard videos</a><a href="'+ROOT+'faa-reports/">FAA score reports</a></div>'
  +'<div><h4>Resources</h4><a href="'+ROOT+'hub/resources/">All resources</a><a href="'+ROOT+'library/">FAA handbook library</a><a href="'+ROOT+'left-turning-tendencies.html">Left-turning tendencies</a></div>'
  +'<div><h4>Help</h4><a href="'+ROOT+'hub/contact/">Contact &amp; Help</a><a href="'+ROOT+'hub/bugs/">Report a bug</a><a href="mailto:it@flyaeroguard.com">IT Help Desk</a><a href="'+ROOT+'hub/">Ground Training home</a></div></div>'
  +'<div class="sff">AeroGuard Flight Training Center &middot; Ground Training. Study aids only: the Pilot\u2019s Operating Handbook, AOM and FAA publications are the source of truth.</div></div>';
  document.body.appendChild(f)}

}
run();

/* ---------- Profile ---------- */
var MS={cid:'172b7e73-62e2-42e1-bdb7-8fd2c7494556',tid:'08e61745-5193-422e-b98f-80de1f581f6c'},GSC=['Files.ReadWrite.AppFolder'],GURL='https://graph.microsoft.com/v1.0/me/drive/special/approot:/aeroguard-profile.json:/content';
var HUBURL=new URL(ROOT+'hub/',location.href).href,pca=null,acct=null,ownMsal=!!window.msal;
var pcss='.pfb{flex:none;display:inline-flex;align-items:center;gap:8px;border:1px solid #8885;background:transparent;color:inherit;border-radius:20px;padding:3px 12px 3px 4px;cursor:pointer;font:600 14px inherit;font-family:inherit;max-width:220px}.pfb:hover{background:#8883}.pfb:focus-visible{outline:3px solid #e8890c;outline-offset:2px}'
+'.pfb .av,.who .av{width:28px;height:28px;border-radius:50%;background:#e8890c;color:#1a1100;display:grid;place-items:center;font-weight:800;font-size:14px;flex:none}.pfb span.n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.who #av,.who #nm{cursor:pointer}.who #nm:hover{text-decoration:underline}'
+'.pfo{position:fixed;inset:0;z-index:200;background:rgba(10,16,28,.6);display:flex;align-items:flex-start;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) 14px 16px;overflow:auto}'
+'.pfd{--pb:#fff;--pf:#1d1d1f;--pm:#5b5b60;--pl:#dcd6cc;--pi:#f7f4ee;background:var(--pb);color:var(--pf);width:100%;max-width:760px;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.45);margin:auto 0;font:15px/1.5 Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif}'
+':root[data-theme=dark] .pfd{--pb:#1d2023;--pf:#f0ece4;--pm:#a8a39a;--pl:#3a3d41;--pi:#121416}'
+'.pfd header{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid var(--pl)}.pfd header .av{width:44px;height:44px;border-radius:50%;background:#e8890c;color:#1a1100;display:grid;place-items:center;font-weight:800;font-size:20px}'
+'.pfd h2{margin:0;font-size:20px;font-family:"EB Garamond",Georgia,serif}.pfd header p{margin:0;color:var(--pm);font-size:13px}.pfd .x{margin-left:auto;border:0;background:transparent;color:inherit;font-size:26px;line-height:1;cursor:pointer;padding:4px 10px;border-radius:8px}.pfd .x:hover{background:#8883}'
+'.pfd form{padding:14px 18px 18px}.pfd fieldset{border:0;padding:0;margin:0 0 14px}.pfd legend{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#c96f10;padding:0 0 6px}:root[data-theme=dark] .pfd legend{color:#ee9232}'
+'.pfg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px}.pfg .w{grid-column:1/-1}@media (max-width:560px){.pfg{grid-template-columns:minmax(0,1fr)}}'
+'.pfd label{display:block;font-size:13px;font-weight:700;color:var(--pm)}.pfd input[type=text],.pfd input[type=email],.pfd input[type=tel],.pfd select,.pfd textarea{display:block;width:100%;margin-top:3px;font:inherit;font-weight:400;color:var(--pf);background:var(--pi);border:1.5px solid var(--pl);border-radius:9px;padding:9px 11px;min-height:42px}.pfd textarea{min-height:76px;resize:vertical}'
+'.pfd input:focus,.pfd select:focus,.pfd textarea:focus{outline:3px solid #e8890c55;border-color:#e8890c}'
+'.pfd .ck{display:flex;flex-wrap:wrap;gap:6px 16px}.pfd .ck label{display:flex;gap:7px;align-items:center;font-weight:600;color:var(--pf);cursor:pointer}.pfd .ck input{width:18px;height:18px;accent-color:#e8890c}'
+'.pfd .ft{display:flex;gap:10px;align-items:center;flex-wrap:wrap;border-top:1px solid var(--pl);padding-top:14px}.pfd .st{flex:1;min-width:200px;font-size:13px;color:var(--pm)}.pfd .st b.ok{color:#1d7a3c}:root[data-theme=dark] .pfd .st b.ok{color:#6fd08c}.pfd .st b.warn{color:#b3261e}:root[data-theme=dark] .pfd .st b.warn{color:#ff8a80}'
+'.pfd .bt{font:700 14px inherit;font-family:inherit;min-height:42px;padding:8px 20px;border-radius:21px;border:0;background:#e8890c;color:#1a1100;cursor:pointer}.pfd .bt.sec{background:transparent;color:var(--pf);border:1.5px solid var(--pl)}.pfd .bt:focus-visible{outline:3px solid #e8890c;outline-offset:2px}'
+'.pfd .note{margin:0 0 12px;font-size:13px;color:var(--pm);background:var(--pi);border-left:4px solid #e8890c;border-radius:8px;padding:8px 12px}';
var ps=document.createElement('style');ps.textContent=pcss;document.head.appendChild(ps);
function lk(){return 'aeroguard-profile:'+((acct&&(acct.homeAccountId||acct.username))||'x').toLowerCase()}
function lget(){try{return JSON.parse(localStorage.getItem(lk())||'null')}catch(e){return null}}
function lset(p){try{localStorage.setItem(lk(),JSON.stringify(p));return true}catch(e){return false}}
function loadMsal(cb){if(window.msal)return cb();var t=document.createElement('script');t.src='https://cdn.jsdelivr.net/npm/@azure/msal-browser@2.38.3/lib/msal-browser.min.js';t.onload=cb;t.onerror=function(){cb()};document.head.appendChild(t)}
function app(){if(pca)return pca;if(!window.msal)return null;pca=new window.msal.PublicClientApplication({auth:{clientId:MS.cid,authority:'https://login.microsoftonline.com/'+MS.tid,redirectUri:HUBURL},cache:{cacheLocation:'localStorage'}});return pca}
function initial(n){return ((n||'').trim()[0]||'?').toUpperCase()}
function addChip(){document.querySelectorAll('.pfb,.sbsi').forEach(function(x){x.remove()});
 var host=document.querySelector('.sbin')||document.querySelector('.top .in'),tg=host&&host.querySelector('.tgl');
 if(document.getElementById('who')&&document.getElementById('av')){['av','nm'].forEach(function(i){var e=document.getElementById(i);if(e&&!e.dataset.pf){e.dataset.pf=1;e.setAttribute('role','button');e.tabIndex=0;e.title='Edit my profile';e.onclick=openProfile;e.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();openProfile()}}}});return}
 if(!host)return;
 var el;if(acct){el=document.createElement('button');el.type='button';el.className='pfb';el.title='My profile';el.innerHTML='<span class="av"></span><span class="n"></span>';el.querySelector('.av').textContent=initial(acct.name||acct.username);el.querySelector('.n').textContent=(acct.name||acct.username||'').split(' ')[0];el.setAttribute('aria-label','My profile: '+(acct.name||acct.username));el.onclick=openProfile}
 else{el=document.createElement('a');el.className='sbsi sbhome';el.href=ROOT+'hub/?signin=1';el.textContent='Sign in'}
 if(tg)host.insertBefore(el,tg);else host.appendChild(el)}
/* Owner only: Site health link in the footer's Help column. */
function ownerFoot(){try{if(!acct||!rName(acct.name||'','Hayden Furgeson'))return;var f=document.querySelector('footer');if(!f||f.querySelector('a[data-owner-health]'))return;
 var a=document.createElement('a');a.href=ROOT+'hub/health/';a.textContent='Site health';a.setAttribute('data-owner-health','1');
 var hs=[].slice.call(f.querySelectorAll('h4')).filter(function(h){return /^help$/i.test(h.textContent.trim())});
 var box=hs.length?hs[0].parentNode:(f.querySelector('.sfi')||f);box.appendChild(a)}catch(e){}}
function initAcct(){loadMsal(function(){var a=app();if(!a){return}Promise.resolve(a.initialize?a.initialize():0).then(function(){return ownMsal?null:a.handleRedirectPromise().catch(function(){return null})}).then(function(){acct=a.getAllAccounts()[0]||null;addChip();ownerFoot();roleInit()}).catch(function(){addChip()})})}

/* ---------- Roles: students do not see instructor-only links (display only; the instructor tools still check access themselves) ---------- */
var RMGMT=['Bjarki Arnarson','Jay Meade','Eric Noel','Hayden Furgeson'];
function rWords(t){return String(t||'').toLowerCase().replace(/[^a-z\s]/g,' ').split(/\s+/).filter(Boolean)}
function rName(n,m){var x=rWords(n),y=rWords(m);return x.length>1&&y.every(function(w){return x.indexOf(w)>-1})}
function roleApply(r){
 if(r!=='student'&&r!=='instructor')return;
 document.documentElement.setAttribute('data-role',r);
 if(r==='instructor'){instrApply();return}
 if(r!=='student')return;
 [].forEach.call(document.querySelectorAll('a[href]'),function(a){var u=a.getAttribute('href')||'';if(/(^|\/)hub\/instructors\/?$|^instructors\/?$|^\.\.\/instructors\/?$/.test(u.split('#')[0].split('?')[0])){var w=a.closest('.dd')||a;w.style.display='none';w.setAttribute('data-role-hidden','1')}});
 if(/\/hub\/instructors\/?(index\.html)?$/.test(location.pathname)){var c=document.getElementById('content');if(c&&!c.getAttribute('data-role-note')){c.setAttribute('data-role-note','1');c.innerHTML='<div class="note" style="display:block;margin:10px 0"><b>This page is for AeroGuard instructors.</b> <a href="'+ROOT+'hub/students/">Go to student tools</a>.</div>'}}}
/* Instructors do not see student tools: no Students menu, no "submit a score report" buttons, and FAA score reports opens the folder of submitted reports. Display only. */
var FAA_FOLDER='https://transpacacademy.sharepoint.com/sites/AeroGuardDVTGroundTraining/Shared%20Documents/FAA%20Score%20Reports';
function instrApply(){
 /* The site owner keeps the student tools so he can test them; add ?view=instructor to any page to preview the instructor view, ?view=all to go back. */
 try{var q=(location.search.match(/[?&]view=(\w+)/)||[])[1];if(q==='instructor'||q==='all')localStorage.setItem('aeroguard-view',q)}catch(e){}
 var own=false;try{own=acct&&rName(acct.name||'','Hayden Furgeson')&&localStorage.getItem('aeroguard-view')!=='instructor'}catch(e){}
 if(own)return;
 if(!document.getElementById('agInstrCss')){var st=document.createElement('style');st.id='agInstrCss';st.textContent='html[data-role="instructor"] .snavcta,html[data-role="instructor"] .fpop,html[data-role="instructor"] a.fsub{display:none!important}html[data-role="instructor"] #how,html[data-role="instructor"] #in,html[data-role="instructor"] #up{display:none!important}';document.head.appendChild(st)}
 [].forEach.call(document.querySelectorAll('.snav a,.top .nav a'),function(a){var u=(a.getAttribute('href')||'').split('#')[0].split('?')[0];if(/(^|\/)hub\/students\/?$|^students\/?$|^\.\.\/students\/?$/.test(u)&&!a.closest('.ddm')){var w=a.closest('.dd')||a;w.style.display='none';w.setAttribute('data-role-hidden','1')}});
 [].forEach.call(document.querySelectorAll('a[href]'),function(a){if(a.classList.contains('snavcta')||a.classList.contains('fsub'))return;var u=(a.getAttribute('href')||'').split('#')[0].split('?')[0];if(/(^|\/)faa-reports\/?(index\.html)?$/.test(u)&&!a.closest('.sfi,footer')){a.setAttribute('href',FAA_FOLDER);a.setAttribute('target','_blank');a.setAttribute('rel','noopener');if(a.closest('.ddm'))a.textContent='FAA score reports (submitted)'}});
 if(/\/faa-reports\/?(index\.html)?$/.test(location.pathname)&&!document.getElementById('agInstrNote')){var h=document.querySelector('header');if(h){var n=document.createElement('div');n.id='agInstrNote';n.className='card';n.style.cssText='margin:14px 0';n.innerHTML='<b>Submitted FAA score reports</b><p class="mut" style="margin:6px 0 10px">Students upload their reports here. As an instructor you can open the reports they have submitted.</p><a class="b" href="'+FAA_FOLDER+'" target="_blank" rel="noopener" style="display:inline-block;text-decoration:none;padding:11px 18px;border-radius:8px;background:var(--or,#e8890c);color:#1c1c1e;font-weight:700">Open submitted reports</a>';h.after(n)}}
}
window.__agRole=roleApply;
async function roleInit(){
 if(!acct)return;var key='aeroguard-role:'+(acct.username||'').toLowerCase(),c=null;
 try{c=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
 if(c&&c.r&&Date.now()-c.t<12*3600e3){roleApply(c.r);return}
 try{var a=app();if(!a)return;var tk=(await a.acquireTokenSilent({scopes:['User.Read'],account:acct})).accessToken;
  var r=await fetch('https://graph.microsoft.com/v1.0/me?$select=jobTitle,displayName',{headers:{Authorization:'Bearer '+tk}});if(!r.ok)return;var j=await r.json();
  var inst=/instructor|cfi|cfii|chief|director|head of|\bvp\b|vice president|manager/i.test(j.jobTitle||'')||RMGMT.some(function(n){return rName(j.displayName||acct.name,n)});
  var role=inst?'instructor':'student';try{localStorage.setItem(key,JSON.stringify({r:role,t:Date.now()}))}catch(e){}roleApply(role)}catch(e){}}
async function gtoken(interactive){var a=app();if(!a||!acct)return null;try{return (await a.acquireTokenSilent({scopes:GSC,account:acct})).accessToken}catch(e){if(interactive){await a.acquireTokenRedirect({scopes:GSC,account:acct})}return null}}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var PROG=[['ppl','Private Pilot'],['ir','Instrument Rating'],['cpl','Commercial Pilot'],['cfi','CFI / CFII'],['other','Other']];
function openProfile(){
 if(document.querySelector('.pfo'))return;
 if(!acct){location.href=ROOT+'hub/?signin=1';return}
 var P=lget()||{},prev=document.activeElement;
 var o=document.createElement('div');o.className='pfo';
 var opt=function(v,list){return list.map(function(x){return '<option value="'+x+'"'+(P[v]===x?' selected':'')+'>'+x+'</option>'}).join('')};
 o.innerHTML='<div class="pfd" role="dialog" aria-modal="true" aria-labelledby="pft"><header><div class="av">'+esc(initial(acct.name||acct.username))+'</div><div><h2 id="pft">My profile</h2><p>'+esc(acct.username||'')+'</p></div><button class="x" type="button" aria-label="Close">&times;</button></header>'
 +'<form novalidate><p class="note">Only you can edit this. It is saved on this device and, once you allow it, in your own Microsoft account so it follows you to other devices. Instructors do not see it yet.</p>'
 +'<fieldset><legend>About you</legend><div class="pfg"><label>Full name<input type="text" name="name" autocomplete="name" value="'+esc(P.name||acct.name||'')+'"></label>'
 +'<label>Role<select name="role"><option value="">Choose one</option>'+opt('role',['USAF student','Pathway student','Instructor','Staff','Other'])+'</select></label>'
 +'<label>Campus<select name="campus"><option value="">Choose one</option>'+opt('campus',['Georgetown (GTU)','Deer Valley (DVT)','Other'])+'</select></label>'
 +'<label>Class or cohort<input type="text" name="cls" placeholder="For example, Class 27-03" value="'+esc(P.cls||'')+'"></label>'
 +'<label class="w">Instructor(s)<input type="text" name="instructor" placeholder="Names of your flight or ground instructors" value="'+esc(P.instructor||'')+'"></label></div></fieldset>'
 +'<fieldset><legend>Training program</legend><div class="ck">'+PROG.map(function(x){return '<label><input type="checkbox" name="prog" value="'+x[0]+'"'+((P.prog||[]).indexOf(x[0])>-1?' checked':'')+'>'+x[1]+'</label>'}).join('')+'</div></fieldset>'
 +'<fieldset><legend>Contact</legend><div class="pfg"><label>Preferred email<input type="email" name="email" autocomplete="email" value="'+esc(P.email||acct.username||'')+'"></label><label>Phone<input type="tel" name="phone" autocomplete="tel" value="'+esc(P.phone||'')+'"></label></div></fieldset>'
 +'<fieldset><legend>About me and goals</legend><div class="pfg"><label class="w">Certificates and ratings I hold<input type="text" name="certs" placeholder="For example, Private Pilot ASEL" value="'+esc(P.certs||'')+'"></label><label class="w">A little about me<textarea name="about">'+esc(P.about||'')+'</textarea></label><label class="w">My training goals<textarea name="goals">'+esc(P.goals||'')+'</textarea></label></div></fieldset>'
 +'<div class="ft"><div class="st" id="pst" aria-live="polite"></div><button class="bt sec" type="button" id="pso">Sign out</button><button class="bt" type="submit">Save profile</button></div></form></div>';
 document.body.appendChild(o);document.body.style.overflow='hidden';
 var f=o.querySelector('form'),st=o.querySelector('#pst');
 function say(h){st.innerHTML=h}
 function close(){o.remove();document.body.style.overflow='';document.removeEventListener('keydown',kd);if(prev&&prev.focus)prev.focus()}
 function kd(e){if(e.key==='Escape')close();else if(e.key==='Tab'){var q=[].slice.call(o.querySelectorAll('button,input,select,textarea,a[href]')).filter(function(x){return !x.disabled});if(!q.length)return;var a=q[0],z=q[q.length-1];if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}}
 document.addEventListener('keydown',kd);o.addEventListener('mousedown',function(e){if(e.target===o)close()});o.querySelector('.x').onclick=close;
 o.querySelector('#pso').onclick=function(){var a=app();try{a.logoutRedirect({account:acct,postLogoutRedirectUri:location.href.split('#')[0]})}catch(e){}};
 f.elements.name.focus();
 function read(){var d={prog:[]};[].forEach.call(f.elements,function(e){if(!e.name)return;if(e.name==='prog'){if(e.checked)d.prog.push(e.value)}else d[e.name]=e.value.trim()});d.updated=new Date().toISOString();return d}
 function fill(p){[].forEach.call(f.elements,function(e){if(!e.name||e.name==='prog')return;if(p[e.name]!=null)e.value=p[e.name]});[].forEach.call(f.querySelectorAll('input[name=prog]'),function(e){e.checked=(p.prog||[]).indexOf(e.value)>-1})}
 // pull the saved copy from the Microsoft account, if allowed
 (async function(){try{var t=await gtoken(false);if(!t){say('Saved on this device only. <button type="button" class="bt sec" id="pal" style="min-height:32px;padding:3px 12px">Allow saving to my Microsoft account</button>');var b=st.querySelector('#pal');if(b)b.onclick=function(){gtoken(true)};return}
  var r=await fetch(GURL,{headers:{Authorization:'Bearer '+t}});if(r.ok){var rp=await r.json();var lp=lget();if(rp&&(!lp||(rp.updated||'')>(lp.updated||''))){fill(rp);lset(rp)}say('<b class="ok">Synced</b> with your Microsoft account.')}else if(r.status===404){say('Not saved to your Microsoft account yet.')}else{say('<b class="warn">Microsoft account storage is not available</b> for this sign-in. Saving on this device only.')}}catch(e){say('Saved on this device only.')}})();
 f.onsubmit=async function(ev){ev.preventDefault();var d=read();if(d.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)){say('<b class="warn">Check the email address.</b>');f.elements.email.focus();return}
  var okl=lset(d);say('Saving...');
  try{var t=await gtoken(false);if(!t){say((okl?'<b class="ok">Saved on this device.</b> ':'<b class="warn">Could not save on this device.</b> ')+'<button type="button" class="bt sec" id="pal" style="min-height:32px;padding:3px 12px">Allow saving to my Microsoft account</button>');var b=st.querySelector('#pal');if(b)b.onclick=function(){gtoken(true)};return}
   var r=await fetch(GURL,{method:'PUT',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(d)});
   if(r.ok||r.status===201)say('<b class="ok">Saved</b> to your Microsoft account and this device.');else say('<b class="warn">Saved on this device only.</b> Your Microsoft account did not accept it (error '+r.status+').')}
  catch(e){say(okl?'<b class="ok">Saved on this device.</b> Could not reach your Microsoft account.':'<b class="warn">Could not save.</b>')}};
}
initAcct();
})();

var SCR=(document.currentScript&&document.currentScript.getAttribute('data-root'))||'';
/* Site search: static index, opens from the magnifier in the header or the "/" key */
(function(){
var I=[
['Endorsement slips','Print knowledge-area endorsement slips for PPL, IR and CPL logbooks','','logbook ppl ir cpl flightready'],
['Practice test scores','Instructor view of student practice scores and who is ready to endorse','scores/','students ready endorse'],
['E-signature','Adopt your signature and sign training records (AC 120-78B)','signature/','sign records verification'],
['FAA written score reports','Upload your Airman Knowledge Test report','faa-reports/','airman knowledge test upload'],
['Private Pilot online course','23 ground lessons, start to finish, with a check after each','course/','ppl lessons ground school'],
['Homework and grades','PPL and IR worksheets online','homework/','worksheets assignments'],
['Graded homework (instructors)','See every graded worksheet in one list','homework/#graded','graded assignments grading instructor'],
['Piper Archer III AOM study app','Study cards, lessons, quizzes and the AOM exam','aom/','archer aom g1000 exam flash cards'],
['Knowledge test practice','Private and Instrument knowledge test practice with score tracking','study/','written exam practice questions'],
['Normal landings video and quiz','Video with transcript and checkpoint questions','landings/','landing pattern flaps callouts'],
['AeroGuard videos','Ground school lessons and campus videos','videos/','youtube'],
['FAA Handbook Library','PHAK, Weight and Balance, Risk Management, Plane Sense and more','library/','handbooks figures phak afh ifr'],
['Left-turning tendencies','Torque, gyroscopic precession, slipstream and P-factor','left-turning-tendencies.html','p-factor torque'],
['Density Altitude Explorer','Elevation, altimeter and temperature to density altitude','teaching/density-altitude/','performance hot high'],
['Crosswind Component Calculator','Headwind and crosswind from runway and wind','teaching/crosswind/','wind runway landing'],
['Angle of Attack and Stalls','Critical angle of attack and stall speed in turns','teaching/stall-aoa/','stall aoa load factor bank'],
['Weight and Balance Practice','Load a practice airplane and watch the CG','teaching/weight-balance/','cg moment arm envelope'],
['E6B practice trainer','A rotatable E6B you can turn and plot on, with practice problems and a how-to guide.','teaching/e6b-trainer/','e6b trainer practice rotate wind side calculator side plot dot slide rose'],['Flight computer (E6B)','Time and distance, fuel, wind triangle and descent planning.','teaching/e6b/','e6b flight computer wind triangle fuel descent time speed distance'],['VOR and CDI trainer','Drag the airplane, turn the OBS and watch the needle and TO/FROM flag.','teaching/vor-cdi/','vor cdi obs radial navigation needle'],['Holding entry trainer','See direct, parallel and teardrop entries, then practice.','teaching/holding/','holding pattern entry direct parallel teardrop instrument'],['METAR decoder','Paste a METAR and see each group decoded with the flight category.','teaching/metar/','metar weather decoder taf flight category ifr vfr'],['Pitot-static simulator','Block the pitot or static port and see what each instrument does.','teaching/pitot-static/','pitot static airspeed altimeter vsi instruments failure'],['Airspace Classes','Class A, B, C, D, E and G: entry rules and VFR minimums','teaching/airspace/','bravo charlie delta vfr minimums'],
["Flashcards","Study the questions you miss most. Missed cards come back sooner.","teaching/flashcards/","flashcards study spaced repetition questions review"],["Daily question","One FAA-style question a day. Keep your streak going.","teaching/daily/","daily question streak practice"],["Oral exam prep","Practice checkride oral questions out loud, then reveal a model answer.","teaching/oral-prep/","oral exam checkride dpe practice"],["Stage 1 oral practice","All 198 PPL Stage 1 oral stage check questions: drill, mock oral and checklist, plus the PDF study guide.","teaching/stage-oral/","stage check oral stage 1 ppl study guide questions mock"],["Weak-area dashboard","See which topics need work and jump to the matching lesson.","teaching/weak-areas/","weak areas dashboard progress scores topics"],["Checkride readiness checklist","Check off the private pilot requirements and print the list.","teaching/checkride/","checkride checklist requirements 61.109 practical test"],["Flight computer drills","Ten quick time, fuel, wind and density altitude problems.","teaching/e6b-drills/","e6b drills math practice crosswind fuel time"],["Radio call practice","Pick the best radio call for each situation.","teaching/radio-sim/","radio calls phraseology atc communication practice"],["Preflight weather practice","Decode a random METAR and make the go or no-go call.","teaching/preflight-wx/","preflight weather metar go no-go decode"],["Sectional chart symbol trainer","Learn airport, obstruction, navaid and airspace symbols.","teaching/sectional-trainer/","sectional chart symbols legend airspace trainer"],["Aircraft systems explorer","Tap the parts of fuel, electrical, ignition and vacuum systems. Try failures.","teaching/systems-explorer/","systems fuel electrical ignition vacuum pitot failure engine"],["Airport diagram quiz","Pick the best runway for the wind and learn runway numbers.","teaching/airport-quiz/","airport runway diagram wind quiz numbers"],["Crosswind landing challenge","A short game: crab, straighten and flare for a smooth landing.","teaching/landing-game/","landing game crosswind crab flare"],["Printable handouts","Quick-reference cards for class: PAVE, radio calls, weather minimums and more.","teaching/handouts/","handouts printable cards quick reference"],["Aviation glossary","Short definitions for ground school terms.","teaching/glossary/","glossary definitions terms dictionary"],["Saved and recent pages","Pages you starred, pages you visited and offline status.","hub/saved/","saved bookmarks recent offline"],["Lesson plan generator","One-page plan with time outline, teaching aids and check questions.","teaching/lesson-plan/","lesson plan generator instructor class"],["Class progress","Grades, written exams, roster and stage checks from Power BI on one page.","hub/progress/","class progress grades roster power bi stage check"],["ACS code tracker","Track every private pilot ACS task and paste the codes from your knowledge test report.","teaching/acs-tracker/","acs code tracker aktr knowledge test report tasks private pilot standards"],["My FlightReady progress","Log in to FlightReady to see your lessons, exam scores and what is left","https://tom.flightready.net/login","flightready progress grades exams lessons training record login"],["Study Tools","Every practice tool, simulator and reference in one place","hub/tools/","tools study practice simulators references flashcards calculators all"],['Resources and FAA links','FAA references, teaching pages and study tools','hub/resources/','iacra psi faa'],
['Contact and Help','Who to contact and how to get help','hub/contact/','it help desk support'],
['Report a bug','Tell us what is broken or wrong on the site','hub/bugs/','bug issue problem feedback broken error'],['Power BI: Academic Dashboard','Overview of academics for the Academics workspace.','hub/reports/#academic-dashboard','power bi report academics'],['Power BI: Academic Schedule','Academic schedule report.','hub/reports/#academic-schedule','power bi report academics'],['Power BI: Academic Schedule - Bjarki V1','Version of the academic schedule report for Bjarki.','hub/reports/#academic-schedule-bjarki-v1','power bi report academics'],['Power BI: Cathay GSIP Weekly tracker','Weekly tracker for the Cathay GSIP program.','hub/reports/#cathay-gsip-weekly-tracker','power bi report academics'],['Power BI: FAA Written Exam Student Audit Tool','Audit of FAA written exam records by student.','hub/reports/#faa-written-exam-student-audit-tool','power bi report academics'],['Power BI: FAA Written Exams','FAA written exam results by class.','hub/reports/#faa-written-exams','power bi report academics'],['Power BI: Ground School Grades','Ground school grades.','hub/reports/#ground-school-grades','power bi report academics'],['Power BI: Ground School Roster','Ground school class roster.','hub/reports/#ground-school-roster','power bi report academics'],['Power BI: Missing Flight Ready Completion','Students with missing FlightReady completions.','hub/reports/#missing-flight-ready-completion','power bi report academics'],['Power BI: Stage Check Oral Unsat Tracking','Tracking of unsatisfactory stage check orals.','hub/reports/#stage-check-oral-unsat-tracking','power bi report academics'],['Instructor Tools','Endorsements, scores and e-signature','hub/instructors/',''],
['Student Tools','Course, study apps, practice tests and homework','hub/students/','']];
[['Pilot\'s Handbook of Aeronautical Knowledge (PHAK)','FAA-H-8083-25','library/','phak handbook faa'],['Airplane Flying Handbook (AFH)','FAA-H-8083-3','library/','afh maneuvers handbook'],['Instrument Flying Handbook','FAA-H-8083-15','library/','ifh instrument handbook'],['Aviation Instructor\'s Handbook','FAA-H-8083-9','library/','aih instructor handbook'],['Aircraft Weight and Balance Handbook','FAA-H-8083-1','library/','handbook cg loading'],['Risk Management Handbook','FAA-H-8083-2','library/','handbook adm pave imsafe'],['Plane Sense','FAA-H-8083-19','library/','handbook aircraft ownership'],['Aviation Maintenance Technician Handbooks','General, Airframe, Powerplant','library/','amt handbook']].forEach(function(x){I.push(x)});
var L=[["1.1","Aircraft Systems I","Engines, ignition, fuel, induction and oil"],["1.2","Aircraft Systems II","Controls, electrical and environmental"],["1.3","Aircraft Systems III","Pitot-static instruments"],["1.4","Aircraft Systems IV","Gyroscopic instruments and compass"],["2.5","Aircraft Airworthiness","Documents and inspections"],["2.6","Airport Operations","Signs, markings and lighting"],["2.7","National Airspace System","Classes, equipment and communications"],["2.8","Use of Aeronautical Charts","Sectional charts"],["3.9","Weather Theory I","Atmosphere, wind and clouds"],["3.10","Weather Theory II","Fronts, icing and thunderstorms"],["3.11","Weather Products I","Briefings, METAR and TAF"],["3.12","Weather Products II","NOTAMs, advisories and PIREPs"],["4.13","Principles of Flight I","Lift, drag and the four forces"],["4.14","Principles of Flight II","Stability and left-turning tendencies"],["4.15","Principles of Flight III","Maneuvering forces and load factor"],["4.16","Aircraft Performance","Factors, charts and weight and balance"],["5.17","Pilot Privileges and Limitations","Certificates and medicals"],["5.18","Federal Aviation Regulations","Part 91 general operating rules"],["5.19","Aeronautical Decision Making","Risk and judgment"],["5.20","Aeromedical Factors","Hypoxia, illusions and fitness"],["6.21","Aircraft Navigation","Pilotage, dead reckoning, VOR and GPS"],["6.22","Flight Planning I","The VFR navigation log"],["6.23","Flight Planning II","Completing the navigation log"]];
L.forEach(function(l){I.push(['Lesson '+l[0]+': '+l[1],l[2],'course/#'+l[0],'course lesson ppl'])});
var ROOT=(SCR)||'';function U(u){return /^https?:/.test(u)?u:ROOT+u}
function css(){var s=document.createElement('style');s.textContent='.srb{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid #8886;background:transparent;color:inherit;cursor:pointer;display:inline-grid;place-items:center;margin-right:6px;vertical-align:middle}.srb:hover{background:#8883}.srb:focus-visible{outline:3px solid #e8890c;outline-offset:2px}.srb svg{width:18px;height:18px}.sro{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.55);display:none;padding:max(12px,env(safe-area-inset-top,0px)) 14px 14px}.sro.on{display:block}.srp{max-width:640px;margin:8vh auto 0;background:#fff;color:#1d1d1f;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.4);overflow:hidden}:root[data-theme=dark] .srp{background:#232325;color:#f3f1ee}.srp input{width:100%;font:600 17px Avenir,"Nunito Sans",system-ui,sans-serif;padding:16px 18px;border:0;border-bottom:1px solid #8884;background:transparent;color:inherit;outline:none}.srr{max-height:58vh;overflow:auto;padding:6px}.srr a{display:block;padding:9px 12px;border-radius:8px;text-decoration:none;color:inherit}.srr a b{display:block;font:700 15px Avenir,"Nunito Sans",system-ui,sans-serif}.srr a span{font-size:13px;color:#777}.srr a:hover,.srr a.sel{background:#8882;box-shadow:inset 3px 0 0 #e8890c}.srf{position:relative;flex:0 1 220px;min-width:120px;margin-left:auto;display:flex;align-items:center}.srf>svg{position:absolute;left:12px;width:16px;height:16px;opacity:.7;pointer-events:none}.srf input{width:100%;box-sizing:border-box;height:38px;border-radius:19px;border:1px solid #8886;background:#8821;color:inherit;font:600 14px Avenir,"Nunito Sans",system-ui,sans-serif;padding:0 14px 0 36px;outline:none}.srf input:focus{border-color:#e8890c;box-shadow:0 0 0 3px #e8890c55}.srd{display:none;position:absolute;top:44px;right:0;width:min(420px,92vw);max-height:60vh;overflow:auto;background:#fff;color:#1d1d1f;border-radius:12px;box-shadow:0 16px 48px rgba(0,0,0,.4);padding:6px;z-index:210}:root[data-theme=dark] .srd{background:#232325;color:#f3f1ee}.srd.on{display:block}.srd a{display:block;padding:9px 12px;border-radius:8px;text-decoration:none;color:inherit}.srd a b{display:block;font:700 14px Avenir,"Nunito Sans",system-ui,sans-serif}.srd a span{font-size:12px;color:#777}.srd a:hover,.srd a.sel{background:#8882;box-shadow:inset 3px 0 0 #e8890c}.srd .srn{padding:12px}.hs .srb{display:none}@media(max-width:1280px){.srf{flex-basis:150px;min-width:110px}}@media(max-width:760px){.srf{display:none}.hs .srb{display:inline-grid}}.srn{padding:16px;color:#777;font-size:14px}.srh{padding:8px 16px;font-size:12px;color:#777;border-top:1px solid #8883}';document.head.appendChild(s)}
function mk(){var o=document.createElement('div');o.className='sro';o.innerHTML='<div class="srp" role="dialog" aria-label="Search the site"><input type="search" placeholder="Search tools, lessons, handbooks..." aria-label="Search" autocomplete="off"><div class="srr"></div><div class="srh">Press / to search anywhere, Esc to close</div></div>';document.body.appendChild(o);return o}
function init(){css();var o=mk(),inp=o.querySelector('input'),res=o.querySelector('.srr'),sel=0,cur=[];
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function find(q){q=q.trim().toLowerCase();var ws=q.split(/\s+/).filter(Boolean);
 return I.map(function(x){var h=(x[0]+' '+x[1]+' '+x[3]).toLowerCase(),sc=0;if(!ws.length)return x[2].indexOf('course/#')===0?null:{x:x,s:1};
  for(var i=0;i<ws.length;i++){if(h.indexOf(ws[i])<0)return null;sc+=x[0].toLowerCase().indexOf(ws[i])>-1?3:1}return{x:x,s:sc}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,12)}
function html(c){return c.length?c.map(function(r,i){return '<a href="'+U(r.x[2])+'"'+(i?'':' class="sel"')+'><b>'+esc(r.x[0])+'</b><span>'+esc(r.x[1])+'</span></a>'}).join(''):'<div class="srn">No matches. Try another word, like "weather" or "weight".</div>'}
function draw(){cur=find(inp.value);sel=0;res.innerHTML=html(cur)}
function mark(){[].forEach.call(res.children,function(a,i){a.classList.toggle('sel',i===sel);if(i===sel&&a.scrollIntoView)a.scrollIntoView({block:'nearest'})})}
function open(){o.classList.add('on');inp.value='';draw();setTimeout(function(){inp.focus()},30)}
function close(){o.classList.remove('on')}
inp.addEventListener('input',draw);
o.addEventListener('click',function(e){if(e.target===o)close()});
document.addEventListener('keydown',function(e){var t=e.target&&e.target.tagName;
 if(o.classList.contains('on')){if(e.key==='Escape')close();else if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(cur.length-1,sel+1);mark()}else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,sel-1);mark()}else if(e.key==='Enter'&&cur[sel]){location.href=U(cur[sel].x[2])}return}
 if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(t||'')&&!(e.target&&e.target.isContentEditable)){e.preventDefault();open()}});
var b=document.createElement('button');b.type='button';b.className='srb';b.setAttribute('aria-label','Search the site');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';b.onclick=function(){open()};
var host=document.querySelector('.top .in')||document.querySelector('.sbin');
if(host){var f=document.createElement('div');f.className='srf';f.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="Search everything..." aria-label="Search everything" autocomplete="off"><div class="srd"></div>';
 var fi=f.querySelector('input'),fd=f.querySelector('.srd'),fc=[],fs=0;
 function fdraw(){fc=find(fi.value);fs=0;fd.innerHTML=html(fc);fd.classList.add('on')}
 function fmark(){[].forEach.call(fd.children,function(a,i){a.classList.toggle('sel',i===fs)})}
 fi.addEventListener('focus',fdraw);fi.addEventListener('input',fdraw);
 fi.addEventListener('keydown',function(e){if(e.key==='Escape'){fd.classList.remove('on');fi.blur()}else if(e.key==='ArrowDown'){e.preventDefault();fs=Math.min(fc.length-1,fs+1);fmark()}else if(e.key==='ArrowUp'){e.preventDefault();fs=Math.max(0,fs-1);fmark()}else if(e.key==='Enter'&&fc[fs]){location.href=U(fc[fs].x[2])}});
 document.addEventListener('mousedown',function(e){if(!f.contains(e.target))fd.classList.remove('on')});
 var oo=open;open=function(){if(f.offsetParent!==null){fi.focus()}else oo()};
 window.__srf=f;document.documentElement.classList.add('hs')}
function place(){if(window.__srf&&!window.__srf.parentNode){var t0=document.querySelector('.top .in .tgl,.sbin .tgl');if(t0)t0.parentNode.insertBefore(window.__srf,t0)}var t=document.querySelector('.tgl');if(t&&t.parentNode&&!document.querySelector('.srb'))t.parentNode.insertBefore(b,t)}
place();setTimeout(place,400);setTimeout(place,1500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* Saved pages, recent pages, offline support and glossary hints. */
(function(){
var sc=document.currentScript,ROOT=(sc&&sc.getAttribute('data-root'))||'',P=location.pathname.replace(/index\.html$/,'');
function g(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function title(){return (document.title||P).replace(/\s*\|\s*AeroGuard.*$/,'')}
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
/* recent pages */
try{if(!/\/hub\/saved\/$/.test(P)){var r=g('aeroguard-recent').filter(function(x){return x.u!==P});r.unshift({t:title(),u:P});s('aeroguard-recent',r.slice(0,8))}}catch(e){}
/* manifest and offline worker */
try{if(!document.querySelector('link[rel=manifest]')){var m=document.createElement('link');m.rel='manifest';m.href=ROOT+'manifest.webmanifest';document.head.appendChild(m)}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register(ROOT+'sw.js').catch(function(){})}catch(e){}
/* save button */
ready(function(){if(document.querySelector('[data-nobm]'))return;var st=document.createElement('style');st.textContent='.bmk{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:55;width:42px;height:42px;border-radius:50%;border:1px solid #8886;background:var(--card,#fff);color:var(--ink,#1c1c1e);font:700 20px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.2);display:grid;place-items:center;padding:0}.bmk:hover{border-color:#e8890c}.bmk:focus-visible{outline:3px solid #e8890c;outline-offset:2px}.bmk.on{color:#e8890c}@media print{.bmk{display:none}}';document.head.appendChild(st);
var b=document.createElement('button');b.type='button';b.className='bmk';
function saved(){return g('aeroguard-saved').some(function(x){return x.u===P})}
function paint(){var on=saved();b.className='bmk'+(on?' on':'');b.textContent=on?'\u2605':'\u2606';b.setAttribute('aria-pressed',on);b.title=on?'Saved. Tap to remove':'Save this page';b.setAttribute('aria-label',b.title)}
b.onclick=function(){var a=g('aeroguard-saved');if(saved())a=a.filter(function(x){return x.u!==P});else a.unshift({t:title(),u:P});s('aeroguard-saved',a.slice(0,30));paint()};paint();document.body.appendChild(b)});
/* glossary hints on teaching pages */
if(/\/teaching\//.test(P)&&!/\/teaching\/glossary\//.test(P)){var gs=document.createElement('script');gs.src=ROOT+'teaching/glossary.js';gs.onload=function(){ready(wrap)};document.head.appendChild(gs)}
function wrap(){var G=window.AGG,main=document.querySelector('main');if(!G||!main)return;
 var SK='A,BUTTON,INPUT,SELECT,TEXTAREA,OPTION,H1,H2,H3,H4,SUMMARY,SVG,SCRIPT,STYLE,LABEL,TH,CODE,CANVAS',SKC=/(^|\s)(q|opt|tag|gl|out|tabx|btn|chip|fc|stat|val|mono)(\s|$)/;
 function ok(n){var L=SK.split(',');for(var e=n.parentNode;e&&e!==main;e=e.parentNode){if(e.nodeType!==1)continue;if(L.indexOf(e.tagName.toUpperCase())>=0)return false;var c=typeof e.className==='string'?e.className:'';if(SKC.test(c))return false}return true}
 var terms=G.filter(function(x){return x.t!=='VA'}).sort(function(a,b){return b.t.length-a.t.length}).map(function(x){var abbr=/[A-Z]{2}/.test(x.t)&&x.t===x.t.toUpperCase()||/^V[A-Z]?[a-z]?$/.test(x.t);return{t:x.t,d:x.d,re:new RegExp('(^|[^A-Za-z0-9-])('+x.t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z0-9-])',abbr?'':'i'),used:false}});
 var w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT,null),nodes=[],n;while((n=w.nextNode()))if(n.nodeValue.trim().length>3&&ok(n))nodes.push(n);
 nodes.forEach(function(n){for(var i=0;i<terms.length;i++){var t=terms[i];if(t.used)continue;var m=t.re.exec(n.nodeValue);if(!m)continue;var at=m.index+m[1].length,txt=n.nodeValue,sp=document.createElement('span');sp.className='gl';sp.tabIndex=0;sp.setAttribute('data-d',t.d);sp.setAttribute('role','button');sp.textContent=txt.substr(at,m[2].length);var par=n.parentNode,after=document.createTextNode(txt.slice(at+m[2].length));n.nodeValue=txt.slice(0,at);par.insertBefore(sp,n.nextSibling);par.insertBefore(after,sp.nextSibling);t.used=true;break}});
 var st=document.createElement('style');st.textContent='.gl{border-bottom:1px dotted currentColor;cursor:help}#gltip{position:fixed;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:90;width:min(520px,calc(100vw - 24px));background:#1d1d1f;color:#fff;padding:10px 14px;border-radius:10px;font:500 14px/1.45 Avenir,"Nunito Sans",system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35)}#gltip b{color:#f5a623}@media print{#gltip{display:none}}';document.head.appendChild(st);
 var tip=document.createElement('div');tip.id='gltip';tip.hidden=true;tip.setAttribute('role','tooltip');document.body.appendChild(tip);
 function show(e){tip.innerHTML='<b></b>: <span></span>';tip.querySelector('b').textContent=e.textContent;tip.querySelector('span').textContent=e.getAttribute('data-d');tip.hidden=false}
 document.addEventListener('mouseover',function(ev){var e=ev.target.closest&&ev.target.closest('.gl');if(e)show(e)});document.addEventListener('mouseout',function(ev){if(ev.target.closest&&ev.target.closest('.gl'))tip.hidden=true});
 document.addEventListener('focusin',function(ev){var e=ev.target.closest&&ev.target.closest('.gl');if(e)show(e)});document.addEventListener('focusout',function(){tip.hidden=true});
 document.addEventListener('click',function(ev){var e=ev.target.closest&&ev.target.closest('.gl');if(e)show(e);else tip.hidden=true})}
})();
/* Holiday theme: lights, snow and a Santa hat from Dec 1 to Dec 25. Add ?xmas=1 to any page to preview, ?xmas=0 to turn it off. */
(function(){
var d=new Date(),m=d.getMonth(),day=d.getDate(),on=(m===11&&day<=25),KEY='aeroguard-xmas',q=/[?&]xmas=([01])/.exec(location.search);
try{if(q)sessionStorage.setItem(KEY+'-force',q[1])}catch(e){}
var force=null;try{force=sessionStorage.getItem(KEY+'-force')}catch(e){}
if(force==='1')on=true;else if(force==='0')on=false;
if(!on)return;
var sc=document.currentScript,ROOT=(sc&&sc.getAttribute('data-root'))||'';
var hat="url(\"data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 80"><defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef4a3f"/><stop offset=".5" stop-color="#c8102e"/><stop offset="1" stop-color="#76091a"/></linearGradient><linearGradient id="d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a0f1e"/><stop offset="1" stop-color="#560510"/></linearGradient><radialGradient id="w" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#f2f2ef"/><stop offset="1" stop-color="#c2c6cc"/></radialGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f0f0ec"/><stop offset="1" stop-color="#bfc3c9"/></linearGradient></defs><path d="M64 30c9 2 15 7 18 15l6-2c-3-10-12-16-23-17z" fill="url(#d)"/><path d="M14 60C15 37 29 14 52 10c15-2 28 4 34 18 2 5 2 10-1 14-4-8-11-13-21-14 4 10 6 20 6 30z" fill="url(#r)"/><path d="M31 56c2-13 8-26 18-35" fill="none" stroke="#ff8a7c" stroke-width="2" stroke-linecap="round" opacity=".45"/><path d="M61 29c3 8 4 17 4 27" fill="none" stroke="#4a040d" stroke-width="1.6" stroke-linecap="round" opacity=".4"/><path d="M15 60c15 3 34 2 51-2" fill="none" stroke="#4a040d" stroke-width="3" opacity=".25"/><path d="M94.0 45.7Q94.2 47.0 94.1 48.3Q94.0 49.6 93.6 51.0Q93.2 52.3 92.1 53.1Q91.0 53.9 89.9 54.6Q88.8 55.3 87.6 55.9Q86.4 56.5 85.0 56.4Q83.7 56.2 82.4 55.9Q81.0 55.7 79.9 54.9Q78.8 54.2 78.0 53.1Q77.1 52.1 76.3 50.9Q75.5 49.8 75.6 48.4Q75.8 47.0 75.9 45.7Q76.0 44.3 76.6 43.2Q77.2 42.0 78.0 40.9Q78.7 39.7 79.9 39.1Q81.1 38.5 82.4 38.1Q83.7 37.7 85.0 37.6Q86.4 37.4 87.6 37.9Q88.9 38.5 90.1 39.1Q91.3 39.8 92.3 40.7Q93.3 41.7 93.5 43.0Q93.8 44.4 94.0 45.7Z" fill="url(#w)"/><path d="M83.3 60.6Q83.3 61.3 83.0 61.9Q82.6 62.6 82.4 63.3Q82.2 64.0 81.0 64.7Q79.8 65.4 78.4 66.0Q77.0 66.7 75.7 67.4Q74.4 68.1 72.9 68.8Q71.3 69.5 68.9 70.0Q66.5 70.6 64.0 71.1Q61.5 71.6 58.6 71.9Q55.7 72.2 53.0 72.6Q50.3 73.0 47.5 73.2Q44.7 73.3 41.9 73.5Q39.1 73.6 36.4 73.6Q33.6 73.6 31.0 73.6Q28.3 73.6 25.4 73.7Q22.4 73.7 20.2 73.4Q17.9 73.2 15.8 72.8Q13.7 72.5 12.0 72.0Q10.2 71.6 9.4 71.0Q8.6 70.4 7.5 69.8Q6.3 69.3 5.3 68.7Q4.3 68.1 3.9 67.5Q3.5 66.8 3.6 66.1Q3.6 65.4 4.1 64.7Q4.6 64.0 6.5 63.3Q8.3 62.6 9.1 61.9Q9.9 61.2 11.5 60.5Q13.1 59.9 15.2 59.3Q17.4 58.7 19.8 58.2Q22.3 57.7 24.6 57.1Q26.8 56.6 29.6 56.2Q32.4 55.9 35.0 55.3Q37.5 54.8 40.4 54.5Q43.3 54.3 46.2 54.3Q49.0 54.2 51.8 54.2Q54.5 54.2 57.4 54.1Q60.4 54.0 62.7 54.2Q65.1 54.5 67.7 54.6Q70.2 54.8 72.3 55.2Q74.3 55.5 75.8 56.0Q77.2 56.5 78.5 57.0Q79.8 57.6 81.1 58.1Q82.3 58.6 82.8 59.3Q83.2 59.9 83.3 60.6Z" fill="url(#f)"/><path d="M12 62c18-4 42-6 64-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/></svg>')+"\")";
var css='.xlights{position:absolute;left:0;right:0;top:100%;height:20px;pointer-events:none;z-index:1;overflow-x:clip;overflow-y:visible;clip-path:inset(-4px 0 -22px 0)}'
+'.xlights:before{content:"";position:absolute;left:0;right:0;top:0;height:8px;border-bottom:2px solid #1b3a2b;border-radius:0 0 60% 60%/0 0 100% 100%;opacity:.8}'
+'.xlights i{position:absolute;top:5px;width:9px;height:13px;border-radius:50% 50% 55% 55%;box-shadow:0 0 8px 2px currentColor;animation:xtw 2.4s ease-in-out infinite}'
+'.xlights i:before{content:"";position:absolute;left:2px;top:-4px;width:5px;height:4px;background:#2b2b2b;border-radius:1px}'
+'@keyframes xtw{0%,100%{opacity:1}50%{opacity:.45}}@media (prefers-reduced-motion:reduce){.xlights i{animation:none}}'
+'.sb,.top{position:sticky}.xmas-hat{position:relative}.sbl,.brand{position:relative}.sbl:after,.brand:after{content:"";position:absolute;left:-9px;top:-11px;width:40px;height:32px;background:'+hat+' center/contain no-repeat;transform:rotate(-16deg);transform-origin:50% 90%;pointer-events:none;z-index:2;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.35))}'
+'.xsnow{position:fixed;inset:0;width:100%;height:100%!important;background:transparent!important;box-shadow:none!important;max-width:none!important;pointer-events:none;z-index:55}@media print{.xsnow,.xlights{display:none}}'
+'.ub .xtog{background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:0;text-decoration:underline;opacity:.9}.ub .xtog:hover{color:#fff}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function lights(){document.querySelectorAll('.sb,.top').forEach(function(h){if(h.querySelector('.xlights'))return;var l=document.createElement('div');l.className='xlights';l.setAttribute('aria-hidden','true');
 var cols=['#e63946','#2a9d5c','#f4c430','#3b82f6','#f77f00'],n=Math.ceil(window.innerWidth/46),h2='';
 for(var i=0;i<n;i++){var c=cols[i%5];h2+='<i style="left:'+(i*46+10)+'px;color:'+c+';background:'+c+';animation-delay:'+((i%5)*.45)+'s;top:'+(4+(i%2)*3)+'px"></i>'}
 l.innerHTML=h2;h.appendChild(l)})}
var snowOn=true;try{snowOn=localStorage.getItem(KEY+'-snow')!=='0'}catch(e){}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm)snowOn=false;
var cv=null,raf=0,fl=[];
function snow(){if(cv||!snowOn)return;cv=document.createElement('canvas');cv.className='xsnow';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);var x=cv.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1);
 function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr}size();window.addEventListener('resize',size);
 var N=Math.round(Math.min(70,Math.max(28,innerWidth/26)));for(var i=0;i<N;i++)fl.push({x:Math.random(),y:Math.random(),r:(1.2+Math.random()*2.6),s:.25+Math.random()*.6,w:Math.random()*6.28,v:.4+Math.random()*.8});
 function tick(){x.clearRect(0,0,W,H);fl.forEach(function(f){f.y+=f.s*.0016*f.v*60/60;f.w+=.012;f.x+=Math.sin(f.w)*.0007;if(f.y>1.02){f.y=-.02;f.x=Math.random()}
  var px=f.x*W,py=f.y*H,r=f.r*dpr;x.beginPath();x.arc(px,py,r,0,6.283);x.fillStyle='rgba(255,255,255,.92)';x.fill();x.lineWidth=dpr*.8;x.strokeStyle='rgba(110,150,205,.55)';x.stroke()});raf=requestAnimationFrame(tick)}
 document.addEventListener('visibilitychange',function(){if(document.hidden){cancelAnimationFrame(raf)}else if(cv){raf=requestAnimationFrame(tick)}});raf=requestAnimationFrame(tick)}
function nosnow(){if(cv){cancelAnimationFrame(raf);cv.remove();cv=null;fl=[]}}
function strip(){var ub=document.querySelector('.ub .ubi');if(!ub||ub.querySelector('.xtog'))return;var f=ub.firstElementChild;if(f)f.innerHTML='Happy holidays from AeroGuard Flight Training Center &middot; Ground Training';
 var s=ub.querySelector('.ubs');if(!s)return;var b=document.createElement('button');b.type='button';b.className='xtog';b.setAttribute('aria-pressed',String(snowOn));b.textContent=snowOn?'Snow: on':'Snow: off';
 b.onclick=function(){snowOn=!snowOn;try{localStorage.setItem(KEY+'-snow',snowOn?'1':'0')}catch(e){}b.textContent=snowOn?'Snow: on':'Snow: off';b.setAttribute('aria-pressed',String(snowOn));snowOn?snow():nosnow()};s.insertBefore(b,s.firstChild)}
function go(){lights();strip();snow()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,0)});else setTimeout(go,0);
})();
/* Install as a home screen app: banner on the hub for phones, footer link everywhere, steps for each device. */
(function(){
var sc=document.currentScript,ROOT=(sc&&sc.getAttribute('data-root'))||'',UA=navigator.userAgent,KEY='aeroguard-install-no',ev=null;
var IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),AND=/Android/.test(UA);
var APP=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
if(APP)return;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e});
window.addEventListener('appinstalled',function(){ev=null;var b=document.getElementById('agib');if(b)b.remove()});
var css='.agib{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 16px 0;padding:12px 14px;border:1px solid var(--line,#ccc);border-radius:12px;background:var(--card,#fff);color:var(--ink,#1d1d1f);font:15px/1.4 Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif}.agib img{width:44px;height:44px;border-radius:10px;flex:none}.agib div{flex:1;min-width:150px}.agib b{display:block}.agb{font:700 15px Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:22px;border:0;background:#e8890c;color:#1a1100;cursor:pointer}.agb.x{background:none;color:inherit;text-decoration:underline;padding:8px 10px;font-weight:600}'
+'dialog.agid{border:0;border-radius:16px;padding:20px;width:min(440px,calc(100vw - 32px));box-sizing:border-box;background:var(--card,#fff);color:var(--ink,#1d1d1f);font:16px/1.5 Avenir,"Avenir Next","Nunito Sans",system-ui,sans-serif}dialog.agid::backdrop{background:rgba(0,0,0,.55)}.agid h2{margin:0 0 6px;font-size:22px}.agid ol{margin:10px 0;padding-left:22px}.agid li{margin:8px 0}.agid p{margin:8px 0}.agid .sm{font-size:14px;opacity:.8}.agid svg{width:20px;height:20px;vertical-align:-4px}';
function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
var share='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>';
function steps(){
 if(IOS)return '<ol><li>Tap the <b>Share</b> button '+share+'. If you do not see it, tap the <b>\u2022\u2022\u2022</b> menu first.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>If you see <b>Open as Web App</b>, leave it on. Tap <b>Add</b>.</li></ol><p class="sm">Opened this from Teams, Outlook or another app? Open it in Safari first.</p>';
 if(AND)return '<ol><li>Tap the <b>\u22ee</b> menu at the top right of Chrome.</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Tap <b>Install</b>.</li></ol><p class="sm">Opened this from Teams, Outlook or another app? Open it in Chrome first.</p>';
 return '<p><b>On your phone:</b> open this site on it and tap <b>Install the app</b> there.</p><p><b>On this computer:</b> in Chrome or Edge, click the install icon at the right end of the address bar.</p>'}
function show(){
 if(ev){var e=ev;ev=null;e.prompt();return}
 var d=document.createElement('dialog');d.className='agid';d.setAttribute('aria-labelledby','agih');
 d.innerHTML='<h2 id="agih">Install the AeroGuard app</h2><p>It opens full screen from your home screen and updates by itself.</p>'+steps()+'<p class="sm">The first time you open it you may need to sign in again.</p><button type="button" class="agb">Got it</button>';
 document.body.appendChild(d);d.querySelector('button').onclick=function(){d.close()};d.addEventListener('close',function(){d.remove()});d.addEventListener('click',function(x){if(x.target===d)d.close()});if(d.showModal)d.showModal();else d.setAttribute('open','')}
ready(function(){
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var f=document.querySelector('footer');if(f){var h=[].filter.call(f.querySelectorAll('h4'),function(x){return /^help$/i.test(x.textContent.trim())})[0],box=h?h.parentNode:f.querySelector('.sfi,.in');
  if(box){var a=document.createElement('a');a.href='#';a.textContent='Install the app';a.onclick=function(e){e.preventDefault();show()};box.appendChild(a)}}
 var qk=document.querySelector('.hero .quick');if(qk&&(IOS||AND)){var c=document.createElement('a');c.href='#';c.textContent='Install the app';c.onclick=function(e){e.preventDefault();show()};qk.insertBefore(c,qk.firstChild)}
 var no=0;try{no=+localStorage.getItem(KEY)||0}catch(e){}
 var m=document.querySelector('.main');
 if((IOS||AND)&&m&&/\/hub\/(index\.html)?$/.test(location.pathname)&&Date.now()-no>30*864e5){
  var b=document.createElement('div');b.className='agib';b.id='agib';b.innerHTML='<img src="'+ROOT+'hub/app-192.png" alt=""><div><b>Install the AeroGuard app</b>Open it from your home screen.</div><button type="button" class="agb">Install</button><button type="button" class="agb x">Not now</button>';
  var B=b.querySelectorAll('button');B[0].onclick=show;B[1].onclick=function(){try{localStorage.setItem(KEY,Date.now())}catch(e){}b.remove()};m.parentNode.insertBefore(b,m)}
});
})();
