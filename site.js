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
+'.snav{display:flex;gap:2px;flex-wrap:wrap;margin-left:6px}.snav a{color:var(--sbf,inherit);text-decoration:none;padding:8px 11px;border-radius:6px;font-weight:600;font-size:14px}.snav a:hover,.snav a:focus-visible{background:#8883;outline:none}.snav a.cur{box-shadow:inset 0 -3px 0 var(--sbo,#e8890c)}'
+':root[data-theme=dark] .snav a:not(.sbhome){color:#fff}:root:not([data-theme=dark]) .snav a:not(.sbhome){color:#1d1d1f}'
+'.top .nav{display:flex;gap:4px;margin-left:8px;flex-wrap:wrap}.top .nav a{color:var(--tf,inherit);text-decoration:none;padding:8px 12px;border-radius:6px;font-weight:600;font-size:14px}.top .nav a:hover{background:#8883}'
+'.sbin{flex-wrap:wrap}.sbhome{display:inline-flex;align-items:center;min-height:36px;padding:6px 16px;border-radius:18px;background:var(--sbo,#e8890c);color:#1a1100!important;text-decoration:none;font-weight:700;font-size:14px}.sbhome:hover{filter:brightness(1.08)}'
+'@media (max-width:760px){.snav{order:5;width:100%;margin:0;overflow-x:auto;flex-wrap:nowrap}.snav a{white-space:nowrap}}'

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
  sb.innerHTML='<div class="sbin"><a class="sbl" href="'+ROOT+'hub/"><img src="'+ROOT+'hub/logo.png" alt="AeroGuard Flight Training Center"><b>Ground Training</b></a>'
  +'<nav class="snav" aria-label="Main"><a class="sbhome" href="'+ROOT+'hub/">Home</a><a href="'+ROOT+'hub/instructors/">Instructors</a><a href="'+ROOT+'hub/students/">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a></nav><span class="sbsp"></span></div>';
  sb.querySelector('.sbin').appendChild(toggle()); (function(){var p=location.pathname.replace(/index\.html$/,'').toLowerCase(),k=null;if(/\/(study|aom|landings|videos|course|homework)\//.test(p))k='students';else if(/\/(scores|faa-reports|signature|compliance)\//.test(p))k='instructors';else if(/left-turning-tendencies|\/library\/|\/teaching\//.test(p))k='resources';else if(/\/hub\/instructors\//.test(p))k='instructors';else if(/\/hub\/students\//.test(p))k='students';else if(/\/hub\/contact\//.test(p))k='contact';else if(/\/hub\/resources\//.test(p))k='resources';else if(!/\/hub\//.test(p)&&/\/(aeroguard-endorsements\/)?$/.test(p))k='instructors';if(!k)return;[].forEach.call(sb.querySelectorAll('.snav a'),function(a){if(a.textContent.trim().toLowerCase()===k){a.className+=' cur';a.setAttribute('aria-current','page')}})})();
 }
 // hub-style header bar: rename Hub button, add Home, nav links where missing
 var top=document.querySelector('.top');
 if(top){
  top.querySelectorAll('a').forEach(function(a){if(/Hub\s*$/.test(a.textContent)&&a.classList.contains('btn')){a.innerHTML='Home'}});
  if(!top.querySelector('.nav')){var brand=top.querySelector('.brand');if(brand){var n=document.createElement('nav');n.className='nav';n.setAttribute('aria-label','Main');
   n.innerHTML='<a href="'+ROOT+'hub/instructors/">Instructors</a><a href="'+ROOT+'hub/students/">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a>';brand.after(n)}}
  if(!top.querySelector('.tgl')){var sp=top.querySelector('.sp');var t=toggle();var last=top.querySelector('.in');(sp?sp.parentNode:last).appendChild(t)}
 }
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
  +'<div><h4>Help</h4><a href="'+ROOT+'hub/contact/">Contact &amp; Help</a><a href="mailto:it@flyaeroguard.com">IT Help Desk</a><a href="'+ROOT+'hub/">Ground Training home</a></div></div>'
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
function initAcct(){loadMsal(function(){var a=app();if(!a){return}Promise.resolve(a.initialize?a.initialize():0).then(function(){return ownMsal?null:a.handleRedirectPromise().catch(function(){return null})}).then(function(){acct=a.getAllAccounts()[0]||null;addChip()}).catch(function(){addChip()})})}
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
