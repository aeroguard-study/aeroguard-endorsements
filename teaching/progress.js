/* AeroGuard study progress: stored only in this browser. */
(function(){
var K='aeroguard-progress-v1',D=function(){return{topics:{},missed:{},leitner:{},streak:{n:0,last:''},daily:{},check:{},drills:{},seen:{},acs:{},kt:[],acsStatus:{},acsNote:{}}};
function load(){try{var o=JSON.parse(localStorage.getItem(K)||'null');if(o){var d=D();for(var k in d)if(!o[k])o[k]=d[k];return o}}catch(e){}return D()}
function save(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
window.AGP={
 get:load,save:save,today:today,
 rec:function(id,topic,ok){var o=load(),t=o.topics[topic]||(o.topics[topic]={a:0,c:0});t.a++;if(ok)t.c++;
  if(id!=null&&window.AGQ&&window.AGQ[id]&&window.AGQ[id].a){var c=window.AGQ[id].a,x=o.acs[c]||(o.acs[c]={a:0,c:0});x.a++;if(ok)x.c++}
  if(id!=null){var m=o.missed[id]||0;if(!ok)o.missed[id]=m+1;else if(m>0)o.missed[id]=m-1;if(o.missed[id]<=0)delete o.missed[id]}save(o)},
 box:function(id){var o=load();return o.leitner[id]||1},
 setBox:function(id,b){var o=load();o.leitner[id]=Math.max(1,Math.min(5,b));save(o)},
 reset:function(){try{localStorage.removeItem(K)}catch(e){}},
 shuffle:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a},
 seeded:function(seed){var s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}},
 choices:function(q){var a=[{t:q.c,ok:1}].concat(q.w.map(function(x){return{t:x,ok:0}}));return window.AGP.shuffle(a)}
};
})();
