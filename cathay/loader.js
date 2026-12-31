(function(){
var C=window.CATHAY,$=function(i){return document.getElementById(i)},pca=null;
var qs=new URLSearchParams(location.search),preview=qs.get('preview');
function say(t,btn){$('gmsg').textContent=t;$('gbtn').style.display=btn?'':'none'}
async function msal(){if(pca)return pca;if(!window.msal)return null;pca=new window.msal.PublicClientApplication({auth:{clientId:C.MS.cid,authority:'https://login.microsoftonline.com/'+C.MS.tid,redirectUri:location.origin+location.pathname},cache:{cacheLocation:'sessionStorage'}});if(pca.initialize)await pca.initialize();return pca}
async function token(){var a=await msal();if(!a)return null;await a.handleRedirectPromise().catch(function(){});var ac=a.getAllAccounts()[0];if(!ac)return null;try{return{t:(await a.acquireTokenSilent({scopes:C.MS.scopes,account:ac})).accessToken,ac:ac}}catch(e){return null}}
function run(r){
  if(!r||!r.ok||!r.data){say(r&&r.error?r.error:'Your account is not set up for this site yet. Ask Captain Arnarson to add you.',false);return}
  document.body.classList.toggle('inst',r.role!=='management');
  var s=document.createElement('script');s.textContent='const D='+JSON.stringify(r.data)+';';document.head.appendChild(s);
  var a=document.createElement('script');a.src=r.role==='management'?'app.js':'inst.js';a.onload=function(){
    $('gate').style.display='none';
    if(r.role!=='management'){location.hash='#ipb'}
    var w=$('whoami');w.style.display='block';w.innerHTML=(r.name||'')+' · '+(r.role==='management'?'Management':'Instructor')+'<a id="so">Sign out</a>';
    $('so').onclick=async function(){var p=await msal();var ac=p&&p.getAllAccounts()[0];if(p)p.logoutRedirect({account:ac,postLogoutRedirectUri:location.origin+location.pathname})};
  };a.onerror=function(){say('The page could not start. Reload and try again.',false)};document.head.appendChild(a)}
async function go(){
  if(preview){fetch('_preview/'+preview+'.json').then(function(x){return x.json()}).then(run).catch(function(){say('No preview file.',false)});return}
  if(!C.FLOW){say('This site is not connected to its data service yet.',false);return}
  say('Checking your sign-in…',false);
  var t=await token();
  if(!t){say('Sign in with your AeroGuard Microsoft account to continue.',true);return}
  say('Loading your tracker…',false);
  try{var x=await fetch(C.FLOW,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({token:t.t,action:'data'})});var r=await x.json();run(r)}
  catch(e){say('Could not reach the data service. Check your connection and try again.',true)}
}
$('gin').onclick=async function(){var a=await msal();if(a)a.loginRedirect({scopes:C.MS.scopes});else say('Sign-in could not load. Reload the page.',true)};
window.addEventListener('load',go);
})();
