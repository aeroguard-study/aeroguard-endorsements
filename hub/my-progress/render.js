/* Pure renderer: record -> HTML string. Exposes window.renderRecord / module.exports. */
(function(root){
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function renderRecord(rec,now){
  var items=rec.items||[],exams=rec.exams||[];
  var done=items.filter(function(i){return i.status==='complete'}).length;
  var pct=items.length?Math.round(done/items.length*100):0;
  var upd=new Date(rec.updated),stale=now&&!isNaN(upd)&&(now-upd)>3*864e5;
  var h='<p class="mp-who"><b>'+esc(rec.name)+'</b> &middot; '+esc(rec['class'])+'</p>';
  h+='<p class="mp-upd">Updated '+(isNaN(upd)?'unknown':esc(upd.toLocaleDateString()))+'</p>';
  if(stale)h+='<p class="mp-warn">This record is more than 3 days old. Check FlightReady for the latest.</p>';
  h+='<div class="mp-bar" role="img" aria-label="'+pct+' percent complete"><i style="width:'+pct+'%"></i></div><p>'+done+' of '+items.length+' items complete ('+pct+'%)</p>';
  var miss=items.filter(function(i){return i.status!=='complete'});
  h+='<h2>Still to complete</h2>'+(miss.length?'<ul>'+miss.map(function(i){return'<li>'+esc(i.title)+'</li>'}).join('')+'</ul>':'<p>Nothing missing.</p>');
  h+='<h2>Recent exams</h2>';
  if(!exams.length)h+='<p>No exam attempts yet.</p>';
  else h+='<table class="mp-t"><tr><th>Exam</th><th>Date</th><th>Score</th></tr>'+exams.map(function(e){return'<tr><td>'+esc(e.title)+'</td><td>'+esc(e.date)+'</td><td>'+(typeof e.score==='number'?Math.round(e.score)+'%':'&ndash;')+'</td></tr>'}).join('')+'</table>';
  h+='<p><a href="https://faa.psiexams.com/" target="_blank" rel="noopener">Schedule an FAA exam (PSI)</a> &middot; <a href="../../teaching/flashcards/">Practice flashcards</a> &middot; <a href="../tools/">All study tools</a></p>';
  return h;
}
root.renderRecord=renderRecord;if(typeof module!=='undefined')module.exports={renderRecord:renderRecord};
})(typeof window!=='undefined'?window:globalThis);
