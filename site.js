/* Shared header pieces: Home button, section links and the sun/moon theme switch. */
(function(){
var sc=document.currentScript,ROOT=(sc&&sc.getAttribute('data-root'))||'',KEY='aeroguard-aom-theme',doc=document.documentElement;
var css='.tgl{flex:none;position:relative;width:58px;height:30px;border-radius:15px;border:1px solid #0003;padding:0;cursor:pointer;background:#cfe6fb;transition:background .25s;display:inline-block;vertical-align:middle}'
+'.tgl[aria-checked=true]{background:#1b2a44;border-color:#ffffff40}'
+'.tgl:focus-visible{outline:3px solid #e8890c;outline-offset:2px}'
+'.tgl .i{position:absolute;top:6px;width:16px;height:16px;opacity:.55}.tgl .i.s{left:7px;color:#f59e0b}.tgl .i.m{right:7px;color:#cbd5e1}'
+'.tgl .k{position:absolute;top:2px;left:2px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);display:grid;place-items:center;transition:transform .25s}'
+'.tgl .k svg{width:16px;height:16px}'
+'.tgl[aria-checked=true] .k{transform:translateX(28px);background:#e8eefc}'
+'.snav{display:flex;gap:2px;flex-wrap:wrap;margin-left:6px}.snav a{color:var(--sbf,inherit);text-decoration:none;padding:8px 11px;border-radius:6px;font-weight:600;font-size:14px}.snav a:hover,.snav a:focus-visible{background:#8883;outline:none}.snav a.cur{box-shadow:inset 0 -3px 0 var(--sbo,#e8890c)}'
+':root[data-theme=dark] .snav a:not(.sbhome){color:#fff}:root:not([data-theme=dark]) .snav a:not(.sbhome){color:#1d1d1f}'
+'.top .nav{display:flex;gap:4px;margin-left:8px;flex-wrap:wrap}.top .nav a{color:var(--tf,inherit);text-decoration:none;padding:8px 12px;border-radius:6px;font-weight:600;font-size:14px}.top .nav a:hover{background:#8883}'
+'.sbin{flex-wrap:wrap}.sbhome{display:inline-flex;align-items:center;min-height:36px;padding:6px 16px;border-radius:18px;background:var(--sbo,#e8890c);color:#1a1100!important;text-decoration:none;font-weight:700;font-size:14px}.sbhome:hover{filter:brightness(1.08)}'
+'@media (max-width:760px){.snav{order:5;width:100%;margin:0;overflow-x:auto;flex-wrap:nowrap}.snav a{white-space:nowrap}}'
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
  +'<nav class="snav" aria-label="Main"><a class="sbhome" href="'+ROOT+'hub/">Home</a><a href="'+ROOT+'hub/#instructors">Instructors</a><a href="'+ROOT+'hub/#students">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a></nav><span class="sbsp"></span></div>';
  sb.querySelector('.sbin').appendChild(toggle());
 }
 // hub-style header bar: rename Hub button, add Home, nav links where missing
 var top=document.querySelector('.top');
 if(top){
  top.querySelectorAll('a').forEach(function(a){if(/Hub\s*$/.test(a.textContent)&&a.classList.contains('btn')){a.innerHTML='Home'}});
  if(!top.querySelector('.nav')){var brand=top.querySelector('.brand');if(brand){var n=document.createElement('nav');n.className='nav';n.setAttribute('aria-label','Main');
   n.innerHTML='<a href="'+ROOT+'hub/#instructors">Instructors</a><a href="'+ROOT+'hub/#students">Students</a><a href="'+ROOT+'hub/resources/">Resources</a><a href="'+ROOT+'hub/contact/">Contact</a>';brand.after(n)}}
  if(!top.querySelector('.tgl')){var sp=top.querySelector('.sp');var t=toggle();var last=top.querySelector('.in');(sp?sp.parentNode:last).appendChild(t)}
 }
}
run();
})();
