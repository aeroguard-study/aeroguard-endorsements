
const $=s=>document.querySelector(s);
const fmt=(v,d=1)=>v==null||v===''?'–':(typeof v==='number'?(Number.isInteger(v)?v.toLocaleString():v.toFixed(d)):v);
const fdate=s=>{if(!s||typeof s!=='string'||!/^\d{4}-/.test(s))return s??'–';const d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CLS={CPA29:'#2a78d6',CPA30:'#eb6834',CPA32:'#1baf7a'};
const PCOL={'P1':'#d03b3b','P2':'#ec835a','P3':'#fab219','P4':'#8a8a83'};
const pk=p=>(p||'').slice(0,2);
const pill=p=>p?`<span class="pill ${pk(p)}"><i class="dot"></i>${esc(p)}</span>`:'<span class="neutral">–</span>';
const stat=s=>`<span class="st-${(s||'').replace(/\s/g,'')}">${esc(s)}</span>`;

Chart.defaults.font.family=getComputedStyle(document.body).fontFamily;
Chart.defaults.font.size=12;
Chart.defaults.color='#52514e';
Chart.defaults.borderColor='#e1e0d9';
Chart.defaults.plugins.legend.display=false;
Chart.defaults.plugins.tooltip.backgroundColor='#0b0b0b';
Chart.defaults.plugins.tooltip.padding=10;
Chart.defaults.plugins.tooltip.cornerRadius=8;
Chart.defaults.maintainAspectRatio=false;
Chart.defaults.layout={padding:{right:28,top:18}};
const barBase={borderRadius:4,borderSkipped:'start',borderWidth:0};

const ASOF=D.hist.dates[D.hist.dates.length-1];const asof=new Date(ASOF+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const AV=D.fleetAvail;
$('#asof').textContent='Data as of '+asof; $('#asof2').textContent=asof;

/* ---------- derived numbers ---------- */
const R=D.ranking, TL=D.studentTimeline, CS=D.classSummary.filter(c=>/^(CPA|Total)/.test(c.Class||'')), LV=D.levers;


const tot=CS.find(c=>c.Class==='Total');
const pc={}; R.forEach(r=>pc[pk(r.Priority)]=(pc[pk(r.Priority)]||0)+1);
const behind=TL.filter(s=>s.Status==='Behind'||s.Status==='Critical').length;
const over280=D.classTimeline.reduce((a,c)=>a+(+c['Students Over Max (projected)']||0),0);
const w1=D.weekly[0];
const TDG=D.typeDemand, IUG={PA28:D.fleetAvail.PA28.upNow,PA44:D.fleetAvail.PA44.upNow};
const pk2=(p,k)=>Math.max(...TDG[p].map(x=>x[k]));
const cl=v=>Math.ceil(v-1e-9);
const C32I=(()=>{const f=new Date(D.typeDemand.cpa32.flyStart+'T00:00:00');let j=0;D.typeDemand.weeks.forEach((w,i)=>{if(new Date(w+'T00:00:00')<=f)j=i});return j})();
const c32Mark={id:'c32m',afterDatasetsDraw(ch){const {ctx,chartArea:a,scales:{x}}=ch;const px=x.getPixelForValue(C32I);ctx.save();ctx.strokeStyle='#1baf7a';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(px,a.top);ctx.lineTo(px,a.bottom);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#0f6b4a';ctx.font='600 11px '+Chart.defaults.font.family;ctx.textAlign='left';ctx.fillText('CPA32 starts flying '+new Date(D.typeDemand.cpa32.flyStart+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}),px+4,a.top+12);ctx.restore()}};

/* ---------- OVERVIEW ---------- */
const kpis=[
 {lab:'Students tracked',val:R.length,sub:['CPA29','CPA30','CPA32'].map(c=>c+' ('+R.filter(r=>r.Class===c).length+')').join(', ')+'. CPA32 arrived 16 Nov; first flight '+fdate(D.typeDemand.cpa32.flyStart)},
 {lab:'Behind or Critical',val:behind+' of '+R.length,sub:(R.length-behind)+' student'+(R.length-behind===1?' is':'s are')+' on track to plan',cls:'alert'},
 {lab:'P1 Urgent',val:pc.P1||0,sub:'Act this week: '+(pc.P2||0)+' more are P2 High',cls:'alert'},
 {lab:'Projected past 280 days',val:over280,sub:'At current pace, would exceed the hard limit',cls:'warn'},
 {lab:'Missions / week needed',val:fmt(tot['Missions/wk to Catch Up'],0),sub:'vs '+fmt(tot['Current Missions/wk'],0)+' flying now ('+(tot['Missions/wk to Catch Up']/tot['Current Missions/wk']).toFixed(1)+'× current)',cls:'warn'},
 {lab:'Aircraft needed to catch up (peak)',val:cl(pk2('catch','PA28'))+' PA28 · '+cl(pk2('catch','PA44'))+' PA44',sub:'Stay on track: '+cl(pk2('stay','PA28'))+' PA28 · '+cl(pk2('stay','PA44'))+' PA44. Available to dispatch now: '+IUG.PA28+' PA28, '+IUG.PA44+' PA44',cls:'warn'},
];
$('#kpis').innerHTML=kpis.map(k=>`<div class="card kpi ${k.cls||''}"><div class="lab">${k.lab}</div><div class="val">${k.val}</div><div class="sub">${k.sub}</div></div>`).join('');
{const c9=D.classTimeline.find(c=>c.Class==='CPA29'),c0=D.classTimeline.find(c=>c.Class==='CPA30');
$('#headline').innerHTML=`<b>Main takeaway:</b> nearly every student is behind, and the root cause is pace. ${LV[0].n} of ${behind} behind students are flying fewer missions than required. CPA29 is on day ${c9['Day from Arrival']} from arrival but averaging plan day ${fmt(c9['Avg Position Day']+21,0)} (about ${fmt(c9['Avg Days Behind'],0)} days behind). CPA30 is on day ${c0['Day from Arrival']} from arrival but averaging plan day ${fmt(c0['Avg Position Day']+21,0)} (about ${fmt(c0['Avg Days Behind'],0)} days behind). Catching up needs roughly three times today's weekly flying, and only ${AV.PA28.upNow} of ${AV.PA28.active} PA28-181 and ${AV.PA44.upNow} of ${AV.PA44.active} PA44 aircraft are available to dispatch right now.`;}

new Chart($('#ovPrio'),{type:'bar',data:{labels:D.prioLevels.map(l=>l.level),datasets:[{data:D.prioLevels.map(l=>pc[pk(l.level)]||0),backgroundColor:D.prioLevels.map(l=>PCOL[pk(l.level)]),...barBase,barThickness:26}]},
 options:{indexAxis:'y',scales:{x:{beginAtZero:true,grid:{color:'#e1e0d9'},title:{display:true,text:'Students'}},y:{grid:{display:false}}},
 plugins:{tooltip:{callbacks:{label:c=>c.raw+' students',afterLabel:c=>D.prioLevels[c.dataIndex].meaning}}}},
 plugins:[valLabels()]});

$('#lvN').textContent=TL.filter(s=>s.Status==='Behind'||s.Status==='Critical').length;
$('#levers').innerHTML=LV.map(l=>`<div class="lever"><div class="name">${esc(l.lever)}</div><div class="bar"><i style="width:${(l.pct*100).toFixed(0)}%"></i></div><div class="pct">${l.n}</div><div class="focus">${esc(l.focus)}</div></div>`).join('');

new Chart($('#ovPace'),{type:'bar',data:{labels:['To catch up','To stay ≤ 280 days','Flying now'],datasets:[{data:[tot['Missions/wk to Catch Up'],tot['Missions/wk to Stay ≤280d'],tot['Current Missions/wk']],backgroundColor:['#2a78d6','#9ec5f4','#52514e'],...barBase,barThickness:44}]},
 options:{scales:{y:{beginAtZero:true,title:{display:true,text:'Missions per week'}},x:{grid:{display:false}}},plugins:{tooltip:{callbacks:{label:c=>fmt(c.raw,0)+' missions/week'}}}},plugins:[valLabels(0)]});
new Chart($('#ovAc'),{type:'bar',data:{labels:['PA28-181','PA44'],datasets:[
 {label:'Catch up on timeline',data:['PA28','PA44'].map(k=>pk2('catch',k)),backgroundColor:'#2a78d6'},
 {label:'Stay on track',data:['PA28','PA44'].map(k=>pk2('stay',k)),backgroundColor:'#0b0b0b'},
 {label:'Available to dispatch now',data:['PA28','PA44'].map(k=>IUG[k]),backgroundColor:'#0ca30c'}].map(d=>({...d,...barBase,borderColor:'#fcfcfb',borderWidth:{left:1,right:1},barPercentage:.88,categoryPercentage:.7}))},
 options:{scales:{y:{beginAtZero:true,title:{display:true,text:'Aircraft (equivalents)'}},x:{grid:{display:false}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+fmt(c.raw,1)+' aircraft'}}}},plugins:[valLabels(1)]});

/* value label plugin */
function valLabels(dec=0){return{id:'vl'+Math.random(),afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 12px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';
 ch.data.datasets.forEach((ds,i)=>{const m=ch.getDatasetMeta(i);m.data.forEach((b,j)=>{const v=ds.data[j];if(v==null)return;const t=typeof v==='number'?(dec?v.toFixed(dec):Math.round(v)):v;
 if(ch.options.indexAxis==='y'){ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(t,b.x+6,b.y)}else{ctx.textAlign='center';ctx.textBaseline='bottom';ctx.fillText(t,b.x,b.y-4)}})});ctx.restore()}}}

/* ---------- PRIORITY ---------- */
const sumMap={}; D.prioSummary.forEach(s=>sumMap[pk(s.level)]=s);
$('#prioCards').innerHTML=D.prioLevels.map(l=>{const s=sumMap[pk(l.level)]||{};return `<div class="card kpi" style="border-left:4px solid ${PCOL[pk(l.level)]}"><div class="lab">${esc(l.level)} · score ≥ ${l.min}</div><div class="val">${s.students??0} <span style="font-size:14px;font-weight:500;color:var(--ink2)">students</span></div><div class="sub">${esc(l.meaning)}</div></div>`}).join('');

const groups=[
 {name:'Stage checks',col:'#2a78d6',keys:['Pts: Stage Pending','Pts: Stage U']},
 {name:'Behind plan & pace',col:'#eb6834',keys:['Pts: Days Behind','Pts: Pace']},
 {name:'280-day risk',col:'#1baf7a',keys:['Pts: 280-Day']},
 {name:'Unsats',col:'#eda100',keys:['Pts: Recent U','Pts: Total U']},
 {name:'Attendance & incompletes',col:'#e87ba4',keys:['Pts: Inactive','Pts: CNX','Pts: Incompletes']},
];
$('#scoreLegend').innerHTML=groups.map(g=>`<span><i class="sw" style="background:${g.col}"></i>${g.name}</span>`).join('');
const calcByName={}; D.calc.forEach(c=>calcByName[c.Student]=c);
const rs=[...R];
$('#scoreWrap').style.height=(rs.length*20+60)+'px';
new Chart($('#scoreChart'),{type:'bar',data:{labels:rs.map(r=>r.Student),
 datasets:groups.map(g=>({label:g.name,data:rs.map(r=>{const c=calcByName[r.Student];return g.keys.reduce((a,k)=>a+(c[k]||0),0)}),backgroundColor:g.col,borderColor:'#fcfcfb',borderWidth:{right:2},borderSkipped:false,barPercentage:.82,categoryPercentage:.9}))},
 options:{indexAxis:'y',scales:{x:{stacked:true,beginAtZero:true,max:180,title:{display:true,text:'Priority score (points)'},position:'top'},
  y:{stacked:true,grid:{display:false},ticks:{autoSkip:false,font:{size:11},callback:function(v,i){return (i+1)+'. '+rs[i].Student}}}},
  interaction:{mode:'index',axis:'y',intersect:false},
  plugins:{tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>{const r=rs[i[0].dataIndex];return r.Student+' ('+r.Class+')'},afterTitle:i=>{const r=rs[i[0].dataIndex];return r.Priority+' · score '+r.Score}}}}},
 plugins:[{id:'tot',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11px '+Chart.defaults.font.family;ctx.textBaseline='middle';const last=ch.getDatasetMeta(groups.length-1);
  rs.forEach((r,i)=>{let x=0;for(let d=groups.length-1;d>=0;d--){const b=ch.getDatasetMeta(d).data[i];if(ch.data.datasets[d].data[i]>0){x=b.x;break}}ctx.fillStyle='#0b0b0b';ctx.fillText(r.Score,x+5,last.data[i].y)});ctx.restore()}},
  {id:'bands',beforeDatasetsDraw(ch){const {ctx,chartArea:a,scales:{y}}=ch;ctx.save();let prev=null,start=0;rs.forEach((r,i)=>{const p=pk(r.Priority);if(p!==prev){prev=p;}});
   rs.forEach((r,i)=>{if(i>0&&pk(r.Priority)!==pk(rs[i-1].Priority)){const yy=(y.getPixelForValue(i)+y.getPixelForValue(i-1))/2;ctx.strokeStyle='#c3c2b7';ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(a.right,yy);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=PCOL[pk(r.Priority)];ctx.font='700 11px '+Chart.defaults.font.family;ctx.textAlign='right';ctx.fillText(r.Priority,a.right-4,yy+12)}});
   ctx.fillStyle=PCOL.P1;ctx.font='700 11px '+Chart.defaults.font.family;ctx.textAlign='right';ctx.fillText(rs[0].Priority,a.right-4,a.top+12);ctx.restore()}}]});

/* generic sortable table */
function makeTable(el,cols,rows,countEl,label){
  let sortK=null,dir=1;
  function render(){
    let rr=[...rows()]; if(sortK){const c=cols.find(c=>c.k===sortK);rr.sort((a,b)=>{let x=c.sv?c.sv(a):a[c.k],y=c.sv?c.sv(b):b[c.k];if(x==null)return 1;if(y==null)return -1;return (x>y?1:x<y?-1:0)*dir})}
    el.innerHTML='<thead><tr>'+cols.map(c=>`<th class="${c.n?'n':''}" data-k="${c.k}">${c.h}${sortK===c.k?(dir>0?' ▲':' ▼'):''}</th>`).join('')+'</tr></thead><tbody>'+
     rr.map(r=>'<tr>'+cols.map(c=>`<td class="${c.n?'n':''}">${c.f?c.f(r[c.k],r):esc(fmt(r[c.k]))}</td>`).join('')+'</tr>').join('')+'</tbody>';
    el.querySelectorAll('th').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(sortK===k)dir=-dir;else{sortK=k;dir=1}render()});
    if(countEl)countEl.textContent=rr.length+' '+label;
  }
  render(); return render;
}
const clsF=v=>`<span class="cls ${v}">${v}</span>`;
D.prioLevels.forEach(l=>$('#fPrio').insertAdjacentHTML('beforeend',`<option>${esc(l.level)}</option>`));
const rankRows=()=>R.filter(r=>(!$('#fClass').value||r.Class===$('#fClass').value)&&(!$('#fPrio').value||r.Priority===$('#fPrio').value)&&(!$('#fSearch').value||r.Student.toLowerCase().includes($('#fSearch').value.toLowerCase())));
const rr=makeTable($('#rankTable'),[
 {k:'Rank',h:'#',n:1},{k:'Priority',h:'Priority',f:pill},{k:'Score',h:'Score',n:1,f:v=>`<b>${v}</b>`},{k:'Class',h:'Class',f:clsF},{k:'Student',h:'Student',f:(v,r)=>`<b>${esc(v)}</b>`+(r&&r.Talon?` <span class="small" style="color:#0b6a0b" title="Includes solos assumed completed from Talon Ramp In (not closed out in ETA)">+Talon solo</span>`:'')},
 {k:'Actual Phase',h:'Phase'},{k:'Plan Status',h:'Status',f:stat},{k:'Days Behind',h:'Days behind',n:1},{k:'Stage Check Pending',h:'Stage chk pending',f:v=>v?'<b style="color:#8f1f1f">YES</b>':''},
 {k:'Days Since Last Event',h:'Days idle',n:1},{k:'280-Day Status',h:'280-day status'},{k:'Current Missions/wk',h:'Now /wk',n:1},{k:'Missions/wk to Catch Up',h:'Need /wk',n:1},{k:'Extra Missions/wk Needed',h:'Extra /wk',n:1,f:v=>`<b>${fmt(v)}</b>`},
 {k:'Catch-Up Target Date',h:'Target date',f:fdate},{k:'Issues Driving Score (points)',h:'Issues driving score',f:v=>`<div class="issues">${esc(v)}</div>`}
],rankRows,$('#fCount'),'students');
['#fClass','#fPrio','#fSearch'].forEach(s=>$(s).addEventListener('input',rr));

makeTable($('#rubric'),[{k:'#',h:'#',n:1},{k:'Issue',h:'Issue',f:v=>`<b>${esc(v)}</b>`},{k:'How measured',h:'How measured'},
 {k:'t',h:'Points (threshold → pts)',f:(v,r)=>[[r['Tier 1 ≥'],r['Tier 1 pts']],[r['Tier 2 ≥'],r['Tier 2 pts']],[r['Tier 3 ≥'],r['Tier 3 pts']]].filter(x=>x[0]!=null).map(x=>`≥${x[0]} → ${x[1]}`).join('<br>')},{k:'Max pts',h:'Max',n:1}],()=>D.rubric);
makeTable($('#levels'),[{k:'level',h:'Level',f:pill},{k:'min',h:'Score ≥',n:1},{k:'meaning',h:'Response'}],()=>D.prioLevels);

/* ---------- TIMELINE ---------- */
const PP=D.phasePlan.filter(p=>!String(p.Phase).startsWith('Total'));
function track(c){
  const GS=21,W=280, pct=d=>Math.max(0,Math.min(100,(d+GS)/W*100));
  const phases=`<div class="ph" style="left:0%;width:${pct(0)}%;background:#dfe9f5;color:#173a63">GS</div>`+PP.filter(p=>p.Phase!=='Ground School').map(p=>`<div class="ph" style="left:${pct(p['Start Day'])}%;width:${pct(p['End Day'])-pct(p['Start Day'])}%">${p.Phase.replace('Phase ','')}</div>`).join('')+`<div class="ph" style="left:${pct(227)}%;width:${100-pct(227)}%;background:repeating-linear-gradient(45deg,#e6e4dc 0 5px,#efeee9 5px 10px);color:#7a7972">Buffer</div>`;
  const col=CLS[c.Class];
  const plan=c['Day # Today'], act=c['Avg Position Day'];
  const row=(lab,d,colr,txt)=>`<div class="row"><div class="rl">${lab}</div><div class="t">${phases}${d>-GS?`<div class="fill" style="width:${pct(d)}%;background:${colr}"></div><div class="lbl" style="${d<0?`left:${pct(0)}%;color:#173a63;z-index:2`:`left:0`}">${txt}</div>`:''}</div></div>`;
  return `<div class="trackhead"><b><span class="cls ${c.Class}">${c.Class}</span> · arrived ${fdate(c['Arrival Date'])}</b><span>${c.Students?`${fmt(c['Avg Days Behind'],0)} days behind on average · ${esc(c['Max-Limit Status'])} of 280-day limit · plan graduation ${fdate(c['Plan Graduation'])}`:`${esc(c['Max-Limit Status'])} · plan graduation ${fdate(c['Plan Graduation'])}`}</span></div>`+
   row('Plan today',plan,'#52514e',plan>-21?(plan<0?`GS day ${plan+21}`:`Day ${plan+21} · ${c['Planned Phase Today']}`):'')+
   (c.Students?row('Actual (avg)',act,col,`Plan day ${fmt(act+21,0)}`):'');
}
const scale=[[-21,'arrival'],[0,'d21'],[42,'d63'],[99,'d120'],[206,'d227'],[227,'d248'],[259,'d280 max']].map(([d,l])=>`<span style="left:${(d+21)/280*100}%">${l}</span>`).join('');
$('#tracks').innerHTML='<div class="track">'+D.classTimeline.map(track).join('')+`<div class="scale">${scale}</div></div>`;

/* Timeline page removed 24 Dec 2026 (class track moved to Class Timeline) */

/* ---------- CATCH-UP ---------- */
const cls3=CS.filter(c=>c.Class!=='Total');
$('#cuKpis').innerHTML=[
 {lab:'Missions left (all classes)',val:fmt(tot['Missions Left']),sub:'Across '+tot.Students+' students incl. CPA32'},
 {lab:'Extra missions / week',val:'+'+fmt(tot['Shortfall Missions/wk'],0),sub:'On top of the '+fmt(tot['Current Missions/wk'],0)+' flown now, to catch up',cls:'alert'},
 {lab:'Aircraft hrs / week needed',val:fmt(tot['Aircraft Hrs/wk to Catch Up'],0),sub:'vs '+fmt(tot['Current Aircraft Hrs/wk'],0)+' hrs/week flown now',cls:'warn'},
 {lab:'Peak aircraft to catch up',val:cl(pk2('catch','PA28'))+' PA28 · '+cl(pk2('catch','PA44'))+' PA44',sub:'Available to dispatch now: '+IUG.PA28+' PA28, '+IUG.PA44+' PA44',cls:'warn'},
].map(k=>`<div class="card kpi ${k.cls||''}"><div class="lab">${k.lab}</div><div class="val">${k.val}</div><div class="sub">${k.sub}</div></div>`).join('');

/* ---------- behind timeline + aircraft demand ---------- */
{
const today=new Date(ASOF+'T00:00:00');
const addDays=(d,n)=>new Date(d.getTime()+n*864e5);
const fd=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const dd=(a,b)=>Math.round((a-b)/864e5);
const PPn=D.phasePlan.filter(p=>!String(p.Phase).startsWith('Total'));
const phaseAt=day=>{const p=PPn.find(p=>day<p['End Day']);return p?p.Phase:'Phase IV'};
$('#behindCards').innerHTML=D.classTimeline.map(c=>{
  if(!c.Students) return `<div class="card" style="background:#f7f6f2"><div class="kpi"><div class="lab"><span class="cls">${c.Class}</span></div><div class="val" style="font-size:22px">Arrives ${fdate(c['Arrival Date'])}</div><div class="sub">Three weeks of ground school first; flying starts ${fdate(D.typeDemand.cpa32.flyStart)}. Plan graduation ${fdate(c['Plan Graduation'])}; 280-day limit ${fdate(c['Max End Date (280d)'])}. See the CPA32 plan below.</div></div></div>`;
  const st=TL.filter(s=>s.Class===c.Class);
  const mb=st.reduce((a,s)=>a+s['Missions Behind'],0);
  const left=152-c['Avg Missions Done'], pace=c['Avg Current Pace (/wk)'];
  if(!pace) return `<div class="card" style="border-left:4px solid ${CLS[c.Class]}"><div class="kpi"><div class="lab"><span class="cls ${c.Class}">${c.Class}</span> · arrived ${fdate(c['Arrival Date'])}</div><div class="val" style="font-size:22px">In ground school</div><div class="sub">Day ${c['Day # Today']} of 227. First flight planned ${fdate(D.typeDemand.cpa32.flyStart)}. Plan graduation ${fdate(c['Plan Graduation'])}; 280-day limit ${fdate(c['Max End Date (280d)'])}. To graduate on plan from a 7 Dec start the class needs ${fmt(D.typeDemand.cpa32.mwCatch,0)} missions a week (${fmt(D.typeDemand.cpa32.mwCatch/22,1)} per student).</div></div></div>`;
  const proj=addDays(today,left/pace*7), plan=new Date(c['Plan Graduation']+'T00:00:00'), mx=new Date(c['Max End Date (280d)']+'T00:00:00');
  const late=dd(proj,plan), overMax=dd(proj,mx);
  const row=(k,v)=>`<tr><td style="color:var(--ink2)">${k}</td><td class="n"><b>${v}</b></td></tr>`;
  return `<div class="card" style="border-left:4px solid ${CLS[c.Class]}">
    <div class="kpi"><div class="lab"><span class="cls ${c.Class}">${c.Class}</span> · arrived ${fdate(c['Arrival Date'])}</div>
    <div class="val">${fmt(c['Avg Days Behind'],0)} days behind <span style="font-size:14px;font-weight:500;color:var(--ink2)">on average</span></div>
    <div class="sub">${mb} missions behind plan in total (${fmt(mb/st.length,0)} per student). ${c.Critical} of ${c.Students} students are Critical (more than 21 days behind).</div></div>
    <table style="margin-top:10px">${row('Training day today','Day '+c['Day from Arrival']+' of 248 (from arrival)')}
    ${row('Where the plan says the class should be',c['Planned Phase Today']+' (day '+c['Day from Arrival']+')')}
    ${row('Where the class actually is (average)',phaseAt(c['Avg Position Day'])+' (plan day '+fmt(c['Avg Position Day']+21,0)+')')}
    ${row('Missions done vs expected today',fmt(c['Avg Missions Done'],0)+' of '+fmt(c['Expected Missions Today'],0)+' per student')}
    ${row('Pace now vs pace needed to catch up',fmt(c['Avg Current Pace (/wk)'],1)+' vs '+fmt(c['Avg Required Pace (/wk)'],1)+' missions/wk')}
    ${row('Plan graduation',fdate(c['Plan Graduation']))}
    ${row('Projected graduation at current pace',`<span style="color:#b42323">${fd(proj)} (${late} days late)</span>`)}
    ${row('280-day limit',fdate(c['Max End Date (280d)'])+(overMax>0?` <span style="color:#b42323">(projected ${overMax} days over)</span>`:''))}
    ${row('Students projected past 280 days',c['Students Over Max (projected)']+' of '+c.Students)}</table></div>`}).join('');

const TD=D.typeDemand, TW=TD.weeks, IU={PA28:AV.PA28.upNow,PA44:AV.PA44.upNow}, CU=TD.inUse;
const ceil=v=>Math.ceil(v-1e-9);
const wkEndD=i=>fd(addDays(new Date(TW[i]+'T00:00:00'),6));
const TYPES=[{k:'PA28',name:'PA28-181',ph:'Phases I-III'},{k:'PA44',name:'PA44',ph:'Phase IV'}];
const ser=(p,k)=>TD[p].map(x=>x[k]);
const peak=(p,k)=>{const a=ser(p,k);const m=Math.max(...a);const i=a.indexOf(m);return {m,i}};
$('#inUseNote').innerHTML=`<b>Aircraft available to dispatch now</b> (DVT, as of ${new Date(AV.asOf).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}): <b>PA28-181 ${AV.PA28.upNow} of ${AV.PA28.active}</b> active aircraft (${AV.PA28.longDown} down long-term) and <b>PA44 ${AV.PA44.upNow} of ${AV.PA44.active}</b> (${AV.PA44.longDown} down long-term). Source: Data_Down_History_API. These aircraft are shared with all DVT programs; Cathay students currently fly about ${fmt(CU.PA28,1)} PA28 aircraft-equivalents (${fmt(CU.hrsWk.PA28,0)} hours a week) and no PA44 yet.`;
$('#demandTiles').innerHTML=TYPES.flatMap(t=>[['catch','Catch up on timeline','#2a78d6'],['stay','Stay on track (280-day limit)','#0b0b0b']].map(([p,lab,col])=>{const pk=peak(p,t.k);const x=ceil(pk.m-IU[t.k]);
 return `<div class="card kpi" style="border-left:4px solid ${col};padding:12px 14px"><div class="lab">${t.name} · ${lab}</div><div class="val" style="font-size:26px">${ceil(pk.m)} aircraft</div><div class="sub">Peak ${fmt(pk.m,1)} in the week of ${fdate(TW[pk.i])}. ${x>0?`<b style="color:#b42323">Short by ${x}</b> against the ${IU[t.k]} available now`:`Covered by the ${IU[t.k]} available now`}.</div></div>`})).join('');
const tl=TW.map(d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
const peakLabels={id:'pl',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 12px '+Chart.defaults.font.family;
  [0,1].forEach(di=>{const ds=ch.data.datasets[di],m=ch.getDatasetMeta(di);const mx=Math.max(...ds.data);if(mx<=0)return;const i=ds.data.indexOf(mx);const p=m.data[i];
   const t='Peak '+fmt(mx,1);const w=ctx.measureText(t).width;let x=Math.min(p.x+4,ch.chartArea.right-w-6);const y=p.y-(di===0?8:-16);
   ctx.fillStyle='rgba(252,252,251,.92)';ctx.fillRect(x-2,y-12,w+6,16);ctx.fillStyle=di===0?'#1d5aa3':'#0b0b0b';ctx.textAlign='left';ctx.fillText(t,x,y)});
  const m=ch.getDatasetMeta(2).data;const v=ch.data.datasets[2].data[0];ctx.fillStyle='#0b6a0b';ctx.font='700 12px '+Chart.defaults.font.family;ctx.textAlign='right';ctx.fillText('Available now: '+v,m[m.length-1].x,m[m.length-1].y-6);
  const f=ch.getDatasetMeta(3).data;ctx.fillStyle='#6f6e68';ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.fillText('Active fleet: '+ch.data.datasets[3].data[0],f[f.length-1].x,f[f.length-1].y-5);ctx.restore()}};
const ymax=Math.ceil(Math.max(...ser('catch','PA28'),...ser('stay','PA28'),AV.PA28.active)+2);
TYPES.forEach(t=>new Chart($('#demand'+t.k),{type:'line',data:{labels:tl,datasets:[
 {label:'Catch up on timeline',data:ser('catch',t.k),borderColor:'#2a78d6',backgroundColor:'rgba(42,120,214,.10)',fill:'origin',borderWidth:3,stepped:true,pointRadius:0,pointHoverRadius:5},
 {label:'Stay on track (280-day limit)',data:ser('stay',t.k),borderColor:'#0b0b0b',borderWidth:2.5,stepped:true,pointRadius:0,pointHoverRadius:5,fill:false},
 {label:'Available to dispatch now',data:TW.map(()=>IU[t.k]),borderColor:'#0ca30c',borderWidth:2.5,borderDash:[7,5],pointRadius:0,fill:false},
 {label:'Active fleet (if every aircraft were up)',data:TW.map(()=>AV[t.k].active),borderColor:'#8a8a83',borderWidth:1.5,borderDash:[2,4],pointRadius:0,fill:false}]},
 options:{layout:{padding:{top:24,right:16}},interaction:{mode:'index',intersect:false},
  scales:{y:{beginAtZero:true,max:t.k==='PA28'?ymax:Math.max(AV.PA44.active+1,Math.ceil(Math.max(...ser('catch','PA44'))+2)),title:{display:true,text:t.name+' aircraft needed (Cathay only)',font:{weight:'600'}},ticks:{stepSize:t.k==='PA28'?2:1}},x:{grid:{display:false},title:{display:true,text:'Week starting',font:{weight:'600'}},ticks:{maxTicksLimit:10}}},
  plugins:{tooltip:{callbacks:{title:i=>t.name+' · week of '+fdate(TW[i[0].dataIndex]),label:c=>c.dataset.label+': '+fmt(c.raw,1)+' aircraft'+(c.datasetIndex<2&&c.raw>0?' (round up to '+ceil(c.raw)+')':'')}}}},plugins:[peakLabels,c32Mark]}));
// monthly table
const months={};TW.forEach((d,i)=>{const k=d.slice(0,7);(months[k]=months[k]||[]).push(i)});
const mrows=Object.entries(months).map(([k,ix])=>{const r={mon:new Date(k+'-01T00:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'})};
 ['catch','stay'].forEach(p=>TYPES.forEach(t=>{r[p+t.k]=Math.max(...ix.map(i=>TD[p][i][t.k]))}));return r});
const cellF=k=>v=>{const n=ceil(v);if(n===0)return '<span class="neutral">0</span>';const x=ceil(v-IU[k]);return `<b style="font-size:15px">${n}</b>${x>0?` <span style="color:#b42323;font-weight:700">short ${x}</span>`:` <span style="color:#0b6a0b;font-weight:600">covered</span>`}`};
$('#avP28').textContent=IU.PA28;$('#avP44').textContent=IU.PA44;
makeTable($('#demandTable'),[{k:'mon',h:'Month'},
 {k:'catchPA28',h:'PA28: catch up',n:1,f:cellF('PA28')},{k:'stayPA28',h:'PA28: stay on track',n:1,f:cellF('PA28')},
 {k:'catchPA44',h:'PA44: catch up',n:1,f:cellF('PA44')},{k:'stayPA44',h:'PA44: stay on track',n:1,f:cellF('PA44')}],()=>mrows);
const A=Object.fromEntries(D.assump);
$('#demandAssump').innerHTML=`How the aircraft numbers are worked out: each aircraft flies ${A['Aircraft hours flown per aircraft per flying day']} hours a day, ${A['Flying days per week']} days a week, less a ${Math.round(A['Lost-sortie allowance (weather / maintenance / CNX)']*100)}% allowance for weather, maintenance and cancellations, which gives ${A['Effective aircraft hours per aircraft per week']} usable hours per aircraft per week. Aircraft hours per mission by phase come from benchmark class CPA27, including repeats. Phase IV missions are planned on the PA44; Phases I to III on the PA28-181. Each student is assumed to fly at an even rate from now to their target date, so their demand moves from PA28 to PA44 when they reach Phase IV. The same 33.6 usable hours a week is assumed for both types. CPA32 is planned from its first flight on 18 Dec 2026 (arrived 16 Nov, 32 days of ground school). Figures are aircraft-equivalents; round up when planning.`;
}

new Chart($('#cuClass'),{type:'bar',data:{labels:cls3.map(c=>c.Class),datasets:[
 {label:'To catch up',data:cls3.map(c=>c['Missions/wk to Catch Up']),backgroundColor:'#2a78d6'},
 {label:'To stay ≤ 280 days',data:cls3.map(c=>c['Missions/wk to Stay ≤280d']),backgroundColor:'#9ec5f4'},
 {label:'Flying now',data:cls3.map(c=>c['Current Missions/wk']),backgroundColor:'#52514e'}].map(d=>({...d,...barBase,borderColor:'#fcfcfb',borderWidth:{left:1,right:1},barPercentage:.88,categoryPercentage:.7}))},
 options:{scales:{y:{beginAtZero:true,title:{display:true,text:'Missions per week'}},x:{grid:{display:false}}},plugins:{tooltip:{mode:'index',intersect:false,callbacks:{label:c=>c.dataset.label+': '+fmt(c.raw,0)}}}},plugins:[valLabels(0)]});

const SW=[...D.studentWeekly].sort((a,b)=>(b['Missions/wk to Catch Up']-b['Current Missions/wk'])-(a['Missions/wk to Catch Up']-a['Current Missions/wk']));
$('#gapWrap').style.height=(SW.length*18+60)+'px';
new Chart($('#gapChart'),{type:'bar',data:{labels:SW.map(s=>s.Student),datasets:[
 {type:'scatter',label:'Pace to stay ≤ 280 days',data:SW.map((s,i)=>({x:s['Missions/wk to Stay ≤280d'],y:s.Student})),backgroundColor:'#0b0b0b',borderColor:'#fcfcfb',borderWidth:2,pointRadius:4.5,pointHoverRadius:6},
 {label:'Gap',data:SW.map(s=>[s['Current Missions/wk'],Math.max(s['Current Missions/wk'],s['Missions/wk to Catch Up'])]),backgroundColor:SW.map(s=>CLS[s.Class]),borderRadius:4,borderSkipped:false,barPercentage:.7,categoryPercentage:.9}]},
 options:{indexAxis:'y',scales:{x:{beginAtZero:true,position:'top',title:{display:true,text:'Missions per week'}},y:{type:'category',grid:{display:false},ticks:{autoSkip:false,font:{size:11}}}},
  interaction:{mode:'index',axis:'y',intersect:false},
  plugins:{tooltip:{callbacks:{title:i=>{const s=SW[i[0].dataIndex];return s.Student+' ('+s.Class+')'},label:()=>null,afterBody:i=>{const s=SW[i[0].dataIndex];return ['Flying now: '+fmt(s['Current Missions/wk'])+' /wk','Needed to catch up: '+fmt(s['Missions/wk to Catch Up'])+' /wk','Needed to stay ≤ 280d: '+fmt(s['Missions/wk to Stay ≤280d'])+' /wk','Missions left: '+s['Missions Left']+' · target '+fdate(s['Catch-Up Target Date'])]}}}}}});

makeTable($('#cuSummary'),[{k:'Class',h:'Class',f:v=>v==='Total'?'<b>Total</b>':clsF(v)},{k:'Students',h:'Students',n:1},{k:'Missions Left',h:'Missions left',n:1},
 {k:'Missions/wk to Catch Up',h:'Need /wk (catch up)',n:1,f:v=>fmt(v,0)},{k:'Missions/wk to Stay ≤280d',h:'Need /wk (≤280d)',n:1,f:v=>fmt(v,0)},{k:'Current Missions/wk',h:'Now /wk',n:1,f:v=>fmt(v,0)},
 {k:'Aircraft Needed — Catch Up',h:'Aircraft (catch up)',n:1},{k:'Aircraft Needed — Stay ≤280d',h:'Aircraft (≤280d)',n:1},{k:'Aircraft In Use Now',h:'Aircraft now',n:1,f:(v,r)=>fmt(r[Object.keys(r).find(k=>/Aircraft.*(Now|Current)/i.test(k)&&!/Hrs/.test(k))],1)}],()=>CS);
makeTable($('#assump'),[{k:0,h:'Assumption'},{k:1,h:'Value',n:1,f:v=>v==null?'<i style="color:#8f1f1f">not entered</i>':typeof v==='number'?(v<1?Math.round(v*100)+'%':fmt(v,1)):fdate(v)}],()=>D.assump);

const wkRows=()=>D.studentWeekly.filter(r=>(!$('#wClass').value||r.Class===$('#wClass').value)&&(!$('#wSearch').value||r.Student.toLowerCase().includes($('#wSearch').value.toLowerCase())));
const wr=makeTable($('#wkTable'),[
 {k:'Class',h:'Class',f:clsF},{k:'Student',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'Status',h:'Status',f:stat},{k:'Days Behind',h:'Days behind',n:1},{k:'Missions Done',h:'Done',n:1},{k:'Missions Left',h:'Left',n:1},
 {k:'Catch-Up Target Date',h:'Target date',f:fdate},{k:'Weeks to Target',h:'Weeks left',n:1},{k:'Current Missions/wk',h:'Now /wk',n:1},{k:'Missions/wk to Catch Up',h:'Need /wk',n:1},{k:'Missions/wk to Stay ≤280d',h:'Need /wk (≤280d)',n:1},{k:'Shortfall Missions/wk',h:'Shortfall /wk',n:1,f:v=>`<b>${fmt(v)}</b>`},
 {k:'Aircraft Hrs/wk to Catch Up',h:'AC hrs/wk',n:1},{k:'Remaining Aircraft Hrs',h:'AC hrs left',n:1,f:v=>fmt(v,0)}
],wkRows,$('#wCount'),'students');
['#wClass','#wSearch'].forEach(s=>$(s).addEventListener('input',wr));



/* ---------- CPA32 + three classes ---------- */
{
const T=D.typeDemand,W=T.weeks,P32=T.cpa32,CL3=['CPA29','CPA30','CPA32'];
const cu=v=>Math.ceil(v-1e-9);
const pk32=(p,k)=>Math.max(...T[p].map(w=>w['CPA32_'+k]));
$('#c32Tiles').innerHTML=[
 {lab:'Arrives / starts flying',val:fdate(P32.arrive).replace(' 2026',''),sub:'Flying starts '+fdate(P32.flyStart)+' after 32 days of ground school.'},
 {lab:'Plan graduation (216-day flight path)',val:fdate(P32.planGrad),sub:fmt(P32.wksCatch,1)+' flying weeks. 280-day limit: '+fdate(P32.maxEnd)+'.'},
 {lab:'Missions/week to graduate on plan',val:fmt(P32.mwCatch,0),sub:fmt(P32.mwCatch/22,1)+' per student. To stay within 280 days: '+fmt(P32.mwStay,0)+' ('+fmt(P32.mwStay/22,1)+' per student).'},
 {lab:'CPA32 aircraft at peak (on plan)',val:cu(pk32('catch','PA28'))+' PA28 · '+cu(pk32('catch','PA44'))+' PA44',sub:'PA28 '+fmt(pk32('catch','PA28'),1)+', PA44 '+fmt(pk32('catch','PA44'),1)+' aircraft-equivalents. PA44 from about '+fdate(W[T.catch.findIndex(w=>w.CPA32_PA44>0.05)])+'.'}
].map(t=>`<div class="card kpi" style="border-left:4px solid var(--c32);padding:12px 14px"><div class="lab">${t.lab}</div><div class="val" style="font-size:22px">${t.val}</div><div class="sub">${t.sub}</div></div>`).join('');
const ov=p=>T[p].map((w,i)=>i).filter(i=>CL3.every(c=>T[p][i][c]>0.01));
const note=()=>{const o=ov('catch'),os=ov('stay');const mx=(p,k,ix)=>Math.max(...ix.map(i=>T[p][i][k]));
 return `<b>All three classes flying at the same time</b> (catch up on timeline): from ${fdate(P32.flyStart)} to the week of ${fdate(W[o[o.length-1]])}, when CPA30 reaches plan graduation. Peak need in that window: <b>${cu(mx('catch','PA28',o))} PA28-181</b> and <b>${cu(mx('catch','PA44',o))} PA44</b>, against ${AV.PA28.upNow} and ${AV.PA44.upNow} available to dispatch now (short ${Math.max(0,cu(mx('catch','PA28',o))-AV.PA28.upNow)} and ${Math.max(0,cu(mx('catch','PA44',o))-AV.PA44.upNow)}). On the stay-on-track path the overlap runs to ${fdate(W[os[os.length-1]])} and peaks at ${cu(mx('stay','PA28',os))} PA28-181 and ${cu(mx('stay','PA44',os))} PA44.`};
$('#overlapNote').innerHTML=note();
const lbl=W.map(d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
let path='catch';
const band={id:'band',beforeDatasetsDraw(ch){const o=ov(path);if(!o.length)return;const {ctx,chartArea:a,scales:{x}}=ch;const w=(x.getPixelForValue(1)-x.getPixelForValue(0));
 const x0=x.getPixelForValue(o[0])-w/2,x1=x.getPixelForValue(o[o.length-1])+w/2;ctx.save();ctx.fillStyle='rgba(27,175,122,.12)';ctx.fillRect(x0,a.top,x1-x0,a.bottom-a.top);
 ctx.fillStyle='#0f4a33';ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.textAlign='left';ctx.fillText('All 3 classes flying',x0+4,a.bottom-6);ctx.restore()}};
const totLbl={id:'tot',afterDatasetsDraw(ch){const k=ch.canvas.id.slice(2);const v=T[path].map(w=>w[k]);const m=Math.max(...v);if(m<=0)return;const i=v.indexOf(m);
 const {ctx,scales:{x,y}}=ch;ctx.save();ctx.font='700 12px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.fillText('Peak '+fmt(m,1)+' (all classes)',Math.min(x.getPixelForValue(i),ch.chartArea.right-70),y.getPixelForValue(m)-6);ctx.restore()}};
const charts=['PA28','PA44'].map(k=>new Chart($('#c3'+k),{type:'line',data:{labels:lbl,datasets:[
 ...CL3.map(c=>({label:c,data:T.catch.map(w=>w[c+'_'+k]),borderColor:CLS[c],backgroundColor:CLS[c]+'cc',fill:true,stack:'s',stepped:true,pointRadius:0,borderWidth:1})),
 {label:'Available to dispatch now',data:W.map(()=>AV[k].upNow),borderColor:'#0ca30c',borderWidth:2.5,borderDash:[7,5],pointRadius:0,fill:false,stack:'a'},
 {label:'Active fleet',data:W.map(()=>AV[k].active),borderColor:'#8a8a83',borderWidth:1.5,borderDash:[2,4],pointRadius:0,fill:false,stack:'b'}]},
 options:{layout:{padding:{top:22,right:12}},interaction:{mode:'index',intersect:false},scales:{y:{stacked:true,beginAtZero:true,max:Math.ceil(Math.max(AV[k].active,...T.catch.map(w=>w[k]),...T.stay.map(w=>w[k]))+2),ticks:{stepSize:k==='PA28'?2:1},title:{display:true,text:(k==='PA28'?'PA28-181':'PA44')+' aircraft needed'}},x:{grid:{display:false},ticks:{maxTicksLimit:10}}},
  plugins:{tooltip:{filter:i=>i.datasetIndex>2||i.raw>0.01,callbacks:{title:i=>'Week of '+fdate(W[i[0].dataIndex]),label:c=>c.dataset.label+': '+fmt(c.raw,1),footer:i=>'All classes: '+fmt(T[path][i[0].dataIndex][k],1)+' (round up to '+cu(T[path][i[0].dataIndex][k])+')'}}}},plugins:[band,totLbl,c32Mark]}));
// monthly table
const months={};W.forEach((d,i)=>{(months[d.slice(0,7)]=months[d.slice(0,7)]||[]).push(i)});
let rows=[];
const build=()=>{rows=Object.entries(months).map(([m,ix])=>{const pkI=k=>ix.reduce((b,i)=>T[path][i][k]>T[path][b][k]?i:b,ix[0]);const r={mon:new Date(m+'-01T00:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'})};
 ['PA28','PA44'].forEach(k=>{const i=pkI(k);CL3.forEach(c=>r[c+k]=T[path][i][c+'_'+k]);r['t'+k]=T[path][i][k];r['n'+k]=CL3.filter(c=>T[path][i][c]>0.01).length});return r})};
const cf=v=>v>0.05?fmt(v,1):'<span class="neutral">–</span>';
const tf=k=>(v,r)=>{const n=cu(v);if(!n)return '<span class="neutral">0</span>';const x=n-AV[k].upNow;return `<b style="font-size:15px">${n}</b> ${x>0?`<span style="color:#b42323;font-weight:700">short ${x}</span>`:'<span style="color:#0b6a0b;font-weight:600">covered</span>'}`};
build();
const rt=makeTable($('#c3Table'),[{k:'mon',h:'Month'},
 {k:'CPA29PA28',h:'PA28 · CPA29',n:1,f:cf},{k:'CPA30PA28',h:'PA28 · CPA30',n:1,f:cf},{k:'CPA32PA28',h:'PA28 · CPA32',n:1,f:cf},{k:'tPA28',h:'PA28 total',n:1,f:tf('PA28')},
 {k:'CPA29PA44',h:'PA44 · CPA29',n:1,f:cf},{k:'CPA30PA44',h:'PA44 · CPA30',n:1,f:cf},{k:'CPA32PA44',h:'PA44 · CPA32',n:1,f:cf},{k:'tPA44',h:'PA44 total',n:1,f:tf('PA44')}],()=>rows);
document.querySelectorAll('.pbtn').forEach(b=>b.onclick=()=>{path=b.dataset.p;document.querySelectorAll('.pbtn').forEach(x=>x.classList.toggle('on',x===b));
 charts.forEach((ch,j)=>{const k=['PA28','PA44'][j];CL3.forEach((c,ci)=>ch.data.datasets[ci].data=T[path].map(w=>w[c+'_'+k]));ch.update()});build();rt()});
}

/* ---------- availability trend ---------- */
{
const AVD=AV.dates.map(d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
const shortRet=k=>AV.detail.filter(x=>x.type===(k==='PA28'?'PA28-181':'PA44')&&x.status==='Down'&&x.dtype==='Short-term').length;
$('#availTiles').innerHTML=[['PA28','PA28-181'],['PA44','PA44']].flatMap(([k,n])=>{const a=AV[k];const pc=Math.ceil(Math.max(...TDG.catch.map(x=>x[k]))-1e-9),ps=Math.ceil(Math.max(...TDG.stay.map(x=>x[k]))-1e-9);
 return [`<div class="card kpi" style="border-left:4px solid #0ca30c;padding:12px 14px"><div class="lab">${n} · available to dispatch now</div><div class="val" style="font-size:26px">${a.upNow} of ${a.active}</div><div class="sub">${a.active-a.upNow} down (${a.longDown} long-term, ${shortRet(k)} short-term). 28-day average: ${fmt(a.avg28,1)} up.</div></div>`,
 `<div class="card kpi" style="border-left:4px solid ${a.upNow>=pc?'#0ca30c':'#d03b3b'};padding:12px 14px"><div class="lab">${n} · Cathay need vs available now</div><div class="val" style="font-size:26px">${pc>a.upNow?'Short '+(pc-a.upNow):'Covered'}</div><div class="sub">Catch up needs ${pc} at peak; stay on track needs ${ps}${ps>a.upNow?` (short ${ps-a.upNow})`:''}. If all short-term downs return: ${a.upNow+shortRet(k)} available.</div></div>`]}).join('');
[['PA28','PA28-181'],['PA44','PA44']].forEach(([k,n])=>{const a=AV[k];const pc=Math.max(...TDG.catch.map(x=>x[k]));
 new Chart($('#av'+k),{type:'bar',data:{labels:AVD,datasets:[
  {type:'bar',label:'Up at 07:00',data:a.start,backgroundColor:'#9fd59f',borderRadius:2,barPercentage:.9,categoryPercentage:.95,order:3},
  {type:'line',label:'Average up, 06:00 to 20:00',data:a.avg,borderColor:'#0b6a0b',borderWidth:2,pointRadius:0,tension:.2,order:1},
  {type:'line',label:'Active fleet',data:AVD.map(()=>a.active),borderColor:'#8a8a83',borderWidth:1.5,borderDash:[2,4],pointRadius:0,order:2},
  {type:'line',label:'Cathay catch-up peak need',data:AVD.map(()=>+pc.toFixed(1)),borderColor:'#2a78d6',borderWidth:2,borderDash:[7,5],pointRadius:0,order:2}]},
  options:{interaction:{mode:'index',intersect:false},scales:{y:{beginAtZero:true,max:Math.ceil(Math.max(a.active,pc)+1),ticks:{stepSize:k==='PA28'?2:1},title:{display:true,text:n+' aircraft'}},x:{grid:{display:false},ticks:{maxTicksLimit:9}}},
   plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12,boxHeight:8}},tooltip:{callbacks:{title:i=>new Date(AV.dates[i[0].dataIndex]+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),label:c=>c.dataset.label+': '+fmt(c.raw,1)}}}}});});
const dd=AV.detail.filter(x=>x.status==='Down').sort((a,b)=>a.type.localeCompare(b.type)||(a.days-b.days));
makeTable($('#downTable'),[{k:'ac',h:'Aircraft',f:v=>`<b>${esc(v)}</b>`},{k:'type',h:'Type'},{k:'since',h:'Down since',f:v=>v?fdate(v.slice(0,10)):'–'},{k:'days',h:'Days down',n:1},
 {k:'dtype',h:'Category',f:v=>v==='Long-term'?'<span class="pill P1"><i class="dot"></i>Long-term</span>':'<span class="pill P3"><i class="dot"></i>Short-term</span>'},{k:'reason',h:'Reason'},{k:'cmnt',h:'Down comment',f:v=>`<div class="issues">${esc(v)}</div>`}],()=>dd);
}

/* ---------- WEEKLY FLIGHT PLAN ---------- */
{
const F=D.wfp, ST=F.students, EV=F.events;
const dl=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const actCls=a=>a==='Catch Up'?'cu':a==='Slow Down'?'sd':'op';
const actPill=a=>`<span class="act ${actCls(a)}"><i></i>${esc(a)}</span>`;
const ACOL={'Catch Up':'#d03b3b','On Plan':'#2a78d6','Slow Down':'#8a8a83'};
const evType=n=>/Stg/.test(n)?'stg':((EV[n]||{}).type==='Sim'?'sim':'ac');
const evHrs=n=>(EV[n]||{}).hrs||0;
const cellEv=c=>c?String(c).split(',').map(x=>x.trim()).filter(Boolean):[];
const I=F.inputs;
$('#fpLede').innerHTML=`Who to schedule, on what, and when, for the plan week <b>${dl(F.days[0])} to ${dl(F.days[6])}</b>. Built from data as of ${fdate(I['Data as of'])}. The goal is to bring every class inside a 2-week band, so students move through the syllabus together and catch up to the timeline.`;
$('#fpRules').innerHTML=[
 ['2-week band','Each class has a band of <b>class median ± '+I['Band half-width (days either side of class median)']+' days</b> behind plan. Everyone inside the band is moving with the class.'],
 [actPill('Catch Up'),'Behind the band. Book as many missions as possible, up to <b>'+I['Max missions per student per week']+' per week</b>. These students get first pick of aircraft and instructors.'],
 [actPill('On Plan'),'Inside the band. Book at the <b>plan pace</b> for their phase (about 1.7 a week in Phase II, 3.8 a week in Phase III).'],
 [actPill('Slow Down'),'Ahead of the band. Book <b>'+I['Slow-down pace (missions/wk)']+' per week</b> (or half the plan pace if that is lower) to free aircraft for students who are behind.']
].map(([a,b])=>`<div><div style="font-weight:700;margin-bottom:4px">${a}</div>${b}</div>`).join('');
const tot=F.classes.find(c=>c.Class==='Total'), cls=F.classes.filter(c=>c.Class!=='Total');
{const c32=cls.find(c=>c.Class==='CPA32'),fs=D.typeDemand.cpa32.flyStart;if(c32&&c32['Aircraft Sorties This Week']>0&&F.days[0]<fs){const x=$('#fp32');x.style.display='block';
 x.innerHTML=`<b>Check CPA32:</b> the workbook schedules ${c32['Aircraft Sorties This Week']} CPA32 flights this week (${fmt(c32['Aircraft Needed'],1)} aircraft), but CPA32 is planned to start flying on ${fdate(fs)} after 32 days of ground school. The workbook now treats CPA32 as flying because its ground-school events appear in the progression data. If CPA32 is still in ground school, leave those slots for CPA29 and CPA30. Without CPA32 this week needs ${fmt(tot['Aircraft Needed']-c32['Aircraft Needed'],1)} aircraft.`;}}
const p28=AV.PA28.upNow;
const needAC=tot['Aircraft Needed'];
const reFly=ST.filter(s=>String(s['Previous Mission Check']).startsWith('✘')), open=ST.filter(s=>String(s['Previous Mission Check']).startsWith('⚠')), unas=ST.filter(s=>s['Assigned Instructor']==='Unassigned');
const simCount=ST.reduce((a,s)=>a+s.plan.flatMap(cellEv).filter(n=>evType(n)==='sim').length,0);
$('#fpKpis').innerHTML=[
 {lab:'Catch Up',val:tot['Catch Up'],sub:cls.map(c=>c.Class+' '+c['Catch Up']).join(' · ')+'. Book these first.',col:'#d03b3b'},
 {lab:'On Plan',val:tot['On Plan'],sub:cls.map(c=>c.Class+' '+c['On Plan']).join(' · '),col:'#2a78d6'},
 {lab:'Slow Down',val:tot['Slow Down'],sub:cls.map(c=>c.Class+' '+c['Slow Down']).join(' · ')+'. Frees aircraft for others.',col:'#8a8a83'},
 {lab:'Missions to book this week',val:tot['Missions This Week'],sub:`${tot['Aircraft Sorties This Week']} aircraft sorties (${fmt(tot['Aircraft Hrs This Week'],0)} aircraft hours) and ${simCount} sim sessions.`,col:'#0f2742'},
 {lab:'Aircraft needed this week',val:fmt(needAC,1),sub:`vs <b>${p28} PA28-181</b> available to dispatch now: ${needAC>p28?'<b style="color:#b42323">short '+Math.ceil(needAC-p28)+'</b>':'covered'}. All flights this week are PA28-181 (no Phase IV yet).`,col:needAC>p28?'#d03b3b':'#0ca30c'},
 {lab:'Need attention first',val:reFly.length+open.length+unas.length,sub:`${reFly.length} re-fly, ${open.length} with an earlier mission open, ${unas.length} without an instructor.`,col:'#ec835a'}
].map(k=>`<div class="card kpi" style="border-left:4px solid ${k.col}"><div class="lab">${k.lab}</div><div class="val">${k.val}</div><div class="sub">${k.sub}</div></div>`).join('');
const li=s=>`<li><b>${esc(s.Student)}</b> <span class="small">${s.Class} · ${esc(s['Assigned Instructor'])}</span><br><span class="chk ${String(s['Previous Mission Check']).startsWith('✘')?'bad':'warn'}">${esc(String(s['Previous Mission Check']).replace(/^[✘⚠✔]\s*/,''))}</span></li>`;
$('#fpAtt').innerHTML=
 `<div class="card" style="border-left:4px solid #d03b3b"><h3>Re-fly needed (last grade U or I) <span class="cnt">${reFly.length}</span></h3><p class="cap" style="margin:4px 0 0">Book the re-fly before anything new. Debrief with the instructor.</p><ul>${reFly.map(li).join('')||'<li>None</li>'}</ul></div>`+
 `<div class="card" style="border-left:4px solid #8a8a83"><h3>No instructor assigned <span class="cnt">${unas.length}</span></h3><p class="cap" style="margin:4px 0 0">Assign an instructor before booking.</p><ul>${(()=>{const out=[];['CPA29','CPA30','CPA32'].forEach(c=>{const u=unas.filter(s=>s.Class===c),all=ST.filter(s=>s.Class===c);if(!u.length)return;if(u.length===all.length&&u.length>3)out.push(`<li><b>All ${u.length} ${c} students</b> <span class="small">new class: assign instructors before first flights</span></li>`);else u.forEach(s=>out.push(`<li><b>${esc(s.Student)}</b> <span class="small">${s.Class} · ${esc(s['Band Action'])} · ${s['Days Behind Plan']} days behind</span></li>`))});return out.join('')||'<li>None</li>'})()}</ul></div>`+
 `<div class="card wide2" style="border-left:4px solid #fab219"><h3>Earlier mission still open <span class="cnt">${open.length}</span></h3><p class="cap" style="margin:4px 0 0">A mission earlier in the syllabus was never passed. Fly it first, then continue in order.</p><ul>${open.map(li).join('')||'<li>None</li>'}</ul></div>`;
// filters
[...new Set(ST.map(s=>s['Assigned Instructor']))].sort().forEach(n=>$('#fpInst').insertAdjacentHTML('beforeend',`<option>${esc(n)}</option>`));
F.days.forEach((d,i)=>$('#fpDay').insertAdjacentHTML('beforeend',`<option value="${i}">${dl(d)}</option>`));
const chipsF=c=>cellEv(c).map(n=>`<span class="mchip ${evType(n)}" title="${esc(n)}: ${fmt(evHrs(n),1)} hrs">${esc(n)}</span>`).join('')||'';
const chkF=v=>{v=String(v||'');const k=v.startsWith('✘')?'bad':v.startsWith('⚠')?'warn':'ok';return `<span class="chk ${k}">${esc(v)}</span>`};
const cols=[{k:'Priority',h:'#',n:1},{k:'Student',h:'Student',f:(v,r)=>`<b>${esc(v)}</b><br><span class="cls ${r.Class}">${r.Class}</span> <span class="small">${esc(r.Phase)}</span>`},
 {k:'Assigned Instructor',h:'Instructor',f:v=>v==='Unassigned'?'<b style="color:#b42323">Unassigned</b>':esc(v)},
 {k:'Days Behind Plan',h:'Days behind',n:1,f:v=>`<b>${v}</b>`},{k:'Band Action',h:'Action',f:actPill},

 {k:'Next Mission',h:'Next mission',f:(v,r)=>{const c=String(r['Previous Mission Check']||'');return `<b>${esc((v||'').replace('INTG ',''))}</b>`+(c.startsWith('✘')?'<br><span class="chk bad">✘ re-fly</span>':c.startsWith('⚠')?'<br><span class="chk warn">⚠ earlier mission</span>':'')}},
 {k:'Missions This Week',h:'This week',n:1,f:(v,r)=>`<b>${v}</b><br><span class="small">${r['Aircraft Sorties This Week']} aircraft</span>`},
 ...F.days.map((d,i)=>({k:'d'+i,h:dl(d).replace(',',''),cls:'day',f:(v,r)=>chipsF(r.plan[i]),sv:r=>cellEv(r.plan[i]).length})),
 {k:'Previous Mission Check',h:'Check',f:chkF},
 {k:'Last Graded Flight/Sim',h:'Last flight / sim',f:(v,r)=>`${esc((v||'').replace('INTG ',''))} <b>${esc(r.Grade||'')}</b><br><span class="small">${r.Date?fdate(String(r.Date).slice(0,10)):''}</span>`},
 {k:'Projected Days Behind (end of week)',h:'Days behind after this week',n:1,f:(v,r)=>{const d=v-r['Days Behind Plan'];return `<b>${fmt(v,0)}</b> ${Math.abs(d)>=0.5?`<span class="delta ${d<0?'down-good':'up-bad'}">${d<0?'▼':'▲'} ${fmt(Math.abs(d),0)}</span>`:''}`}}];
const fpRows=()=>ST.filter(s=>(!$('#fpClass').value||s.Class===$('#fpClass').value)&&(!$('#fpAct').value||s['Band Action']===$('#fpAct').value)&&(!$('#fpInst').value||s['Assigned Instructor']===$('#fpInst').value)
 &&($('#fpDay').value===''||cellEv(s.plan[+$('#fpDay').value]).length)&&(!$('#fpAttOnly').checked||!String(s['Previous Mission Check']).startsWith('✔')||s['Assigned Instructor']==='Unassigned')
 &&(!$('#fpSearch').value||s.Student.toLowerCase().includes($('#fpSearch').value.toLowerCase())));
// custom table (sticky student col, day classes)
let sk=null,sd=1;
function fpRender(){let rr=fpRows();if(sk){const c=cols.find(c=>c.k===sk);rr=[...rr].sort((a,b)=>{const x=c.sv?c.sv(a):a[c.k],y=c.sv?c.sv(b):b[c.k];return (x>y?1:x<y?-1:0)*sd})}
 $('#fpTable').innerHTML='<thead><tr>'+cols.map((c,j)=>`<th data-k="${c.k}" class="${c.n?'n':''} ${c.cls||''} ${j===1?'stick':''}">${c.h}${sk===c.k?(sd>0?' ▲':' ▼'):''}</th>`).join('')+'</tr></thead><tbody>'+
 rr.map(r=>'<tr>'+cols.map((c,j)=>`<td class="${c.n?'n':''} ${c.cls||''} ${j===1?'stick':''}">${c.f?c.f(r[c.k],r):esc(fmt(r[c.k]))}</td>`).join('')+'</tr>').join('')+'</tbody>';
 $('#fpTable').querySelectorAll('th').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(sk===k)sd=-sd;else{sk=k;sd=1}fpRender()});
 $('#fpCount').textContent=rr.length+' students'+($('#fpDay').value!==''?' flying '+dl(F.days[+$('#fpDay').value]):'');}
['#fpClass','#fpAct','#fpInst','#fpDay','#fpAttOnly','#fpSearch'].forEach(x=>$(x).addEventListener('input',fpRender));
fpRender();
// day chart
const cap=p28*6*0.8;
const dayHrs=c=>F.days.map((d,i)=>+ST.filter(s=>s.Class===c).reduce((a,s)=>a+cellEv(s.plan[i]).filter(n=>evType(n)!=='sim').reduce((b,n)=>b+evHrs(n),0),0).toFixed(1));
const dh29=dayHrs('CPA29'),dh30=dayHrs('CPA30');
const daySort=i=>ST.reduce((a,s)=>a+cellEv(s.plan[i]).filter(n=>evType(n)!=='sim').length,0);
new Chart($('#fpDayChart'),{type:'bar',data:{labels:F.days.map(d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric'})),datasets:[
 {label:'CPA29',data:dh29,backgroundColor:CLS.CPA29,stack:'s',borderColor:'#fcfcfb',borderWidth:{top:2},borderSkipped:false},
 {label:'CPA30',data:dh30,backgroundColor:CLS.CPA30,stack:'s',borderRadius:{topLeft:4,topRight:4},borderSkipped:false},
 {type:'line',label:'Daily capacity of aircraft up now',data:F.days.map(()=>+cap.toFixed(1)),borderColor:'#0ca30c',borderDash:[7,5],borderWidth:2,pointRadius:0}]},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Aircraft hours'}}},
  plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+fmt(c.raw,1)+' hrs',footer:i=>{const j=i[0].dataIndex;return daySort(j)+' aircraft sorties · '+fmt(dh29[j]+dh30[j],1)+' hrs total'}}}}},
 plugins:[{id:'dt',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.textAlign='center';ctx.fillStyle='#0b0b0b';const m=ch.getDatasetMeta(1);m.data.forEach((b,j)=>ctx.fillText(daySort(j)+' sorties',b.x,b.y-6));ctx.restore()}}]});
const over=F.days.map((d,i)=>dh29[i]+dh30[i]-cap).map((v,i)=>[i,v]).filter(x=>x[1]>0.5);
$('#fpDayNote').innerHTML=`Capacity: ${p28} PA28-181 up now × 6 hours × 80% = ${fmt(cap,1)} aircraft hours a day. `+(over.length?`<b style="color:#b42323">Over capacity on ${over.map(x=>dl(F.days[x[0]])+' (+'+fmt(x[1],0)+' hrs)').join(', ')}.</b> Move Slow Down and On Plan students to lighter days first.`:'Every day is within capacity.');
// instructor chart
const IN=[...F.instructors].sort((a,b)=>b['Missions This Week']-a['Missions This Week']);
$('#fpInstWrap').style.height=(IN.length*24+50)+'px';
new Chart($('#fpInstChart'),{type:'bar',data:{labels:IN.map(x=>x.Instructor),datasets:[{data:IN.map(x=>x['Missions This Week']),backgroundColor:IN.map(x=>x.Instructor==='Unassigned'?'#8a8a83':x['Catch Up Students']>0?'#d03b3b':'#2a78d6'),...barBase,barPercentage:.75}]},
 options:{layout:{padding:{right:110}},indexAxis:'y',scales:{x:{beginAtZero:true,title:{display:true,text:'Missions planned this week'}},y:{grid:{display:false},ticks:{autoSkip:false}}},
  plugins:{tooltip:{callbacks:{label:c=>{const x=IN[c.dataIndex];return [x['Missions This Week']+' missions, '+x['Aircraft Sorties']+' aircraft sorties',x.Students+' students, '+x['Catch Up Students']+' Catch Up']}}}}},
 plugins:[{id:'il',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.textBaseline='middle';ctx.fillStyle='#0b0b0b';ch.getDatasetMeta(0).data.forEach((b,j)=>{const x=IN[j];ctx.fillText(x['Missions This Week']+' ('+x['Aircraft Sorties']+' ac)'+(x['Catch Up Students']?' · '+x['Catch Up Students']+' CU':''),b.x+6,b.y)});ctx.restore()}}]});
// band strip
const CL=cls.map(c=>c.Class);
const jit=(i)=>((i*37)%11-5)/22;
new Chart($('#fpBand'),{type:'scatter',data:{datasets:['Catch Up','On Plan','Slow Down'].map(a=>({label:a,data:ST.filter(s=>s['Band Action']===a).map((s,i)=>({x:s['Days Behind Plan'],y:CL.indexOf(s.Class)+jit(ST.indexOf(s)),n:s.Student})),backgroundColor:ACOL[a],borderColor:'#fcfcfb',borderWidth:1.5,pointRadius:6,pointHoverRadius:8}))},
 options:{scales:{x:{beginAtZero:true,title:{display:true,text:'Days behind plan'}},y:{min:-0.6,max:CL.length-0.4,ticks:{stepSize:1,callback:v=>CL[v]||''},grid:{display:false}}},
  plugins:{tooltip:{callbacks:{label:c=>c.raw.n+': '+c.raw.x+' days behind ('+c.dataset.label+')'}}}},
 plugins:[{id:'bx',beforeDatasetsDraw(ch){const {ctx,scales:{x,y}}=ch;ctx.save();cls.forEach((c,i)=>{const x0=x.getPixelForValue(c['Band From (days)']),x1=x.getPixelForValue(c['Band To (days)']),y0=y.getPixelForValue(i+0.38),y1=y.getPixelForValue(i-0.38);ctx.fillStyle='rgba(27,175,122,.16)';ctx.strokeStyle='#8fd3b6';ctx.fillRect(x0,y0,x1-x0,y1-y0);ctx.strokeRect(x0,y0,x1-x0,y1-y0);
  ctx.fillStyle='#0f4a33';ctx.font='600 11px '+Chart.defaults.font.family;ctx.textAlign='center';ctx.fillText('band '+c['Band From (days)']+'–'+c['Band To (days)'],(x0+x1)/2,y0-3)});ctx.restore()}}]});
// spread
const SP=F.spread.rows;
new Chart($('#fpSpread'),{type:'line',data:{labels:SP.map(r=>new Date(r[0]+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})),datasets:[
 {label:'CPA29',data:SP.map(r=>r[2]),borderColor:CLS.CPA29,backgroundColor:CLS.CPA29,borderWidth:2.5,pointRadius:3},
 {label:'CPA30',data:SP.map(r=>r[3]),borderColor:CLS.CPA30,backgroundColor:CLS.CPA30,borderWidth:2.5,pointRadius:3},
 {label:'14-day target',data:SP.map(r=>r[1]),borderColor:'#0b6a0b',borderDash:[7,5],borderWidth:2,pointRadius:0}]},
 options:{interaction:{mode:'index',intersect:false},scales:{y:{beginAtZero:true,title:{display:true,text:'Spread (days)'}},x:{grid:{display:false}}},plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+fmt(c.raw,0)+' days'}}}}});
makeTable($('#fpClassTable'),[{k:'Class',h:'Class',f:v=>v==='Total'?'<b>Total</b>':clsF(v)},{k:'Students',h:'Students',n:1},{k:'Median Days Behind',h:'Median days behind',n:1},
 {k:'Band From (days)',h:'2-week band',f:(v,r)=>v==null?'':v+' to '+r['Band To (days)']+' days'},{k:'Leader (days behind)',h:'Most ahead',n:1},{k:'Trailer (days behind)',h:'Most behind',n:1},
 {k:'Within 2 Weeks?',h:'Within 2 weeks?',f:v=>v?`<span class="chk ${String(v).startsWith('✔')?'ok':'bad'}">${esc(v)}</span>`:''},
 {k:'Catch Up',h:'Catch Up',n:1},{k:'On Plan',h:'On Plan',n:1},{k:'Slow Down',h:'Slow Down',n:1},{k:'Missions This Week',h:'Missions',n:1},{k:'Aircraft Sorties This Week',h:'Aircraft sorties',n:1},{k:'Aircraft Hrs This Week',h:'Aircraft hrs',n:1,f:v=>fmt(v,0)},{k:'Aircraft Needed',h:'Aircraft needed',n:1,f:v=>fmt(v,1)}],()=>F.classes);
$('#fpNote32').textContent=F.note32||'';
// outlook
['CPA29','CPA30'].forEach(c=>{const O=F.outlook[c];const lb=O.rows.map(r=>new Date(r.week+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
 const act=n=>(ST.find(s=>s.Student===n)||{})['Band Action'];
 new Chart($('#fpOut'+c.slice(3)),{type:'line',data:{labels:lb,datasets:[
  {label:'Band low',data:O.rows.map(r=>r.lo),borderColor:'rgba(0,0,0,0)',pointRadius:0,fill:false},
  {label:'2-week band',data:O.rows.map(r=>r.hi),borderColor:'rgba(0,0,0,0)',backgroundColor:'rgba(27,175,122,.16)',pointRadius:0,fill:'-1'},
  ...O.names.map((n,j)=>({label:n,data:O.rows.map(r=>r.v[j]),borderColor:(ACOL[act(n)]||'#8a8a83')+'cc',borderWidth:1.5,pointRadius:0,pointHoverRadius:4,tension:.2,fill:false}))]},
  options:{interaction:{mode:'nearest',intersect:false},scales:{y:{beginAtZero:true,title:{display:true,text:'Days behind plan'}},x:{grid:{display:false}}},
   plugins:{tooltip:{filter:i=>i.datasetIndex>1,callbacks:{label:c=>c.dataset.label+': '+fmt(c.raw,0)+' days ('+(act(c.dataset.label)||'')+')'}}}}});});
}

/* ---------- DAILY CHANGES ---------- */
const H=D.hist, HD=H.dates, NS=H.students;
const F={m:0,b:1,st:2,sc:3,lv:4,since:5,pace:6,risk:7,sp:8,tu:9,ru:10,cnx:11,inc:12,pts:13,ph:14,need:15};
const dlab=s=>new Date(s+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const evByDay={}; H.events.forEach(e=>(evByDay[e.d]=evByDay[e.d]||[]).push(e));
const CATS=['Student','Weather','Aircraft / FTD','Instructor','Scheduling / other'];
const CATC={'Student':'#eb6834','Weather':'#2a78d6','Aircraft / FTD':'#1baf7a','Instructor':'#eda100','Scheduling / other':'#e87ba4'};
$('#dCnxLeg').innerHTML=CATS.map(c=>`<span><i class="sw" style="background:${CATC[c]}"></i>${c}</span>`).join('');
const LVN={P1:'P1 – Urgent',P2:'P2 – High',P3:'P3 – Moderate',P4:'P4 – Lower'};
let di=HD.length-1;
HD.forEach((d,i)=>$('#dSel').insertAdjacentHTML('beforeend',`<option value="${i}" ${i?'':'disabled'}>${dlab(d)}${i===HD.length-1?' (latest)':''}</option>`));
const avgB=(i,c)=>{const a=NS.filter(s=>s.c===c).map(s=>s.s[i][F.b]).filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null};
const cntLv=(i,l)=>NS.filter(s=>s.s[i][F.lv]===l).length;
const cntBehind=i=>NS.filter(s=>s.s[i][F.st]==='Behind'||s.s[i][F.st]==='Critical').length;
const newM=(d,c)=>(evByDay[d]||[]).filter(e=>e.new&&(!c||e.c===c)).length;
function dlt(v,goodDown=true,dec=0){if(v==null||Math.abs(v)<(dec?0.05:0.5))return '<span class="delta neutral">no change</span>';const up=v>0;const cls=(up===goodDown)?'up-bad':'down-good';return `<span class="delta ${cls}">${up?'▲ +':'▼ '}${dec?v.toFixed(dec):v}</span>`}

/* charts */
const xl=HD.map(d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
const selPlugin={id:'sel',beforeDatasetsDraw(ch){const {ctx,chartArea:a,scales:{x}}=ch;const px=x.getPixelForValue(di);const w=Math.max(8,(a.right-a.left)/HD.length);ctx.save();ctx.fillStyle='rgba(15,39,66,.08)';ctx.fillRect(px-w/2,a.top,w,a.bottom-a.top);ctx.restore()}};
const dimC=(col,i)=>i===di?col:col+'99';

/* ---- 7-day and 7-month activity (top of Daily Changes) ---- */
(function(){
 const Q=D.dc7;if(!Q)return;const CL=Q.classes.filter(c=>CLS[c]);
 const sum=(o,k)=>o.labels.map((_,i)=>CL.reduce((a,c)=>a+(o[k][c][i]||0),0));
 const r1=v=>Math.round(v*10)/10;
 const fit=(ys,from=0,to=ys.length-1)=>{const pts=ys.map((y,i)=>[i,y]).slice(from,to+1);const n=pts.length;if(n<2)return ys.map(()=>null);const mx=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n;let sxy=0,sxx=0;pts.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2});const b=sxx?sxy/sxx:0;return ys.map((_,i)=>i<from||i>to?null:r1(my+b*(i-mx)))};
 const pct=(a,b)=>b?Math.round((a-b)/b*100):null;
 const arrow=(v,unit='%')=>v==null?'<span class="delta neutral">n/a</span>':`<span class="delta ${v>=0?'down-good':'up-bad'}">${v>=0?'▲ +':'▼ '}${v}${unit}</span>`;
 const kp=(lab,val,sub)=>`<div class="card kpi"><div class="lab">${lab}</div><div class="val">${val}</div><div class="sub">${sub}</div></div>`;
 const trendDs=(ys,from,to)=>({type:'line',label:'Trend',data:fit(ys,from,to),borderColor:'#0f2742',borderDash:[6,4],borderWidth:2,pointRadius:0,fill:false,order:0});
 const stackBar=(o,k)=>CL.map(c=>({type:'bar',label:c,data:o[k][c],backgroundColor:CLS[c],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false,borderRadius:2,order:1}));
 const opt=(yt,unit)=>({interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,title:{display:true,text:yt}}},plugins:{legend:{display:false},tooltip:{filter:i=>i.dataset.label!=='Trend',callbacks:{footer:i=>'Total: '+r1(i.filter(x=>x.dataset.label!=='Trend').reduce((a,b)=>a+(b.raw||0),0))+unit}}}});
 const dl=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 // 7 days
 const d=Q.d7,p=Q.p7,dm=sum(d,'miss'),dh=sum(d,'hrs'),pm=sum(p,'miss').reduce((a,b)=>a+b,0),ph=sum(p,'hrs').reduce((a,b)=>a+b,0);
 const tm=dm.reduce((a,b)=>a+b,0),th=r1(dh.reduce((a,b)=>a+b,0)),act=dm.filter(v=>v>0).length;
 const fm=fit(dm),fh=fit(dh),dir=(f,u)=>{const s=f[f.length-1]-f[0];return Math.abs(s)<(u?2:1.5)?'flat':s>0?'rising':'falling'};
 $('#dc7cap').innerHTML=`${dl(d.labels[0])} to ${dl(d.labels[6])}. Missions completed = missions graded Satisfactory for the first time (same count as the six-week chart below). Flight hours = actual aircraft hours flown (PA28 + PA44), any grade, cancellations excluded. The dashed line is the straight-line trend across the 7 days.`;
 $('#dc7k').innerHTML=kp('Missions completed',tm,`${arrow(pct(tm,pm))} vs previous 7 days (${pm})`)+kp('Flight hours',th,`${arrow(pct(th,ph))} vs previous 7 days (${r1(ph)})`)+kp('Average per flying day',act?Math.round(tm/act)+' msn':'–',`${act?r1(th/act):'–'} flight hrs · ${act} of 7 days with activity`)+kp('7-day trend',`<span style="font-size:22px">Missions ${dir(fm)}</span>`,`Flight hours ${dir(fh,1)}`);
 const l7=d.labels.map(x=>new Date(x+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric'}));
 new Chart($('#dc7Miss'),{data:{labels:l7,datasets:[trendDs(dm,0,6),...stackBar(d,'miss')]},options:opt('Missions','')});
 new Chart($('#dc7Hrs'),{data:{labels:l7,datasets:[trendDs(dh,0,6),...stackBar(d,'hrs')]},options:opt('Flight hours',' h')});
 // 7 months
 const m=Q.m7,mm=sum(m,'miss'),mh=sum(m,'hrs').map(r1),n=mm.length;
 const first=mm.findIndex(v=>v>0),fh0=mh.findIndex(v=>v>0);
 const ml=m.labels.map(x=>new Date(x+'-01T00:00:00').toLocaleDateString('en-GB',{month:'short',year:'2-digit'}));
 const mo=(arr,i)=>i>0&&arr[i-1]?pct(arr[i],arr[i-1]):null;
 const last=n-1,partial=m.daysIn[last]<new Date(m.labels[last].slice(0,4),+m.labels[last].slice(5),0).getDate();
 const L=partial?last-1:last;
 const fM=fit(mm,first,L),fH=fit(mh,fh0,L);
 const avg3=(a)=>{const s=a.slice(0,L+1).slice(-3);return s.reduce((x,y)=>x+y,0)/s.length};
 $('#dc7mcap').innerHTML=`${ml[0]} to ${ml[last]}${partial?` (${ml[last]} is partial: data through ${dl(Q.asOf)})`:''}. Cathay flying started 22 Jun 2026, so earlier months are zero. The dashed line is the straight-line trend from the first month with activity${partial?' to the last full month; the partial month is left out of the trend and the comparisons':''}. Hover a bar for the month-on-month change.`;
 const so=partial?`<br>${ml[last]} so far: ${mm[last]} msn, ${r1(mh[last])} h (${m.daysIn[last]} day${m.daysIn[last]>1?'s':''})`:'';
 $('#dc7mk').innerHTML=kp(`Missions in ${ml[L]}`,mm[L],`${arrow(mo(mm,L))} vs ${ml[L-1]} (${mm[L-1]})${so}`)+kp(`Flight hours in ${ml[L]}`,r1(mh[L]),`${arrow(mo(mh,L))} vs ${ml[L-1]} (${r1(mh[L-1])})`)+kp('3-month average',Math.round(avg3(mm))+' msn',`${Math.round(avg3(mh))} flight hrs per month`)+kp('Trend per month',`<span style="font-size:22px">${(fM[L]-fM[L-1]>=0?'+':'')+Math.round(fM[L]-fM[L-1])} msn</span>`,`${(fH[L]-fH[L-1]>=0?'+':'')+Math.round(fH[L]-fH[L-1])} flight hrs per month`);
 const mopt=(yt,unit,arr)=>{const o=opt(yt,unit);o.plugins.tooltip.callbacks.afterFooter=i=>{const v=mo(arr,i[0].dataIndex);return v==null?'':'vs previous month: '+(v>=0?'+':'')+v+'%'};return o};
 new Chart($('#dc7mMiss'),{data:{labels:ml,datasets:[trendDs(mm,first,L),...stackBar(m,'miss')]},options:mopt('Missions','',mm)});
 new Chart($('#dc7mHrs'),{data:{labels:ml,datasets:[trendDs(mh,fh0,L),...stackBar(m,'hrs')]},options:mopt('Flight hours',' h',mh)});
})();
const chMiss=new Chart($('#dMiss'),{type:'bar',data:{labels:xl,datasets:['CPA29','CPA30','CPA32'].map(c=>({label:c,data:HD.map(d=>newM(d,c)),backgroundColor:CLS[c],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false,borderRadius:2}))},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{maxTicksLimit:8}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Missions'}}},plugins:{tooltip:{callbacks:{title:i=>dlab(HD[i[0].dataIndex]),footer:i=>'Total: '+i.reduce((a,b)=>a+b.raw,0)}}},onClick:(e,el)=>{if(el.length)setDay(el[0].index)}},plugins:[selPlugin]});
const chB=new Chart($('#dBehind'),{type:'line',data:{labels:xl,datasets:['CPA29','CPA30','CPA32'].map(c=>({label:c,data:HD.map((d,i)=>{const v=avgB(i,c);return v==null?null:+v.toFixed(1)}),borderColor:CLS[c],backgroundColor:CLS[c],borderWidth:2,pointRadius:HD.map((d,i)=>i===di?5:0),pointHoverRadius:5,tension:0}))},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:8}},y:{title:{display:true,text:'Days behind (class average)'}}},plugins:{tooltip:{callbacks:{title:i=>dlab(HD[i[0].dataIndex]),label:c=>c.dataset.label+': '+c.raw+' days'}}},onClick:(e,el)=>{if(el.length)setDay(el[0].index)}},plugins:[selPlugin]});
const chP=new Chart($('#dPrio'),{type:'bar',data:{labels:xl,datasets:['P1','P2','P3','P4'].map(l=>({label:LVN[l],data:HD.map((d,i)=>cntLv(i,l)),backgroundColor:PCOL[l],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{maxTicksLimit:8}},y:{stacked:true,max:44,title:{display:true,text:'Students'}}},plugins:{tooltip:{callbacks:{title:i=>dlab(HD[i[0].dataIndex])}}},onClick:(e,el)=>{if(el.length)setDay(el[0].index)}},plugins:[selPlugin]});
const chC=new Chart($('#dCnx'),{type:'bar',data:{labels:xl,datasets:CATS.map(c=>({label:c,data:HD.map(d=>(evByDay[d]||[]).filter(e=>e.x&&e.cat===c).length),backgroundColor:CATC[c],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{maxTicksLimit:8}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Cancellations'}}},plugins:{tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>dlab(HD[i[0].dataIndex])}}},onClick:(e,el)=>{if(el.length)setDay(el[0].index)}},plugins:[selPlugin]});

function chips(evs){return evs.map(e=>{if(e.x){const st=e.cat==='Student';return `<span class="chip ${st?'XS':'X'}" title="${esc(e.m)} cancelled: ${esc(e.r)}">CNX ${esc((e.m||'').replace('INTG ',''))} · ${esc(e.r||'')}</span>`}
 const k=e.g==='S'?(e.new?'Snew':'S'):e.g;return `<span class="chip ${k}" title="${esc(e.m)} graded ${e.g}${e.i?' by '+esc(e.i):''}">${esc((e.m||'').replace('INTG ',''))} ${e.g}</span>`}).join('')}

let dRows=[];
function buildDay(){
  const i=di,p=i-1,d=HD[i],pd=HD[p];
  $('#dSel').value=i;$('#dPrev').disabled=i<=1;$('#dNext').disabled=i>=HD.length-1;
  $('#dCmp').textContent='Comparing '+dlab(d)+' with '+dlab(pd);
  const ev=evByDay[d]||[];
  const nm=ev.filter(e=>e.new).length, nmP=(evByDay[pd]||[]).filter(e=>e.new).length;
  const U=ev.filter(e=>e.g==='U'), I=ev.filter(e=>e.g==='I'), X=ev.filter(e=>e.x), XS=X.filter(e=>e.cat==='Student');
  const fl=ev.filter(e=>!e.x&&e.ty==='Flight'&&e.g);
  const k=[
   {lab:'New missions completed',val:nm,sub:`CPA29 ${newM(d,'CPA29')} · CPA30 ${newM(d,'CPA30')}`,d:dlt(nm-nmP,false),dn:'vs previous day'},
   {lab:'Flights graded',val:fl.length,sub:fmt(fl.reduce((a,e)=>a+e.h,0),1)+' aircraft hours'},
   {lab:'U grades',val:U.length,sub:I.length+' incompletes (I)',cls:U.length?'alert':''},
   {lab:'Cancellations',val:X.length,sub:XS.length+' student-caused',cls:XS.length?'warn':''},
   {lab:'P1 Urgent students',val:cntLv(i,'P1'),sub:'',d:dlt(cntLv(i,'P1')-cntLv(p,'P1')),cls:'alert'},
   {lab:'Behind or Critical',val:cntBehind(i),sub:'of '+NS.filter(s=>s.s[i][F.st]!=='Not arrived').length+' students',d:dlt(cntBehind(i)-cntBehind(p))},
   {lab:'Avg days behind',val:'',sub:'',html:`<div class="sub" style="font-size:14px;margin-top:8px"><b class="cls CPA29">CPA29</b> ${fmt(avgB(i,'CPA29'),1)} ${dlt(avgB(i,'CPA29')-avgB(p,'CPA29'),true,1)}<br><b class="cls CPA30">CPA30</b> ${fmt(avgB(i,'CPA30'),1)} ${dlt(avgB(i,'CPA30')-avgB(p,'CPA30'),true,1)}</div>`},
  ];
  $('#dKpis').innerHTML=k.map(x=>`<div class="card kpi ${x.cls||''}"><div class="lab">${x.lab}</div>${x.html||`<div class="val">${x.val}${x.d||''}</div><div class="sub">${x.sub}</div>`}</div>`).join('');

  // highlights
  const up=[],down=[],stg=[],newU=[],stat=[],inact=[],back=[],stud=[];
  const ord={P1:1,P2:2,P3:3,P4:4};
  NS.forEach(s=>{const a=s.s[p],b=s.s[i];const nm=`<b>${esc(s.n)}</b> <span class="small">${s.c}</span>`;
    if(a[F.lv]&&a[F.lv]!==b[F.lv]){(ord[b[F.lv]]<ord[a[F.lv]]?up:down).push(`${nm}: ${a[F.lv]} → <b>${b[F.lv]}</b> (score ${a[F.sc]} → ${b[F.sc]})${why(a,b)}`)}
    if(a[F.st]!=='Not arrived'&&a[F.st]!==b[F.st])stat.push(`${nm}: ${a[F.st]} → <b>${b[F.st]}</b> (${b[F.b]} days behind)`);
    if(b[F.since]>=7&&a[F.since]<7)inact.push(`${nm}: no graded event for ${b[F.since]} days`);
    if(a[F.since]>=7&&b[F.since]===0)back.push(`${nm}: flying again after ${a[F.since]} days`);
  });
  ev.forEach(e=>{const nm=`<b>${esc(e.n)}</b> <span class="small">${e.c}</span>`;
    if(!e.x&&/Stg/.test(e.m||''))stg.push(`${nm}: ${esc(e.m)} graded <b style="color:${e.g==='U'?'#b42323':e.g==='S'?'#0b6a0b':'inherit'}">${e.g==='S'?'PASSED':e.g==='U'?'FAILED (U)':e.g}</b>${e.i?' · '+esc(e.i):''}`);
    if(e.g==='U'&&!/Stg/.test(e.m||''))newU.push(`${nm}: ${esc(e.m)}${e.i?' · '+esc(e.i):''}`);
    if(e.x&&e.cat==='Student')stud.push(`${nm}: ${esc(e.m)} cancelled (${esc(e.r)})`);});
  const card=(t,arr,empty,col)=>`<div class="card" ${col?`style="border-left:4px solid ${col}"`:''}><h3>${t} <span class="cnt">${arr.length}</span></h3>${arr.length?'<ul>'+arr.map(x=>'<li>'+x+'</li>').join('')+'</ul>':`<p class="none">${empty}</p>`}</div>`;
  const idle=NS.filter(s=>!ev.some(e=>e.n===s.n&&!e.x&&e.g)).map(s=>s.n);
  $('#dHl').innerHTML=
   card('Moved to a more urgent priority',up,'Nobody moved up.','#d03b3b')+
   card('Moved to a less urgent priority',down,'Nobody moved down.','#0ca30c')+
   card('Stage checks',stg,'No stage checks graded.','#2a78d6')+
   card('New U grades',newU,'No U grades (other than stage checks).','#d03b3b')+
   card('Status changes (plan)',stat,'No status changes.','#ec835a')+
   card('Student-caused cancellations',stud,'None.','#eb6834')+
   card('Became inactive (7+ days)',inact,'Nobody newly inactive.','#fab219')+
   card('Back after inactivity',back,'Nobody returned.','#0ca30c')+
   `<div class="card"><h3>No graded activity this day <span class="cnt">${idle.length}</span></h3><p class="cap" style="margin:6px 0 0">${idle.length?esc(idle.join('; ')):'Every student had at least one graded event.'}</p></div>`;

  dRows=NS.map(s=>{const a=s.s[p],b=s.s[i];const evs=ev.filter(e=>e.n===s.n);
    return {n:s.n,c:s.c,lvA:a[F.lv],lv:b[F.lv],scA:a[F.sc],sc:b[F.sc],dsc:b[F.sc]-a[F.sc],nm:evs.filter(e=>e.new).length,m:b[F.m],b:b[F.b],db:b[F.b]-a[F.b],stA:a[F.st],st:b[F.st],ph:b[F.ph],pace:b[F.pace],need:b[F.need],since:b[F.since],evs,why:why(a,b,true),
      changed:b[F.sc]!==a[F.sc]||a[F.lv]!==b[F.lv]||a[F.st]!==b[F.st]||evs.length>0}});
  drender();
  [chMiss,chB,chP,chC].forEach(c=>{if(c===chB)c.data.datasets.forEach(ds=>ds.pointRadius=HD.map((x,j)=>j===di?5:0));c.update('none')});
}
function why(a,b,plain){const out=[];H.issues.forEach((k,j)=>{const dv=b[F.pts][j]-a[F.pts][j];if(dv)out.push(`${k} ${dv>0?'+':''}${dv}`)});if(!out.length)return '';return plain?out.join('; '):` <span class="small">[${esc(out.join('; '))}]</span>`}
const dRowsF=()=>dRows.filter(r=>(!$('#dClass').value||r.c===$('#dClass').value)&&(!$('#dOnly').value||r.changed)&&(!$('#dSearch').value||r.n.toLowerCase().includes($('#dSearch').value.toLowerCase())));
const lvChg=(v,r)=>r.lvA===r.lv?pill(LVN[r.lv]):`${pill(LVN[r.lvA])}<span class="arrow">→</span>${pill(LVN[r.lv])}`;
const drender=makeTable($('#dTable'),[
 {k:'n',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'c',h:'Class',f:clsF},{k:'lv',h:'Priority',f:lvChg,sv:r=>r.lv},
 {k:'sc',h:'Score',n:1,f:(v,r)=>`${r.scA}<span class="arrow">→</span><b>${v}</b>`},{k:'dsc',h:'Score change',n:1,f:v=>dlt(v)},{k:'why',h:'Why the score changed',f:v=>`<div class="issues" style="min-width:220px">${esc(v)||'<span class="neutral">–</span>'}</div>`},
 {k:'nm',h:'New missions',n:1,f:v=>v?`<b style="color:#0b6a0b">+${v}</b>`:'0'},{k:'m',h:'Total missions',n:1},{k:'b',h:'Days behind',n:1},{k:'db',h:'Change',n:1,f:v=>dlt(v)},
 {k:'st',h:'Status',f:(v,r)=>r.stA===v?stat(v):`${stat(r.stA)}<span class="arrow">→</span>${stat(v)}`},{k:'pace',h:'Pace now /wk',n:1},{k:'need',h:'Need /wk',n:1},
 {k:'evs',h:'Activity this day',f:v=>v.length?chips(v):'<span class="neutral">No activity</span>',sv:r=>r.evs.length}
],()=>dRowsF().sort((a,b)=>Math.abs(b.dsc)-Math.abs(a.dsc)||b.evs.length-a.evs.length),$('#dCount'),'students');
// makeTable calls render before dRows exists; that's fine (empty)
['#dClass','#dOnly','#dSearch'].forEach(s=>$(s).addEventListener('input',drender));
function setDay(i){di=Math.max(1,Math.min(HD.length-1,i));buildDay()}
$('#dSel').onchange=e=>setDay(+e.target.value);$('#dPrev').onclick=()=>setDay(di-1);$('#dNext').onclick=()=>setDay(di+1);
buildDay();
{const i=HD.length-1,p=i-1;const mv=NS.filter(s=>s.s[i][F.lv]!==s.s[p][F.lv]).length;
 $('#ovDaily').innerHTML=`<b>Since yesterday (${dlab(HD[p])} → ${dlab(HD[i])}):</b> ${newM(HD[i])} new missions completed, ${(evByDay[HD[i]]||[]).filter(e=>e.g==='U').length} U grades, ${(evByDay[HD[i]]||[]).filter(e=>e.x).length} cancellations, ${mv} student${mv===1?'':'s'} changed priority level. P1 Urgent: ${cntLv(p,'P1')} → ${cntLv(i,'P1')}. <a href="#daily">See Daily Changes →</a>`;}

const LVN0={P1:'P1 – Urgent',P2:'P2 – High',P3:'P3 – Moderate',P4:'P4 – Lower'};
/* ---------- CATHAY SUMMARY ---------- */
{
const H=D.hist,HD=H.dates,NS=H.students,i=HD.length-1,F={b:1,st:2,sc:3,lv:4,pts:13};
const W=D.wfp,ST=W.students,TD=D.typeDemand,C3=['CPA29','CPA30','CPA32'];
const dlb=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const cu=v=>Math.ceil(v-1e-9);
const pkT=(p,k)=>Math.max(...TD[p].map(x=>x[k]));
const pcnt={};R.forEach(r=>pcnt[pk(r.Priority)]=(pcnt[pk(r.Priority)]||0)+1);
const over=D.classTimeline.reduce((a,c)=>a+(+c['Students Over Max (projected)']||0),0);
const ct=c=>D.classTimeline.find(x=>x.Class===c)||{};
const wtot=W.classes.find(c=>c.Class==='Total');
$('#smLede').innerHTML=`One-page summary of the Cathay cadet programme for CPA29, CPA30 and CPA32. Charts first, details below. Data as of <b>${asof}</b>; aircraft status ${new Date(AV.asOf).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}.`;
$('#smKpis').innerHTML=[
 {lab:'Students',val:R.length,sub:C3.map(c=>c+' '+R.filter(r=>r.Class===c).length).join(' · '),col:'#0f2742'},
 {lab:'Behind or Critical',val:behind,sub:'of '+R.length+' students',col:'#d03b3b'},
 {lab:'P1 Urgent',val:pcnt.P1||0,sub:(pcnt.P2||0)+' more are P2 High',col:'#d03b3b'},
 {lab:'Projected past 280 days',val:over,sub:'at current pace',col:'#ec835a'},
 {lab:'Avg days behind',val:fmt(ct('CPA29')['Avg Days Behind'],0)+' / '+fmt(ct('CPA30')['Avg Days Behind'],0),sub:'CPA29 / CPA30',col:'#ec835a'},
 {lab:'Available to dispatch',val:AV.PA28.upNow+' PA28 · '+AV.PA44.upNow+' PA44',sub:'of '+AV.PA28.active+' and '+AV.PA44.active+' active',col:'#0ca30c'}
].map(k=>`<div class="card kpi" style="border-left:4px solid ${k.col}"><div class="lab">${k.lab}</div><div class="val" style="font-size:26px">${k.val}</div><div class="sub">${k.sub}</div></div>`).join('');
const S=D.sum;
const evd={};H.events.forEach(e=>(evd[e.d]=evd[e.d]||[]).push(e));
const WC=W.classes.filter(c=>c.Class!=='Total');
const linX={type:'linear',min:0,max:280,ticks:{stepSize:28},title:{display:true,text:'Days since arrival (first 21 days = ground school)'},grid:{color:'#eeede8'}};
const pts=(col)=>S.std.map(r=>({x:r[0],y:r[col]})).filter(p=>p.y!=null);
const phaseMk={id:'ph',beforeDatasetsDraw(ch){const {ctx,chartArea:a,scales:{x}}=ch;ctx.save();[[21,'GS'],[63,'I'],[120,'II'],[227,'III'],[248,'IV'],[280,'Max']].forEach(([d,l],k)=>{const px=x.getPixelForValue(d);ctx.strokeStyle=d===280?'#d03b3b':'#c3c2b7';ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(px,a.top);ctx.lineTo(px,a.bottom);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#7a7972';ctx.font='600 10.5px '+Chart.defaults.font.family;ctx.textAlign=l==='GS'?'left':'right';ctx.fillText(d===280?'280-day max':l==='GS'?'flight path starts':'end '+l,l==='GS'?px+3:px-3,a.top+10+(k%2)*11)});ctx.restore()}};
new Chart($('#smStd'),{type:'line',data:{datasets:[
 {label:'Standard program',data:pts(1),borderColor:'#0b0b0b',borderDash:[7,5],borderWidth:2,pointRadius:0,tension:0},
 ...C3.map((c,k)=>({label:c,data:pts(k+2),borderColor:CLS[c],backgroundColor:CLS[c],borderWidth:2.5,pointRadius:2.5,pointHoverRadius:5,tension:.15}))]},
 options:{parsing:false,interaction:{mode:'nearest',axis:'x',intersect:false},scales:{x:linX,y:{beginAtZero:true,max:160,title:{display:true,text:'Missions completed (S)'}}},
  plugins:{tooltip:{callbacks:{title:i=>'Day '+i[0].raw.x+' since arrival',label:c=>c.dataset.label+': '+fmt(c.raw.y,1)+' missions'}}}},plugins:[phaseMk]});
const dpts=k=>S.dev.map(r=>({x:r[0],y:r[k]})).filter(p=>p.y!=null);
const devMax=Math.max(30,...S.dev.flatMap(r=>[r[1],r[2],r[3]]).filter(v=>v!=null))+5;
new Chart($('#smDev'),{type:'line',data:{datasets:C3.map((c,k)=>({label:c,data:dpts(k+1),borderColor:CLS[c],backgroundColor:CLS[c],borderWidth:2.5,pointRadius:2.5,pointHoverRadius:5,tension:.15}))},
 options:{parsing:false,interaction:{mode:'nearest',axis:'x',intersect:false},scales:{x:{...linX,max:Math.max(...S.dev.filter(r=>r[1]!=null||r[2]!=null).map(r=>r[0]))+14},y:{min:-10,max:Math.ceil(devMax/10)*10,title:{display:true,text:'Days behind plan (+) / ahead (−)'}}},
  plugins:{tooltip:{callbacks:{title:i=>'Day '+i[0].raw.x+' since arrival',label:c=>c.dataset.label+': '+fmt(c.raw.y,1)+' days '+(c.raw.y>=0?'behind':'ahead')}}}},
 plugins:[{id:'bands',beforeDatasetsDraw(ch){const {ctx,chartArea:a,scales:{y}}=ch;ctx.save();[[-7,7,'rgba(12,163,12,.10)','On plan'],[7,21,'rgba(250,178,25,.14)','Behind'],[21,y.max,'rgba(208,59,59,.08)','Critical']].forEach(([lo,hi,col,l])=>{const y0=y.getPixelForValue(Math.min(hi,y.max)),y1=y.getPixelForValue(Math.max(lo,y.min));ctx.fillStyle=col;ctx.fillRect(a.left,y0,a.right-a.left,y1-y0);ctx.fillStyle='#52514e';ctx.font='600 11px '+Chart.defaults.font.family;ctx.textAlign='right';ctx.fillText(l,a.right-6,y0+13)});
  const z=y.getPixelForValue(0);ctx.strokeStyle='#0b0b0b';ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(a.left,z);ctx.lineTo(a.right,z);ctx.stroke();ctx.restore()}}]});
// student scatter
const prio={};R.forEach(r=>prio[r.Student]=r.Priority);
const stdAt=d=>{const r=S.std;for(let k=1;k<r.length;k++)if(d<=r[k][0]){const t=(d-r[k-1][0])/(r[k][0]-r[k-1][0]);return r[k-1][1]+t*(r[k][1]-r[k-1][1])}return 152};
const jx=n=>{let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))%997;return (h%9-4)*0.35};
const GSD=21;const dArr=s=>s['Day from Arrival']??(s['Day # Today']+GSD);const mxDay=Math.max(...TL.map(dArr))+20;
new Chart($('#smScat'),{type:'scatter',data:{datasets:[
 {type:'line',label:'Standard program',data:S.std.filter(r=>r[0]<=Math.max(mxDay,60)).map(r=>({x:r[0],y:r[1]})),borderColor:'#0b0b0b',borderDash:[7,5],borderWidth:2,pointRadius:0,order:2},
 {type:'line',label:'21 days behind',data:S.std.filter(r=>r[0]<=Math.max(mxDay,60)).map(r=>({x:r[0],y:stdAt(Math.max(0,r[0]-21))})),borderColor:'rgba(0,0,0,0)',backgroundColor:'rgba(236,131,90,.12)',fill:'origin',pointRadius:0,order:3},
 ...C3.map(c=>({label:c,data:TL.filter(s=>s.Class===c).map(s=>({x:dArr(s)+jx(s.Student),y:s['Actual Missions'],n:s.Student,b:s['Days Behind'],st:s.Status,p:prio[s.Student]})),backgroundColor:CLS[c],borderColor:'#fcfcfb',borderWidth:1.5,pointRadius:6,pointHoverRadius:8,order:1}))]},
 options:{parsing:false,scales:{x:{type:'linear',min:0,max:Math.max(mxDay,60),title:{display:true,text:'Days since arrival (first 21 days = ground school)'},grid:{color:'#eeede8'}},y:{beginAtZero:true,max:Math.ceil((stdAt(mxDay)+10)/10)*10,title:{display:true,text:'Missions completed (S)'}}},
  plugins:{tooltip:{filter:i=>i.dataset.order===1,callbacks:{label:c=>[c.raw.n+' ('+c.dataset.label+')','Day '+Math.round(c.raw.x)+' since arrival · '+c.raw.y+' missions','Days behind: '+c.raw.b+' ('+c.raw.st+') · '+(c.raw.p||'')]}}}}});
// weekly aircraft
const WK2=S.weekly.filter(r=>r[0]);const wlb=WK2.map(r=>dlb(r[0]));
new Chart($('#smUp'),{type:'line',data:{labels:wlb,datasets:[
 {label:'PA28-181',data:WK2.map(r=>r[3]),borderColor:'#0b6a0b',backgroundColor:'#0b6a0b',borderWidth:2.5,pointRadius:3,tension:0},
 {label:'PA44',data:WK2.map(r=>r[4]),borderColor:'#6250d6',backgroundColor:'#6250d6',borderWidth:2.5,pointRadius:3,tension:0},
 {label:'PA28-181 active fleet',data:WK2.map(()=>AV.PA28.active),borderColor:'#8fc78f',borderDash:[2,4],borderWidth:1.5,pointRadius:0},
 {label:'PA44 active fleet',data:WK2.map(()=>AV.PA44.active),borderColor:'#b3aaf0',borderDash:[2,4],borderWidth:1.5,pointRadius:0}]},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:11},title:{display:true,text:'Week ending'}},y:{beginAtZero:true,max:AV.PA28.active+1,title:{display:true,text:'Aircraft up'}}},plugins:{tooltip:{callbacks:{title:i=>'Week ending '+fdate(WK2[i[0].dataIndex][0])}}}}});
new Chart($('#smHrs'),{type:'bar',data:{labels:wlb,datasets:[
 {label:'PA28-181',data:WK2.map(r=>r[1]),backgroundColor:'#0b6a0b',stack:'s'},{label:'PA44',data:WK2.map(r=>r[2]),backgroundColor:'#6250d6',stack:'s'}]},
 options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{maxTicksLimit:11},title:{display:true,text:'Week ending'}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Flight hours'}}},plugins:{tooltip:{callbacks:{title:i=>'Week ending '+fdate(WK2[i[0].dataIndex][0]),label:c=>c.dataset.label+': '+fmt(c.raw,1)+' hrs'}}}}});
new Chart($('#sm4'),{type:'bar',data:{labels:['PA28-181','PA44'],datasets:[
 {label:'Catch up on timeline',data:['PA28','PA44'].map(k=>cu(pkT('catch',k))),backgroundColor:'#2a78d6'},
 {label:'Stay on track',data:['PA28','PA44'].map(k=>cu(pkT('stay',k))),backgroundColor:'#0b0b0b'},
 {label:'Available now',data:['PA28','PA44'].map(k=>AV[k].upNow),backgroundColor:'#0ca30c'}].map(d=>({...d,...barBase,borderColor:'#fcfcfb',borderWidth:{left:1,right:1},barPercentage:.88,categoryPercentage:.7}))},
 options:{scales:{y:{beginAtZero:true,title:{display:true,text:'Aircraft'}},x:{grid:{display:false}}},plugins:{tooltip:{mode:'index',intersect:false}}},plugins:[valLabels(0)]});

new Chart($('#sm6'),{type:'bar',data:{labels:WC.map(c=>c.Class),datasets:[['Catch Up','#d03b3b'],['On Plan','#2a78d6'],['Slow Down','#8a8a83']].map(([a,col])=>({label:a,data:WC.map(c=>c[a]||0),backgroundColor:col,stack:'s',borderColor:'#fcfcfb',borderWidth:{right:2},borderSkipped:false}))},
 options:{indexAxis:'y',scales:{x:{stacked:true,max:22,title:{display:true,text:'Students'}},y:{stacked:true,grid:{display:false}}},interaction:{mode:'index',axis:'y',intersect:false},plugins:{tooltip:{filter:i=>i.raw>0}}}});
// --- Flight activity (dual / solo) and cancellation reasons, from the Summary sheet
(function(){const F=(D.sum||{}).fa;if(!F||!F.daily||!F.daily.length){['faKpis','cxKpis'].forEach(i=>{const e=$('#'+i);if(e)e.innerHTML='<p class="small">Not in this workbook.</p>'});return}
 const DU='#2a78d6',SO='#f08c2e';const per=F.period?fdate(F.period[0])+' to '+fdate(F.period[1]):'Last 30 days';
 $('#faPer').textContent='Last 30 days ('+per+'), completed flights, active Cathay classes';$('#cxPer').textContent='Last 30 days ('+per+')';
 const bt=k=>F.byType.find(r=>r.type.toLowerCase().startsWith(k))||{};const du=bt('dual'),so=bt('solo'),tt=F.tot||{};
 const pct=(a,b)=>!b?'–':(a>0&&a/b<0.005)?'<1%':Math.round(a/b*100)+'%';
 const card=([l,v,s,c])=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#faKpis').innerHTML=[
  ['Total completed flights',fmt(tt.total,0),fmt(tt.hrs,1)+' flight hours','#173a63'],
  ['Dual missions',fmt(du.total,0),fmt(du.hrs,1)+' hrs · avg '+fmt(du.avg,1)+' hrs per flight · '+pct(du.total,tt.total)+' of flights',DU],
  ['Solo flights',fmt(so.total,0),fmt(so.hrs,1)+' hrs · avg '+fmt(so.avg,1)+' hrs per flight · '+pct(so.total,tt.total)+' of flights',SO],
  ['Grades (all flights)',fmt(tt.S,0)+' S',fmt(tt.U,0)+' U · '+fmt(tt.I,0)+' I (incomplete)','#52514e']
 ].map(card).join('');
 const lb=F.daily.map(r=>new Date(r[0]+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
 const sum=a=>a.reduce((x,y)=>x+(+y||0),0);
 const stackTot=dec=>({id:'st'+Math.random(),afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 10.5px '+Chart.defaults.font.family;ctx.fillStyle='#52514e';ctx.textAlign='center';ctx.textBaseline='bottom';const m=ch.getDatasetMeta(ch.data.datasets.length-1);m.data.forEach((b,j)=>{const v=sum(ch.data.datasets.map(ds=>ds.data[j]));if(v>0)ctx.fillText(dec?v.toFixed(dec):v,b.x,b.y-3)});ctx.restore()}});
 const segLbl=dec=>({id:'sg'+Math.random(),afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';const F0=Chart.defaults.font.family;const n=ch.data.labels.length;const extra=Array.from({length:n},()=>[]);
  ch.data.datasets.forEach((ds,i)=>ch.getDatasetMeta(i).data.forEach((b,j)=>{const v=+ds.data[j];if(!(v>0))return;const h=Math.abs(b.base-b.y),w=b.width;const txt=dec?v.toFixed(dec):String(v);
   let fs=dec?10:11;ctx.font='700 '+fs+'px '+F0;while(ctx.measureText(txt).width>w-2&&fs>7.5){fs-=0.5;ctx.font='700 '+fs+'px '+F0}
   if(h>=fs+3){ctx.fillStyle='#fff';ctx.fillText(txt,b.x,(b.y+b.base)/2)}else extra[j].push([txt,ds.backgroundColor])}));
  // tiny segments: show their value just above the bar in the segment colour, then the day total above that
  const last=ch.getDatasetMeta(ch.data.datasets.length-1).data;
  last.forEach((b,j)=>{const tot=ch.data.datasets.reduce((a,ds)=>a+(+ds.data[j]||0),0);if(!(tot>0))return;let y=Math.min(...ch.data.datasets.map((ds,i)=>ch.getDatasetMeta(i).data[j].y))-4;ctx.textBaseline='bottom';
   extra[j].forEach(([txt,col])=>{ctx.font='700 9.5px '+F0;ctx.fillStyle=col;ctx.fillText(txt,b.x,y);y-=11});
   ctx.font='700 11px '+F0;ctx.fillStyle='#0b0b0b';ctx.fillText(dec?tot.toFixed(dec):tot,b.x,y)});ctx.restore()}});
 const daily=(id,i1,i2,unit,dec)=>new Chart($('#'+id),{type:'bar',data:{labels:lb,datasets:[{label:'Dual',data:F.daily.map(r=>r[i1]),backgroundColor:DU,stack:'s'},{label:'Solo',data:F.daily.map(r=>r[i2]),backgroundColor:SO,stack:'s'}]},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{autoSkip:false,maxRotation:60,minRotation:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'14%',title:{display:true,text:unit}}},
  plugins:{tooltip:{callbacks:{title:i=>fdate(F.daily[i[0].dataIndex][0]),label:c=>c.dataset.label+': '+(dec?(+c.raw).toFixed(dec):c.raw)+' '+unit.toLowerCase(),footer:i=>'Total: '+(dec?sum(i.map(x=>x.raw)).toFixed(dec):sum(i.map(x=>x.raw)))}}}},plugins:[segLbl(dec)]});
 daily('faCnt',1,2,'Flights',0);daily('faHrs',5,6,'Hours',1);
 const leg=(id,d,s,dec)=>{$('#'+id+'Leg').innerHTML=`<span><i class="sw" style="background:${DU}"></i>Dual: <b>${dec?d.toFixed(dec):d}</b></span><span><i class="sw" style="background:${SO}"></i>Solo: <b>${dec?s.toFixed(dec):s}</b></span><span><i class="sw" style="background:#173a63"></i>Grand total (dual + solo): <b>${dec?(d+s).toFixed(dec):d+s}</b></span><span class="small">Last 30 days</span>`};
 leg('faCnt',du.total||0,so.total||0,0);leg('faHrs',du.hrs||0,so.hrs||0,1);
 const tot=(id,vals,dec,unit)=>new Chart($('#'+id),{type:'bar',data:{labels:['Dual','Solo'],datasets:[{data:vals,backgroundColor:[DU,SO],barPercentage:.75,categoryPercentage:.8}]},
  options:{indexAxis:'y',layout:{padding:{right:110}},scales:{x:{beginAtZero:true,title:{display:true,text:unit}},y:{grid:{display:false},ticks:{font:{weight:600,size:13}}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>(dec?(+c.raw).toFixed(dec):c.raw)+' '+unit.toLowerCase()}}}},
  plugins:[{id:'tl'+id,afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 13px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';const s=sum(vals);ch.getDatasetMeta(0).data.forEach((b,j)=>ctx.fillText((dec?vals[j].toFixed(dec):vals[j])+'  ('+pct(vals[j],s)+')',b.x+8,b.y));ctx.restore()}}]});
 tot('faTotM',[du.total||0,so.total||0],0,'Flights');tot('faTotH',[du.hrs||0,so.hrs||0],1,'Hours');
 // cancellations
 const SR=['SP Sick','Prev Msn Unsat','SP CX No Notice','SP Grounded','SP Unprepared','Stage Chck Unsat'];
 const MAPW=(D.fan||{}).map||{};const cat0=r=>SR.includes(r)?'Student':(/^WX/.test(r)||r==='TFR')?'Weather':(/^N\/A/.test(r)||r==='Safety Stop')?'Aircraft / Maintenance':(/^IP/.test(r)||r==='Crew RestViolate')?'Instructor':'Scheduling / Admin';
 const cat=r=>MAPW[r]||cat0(r);
 const CC={'Weather':'#5ba3d9','Aircraft / Maintenance':'#6250d6','Instructor':'#f08c2e','Student':'#d03b3b','Prior Mission (CX/INC/Unsat)':'#a68b5b','Scheduling / Admin':'#52514e','Ops / ATC / Safety':'#1baf7a','Incomplete (no hobbs)':'#e6b422','Other / Unmapped':'#cfcbc0'};
 const R=[...F.cnxReason].sort((a,b)=>b[1]-a[1]);const total=F.cxTotal||sum(R.map(r=>r[1]));
 const byCat={};R.forEach(r=>{const c=cat(r[0]);byCat[c]=(byCat[c]||0)+r[1]});
 $('#cxKpis').innerHTML=[['Total cancellations',fmt(total,0),(F.cnxType||[]).map(x=>x[0]+' '+x[1]).join(' · '),'#173a63'],
  ...Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([c,v])=>[c,fmt(v,0),pct(v,total)+' of cancellations',CC[c]])].map(card).join('');
 $('#cxLeg').innerHTML=Object.keys(CC).filter(c=>byCat[c]).map(c=>`<span><i class="sw" style="background:${CC[c]}"></i>${c}</span>`).join('');
 $('#cxWrap').style.height=Math.max(260,R.length*24+60)+'px';
 new Chart($('#cxChart'),{type:'bar',data:{labels:R.map(r=>r[0]),datasets:[{data:R.map(r=>r[1]),backgroundColor:R.map(r=>CC[cat(r[0])]),barPercentage:.82,categoryPercentage:.9}]},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:80}},scales:{x:{beginAtZero:true,title:{display:true,text:'Cancelled events'}},y:{grid:{display:false},ticks:{autoSkip:false,font:{size:12}}}},
  plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>c.raw+' cancelled ('+pct(c.raw,total)+') · '+cat(R[c.dataIndex][0])}}}},
  plugins:[{id:'cxl',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';ch.getDatasetMeta(0).data.forEach((b,j)=>ctx.fillText(R[j][1]+'  ('+pct(R[j][1],total)+')',b.x+6,b.y));ctx.restore()}}]});

 // daily cancellations by top reason + weekly view
 const XD=F.cxDaily;if(XD&&XD.rows&&XD.rows.length){const cols=XD.cols.filter(c=>c!=='Total');const PAL=['#52514e','#6250d6','#a68b5b','#5ba3d9','#1f5fa8','#f08c2e','#cfcbc0'];
  const colOf=c=>c==='Other'?'#cfcbc0':PAL[cols.indexOf(c)%PAL.length];
  $('#cxdLeg').innerHTML=cols.map((c,i)=>`<span><i class="sw" style="background:${colOf(c)}"></i>${esc(c)}: <b>${XD.tot?XD.tot[i]:''}</b></span>`).join('')+(XD.tot?`<span>Total: <b>${XD.tot[XD.tot.length-1]}</b></span>`:'');
  const lbx=XD.rows.map(r=>new Date(r[0]+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
  new Chart($('#cxDaily'),{type:'bar',data:{labels:lbx,datasets:cols.map((c,i)=>({label:c,data:XD.rows.map(r=>r[i+1]),backgroundColor:colOf(c),stack:'s',borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
   options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{autoSkip:false,maxRotation:60,minRotation:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'10%',title:{display:true,text:'Cancelled events'}}},
   plugins:{tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>fdate(XD.rows[i[0].dataIndex][0]),footer:i=>'Total: '+sum(XD.rows[i[0].dataIndex].slice(1,cols.length+1))}}}},
   plugins:[{id:'cxdt',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 11px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.textBaseline='bottom';
    XD.rows.forEach((r,j)=>{const v=sum(r.slice(1,cols.length+1));if(!(v>0))return;const y=Math.min(...ch.data.datasets.map((d,i)=>ch.getDatasetMeta(i).data[j].y));ctx.fillText(v,ch.getDatasetMeta(0).data[j].x,y-3)});ctx.restore()}}]});}
 const WKV=F.wk;if(WKV&&WKV.rows&&WKV.rows.length){$('#cxWkLbl').textContent='week ending '+fdate(WKV.end);
  const dh=WKV.days.map(d=>/^\d{4}-/.test(d)?new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):d);
  const body=WKV.rows.filter(r=>!/^All reasons/.test(r[0]));const all=WKV.rows.find(r=>/^All reasons/.test(r[0]));
  const mx=Math.max(1,...body.flatMap(r=>r.slice(1,WKV.days.length)));
  const cell=(v,last)=>{if(last)return `<td class="num"><b>${v}</b></td>`;const a=v>0?0.12+0.68*v/mx:0;return `<td class="num" style="background:rgba(208,59,59,${a.toFixed(2)});${a>0.5?'color:#fff;font-weight:700':''}">${v||'<span style="color:#c9c6bd">0</span>'}</td>`};
  $('#cxWk').innerHTML=`<thead><tr><th>Cancellation reason</th><th>Cause</th>${dh.map(d=>`<th class="num">${d}</th>`).join('')}</tr></thead><tbody>`+
   body.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td><span class="pill" style="background:${CC[cat(r[0])]}22;color:#0b0b0b"><span class="dot" style="background:${CC[cat(r[0])]}"></span>${cat(r[0])}</span></td>${r.slice(1).map((v,i)=>cell(v,i===WKV.days.length-1)).join('')}</tr>`).join('')+
   (all?`<tr style="border-top:2px solid #0b0b0b"><td><b>All reasons (daily total)</b></td><td></td>${all.slice(1).map(v=>`<td class="num"><b>${v}</b></td>`).join('')}</tr>`:'')+'</tbody>';}
})();
// change table
$('#smSnap').textContent='Snapshots: '+S.snap.map(fdate).join(', ');
const CC=[...new Set(S.change.map(r=>r.cls))];
CC.forEach(c=>$('#smChCls').insertAdjacentHTML('beforeend',`<option>${esc(c)}</option>`));
const isPct=m=>/rate/i.test(m);
const fv=(v,m)=>v==null?'–':isPct(m)?Math.round(v*100)+'%':fmt(v,Number.isInteger(v)?0:1);
const fd2=(v,r)=>{if(v==null)return '<span class="neutral">–</span>';if(Math.abs(v)<1e-9)return '<span class="neutral">0</span>';const good=r.better==='Higher'?v>0:r.better==='Lower'?v<0:null;const t=(v>0?'+':'')+(isPct(r.m)?Math.round(v*100)+' pts':fmt(v,Number.isInteger(v)?0:1));return good==null?`<span class="neutral">${t}</span>`:`<b class="${good?'down-good':'up-bad'}">${t}</b>`};
const chRows=()=>S.change.filter(r=>r.cls===$('#smChCls').value);
const chT=makeTable($('#smChange'),[{k:'grp',h:'Group',f:v=>`<span class="small">${esc(v||'')}</span>`},{k:'m',h:'Metric',f:v=>`<b>${esc(v)}</b>`},
 {k:'v0',h:'Today',n:1,f:(v,r)=>`<b>${fv(r.v[0],r.m)}</b>`},{k:'v1',h:'7 days ago',n:1,f:(v,r)=>fv(r.v[1],r.m)},{k:'v2',h:'30 days ago',n:1,f:(v,r)=>fv(r.v[2],r.m)},{k:'v3',h:'90 days ago',n:1,f:(v,r)=>fv(r.v[3],r.m)},
 {k:'d0',h:'Change vs 7 days',n:1,f:(v,r)=>fd2(r.d[0],r)},{k:'d1',h:'vs 30 days',n:1,f:(v,r)=>fd2(r.d[1],r)},{k:'d2',h:'vs 90 days',n:1,f:(v,r)=>fd2(r.d[2],r)}],chRows);
$('#smChCls').addEventListener('input',chT);
makeTable($('#smPer'),[{k:0,h:'Measure',f:v=>`<b>${esc(v)}</b>`},{k:1,h:'Last 7 days',n:1,f:(v,r)=>fv(v,r[0])},{k:2,h:'Last 30 days',n:1,f:(v,r)=>fv(v,r[0])},{k:3,h:'Last 90 days',n:1,f:(v,r)=>fv(v,r[0])}],()=>S.periods.filter(r=>r[0]!=='Days in period'));
// since yesterday
const ev=evd[HD[i]]||[];const ug=ev.filter(e=>e.g==='U');
$('#smDayLbl').textContent=dlb(HD[i-1])+' to '+dlb(HD[i]);
$('#smDay').innerHTML=`<b>${ev.filter(e=>e.new).length}</b> new missions completed, <b>${ug.length}</b> U grade${ug.length===1?'':'s'}${ug.length?' ('+ug.map(e=>esc(e.n)+', '+esc(e.m.replace('INTG ',''))).join('; ')+')':''}, <b>${ev.filter(e=>e.x).length}</b> cancellations (${ev.filter(e=>e.x&&e.cat==='Student').length} student-caused). Students who changed priority level are listed below.`;
const mv=NS.filter(s=>s.s[i-1][F.lv]&&s.s[i][F.lv]!==s.s[i-1][F.lv]).map(s=>({n:s.n,c:s.c,a:s.s[i-1][F.lv],b:s.s[i][F.lv],sa:s.s[i-1][F.sc],sb:s.s[i][F.sc],why:H.issues.map((k,j)=>[k,s.s[i][F.pts][j]-s.s[i-1][F.pts][j]]).filter(x=>x[1]).map(x=>x[0]+' '+(x[1]>0?'+':'')+x[1]).join('; ')}));
makeTable($('#smMoves'),[{k:'n',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'c',h:'Class',f:clsF},{k:'b',h:'Priority',f:(v,r)=>`${pill(LVN0[r.a])}<span class="arrow"> → </span>${pill(LVN0[v])}`},{k:'sb',h:'Score',n:1,f:(v,r)=>`${r.sa} → <b>${v}</b>`},{k:'why',h:'Why',f:v=>`<div class="issues">${esc(v)}</div>`}],()=>mv.length?mv:[{n:'No priority changes',c:'',b:null,a:null,sb:'',sa:'',why:''}]);
// P1
makeTable($('#smP1'),[{k:'Rank',h:'#',n:1},{k:'Student',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'Class',h:'Class',f:clsF},{k:'Score',h:'Score',n:1},{k:'Actual Phase',h:'Phase'},{k:'Days Behind',h:'Days behind',n:1},{k:'Stage Check Pending',h:'Stage check',f:v=>v?'<b style="color:#8f1f1f">Re-check due</b>':''},{k:'Current Missions/wk',h:'Now /wk',n:1},{k:'Missions/wk to Catch Up',h:'Need /wk',n:1},{k:'280-Day Status',h:'280-day status'},{k:'Issues Driving Score (points)',h:'Main issues',f:v=>`<div class="issues">${esc(String(v).split('; ').slice(0,4).map(x=>x.split(' (')[0]).join('; '))}</div>`}],()=>R.filter(r=>pk(r.Priority)==='P1'));
// weekly plan
$('#smWkLbl').textContent=dlb(W.days[0])+' to '+dlb(W.days[6]);
const c32=WC.find(c=>c.Class==='CPA32');
$('#smWk').innerHTML=`<b>${wtot['Catch Up']}</b> Catch Up, <b>${wtot['On Plan']}</b> On Plan, <b>${wtot['Slow Down']}</b> Slow Down. <b>${wtot['Missions This Week']}</b> missions to book (${wtot['Aircraft Sorties This Week']} aircraft sorties), needing <b>${fmt(wtot['Aircraft Needed'],1)}</b> aircraft against ${AV.PA28.upNow} PA28-181 available.`+(c32&&c32['Aircraft Sorties This Week']&&W.days[0]<TD.cpa32.flyStart?` This includes ${c32['Aircraft Sorties This Week']} CPA32 flights the workbook has scheduled before CPA32's planned first flight on ${fdate(TD.cpa32.flyStart)}; without them, ${fmt(wtot['Aircraft Needed']-c32['Aircraft Needed'],1)} aircraft.`:'');
const nx=v=>esc(String(v||'').replace('INTG ',''));
makeTable($('#smCU'),[{k:'Student',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'Class',h:'Class',f:clsF},{k:'Assigned Instructor',h:'Instructor',f:v=>v==='Unassigned'?'<b style="color:#b42323">Unassigned</b>':esc(v)},{k:'Days Behind Plan',h:'Days behind',n:1},{k:'Next Mission',h:'Next mission',f:nx},{k:'Previous Mission Check',h:'Check',f:v=>{v=String(v||'');return `<span class="chk ${v.startsWith('✘')?'bad':v.startsWith('⚠')?'warn':'ok'}">${esc(v)}</span>`}},{k:'Missions This Week',h:'Missions this week',n:1}],()=>ST.filter(s=>s['Band Action']==='Catch Up'));
const rf=ST.filter(s=>String(s['Previous Mission Check']).startsWith('✘')),op=ST.filter(s=>String(s['Previous Mission Check']).startsWith('⚠')),un=ST.filter(s=>s['Assigned Instructor']==='Unassigned');
const unTxt=C3.map(c=>{const u=un.filter(s=>s.Class===c),all=ST.filter(s=>s.Class===c);if(!u.length)return '';return u.length===all.length&&u.length>3?`All ${u.length} ${c} students`:u.map(s=>s.Student).join(', ')}).filter(Boolean).join('; ');
makeTable($('#smFix'),[{k:'i',h:'Issue',f:v=>v},{k:'n',h:'Count',n:1},{k:'s',h:'Students',f:v=>`<div style="font-size:12.5px">${v}</div>`}],()=>[
 {i:'<b style="color:#b42323">Re-fly needed (U or I)</b>',n:rf.length,s:esc(rf.map(s=>s.Student+' ('+String(s['Previous Mission Check']).split('re-fly ').pop().replace(' first','')+')').join(', '))},
 {i:'<b style="color:#8a5a00">Earlier mission still open</b>',n:op.length,s:esc(op.map(s=>s.Student).join(', '))},
 {i:'<b>No instructor assigned</b>',n:un.length,s:esc(unTxt)}]);
// class progress
makeTable($('#smClass'),[{k:'Class',h:'Class',f:clsF},{k:'Students',h:'Students',n:1},{k:'Day from Arrival',h:'Day from arrival',n:1},{k:'Planned Phase Today',h:'Plan phase'},{k:'Avg Missions Done',h:'Missions done (avg)',n:1,f:v=>fmt(v,0)},{k:'Expected Missions Today',h:'Expected (avg)',n:1,f:v=>fmt(v,0)},{k:'Avg Days Behind',h:'Days behind (avg)',n:1,f:v=>`<b>${fmt(v,0)}</b>`},{k:'Critical',h:'Critical',n:1},{k:'Avg Current Pace (/wk)',h:'Pace now /wk',n:1},{k:'Avg Required Pace (/wk)',h:'Pace needed /wk',n:1},{k:'Plan Graduation',h:'Plan graduation',f:fdate},{k:'Max End Date (280d)',h:'280-day limit',f:fdate},{k:'Max-Limit Status',h:'280-day risk'}],()=>D.classTimeline);
// aircraft
const sh=(n,a)=>n>a?`<b style="color:#b42323">short ${n-a}</b>`:'<span style="color:#0b6a0b;font-weight:600">covered</span>';
makeTable($('#smAc'),[{k:'t',h:'Aircraft',f:v=>v},{k:'a',h:'Available to dispatch now'},{k:'c',h:'Catch up on timeline (peak)',f:v=>v},{k:'s',h:'Stay on track (peak)',f:v=>v},{k:'w',h:'This week (all Cathay flying)',f:v=>v}],()=>[
 {t:'<b>PA28-181</b> (Phases I to III)',a:AV.PA28.upNow+' of '+AV.PA28.active,c:'<b>'+cu(pkT('catch','PA28'))+'</b> · '+sh(cu(pkT('catch','PA28')),AV.PA28.upNow),s:'<b>'+cu(pkT('stay','PA28'))+'</b> · '+sh(cu(pkT('stay','PA28')),AV.PA28.upNow),w:fmt(wtot['Aircraft Needed'],1)+' · '+sh(cu(wtot['Aircraft Needed']),AV.PA28.upNow)},
 {t:'<b>PA44</b> (Phase IV)',a:AV.PA44.upNow+' of '+AV.PA44.active,c:'<b>'+cu(pkT('catch','PA44'))+'</b> · '+sh(cu(pkT('catch','PA44')),AV.PA44.upNow),s:'<b>'+cu(pkT('stay','PA44'))+'</b> · '+sh(cu(pkT('stay','PA44')),AV.PA44.upNow),w:'0'}]);
$('#smAcNote').textContent='All three classes fly together from '+fdate(TD.cpa32.flyStart)+' (CPA32 first flight) until CPA30 reaches plan graduation on '+fdate(ct('CPA30')['Plan Graduation'])+'. PA44 demand comes in waves as each class reaches Phase IV.';
makeTable($('#smDown'),[{k:'ac',h:'Aircraft',f:v=>`<b>${esc(v)}</b>`},{k:'type',h:'Type'},{k:'since',h:'Down since',f:v=>v?fdate(v.slice(0,10)):'–'},{k:'days',h:'Days down',n:1},{k:'dtype',h:'Category'},{k:'cmnt',h:'Down comment',f:v=>`<div class="issues">${esc(v)}</div>`}],()=>AV.detail.filter(x=>x.status==='Down').sort((a,b)=>a.type.localeCompare(b.type)||a.days-b.days));
}

/* ---------- routing ---------- */

// ---------------- FLIGHT ANALYSIS tab (Analysis - Flights + Flights_Calc) ----------------
(function(){const A=D.fan;if(!A){$('#fanLede').textContent='The Analysis - Flights sheet was not found in this workbook.';return}
 const GC={'Weather':'#5ba3d9','Aircraft / Maintenance':'#6250d6','Instructor':'#f08c2e','Student':'#d03b3b','Prior Mission (CX/INC/Unsat)':'#a68b5b','Scheduling / Admin':'#52514e','Ops / ATC / Safety':'#1baf7a','Incomplete (no hobbs)':'#e6b422','Other / Unmapped':'#cfcbc0'};
 const gc=g=>GC[g]||'#cfcbc0';const DU='#2a78d6',SO='#f08c2e',CX='#d03b3b',IN='#e6b422';
 const P=v=>v==null?'–':(v*100).toFixed(0)+'%';const P1=v=>v==null?'–':(v*100).toFixed(1)+'%';
 const dl=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const dw=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 const sum=a=>a.reduce((x,y)=>x+(+y||0),0);const F0=()=>Chart.defaults.font.family;
 const M=k=>A.metrics.find(m=>m.m.toLowerCase().startsWith(k.toLowerCase()))||{v:[],d:[]};
 const comp=M('Completion rate'),flown=M('Flights flown (with'),lost=M('Missions lost (cancelled'),sched=M('Scheduled flights'),hrs=M('Flight hours (hobbs)'),fpd=M('Flights flown per day'),hpd=M('Flight hours per day'),lpd=M('Missions lost per day'),cnx=M('Cancelled flights'),inc=M('Incomplete');
 const st=A.start||[];
 $('#fanLede').innerHTML=`Active Cathay classes, aircraft flights only, as of <b>${fdate(A.asOf)}</b>. <b>Flown</b> = graded flight with hobbs time. <b>Lost</b> = cancelled flight, or an incomplete (I) with no hobbs time. <b>Scheduled</b> = flown + lost. Periods: last 7 days from ${fdate(st[0])}, last 30 days from ${fdate(st[1])}, last 90 days from ${fdate(st[2])}.`;
 // ---- issues to address
 const G=[...A.groups].filter(g=>g.n90>0||g.n30>0);const g30=[...G].sort((a,b)=>b.n30-a.n30);
 const grow=G.filter(g=>g.trend>0.02).sort((a,b)=>b.trend-a.trend);const shrink=G.filter(g=>g.trend<-0.02).sort((a,b)=>a.trend-b.trend);
 const rgrow=A.reasons.filter(r=>r.trend>0.02).sort((a,b)=>b.trend-a.trend);
 const bad=A.d30.filter(r=>r[5]>0&&r[6]!=null&&r[6]<=0.3).map(r=>`${dl(r[0])} (${r[1]+r[2]} of ${r[5]} flown)`);
 const wd=(A.weekday||[]).filter(w=>w[1]>0).map(w=>[w[0],w[2]/w[1],w[1],w[2]]);const wdLo=[...wd].sort((a,b)=>a[1]-b[1])[0],wdHi=[...wd].sort((a,b)=>b[1]-a[1])[0];
 const lost10=comp.v[0]!=null?Math.round((1-comp.v[0])*10):null;
 const items=[
  `<b>Completion rate is ${P(comp.v[0])} over the last 7 days</b> (last 30 days ${P(comp.v[1])}, last 90 days ${P(comp.v[2])}). About ${lost10} of every 10 scheduled flights are being lost: ${lost.v[0]} lost against ${flown.v[0]} flown this week, ${lost.v[1]} lost against ${flown.v[1]} flown in 30 days.`,
  `<b>Biggest causes over the last 30 days:</b> ${g30.slice(0,3).map(g=>`${esc(g.g)} ${g.n30} (${P(g.p30)})`).join(', ')}. Fixing these three would recover up to ${sum(g30.slice(0,3).map(g=>g.n30))} missions a month.`,
  grow.length?`<b>Growing problems this week</b> (share of lost missions, last 7 days vs last 90 days): ${grow.map(g=>`${esc(g.g)} ${P(g.p7)} vs ${P(g.p90)} (+${(g.trend*100).toFixed(0)} pts)`).join(', ')}.`:'',
  rgrow.length?`<b>Reasons on the rise:</b> ${rgrow.slice(0,4).map(r=>`${esc(r.r)} (${r.n7} in the last 7 days, ${r.n30} in 30 days)`).join(', ')}.`:'',
  shrink.length?`<b>Improving:</b> ${shrink.map(g=>`${esc(g.g)} ${P(g.p7)} vs ${P(g.p90)}`).join(', ')}.`:'',
  `<b>Volume:</b> ${fmt(fpd.v[0],1)} flights and ${fmt(hpd.v[0],1)} hours flown per day this week, against ${fmt(fpd.v[1],1)} flights and ${fmt(hpd.v[1],1)} hours per day over 30 days.`,
  bad.length?`<b>Worst days in the last 30 days</b> (30% or less flown): ${bad.join(', ')}.`:'',
  wdLo?`<b>Weakest weekday over 90 days:</b> ${wdLo[0]} at ${P(wdLo[1])} completion (best is ${wdHi[0]} at ${P(wdHi[1])}).`:''
 ].filter(Boolean);
 $('#fanIssues').innerHTML='<b style="font-size:14.5px">Issues to address</b><ul style="margin:6px 0 0 18px;padding:0">'+items.map(i=>`<li style="margin:4px 0">${i}</li>`).join('')+'</ul>';
 // ---- KPI cards (7-day with comparison to 30 days)
 const dlt=(m,i,rate)=>{const v=m.d[i];if(v==null)return '';const good=(m.better==='Higher')===(v>0);const t=rate?(v>0?'+':'')+v.toFixed(1)+' pts':(v>0?'+':'')+(v*100).toFixed(0)+'%';return `<span style="color:${Math.abs(v)<(rate?0.5:0.02)?'#52514e':good?'#0b6a0b':'#b42318'};font-weight:700">${t}</span>`};
 const card=(l,v,s,c)=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#fanKpis').innerHTML=[
  card('Completion rate (7 days)',P(comp.v[0]),`30 days ${P(comp.v[1])} · 90 days ${P(comp.v[2])} · vs 30 days ${dlt(comp,0,1)}`,'#173a63'),
  card('Flown (7 days)',fmt(flown.v[0],0),`Dual ${M('Dual flown').v[0]} · Solo ${M('Solo flown').v[0]} · ${fmt(hrs.v[0],1)} hrs`,DU),
  card('Lost (7 days)',fmt(lost.v[0],0),`Cancelled ${cnx.v[0]} · Incomplete no hobbs ${inc.v[0]}`,CX),
  card('Flown per day',fmt(fpd.v[0],1),`30-day avg ${fmt(fpd.v[1],1)} · ${dlt(fpd,0)} vs 30 days`,'#0b6a0b'),
  card('Hours per day',fmt(hpd.v[0],1),`30-day avg ${fmt(hpd.v[1],1)} · ${dlt(hpd,0)} vs 30 days`,'#0b6a0b'),
  card('Lost per day',fmt(lpd.v[0],1),`30-day avg ${fmt(lpd.v[1],1)} · ${dlt(lpd,0)} vs 30 days`,CX)
 ].join('');
 // ---- shared: flown vs lost with completion line
 const flownLost=(id,rows,lbl,tip)=>new Chart($('#'+id),{data:{labels:rows.map(lbl),datasets:[
   {type:'line',label:'Completion rate',data:rows.map(r=>r[5]>0&&r[6]!=null?Math.round(r[6]*100):null),borderColor:'#0b0b0b',backgroundColor:'#0b0b0b',yAxisID:'y1',borderWidth:2,pointRadius:3,tension:0,spanGaps:true,order:0},
   {type:'bar',label:'Dual flown',data:rows.map(r=>r[1]),backgroundColor:DU,stack:'f',order:1},{type:'bar',label:'Solo flown',data:rows.map(r=>r[2]),backgroundColor:SO,stack:'f',order:1},
   {type:'bar',label:'Cancelled',data:rows.map(r=>r[3]),backgroundColor:CX,stack:'l',order:1},{type:'bar',label:'Incomplete (no hobbs)',data:rows.map(r=>r[4]),backgroundColor:IN,stack:'l',order:1}]},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{autoSkip:false,maxRotation:60,minRotation:rows.length>15?60:0,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'12%',title:{display:true,text:'Missions'}},y1:{position:'right',min:0,max:100,grid:{display:false},ticks:{callback:v=>v+'%'},title:{display:true,text:'Completion rate'}}},
   plugins:{tooltip:{callbacks:{title:i=>tip(rows[i[0].dataIndex]),label:c=>c.dataset.label+': '+(c.dataset.yAxisID==='y1'?c.raw+'%':c.raw),footer:i=>{const r=rows[i[0].dataIndex];return 'Flown '+(r[1]+r[2])+' · Lost '+(r[3]+r[4])+' · Scheduled '+r[5]}}}}},
  plugins:[{id:'fl'+id,afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 10.5px '+F0();ctx.textAlign='center';ctx.textBaseline='bottom';
   rows.forEach((r,j)=>{const f=r[1]+r[2],l=r[3]+r[4];const mf=ch.getDatasetMeta(2).data[j],ml=ch.getDatasetMeta(4).data[j];if(f>0){ctx.fillStyle='#173a63';ctx.fillText(f,mf.x,mf.y-2)}if(l>0){ctx.fillStyle='#8e1d16';ctx.fillText(l,ml.x,ml.y-2)}});ctx.restore()}}]});
 flownLost('fanW13',A.w13,r=>dl(r[0]),r=>'Week starting '+fdate(r[0]));
 flownLost('fanD30',A.d30,r=>dl(r[0]),r=>fdate(r[0]));
 // ---- root causes 30d
 $('#fanLost30').textContent=A.gTot?A.gTot[1]:'';
 const hbar=(id,labels,vals,cols,lab,unit)=>new Chart($('#'+id),{type:'bar',data:{labels,datasets:[{data:vals,backgroundColor:cols,barPercentage:.82,categoryPercentage:.9}]},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:120}},scales:{x:{beginAtZero:true,title:{display:true,text:unit}},y:{grid:{display:false},ticks:{autoSkip:false,font:{size:11.5}}}},plugins:{legend:{display:false}}},
  plugins:[{id:'hb'+id,afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+F0();ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';ch.getDatasetMeta(0).data.forEach((b,j)=>{const L=lab(j);if(L.endsWith('▲')){const s=L.slice(0,-1);ctx.fillText(s,b.x+6,b.y);ctx.fillStyle='#b42318';ctx.fillText('▲ growing',b.x+6+ctx.measureText(s).width,b.y);ctx.fillStyle='#0b0b0b'}else ctx.fillText(L,b.x+6,b.y)});ctx.restore()}}]});
 hbar('fanGrp',g30.map(g=>g.g),g30.map(g=>g.n30),g30.map(g=>gc(g.g)),j=>g30[j].n30+'  ('+P(g30[j].p30)+')','Lost missions (30 days)');
 const gS=[...G].sort((a,b)=>b.p30-a.p30);
 new Chart($('#fanShare'),{type:'bar',data:{labels:gS.map(g=>g.g),datasets:[['Last 7 days','p7','#0b0b0b'],['Last 30 days','p30','#8a8a83'],['Last 90 days','p90','#d9d6cc']].map(([l,k,c])=>({label:l,data:gS.map(g=>Math.round(g[k]*1000)/10),backgroundColor:c,barPercentage:.9,categoryPercentage:.8}))},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:78}},scales:{x:{beginAtZero:true,ticks:{callback:v=>v+'%'},title:{display:true,text:'Share of lost missions'}},y:{grid:{display:false},ticks:{autoSkip:false,font:{size:11.5}}}},
   plugins:{tooltip:{callbacks:{label:c=>c.dataset.label+': '+c.raw+'%',footer:i=>{const g=gS[i[0].dataIndex];return 'Trend (7d vs 90d): '+(g.trend>0?'+':'')+(g.trend*100).toFixed(0)+' pts'}}}}},
  plugins:[{id:'shr',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 11px '+F0();ctx.textBaseline='middle';const m=ch.getDatasetMeta(2);gS.forEach((g,j)=>{if(Math.abs(g.trend)<=0.02)return;const b=ch.getDatasetMeta(0).data[j];const up=g.trend>0;ctx.fillStyle=up?'#b42318':'#0b6a0b';ctx.fillText((up?'▲ +':'▼ ')+(g.trend*100).toFixed(0)+' pts',Math.max(...[0,1,2].map(i=>ch.getDatasetMeta(i).data[j].x))+6,b.y)});ctx.restore()}}],
 });
 // ---- 13-week root cause stack
 const WC=A.w13cause;const wcCols=WC.cols.filter((c,i)=>sum(WC.rows.map(r=>r[i+1]))>0);
 $('#fanW13cLeg').innerHTML=wcCols.map(c=>`<span><i class="sw" style="background:${gc(c)}"></i>${esc(c)}: <b>${WC.tot?WC.tot[WC.cols.indexOf(c)]:''}</b></span>`).join('');
 new Chart($('#fanW13c'),{type:'bar',data:{labels:WC.rows.map(r=>dl(r[0])),datasets:wcCols.map(c=>({label:c,data:WC.rows.map(r=>r[WC.cols.indexOf(c)+1]),backgroundColor:gc(c),stack:'s',borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},title:{display:true,text:'Week starting'}},y:{stacked:true,beginAtZero:true,grace:'8%',title:{display:true,text:'Lost missions'}}},plugins:{tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>'Week starting '+fdate(WC.rows[i[0].dataIndex][0]),footer:i=>'Total lost: '+sum(WC.rows[i[0].dataIndex].slice(1))}}}},
  plugins:[{id:'w13t',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 11px '+F0();ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.textBaseline='bottom';WC.rows.forEach((r,j)=>{const y=Math.min(...ch.data.datasets.map((d,i)=>ch.getDatasetMeta(i).data[j].y));ctx.fillText(sum(r.slice(1)),ch.getDatasetMeta(0).data[j].x,y-3)});ctx.restore()}}]});
 // ---- top 12 reasons
 const RS=A.reasons;
 hbar('fanRs',RS.map(r=>r.r),RS.map(r=>r.n30),RS.map(r=>gc(r.g)),j=>RS[j].n30+'  · 7d: '+RS[j].n7+(RS[j].trend>0.02?'  ▲':''),'Lost missions (30 days)');
 // ---- lost by flight type
 const LT=A.lostByType||[];
 new Chart($('#fanType'),{type:'bar',data:{labels:LT.map(r=>r[0]),datasets:[{label:'Dual',data:LT.map(r=>r[1]),backgroundColor:DU,stack:'s'},{label:'Solo',data:LT.map(r=>r[2]),backgroundColor:SO,stack:'s'}]},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:40}},scales:{x:{stacked:true,beginAtZero:true,title:{display:true,text:'Lost missions (30 days)'}},y:{stacked:true,grid:{display:false},ticks:{autoSkip:false,font:{size:11.5}}}},interaction:{mode:'index',axis:'y',intersect:false}},
  plugins:[{id:'lt',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ch.data.datasets.forEach((ds,i)=>ch.getDatasetMeta(i).data.forEach((b,j)=>{const v=ds.data[j];if(!v)return;const w=Math.abs(b.x-b.base);ctx.font='700 11px '+F0();if(w>=16){ctx.fillStyle='#fff';ctx.fillText(v,(b.x+b.base)/2,b.y)}}));
   ctx.textAlign='left';ctx.fillStyle='#0b0b0b';ctx.font='700 11.5px '+F0();ch.getDatasetMeta(1).data.forEach((b,j)=>ctx.fillText(LT[j][1]+LT[j][2],b.x+6,b.y));ctx.restore()}}]});
 // ---- last 7 days by cause
 const WK=A.wkCause;const wkD=WK.days.filter(d=>/^\d{4}-/.test(d));const wkRows=WK.rows.filter(r=>sum(r.slice(1,wkD.length+1))>0);
 new Chart($('#fanWkC'),{type:'bar',data:{labels:wkD.map(dw),datasets:wkRows.map(r=>({label:r[0],data:r.slice(1,wkD.length+1),backgroundColor:gc(r[0]),stack:'s',borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,grace:'10%',title:{display:true,text:'Lost missions'}}},plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:11}}},tooltip:{filter:i=>i.raw>0}}},
  plugins:[{id:'wkt',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 11px '+F0();ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.textBaseline='bottom';wkD.forEach((d,j)=>{const t=sum(wkRows.map(r=>r[j+1]));if(!t)return;const y=Math.min(...ch.data.datasets.map((x,i)=>ch.getDatasetMeta(i).data[j].y));ctx.fillText(t,ch.getDatasetMeta(0).data[j].x,y-3)});ctx.restore()}}]});
 // ---- weekday completion
 new Chart($('#fanDow'),{type:'bar',data:{labels:wd.map(w=>w[0]),datasets:[{data:wd.map(w=>Math.round(w[1]*100)),backgroundColor:wd.map(w=>w===wdLo?'#d03b3b':w===wdHi?'#0b6a0b':'#8a8a83'),barPercentage:.7}]},
  options:{scales:{y:{beginAtZero:true,max:100,ticks:{callback:v=>v+'%'},title:{display:true,text:'Completion rate'}},x:{grid:{display:false}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>c.raw+'% ('+wd[c.dataIndex][3]+' of '+wd[c.dataIndex][2]+' flown)'}}}},
  plugins:[{id:'dw',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.textAlign='center';ctx.textBaseline='bottom';ch.getDatasetMeta(0).data.forEach((b,j)=>{ctx.font='700 12px '+F0();ctx.fillStyle='#0b0b0b';ctx.fillText(Math.round(wd[j][1]*100)+'%',b.x,b.y-14);ctx.font='500 10.5px '+F0();ctx.fillStyle='#52514e';ctx.fillText(wd[j][3]+' of '+wd[j][2],b.x,b.y-2)});ctx.restore()}}]});
 // ---- detail tables
 $('#fanMNote').textContent=A.mNote||'';
 const isRate=m=>/rate/i.test(m.m);
 const vF=(m,v)=>v==null?'–':isRate(m)?P1(v):/hours/i.test(m.m)?fmt(v,1):fmt(v,/per day/i.test(m.m)?1:0);
 const dF=(m,v)=>{if(v==null)return '';const good=(m.better==='Higher')===(v>0);const small=isRate(m)?Math.abs(v)<0.5:Math.abs(v)<0.02;const t=isRate(m)?(v>0?'+':'')+v.toFixed(1)+' pts':(v>0?'+':'')+(v*100).toFixed(0)+'%';return `<span style="color:${small?'#52514e':good?'#0b6a0b':'#b42318'};font-weight:700">${t}</span>`};
 const ML=A.metrics.map((m,i)=>({...m,i}));
 makeTable($('#fanMet'),[{k:'m',h:'Measure',f:(v,r)=>r.sub?`<span style="padding-left:16px">${esc(v)}</span>`:`<b>${esc(v)}</b>`,sv:r=>r.i},{k:'v0',h:'Last 7 days',n:1,f:(v,r)=>vF(r,r.v[0]),sv:r=>r.v[0]},{k:'v1',h:'Last 30 days',n:1,f:(v,r)=>vF(r,r.v[1]),sv:r=>r.v[1]},{k:'v2',h:'Last 90 days',n:1,f:(v,r)=>vF(r,r.v[2]),sv:r=>r.v[2]},
  {k:'d0',h:'7d vs 30d',n:1,f:(v,r)=>dF(r,r.d[0]),sv:r=>r.d[0]},{k:'d1',h:'7d vs 90d',n:1,f:(v,r)=>dF(r,r.d[1]),sv:r=>r.d[1]},{k:'better',h:'Better when'}],()=>ML);
 const trF=v=>{if(v==null)return '';const r=Math.round(v*100);return `<span style="color:${Math.abs(v)<=0.02?'#52514e':v>0?'#b42318':'#0b6a0b'};font-weight:700">${v>0.02?'▲ ':v<-0.02?'▼ ':''}${r>0?'+':''}${r} pts</span>`};
 const gDot=v=>`<span class="pill" style="background:${gc(v)}22;color:#0b0b0b"><span class="dot" style="background:${gc(v)}"></span>${esc(v)}</span>`;
 makeTable($('#fanGrpT'),[{k:'g',h:'Root cause',f:gDot},{k:'n7',h:'7d #',n:1},{k:'p7',h:'7d %',n:1,f:P},{k:'n30',h:'30d #',n:1,f:v=>`<b>${v}</b>`},{k:'p30',h:'30d %',n:1,f:P},{k:'n90',h:'90d #',n:1},{k:'p90',h:'90d %',n:1,f:P},{k:'trend',h:'Trend 7d vs 90d',n:1,f:trF},{k:'rank',h:'Rank (30d)',n:1}],()=>A.groups);
 makeTable($('#fanRsT'),[{k:'r',h:'Reason',f:v=>`<b>${esc(v)}</b>`},{k:'g',h:'Root cause',f:gDot},{k:'n7',h:'7d #',n:1},{k:'n30',h:'30d #',n:1,f:v=>`<b>${v}</b>`},{k:'n90',h:'90d #',n:1},{k:'p30',h:'30d share',n:1,f:P},{k:'p90',h:'90d share',n:1,f:P},{k:'trend',h:'Trend 7d vs 90d',n:1,f:trF}],()=>A.reasons);
 const dayCols=lab=>[{k:'d',h:lab,f:(v)=>/^\d{4}-/.test(v)?dw(v):`<b>${esc(v)}</b>`,sv:r=>r.d},{k:'du',h:'Dual flown',n:1},{k:'so',h:'Solo flown',n:1},{k:'fl',h:'Total flown',n:1,f:v=>`<b>${v}</b>`},{k:'cx',h:'Cancelled',n:1},{k:'in',h:'Incomplete (no hobbs)',n:1},{k:'lo',h:'Total lost',n:1,f:v=>`<b style="color:#8e1d16">${v}</b>`},{k:'sc',h:'Scheduled',n:1},
  {k:'cp',h:'Completion',n:1,f:v=>v==null?'–':`<span style="font-weight:700;color:${v<0.4?'#b42318':v>=0.65?'#0b6a0b':'#52514e'}">${P(v)}</span>`},{k:'dh',h:'Dual hrs',n:1,f:v=>fmt(v,1)},{k:'sh',h:'Solo hrs',n:1,f:v=>fmt(v,1)},{k:'th',h:'Total hrs',n:1,f:v=>fmt(v,1)}];
 const toRow=(r,d)=>({d:d??r[0],du:r[1],so:r[2],fl:r[1]+r[2],cx:r[3],in:r[4],lo:r[3]+r[4],sc:r[5],cp:r[5]>0?r[6]:null,dh:r[7],sh:r[8],th:(+r[7]||0)+(+r[8]||0)});
 const withTot=(rows,tot,lab)=>()=>[...rows.map(r=>toRow(r)),...(tot?[toRow([lab,...tot],lab)]:[])];
 makeTable($('#fanWkT'),dayCols('Date'),withTot(A.wkDays,A.wkDaysTot,'Week total'));
 makeTable($('#fanD30T'),dayCols('Date'),withTot(A.d30,A.d30Tot,'30-day total'));
 makeTable($('#fanW13T'),dayCols('Week starting'),withTot(A.w13,A.w13Tot,'13-week total'));
 const heat=(el,heads,rows,tot,first)=>{const mx=Math.max(1,...rows.flatMap(r=>r.slice(1,heads.length+1).map(Number)));
  el.innerHTML=`<thead><tr><th>${first}</th>${heads.map(h=>`<th class="n">${h}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>`+rows.map(r=>{const v=r.slice(1,heads.length+1);return `<tr><td>${gDot(r[0])}</td>${v.map(x=>{const a=x>0?0.12+0.68*x/mx:0;return `<td class="n" style="background:rgba(208,59,59,${a.toFixed(2)});${a>0.5?'color:#fff;font-weight:700':''}">${x||'<span style="color:#c9c6bd">0</span>'}</td>`}).join('')}<td class="n"><b>${sum(v)}</b></td></tr>`}).join('')+
  (tot?`<tr style="border-top:2px solid #0b0b0b"><td><b>Total lost</b></td>${tot.slice(0,heads.length).map(x=>`<td class="n"><b>${x}</b></td>`).join('')}<td class="n"><b>${sum(tot.slice(0,heads.length))}</b></td></tr>`:'')+'</tbody>'};
 heat($('#fanWkCT'),wkD.map(dw),WK.rows.filter(r=>sum(r.slice(1))>0),WK.tot,'Root cause');
 const wcT=WC.cols.map((c,i)=>[c,...WC.rows.map(r=>r[i+1])]).filter(r=>sum(r.slice(1))>0);
 const wcTot=WC.rows.map(r=>sum(r.slice(1)));
 heat($('#fanW13cT'),WC.rows.map(r=>dl(r[0])),wcT,wcTot,'Root cause (week starting)');
})();


// ---------------- ACTION PLAN tab (Cathay Progress sheet: priority student tracker) ----------------
(function(){const P=(D.act||{}).prog||{};const R=P.rows||[];if(!R.length){$('#apLede').textContent='The Cathay Progress sheet was not found in this workbook.';return}
 const K=P.kpi||{};const kv=s=>{const k=Object.keys(K).find(x=>x.includes(s));return k?K[k]:null};
 $('#apLede').innerHTML=`From the <b>Cathay Progress</b> sheet, as of <b>${fdate(P.asOf)}</b>. Students are sorted from most days behind (most flying needed) to least. <b>Days behind</b> = days since arrival minus the plan day that matches the missions passed. <b>Δ 7 / Δ 30 days</b> = change in days behind over the last 7 and 30 days: <span style="color:#b42318;font-weight:700">red ▲ = falling further behind</span>, <span style="color:#0b6a0b;font-weight:700">green ▼ = catching up</span>. The last column plots each student's days behind for every day of the last ${P.dates.length} days (line going up = falling behind, going down = catching up).`;
 const card=(l,v,s,c)=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#apKpis').innerHTML=[card('Students tracked',kv('tracked'),'CPA29, CPA30 and CPA32','#173a63'),card('▼ Catching up',kv('Catching'),'Fewer days behind than 7 days ago','#0b6a0b'),card('▲ Falling behind',kv('Falling'),'More days behind than 7 days ago','#d03b3b'),
  card('● No change',kv('No change'),'Same as 7 days ago','#8a8a83'),card('Critical',kv('Critical'),'More than 21 days behind','#8f1f1f'),card('Average days behind',fmt(kv('Avg'),1),'All tracked students','#52514e')].join('');
 // timeline bar from the sheet's text bar: █ actual, ▒ gap to plan, ▶ ahead, · remaining to 280 days
 const TICKS=[21,63,120,227,248];
 const bar=s=>{const t=[...(s||'')];const L=t.length||40;const seg=[];t.forEach(ch=>{const k=ch==='█'?'a':ch==='▒'?'g':ch==='▶'?'h':'r';if(seg.length&&seg[seg.length-1][0]===k)seg[seg.length-1][1]++;else seg.push([k,1])});
  const C={a:'#1d5aa3',g:'#f3b7b0',h:'#0ca30c',r:'#ecebe6'};
  return `<div class="tlbar">${seg.map(([k,c])=>`<i style="width:${(c/L*100).toFixed(2)}%;background:${C[k]}"></i>`).join('')}${TICKS.map(d=>`<b style="left:${(d/280*100).toFixed(2)}%"></b>`).join('')}</div>`};
 // sparkline of days behind
 const spark=(g,tr)=>{const v=g.map(x=>x==null?null:+x);const ok=v.filter(x=>x!=null);if(!ok.length)return '<span class="small" style="color:#a3a097">no data</span>';
  const W=110,H=28,mn0=Math.min(...ok),mx0=Math.max(...ok),pad=Math.max(1,(mx0-mn0)*0.1),mn=mn0-pad,mx=mx0+pad,sx=i=>(i/(v.length-1||1))*(W-4)+2,sy=x=>H-3-((x-mn)/(mx-mn||1))*(H-6);
  const dd=ok[ok.length-1]-ok[0];const col=dd>0?'#d03b3b':dd<0?'#0b6a0b':'#8a8a83';let d='',pen=false;v.forEach((x,i)=>{if(x==null){pen=false;return}d+=(pen?'L':'M')+sx(i).toFixed(1)+' '+sy(x).toFixed(1)+' ';pen=true});
  const li=v.length-1-[...v].reverse().findIndex(x=>x!=null);const first=ok[0],last=ok[ok.length-1];
  return `<span style="display:inline-flex;align-items:center;gap:6px" title="${fdate(P.dates[0])}: ${first} days → ${fdate(P.dates[li])}: ${last} days"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${0>=mn&&0<=mx?`<line x1="0" x2="${W}" y1="${sy(0).toFixed(1)}" y2="${sy(0).toFixed(1)}" stroke="#d9d6cc" stroke-dasharray="2 2"/>`:''}<path d="${d}" fill="none" stroke="${col}" stroke-width="1.8"/><circle cx="${sx(li).toFixed(1)}" cy="${sy(v[li]).toFixed(1)}" r="2.6" fill="${col}"/></svg><span class="small">${first}→<b>${last}</b></span></span>`};
 const dl=v=>v==null||v===''?'<span style="color:#a3a097">–</span>':`<span style="font-weight:700;color:${v>0?'#b42318':v<0?'#0b6a0b':'#52514e'}">${v>0?'▲ +'+v:v<0?'▼ '+v:'0'}</span>`;
 const trF=v=>{if(!v)return '';const c=/Falling/.test(v)?'#b42318':/Catching/.test(v)?'#0b6a0b':'#6b6a63';const bg=/Falling/.test(v)?'#fbe7e7':/Catching/.test(v)?'#e4f3e4':'#efefec';return `<span class="pill" style="background:${bg};color:${c}">${esc(v)}</span>`};
 const stF=v=>`<span class="${v==='Critical'?'st-Critical':v==='Behind'?'st-Behind':'st-OnTrack'}">${esc(v||'')}</span>`;
 const bF=v=>`<b style="color:${v>21?'#8f1f1f':v>7?'#b2481c':v<-7?'#0b6a0b':'#0b0b0b'}">${v}</b>`;
 const paceF=(v,r)=>`<b style="color:${r.cur>=r.req?'#0b6a0b':r.cur>=r.req*0.75?'#b2481c':'#b42318'}">${fmt(v,1)}</b>`;
 ['CPA29','CPA30','CPA32'].forEach(c=>$('#apCls').insertAdjacentHTML('beforeend',`<option>${c}</option>`));
 D.prioLevels.forEach(l=>$('#apLvl').insertAdjacentHTML('beforeend',`<option>${esc(l.level)}</option>`));
 ['Critical','Behind','On Track','Ahead'].forEach(s=>$('#apSt').insertAdjacentHTML('beforeend',`<option>${s}</option>`));
 [...new Set(R.map(r=>r.trend).filter(Boolean))].forEach(t=>$('#apTr').insertAdjacentHTML('beforeend',`<option>${esc(t)}</option>`));
 const rowsF=()=>{const c=$('#apCls').value,l=$('#apLvl').value,s=$('#apSt').value,t=$('#apTr').value,q=$('#apQ').value.toLowerCase();return R.filter(r=>(!c||r.cls===c)&&(!l||r.pri===l)&&(!s||r.status===s)&&(!t||r.trend===t)&&(!q||r.stu.toLowerCase().includes(q)))};
 const render=makeTable($('#apTable'),[{k:'rank',h:'Rank',n:1},{k:'cls',h:'Class',f:clsF},{k:'stu',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'pri',h:'Priority',f:pill,sv:r=>(r.pri||'P9').slice(1,2)},{k:'status',h:'Status',f:stF},
  {k:'behind',h:'Days behind',n:1,f:bF},{k:'d7',h:'Δ 7 days',n:1,f:dl},{k:'d30',h:'Δ 30 days',n:1,f:dl},{k:'trend',h:'7-day trend',f:trF},{k:'mb',h:'Missions behind',n:1},{k:'req',h:'Required pace /wk',n:1,f:v=>fmt(v,1)},{k:'cur',h:'Current pace /wk',n:1,f:paceF},
  {k:'bar',h:'Timeline position (arrival → 280 days)',f:bar,sv:r=>r.behind},{k:'grid',h:'Days behind, last '+P.dates.length+' days (red = more behind than 30 days ago)',f:(v,r)=>spark(v,r.trend),sv:r=>r.d30}],rowsF,$('#apCount'),'students');
 ['apCls','apLvl','apSt','apTr'].forEach(i=>$('#'+i).onchange=render);$('#apQ').oninput=render;
})();

// ---------------- SOLO OVERVIEW tab (Solo Tracker + Solo_Calc) ----------------
(function(){const S=D.solo;if(!S||!S.ov){$('#soLede').textContent='The Solo Tracker sheet was not found in this workbook.';return}
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};const F0=()=>Chart.defaults.font.family;const P=v=>v==null?'–':Math.round(v*100)+'%';
 const GC={'Weather':'#5ba3d9','Aircraft / Maintenance':'#6250d6','Instructor':'#f08c2e','Student':'#d03b3b','Prior Mission (CX/INC/Unsat)':'#a68b5b','Scheduling / Admin':'#52514e','Ops / ATC / Safety':'#1baf7a','Incomplete (no hobbs)':'#e6b422','Other / Unmapped':'#cfcbc0'};const gc=g=>GC[g]||'#cfcbc0';
 const O=Object.fromEntries(S.ovH.map((h,i)=>[h,S.ov[i]]));const nSol=(S.syl||[]).length||17;
 $('#soLede').innerHTML=`From the <b>Solo Tracker</b> sheet, as of <b>${fdate(S.asOf)}</b>. Each student must complete <b>${nSol} syllabus solos</b> (${(S.syl||[]).map(s=>s.short).join(', ')}). ${esc(S.note||'')}`+(D.talonAdj&&D.talonAdj.soloTracker.filter(x=>x[3]==='added').length?` <b>Includes ${D.talonAdj.soloTracker.filter(x=>x[3]==='added').length} solos assumed completed from the Talon dispatcher</b> (Ramp In, not yet closed out in ETA; light green cells), checked ${esc(D.talonAdj.pulled.slice(0,10))}.`:'');
 const card=(l,v,s,c)=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#soKpis').innerHTML=[card('Solos done (S)',fmt(O['Solos done (S)'],0),`of ${fmt(O['Solos required'],0)} required · ${P(O['% complete'])} complete`,'#0b6a0b'),card('Solos left',fmt(O['Solos left'],0),`${fmt(O['Students'],0)} students`,'#52514e'),
  card('Done last 7 days',fmt(O['Done last 7 days'],0),`${fmt(O['Done last 30 days'],0)} in the last 30 days`,'#2a78d6'),card('Cancelled solo attempts',fmt(O['Cancelled'],0),`Cancel rate ${P(O['Cancel rate'])}`,'#d03b3b'),
  card('Incomplete / Unsat',fmt(O['Incomplete (I)'],0)+' / '+fmt(O['Unsat (U)'],0),'Attempts flown but not passed','#e6b422'),card('Finished all 17',fmt(O['All 17 done'],0),'Students with every solo passed','#173a63')].join('');
 // class progress
 const CL=S.classes;const ci=h=>S.clsH.indexOf(h);
 new Chart($('#soCls'),{type:'bar',data:{labels:CL.map(r=>r[1]),datasets:[{label:'Done',data:CL.map(r=>r[ci('Solos done')]),backgroundColor:'#0b6a0b',stack:'s'},{label:'Left',data:CL.map(r=>r[ci('Solos left')]),backgroundColor:'#e2e0d8',stack:'s'}]},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:10}},scales:{x:{stacked:true,beginAtZero:true,title:{display:true,text:'Solos'}},y:{stacked:true,grid:{display:false},ticks:{font:{weight:700,size:13}}}},plugins:{legend:{display:false}}},
  plugins:[{id:'scl',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 12px '+F0();ctx.textBaseline='middle';CL.forEach((r,j)=>{const b=ch.getDatasetMeta(1).data[j];const d=r[ci('Solos done')],t=d+r[ci('Solos left')];ctx.fillStyle='#0b0b0b';ctx.textAlign='right';ctx.fillText(d+' of '+t+'  ('+P(r[ci('% complete')])+')',b.x-8,b.y)});ctx.restore()}}]});
 // weekly
 const W=S.weekly||{cols:[],rows:[]};const sum=a=>a.reduce((x,y)=>x+(+y||0),0);
 new Chart($('#soWk'),{type:'bar',data:{labels:W.rows.map(r=>new Date(r[0]+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})),datasets:W.cols.map((c,i)=>({label:c,data:W.rows.map(r=>r[i+1]),backgroundColor:CC[c]||'#8a8a83',stack:'s'}))},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},title:{display:true,text:'Week ending'}},y:{stacked:true,beginAtZero:true,grace:'12%',title:{display:true,text:'Solos passed'}}},plugins:{legend:{display:false},tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>'Week ending '+fdate(W.rows[i[0].dataIndex][0])}}}},
  plugins:[{id:'swt',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 11px '+F0();ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.textBaseline='bottom';W.rows.forEach((r,j)=>{const t=sum(r.slice(1));if(!t)return;const y=Math.min(...ch.data.datasets.map((d,i)=>ch.getDatasetMeta(i).data[j].y));ctx.fillText(t,ch.getDatasetMeta(0).data[j].x,y-3)});ctx.restore()}}]});
 // pipeline: students done per mission
 const MS=S.miss||[];const DPM=S.donePerMission||{};const pc=Object.keys(DPM);
 new Chart($('#soPipe'),{type:'bar',data:{labels:MS,datasets:pc.map(c=>({label:c,data:DPM[c],backgroundColor:CC[c]||'#8a8a83',barPercentage:.9,categoryPercentage:.8}))},
  options:{interaction:{mode:'index',intersect:false},scales:{x:{grid:{display:false},title:{display:true,text:'Solo mission (syllabus order)'}},y:{beginAtZero:true,max:23,title:{display:true,text:'Students passed'}}},plugins:{legend:{display:false}}},
  plugins:[{id:'spl',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 10px '+F0();ctx.textAlign='center';ctx.textBaseline='bottom';ch.data.datasets.forEach((ds,i)=>ch.getDatasetMeta(i).data.forEach((b,j)=>{if(ds.data[j]>0){ctx.fillStyle=ds.backgroundColor;ctx.fillText(ds.data[j],b.x,b.y-2)}}));ctx.restore()}}]});
 // attempts by outcome
 const PM=S.perMission||[];
 new Chart($('#soAtt'),{type:'bar',data:{labels:PM.map(r=>r[0]),datasets:[['S','#0b6a0b',1],['I','#e6b422',2],['U','#d03b3b',3],['Cancelled','#a3a097',4]].map(([l,c,i])=>({label:l,data:PM.map(r=>r[i]),backgroundColor:c,stack:'s'}))},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:70}},interaction:{mode:'index',axis:'y',intersect:false},scales:{x:{stacked:true,beginAtZero:true,title:{display:true,text:'Attempts'}},y:{stacked:true,grid:{display:false},ticks:{autoSkip:false}}},plugins:{legend:{display:false},tooltip:{filter:i=>i.raw>0}}},
  plugins:[{id:'sat',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11px '+F0();ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';PM.forEach((r,j)=>{const t=r[1]+r[2]+r[3]+r[4];if(!t)return;const b=ch.getDatasetMeta(3).data[j];ctx.fillText(t+' · '+P(r[4]/t)+' cx',b.x+6,b.y)});ctx.restore()}}]});
 // groups
 const G=S.groups||[];
 new Chart($('#soGrp'),{type:'bar',data:{labels:G.map(g=>g.g),datasets:[{data:G.map(g=>g.n),backgroundColor:G.map(g=>gc(g.g)),barPercentage:.8}]},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:80}},scales:{x:{beginAtZero:true,title:{display:true,text:'Cancelled solos'}},y:{grid:{display:false},ticks:{autoSkip:false}}},plugins:{legend:{display:false}}},
  plugins:[{id:'sgr',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+F0();ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';ch.getDatasetMeta(0).data.forEach((b,j)=>ctx.fillText(G[j].n+'  ('+P(G[j].pct)+')',b.x+6,b.y));ctx.restore()}}]});
 const CX=(S.cnx||[]).slice(0,10);const cls=['CPA30','CPA29','CPA32'].filter(c=>CX.some(r=>r[c]>0));
 $('#soCxLbl').textContent=`${fmt(O['Cancelled'],0)} cancelled solo attempts against ${fmt(O['Graded S'],0)} passed`;
 new Chart($('#soRs'),{type:'bar',data:{labels:CX.map(r=>r.r),datasets:cls.map(c=>({label:c,data:CX.map(r=>r[c]),backgroundColor:CC[c],stack:'s'}))},
  options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:90}},interaction:{mode:'index',axis:'y',intersect:false},scales:{x:{stacked:true,beginAtZero:true},y:{stacked:true,grid:{display:false},ticks:{autoSkip:false,font:{size:11}}}},plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10}},tooltip:{filter:i=>i.raw>0}}},
  plugins:[{id:'srs',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11px '+F0();ctx.fillStyle='#0b0b0b';ctx.textBaseline='middle';CX.forEach((r,j)=>{const b=ch.getDatasetMeta(cls.length-1).data[j];ctx.fillText(r.tot+'  (cum '+P(r.cum)+')',b.x+6,b.y)});ctx.restore()}}]});
 // class summary table
 const cRows=[...CL.map(r=>({r,tot:false})),...(S.clsTot?[{r:S.clsTot,tot:true}]:[])];
 const prog=(p,w=120)=>`<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-block;width:${w}px;height:10px;background:#e2e0d8;border-radius:3px;overflow:hidden"><span style="display:block;height:100%;width:${Math.round((p||0)*100)}%;background:#0b6a0b"></span></span><b>${P(p)}</b></span>`;
 $('#soClsT').innerHTML='<thead><tr>'+['#','Class','Students','Solos done','Solos left','% complete','All 17 done','Done last 30d','Graded S','Incomplete','Unsat','Cancelled','Cancel rate','Top cancel reason'].map((h,i)=>`<th class="${i>1&&i<13&&i!==5?'n':''}">${h}</th>`).join('')+'</tr></thead><tbody>'+
  cRows.map(({r,tot})=>`<tr${tot?' style="border-top:2px solid #0b0b0b;font-weight:700"':''}><td>${tot?'':r[0]}</td><td>${tot?'<b>Total</b>':clsF(r[1])}</td>${[2,3,4].map(i=>`<td class="n">${fmt(r[i],0)}</td>`).join('')}<td>${prog(r[5])}</td>${[6,7,8,9,10,11].map(i=>`<td class="n">${fmt(r[i],0)}</td>`).join('')}<td class="n" style="color:${r[12]>0.5?'#b42318':'#0b0b0b'};font-weight:700">${P(r[12])}</td><td>${esc(r[13]||'')}</td></tr>`).join('')+'</tbody>';
 // student lists with class tabs
 const LS=S.lists||[];let curL=0;
 const mcell=v=>{const m={'✔T':['#6fbf6f','#fff','✔'],'✔':['#0b6a0b','#fff','✔'],'I':['#e6b422','#3d2c06','I'],'U':['#d03b3b','#fff','U'],'✖':['#a3a097','#fff','✖']}[v];return m?`<td class="mc" style="background:${m[0]};color:${m[1]}">${m[2]}</td>`:'<td class="mc" style="background:#f4f3ef"></td>'};
 const sinceF=v=>v==null||v===''?'<span style="color:#a3a097">–</span>':`<b style="color:${v>14?'#b42318':v>7?'#c77700':'#0b6a0b'}">${v}</b>`;
 const drawList=()=>{const L=LS[curL];if(!L)return;$('#soListHead').textContent=L.title;
  $('#soTabs').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===curL));
  $('#soList').innerHTML='<thead><tr>'+['Rank','Student','Solos done','Solos left','% complete','Done last 30d','Last solo (S)','Days since last solo','Next solo due','S','I','U','Cancelled','Last cancel reason'].map((h,i)=>`<th class="${[0,2,3,5,7,9,10,11,12].includes(i)?'n':''}">${h}</th>`).join('')+MS.map(m=>`<th class="mh"><span>${esc(m)}</span></th>`).join('')+'</tr></thead><tbody>'+
   L.rows.map(r=>`<tr><td class="n">${r.rank}</td><td><b>${esc(r.stu)}</b></td><td class="n"><b>${r.done}</b></td><td class="n">${r.left}</td><td>${prog(r.pct,46)}</td><td class="n">${r.d30}</td><td style="white-space:nowrap">${r.last?new Date(r.last+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'<span style="color:#a3a097">none yet</span>'}</td><td class="n">${sinceF(r.since)}</td><td><b>${esc(r.next||'')}</b></td><td class="n">${r.S}</td><td class="n">${r.I}</td><td class="n" style="${r.U>0?'color:#b42318;font-weight:700':''}">${r.U}</td><td class="n" style="${r.cx>=10?'color:#b42318;font-weight:700':''}">${r.cx}</td><td>${esc(r.lastCx||'')}</td>${r.m.map(mcell).join('')}</tr>`).join('')+'</tbody>'};
 $('#soTabs').innerHTML=LS.map((L,i)=>`<button class="sotab" data-i="${i}">${esc(L.title.split('—')[0].trim())}: ${esc(L.cls)}</button>`).join('');
 $('#soTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{curL=+b.dataset.i;drawList()});drawList();
 // cancellation table
 $('#soCxT').innerHTML='<thead><tr><th class="n">#</th><th>Cancellation reason</th><th>Root cause</th><th class="n">CPA30</th><th class="n">CPA29</th><th class="n">CPA32</th><th class="n">Total</th><th class="n">% of total</th><th class="n">Cumulative %</th></tr></thead><tbody>'+
  (S.cnx||[]).map((r,i)=>`<tr${i<3?' style="background:#fbe7e7"':''}><td class="n">${i+1}</td><td><b>${esc(r.r)}</b></td><td><span class="pill" style="background:${gc(r.g)}22;color:#0b0b0b"><span class="dot" style="background:${gc(r.g)}"></span>${esc(r.g||'')}</span></td><td class="n">${r.CPA30}</td><td class="n">${r.CPA29}</td><td class="n">${r.CPA32}</td><td class="n"><b>${r.tot}</b></td><td class="n">${P(r.pct)}</td><td class="n">${P(r.cum)}</td></tr>`).join('')+'</tbody>';
})();

// ---------------- SCHEDULING tab (Scheduling sheet) ----------------
(function(){const S=D.sched;if(!S||!S.dual){$('#scLede').textContent='The Scheduling sheet was not found in this workbook.';return}
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};const st=Object.fromEntries(S.settings||[]);
 const dw=d=>d?new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',year:'numeric'}):'';
 const G=S.glance||{};const P=v=>v==null?'–':Math.round(v*100)+'%';
 $('#scTitle').textContent='Scheduling plan';
 $('#scLede').innerHTML=`Built from the <b>Scheduling</b> sheet (data as of ${fdate(S.asOf)}). <b>Duals and sims:</b> ${dw(S.dualDate)} (tomorrow). <b>Solos:</b> ${dw(S.soloDate)} (booked 2 days out). Solos go oldest class first, most solos left first. Duals go currency rides first, then pre-solo duals, then students furthest behind plan.`;
 const card=(l,v,s,c)=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#scKpis').innerHTML=[card('Solos booked',G['Solos booked'],`Target ${G['Solo target']} a day · solo fleet use ${P(G['Solo fleet use'])}`,'#0b6a0b'),card('Solo-ready, not booked',G['Solo-ready not booked'],'No launch slot left before night','#d03b3b'),
  card('Dual / sim flights',G['Dual / sim flights'],`${G['Currency rides']} currency rides · dual fleet use ${P(G['Dual fleet use'])}`,'#2a78d6'),card('Due but not booked',G['Due but not booked'],'Students due a dual tomorrow with no slot','#b2481c'),
  card('IPs working tomorrow',G['IPs working tomorrow'],`Max ${st['Max flights per IP per day']||4} flights and ${st['Max IP duty day (hrs)']||10} hrs duty each`,'#173a63'),card('Aircraft',`${st['Aircraft for duals']??'–'} dual · ${st['Aircraft assigned to solos']??'–'} solo`,`${st['PA28 aircraft up now (Fleet_Status)']??'–'} PA28 up now · ${st['AATDs available for sims']??'–'} AATDs`,'#6250d6')].join('');
 // alerts
 const warn=S.solo.rows.filter(r=>/⚠|NOT booked/i.test(r.note||''));const needCur=S.solo.rows.filter(r=>/currency dual|pre-solo dual/i.test(r.note||''));
 const dualStu=new Set(S.dual.rows.map(r=>r.stu));const missing=needCur.filter(r=>!dualStu.has(r.stu));
 const items=[...warn.map(r=>`<b style="color:#8f1f1f">Fix before release:</b> ${esc(r.stu)} (${r.cls}, ${esc(r.m)} solo at ${r.launch}): ${esc(r.note)}.`),
  ...missing.filter(r=>!warn.includes(r)).map(r=>`<b style="color:#8f1f1f">Check:</b> ${esc(r.stu)} needs a dual tomorrow before the ${esc(r.m)} solo, but is not on tomorrow's dual list.`),
  needCur.length?`<b>${needCur.length} of ${S.solo.rows.length} solo students need a dual tomorrow first</b> (currency or pre-solo). Their solo only goes ahead if tomorrow's dual is flown.`:'',
  S.dualNot.rows.length?`<b>${S.dualNot.rows.length} students due to fly are not on tomorrow's dual schedule:</b> ${S.dualNot.rows.map(r=>esc(r.stu)).join(', ')}. Book them first thing the next day.`:'',
  S.soloNot.rows.length?`<b>${S.soloNot.rows.length} solo-ready students have no slot on ${dw(S.soloDate).split(',')[0]}:</b> no launch slot left before night. Add solo aircraft or book the next day.`:''].filter(Boolean);
 $('#scAlerts').innerHTML='<b style="font-size:14.5px">Before you publish the schedule</b><ul style="margin:6px 0 0 18px;padding:0">'+items.map(x=>`<li style="margin:4px 0">${x}</li>`).join('')+'</ul>';
 // gantt helper
 const tm=s=>{if(!s)return null;const [h,m]=s.split(':').map(Number);return h*60+m};const hh=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 const gantt=(el,rows,f,marks)=>{const ev=rows.map(r=>({r,...f(r)})).filter(e=>e.s!=null&&e.e!=null);if(!ev.length){el.innerHTML='';return}
  let t0=Math.floor(Math.min(...ev.map(e=>e.s),...marks.map(m=>m[0]))/60)*60,t1=Math.ceil(Math.max(...ev.map(e=>e.e),...marks.map(m=>m[0]))/60)*60;const sp=t1-t0,X=m=>((m-t0)/sp*100).toFixed(2)+'%';
  const lanes=[...new Set(ev.sort((a,b)=>a.s-b.s).map(e=>e.lane))];
  let h=`<div class="gscale"><div class="glab"></div><div class="gtrack">${Array.from({length:sp/60+1},(_,i)=>`<span style="left:${X(t0+i*60)}">${hh(t0+i*60)}</span>`).join('')}</div></div>`;
  h+=lanes.map(l=>`<div class="grow"><div class="glab">${esc(l)}</div><div class="gtrack">${Array.from({length:sp/60+1},(_,i)=>`<b class="ghr" style="left:${X(t0+i*60)}"></b>`).join('')}${marks.map(m=>`<b class="gmark" style="left:${X(m[0])}" title="${esc(m[1])}"></b>`).join('')}${ev.filter(e=>e.lane===l).map(e=>`<div class="gghost" style="left:${X(e.s)};width:calc(${X(e.e)} - ${X(e.s)});background:${e.c}26;border-color:${e.c}66" title="${esc(e.tip)}"></div>`).join('')}${ev.filter(e=>e.lane===l).map(e=>`<div class="gfly" style="left:${X(e.fs)};width:calc(${X(e.fe)} - ${X(e.fs)});background:${e.c}" title="${esc(e.tip)}"><span>${esc(e.lab)}</span></div>`).join('')}</div></div>`).join('');
  h+=`<div class="small" style="margin-top:4px">${marks.map(m=>`<span style="margin-right:14px">┆ ${esc(m[1])} ${hh(m[0])}</span>`).join('')}</div>`;el.innerHTML=h};
 // dual
 const dtype=r=>/^AATD/i.test(r.ac||'')?'Sim (AATD)':/Solo currency/i.test(r.why||'')?'Currency ride (solo in 2 days)':/solo-current/i.test(r.why||'')?'Currency ride (keep current)':/Pre-solo/i.test(r.why||'')?'Pre-solo dual':'Training (furthest behind)';
 const DC={'Currency ride (solo in 2 days)':'#2a78d6','Currency ride (keep current)':'#5ba3d9','Pre-solo dual':'#6250d6','Training (furthest behind)':'#d03b3b','Sim (AATD)':'#52514e'};
 $('#scDualH').textContent=(S.dual.title||'Dual & sim schedule').replace(/\s+\(tomorrow\)/,'').replace('DUAL & SIM SCHEDULE','Dual & sim schedule')+' (tomorrow)';
 $('#scDualSub').textContent=`${S.dual.rows.length} flights and sims`;$('#scDualNote').textContent=S.dual.note||'';
 const types=[...new Set(S.dual.rows.map(dtype))];$('#scDualLeg').innerHTML=Object.keys(DC).filter(k=>types.includes(k)).map(k=>`<span><i class="sw" style="background:${DC[k]}"></i>${k} (${S.dual.rows.filter(r=>dtype(r)===k).length})</span>`).join('');
 gantt($('#scDualG'),S.dual.rows,r=>({lane:r.ac,s:tm(r.brief),e:tm(r.deb),fs:tm(r.to),fe:tm(r.land),c:DC[dtype(r)],lab:r.stu.split(',')[0]+' · '+r.ip.split(',')[0],tip:`${r.to}-${r.land} ${r.stu} (${r.cls}) ${r.m} · IP ${r.ip} (${r.ps}) · ${r.why}`}),[[tm(st['Civil twilight start — dual day']),'Civil twilight'],[tm(st['Civil twilight end — dual day']),'Civil twilight end']].filter(m=>m[0]!=null));
 const ipF=(v,r)=>`${esc(v||'')} <span class="small" style="color:${r.ps==='S'?'#b2481c':'#6b6a63'}">(${r.ps==='S'?'secondary':'primary'})</span>`;
 const typeF=(v,r)=>{const t=dtype(r);return `<span class="pill" style="background:${DC[t]}22;color:#0b0b0b"><span class="dot" style="background:${DC[t]}"></span>${t}</span><div class="small">${esc(r.why||'')}</div>`};
 makeTable($('#scDualT'),[{k:'n',h:'#',n:1},{k:'brief',h:'Brief'},{k:'to',h:'Takeoff',f:v=>`<b>${v}</b>`},{k:'land',h:'Land'},{k:'deb',h:'Debrief ends'},{k:'ac',h:'Aircraft / AATD',f:v=>`<b>${esc(v)}</b>`},{k:'stu',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'cls',h:'Class',f:clsF},{k:'m',h:'Mission'},{k:'ip',h:'Instructor',f:ipF},{k:'why',h:'Type / why scheduled',f:typeF,sv:r=>dtype(r)}],()=>S.dual.rows);
 $('#scDualNotH').textContent=(S.dualNot.title||"Not on tomorrow's dual schedule")+` (${S.dualNot.rows.length})`;
 makeTable($('#scDualNotT'),[{k:'n',h:'#',n:1},{k:'stu',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'cls',h:'Class',f:clsF},{k:'behind',h:'Days behind',n:1},{k:'left',h:'Solos left',n:1},{k:'m',h:'Next mission'},{k:'ips',h:'Primary / secondary IP'},{k:'why',h:'Reason',f:v=>`<span style="color:#8f1f1f;font-weight:600">${esc(v||'')}</span>`}],()=>S.dualNot.rows);
 // solo
 $('#scSoloH').textContent=(S.solo.title||'Solo schedule').replace('SOLO SCHEDULE','Solo schedule').replace(/\s+\(booked 2 days out\)/,'')+' (booked 2 days out)';
 $('#scSoloSub').textContent=`${S.solo.rows.length} solos booked · target ${G['Solo target']}`;$('#scSoloNote').textContent=S.solo.note||'';
 const sb=+(st['Solo brief / release before launch (min)']||30);
 gantt($('#scSoloG'),S.solo.rows,r=>({lane:r.ac,s:tm(r.brief),e:tm(r.ret),fs:tm(r.launch),fe:tm(r.ret),c:CC[r.cls]||'#8a8a83',lab:r.stu.split(',')[0]+' · '+String(r.m).replace(/-Solo.*|-D\/Solo/,''),tip:`Launch ${r.launch}, return ${r.ret}: ${r.stu} (${r.cls}) ${r.m} · release IP ${r.ip} (${r.ps}) · ${r.note||''}`}),[[tm(st['Civil twilight start — solo day (first launch)']),'First launch (civil twilight)'],[tm(st['Night begins — solo day (all solos back)']),'Night begins (all solos back)']].filter(m=>m[0]!=null));
 const noteF=v=>{const s=v||'';const c=/⚠|NOT booked/i.test(s)?['#fbe7e7','#8f1f1f']:/Needs currency|pre-solo/i.test(s)?['#fff3dc','#7a4a00']:/Current/i.test(s)?['#e4f3e4','#0b6a0b']:['#efefec','#46463f'];return `<span class="pill" style="background:${c[0]};color:${c[1]};white-space:normal">${esc(s)}</span>`};
 makeTable($('#scSoloT'),[{k:'n',h:'#',n:1},{k:'brief',h:'Solo brief'},{k:'launch',h:'Launch',f:v=>`<b>${v}</b>`},{k:'ret',h:'Return'},{k:'ac',h:'Aircraft',f:v=>`<b>${esc(v)}</b>`},{k:'stu',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'cls',h:'Class',f:clsF},{k:'m',h:'Solo mission'},{k:'ip',h:'Release IP',f:ipF},{k:'left',h:'Solos left',n:1},{k:'note',h:'Currency / note',f:noteF}],()=>S.solo.rows);
 $('#scSoloNotH').textContent=(S.soloNot.title||'Solo-ready but not on the solo schedule')+` (${S.soloNot.rows.length})`;
 makeTable($('#scSoloNotT'),[{k:'n',h:'#',n:1},{k:'stu',h:'Student',f:v=>`<b>${esc(v)}</b>`},{k:'cls',h:'Class',f:clsF},{k:'behind',h:'Days behind',n:1},{k:'left',h:'Solos left',n:1},{k:'m',h:'Solo mission'},{k:'status',h:'Solo status'},{k:'why',h:'Reason not scheduled',f:v=>`<span style="color:#8f1f1f;font-weight:600">${esc(v||'')}</span>`}],()=>S.soloNot.rows);
 // IPs
 const mx=+(st['Max flights per IP per day']||4);
 $('#scIpSub').textContent=`${S.ips.filter(i=>i.tom==='Working').length} of ${S.ips.length} working tomorrow · ${S.ips.filter(i=>i.soloDay==='Working').length} on the solo day`;
 const wk=v=>`<span class="pill" style="background:${v==='Working'?'#e4f3e4':'#efefec'};color:${v==='Working'?'#0b6a0b':'#6b6a63'}">${esc(v||'')}</span>`;
 makeTable($('#scIpT'),[{k:'ip',h:'Instructor',f:v=>`<b>${esc(v)}</b>`},{k:'off',h:'Days off'},{k:'backup',h:'Backup (secondary) IP'},{k:'tom',h:'Tomorrow (duals)',f:wk},{k:'soloDay',h:'Solo day',f:wk},
  {k:'flights',h:'Flights tomorrow',f:(v,r)=>r.tom!=='Working'?'–':`<span style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-block;width:70px;height:9px;background:#e2e0d8;border-radius:3px;overflow:hidden"><span style="display:block;height:100%;width:${Math.min(100,v/mx*100)}%;background:${v>=mx?'#d03b3b':'#2a78d6'}"></span></span><b>${v} of ${mx}</b></span>`,sv:r=>r.flights},{k:'first',h:'First brief'},{k:'last',h:'Last debrief'}],()=>S.ips);
 // week
 const W=S.week.rows;
 $('#scWkT').innerHTML='<thead><tr><th>Date</th><th>Day</th><th class="n">IPs working</th><th>Civil twilight</th><th class="n">Solo capacity</th><th class="n">Solo target</th><th class="n">Dual capacity (IPs)</th><th class="n">Dual capacity (aircraft)</th><th class="n">Plan missions / day</th><th>Capacity check</th></tr></thead><tbody>'+
  W.map(r=>`<tr><td>${fdate(r.d)}</td><td><b>${esc(r.day)}</b></td><td class="n">${r.ips}</td><td>${r.tw0} to ${r.tw1}</td><td class="n">${r.soloCap}</td><td class="n">${r.soloT}</td><td class="n">${r.dualIP}</td><td class="n">${r.dualAC}</td><td class="n">${fmt(r.plan,1)}</td><td style="font-weight:700;color:${/✔/.test(r.check||'')?'#0b6a0b':'#b42318'}">${esc(r.check||'')}</td></tr>`).join('')+'</tbody>';
 // rules
 const skip=/latitude|longitude|UTC offset|Data as of|^Today$/i;
 $('#scRules').innerHTML=(S.settings||[]).filter(s=>!skip.test(s[0])).map(([k,v])=>`<div><span>${esc(k)}</span><b>${v==null?'–':/^\d{4}-\d\d-\d\d$/.test(String(v))?fdate(v):esc(String(v))}</b></div>`).join('');
})();

// ================= Scheduling tools: two-day planner (aircraft, solos, catch-up, instructors) =================
let __toolsDone=false;window.__initToolsOld=function(){if(__toolsDone)return;__toolsDone=true;
const S=D.sched;if(!S||!S.stu)return;
const tm=s=>{if(s==null||s==='')return null;const p=String(s).split(':').map(Number);return p[0]*60+(p[1]||0)};
const hm=m=>{m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const mil=m=>hm(m).replace(':','');
const hr=m=>String(Math.round(m/60*100)/100);
const st=k=>{const r=(S.settings||[]).find(x=>String(x[0]).startsWith(k));return r?r[1]:null};
const dayL=d=>d?new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',year:'numeric'}):'–';
const dayS=d=>d?new Date(d+'T00:00:00').toLocaleDateString('en-US',{weekday:'short',month:'numeric',day:'numeric'}):'–';
const md=d=>d?d.slice(5,7)+'/'+d.slice(8,10):'';
const ceil15=m=>Math.ceil(m/15)*15,floor15=m=>Math.floor(m/15)*15;
const sur=n=>String(n||'').split(',')[0];
const card=(l,v,s,c)=>`<div class="card kpi" style="border-left:4px solid ${c||'#0f2742'}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s||''}</div></div>`;
// ---- rules (Bjarki, 1 Dec) ----
let FLEET=+st('PA28 aircraft up now')||12,NAATD=+st('AATDs available')||2;
const PRE=+st('Dual brief')||30,SOLO_BRIEF=60,SOLO_DUR=240;let SOLO_MAX=16;
let DUTY=12*60,ACMAX=8*60,REST=12*60;
let CAP={0:2,15:1,30:2,45:1};
let NIGHT_END=tm(st('Night duals: last landing'))||22*60;const AT0=ceil15((tm(st('Earliest brief'))||360)+PRE);
const COMP_BAND=st('Double up companion missions for band')||'Catch Up';let COMP_BEH=+st('Companion double-up when days behind')||7;let BLOCK_ADD=30;
const DEFCFG={fleet:FLEET,aatd:NAATD,soloMax:SOLO_MAX,duty:DUTY/60,acMax:ACMAX/60,rest:REST/60,nightEnd:NIGHT_END,compBeh:COMP_BEH,blockAdd:BLOCK_ADD,cap0:2,cap15:1,cap30:2,cap45:1};
function applyCfg(){const c={...DEFCFG,...((typeof OV!=='undefined'&&OV.cfg)||{})};FLEET=+c.fleet;NAATD=+c.aatd;SOLO_MAX=+c.soloMax;DUTY=c.duty*60;ACMAX=c.acMax*60;REST=c.rest*60;NIGHT_END=+c.nightEnd;COMP_BEH=+c.compBeh;BLOCK_ADD=+c.blockAdd;CAP={0:+c.cap0,15:+c.cap15,30:+c.cap30,45:+c.cap45}}
const MS=S.msn||{};const blk=(m,fb)=>(MS[m]&&MS[m].blk)||fb;const isNight=m=>!!(MS[m]&&MS[m].night);
// ---- planning controls saved in this browser ----
const OVK='cathaySchedControls_v1';let OV=(()=>{try{return JSON.parse(localStorage.getItem(OVK))||{}}catch(e){return{}}})();
OV.soloOff=OV.soloOff||[];OV.cfg=OV.cfg||{};OV.daysOff=OV.daysOff||{};OV.ipOff=OV.ipOff||[];OV.ipOn=OV.ipOn||[];OV.night=OV.night||null;
const saveOV=()=>{try{localStorage.setItem(OVK,JSON.stringify(OV))}catch(e){}};
// night-capable: Phase III+ aircraft duals (FLT, SPIC, SPIN, DNt, IRT, T/Nt) and anything flagged Night; not solos, cross-countries, stage checks, upset or day-only events
const NIGHT_DEFAULT=m=>{const x=MS[m];if(!x||x.t!=='Aircraft')return false;if(x.night)return true;if(+String(m).split('.')[0]<3)return false;if(/Solo|Stg|GFT|T\/Day|XC|UPRC/i.test(m))return false;return/FLT|SPIC|SPIN|DNt|IRT|T\/Nt/i.test(m)};
const nightOK=m=>OV.night&&(m in OV.night)?!!OV.night[m]:NIGHT_DEFAULT(m);
const soloBlocked=(date,a,b)=>OV.soloOff.some(o=>date>=o.d1&&date<=o.d2&&a<(o.t2?tm(o.t2):1440)&&b>(o.t1?tm(o.t1):0));
const ipInfo={};(S.ips||[]).forEach(i=>ipInfo[i.ip]=i);
const leave=(S.leave||[]).map(l=>({ip:l[0],a:l[1],b:l[2]||l[1]}));
const D1={key:'d1',date:S.dualDate,tw0:tm(st('Civil twilight start — dual day')),tw1:tm(st('Civil twilight end — dual day')),ipDay:'tom'};
const D2={key:'d2',date:S.soloDate,tw0:tm(st('Civil twilight start — solo day')),tw1:tm(st('Night begins — solo day')),ipDay:'soloDay'};
const ipOn=(p,day)=>{if(OV.ipOff.some(o=>o.ip===p&&day.date>=o.a&&day.date<=o.b))return false;if(OV.ipOn.some(o=>o.ip===p&&o.d===day.date))return true;if(OV.daysOff&&OV.daysOff[p]){const wd=new Date(day.date+'T00:00:00').toLocaleDateString('en-US',{weekday:'short'});return!OV.daysOff[p].includes(wd)&&!leave.some(l=>l.ip===p&&day.date>=l.a&&day.date<=l.b)}const i=ipInfo[p];if(!i||i[day.ipDay]==='OFF')return false;return!leave.some(l=>l.ip===p&&day.date>=l.a&&day.date<=l.b)};
const inGS=(s,date)=>{if(!s.arr)return false;const d=new Date(s.arr+'T00:00:00');d.setDate(d.getDate()+21);return date<d.toISOString().slice(0,10)};
const STU=S.stu;const ipsOf=s=>[s.p,s.s].filter(Boolean);
const catchPts=s=>Math.max(-20,Math.min(120,s.behind||0));
const CLSORD=[...new Set(S.stu.map(s=>s.cls))].map(c=>({c,a:S.stu.filter(s=>s.cls===c&&s.arr).map(s=>s.arr).sort()[0]||'9999'})).sort((a,b)=>a.a.localeCompare(b.a)).map(x=>x.c);
const clsB=s=>Math.max(0,CLSORD.length-1-CLSORD.indexOf(s.cls))*400;

// ---- job builders ----
function jobFor(s,kind,m,dur,why,pri,m2,dur2){const sim=kind==='aatd';const night=isNight(m)||(m2&&isNight(m2));const nok=kind==='dual'&&nightOK(m)&&(!m2||nightOK(m2));
 return{stu:s.stu,cls:s.cls,kind,m,m2:m2||'',dur:dur+(dur2||0),ips:ipsOf(s),why,pri,night,nok,behind:s.behind,band:s.band,s0:s}}
// Aircraft block rule (Bjarki, 1 Dec): actual mission time + 30 minutes
const acBlk=m=>m+BLOCK_ADD;
function dualJobs(s,n,t,b,n2,t2,b2,solo2,why,pri){const kind=t==='Sim'?'aatd':t==='Aircraft'?'dual':null;if(!kind)return[];
 const behindEnough=s.band===COMP_BAND||s.behind>=COMP_BEH;const noChk=m=>!/Stg|GFT|Check|CK\b|Oral/i.test(m||'');
 const comp=!solo2&&n2&&t2===t&&behindEnough&&((MS[n]&&MS[n].comp)||(noChk(n)&&noChk(n2)));
 const B=(m,x)=>{const v=x||blk(m,105);return kind==='dual'?acBlk(v):v};const F=(m,x)=>x||blk(m,105);
 const one=jobFor(s,kind,n,B(n,b),why,pri);one.fly=F(n,b);
 if(comp){const two=jobFor(s,kind,n,B(n,b),'Companion: '+why,pri+50,n2,B(n2,b2));two.fly=F(n,b)+F(n2,b2);two.alt=one;return[two]}
 return[one]}
const curMission=s=>s.curM||(s.n2&&!s.solo2&&s.t2==='Aircraft'?s.n2:null);
const noCurMission=[];
function curPair(s,day,J,SO,pri){const cm=curMission(s);if(!cm){noCurMission.push(s);return}
 const j=jobFor(s,'dual',cm,acBlk(blk(cm,90)),`Currency flight before solo ${s.n1}: schedule ${cm}`,1000+catchPts(s));j.cur=true;j.fly=blk(cm,90);J.push(j);
 SO.push({...jobFor(s,'solo',s.n1,SOLO_DUR,`Solo after currency flight ${cm} the same day`,(pri||900)+catchPts(s)),needCur:true})}
const nextDual=(s,n,t,b,n2,t2,b2,solo2,J)=>J.push(...dualJobs(s,n,t,b,n2,t2,b2,solo2,solo2?'Pre-solo dual (solo '+n2+' next)':(s.band||'Next mission'),(solo2?950:200)+catchPts(s)+(s.band===COMP_BAND?100:0)).map(j=>{if(solo2)j.presolo=true;return j}));
const plusSim=(s,n,t,n2,t2,b2,solo2,J)=>{if(t==='Aircraft'&&t2==='Sim'&&n2&&!solo2&&(s.band===COMP_BAND||s.behind>=COMP_BEH)){const k=jobFor(s,'aatd',n2,b2||blk(n2,105),'Catch-up: AATD after the flight the same day',0);k.afterAc=true;J.push(k)}};
const OLD=CLSORD.find(c=>S.stu.some(s=>s.cls===c&&!inGS(s,D1.date)));
// Solo bid sheet is built 2 days out (solo date). Pick the solo list first, then make sure every student on it is current:
// their currency / pre-solo dual goes on the dual bid sheet for the day before, as the top priority.
const SOLO_RANK=STU.filter(s=>s.n1&&!inGS(s,D2.date)&&!s.offS&&(s.solo1||s.solo2)).map(s=>({s,need:s.solo1?!s.cur:true,m:s.solo1?s.n1:s.n2,rank:(s.cls===OLD?1e4:0)+catchPts(s)})).sort((a,b)=>b.rank-a.rank);
let TOP=new Set();function computeTop(){TOP=new Set(SOLO_RANK.filter(c=>!c.need||!STU.find(x=>x.stu===c.s.stu).offD).slice(0,SOLO_MAX).map(c=>c.s.stu))}
function tierPri(j){const s=j.s0,old=s.cls===OLD,b=catchPts(s);if(j.booked)return 5000+b;
 if(j.kind==='solo')return old?3000+b:500+b;          // oldest-class solos first; newer classes fill in
 if(j.forSolo)return 3200+b;                          // currency / pre-solo dual for a student on the solo bid sheet
 if(j.cur)return 1000+b*15;                           // other currency flights are course missions: catch-up
 if(j.presolo&&old)return 2900+b;
 return 1000+b*15+(j.m2?60:0)+(j.afterAc?-5:0)}       // catch-up: furthest behind first
function fin(o){o.J.concat(o.SO).forEach(j=>{j.pri=tierPri(j);if(j.alt)j.alt.pri=j.pri});return o}
function curJob(s,forDay){const cm=curMission(s);if(!cm){noCurMission.push(s);return null}
 const j=jobFor(s,'dual',cm,acBlk(blk(cm,90)),`Currency flight for solo ${s.n1}${forDay?' on '+dayS(forDay):''}: schedule ${cm}`,0);j.cur=true;j.fly=blk(cm,90);return j}
function bookedSolos(day){return((S.plan||{})[day.date]||[]).map(r=>{const s0=STU.find(x=>x.stu===r.stu)||{stu:r.stu,cls:r.cls,behind:0,p:r.ip,s:null};const j=jobFor(s0,'solo',r.m,SOLO_DUR,'Booked solo (solo bid sheet built 2 days ago)',0);j.booked=true;j.ip=r.ip;j.was=r.ac;return j})}
function day1Jobs(){const J=[],SO=bookedSolos(D1);
 STU.forEach(s=>{if(s.offD||inGS(s,D1.date)||!s.n1)return;
  if(s.solo1){if(!s.cur){const j=curJob(s,TOP.has(s.stu)?D2.date:null);if(j){j.forSolo=TOP.has(s.stu);J.push(j)}}return}
  const before=J.length;nextDual(s,s.n1,s.t1,s.b1,s.n2,s.t2,s.b2,s.solo2,J);if(s.solo2&&TOP.has(s.stu))J.slice(before).forEach(j=>{j.forSolo=true;j.why='Pre-solo dual for solo '+s.n2+' on '+dayS(D2.date);if(j.alt){j.alt.forSolo=true}});
  plusSim(s,s.n1,s.t1,s.n2,s.t2,s.b2,s.solo2,J)});
 return fin({J,SO})}
function day2Jobs(P1){const J=[],SO=[];const did={};P1.items.forEach(x=>{(did[x.stu]=did[x.stu]||[]).push(x)});
 STU.forEach(s=>{if(s.offS||inGS(s,D2.date)||!s.n1)return;const d=(did[s.stu]||[]).filter(x=>!x.booked);const curDone=d.some(x=>x.cur);const flew=d.find(x=>!x.cur&&x.kind==='dual');
  if(s.solo1){if(s.cur||curDone)SO.push({...jobFor(s,'solo',s.n1,SOLO_DUR,curDone?'Current: currency flight '+md(D1.date):'Solo (current)',0)});else{const j=curJob(s,null);if(j)J.push(j)}return}
  if(flew){if(flew.m2)return;if(s.solo2)SO.push({...jobFor(s,'solo',s.n2,SOLO_DUR,'Pre-solo dual flown '+md(D1.date),0)});else if(s.n2)nextDual(s,s.n2,s.t2,s.b2,null,null,null,false,J);return}
  if(d.some(x=>!x.booked))return;
  nextDual(s,s.n1,s.t1,s.b1,s.n2,s.t2,s.b2,s.solo2,J);plusSim(s,s.n1,s.t1,s.n2,s.t2,s.b2,s.solo2,J)});
 return fin({J,SO})}

// ---- one-day planner ----
function planDay(day,J,SO,prevEnd,ANY){const allOn=(S.ips||[]).map(i=>i.ip).filter(p=>ipOn(p,day));const cands=j=>ANY?j.ips.concat(allOn.filter(p=>!j.ips.includes(p))):j.ips;
 const T0=ceil15(day.tw0),TE=floor15(day.tw1),TN=ceil15(day.tw1);
 const solos=SO.sort((a,b)=>b.pri-a.pri);
 function run(K,SL,RND){const shift={};if(RND&&RND()<0.6)allOn.forEach(p=>{if(RND()<0.3)shift[p]=ceil15(Math.max(day.tw0,NIGHT_END-DUTY)+RND()*120)});
  const lanes=Array.from({length:K},(_,i)=>({name:'PA28-181 '+(i+1),free:T0,items:[],pref:i<SL?'solo':'dual'}));
  const ip={},launch={},sb={},done=new Set();let acMin=0;
  const ipOK=(p,b,e,ac)=>{if(!ipOn(p,day))return false;if(shift[p]&&b<shift[p])return false;const I=ip[p]||{iv:[],ac:0};if(I.ac+ac>ACMAX)return false;if(I.iv.some(([x,y])=>b<y&&e>x))return false;
   const lo=Math.min(b,...I.iv.map(z=>z[0])),hi=Math.max(e,...I.iv.map(z=>z[1]));if(hi-lo>DUTY)return false;if(prevEnd&&prevEnd[p]!=null&&b<prevEnd[p]+REST-1440)return false;return true};
  const add=(p,b,e,ac)=>{const I=ip[p]=ip[p]||{iv:[],ac:0};I.iv.push([b,e]);I.ac+=ac};
  const stuOK=(j,b,e)=>!(sb[j.stu]||[]).some(([x,y])=>b<y&&e>x)&&!(sb[j.stu]||[]).some(q=>q.ac&&j.kind!=='aatd');
  const order=L=>{L=L.slice().sort((a,b)=>b.pri-a.pri);if(RND)for(let i=L.length-1;i>0;i--)if(RND()<0.3){const k=Math.max(0,i-1-Math.floor(RND()*4));[L[i],L[k]]=[L[k],L[i]]}return L};
  const DJ=order(J.filter(j=>j.kind==='dual')),AJ=order(J.filter(j=>j.kind==='aatd'));
  const used=new Set();let pendBooked=new Set();const acDone={},curEnd={};let nSolo=0;const stuOK2=(j,b,e)=>!(sb[j.stu]||[]).some(([x,y])=>b<y&&e>x);
  const tryDual=(t)=>{for(const j0 of DJ){if(used.has(j0.stu+'|'+j0.m)||acDone[j0.stu]||curEnd[j0.stu]!=null||pendBooked.has(j0.stu))continue;for(const j of [j0,j0.alt].filter(Boolean)){const e=t+j.dur;
     if(j.night?(t<TN-60||e>NIGHT_END):(e>(j.nok?NIGHT_END:TE)))continue;if(!stuOK(j,t-PRE,e))continue;const p=cands(j).find(p=>ipOK(p,t-PRE,e,j.fly||j.dur));if(p)return{j,j0,ip:p}}}return null};
  const trySolo=t=>{if(nSolo>=SOLO_MAX||t+SOLO_DUR>TE||(launch[t]||0)>=CAP[t%60]||soloBlocked(day.date,t,t+SOLO_DUR))return null;for(const j of solos)if(!used.has(j.stu+'|'+j.m)&&!acDone[j.stu]&&(!j.needCur||(curEnd[j.stu]!=null&&curEnd[j.stu]<=t-SOLO_BRIEF))&&stuOK2(j,t-SOLO_BRIEF,t+SOLO_DUR))return{j,j0:j,ip:j.booked?j.ip:([j.s0.p,j.s0.s].find(p=>p&&ipOn(p,day))||j.s0.p||'')};return null};
  let guard=0;while(guard++<8000){const open=lanes.filter(l=>l.free<NIGHT_END);if(!open.length)break;const l=open.sort((a,b)=>a.free-b.free||(a.pref==='solo'?-1:1))[0];const t=l.free;
   pendBooked=new Set(solos.filter(j=>j.booked&&!used.has(j.stu+'|'+j.m)).map(j=>j.stu));const bookedLeft=pendBooked.size>0;let h=(bookedLeft&&trySolo(t))||(l.pref==='solo'?(trySolo(t)||tryDual(t)):(tryDual(t)||trySolo(t)));
   if(h){const j=h.j,solo=j.kind==='solo';const x={...j,ip:h.ip,s:t,e:t+j.dur,b:t-(solo?SOLO_BRIEF:PRE),lane:l.name,role:solo?'Release':h.ip===j.ips[0]?'Primary':h.ip===j.ips[1]?'Secondary':'Other IP'};delete x.alt;
    l.items.push(x);l.free=x.e;used.add(h.j0.stu+'|'+h.j0.m);if(j.cur)curEnd[j.stu]=x.e;else if(!j.booked)acDone[j.stu]=1;(sb[j.stu]=sb[j.stu]||[]).push([x.b,x.e]);acMin+=j.dur;if(solo){launch[t]=(launch[t]||0)+1;nSolo++}else add(h.ip,x.b,x.e,j.fly||j.dur)}
   else l.free=t+15}
  const al=Array.from({length:NAATD},(_,i)=>({name:'AATD '+(i+1),free:AT0,items:[]}));
  guard=0;while(guard++<8000){const open=al.filter(l=>l.free<NIGHT_END);if(!open.length)break;const l=open.sort((a,b)=>a.free-b.free)[0];const t=l.free;let h=null;
   for(const j0 of AJ){if(used.has(j0.stu+'|'+j0.m))continue;if(j0.afterAc){const ac=lanes.flatMap(l=>l.items).find(q=>q.stu===j0.stu);if(!ac||t-PRE<ac.e)continue}for(const j of [j0,j0.alt].filter(Boolean)){const e=t+j.dur;if(e>NIGHT_END||!(!(sb[j.stu]||[]).some(([x,y])=>t-PRE<y&&e>x)))continue;const p=cands(j).find(p=>ipOK(p,t-PRE,e,0));if(p){h={j,j0,ip:p};break}}if(h)break}
   if(h){const j=h.j;const x={...j,ip:h.ip,s:t,e:t+j.dur,b:t-PRE,lane:l.name,role:h.ip===j.ips[0]?'Primary':h.ip===j.ips[1]?'Secondary':'Other IP'};delete x.alt;l.items.push(x);l.free=x.e;used.add(h.j0.stu+'|'+h.j0.m);(sb[j.stu]=sb[j.stu]||[]).push([x.b,x.e]);add(h.ip,x.b,x.e,0)}else l.free=t+15}
  const items=lanes.concat(al).flatMap(l=>l.items);
  const pri=items.reduce((s,x)=>s+x.pri,0);const ipSpan=Object.values(ip).reduce((s,I)=>s+(Math.max(...I.iv.map(z=>z[1]))-Math.min(...I.iv.map(z=>z[0]))),0);
  const gaps=lanes.reduce((s,l)=>s+l.items.reduce((g,q,i)=>g+(i?q.s-l.items[i-1].e:0),0),0);
  return{lanes,al,items,ip,score:acMin*1000+pri*20-gaps*5-ipSpan*0.5-lanes.filter(l=>l.items.length).length*300,acMin,T0,TE,TN}}
 let P=null;for(let K=FLEET;K>=Math.max(1,FLEET-6);K--)for(let SL=0;SL<=K;SL+=2){const r=run(K,SL);if(!P||r.score>P.score)P=r}
 let seed=20261201;const RND=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 for(let k=0;k<120;k++){const K=Math.min(FLEET,Math.max(1,P.lanes.length+Math.floor(RND()*3)-1));const r=run(K,Math.floor(RND()*(K+1)),RND);if(r.score>P.score)P=r}
 while(P.lanes.length<FLEET)P.lanes.push({name:'PA28-181 '+(P.lanes.length+1),items:[]});
 const placed=new Set(P.items.map(x=>x.stu+'|'+(x.kind==='solo'?'S':'D')+x.m));
 P.un=J.filter(j=>!placed.has(j.stu+'|D'+j.m));const nS=P.items.filter(i=>i.kind==='solo').length;P.soloOver=solos.filter(j=>!placed.has(j.stu+'|S'+j.m)).map(j=>({...j,full:nS>=SOLO_MAX}));P.day=day;P.J=J;P.SO=SO;return P}
function buildPlans(ANY){const j1=day1Jobs();const a=planDay(D1,j1.J,j1.SO,null,ANY);const e1={};Object.entries(a.ip).forEach(([p,I])=>e1[p]=Math.max(...I.iv.map(z=>z[1])));const j2=day2Jobs(a);const b=planDay(D2,j2.J,j2.SO,e1,ANY);return{d1:a,d2:b,end1:e1}}
let PLANS,P1,P2,end1,ALT=null;function replan(){applyCfg();computeTop();PLANS=buildPlans(false);P1=PLANS.d1;P2=PLANS.d2;end1=PLANS.end1;ALT=null}replan();
const fmtStu=x=>x.cls+' '+x.stu;
const ipRows=P=>(S.ips||[]).map(i=>{const I=P.ip[i.ip];const on=ipOn(i.ip,P.day);if(!I)return{ip:i.ip,on,n:0};const b=Math.min(...I.iv.map(z=>z[0])),e=Math.max(...I.iv.map(z=>z[1]));
 const ev=P.items.filter(x=>x.ip===i.ip&&x.kind!=='solo');return{ip:i.ip,on,n:ev.length,b,e,duty:e-b,ac:I.ac,sim:ev.filter(x=>x.kind==='aatd').reduce((s,x)=>s+x.dur,0)}});
const ipTable=(P,prev)=>'<thead><tr><th>Instructor</th><th>Status</th><th class="n">Events</th><th>Duty (first brief to last landing)</th><th class="n">Duty h (max 12)</th><th class="n">Aircraft h (max 8)</th><th class="n">AATD h</th><th>Rest before</th></tr></thead><tbody>'+ipRows(P).map(r=>`<tr><td><b>${esc(r.ip)}</b></td><td>${r.on?(r.n?'Working':'<span style="color:#d06a12">Available, no flights</span>'):'<span style="color:#8a8a83">Off</span>'}</td><td class="n">${r.n||''}</td><td>${r.n?hm(r.b)+' - '+hm(r.e):''}</td><td class="n">${r.n?hr(r.duty):''}</td><td class="n" style="${r.ac>=ACMAX?'color:#d03b3b;font-weight:700':''}">${r.n?hr(r.ac):''}</td><td class="n">${r.sim?hr(r.sim):''}</td><td>${prev&&prev[r.ip]!=null&&r.n?hr(r.b+1440-prev[r.ip])+' h':''}</td></tr>`).join('')+'</tbody>';

// ---------- 1. DUAL BID SHEET ----------
let bdDay='d1';
function drawDual(){const P=PLANS[bdDay],day=P.day;
 const all=P.items.filter(x=>x.kind!=='solo').sort((a,b)=>a.b-b.b);
 const by={};all.forEach(r=>(by[r.ip]=by[r.ip]||[]).push(r));
 const ips=(S.ips||[]).slice();const isOff=i=>!ipOn(i.ip,day);
 const ord=ips.map(i=>({...i,n:(by[i.ip]||[]).length,first:(by[i.ip]||[])[0]?by[i.ip][0].b:9999})).sort((a,b)=>isOff(a)-isOff(b)||(b.n>0)-(a.n>0)||a.first-b.first||a.ip.localeCompare(b.ip));
 $('#bdTitle').textContent='Dual & AATD bid sheet · '+dayL(day.date);
 $('#bdLede').innerHTML=`<span class="noprint">${['d1','d2'].map(k=>`<button class="sotab ${k===bdDay?'on':''}" data-bd="${k}">${esc(dayS(PLANS[k].day.date))}</button>`).join(' ')}</span><br>One block per instructor, like the DVT Team bid sheet. Built from every Cathay student's next missions (Sched_Calc), in this order: 1) <b>keep the aircraft full</b>, 2) <b>currency flights and solos</b> (${OLD} first), 3) <b>students furthest behind their timeline</b>, with companion missions and a same-day AATD for students 7+ days behind, 4) <b>newer-class solos</b> where they still fit; then instructor workload. Companion missions are paired in one block (Student 2 / Mission 2) for students in ${esc(COMP_BAND)} or ${COMP_BEH}+ days behind. Instructors: primary first, secondary when the primary has no time; max 12 h duty, 8 h aircraft time (AATDs and briefs can be outside it), 12 h rest between duty days, days off and leave respected. Night missions and AATDs can run until ${hm(NIGHT_END)}. Start time = brief start in 15-minute blocks, ${PRE}-minute pre-brief, no post-brief. Aircraft blocks: actual mission time plus 30 minutes.`;
 $('#bdLede').querySelectorAll('[data-bd]').forEach(b=>b.onclick=()=>{bdDay=b.dataset.bd;drawDual()});
 const un=P.un.filter(j=>j.kind!=='solo');const nCur=all.filter(x=>x.cur||x.presolo).length;const comp=all.filter(x=>x.m2).length;
 $('#bdKpis').innerHTML=[card('Bids on the sheet',all.length,`${all.filter(r=>r.kind==='dual').length} aircraft · ${all.filter(r=>r.kind==='aatd').length} AATD · ${all.filter(r=>r.night||r.e>day.tw1).length} after dark`,'#1f6fd1'),card('Currency / pre-solo duals',nCur,'Priority so students can solo','#d06a12'),card('Companion missions',comp,'Two missions in one block','#1f6fd1'),card('With primary instructor',all.filter(x=>x.role==='Primary').length,`${all.filter(x=>x.role==='Secondary').length} with the secondary`,'#1f6fd1'),card('Mission hours',hr(all.reduce((s,r)=>s+r.e-r.s,0)),'Aircraft + AATD','#1f6fd1'),card('Due, not on the sheet',un.length,un.length?'Listed below':'Everyone is booked',un.length?'#d03b3b':'#0f8a4a')].join('');
 const W=[130,54,50,62,50,58,215,150,150,95,80,80,62,72,300];
 const H=['Instructor','Start Time','Pre-Brief','Mission Duration','Post-Brief','End Time','Student 1','Mission 1','Student 2','Mission 2','Observer 1','Observer 2','DAY or NIGHT','Resource','Notes'];
 const GRAY=new Set([2,3,4,6,8]);
 let h='<colgroup>'+W.map(w=>`<col style="width:${w}px">`).join('')+'</colgroup>';
 const head=()=>`<tr><td colspan="15" class="team">DVT Cathay · ${esc(dayS(day.date))}</td></tr><tr>${H.map((x,i)=>`<td class="hd b${i===6?'" style="font-size:12px':''}">${x}</td>`).join('')}</tr>`;
 ord.forEach((ip,k)=>{if(k%2===0)h+=head();const L=by[ip.ip]||[];const R=Math.max(8,L.length+3);const off=isOff(ip);
  for(let i=0;i<R;i++){const r=L[i];
   const first=i===4?`<td class="nm">${esc(ip.ip)}</td>`:i===6?`<td class="tb">Time Block</td>`:i===7?`<td class="c" style="font-size:11px">${esc(ip.off||'')}${off?' · <b style="color:#d03b3b">OFF</b>':''}</td>`:i===8&&ip.backup?`<td class="c" style="font-size:10.5px;color:#666">Backup: ${esc(sur(ip.backup))}</td>`:'<td></td>';
   const c=r?[mil(r.b),hr(r.s-r.b),hr(r.e-r.s),'0',hm(r.e),esc(fmtStu(r)),(r.cur?'<b style="color:#d06a12">':'')+esc(r.m)+(r.cur?'</b>':''),r.m2?esc(fmtStu(r)):'',esc(r.m2||''),'','',(r.night||r.e>day.tw1)?'NIGHT':'DAY',r.kind==='aatd'?'AATD':'PA28-181',(r.cur?`<b style="color:#d06a12">Currency flight: schedule INTG ${esc(r.m)}${r.forSolo?' so the student is current for solo '+esc(r.s0.n1)+' on '+esc(dayS(D2.date)):''}</b> · `:r.presolo?`<b style="color:#d06a12">Pre-solo dual${r.forSolo?' for solo on '+esc(dayS(D2.date)):''}</b> · `:'')+(r.m2?'<b>Companion</b> · ':'')+(r.role==='Secondary'?'<b>Secondary IP</b> · ':'')+esc(`${r.lane} · takeoff ${hm(r.s)} · ${Math.round(r.behind)} days behind`)]:['','','','','','','','','','','','','','',i===0&&off?'Off on '+esc(dayS(day.date)):''];
   h+=`<tr class="bdblk${off?' off':''}">${first}${c.map((v,j)=>`<td class="${GRAY.has(j+1)?'gy ':''}${[0,1,2,3,4,11,12].includes(j)?'c':''}" title="${String(v).replace(/<[^>]+>/g,'')}">${v}</td>`).join('')}</tr>`}
  h+=`<tr class="sep"><td colspan="15"></td></tr>`});
 $('#bdSheet').innerHTML=h;
 $('#bdNotSub').textContent=un.length?`${un.length} students with a dual or AATD due that do not fit (instructor limits, no primary or secondary time, or no aircraft time).`:'Everyone due is on the sheet.';
 $('#bdNot').innerHTML='<thead><tr><th>Student</th><th>Class</th><th>Mission</th><th>Primary / secondary IP</th><th class="n">Hours</th><th class="n">Days behind</th><th>Why due</th></tr></thead><tbody>'+(un.length?un.sort((a,b)=>b.pri-a.pri).map(r=>`<tr><td><b>${esc(r.stu)}</b></td><td>${r.cls}</td><td>${esc(r.m+(r.m2?' + '+r.m2:''))}</td><td>${esc(r.ips.join(' / '))}</td><td class="n">${hr(r.dur)}</td><td class="n">${Math.round(r.behind)}</td><td>${esc(r.why)}</td></tr>`).join(''):'<tr><td colspan="7" class="small">None</td></tr>')+'</tbody>';
 $('#bdIP').innerHTML=ipTable(P,bdDay==='d2'?end1:null);
 $('#bdFoot').textContent=`Aircraft ${hm(P.T0)}-${hm(P.TE)} for day missions; night missions after ${hm(P.TN)} until ${hm(NIGHT_END)}; AATD ${hm(AT0)}-${hm(NIGHT_END)}. Students fly at most one aircraft event a day (a companion block counts as one) plus an AATD. Data as of ${fdate(S.asOf)}.`;
}
drawDual();

// ---------- 2. SOLO BID SHEET ----------
let bsDay='d2';
function drawSolo(){const P=PLANS[bsDay],day=P.day;
 const rows=P.items.filter(x=>x.kind==='solo').sort((a,b)=>a.s-b.s||a.lane.localeCompare(b.lane,undefined,{numeric:true}));
 const isXC=r=>/SoloXC/i.test(r.m),isDS=r=>/D\/Solo/i.test(r.m),isN=r=>/SoloN|night/i.test(r.m);
 const xc=rows.filter(isXC),loc=rows.filter(r=>!isXC(r)&&!isDS(r)&&!isN(r)),ds=rows.filter(isDS),nt=rows.filter(isN);
 const main=xc.concat(loc).sort((a,b)=>a.s-b.s);
 $('#bsTitle').textContent='Solo bid sheet · '+dayL(day.date);
 $('#bsLede').innerHTML=`Built <b>two days out</b>: today's plan is the solo bid sheet for <b>${esc(dayL(day.date))}</b>. At most <b>${SOLO_MAX} Cathay solos a day, one per student</b>, ${esc(OLD)} first, then furthest behind. Every student on this sheet is current for the solo: they are current already, or their <b>currency flight</b> (a named course mission) or <b>pre-solo dual</b> is booked on the ${esc(dayS(D1.date))} dual bid sheet as the top priority. Column H shows that flight. 1-hour brief, 4-hour aircraft block, dispatched 2 at :00, 1 at :15, 2 at :30, 1 at :45. Column C is the primary instructor.`;
 const stop=OV.soloOff.filter(o=>day.date>=o.d1&&day.date<=o.d2);const inSO=new Set(P.SO.map(s=>s.stu));const missed=SOLO_RANK.filter(c=>TOP.has(c.s.stu)&&!inSO.has(c.s.stu)).map(c=>({stu:c.s.stu,cls:c.s.cls,m:c.m,behind:c.s.behind,s0:c.s,whyNot:c.s.offD?'Off on the dual day: currency / pre-solo dual not possible':'Currency / pre-solo dual did not fit on '+dayS(D1.date)+' (instructor time)'}));const notOn=missed.concat(P.soloOver.map(s=>({...s,whyNot:stop.length&&!s.full?`Solos stopped (${stop.map(o=>(o.why||'')+(o.t1||o.t2?' '+(o.t1||'00:00')+'-'+(o.t2||'23:59'):' all day')).join(', ')}): aircraft used for duals`:s.full?`Over the ${SOLO_MAX}-solo limit: next day`:s.needCur?'Currency flight did not fit early enough for a solo launch':'No launch slot / aircraft time in daylight'})));
 const needDual=STU.filter(s=>!inGS(s,day.date)&&((s.solo1&&!s.cur&&!P1.items.some(x=>x.stu===s.stu&&x.cur))||(!s.solo1&&s.solo2&&bsDay==='d1')));
 $('#bsKpis').innerHTML=[card('Solos on the sheet',`${rows.length} of ${SOLO_MAX}`,'One per student','#0f8a4a'),card('Solo cross-countries',xc.length,'Gray rows','#0f8a4a'),card('Local solos',loc.length,'2.21 / 2.24 / 2.27','#0f8a4a'),card('Dual solos (D/Solo)',ds.length,'Purple rows','#b040c8'),card('Made current on '+dayS(D1.date),rows.filter(r=>P1.items.some(x=>x.stu===r.stu&&x.kind==='dual'&&(x.cur||x.presolo))).length,`Currency or pre-solo dual on the ${dayS(D1.date)} dual bid sheet; the rest are already current`,'#d06a12'),card('Ready, not on this sheet',notOn.length,notOn.length?'Listed below':'None','#d03b3b')].join('');
 const W=[32,70,235,190,120,36,56,92,104,420,110];const L='ABCDEFGHIJ'.split('');
 const R=cells=>`<tr><td class="rh"></td>${cells}</tr>`;const td=(v,c,x)=>`<td class="${c||''}"${x||''}>${v??''}</td>`;
 let h='<colgroup>'+W.map(w=>`<col style="width:${w}px">`).join('')+'</colgroup>'+'<tr><td class="ch"></td>'+L.map(x=>`<td class="ch">${x}</td>`).join('')+'</tr>';
 h+=R(td('0','gy c')+td('Class Student Name','c')+td('IP NAME','red b c')+td('Mission','b c')+td('Brief','b c')+td('Duration','b c')+td('Airport (DSDL)','b c')+td("SXC's -- SAT Flight",'red b c')+td('Notes (including pre-solo dual mission notes):','b')+td('DCFI OJT','y b c'));
 h+=R(td('')+td('CPA30 Chan, Tai Man','c')+td('MUST HAVE','red b c')+td('2.30-SoloXC','b c')+td('1','c')+td('4','c')+td('KDVT','c')+td('In Last 96 hr','red b c')+td('Example row: leave as is')+td('','y'));
 h+=R(`<td colspan="6" class="pk red b r">Listed "To Schedule" Date Only &gt;&gt; ${esc(dayS(day.date))}</td>`+td('DO NOT EDIT THIS','y red b c')+td('DATE of SAT flight','y red b c')+td('','y')+td('','y'));
 for(let i=0;i<2;i++)h+=R(`<td colspan="6" class="pk"></td>`+td('','y')+td('','y')+td('','y')+td('','y'));
 h+=R(td('DVT','b c')+`<td colspan="8" class="dk" style="color:#fff;font-weight:700">Cathay solos · ${esc(dayL(day.date))} · max ${SOLO_MAX}</td>`+td('','y')+td('','" style="background:#f4b183'));
 h+=R(td('IP Team','y red b c')+td('Student','y red b c')+td('IP (Last name, First name)','y red b c')+td('Mission','y red b c')+td('Brief','y red b c')+td('Duration','y red b c')+td('','y')+td('','y')+td('Notes (Please list resource if not standard archer)','y red b c')+td(''));
 const prevDual=s=>P.items.find(x=>x.stu===s&&x.cur)||(bsDay==='d2'?P1.items.find(x=>x.stu===s&&x.kind==='dual'):null);
 const cur=r=>{const d=prevDual(r.stu);return d?`${md(d===P.items.find(x=>x.stu===r.stu&&x.cur)?day.date:D1.date)} ${hm(d.s)}`:'Current ≤96 hr'};
 const notes=r=>{const d=prevDual(r.stu);return esc(`Brief ${hm(r.b)} · launch ${hm(r.s)} · back ${hm(r.e)} · ${r.lane} · ${Math.round(r.behind)} days behind`)+(d?` · <b style="color:#d06a12">${esc(`${d.cur?'Currency flight':'Pre-solo dual'} ${d.cur&&P.items.includes(d)?'today':dayS(D1.date)} ${hm(d.s)}-${hm(d.e)}: ${d.m} with ${sur(d.ip)}`)}</b>`:'')};
 const line=(r,lab,gc,hcell,extra)=>R(td(r?esc(r.cls):'','c')+td(r?esc(fmtStu(r)):'')+td(r?esc(r.ip||''):'','y')+td(r?esc(r.m):'','c')+td('1','c')+td('4','c')+td(lab,gc)+hcell(r)+td(r?notes(r)+(extra?' · '+esc(extra):''):(extra||''),'wrap')+td(''));
 for(let i=0;i<Math.max(27,main.length);i++){const r=main[i];h+=line(r,r&&!isXC(r)?'local solos':'xc solos','gy c',r=>td(r?cur(r):'','lpk c'),'')}
 for(let i=0;i<Math.max(5,ds.length);i++)h+=line(ds[i],'dual solos','pu c',()=>td('N/A','lpk c" style="font-style:italic'),'ramp outs 1 hour apart');
 for(let i=0;i<Math.max(3,nt.length);i++)h+=line(nt[i],'night solo','lav c',()=>td('N/A','lpk c" style="font-style:italic'),'rampout 30 mins after sunset, rampouts an hour apart, tower closes 0000');
 h+=R(`<td colspan="9" class="red b" style="font-size:13px">PLEASE DO NOT ADD LINES FOR MORE SOLOS</td>`+td(''));
 $('#bsSheet').innerHTML=h;document.querySelectorAll('#bsSheet tr').forEach((tr,i)=>{if(i>0)tr.firstElementChild.textContent=i});
 $('#bsNotSub').textContent=`${notOn.length} solo-ready students not on this sheet · ${needDual.length} more need a dual first (on the dual bid sheet).`;
 $('#bsNot').innerHTML='<thead><tr><th>Student</th><th>Class</th><th>Next solo</th><th class="n">Days behind</th><th>Primary IP</th><th>Why not on this sheet</th></tr></thead><tbody>'+(notOn.length?notOn.map(r=>`<tr><td><b>${esc(r.stu)}</b></td><td>${r.cls}</td><td>${esc(r.m)}</td><td class="n">${Math.round(r.behind)}</td><td>${esc(r.s0.p||'')}</td><td>${esc(r.whyNot)}</td></tr>`).join(''):'<tr><td colspan="6" class="small">None</td></tr>')+'</tbody>';
}
drawSolo();

// ---------- 3. RESOURCE UTILIZATION ----------
(function(){
 let type='PA28-181',dk='d1',any=false;
 const X0=240,X1=24*60,HW=64;const x=m=>(m-X0)/60*HW;
 const gapsOf=it=>it.reduce((g,q,i)=>g+(i?Math.max(0,q.s-it[i-1].e):0),0);
 const blkH=it=>{const solo=it.kind==='solo';const bg=it.kind==='aatd'?'#8fd3ff':solo?'#7fe3c4':(it.cur||it.presolo)?'#b6f26b':'#66ff66';
  return `<div class="blk" style="left:${x(it.s)}px;width:${Math.max(4,x(it.e)-x(it.s))}px;background:${bg};${it.m2?'border:2px solid #1f6fd1;':''}" title="${esc(`${hm(it.s)}-${hm(it.e)} · ${fmtStu(it)} · ${it.m}${it.m2?' + '+it.m2:''} · ${solo?'Release IP':'IP'} ${it.ip||'–'} (${it.role}) · brief ${hm(it.b)} · ${Math.round(it.behind)} days behind · ${it.why}`)}"><b>${hm(it.s)}-${hm(it.e)}</b> ${esc(it.m)}${it.m2?' + '+esc(it.m2):''}<br>S1: ${esc(it.cls+' '+it.stu)}<br>${solo?'Solo · release':'IP'}: ${esc(it.ip||'–')}${it.role==='Secondary'?' (2nd)':''}</div>`};
 function draw(){if(any&&!ALT)ALT=buildPlans(true);const PS=any?ALT:PLANS;const P=PS[dk],day=P.day;const base=PLANS[dk],alt=ALT&&ALT[dk];const isA=type==='AATD';const lanes=isA?P.al:P.lanes;const items=lanes.flatMap(l=>l.items);
  $('#ruCtl').innerHTML=`<span>Day</span>${['d1','d2'].map(k=>`<button class="eb ${k===dk?'on':''}" data-d="${k}">${esc(dayS(PLANS[k].day.date))}</button>`).join('')}
   <span>Resource Type <select id="ruType"><option ${!isA?'selected':''}>PA28-181</option><option ${isA?'selected':''}>AATD</option></select></span>
   <span>Sites <select disabled><option>DVT</option></select></span><span>Up: <b>${FLEET}</b> PA28-181 · ${NAATD} AATD</span><span>Solos: max ${SOLO_MAX} · 2/1/2/1 per quarter hour</span><span style="margin-left:auto"></span><button class="eb ${!any?'on':''}" data-any="0">PRIMARY / SECONDARY IP</button><button class="eb ${any?'on':''}" data-any="1">WHAT IF: ANY AVAILABLE IP</button>`;
  let g=`<div class="inner" style="width:${150+x(X1)}px"><div class="hdr"><div class="rcol">Resource</div>`;
  for(let h=4;h<24;h++)g+=`<div class="h" style="width:${HW}px">${md(day.date)}<br>${String(h).padStart(2,'0')}:00</div>`;g+='</div>';
  const shade=`<div class="tw" style="left:0;width:${x(day.tw0)}px"></div><div class="tw" style="left:${x(day.tw1)}px;width:${x(X1)-x(day.tw1)}px"></div>`;
  lanes.forEach(l=>{g+=`<div class="row" style="height:46px"><div class="rcol">${esc(l.name)}${l.items.length?'':' <span class="small">free</span>'}</div><div class="lane" style="width:${x(X1)}px">${shade}${l.items.map(blkH).join('')}</div></div>`});
  const un=P.un.filter(j=>isA?j.kind==='aatd':j.kind!=='aatd').concat(isA?[]:(P.soloOver||[]).filter(j=>j.booked));
  g+=`<div class="nores" style="height:auto;min-height:30px"><div class="rcol">No Resource</div><div style="font:12px Arial;padding:7px 8px">${un.length?`${un.length} due but not scheduled: `+un.map(u=>`${esc(u.stu)} (${esc(u.m)})`).join(', '):''}</div></div></div>`;
  $('#ruGrid').innerHTML=g;$('#ruType').onchange=e=>{type=e.target.value;draw()};$('#ruCtl').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{dk=b.dataset.d;draw()});$('#ruCtl').querySelectorAll('[data-any]').forEach(b=>b.onclick=()=>{any=b.dataset.any==='1';$('#ruGrid').innerHTML='<p style="padding:20px">Planning…</p>';setTimeout(draw,30)});
  const used=lanes.filter(l=>l.items.length);const fl=items.reduce((s,q)=>s+q.e-q.s,0);const gp=used.reduce((s,l)=>s+gapsOf(l.items),0);
  const win=(isA?(NIGHT_END-AT0):(P.TE-P.T0))*lanes.length;const ir=ipRows(P).filter(r=>r.n);
  $('#ruKpis').innerHTML=[card(isA?'AATD sessions':'Flights on aircraft',items.length,isA?'':`${items.filter(i=>i.kind==='dual').length} dual · ${items.filter(i=>i.kind==='solo').length} solo · ${items.filter(i=>i.m2).length} companion`,'#d06a12'),card('Aircraft used',`${used.length} of ${lanes.length}`,'','#d06a12'),card('Flight hours',hr(fl),isA?'':`${Math.round(fl/win*100)}% of fleet daylight`,'#d06a12'),card('Utilization of aircraft used',Math.round(fl/((isA?(NIGHT_END-AT0):(P.TE-P.T0))*Math.max(1,used.length))*100)+'%','Flight hours ÷ aircraft used × window','#0f8a4a'),card('Gaps between flights',hr(gp)+' h','Idle time between bookings',gp?'#d03b3b':'#0f8a4a'),card('Instructors',`${ir.length} flying`,ir.length?`avg ${hr(ir.reduce((s,r)=>s+r.duty,0)/ir.length)} h duty · ${hr(ir.reduce((s,r)=>s+r.ac,0)/ir.length)} h aircraft`:'','#1f6fd1')].join('');
  $('#ruLeg').innerHTML=`<span><i style="background:#b6f26b;border:1px solid #2f8f2f"></i>Currency / pre-solo dual</span><span><i style="background:#66ff66;border:1px solid #2f8f2f"></i>Dual</span><span><i style="background:#fff;border:2px solid #1f6fd1"></i>Companion (2 missions)</span><span><i style="background:#7fe3c4;border:1px solid #2f8f2f"></i>Solo</span><span><i style="background:#8fd3ff"></i>AATD</span><span><i style="background:rgba(15,39,66,.12)"></i>Night</span>`;
  $('#ruMsg').innerHTML=`<b>${dayL(day.date)}: duals, AATDs and solos on the same ${FLEET} aircraft.</b> Priority: 1) aircraft full, 2) currency flights and ${OLD} solos, 3) furthest behind first (companions and same-day AATDs for 7+ days behind), 4) newer-class solos where they fit. ${items.filter(i=>i.kind==='solo').length} solos (max ${SOLO_MAX}), ${items.filter(i=>i.cur||i.presolo).length} currency / pre-solo duals, ${items.filter(i=>i.m2).length} companion blocks. Each aircraft is booked back to back; the next crew briefs while the aircraft is still flying. ${used.length<lanes.length?`<b>${lanes.length-used.length} aircraft free:</b> every Cathay student who is due and has an instructor available is already on the schedule.`:''} ${un.length?`${un.length} due students do not fit (instructor limits or no primary/secondary time).`:''}`;
  {const ac=p=>p.lanes.flatMap(l=>l.items);const gp2=p=>p.lanes.reduce((s,l)=>s+gapsOf(l.items),0);
   const sum=p=>`${ac(p).length} flights, ${hr(ac(p).reduce((s,q)=>s+q.e-q.s,0))} h, gaps ${hr(gp2(p))} h, ${p.un.length} due not placed`;
   $('#ruMsg').innerHTML+=`<br><span class="small"><b>Solo order:</b> oldest class first (${CLSORD.join(' → ')}), then furthest behind; newer classes fill solo slots only when no older-class student can fly. `+(any&&alt?`<b>What if any available instructor can fly:</b> ${sum(alt)}, versus primary / secondary only: ${sum(base)}.`:`Gaps on the aircraft come from instructor time: the next student's primary and secondary instructors are not free yet. Press <b>What if: any available IP</b> to see how many more flights fit.`)+`</span>`;}
  $('#ruLineH').textContent='Aircraft line-up to enter in ETA';$('#ruLineSub').textContent='One line per aircraft, back to back.';
  $('#ruLine').innerHTML=`<thead><tr><th>Resource</th><th>Flights in order (student · mission · instructor)</th><th class="n">Flights</th><th class="n">Hours</th><th class="n">Gaps</th><th>First up / last down</th></tr></thead><tbody>`+lanes.map(l=>{const it=l.items;const g2=gapsOf(it);
   return `<tr><td><b>${esc(l.name)}</b></td><td>${it.length?it.map(q=>`<span style="background:${q.kind==='solo'?'#dff7ef':(q.cur||q.presolo)?'#eefcd9':q.kind==='aatd'?'#e3f4ff':'#e6ffe6'};padding:1px 4px;border-radius:4px;white-space:nowrap">${hm(q.s)}-${hm(q.e)} ${esc(q.stu)} <span class="small">${esc(q.m)}${q.m2?' + '+esc(q.m2):''} · ${q.kind==='solo'?'solo, release ':''}${esc(sur(q.ip))}</span></span>`).join(' → '):'<span class="small">free</span>'}</td><td class="n">${it.length}</td><td class="n">${hr(it.reduce((s,q)=>s+q.e-q.s,0))}</td><td class="n" style="${g2?'color:#d03b3b;font-weight:700':''}">${hr(g2)} h</td><td>${it.length?hm(it[0].s)+' / '+hm(it[it.length-1].e):'–'}</td></tr>`}).join('')+'</tbody>';
  $('#ruIP').innerHTML=ipTable(P,dk==='d2'?PS.end1:null);
  $('#ruFoot').textContent=`Rules: ${FLEET} up PA28-181 and ${NAATD} AATDs; solos max ${SOLO_MAX} a day, one per student, 1-hour brief + 4-hour block; duals ${PRE}-minute brief during the previous flight, no post-brief, 15-minute start blocks; night missions and AATDs until ${hm(NIGHT_END)}; instructors max 12 h duty, 8 h aircraft time, 12 h rest, days off and leave from the Scheduling sheet; primary IP first, secondary when the primary has no time. Students and next missions from Sched_Calc. Data as of ${fdate(S.asOf)}.`;
 }
 $('#ruLede').innerHTML=`Laid out like the ETA Resource Utilization screen. Each day puts every Cathay dual, companion, AATD and solo on the up aircraft back to back. Each box shows the student, mission and instructor. The bid sheets use the same times.`;
 window.__ruDraw=draw;draw();
})();
// ---------- PLANNING CONTROLS: solo stops, instructor availability, night-capable missions ----------
function renderCtl(){
 const days=[PLANS.d1.day,PLANS.d2.day];const sd=PLANS.d2.day;
 const nightList=Object.keys(MS).filter(m=>MS[m].t==='Aircraft'&&+m.split('.')[0]>=3&&!/Solo/i.test(m)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
 const nOn=nightList.filter(nightOK).length;const WD=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 const baseOff=p=>{const o=(OV.daysOff&&OV.daysOff[p])||String((ipInfo[p]||{}).off||'').split('-');return[o[0]||'',o[1]||'']};
 const nIP=OV.ipOff.length+OV.ipOn.length+Object.keys(OV.daysOff||{}).length;
 const h=`<div class="ctlbox"><div class="ctlhead"><b>Planning controls</b><span>Change instructor days off or leave · hold or delay solos for weather · night missions. Changes re-plan the bid sheets, the aircraft view and the downloads straight away.</span></div>
 <div class="ctlbody">
 <div class="ctlgrid">
  <div class="ctlsec"><h4>1. Hold or delay solos</h4><p class="cap">The solo bid sheet is for <b>${esc(dayL(sd.date))}</b>. Hold solos for the day, or push them later (for example until the weather clears). Freed aircraft go to dual missions.</p>
   <div class="ctlrow"><label>Day <select class="c-sdate">${days.map(d=>`<option value="${d.date}" ${d===sd?'selected':''}>${esc(dayS(d.date))}</option>`).join('')}</select></label><select class="c-sr"><option>Weather</option><option>Winds</option><option>Visibility / ceilings</option><option>Maintenance</option><option>Airspace / ATC</option><option>Other</option></select></div>
   <div class="ctlrow"><button class="sotab c-shold" style="border-color:#b42318;color:#b42318">Hold all solos that day</button></div>
   <div class="ctlrow"><label>Delay solos until <input type="time" class="c-sdel-t" step="900" value="11:00"></label><button class="sotab c-sdelay">Delay solos</button></div>
   <div class="ctlrow"><label>No solos from <input type="time" class="c-st1" step="900" value="07:00"> to <input type="time" class="c-st2" step="900" value="10:00"></label><button class="sotab c-swin">Block this window</button></div>
   ${OV.soloOff.length?`<table class="ctltbl"><tr><th>Day</th><th>Solos</th><th>Reason</th><th></th></tr>${OV.soloOff.map((o,i)=>`<tr><td>${esc(md(o.d1))}${o.d2!==o.d1?' – '+esc(md(o.d2)):''}</td><td>${!o.t1&&!o.t2?'<b>Held all day</b>':o.t1==='00:00'||!o.t1?'Delayed until '+esc(o.t2):'None '+esc(o.t1+'–'+o.t2)}</td><td>${esc(o.why||'')}</td><td><button class="sotab c-sdel" data-i="${i}">Remove</button></td></tr>`).join('')}</table>`:'<p class="small">No holds: solos plan normally.</p>'}
  </div>
  <div class="ctlsec"><h4>2. Instructor days off and leave</h4><p class="cap">Change an instructor's days off if they differ from what is published, untick a day to take someone off, tick to bring them in, or add leave.</p>
   <table class="ctltbl"><tr><th>Instructor</th><th>Days off</th>${days.map(d=>`<th class="c">Working ${esc(dayS(d.date))}</th>`).join('')}</tr>${(S.ips||[]).map(i=>{const o=baseOff(i.ip);const ch=OV.daysOff&&OV.daysOff[i.ip];return`<tr><td>${esc(i.ip)}</td><td><select class="c-do" data-ip="${esc(i.ip)}" data-k="0">${['',...WD].map(w=>`<option ${w===o[0]?'selected':''}>${w}</option>`).join('')}</select> <select class="c-do" data-ip="${esc(i.ip)}" data-k="1">${['',...WD].map(w=>`<option ${w===o[1]?'selected':''}>${w}</option>`).join('')}</select>${ch?' <span class="small" style="color:#d06a12">changed</span>':''}</td>${days.map(d=>`<td class="c"><input type="checkbox" class="c-ip" data-ip="${esc(i.ip)}" data-d="${d.date}" ${ipOn(i.ip,d)?'checked':''}></td>`).join('')}</tr>`}).join('')}</table>
   <div class="ctlrow" style="margin-top:6px"><select class="c-vip">${(S.ips||[]).map(i=>`<option>${esc(i.ip)}</option>`).join('')}</select><label>Leave from <input type="date" class="c-v1" value="${days[0].date}"></label><label>to <input type="date" class="c-v2" value="${days[1].date}"></label><button class="sotab c-vadd">Add leave</button></div>
   ${OV.ipOff.map(o=>`<div class="small">${esc(o.ip)}: off ${esc(md(o.a))}${o.b!==o.a?' – '+esc(md(o.b)):''} <button class="sotab c-vdel" data-ip="${esc(o.ip)}" data-a="${o.a}" data-b="${o.b}">Remove</button></div>`).join('')}
   ${OV.ipOn.map(o=>`<div class="small">${esc(o.ip)}: working ${esc(md(o.d))} (normally off) <button class="sotab c-vondel" data-ip="${esc(o.ip)}" data-d="${o.d}">Remove</button></div>`).join('')}
  </div>
  <div class="ctlsec"><h4>3. Missions that can fly at night</h4><p class="cap">Ticked Phase III / IV aircraft duals can be booked after dark until ${hm(NIGHT_END)}. N = must fly at night. ${nOn} ticked.</p>
   <div class="nightgrid">${nightList.map(m=>`<label><input type="checkbox" class="c-n" data-m="${esc(m)}" ${nightOK(m)?'checked':''}> ${esc(m)}${MS[m].night?' <b>N</b>':''}</label>`).join('')}</div>
   <div class="ctlrow"><button class="sotab c-nreset">Reset to default</button></div>
  </div>
 </div>
 <div class="ctlrow"><button class="sotab c-reset">Reset all controls</button><span class="small">${OV.soloOff.length} solo hold${OV.soloOff.length===1?'':'s'} · ${nIP} instructor change${nIP===1?'':'s'} · saved in this browser</span></div></div></div>`;
 document.querySelectorAll('.ctlp').forEach(el=>{el.innerHTML=h});
 const c={...DEFCFG,...OV.cfg};const nCfg=Object.keys(OV.cfg).filter(k=>OV.cfg[k]!==DEFCFG[k]).length;
 const F=(k,l,step,typ)=>`<label>${l}<input type="${typ||'number'}" class="c-cfg" data-k="${k}" ${typ==='time'?'step="900"':'step="'+(step||1)+'" min="0"'} value="${typ==='time'?hm(c[k]):c[k]}">${c[k]!==DEFCFG[k]?`<span style="color:#d06a12">changed (default ${typ==='time'?hm(DEFCFG[k]):DEFCFG[k]})</span>`:'<span>default</span>'}</label>`;
 const R=document.getElementById('setRules');if(R)R.innerHTML=`<h3 style="margin:0 0 4px">Scheduling rules</h3><p class="cap">Defaults come from the rules agreed for Cathay and the Scheduling sheet. Change a number and the plan updates.</p>
  <div class="rulegrid">${F('soloMax','Max Cathay solos per day')}${F('fleet','PA28-181 aircraft up')}${F('aatd','AATDs available')}${F('blockAdd','Aircraft block = mission time + minutes',15)}${F('duty','Instructor max duty (hours)',0.5)}${F('acMax','Instructor max aircraft time (hours)',0.5)}${F('rest','Rest between duty days (hours)',0.5)}${F('nightEnd','Last landing for night missions / AATD',0,'time')}${F('compBeh','Companion missions / extra AATD when days behind ≥')}${F('cap0','Solo launches at :00')}${F('cap15','Solo launches at :15')}${F('cap30','Solo launches at :30')}${F('cap45','Solo launches at :45')}</div>
  <div class="ctlrow"><button class="sotab c-cfgreset">Reset rules to default</button><span class="small">Fixed: 1-hour solo brief and 4-hour solo block, 30-minute dual pre-brief, no post-brief, 15-minute start blocks, one solo per student per day.</span></div>`;
 const nIPc=OV.ipOff.length+OV.ipOn.length+Object.keys(OV.daysOff||{}).length;
 document.querySelectorAll('.ctlsum').forEach(el=>{el.innerHTML=`<a href="#settings"><b>Scheduling Settings</b><span>${OV.soloOff.length} solo hold${OV.soloOff.length===1?'':'s'} · ${nIPc} instructor change${nIPc===1?'':'s'} · ${nCfg} rule change${nCfg===1?'':'s'} · max ${SOLO_MAX} solos · ${FLEET} aircraft</span><span style="margin-left:auto;font-weight:700;color:#6d3fc0">Open settings →</span></a>`});
}
function applyCtl(){saveOV();document.querySelectorAll('.ctlp .ctlhead span,.ctlsum span').forEach(s=>s.textContent='Re-planning…');setTimeout(()=>{replan();drawDual();drawSolo();if(window.__ruDraw)window.__ruDraw();renderCtl()},30)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.classList.contains('c-cfgreset')){OV.cfg={};applyCtl();return}if(!b||!b.closest('.ctlp'))return;const box=b.closest('.ctlp');const v=c=>(box.querySelector(c)||{}).value;const d=v('.c-sdate'),why=v('.c-sr');
 if(b.classList.contains('c-tog')){window.__ctlOpen=window.__ctlOpen===false;renderCtl();return}
 if(b.classList.contains('c-shold')){OV.soloOff.push({d1:d,d2:d,t1:'',t2:'',why});applyCtl()}
 else if(b.classList.contains('c-sdelay')){const t=v('.c-sdel-t');if(!t)return;OV.soloOff.push({d1:d,d2:d,t1:'00:00',t2:t,why});applyCtl()}
 else if(b.classList.contains('c-swin')){const a=v('.c-st1'),c=v('.c-st2');if(!a||!c)return;OV.soloOff.push({d1:d,d2:d,t1:a,t2:c,why});applyCtl()}
 else if(b.classList.contains('c-sdel')){OV.soloOff.splice(+b.dataset.i,1);applyCtl()}
 else if(b.classList.contains('c-vadd')){const ip=v('.c-vip'),a=v('.c-v1'),c=v('.c-v2')||a;if(!ip||!a)return;OV.ipOff.push({ip,a,b:c<a?a:c,vac:true});applyCtl()}
 else if(b.classList.contains('c-vdel')){OV.ipOff=OV.ipOff.filter(o=>!(o.ip===b.dataset.ip&&o.a===b.dataset.a&&o.b===b.dataset.b));applyCtl()}
 else if(b.classList.contains('c-vondel')){OV.ipOn=OV.ipOn.filter(o=>!(o.ip===b.dataset.ip&&o.d===b.dataset.d));applyCtl()}
 else if(b.classList.contains('c-nreset')){OV.night=null;applyCtl()}
 else if(b.classList.contains('c-reset')){OV={soloOff:[],ipOff:[],ipOn:[],night:null,daysOff:{},cfg:{}};applyCtl()}});
document.addEventListener('change',e=>{const x=e.target;if(x.classList&&x.classList.contains('c-cfg')){const k=x.dataset.k;let v=x.type==='time'?tm(x.value):+x.value;if(x.value===''||isNaN(v))return;OV.cfg[k]=v;applyCtl();return}if(!x.closest||!x.closest('.ctlp'))return;
 if(x.classList.contains('c-ip')){const ip=x.dataset.ip,d=x.dataset.d;OV.ipOff=OV.ipOff.filter(o=>!(o.ip===ip&&o.a===d&&o.b===d&&!o.vac));OV.ipOn=OV.ipOn.filter(o=>!(o.ip===ip&&o.d===d));
  const day=[PLANS.d1.day,PLANS.d2.day].find(z=>z.date===d);const cur=ipOn(ip,day);if(x.checked&&!cur)OV.ipOn.push({ip,d});if(!x.checked&&cur)OV.ipOff.push({ip,a:d,b:d});applyCtl()}
 else if(x.classList.contains('c-do')){const ip=x.dataset.ip;const sel=[...x.closest('td').querySelectorAll('.c-do')].map(s=>s.value);OV.daysOff=OV.daysOff||{};OV.daysOff[ip]=sel;
  OV.ipOff=OV.ipOff.filter(o=>!(o.ip===ip&&!o.vac));OV.ipOn=OV.ipOn.filter(o=>o.ip!==ip);applyCtl()}
 else if(x.classList.contains('c-n')){OV.night=OV.night||{};OV.night[x.dataset.m]=x.checked;applyCtl()}});
renderCtl();


// ---------- EXPORT: Excel (.xlsx) and PDF for schedulers ----------
const XL=(function(){
 const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
 const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
 const enc=new TextEncoder();
 function zip(files){const parts=[],cd=[];let off=0;
  files.forEach(f=>{const name=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data,c=crc(data);
   const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,c,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,name.length,true);
   parts.push(new Uint8Array(h.buffer),name,data);
   const d=new DataView(new ArrayBuffer(46));d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint32(16,c,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,name.length,true);d.setUint32(42,off,true);
   cd.push(new Uint8Array(d.buffer),name);off+=30+name.length+data.length});
  const cdl=cd.reduce((s,a)=>s+a.length,0);const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdl,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,new Uint8Array(e.buffer)])}
 const x=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
 const col=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
 // style key: {b,fill,color,c(center),w(wrap),bd(border),sz}
 function build(sheets){const st=[{}],key=o=>JSON.stringify(o||{});const idx={};idx[key({})]=0;
  const sid=o=>{const k=key(o);if(idx[k]==null){idx[k]=st.length;st.push(o||{})}return idx[k]};
  const ws=sheets.map(sh=>{let r='';sh.rows.forEach((row,ri)=>{if(!row)return;r+=`<row r="${ri+1}"${sh.h&&sh.h[ri]?` ht="${sh.h[ri]}" customHeight="1"`:''}>`;
    row.forEach((c,ci)=>{if(c==null)return;const o=typeof c==='object'&&!Array.isArray(c)?c:{v:c};const s=sid(o.s);const ref=col(ci)+(ri+1);
     if(o.v===''||o.v==null)r+=`<c r="${ref}" s="${s}"/>`;else if(typeof o.v==='number')r+=`<c r="${ref}" s="${s}"><v>${o.v}</v></c>`;else r+=`<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(o.v)}</t></is></c>`});r+='</row>'});
   return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"${sh.freeze?'><pane ySplit="'+sh.freeze+'" topLeftCell="A'+(sh.freeze+1)+'" activePane="bottomLeft" state="frozen"/></sheetView>':'/>'}</sheetViews><cols>${(sh.w||[]).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${r}</sheetData>${sh.merge&&sh.merge.length?`<mergeCells count="${sh.merge.length}">${sh.merge.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`:''}<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`});
  const fonts=[],fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],xfs=[];
  st.forEach(o=>{fonts.push(`<font>${o.b?'<b/>':''}<sz val="${o.sz||10}"/><color rgb="FF${o.color||'000000'}"/><name val="Calibri"/></font>`);
   let fi=0;if(o.fill){fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="FF${o.fill}"/><bgColor indexed="64"/></patternFill></fill>`);fi=fills.length-1}
   xfs.push(`<xf numFmtId="0" fontId="${fonts.length-1}" fillId="${fi}" borderId="${o.bd===false?0:1}" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"${o.c?' horizontal="center"':''}${o.w?' wrapText="1"':''}/></xf>`)});
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFA6A6A6"/></left><right style="thin"><color rgb="FFA6A6A6"/></right><top style="thin"><color rgb="FFA6A6A6"/></top><bottom style="thin"><color rgb="FFA6A6A6"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const files=[{name:'[Content_Types].xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
   {name:'_rels/.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
   {name:'xl/workbook.xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${x(s.name.slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`},
   {name:'xl/_rels/workbook.xml.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
   {name:'xl/styles.xml',data:styles}].concat(ws.map((d,i)=>({name:`xl/worksheets/sheet${i+1}.xml`,data:d})));
  return zip(files)}
 return{build}})();

// ---- table data shared by Excel and PDF ----
const X={
 dualBlocks(P){const day=P.day;const all=P.items.filter(x=>x.kind!=='solo').sort((a,b)=>a.b-b.b);const by={};all.forEach(r=>(by[r.ip]=by[r.ip]||[]).push(r));
  return(S.ips||[]).map(i=>({...i,off:!ipOn(i.ip,day),L:by[i.ip]||[]})).sort((a,b)=>a.off-b.off||(b.L.length>0)-(a.L.length>0)||((a.L[0]||{b:9999}).b-(b.L[0]||{b:9999}).b))
   .map(i=>({ip:i.ip,offTxt:i.off,days:i.off===true?'OFF':'',daysOff:(ipInfo[i.ip]||{}).off||'',backup:(ipInfo[i.ip]||{}).backup||'',rows:i.L.map(r=>[mil(r.b),+hr(r.s-r.b),+hr(r.e-r.s),0,hm(r.e),fmtStu(r),r.m,r.m2?fmtStu(r):'',r.m2||'','','',(r.night||r.e>day.tw1)?'NIGHT':'DAY',r.kind==='aatd'?'AATD':'PA28-181',[r.cur?`CURRENCY FLIGHT: schedule INTG ${r.m}${r.forSolo?', current for solo '+r.s0.n1+' on '+dayS(D2.date):''}`:r.presolo?'Pre-solo dual':'',r.m2?'Companion':'',r.role==='Secondary'?'Secondary IP':'',`${r.lane} · takeoff ${hm(r.s)} · ${Math.round(r.behind)} days behind`].filter(Boolean).join(' · '),!!(r.cur||r.presolo)])}))},
 soloRows(P){const day=P.day;return P.items.filter(x=>x.kind==='solo').sort((a,b)=>a.s-b.s).map(r=>{const d=P.items.find(x=>x.stu===r.stu&&x.cur);
  return[r.cls,fmtStu(r),r.ip||'',r.m,1,4,/SoloXC/i.test(r.m)?'xc solos':/D\/Solo/i.test(r.m)?'dual solos':'local solos',d?`${md(day.date)} ${hm(d.s)}`:'Current ≤96 hr',`Brief ${hm(r.b)} · launch ${hm(r.s)} · back ${hm(r.e)} · ${r.lane}`+(d?` · currency flight ${d.m} ${hm(d.s)}-${hm(d.e)} with ${sur(d.ip)}`:'')]})},
 lineRows(P){return P.lanes.concat(P.al).flatMap(l=>l.items.map(q=>[l.name,hm(q.s),hm(q.e),q.kind==='solo'?'Solo':q.kind==='aatd'?'AATD':q.cur?'Dual (currency)':q.presolo?'Dual (pre-solo)':'Dual',fmtStu(q),q.m+(q.m2?' + '+q.m2:''),q.ip||'',q.kind==='solo'?'Release':q.role,hm(q.b)]))},
 ipRowsX(P){return ipRows(P).map(r=>[r.ip,r.on?(r.n?'Working':'Available'):'Off',r.n||'',r.n?hm(r.b):'',r.n?hm(r.e):'',r.n?+hr(r.duty):'',r.n?+hr(r.ac):'',r.sim?+hr(r.sim):''])}
};
const dayTag=P=>dayS(P.day.date).replace('/','-');
function makeXlsx(){const sheets=[];
 const H={s:{b:1,fill:'D9D9D9',c:1,w:1,sz:9}},Y={b:1,fill:'FFFF00',c:1},G={fill:'D9D9D9'};
 ['d1','d2'].forEach(k=>{const P=PLANS[k];
  // dual bid sheet
  const rows=[],merge=[];rows.push([{v:`DVT Cathay · Dual & AATD bid sheet · ${dayL(P.day.date)}`,s:{b:1,sz:14,bd:false}}]);
  const hd=['Instructor','Start Time','Pre-Brief','Mission Duration','Post-Brief','End Time','Student 1','Mission 1','Student 2','Mission 2','Observer 1','Observer 2','DAY or NIGHT','Resource','Notes'];
  X.dualBlocks(P).forEach(b=>{rows.push(hd.map(v=>({v,s:H.s})));const n=Math.max(8,b.rows.length+2);
   for(let i=0;i<n;i++){const r=b.rows[i];const first=i===4?{v:b.ip,s:Y}:i===6?{v:'Time Block',s:Y}:i===7?{v:b.daysOff+(b.offTxt?' · OFF':''),s:{c:1}}:i===8&&b.backup?{v:'Backup: '+sur(b.backup),s:{c:1,sz:9,color:'666666'}}:{v:''};
    const cells=r?r.slice(0,14):Array(14).fill('');rows.push([first,...cells.map((v,j)=>({v,s:{...([1,2,3].includes(j)||[5,7].includes(j)?G:{}),...([0,1,2,3,4,11,12].includes(j)?{c:1}:{}),...(r&&r[14]&&j===6?{b:1,color:'C55A11'}:{}),...(j===13?{w:1,sz:9}:{})}}))])}
   rows.push([])});
  sheets.push({name:`Dual Bid ${dayTag(P)}`,rows,w:[22,9,8,9,8,9,30,22,24,14,12,12,10,10,70],merge});
  // solo bid sheet
  const so=X.soloRows(P);const R2=[];
  R2.push([{v:'0',s:{fill:'D9D9D9',c:1}},{v:'Class Student Name',s:{c:1}},{v:'IP NAME',s:{b:1,color:'FF0000',c:1}},{v:'Mission',s:{b:1,c:1}},{v:'Brief',s:{b:1,c:1}},{v:'Duration',s:{b:1,c:1}},{v:'Airport (DSDL)',s:{b:1,c:1}},{v:"SXC's -- SAT Flight",s:{b:1,color:'FF0000',c:1}},{v:'Notes (including pre-solo dual mission notes):',s:{b:1}},{v:'DCFI OJT',s:{b:1,fill:'FFFF00',c:1}}]);
  R2.push([{v:''},{v:'CPA30 Chan, Tai Man',s:{c:1}},{v:'MUST HAVE',s:{b:1,color:'FF0000',c:1}},{v:'2.30-SoloXC',s:{b:1,c:1}},{v:1,s:{c:1}},{v:4,s:{c:1}},{v:'KDVT',s:{c:1}},{v:'In Last 96 hr',s:{b:1,color:'FF0000',c:1}},{v:'Example row'},{v:'',s:{fill:'FFFF00'}}]);
  R2.push([{v:`Listed "To Schedule" Date Only >> ${dayS(P.day.date)}`,s:{b:1,color:'FF0000',fill:'E6B8B7'}},...Array(5).fill({v:'',s:{fill:'E6B8B7'}}),{v:'DO NOT EDIT THIS',s:{b:1,color:'FF0000',fill:'FFFF00',c:1}},{v:'DATE of SAT flight',s:{b:1,color:'FF0000',fill:'FFFF00',c:1}},{v:'',s:{fill:'FFFF00'}},{v:'',s:{fill:'FFFF00'}}]);
  R2.push([{v:'DVT',s:{b:1,c:1}},{v:`Cathay solos · ${dayL(P.day.date)} · max ${SOLO_MAX}`,s:{b:1,color:'FFFFFF',fill:'595959'}},...Array(7).fill({v:'',s:{fill:'595959'}}),{v:'',s:{fill:'FFFF00'}}]);
  R2.push(['IP Team','Student','IP (Last name, First name)','Mission','Brief','Duration','','','Notes (Please list resource if not standard archer)',''].map(v=>({v,s:{b:1,color:'FF0000',fill:'FFFF00',c:1}})));
  for(let i=0;i<Math.max(27,so.length);i++){const r=so[i];R2.push(r?[{v:r[0],s:{c:1}},{v:r[1]},{v:r[2],s:{fill:'FFFF00'}},{v:r[3],s:{c:1}},{v:r[4],s:{c:1}},{v:r[5],s:{c:1}},{v:r[6],s:{fill:r[6]==='dual solos'?'B040C8':'D9D9D9',color:r[6]==='dual solos'?'FFFFFF':'000000',c:1}},{v:r[7],s:{fill:'F2DCDB',c:1}},{v:r[8],s:{w:1,sz:9}},{v:''}]:[{v:''},{v:''},{v:'',s:{fill:'FFFF00'}},{v:''},{v:1,s:{c:1}},{v:4,s:{c:1}},{v:'xc solos',s:{fill:'D9D9D9',c:1}},{v:'',s:{fill:'F2DCDB'}},{v:''},{v:''}])}
  R2.push([{v:'PLEASE DO NOT ADD LINES FOR MORE SOLOS',s:{b:1,color:'FF0000',bd:false}}]);
  if(k==='d2')sheets.push({name:`Solo Bid ${dayTag(P)}`,rows:R2,w:[9,32,26,14,6,8,12,14,80,10],merge:['A3:F3','B4:I4']});
  // aircraft line-up
  const L=[[{v:`Resource utilization · ${dayL(P.day.date)} · ${FLEET} PA28-181 + ${NAATD} AATD`,s:{b:1,sz:14,bd:false}}],['Resource','Start','End','Type','Student','Mission','Instructor','Role','Brief start'].map(v=>({v,s:H.s}))];
  X.lineRows(P).forEach(r=>L.push(r.map((v,j)=>({v,s:{...([1,2,8].includes(j)?{c:1}:{}),...(j===3&&/currency|pre-solo/i.test(v)?{fill:'E2F7C8'}:j===3&&v==='Solo'?{fill:'DFF7EF'}:j===3&&v==='AATD'?{fill:'DDEFFF'}:{})}}))));
  sheets.push({name:`Aircraft ${dayTag(P)}`,rows:L,w:[14,8,8,16,32,26,26,10,10],freeze:2});
  const I=[[{v:`Instructor day · ${dayL(P.day.date)} (max 12 h duty, 8 h aircraft, 12 h rest)`,s:{b:1,sz:14,bd:false}}],['Instructor','Status','Events','Duty start','Duty end','Duty h','Aircraft h','AATD h'].map(v=>({v,s:H.s}))];
  X.ipRowsX(P).forEach(r=>I.push(r.map((v,j)=>({v,s:j>1?{c:1}:{}}))));
  sheets.push({name:`Instructors ${dayTag(P)}`,rows:I,w:[26,12,8,10,10,8,10,8]});
 });
 return XL.build(sheets)}
function makePdf(){const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape',unit:'pt',format:'letter'});let first=true;
 const page=(title,sub)=>{if(!first)doc.addPage();first=false;doc.setFontSize(14);doc.setFont(undefined,'bold');doc.text(title,30,32);doc.setFontSize(9);doc.setFont(undefined,'normal');doc.text(sub||'',30,46)};
 const T=(head,body,opt)=>doc.autoTable(Object.assign({head:[head],body,startY:(doc.lastAutoTable&&!opt.newPage?doc.lastAutoTable.finalY+12:56),margin:{left:24,right:24},styles:{fontSize:7.5,cellPadding:2,lineColor:[166,166,166],lineWidth:0.4},headStyles:{fillColor:[217,217,217],textColor:20,fontStyle:'bold'},theme:'grid'},opt||{}));
 ['d1','d2'].forEach(k=>{const P=PLANS[k];
  page(`DVT Cathay · Dual & AATD bid sheet · ${dayL(P.day.date)}`,'Start = brief start (15-min blocks), 30-min pre-brief, no post-brief. Orange = currency / pre-solo priority.');doc.lastAutoTable=null;
  const body=[];X.dualBlocks(P).filter(b=>b.rows.length).forEach(b=>{b.rows.forEach((r,i)=>body.push([i===0?b.ip:'',r[0],r[1],r[2],r[4],r[5],r[6]+(r[8]?' + '+r[8]:''),r[11],r[12],r[13],r[14]?1:0]))});
  T(['Instructor','Start','Pre','Dur','End','Student','Mission','Day/Night','Resource','Notes'],body.map(r=>r.slice(0,10)),{newPage:true,columnStyles:{0:{cellWidth:90,fontStyle:'bold',fillColor:[255,255,0]},6:{cellWidth:90},9:{cellWidth:230}},didParseCell:d=>{if(d.section==='body'){const raw=body[d.row.index];if(d.column.index===0&&!raw[0])d.cell.styles.fillColor=[255,255,255];if(raw[10]&&d.column.index===6){d.cell.styles.textColor=[197,90,17];d.cell.styles.fontStyle='bold'}}}});
  const off=X.dualBlocks(P).filter(b=>!b.rows.length).map(b=>b.ip+(b.offTxt?' (off)':' (no flights)'));if(off.length){doc.setFontSize(8);doc.text('Not flying: '+off.join(', '),30,doc.lastAutoTable.finalY+14)}
  if(k==='d2'){page(`DVT Cathay · Solo bid sheet · ${dayL(P.day.date)}`,`Max ${SOLO_MAX} solos, one per student, oldest class first. 1-hour brief, 4-hour block. Dispatch 2 at :00, 1 at :15, 2 at :30, 1 at :45.`);doc.lastAutoTable=null;
  T(['Class','Student','IP','Mission','Brief','Duration','Type','SAT / currency','Notes'],X.soloRows(P),{newPage:true,columnStyles:{2:{fillColor:[255,255,0]},6:{fillColor:[217,217,217]},7:{fillColor:[242,220,219]},8:{cellWidth:260}}});}
  page(`Resource utilization · ${dayL(P.day.date)}`,`${FLEET} PA28-181 + ${NAATD} AATD, booked back to back. Enter each aircraft line in ETA.`);doc.lastAutoTable=null;
  T(['Resource','Start','End','Type','Student','Mission','Instructor','Role','Brief'],X.lineRows(P),{newPage:true,didParseCell:d=>{if(d.section==='body'&&d.column.index===3){const v=d.cell.raw;d.cell.styles.fillColor=/currency|pre-solo/i.test(v)?[226,247,200]:v==='Solo'?[223,247,239]:v==='AATD'?[221,239,255]:[255,255,255]}}});
  T(['Instructor','Status','Events','Duty start','Duty end','Duty h','Aircraft h','AATD h'],X.ipRowsX(P),{});
 });
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFontSize(7);doc.text(`AeroGuard FTC · Cathay scheduling · data as of ${S.asOf} · confidential · page ${i} of ${n}`,30,doc.internal.pageSize.getHeight()-14)}
 return doc.output('blob')}
async function saveFile(name,blob){try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:name,data:blob});return'saved'}}catch(e){if(e&&e.code==='declined')return'declined';if(e&&!['unavailable','not_granted','capability_disabled','capability_removed'].includes(e.code))return'error: '+(e.message||e.code)}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return'saved'}
const fname=ext=>`Cathay_Schedule_${S.dualDate}_${S.soloDate}.${ext}`;
document.querySelectorAll('.dlx').forEach(b=>b.onclick=async()=>{const o=b.textContent;b.textContent='Building…';try{const r=await saveFile(fname('xlsx'),makeXlsx());b.textContent=r==='saved'?'Excel saved ✓':o;if(r!=='saved'&&r!=='declined')alertMsg(r)}catch(e){alertMsg(e.message)}setTimeout(()=>b.textContent=o,2500)});
document.querySelectorAll('.dlp').forEach(b=>b.onclick=async()=>{const o=b.textContent;b.textContent='Building…';try{const r=await saveFile(fname('pdf'),makePdf());b.textContent=r==='saved'?'PDF saved ✓':o;if(r!=='saved'&&r!=='declined')alertMsg(r)}catch(e){alertMsg(e.message)}setTimeout(()=>b.textContent=o,2500)});
function alertMsg(m){document.querySelectorAll('.dlmsg').forEach(x=>{x.textContent='Download did not work: '+m})}
window.__exp={makeXlsx,makePdf};

};

// ---------- Class Timeline (days since start of flight training vs day on timeline) ----------
(function(){const ST=D.studentTimeline||[];if(!ST.length)return;
 const PH0=(D.phasePlan||[]).filter(p=>p['End Day']!=null&&/^Phase/.test(p.Phase||''));
 const classes=[...new Set(ST.map(s=>s.Class))].sort();let cls=classes.includes('CPA30')?'CPA30':classes[0],sortBy='name';
 const GSc=c=>(D.c32&&c==='CPA32')?D.c32.gsDays:21;   // CPA32 ground school 32 days (flying from 18 Dec), same graduation and limit
 let PH=PH0,LIMIT=259;
 const draw=()=>{const g=GSc(cls),f=(248-g)/227;PH=PH0.map(p=>Object.assign({},p,{'End Day':Math.round(p['End Day']*f)}));LIMIT=280-g;
  $('#ctTabs').innerHTML='<span class="small">Class</span>'+classes.map(c=>`<button class="sotab ${c===cls?'on':''}" data-c="${c}">${c}</button>`).join('')+'<span style="margin-left:14px" class="small">Sort</span>'+[['name','Name'],['behind','Days behind'],['pos','Timeline position']].map(([k,l])=>`<button class="sotab ${k===sortBy?'on':''}" data-s="${k}">${l}</button>`).join('');
  $('#ctTabs').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cls=b.dataset.c;draw()});$('#ctTabs').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sortBy=b.dataset.s;draw()});
  let L=ST.filter(s=>s.Class===cls);
  L.sort(sortBy==='name'?(a,b)=>a.Student.localeCompare(b.Student):sortBy==='behind'?(a,b)=>(b['Days Behind']||0)-(a['Days Behind']||0):(a,b)=>(a['Position Day (plan)']||0)-(b['Position Day (plan)']||0));
  const day=Math.max(...L.map(s=>s['Day # Today']||0));const inGS=day<=0;
  const ct=(D.classTimeline||[]).find(c=>c.Class===cls)||{};
  const max=Math.max(250,LIMIT+5,...L.map(s=>Math.max(s['Day # Today']||0,s['Position Day (plan)']||0)+12));
  const x=v=>Math.max(0,v)/max*100;
  const n=k=>L.filter(s=>s.Status===k).length;const avgB=L.reduce((a,s)=>a+(s['Days Behind']||0),0)/L.length;
  $('#ctKpis').innerHTML=[['Students',L.length,cls,'#0f2742'],['Day of training',inGS?'Ground school':day,inGS?'Flying starts '+fdate(ct['Flight Path Start']):'Days since flight training started','#2a78d6'],['Average days behind',inGS?'–':Math.round(avgB),'Day on timeline vs day of training','#d03b3b'],['Ahead / on track',n('Ahead')+n('On Track'),'Within 7 days of plan or ahead','#0f8a4a'],['Behind',n('Behind'),'8-21 days behind','#ec835a'],['Critical',n('Critical'),'More than 21 days behind','#d03b3b']].map(([l,v,s,c])=>`<div class="card kpi" style="border-left:4px solid ${c}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`).join('');
  const SC={Ahead:['#0f8a4a','#dff5e8'],'On Track':['#1baf7a','#e3f6ee'],Behind:['#e08a1e','#fdf0dc'],Critical:['#d03b3b','#fbe3e3']};
  const stat=s=>{const b=s['Days Behind']||0;return b>21?'Critical':b>7?'Behind':b<-7?'Ahead':'On Track'};
  const BANDS=[];let prev=0;const TINT=['#eaf2fc','#eef7f1','#fdf5e7','#f4eefb'];
  PH.forEach((p,i)=>{BANDS.push({a:prev,b:p['End Day'],l:p.Phase,c:TINT[i%4]});prev=p['End Day']});
  BANDS.push({a:prev,b:LIMIT,l:'Buffer',c:'#fbeaea'});
  let h=`<div class="cth"><b>Timeline · ${esc(cls)}</b><span>Hover a row for details</span></div>
  <div class="ctl-leg"><span><i style="background:#d6e2f2;width:22px"></i>Days since start of flight training</span><span><i style="background:${SC['On Track'][0]}"></i>Day on timeline: on track / ahead</span><span><i style="background:${SC.Behind[0]}"></i>Behind (8-21 days)</span><span><i style="background:${SC.Critical[0]}"></i>Critical (over 21 days)</span>${inGS?'':`<span><i style="background:#2a78d6;width:3px;height:14px;border-radius:2px"></i>Today (day ${day})</span>`}<span><i style="border-left:2px dashed #d03b3b;width:0;height:12px;border-radius:0"></i>280-day limit</span></div><div class="ctl-grid">`;
  h+=`<div class="ctl-pills"><div></div><div class="pt">${PH.length?`<b style="left:${x(PH[PH.length-1]['End Day'])}%;transform:translateX(calc(-100% - 4px));background:#0f2742">Graduation (plan) · day ${PH[PH.length-1]['End Day']}</b>`:''}<b style="left:${x(LIMIT)}%;transform:translateX(calc(-100% + 1px));background:#d03b3b" title="Day ${LIMIT} of flight training = 280 days from arrival">280-day limit</b></div><div></div></div>`;
  h+=`<div class="ctl-band"><div class="hdr r" style="padding-right:12px">Student</div><div class="bt">${BANDS.map(z=>`<div style="left:${x(z.a)}%;width:${x(z.b)-x(z.a)}%;background:${z.c}" title="${esc(z.l)}: day ${z.a} to ${z.b}">${esc(z.l.replace('Phase ','Ph '))}</div>`).join('')}</div><div class="hdr r">Days behind</div></div>`;
  const grid=[];for(let v=25;v<=max;v+=25)grid.push(v);
  h+=`<div class="ctl-lines">${BANDS.map(z=>`<div class="bg" style="left:${x(z.a)}%;width:${x(z.b)-x(z.a)}%;background:${z.c};opacity:.45"></div>`).join('')}${grid.map(v=>`<i class="g" style="left:${x(v)}%"></i>`).join('')}${PH.map(p=>`<i style="left:${x(p['End Day'])}%"></i>`).join('')}<i class="lim" style="left:${x(LIMIT)}%"></i>${inGS?'':`<i class="today" style="left:${x(day)}%"></i>`}</div>`;
  L.forEach(s=>{const d=s['Day # Today']||0,p=s['Position Day (plan)']||0,b=s['Days Behind']||0,st=stat(s),[c1,c2]=SC[st];
   const pr=Math.round(p);
   let lab;if(d<=0)lab=`<span class="lb" style="left:4px;color:var(--ink2);font-weight:600">Ground school</span>`;
   else if(p<d-8)lab=`<span class="lb" style="left:calc(${x(p)}% + 6px);color:${c1}">${pr}</span><span class="lb" style="left:calc(${x(d)}% + 8px);color:#5b6b80">${d}</span>`;
   else lab=`<span class="lb" style="left:calc(${x(Math.max(d,p))}% + 8px);color:${c1}">${pr}<span style="color:#5b6b80;font-weight:500"> / ${d}</span></span>`;
   h+=`<div class="ctl-row" title="${esc(`${s.Student} · ${s['Actual Phase']||''} · day ${d} of training · day ${pr} on timeline · ${b} days behind · ${s.Status||''} · projected graduation ${s['Projected Graduation']||''}`)}"><div class="nm">${esc(s.Student)}<small>${esc(s['Actual Phase']||'')}</small></div><div class="tr">${d>0?`<div class="bl" style="width:${x(d)}%"></div>`:''}${p>0?`<div class="bk" style="width:${x(p)}%;background:${c1}"></div>`:''}${lab}</div><div class="db">${d<=0?'':`<span style="background:${c2};color:${c1}">${b>0?'+':''}${b}</span>`}</div></div>`});
  const ticks=[];for(let v=0;v<=max;v+=50)ticks.push(v);
  h+=`<div style="height:6px"></div><div class="ctl-axis"><div></div><div class="ax">${ticks.map(v=>`<span style="left:${x(v)}%">${v}</span>`).join('')}</div><div></div></div><div style="text-align:center;font-size:12px;color:var(--ink2)">Days from the start of flight training (21 days after arrival). Label: day on timeline / days in training.</div></div>`;
  $('#ctChart').innerHTML=h;
  $('#ctLede').innerHTML=`Each class on the Cathay timeline: for every student, how many days they have been in flight training (light blue track) against where their completed missions put them on the plan (coloured bar). When the coloured bar stops short of the light blue track, the student is behind; the colour shows how far. Plan for ${esc(cls)}: Phase I ends day ${PH[0]?PH[0]['End Day']:42}, Phase II day ${PH[1]?PH[1]['End Day']:99}, Phase III day ${PH[2]?PH[2]['End Day']:206}, graduation day ${PH.length?PH[PH.length-1]['End Day']:227}; the 280-day limit from arrival is day ${LIMIT}.${cls==='CPA32'&&D.c32?' CPA32 starts flying '+fdate(D.c32.flightStart)+' after '+D.c32.gsDays+' days of ground school, so its flight path is compressed to keep the same graduation date.':''} Data as of ${fdate((D.sched&&D.sched.asOf)||'')}.`;
  $('#ctFoot').textContent=`${cls}: arrived ${fdate(ct['Arrival Date'])}, flight training from ${fdate(ct['Flight Path Start'])}, plan graduation ${fdate(ct['Plan Graduation'])}, 280-day limit ${fdate(ct['Max End Date (280d)'])}. Days behind and status come from the Timeline / Priority_List calculation used across this site.`;
 };
 draw();})();


// ---------- Daily Analysis (first page): scheduled activities -> results ----------
(function(){const A=D.act;if(!A)return;const DY=A.days;
 const CATS=[['dual','Dual flights','#2a78d6'],['solo','Solo flights','#1baf7a'],['aatd','AATD (sim)','#6d3fc0'],['brief','Briefs / orals','#eda100']];
 const FIL={all:['dual','solo','aatd','brief'],air:['dual','solo'],dual:['dual'],solo:['solo'],aatd:['aatd'],brief:['brief']};
 const FILN={all:'All activities',air:'Aircraft flights',dual:'Dual flights',solo:'Solo flights',aatd:'AATD',brief:'Briefs / orals'};
 const CATN=Object.fromEntries(CATS.map(c=>[c[0],c[1]]));const CATC=Object.fromEntries(CATS.map(c=>[c[0],c[2]]));
 const DC={'Weather':'#2a78d6','Maintenance':'#1baf7a','Scheduling':'#d06a12','Knock-on (earlier cancellation)':'#8a8a83','Same-day swap (not a loss)':'#c9c9c3','Student':'#eb6834','Instructor staffing':'#eda100','Flight line / Safety':'#6d3fc0','Standards / check airmen':'#b040c8','Management / admin':'#52514e','Unmapped':'#d03b3b'};
 const DEPS=Object.keys(DC);
 let fil='all';let di=DY.map(d=>d.past).lastIndexOf(true);if(di<0)di=DY.length-1;
 const dl=(d,o)=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',o||{weekday:'short',day:'numeric',month:'short'});
 const pct=(a,b)=>b?Math.round(a/b*100):0;
 const S=(d,k)=>FIL[fil].reduce((s,c)=>s+(d[c][k]||0),0);
 const card=(l,v,s,c)=>`<div class="card kpi" style="border-left:4px solid ${c}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
 const chip=d=>`<span style="display:inline-block;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:650;background:${DC[d]||'#999'}22;color:${DC[d]||'#333'};border:1px solid ${DC[d]||'#999'}66;white-space:nowrap">${esc(d)}</span>`;
 const hhmm=t=>t?t.slice(0,2)+':'+t.slice(2):'';
 DY.forEach((d,i)=>$('#daSel').insertAdjacentHTML('beforeend',`<option value="${i}">${dl(d.d,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}${d.past?'':' (upcoming)'}</option>`));
 const lastPast=DY.map(d=>d.past).lastIndexOf(true);
 let c1=null,c2=null;
 function charts(){const lo=Math.max(0,lastPast-13);const W=DY.slice(lo,lastPast+1);const off=lo;const lab=W.map(d=>dl(d.d,{weekday:'short',day:'numeric'}));
  const sel={id:'dasel',beforeDatasetsDraw(ch){const i=di-off;if(i<0||i>=W.length)return;const {ctx,chartArea:a,scales:{x}}=ch;const px=x.getPixelForValue(i);const w=(a.right-a.left)/W.length;ctx.save();ctx.fillStyle='rgba(15,39,66,.08)';ctx.fillRect(px-w/2,a.top,w,a.bottom-a.top);ctx.restore()}};
  const click=(e,el,ch)=>{const p=ch.getElementsAtEventForMode(e,'index',{intersect:false},false);if(p.length){di=off+p[0].index;draw()}};
  const vals={id:'v',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';const F=getComputedStyle(document.body).fontFamily;
   ch.data.datasets.forEach((ds,k)=>{const m=ch.getDatasetMeta(k);m.data.forEach((el,i)=>{const v=ds.data[i];if(!v)return;if(ds.type==='bar'){const h=Math.abs(el.base-el.y);if(h<12)return;ctx.font='700 10.5px '+F;ctx.fillStyle='#fff';ctx.fillText(v,el.x,(el.y+el.base)/2)}else{ctx.font='700 10.5px '+F;ctx.fillStyle='#0f2742';ctx.fillText(v,el.x,el.y-10)}})});
   const a=ch.chartArea;ctx.font='700 11px '+F;W.forEach((d,i)=>{const P=S(d,'sch');if(!P)return;const r=pct(S(d,'done'),P);ctx.fillStyle=r>=75?'#0f8a4a':r>=50?'#b7791f':'#d03b3b';ctx.fillText(r+'%',ch.scales.x.getPixelForValue(i),a.top-14)});ctx.restore()}};
  if(c1)c1.destroy();
  c1=new Chart($('#daFlown'),{data:{labels:lab,datasets:[{type:'line',label:'Scheduled',data:W.map(d=>S(d,'sch')||null),borderColor:'transparent',backgroundColor:'#0f2742',pointRadius:4,showLine:false,order:0}].concat(FIL[fil].map(c=>({type:'bar',label:CATN[c]+' completed',data:W.map(d=>d[c].done),backgroundColor:CATC[c],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false,order:1})))},
   options:{layout:{padding:{top:24}},interaction:{mode:'index',intersect:false},onClick:click,scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,grace:'12%',title:{display:true,text:'Activities'}}},plugins:{legend:{display:false},tooltip:{callbacks:{title:i=>dl(W[i[0].dataIndex].d),footer:i=>{const d=W[i[0].dataIndex];return `Completed ${S(d,'done')} of ${S(d,'sch')} scheduled · cancelled ${S(d,'cnx')} · incomplete ${S(d,'inc')} · no result ${S(d,'nores')}`}}}}},plugins:[sel,vals]});
  $('#daLegF').innerHTML=FIL[fil].map(c=>`<span><i class="sw" style="background:${CATC[c]}"></i>${CATN[c]} completed</span>`).join('')+'<span><i class="sw" style="background:#0f2742;border-radius:50%;width:9px;height:9px"></i>Scheduled</span>';
  const deps=DEPS.filter(dp=>W.some(d=>d.cl.some(x=>FIL[fil].includes(x[0])&&x[7]===dp)));
  if(c2)c2.destroy();
  c2=new Chart($('#daCx'),{type:'bar',data:{labels:lab,datasets:deps.map(dp=>({label:dp,data:W.map(d=>d.cl.filter(x=>FIL[fil].includes(x[0])&&x[7]===dp).length),backgroundColor:DC[dp],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
   options:{interaction:{mode:'index',intersect:false},onClick:click,scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Cancelled activities'}}},plugins:{legend:{display:false},tooltip:{filter:i=>i.raw>0,callbacks:{title:i=>dl(W[i[0].dataIndex].d),footer:i=>'Total: '+i.reduce((a,b)=>a+b.raw,0)}}}},plugins:[sel]});
  $('#daCxLeg').innerHTML=deps.map(dp=>`<span><i class="sw" style="background:${DC[dp]}"></i>${esc(dp)}</span>`).join('');}
 function draw(){const d=DY[di],p=di>0?DY[di-1]:null;
  $('#daSel').value=di;$('#daPrev').disabled=di<=0;$('#daNext').disabled=di>=DY.length-1;
  $('#daFil').innerHTML=Object.keys(FIL).map(k=>`<button class="sotab ${k===fil?'on':''}" data-f="${k}">${FILN[k]}</button>`).join('');
  $('#daFil').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{fil=b.dataset.f;draw()});
  const R=S(d,'req'),SC=S(d,'sch'),DN=S(d,'done'),X=S(d,'cnx'),I=S(d,'inc'),NR=S(d,'nores'),UP=S(d,'up'),NS=S(d,'notS');
  const ch=(v,pv,good=true)=>{if(pv==null)return '';const df=v-pv;if(!df)return '<span class="delta neutral">same as day before</span>';return `<span class="delta ${(df>0)===good?'down-good':'up-bad'}">${df>0?'▲ +':'▼ '}${df} vs day before</span>`};
  const split=k=>FIL[fil].length>1?`<div style="font-size:11.5px;margin-top:4px">${FIL[fil].map(c=>`<span style="color:${CATC[c]};font-weight:650">${CATN[c].split(' ')[0]} ${d[c][k]}</span>`).join(' · ')}</div>`:'';
  $('#daK').innerHTML=card('Requested',R,`${NS} not scheduled`,'#8a8a83')+card('Scheduled',SC,split('sch'),'#0f2742')+
   (d.past?card('Completed',DN,split('done')+(S(d,'asm')?`<div class="small">incl. ${S(d,'asm')} solo${S(d,'asm')>1?'s':''} from Talon Ramp In (not closed out)</div>`:'')+`<div style="margin-top:4px">${ch(DN,p&&S(p,'done'))}</div>`,'#2a78d6')+card('Completion rate',SC?pct(DN,SC)+'%':'–','Completed ÷ scheduled',pct(DN,SC)>=75?'#0f8a4a':pct(DN,SC)>=50?'#eda100':'#d03b3b')+card('Cancelled',X,split('cnx'),'#d03b3b')+card('Incomplete / no result',I+NR,`${I} incomplete (no time logged) · ${NR} not closed out in ETA`,'#8a8a83'):card('Upcoming',UP,'Scheduled, not flown yet','#2a78d6'));
  // breakdown table
  const rows=FIL[fil].map(c=>[CATN[c],d[c]]);const tot={};['req','notS','sch','done','inc','cnx','nores','up'].forEach(k=>tot[k]=S(d,k));if(rows.length>1)rows.push(['Total',tot]);
  $('#daBrk').innerHTML=`<thead><tr><th>${esc(dl(d.d,{weekday:'long',day:'numeric',month:'short'}))}</th><th class="n">Requested</th><th class="n">Not scheduled</th><th class="n">Scheduled</th>${d.past?'<th class="n">Completed</th><th class="n">Incomplete</th><th class="n">Cancelled</th><th class="n">No result yet</th><th class="n">Completion</th>':'<th class="n">Upcoming</th>'}</tr></thead><tbody>`+rows.map(([n,v],i)=>`<tr${n==='Total'?' style="font-weight:700"':''}><td>${n!=='Total'?`<i class="sw" style="background:${CATS.find(c=>c[1]===n)[2]};display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px"></i>`:''}${esc(n)}</td><td class="n">${v.req}</td><td class="n">${v.notS||''}</td><td class="n">${v.sch}</td>${d.past?`<td class="n">${v.done}</td><td class="n">${v.inc||''}</td><td class="n">${v.cnx||''}</td><td class="n">${v.nores||''}</td><td class="n">${v.sch?pct(v.done,v.sch)+'%':'–'}</td>`:`<td class="n">${v.up}</td>`}</tr>`).join('')+'</tbody>';
  // cancellations list
  const cl=d.cl.filter(x=>FIL[fil].includes(x[0])).sort((a,b)=>a[4].localeCompare(b[4]));
  $('#daRsT').textContent=`Every cancellation · ${dl(d.d,{weekday:'long',day:'numeric',month:'short'})} (${cl.length})`;
  $('#daRs').innerHTML=cl.length?`<table class="da-tbl"><tr><th>Time</th><th>Type</th><th>Student</th><th>Mission</th><th>Instructor</th><th>Reason</th><th>Department</th></tr>${cl.map(x=>`<tr><td>${hhmm(x[4])}</td><td><span style="color:${CATC[x[0]]};font-weight:650">${CATN[x[0]]}</span></td><td>${esc(x[1])} <span class="small">${esc(x[2])}</span></td><td>${esc(x[3])}</td><td class="small">${esc(x[5])}</td><td><b>${esc(x[6]||'')}</b></td><td>${chip(x[7])}</td></tr>`).join('')}</table>`:`<p class="small">${d.past?'No cancellations.':'Day not flown yet.'}</p>`;
  const sumR={};cl.forEach(x=>{sumR[x[6]]=(sumR[x[6]]||0)+1});
  $('#daRsSum').innerHTML=Object.entries(sumR).sort((a,b)=>b[1]-a[1]).map(([r,n])=>`<span style="margin-right:12px"><b>${n}</b> ${esc(r)}</span>`).join('');
  const nr=d.nr.filter(x=>FIL[fil].includes(x[0])),ns=d.ns.filter(x=>FIL[fil].includes(x[0])),al=(d.al||[]).filter(x=>FIL[fil].includes(x[0]));
  $('#daOpen').innerHTML=(al.length?`<h4 class="dc7h">Counted as completed from Talon: ramped in, not closed out in ETA (${al.length})</h4><table class="da-tbl"><tr><th>Time</th><th>Type</th><th>Student</th><th>Scheduled mission</th><th>Talon (flown mission, ramp times, aircraft)</th></tr>${al.map(x=>`<tr><td>${hhmm(x[3])}</td><td>${CATN[x[0]]}</td><td>${esc(x[1])}</td><td>${esc(x[2])}</td><td class="small">${esc(x[4])}</td></tr>`).join('')}</table><p class="cap">Assumed completed because the solo shows Ramp In on the Talon dispatcher but has no completion in ETA. Talon check ${A.talon?esc(A.talon.pulled.slice(0,10)):''}.</p>`:'')+(nr.length?`<h4 class="dc7h">Scheduled with no result in ETA yet (${nr.length})</h4><table class="da-tbl"><tr><th>Time</th><th>Type</th><th>Student</th><th>Mission</th><th>Instructor</th></tr>${nr.map(x=>`<tr><td>${hhmm(x[3])}</td><td>${CATN[x[0]]}</td><td>${esc(x[1])}</td><td>${esc(x[2])}</td><td class="small">${esc(x[4])}</td></tr>`).join('')}</table>`:'')+
   (ns.length?`<h4 class="dc7h">Requested but not scheduled (${ns.length})</h4><table class="da-tbl"><tr><th>Time</th><th>Type</th><th>Student</th><th>Mission</th><th>Request status</th><th>Reason</th></tr>${ns.map(x=>`<tr><td>${hhmm(x[3])}</td><td>${CATN[x[0]]}</td><td>${esc(x[1])}</td><td>${esc(x[2])}</td><td>${esc(x[4])}</td><td class="small">${esc(x[5]||'')}</td></tr>`).join('')}</table>`:'')||'<p class="small">Every request was scheduled and has a result.</p>';
  // last 7 days
  const L7=DY.slice(Math.max(0,Math.min(di,lastPast)-6),Math.min(di,lastPast)+1);const s7=k=>L7.reduce((s,x)=>s+S(x,k),0);
  const rs7={};L7.forEach(x=>x.cl.filter(y=>FIL[fil].includes(y[0])).forEach(y=>{const k=y[6]+'|'+y[7];rs7[k]=(rs7[k]||0)+1}));
  $('#daWk').innerHTML=L7.length?`<p class="cap">${dl(L7[0].d,{day:'numeric',month:'short'})} to ${dl(L7.at(-1).d,{day:'numeric',month:'short'})} · ${FILN[fil]}</p><table class="da-tbl"><tr><td>Requested</td><td class="n">${s7('req')}</td><td class="small">${s7('notS')} not scheduled</td></tr><tr><td>Scheduled</td><td class="n">${s7('sch')}</td><td class="small">${FIL[fil].map(c=>CATN[c]+' '+L7.reduce((s,x)=>s+x[c].sch,0)).join(' · ')}</td></tr><tr><td>Completed</td><td class="n">${s7('done')} (${pct(s7('done'),s7('sch'))}%)</td><td></td></tr><tr><td>Cancelled</td><td class="n">${s7('cnx')} (${pct(s7('cnx'),s7('sch'))}%)</td><td></td></tr><tr><td>Incomplete / no result</td><td class="n">${s7('inc')+s7('nores')}</td><td class="small">${s7('inc')} incomplete · ${s7('nores')} not closed out</td></tr></table><h4 class="dc7h">Top cancellation reasons (7 days)</h4><table class="da-tbl"><tr><th>Reason</th><th>Department</th><th class="n">Count</th></tr>${Object.entries(rs7).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,n])=>{const [r,dp]=k.split('|');return `<tr><td>${esc(r)}</td><td>${chip(dp)}</td><td class="n">${n}</td></tr>`}).join('')}</table>`:'';
  $('#daLede').innerHTML=`Every Cathay activity scheduled in ETA (dual and solo flights, AATD sims, briefs and orals), matched to its result. <b>Scheduled</b> comes from the ETA schedule (Data_Flight_Schedule_API in ${esc(A.src.file)}); <b>completed, incomplete and cancelled</b> come from the ETA results in the tracking workbook. Companion missions count once per student. Results as of ${fdate(A.asOf)}.`;
  charts();}
 $('#daSel').onchange=e=>{di=+e.target.value;draw()};$('#daPrev').onclick=()=>{if(di>0){di--;draw()}};$('#daNext').onclick=()=>{if(di<DY.length-1){di++;draw()}};
 draw();})();

// ---------- SCHEDULING TOOLS from "Solo Planning Cathay.xlsx" (IP Bid Sheet, Bid Sheet, Resource Board) ----------
let __spDone=false;window.__initTools=function(){if(__spDone)return;__spDone=true;
const SP=D.spl;if(!SP){document.querySelectorAll('#v-bid-dual,#v-bid-solo,#v-resources').forEach(s=>s.insertAdjacentHTML('beforeend','<p class="callout">The Solo Planning workbook has not been loaded yet.</p>'));return}
const card=(l,v,s,c)=>`<div class="card kpi" style="border-left:4px solid ${c||'#0f2742'}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s||''}</div></div>`;
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+String(m%60).padStart(2,'0');
const stu=x=>{const m=/^(CPA\d+)\s*(.+?)\s+(\d{6})$/.exec(x||'');return m?`${m[1]} ${m[2].replace(/,(?=\S)/,', ')}`:(x||'').replace(/\s+\d{6}$/,'')};
const sid=x=>{const m=/(\d{6})$/.exec(x||'');return m?m[1]:''};
const flag=v=>/NOT CURRENT|NOT PLACED|REMOVE/i.test(v)?'color:#d03b3b;font-weight:700':/CHECK|WATCH/i.test(v)?'color:#b7791f;font-weight:700':'';
const dL=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const src=`Source: <b>${esc(SP.file)}</b> (${esc(SP.owner)}'s OneDrive)${SP.modified?` · saved ${esc(new Date(SP.modified).toLocaleString('en-US',{timeZone:'America/Phoenix',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}))} AZ`:''} · read ${esc(SP.read)}. Edit the workbook, not this page: the website is rebuilt from it.`;
document.querySelectorAll('.spsrc').forEach(e=>e.innerHTML=src);
const tbl=(head,rows,cls)=>`<table${cls?` class="${cls}"`:''}><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.join(''):`<tr><td colspan="${head.length}" class="small">None</td></tr>`}</tbody></table>`;

// ===== 1. IP BID SHEET =====
const DU=SP.dual;
$('#bdTitle').textContent=DU.title||'IP bid sheet';
$('#bdLede').innerHTML=esc(DU.note)+'<br><span class="small">'+DU.lines.map(esc).join('<br>')+'</span>';
const sm=Object.fromEntries(DU.summary.map(r=>[r.type,r]));const g=(k,f)=>(sm[k]||{})[f]||'0';
const planes=(/PLANES TO BID:\s*(\d+)/.exec(DU.lines.join(' '))||[])[1]||'–';
const sorties=(/sorties\s*(\d+)/i.exec(DU.lines.join(' '))||[])[1]||'–';
$('#bdKpis').innerHTML=[card('Planes to bid',planes,esc(((/plane cap\s*\d+/.exec(DU.lines.join(' '))||[''])[0])),'#1f6fd1'),card('Aircraft sorties',sorties,'Dual + solo + SPIC','#1f6fd1'),card('Scheduled (IP placed)',g('TOTAL','sched'),`${g('TOTAL','iph')} IP hours`,'#0f8a4a'),card('Bid manually',g('TOTAL','bid'),'Recommended, no IP filled','#d06a12'),card('Instructors working',DU.ips.filter(i=>i.rows.length).length+' of '+DU.ips.length,DU.ips.filter(i=>!i.rows.length).map(i=>i.ip.split(',')[0]).join(', ')+(DU.ips.some(i=>!i.rows.length)?' off':''),'#1f6fd1')].join('');
$('#bdSum').innerHTML=`<thead><tr><th>Type</th><th class="n">Scheduled</th><th class="n">IP hours</th><th class="n">Bid</th><th>Notes</th></tr></thead><tbody>`+DU.summary.map(r=>`<tr${r.type==='TOTAL'?' style="font-weight:700"':''}><td>${esc(r.type)}</td><td class="n">${esc(r.sched)}</td><td class="n">${esc(r.iph)}</td><td class="n">${esc(r.bid)}</td><td class="small">${esc(r.note)}</td></tr>`).join('')+'</tbody>';
{const W=[150,54,50,62,50,50,54,190,190,160,150,100,95,300];
 const H=['Instructor','Start Time','Pre-Brief','Mission Duration','Post-Brief','Total Time','End Time','Student 1','Mission 1','Student 2','Mission 2','DAY or NIGHT','Resource','Notes'];
 let h='<colgroup>'+W.map(w=>`<col style="width:${w}px">`).join('')+'</colgroup>';
 DU.ips.forEach((ip,k)=>{const off=!ip.rows.length;
  h+=`<tr><td colspan="14" class="team">${esc(ip.ip)} <span style="font-size:12px;font-weight:400;color:#555">${esc(ip.info)}</span> <span style="font-size:12px;font-weight:700;${/of 12 hrs/.test(ip.duty)&&+((/Duty ([\d.]+) of 12/.exec(ip.duty)||[])[1])>12?'color:#d03b3b':'color:#1f6fd1'}">${esc(ip.duty)}</span></td></tr>`;
  h+=`<tr>${H.map(x=>`<td class="hd b">${x}</td>`).join('')}</tr>`;
  const n=Math.max(ip.rows.length,ip.side.length,off?1:2);
  for(let i=0;i<n;i++){const r=ip.rows[i];const sd=ip.side[i]||'';
   const first=i===0?`<td class="nm">${esc(off?ip.ip+' · OFF':ip.ip)}</td>`:`<td class="c" style="font-size:10.5px;color:#444">${esc(sd)}</td>`;
   if(!r){h+=`<tr class="bdblk${off?' off':''}">${first}${'<td></td>'.repeat(13)}</tr>`;continue}
   const solo=/Solo brief/i.test(r.m1),sim=/AATD/i.test(r.res+r.m1+r.m2),spic=/SPIC/i.test(r.m1);
   const bg=solo?'background:#fff1e0':sim?'background:#efe6fb':'';
   const c=[r.start,r.pre,r.dur,r.post,r.tot,r.end,stu(r.s1),r.m1,stu(r.s2)||'',r.m2,r.dn,r.res,r.notes];
   h+=`<tr class="bdblk">${i===0?`<td class="nm">${esc(ip.ip)}</td>`:first}${c.map((v,j)=>`<td class="${[1,2,3].includes(j)?'gy ':''}${[0,1,2,3,4,5,10].includes(j)?'c':''}" style="${j>=6&&j<=9?bg:''}${j===12?flag(v):''}" title="${esc(v)}">${esc(v)}</td>`).join('')}</tr>`}
  h+=`<tr class="sep"><td colspan="14"></td></tr>`});
 $('#bdSheet').innerHTML=h;}
$('#bdSecs').innerHTML=DU.sections.map(sc=>{const solosT=/^Solos today/.test(sc.title),spic=/^Student-only SPIC/.test(sc.title);
 let head,rows;
 if(solosT){head=['#','Student','Solo','Brief IP (1 hr before)','Ramp-out → back','Day / night','SP currency (96 hrs)'];rows=sc.rows.map((r,i)=>`<tr><td class="n">${i+1}</td><td><b>${esc(stu(r.s1))}</b></td><td>${esc(r.m1)}</td><td>${esc(r.ip)}</td><td style="${flag(r.m2)}">${esc(r.m2)}</td><td>${esc(r.dn)}</td><td style="${flag(r.notes)}">${esc(r.notes)}</td></tr>`)}
 else if(spic){head=['Start','End','Student','Mission','Day / night','Resource','Notes'];rows=sc.rows.map(r=>`<tr><td>${esc(r.start)}</td><td>${esc(r.end)}</td><td><b>${esc(stu(r.s1))}</b></td><td>${esc(r.m1)}</td><td>${esc(r.dn)}</td><td>${esc(r.res)}</td><td>${esc(r.notes)}</td></tr>`)}
 else{head=['Student','Mission','Instructor / note'];rows=sc.rows.map(r=>`<tr><td><b>${esc(stu(r.s1))}</b></td><td>${esc(r.m1)}</td><td>${esc(r.m2||r.ip||r.notes)}</td></tr>`)}
 return `<div class="sechead"><h2>${esc(sc.title)}</h2><span>${sc.rows.length}</span></div><div class="tablewrap" style="max-height:none">${tbl(head,rows)}</div>`}).join('');

// ===== 2. SOLO BID SHEET =====
const SO=SP.solo;let bsI=Math.max(0,SO.days.findIndex(d=>/BID TODAY/i.test(d.status)));
function drawSolo(){const d=SO.days[bsI];if(!d)return;
 $('#bsTitle').textContent='Solo bid sheet · '+dL(d.date);
 $('#bsLede').innerHTML=esc(SO.note)+` <b>${esc(SO.team)}</b>.`;
 $('#bsDays').innerHTML=SO.days.map((x,i)=>`<button class="sotab ${i===bsI?'on':''}" data-i="${i}">${esc(new Date(x.date+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))} · ${/BOOKED/i.test(x.status)?'Booked':/BID TODAY/i.test(x.status)?'Bid today':'Projected'} (${x.rows.length})</button>`).join('');
 $('#bsDays').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{bsI=+b.dataset.i;drawSolo()});
 const xc=d.rows.filter(r=>/SOLOXC/i.test(r.m)),loc=d.rows.filter(r=>!/SOLOXC/i.test(r.m));const nc=d.rows.filter(r=>/NOT CURRENT|CHECK/i.test(r.notes));const noIP=d.rows.filter(r=>!r.ip);
 $('#bsKpis').innerHTML=[card('Solos on the sheet',d.rows.length,esc(d.status),'#0f8a4a'),card('Solo cross-countries',xc.length,'xc solos','#0f8a4a'),card('Local solos',loc.length,'2.21 / 2.24 / 2.27','#0f8a4a'),card('Currency to check',nc.length,nc.length?'NOT CURRENT or CHECK in notes':'All current','#d03b3b'),card('No IP yet',noIP.length,noIP.length?'IP column blank':'All have an IP',noIP.length?'#d06a12':'#0f8a4a'),card('Left off this day',d.left.length,d.left.length?'Listed below':'None','#8a8a83')].join('');
 const W=[32,60,235,190,150,46,60,80,520];const L='ABCDEFGH'.split('');
 const R=cells=>`<tr><td class="rh"></td>${cells}</tr>`;const td=(v,c,x)=>`<td class="${c||''}"${x||''}>${v??''}</td>`;
 let h='<colgroup>'+W.map(w=>`<col style="width:${w}px">`).join('')+'</colgroup><tr><td class="ch"></td>'+L.map(x=>`<td class="ch">${x}</td>`).join('')+'</tr>';
 h+=R(`<td colspan="2" class="b">${esc(SO.team)}</td>`+`<td colspan="6" class="pk red b">${esc(dL(d.date))} · ${esc(d.status)} · ${esc(d.count)}</td>`);
 h+=R(td('DVT','b c')+`<td colspan="7" class="dk" style="color:#fff;font-weight:700">Cathay solos · ${esc(dL(d.date))}</td>`);
 h+=R(['IP Team','Student','IP (Last name, First name)','Mission','Brief','Duration','','Notes'].map(v=>td(v,'y red b c')).join(''));
 d.rows.forEach(r=>{const isxc=/SOLOXC/i.test(r.m);h+=R(td(esc(r.team),'c')+td(esc(stu(r.s||r.stu)))+td(esc(r.ip),'y')+td(esc(r.m),'c')+td(esc(r.brief),'c')+td(esc(r.dur),'c')+td(esc(r.type||(isxc?'xc solos':'solos')),isxc?'gy c':'lav c')+td(esc(r.notes),'wrap',` style="${flag(r.notes)}"`))});
 h+=R(`<td colspan="8" class="red b" style="font-size:13px">PLEASE DO NOT ADD LINES FOR MORE SOLOS</td>`);
 $('#bsSheet').innerHTML=h;document.querySelectorAll('#bsSheet tr').forEach((tr,i)=>{if(i>0)tr.firstElementChild.textContent=i});
 let m='';
 if(d.left.length)m+=`<div class="sechead"><h2>${esc(d.leftTitle||'Left off this day')}</h2><span>${d.left.length}</span></div><div class="tablewrap" style="max-height:none">${tbl(['Student','Mission','Why'],d.left.map(r=>`<tr><td><b>${esc(stu(r.stu))}</b></td><td>${esc(r.m)}</td><td>${esc(r.why)}</td></tr>`))}</div>`;
 if(bsI===0&&(SO.actions.length||SO.repl.length)){
  m+=`<div class="sechead"><h2>${esc(SO.actTitle||'Changes to booked solos')}</h2><span>${SO.actions.filter(a=>a.act==='REMOVE').length} remove · ${SO.actions.filter(a=>a.act==='WATCH').length} watch</span></div><div class="tablewrap" style="max-height:none">${tbl(['Action','Student','IP','Mission','Ramp out','Why'],SO.actions.map(a=>`<tr><td style="${flag(a.act)}">${esc(a.act)}</td><td><b>${esc(stu(a.stu))}</b></td><td>${esc(a.ip)}</td><td>${esc(a.m)}</td><td>${esc(a.ramp)}</td><td>${esc(a.why)}</td></tr>`))}</div>`;
  if(SO.repl.length)m+=`<div class="sechead"><h2>${esc(SO.replTitle||'Replacement solos')}</h2><span>${SO.repl.length}</span></div><div class="tablewrap" style="max-height:none">${tbl(['Replaces','Student','IP','Mission','Ramp out','Notes'],SO.repl.map(a=>`<tr><td>${esc(stu(a.rep))}</td><td><b>${esc(stu(a.stu))}</b></td><td>${esc(a.ip)}</td><td>${esc(a.m)}</td><td>${esc(a.ramp)}</td><td>${esc(a.notes)}</td></tr>`))}</div>`}
 $('#bsMore').innerHTML=m;}
drawSolo();

// ===== 3. RESOURCE BOARD =====
const RB=SP.rb;const KC={dual:['#66ff66','#2f8f2f','Dual flight'],solo:['#ffb366','#c46a12','Solo'],spic:['#8fd3ff','#2a78d6','SPIC (student only)'],sim:['#c9a7f5','#7b4bc4','Sim (AATD)']};
const X0=360,X1=23*60,HW=64;const x=m=>(m-X0)/60*HW;
const rbDate=(/—\s*(\w{3}\s+[\d/]+)/.exec(RB.title)||[])[1]||'';
$('#ruLede').innerHTML=esc(RB.title)+'<br><span class="small">'+esc(RB.legend)+'</span>';
$('#ruCtl').innerHTML=`<span>Day <b>${esc(rbDate)}</b></span><span>Sites <select disabled><option>DVT</option></select></span><span>${RB.lanes.filter(l=>/^Plane/.test(l.name)&&l.items.length).length} planes used · ${RB.lanes.filter(l=>/^AATD/.test(l.name)&&l.items.length).length} AATDs used</span>`;
{let gH=`<div class="inner" style="width:${150+x(X1)}px"><div class="hdr"><div class="rcol">Resource</div>`;
 for(let h=6;h<23;h++)gH+=`<div class="h" style="width:${HW}px">${esc(rbDate.replace(/\/\d{4}$/,''))}<br>${String(h).padStart(2,'0')}:00</div>`;gH+='</div>';
 const blk=it=>{const [bg,bd]=KC[it.kind]||KC.dual;return `<div class="blk" style="left:${x(it.s)}px;width:${Math.max(4,x(it.e)-x(it.s))}px;background:${bg};border-color:${bd}" title="${esc(it.txt)}"><b>${hm(it.s)}-${hm(it.e)}</b> ${esc(it.m)}<br>S1: ${esc(stu(it.stu))}<br>${it.kind==='solo'?'Brief: '+esc(it.ip||'–'):it.kind==='spic'?'Student only':'IP: '+esc(it.ip||'–')}</div>`};
 RB.lanes.forEach(l=>{const nr=l.name==='No Resource';gH+=`<div class="${nr?'nores':'row'}" style="height:46px"><div class="rcol">${esc(l.name)}${l.items.length||nr?'':' <span class="small">free</span>'}</div><div class="lane" style="position:relative;width:${x(X1)}px">${l.items.map(blk).join('')}</div></div>`});
 $('#ruGrid').innerHTML=gH+'</div>';}
$('#ruLeg').innerHTML=Object.values(KC).map(([bg,bd,l])=>`<span><i style="background:${bg};border:1px solid ${bd}"></i>${l}</span>`).join('');
{const it=RB.lanes.filter(l=>/^Plane|^No Resource/.test(l.name)).flatMap(l=>l.items);const sims=RB.lanes.filter(l=>/^AATD/.test(l.name)).flatMap(l=>l.items);
 const fh=it.reduce((s,q)=>s+q.e-q.s,0)/60;const cnt=k=>it.filter(q=>q.kind===k).length;
 $('#ruKpis').innerHTML=[card('Aircraft sorties',it.length,`${cnt('dual')} dual · ${cnt('solo')} solo · ${cnt('spic')} SPIC`,'#d06a12'),card('Planes used',RB.lanes.filter(l=>/^Plane/.test(l.name)&&l.items.length).length,'Numbered for planning; tails assigned in Talon','#d06a12'),card('Aircraft block hours',Math.round(fh*10)/10,'Sum of blocks on planes','#d06a12'),card('Sim sessions',sims.length,`${RB.lanes.filter(l=>/^AATD/.test(l.name)&&l.items.length).length} of ${RB.lanes.filter(l=>/^AATD/.test(l.name)).length} AATDs used`,'#7b4bc4'),card('No resource',(RB.lanes.find(l=>l.name==='No Resource')||{items:[]}).items.length,'Needs a plane','#d03b3b')].join('');}
$('#ruLine').innerHTML=`<thead><tr><th>Resource</th><th>In order (time · student · mission · IP)</th><th class="n">Items</th><th class="n">Hours</th><th>First / last</th></tr></thead><tbody>`+RB.lanes.map(l=>{const it=l.items;return `<tr><td><b>${esc(l.name)}</b></td><td>${it.length?it.map(q=>`<span style="background:${(KC[q.kind]||KC.dual)[0]}55;padding:1px 4px;border-radius:4px;white-space:nowrap">${hm(q.s)}-${hm(q.e)} ${esc(stu(q.stu))} <span class="small">${esc(q.m)} · ${esc(q.ip||'–')}</span></span>`).join(' → '):'<span class="small">free</span>'}</td><td class="n">${it.length}</td><td class="n">${Math.round(it.reduce((s,q)=>s+q.e-q.s,0)/6)/10}</td><td>${it.length?hm(it[0].s)+' / '+hm(it[it.length-1].e):'–'}</td></tr>`}).join('')+'</tbody>';

// ===== downloads =====
const XL=(function(){
 const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
 const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
 const enc=new TextEncoder();
 function zip(files){const parts=[],cd=[];let off=0;
  files.forEach(f=>{const name=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data,c=crc(data);
   const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,c,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,name.length,true);
   parts.push(new Uint8Array(h.buffer),name,data);
   const d=new DataView(new ArrayBuffer(46));d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint32(16,c,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,name.length,true);d.setUint32(42,off,true);
   cd.push(new Uint8Array(d.buffer),name);off+=30+name.length+data.length});
  const cdl=cd.reduce((s,a)=>s+a.length,0);const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdl,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,new Uint8Array(e.buffer)])}
 const x=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
 const col=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
 // style key: {b,fill,color,c(center),w(wrap),bd(border),sz}
 function build(sheets){const st=[{}],key=o=>JSON.stringify(o||{});const idx={};idx[key({})]=0;
  const sid=o=>{const k=key(o);if(idx[k]==null){idx[k]=st.length;st.push(o||{})}return idx[k]};
  const ws=sheets.map(sh=>{let r='';sh.rows.forEach((row,ri)=>{if(!row)return;r+=`<row r="${ri+1}"${sh.h&&sh.h[ri]?` ht="${sh.h[ri]}" customHeight="1"`:''}>`;
    row.forEach((c,ci)=>{if(c==null)return;const o=typeof c==='object'&&!Array.isArray(c)?c:{v:c};const s=sid(o.s);const ref=col(ci)+(ri+1);
     if(o.v===''||o.v==null)r+=`<c r="${ref}" s="${s}"/>`;else if(typeof o.v==='number')r+=`<c r="${ref}" s="${s}"><v>${o.v}</v></c>`;else r+=`<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${x(o.v)}</t></is></c>`});r+='</row>'});
   return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"${sh.freeze?'><pane ySplit="'+sh.freeze+'" topLeftCell="A'+(sh.freeze+1)+'" activePane="bottomLeft" state="frozen"/></sheetView>':'/>'}</sheetViews><cols>${(sh.w||[]).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${r}</sheetData>${sh.merge&&sh.merge.length?`<mergeCells count="${sh.merge.length}">${sh.merge.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`:''}<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`});
  const fonts=[],fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],xfs=[];
  st.forEach(o=>{fonts.push(`<font>${o.b?'<b/>':''}<sz val="${o.sz||10}"/><color rgb="FF${o.color||'000000'}"/><name val="Calibri"/></font>`);
   let fi=0;if(o.fill){fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="FF${o.fill}"/><bgColor indexed="64"/></patternFill></fill>`);fi=fills.length-1}
   xfs.push(`<xf numFmtId="0" fontId="${fonts.length-1}" fillId="${fi}" borderId="${o.bd===false?0:1}" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"${o.c?' horizontal="center"':''}${o.w?' wrapText="1"':''}/></xf>`)});
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fills.join('')}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFA6A6A6"/></left><right style="thin"><color rgb="FFA6A6A6"/></right><top style="thin"><color rgb="FFA6A6A6"/></top><bottom style="thin"><color rgb="FFA6A6A6"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const files=[{name:'[Content_Types].xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
   {name:'_rels/.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
   {name:'xl/workbook.xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${x(s.name.slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`},
   {name:'xl/_rels/workbook.xml.rels',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
   {name:'xl/styles.xml',data:styles}].concat(ws.map((d,i)=>({name:`xl/worksheets/sheet${i+1}.xml`,data:d})));
  return zip(files)}
 return{build}})();
async function saveFile(name,blob){try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:name,data:blob});return'saved'}}catch(e){if(e&&e.code==='declined')return'declined';if(e&&!['unavailable','not_granted','capability_disabled','capability_removed'].includes(e.code))return'error: '+(e.message||e.code)}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return'saved'}
const HS={b:1,fill:'D9D9D9',c:1,w:1,sz:9},TT={b:1,sz:14,bd:false};
const dualRows=()=>{const out=[];DU.ips.forEach(ip=>ip.rows.forEach((r,i)=>out.push([i?'':ip.ip,r.start,r.pre,r.dur,r.post,r.tot,r.end,stu(r.s1),r.m1,stu(r.s2),r.m2,r.dn,r.res,r.notes])));return out};
const soloDay=()=>SO.days[bsI]||SO.days[0];
const lineRows=()=>RB.lanes.flatMap(l=>l.items.map(q=>[l.name,hm(q.s),hm(q.e),KC[q.kind][2],stu(q.stu),q.m,q.ip]));
function makeXlsx(){const sh=[];
 const r1=[[{v:DU.title,s:TT}],['Instructor','Start','Pre','Dur','Post','Total','End','Student 1','Mission 1','Student 2','Mission 2','Day/Night','Resource','Notes'].map(v=>({v,s:HS}))].concat(dualRows().map(r=>r.map((v,j)=>({v,s:j===0&&v?{b:1,fill:'FFFF00'}:[1,2,3,4,5,6].includes(j)?{c:1}:{}}))));
 sh.push({name:'IP Bid Sheet',rows:r1,w:[24,7,6,6,6,6,7,28,32,26,24,14,14,70],freeze:2});
 const d=soloDay();const r2=[[{v:`Solo bid sheet · ${dL(d.date)} · ${d.status}`,s:TT}],['IP Team','Student','IP (Last name, First name)','Mission','Brief','Duration','Type','Notes'].map(v=>({v,s:{b:1,color:'FF0000',fill:'FFFF00',c:1}}))].concat(d.rows.map(r=>[{v:r.team,s:{c:1}},{v:stu(r.stu)},{v:r.ip,s:{fill:'FFFF00'}},{v:r.m,s:{c:1}},{v:+r.brief||r.brief,s:{c:1}},{v:+r.dur||r.dur,s:{c:1}},{v:r.type,s:{fill:'D9D9D9',c:1}},{v:r.notes,s:{w:1,sz:9}}]));
 sh.push({name:'Solo Bid Sheet',rows:r2,w:[8,30,26,20,6,8,10,80],freeze:2});
 const r3=[[{v:RB.title,s:TT}],['Resource','Start','End','Type','Student','Mission','IP / brief'].map(v=>({v,s:HS}))].concat(lineRows().map(r=>r.map((v,j)=>({v,s:[1,2].includes(j)?{c:1}:{}}))));
 sh.push({name:'Resource Board',rows:r3,w:[14,8,8,18,30,20,26],freeze:2});
 return XL.build(sh)}
function makePdf(){const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape',unit:'pt',format:'letter'});let first=true;
 const page=(t,s)=>{if(!first)doc.addPage();first=false;doc.setFontSize(13);doc.setFont(undefined,'bold');doc.text(t,30,30);doc.setFontSize(8.5);doc.setFont(undefined,'normal');doc.text(doc.splitTextToSize(s||'',730),30,44)};
 const T=(head,body,o)=>doc.autoTable(Object.assign({head:[head],body,startY:66,margin:{left:24,right:24},styles:{fontSize:7.2,cellPadding:2,lineColor:[166,166,166],lineWidth:0.4},headStyles:{fillColor:[217,217,217],textColor:20,fontStyle:'bold'},theme:'grid'},o||{}));
 page(DU.title,DU.lines.join('   ')); T(['Instructor','Start','Pre','Dur','End','Student 1','Mission 1','Student 2','Mission 2','Day/Night','Resource','Notes'],dualRows().map(r=>[r[0],r[1],r[2],r[3],r[6],r[7],r[8],r[9],r[10],r[11],r[12],r[13]]),{columnStyles:{0:{fontStyle:'bold',fillColor:[255,255,0],cellWidth:80},11:{cellWidth:170}}});
 const d=soloDay();page(`Solo bid sheet · ${dL(d.date)} · ${d.status}`,SO.team);T(['IP Team','Student','IP','Mission','Brief','Duration','Type','Notes'],d.rows.map(r=>[r.team,stu(r.stu),r.ip,r.m,r.brief,r.dur,r.type,r.notes]),{columnStyles:{2:{fillColor:[255,255,0]},7:{cellWidth:260}}});
 page(RB.title,RB.legend);T(['Resource','Start','End','Type','Student','Mission','IP / brief'],lineRows());
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFontSize(7);doc.text(`AeroGuard FTC · Cathay scheduling · from ${SP.file} · confidential · page ${i} of ${n}`,30,doc.internal.pageSize.getHeight()-14)}
 return doc.output('blob')}
const tag=()=>((DU.title.match(/(\d+)\/(\d+)\/(\d{4})/)||[]).slice(1).join('-'))||'schedule';
const msg=m=>document.querySelectorAll('.dlmsg').forEach(e=>e.textContent=m?'Download did not work: '+m:'');
document.querySelectorAll('.spx').forEach(b=>b.onclick=async()=>{const o=b.textContent;b.textContent='Building…';try{const r=await saveFile(`Cathay_Bid_Sheets_${tag()}.xlsx`,makeXlsx());b.textContent=r==='saved'?'Excel saved ✓':o;if(r!=='saved'&&r!=='declined')msg(r)}catch(e){msg(e.message)}setTimeout(()=>b.textContent=o,2500)});
document.querySelectorAll('.spp').forEach(b=>b.onclick=async()=>{const o=b.textContent;b.textContent='Building…';try{const r=await saveFile(`Cathay_Bid_Sheets_${tag()}.pdf`,makePdf());b.textContent=r==='saved'?'PDF saved ✓':o;if(r!=='saved'&&r!=='declined')msg(r)}catch(e){msg(e.message)}setTimeout(()=>b.textContent=o,2500)});
window.__sp={makeXlsx,makePdf};
};

// ---------- Cancellation Analysis (codes -> responsible department) ----------
(function(){const A=D.cnxa;if(!A)return;let wn='90',ct='all';const CTN={all:'All activities',flight:'Aircraft flights',aatd:'AATD',brief:'Briefs / orals'};
 const DEPS=['Weather','Maintenance','Scheduling','Knock-on (earlier cancellation)','Same-day swap (not a loss)','Student','Instructor staffing','Flight line / Safety','Standards / check airmen','Management / admin'];
 const DC={'Weather':'#2a78d6','Maintenance':'#1baf7a','Scheduling':'#d06a12','Knock-on (earlier cancellation)':'#8a8a83','Same-day swap (not a loss)':'#c9c9c3','Student':'#eb6834','Instructor staffing':'#eda100','Flight line / Safety':'#6d3fc0','Standards / check airmen':'#b040c8','Management / admin':'#52514e','Unmapped':'#d03b3b'};
 const OWN={'Weather':'Ops / dispatch (uncontrollable)','Maintenance':'Maintenance + dispatch','Scheduling':'Scheduling team','Knock-on (earlier cancellation)':'Owner of the earlier cause','Same-day swap (not a loss)':'Scheduling (not a lost flight)','Student':'Training managers / student services','Instructor staffing':'Chief instructor / team leads','Flight line / Safety':'Flight line + Safety office','Standards / check airmen':'Standards (check airmen)','Management / admin':'Management'};
 const chip=d=>`<span style="display:inline-block;padding:1px 8px;border-radius:10px;font-size:11.5px;font-weight:650;background:${DC[d]||'#999'}22;color:${d==='Same-day swap (not a loss)'?'#52514e':DC[d]||'#333'};border:1px solid ${DC[d]||'#999'}66">${esc(d)}</span>`;
 const card=(l,v,s,c)=>`<div class="card kpi" style="border-left:4px solid ${c}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`;
 const pct=(a,b)=>b?Math.round(a/b*100):0;
 const wl=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 let chD=null,chW=null;
 function draw(){const W=(A.wc&&A.wc[ct]?A.wc[ct][wn]:A.win[wn]),dep=W.dept,lost=W.cnx;const g=k=>dep[k]||0;
  $('#caTabs').innerHTML=['7','30','90'].map(k=>`<button class="sotab ${k===wn?'on':''}" data-w="${k}">Last ${k} days</button>`).join('');
  $('#caTabs').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{wn=b.dataset.w;draw()});
  $('#caTabs').insertAdjacentHTML('beforeend','<span style="width:14px"></span>'+Object.keys(CTN).map(k=>`<button class="sotab ${k===ct?'on':''}" data-c="${k}">${CTN[k]}</button>`).join(''));$('#caTabs').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ct=b.dataset.c;draw();drawWk()});
  const fix=lost-g('Weather')-g('Same-day swap (not a loss)');
  $('#caK').innerHTML=card('Scheduled',W.sched,`${CTN[ct]}, last ${wn} days (from ETA results)`,'#0f2742')+card('Cancelled',lost,`${pct(lost,W.sched)}% of scheduled`,'#d03b3b')+card('Weather',g('Weather'),`${pct(g('Weather'),lost)}% of cancellations · uncontrollable`,DC.Weather)+card('Fixable causes',fix,`Everything except weather and same-day swaps (${pct(fix,lost)}%)`,'#d06a12')+card('Scheduling',g('Scheduling'),`${g('Scheduling')?((W.code['IP Day Off/ Vac']||0)+' were IP Day Off/ Vac'):''}`,DC.Scheduling)+card('Maintenance',g('Maintenance'),`${W.code['N/A Aircraft']||0} N/A Aircraft · ${W.code['MX - Aircraft']||0} MX - Aircraft`,DC.Maintenance);
  const ds=DEPS.filter(d=>g(d)).sort((a,b)=>g(b)-g(a));
  if(chD)chD.destroy();
  chD=new Chart($('#caDept'),{type:'bar',data:{labels:ds.map(d=>d),datasets:[{data:ds.map(g),backgroundColor:ds.map(d=>DC[d]),borderRadius:3,barThickness:22}]},
   options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:70}},scales:{x:{beginAtZero:true,title:{display:true,text:'Cancelled activities'}},y:{grid:{display:false}}},plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>`${c.raw} cancelled (${pct(c.raw,lost)}% of cancellations) · owner: ${OWN[ds[c.dataIndex]]||''}`}}}},
   plugins:[{id:'v',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='600 11.5px '+getComputedStyle(document.body).fontFamily;ctx.fillStyle='#1b2430';ctx.textBaseline='middle';ch.getDatasetMeta(0).data.forEach((b,i)=>ctx.fillText(`${ch.data.datasets[0].data[i]} (${pct(ch.data.datasets[0].data[i],lost)}%)`,b.x+6,b.y));ctx.restore()}}]});
  // code table
  const rows=A.map.map(m=>({...m,n:W.code[m.code]||0,all:A.allCodes[m.code]||0})).sort((a,b)=>DEPS.indexOf(a.dept)-DEPS.indexOf(b.dept)||b.n-a.n||b.all-a.all);
  $('#caCodes').innerHTML=`<thead><tr><th>Code (as in ETA)</th><th>Responsible department</th><th>Owner</th><th class="n">${CTN[ct]}, ${wn} d</th><th class="n">All events since Jun</th><th>Why (official definition)</th></tr></thead><tbody>`+rows.map(r=>`<tr${r.n||r.all?'':' style="color:#8a8a83"'}><td><b>${esc(r.code)}</b></td><td>${chip(r.dept)}</td><td class="small">${esc(OWN[r.dept]||'')}</td><td class="n">${r.n||''}</td><td class="n">${r.all||''}</td><td class="small">${esc(r.why)}</td></tr>`).join('')+'</tbody>';
  // knock-on trace
  const tr=Object.entries(W.trace||{}).sort((a,b)=>b[1]-a[1]);const tk=tr.reduce((s,x)=>s+x[1],0);
  $('#caTrace').innerHTML=`<p class="cap">${tk} flights cancelled as "Prev Msn CX/INC" in the last ${wn} days, traced to the student's previous cancellation or incomplete within 3 days.</p><table><thead><tr><th>Earlier cause</th><th class="n">Flights</th><th class="n">Share</th></tr></thead><tbody>${tr.map(([k,v])=>`<tr><td>${DC[k]?chip(k):esc(k)}</td><td class="n">${v}</td><td class="n">${pct(v,tk)}%</td></tr>`).join('')||'<tr><td colspan="3" class="small">None</td></tr>'}</tbody></table>`;
  // discrepancies with live counts
  const c=k=>W.code[k]||0;
  const DQ=[['Grouped as Instructor in older reports, but the definition is a scheduling error','IP Day Off/ Vac, Crew RestViolate',`${c('IP Day Off/ Vac')+c('Crew RestViolate')} flights; students who still flew that day after an IP Day Off/ Vac: ${W.ipOffFlew}`,'Now under Scheduling on this page. Check IP days off and rest before the bid is entered'],
   ['Counted as a cancellation, but it is a swap','Resched Same Day',`${c('Resched Same Day')} flights; ${W.reschFlew} of those students still flew that day`,'Shown as "Same-day swap (not a loss)"; leave out of the loss rate'],
   ['Knock-on code hides the first cause','Prev Msn CX/INC',`${c('Prev Msn CX/INC')} flights`,'Traced above to the earlier cause'],
   ['Squawks coded as N/A Aircraft; MX - Aircraft unused','N/A Aircraft, MX - Aircraft',`${c('N/A Aircraft')} vs ${c('MX - Aircraft')}`,'Dispatch: squawk = MX - Aircraft, none available = N/A Aircraft'],
   ['Weather codes on ground lessons','WX codes on orals',`${W.oralWx} orals`,'Convert to a sim or brief, or use Resched Same Day'],
   ['Sim code on aircraft flights','N/A FTD',`${W.naftdFlight} flights`,'Use N/A Aircraft or MX - Aircraft'],
   ['Code in use but not on the official list','Bidding Error',`${c('Bidding Error')} flights`,'Add a definition or fold into Wrong Msn/Res/Tm'],
   ['Solo share of wind cancellations','WX - Winds',`${W.windsSolo} of ${W.winds} were solos`,'Check dual wind cancellations against the METARs and dual limits']];
  $('#caDisc').innerHTML='<thead><tr><th>Discrepancy</th><th>Codes</th><th>Last '+wn+' days</th><th>Fix</th></tr></thead><tbody>'+DQ.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="small">${esc(r[3])}</td></tr>`).join('')+'</tbody>';
  $('#caLede').innerHTML=`Why Cathay activities get cancelled, by the department responsible. Each ETA cancellation code is assigned to the department that owns the cause in the Operations Center definitions ("Mission Cancellation Reasons"), not the person named in the code. CPA29, CPA30 and CPA32, terminated students excluded; pick aircraft flights, AATD or briefs/orals above. Data as of ${fdate(A.asOf)}.`;
 }
 draw();
 // weekly trend (12 weeks), departments stacked
 function drawWk(){const ws=(A.wkc&&A.wkc[ct])||A.weeks;const order=DEPS.filter(d=>ws.some(w=>w[d]));if(chW)chW.destroy();
 chW=new Chart($('#caWeek'),{type:'bar',data:{labels:ws.map(w=>wl(w.start)),datasets:order.map(d=>({label:d,data:ws.map(w=>w[d]||0),backgroundColor:DC[d],borderColor:'#fcfcfb',borderWidth:{top:1},borderSkipped:false}))},
  options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},title:{display:true,text:'Week starting'}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Cancelled activities'}}},plugins:{legend:{display:false},tooltip:{filter:i=>i.raw>0,callbacks:{footer:i=>'Total: '+i.reduce((a,b)=>a+b.raw,0)}}}}});
 $('#caLeg').innerHTML=order.map(d=>`<span><i class="sw" style="background:${DC[d]}"></i>${esc(d)}</span>`).join('');}
 drawWk();
 $('#caNext').innerHTML=[['Scheduling','Check IP days off, leave, rest and duty before the bid is entered; review Wrong Msn/Res/Tm entries for a pattern.'],['Maintenance','Code squawks as MX - Aircraft; compare N/A Aircraft days with the down-aircraft history to separate over-booking from maintenance.'],['Knock-on (earlier cancellation)','Report under the earlier cause; look in ETA at knock-ons with no earlier cancellation within 3 days.'],['Weather','Keep weather codes off orals and briefs; check dual wind cancellations against the METARs.'],['Student','Track repeat SP Sick students.'],['Instructor staffing','For part-day sickness move the student to another IP or a sim.'],['Standards / check airmen','Keep IP qualifications current before they lapse.']].map(([d,t])=>`<li>${chip(d)} ${esc(t)}</li>`).join('');
})();

// ---------- Missions & Goals (Excel tab "Missions & Goals" + Missions_Calc) ----------
(function(){const M=D.mg;if(!M)return;const $=s=>document.querySelector(s);
 const CC={CPA30:'#eb6834',CPA29:'#2a78d6',CPA32:'#1baf7a'};const ST={Critical:'#d03b3b',Behind:'#ec835a','On Track':'#0ca30c',Ahead:'#0b6a0b'};
 const f0=v=>v==null?'–':Math.round(v).toLocaleString();const f1=v=>v==null?'–':(+v).toFixed(1);
 const dl=(d,o)=>d&&/^\d{4}-/.test(d)?new Date(d+'T00:00:00').toLocaleDateString('en-GB',o||{day:'numeric',month:'short',year:'numeric'}):(d||'–');
 const K=M.kpi;const kv=s=>K.find(k=>k.h.startsWith(s))||{};
 const should=kv('Should').v,done=kv('Completed to date').v,pct=should?done/should:0;
 $('#mgLede').innerHTML=`From the <b>Missions &amp; Goals</b> tab of the tracker workbook, data as of <b>${dl(M.asOf)}</b>. ${esc(M.sub.replace(/ · data as of.*$/,''))}. Planned completion = plan graduation, day 248 from arrival (hard limit day 280).`;
 const last=M.wk.at(-1),mu4=kv('Avg made up').v;
 $('#mgHero').innerHTML=`<div><div class="small" style="text-transform:uppercase;letter-spacing:.4px;font-weight:600;color:var(--ink2)">Completed vs plan</div><div class="big">${Math.round(pct*100)}%</div><div class="small">${f0(done)} of ${f0(should)} missions the plan says should be done</div></div>
  <div style="flex:1;min-width:280px"><div class="mg-bar"><i style="width:${pct*100}%;background:linear-gradient(90deg,#2a78d6,#1baf7a)"></i></div>
  <div style="display:flex;justify-content:space-between;margin-top:6px" class="small"><span><b style="color:#d03b3b">${f0(should-done)} missions behind</b> (${kv('Missions behind').s})</span><span>Last week ${f0(last.done)} done · plan needed ${f0(last.plan)}</span></div></div>
  <div style="min-width:220px"><div class="small" style="text-transform:uppercase;letter-spacing:.4px;font-weight:600;color:var(--ink2)">Trend</div><div style="font-size:22px;font-weight:700;color:${mu4<0?'#d03b3b':'#0ca30c'}">${mu4<0?'▼ Falling behind':'▲ Catching up'}</div><div class="small">${mu4>0?'+':''}${f0(mu4)} missions a week vs plan (last 4 weeks)</div></div>`;
 const tone=k=>{const v=k.v;if(/Made up|Avg made/.test(k.h))return v<0?'#d03b3b':'#0ca30c';if(/behind/.test(k.h))return '#d03b3b';if(/Needed/.test(k.h))return '#ec835a';if(/caught up|Catch-up/.test(k.h))return '#0f2742';return '#2a78d6'};
 const K2=K.filter(k=>!/@ goal/i.test(k.h)).map(k=>Object.assign({},k,{s:String(k.s||'').replace(/Goal \d+ · /,'').replace(/ · now \d+\/wk/,'').replace(/vs goal \d+/,'')}));
 $('#mgK').innerHTML=K2.map(k=>`<div class="card kpi" style="border-left:4px solid ${tone(k)}"><div class="lab">${esc(k.h)}</div><div class="val" style="${typeof k.v==='string'&&!/^\d{4}-/.test(k.v)?'font-size:19px':''}">${typeof k.v==='number'?((/Made up|Avg made/.test(k.h)&&k.v>0?'+':'')+(Number.isInteger(k.v)?f0(k.v):f1(k.v))):esc(/^\d{4}-/.test(k.v)?dl(k.v):k.v)}</div><div class="sub">${esc(k.s||'')}</div></div>`).join('');
 const lbl={id:'mglbl',afterDatasetsDraw(c,a,o){if(!o||!o.on)return;const x=c.ctx;x.save();x.font='600 11px '+Chart.defaults.font.family;x.textAlign='center';
   c.data.datasets.forEach((ds,di)=>{if(ds.type==='line'||ds.noLbl)return;const m=c.getDatasetMeta(di);if(m.hidden)return;m.data.forEach((b,i)=>{const v=ds.data[i];if(v==null)return;const h=c.options.indexAxis==='y';x.fillStyle='#3a3a36';
     if(h){x.textAlign=v<0?'right':'left';x.fillText((v>0?'+':'')+Math.round(v),b.x+(v<0?-4:4),b.y+4)}else x.fillText((o.sign&&v>0?'+':'')+(o.dec?(+v).toFixed(1):Math.round(v)),b.x,v<0?b.y+13:b.y-5)})});x.restore()}};
 const wl=M.wk.map(w=>dl(w.e,{day:'numeric',month:'short'}));
 new Chart($('#mgWk'),{type:'bar',data:{labels:wl,datasets:[{label:'Completed',data:M.wk.map(w=>w.done),backgroundColor:M.wk.map(w=>w.done>=w.plan?'#1baf7a':'#2a78d6'),borderRadius:5,order:2},
   {type:'line',label:'Plan needs',data:M.wk.map(w=>w.plan),borderColor:'#0b0b0b',borderDash:[5,4],borderWidth:1.5,pointRadius:0,order:1}]},
  options:{maintainAspectRatio:false,layout:{padding:{top:18}},plugins:{mglbl:{on:1},legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index',intersect:false,callbacks:{title:i=>{const w=M.wk[i[0].dataIndex];return `Week ${w.wk}: ${dl(w.s,{day:'numeric',month:'short'})} to ${dl(w.e,{day:'numeric',month:'short'})} · ${w.stu} students`},label:i=>`${i.dataset.label}: ${f0(i.raw)}`}}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,title:{display:true,text:'Missions per week'}}}},plugins:[lbl]});
 new Chart($('#mgCum'),{type:'line',data:{labels:wl,datasets:[{label:'Plan (should have completed)',data:M.wk.map(w=>w.expC),borderColor:'#0b0b0b',borderDash:[5,4],borderWidth:2,pointRadius:0,fill:false},
   {label:'Actual completed',data:M.wk.map(w=>w.actC),borderColor:'#2a78d6',backgroundColor:'rgba(208,59,59,.14)',borderWidth:3,pointRadius:2,fill:'-1'}]},
  options:{maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index',intersect:false,callbacks:{label:i=>`${i.dataset.label}: ${f0(i.raw)}`,footer:i=>`Behind plan: ${f0(M.wk[i[0].dataIndex].behind)} missions`}}},scales:{x:{grid:{display:false}},y:{title:{display:true,text:'Cumulative missions'}}}}});
 new Chart($('#mgMu'),{type:'bar',data:{labels:wl,datasets:[{label:'Made up / lost',data:M.wk.map(w=>w.mu),backgroundColor:M.wk.map(w=>w.mu>=0?'#0ca30c':'#d03b3b'),borderRadius:4}]},
  options:{maintainAspectRatio:false,layout:{padding:{top:16,bottom:4}},plugins:{mglbl:{on:1,sign:1},legend:{display:false},tooltip:{callbacks:{label:i=>`${i.raw>0?'+':''}${f0(i.raw)} missions vs plan`}}},scales:{x:{grid:{display:false}},y:{title:{display:true,text:'Missions vs plan'}}}},plugins:[lbl]});
 const MR=M.mon.rows;new Chart($('#mgMon'),{type:'bar',data:{labels:MR.map(r=>r.lab),datasets:[...M.mon.cols.map((c,j)=>({label:c,data:MR.map(r=>r.v[j]),backgroundColor:CC[c],borderRadius:4}))]},
  options:{maintainAspectRatio:false,layout:{padding:{top:16}},plugins:{mglbl:{on:1,dec:1},legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{label:i=>`${i.dataset.label}: ${i.raw==null?'not started':f1(i.raw)+' per student'}`,footer:i=>{const r=MR[i[0].dataIndex];return `All students: ${f1(r.avg)} avg · ${f0(r.tot)} missions · ${r.n} students`}}}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,suggestedMax:24,title:{display:true,text:'Missions / student / month'}}}},plugins:[lbl]});
 const P=M.proj,cg=(M.items.find(x=>/@ goal/.test(x[0]))||[])[1];
 $('#mgProjCap').innerHTML=`Cumulative missions for all students over the next 52 weeks. <b>Black dashed</b> = plan. <b style="color:#d03b3b">Red</b> = at today's pace (each student's last 28 days): catch-up <b>${esc(kv('Catch-up date @ current').v||'')}</b>; the gap keeps growing.`;
 new Chart($('#mgProj'),{type:'line',data:{labels:P.map(p=>dl(p.e,{day:'numeric',month:'short',year:'2-digit'})),datasets:[
   {label:'Plan',data:P.map(p=>p.exp),borderColor:'#0b0b0b',borderDash:[5,4],borderWidth:2,pointRadius:0},
   {label:'At current pace',data:P.map(p=>p.pace),borderColor:'#d03b3b',backgroundColor:'rgba(208,59,59,.10)',borderWidth:3,pointRadius:0,fill:{target:0,above:'rgba(0,0,0,0)',below:'rgba(208,59,59,.10)'}}]},
  options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{label:i=>`${i.dataset.label}: ${f0(i.raw)}`,footer:i=>{const p=P[i[0].dataIndex];return `Gap at current pace: ${f0(p.exp-p.pace)}`}}}},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:13}},y:{title:{display:true,text:'Cumulative missions'}}}}});
 $('#mgCls').innerHTML=M.cls.map(c=>{const [cl,n,arr,sh,dn,ab,bps,l7,pace,need,nb,cu]=c;const p=sh?dn/sh:0;const col=CC[cl]||'#0f2742';const mx=Math.max(need||0,pace||0)*1.15;
  return `<div class="card" style="border-top:4px solid ${col}"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="margin:0">${esc(cl)}</h3><span class="small">${n} students${arr?' · arrived '+dl(arr,{day:'numeric',month:'short'}):''}</span></div>
  <div style="display:flex;align-items:baseline;gap:10px;margin:10px 0 4px"><span style="font-size:30px;font-weight:750">${Math.round(p*100)}%</span><span class="small">${f0(dn)} of ${f0(sh)} missions</span></div>
  <div class="mg-bar"><i style="width:${p*100}%;background:${col}"></i></div>
  <div class="small" style="margin:6px 0 12px"><b style="color:#d03b3b">${f0(-ab)} behind</b> (${f1(-bps)} per student) · ${nb} of ${n} students behind plan · ${f0(l7)} done last 7 days</div>
  <div class="small" style="margin-bottom:4px">Missions per student per month</div>
  <div class="mg-pace" title="Pace ${f1(pace)} · needed ${f1(need)}"><i style="width:${pace/mx*100}%;background:${col}"></i><b style="left:${need/mx*100}%"></b></div>
  <div class="small" style="margin-top:5px">Pace <b>${f1(pace)}</b> · needed <b>${f1(need)}</b> to close the gap in ${M.horizon} weeks (black tick)</div></div>`}).join('');
 let fil='all';const CL=['all',...new Set(M.stu.map(s=>s[1]))];
 $('#mgFil').innerHTML=CL.map(c=>`<button class="sotab${c===fil?' on':''}" data-c="${c}">${c==='all'?'All classes':c}</button>`).join('');
 let ch=null;
 const draw=()=>{const S=M.stu.filter(s=>fil==='all'||s[1]===fil).slice().sort((a,b)=>a[6]-b[6]);
  $('#mgStuSub').textContent=`${S.length} students · ${S.filter(s=>s[6]<0).length} behind plan · data as of ${dl(M.asOf)}`;
  $('#mgStuBox').style.height=Math.max(260,S.length*17+60)+'px';if(ch)ch.destroy();
  ch=new Chart($('#mgStu'),{type:'bar',data:{labels:S.map(s=>s[0]+(fil==='all'?' ('+s[1]+')':'')),datasets:[{data:S.map(s=>s[6]),backgroundColor:S.map(s=>ST[s[7]]||'#8a8a83'),borderRadius:3,barThickness:12}]},
   options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{left:4,right:24}},plugins:{mglbl:{on:1},legend:{display:false},tooltip:{callbacks:{title:i=>S[i[0].dataIndex][0],label:i=>{const s=S[i[0]?i[0].dataIndex:i.dataIndex];return [`${s[1]} · ${s[7]}`,`Completed ${s[5]} of ${s[4]} (day ${s[3]})`,`${s[6]>0?'+':''}${s[6]} vs plan`,`Last 7 d: ${s[8]} · last 28 d: ${s[9]}`,`Pace ${f1(s[10])}/month · needs ${f1(s[11])}/month`]}}}},
    scales:{x:{title:{display:true,text:'Missions ahead (+) / behind (−) plan'},grid:{color:c=>c.tick.value===0?'#0b0b0b':'#e1e0d9'}},y:{grid:{display:false},ticks:{font:{size:11},autoSkip:false}}}},plugins:[lbl]});
  const mx=Math.max(...S.map(s=>Math.max(s[10]||0,s[11]||0)))*1.08;
  $('#mgTbl').innerHTML=`<tr><th>Student</th><th>Class</th><th>Status</th><th class="n">Done / should</th><th class="n">+/−</th><th class="n">Last 7 d</th><th>Pace vs needed (missions / month)</th><th class="n">Pace</th><th class="n">Needed</th></tr>`+
   S.map(s=>`<tr><td><b>${esc(s[0])}</b></td><td>${s[1]}</td><td><span class="mg-pill" style="background:${ST[s[7]]||'#8a8a83'}">${esc(s[7])}</span></td><td class="n">${s[5]} / ${s[4]}</td><td class="n" style="color:${s[6]<0?'#d03b3b':'#0ca30c'};font-weight:700">${s[6]>0?'+':''}${s[6]}</td><td class="n">${s[8]}</td>
   <td><div class="mg-pace"><i style="width:${(s[10]||0)/mx*100}%;background:${(s[10]||0)>=(s[11]||0)?'#1baf7a':(s[10]||0)>=(s[11]||0)*.75?'#fab219':'#d03b3b'}"></i><b style="left:${Math.min(99,(s[11]||0)/mx*100)}%"></b></div></td>
   <td class="n">${f1(s[10])}</td><td class="n">${f1(s[11])}</td></tr>`).join('')};
 $('#mgFil').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fil=b.dataset.c;$('#mgFil').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));draw()});
 draw();$('#mgNotes').textContent="'Should have completed' = Timeline phase plan from each student's arrival (152 syllabus missions over 248 days; 280-day maximum). Missions are counted once, on the first S grade.";
})();

// ---------- Missions & Goals: monthly catch-up plan (mgplan.py -> D.mgp) ----------
(function(){const P=D.mgp;if(!P||!P.cls)return;const $=s=>document.querySelector(s);
 const CC={CPA30:'#eb6834',CPA29:'#2a78d6',CPA32:'#1baf7a'};const CLS=['CPA30','CPA29','CPA32'].filter(c=>P.cls[c]);
 const G={grad:{n:'Goal 1 · On timeline',c:'#0b6a0b',bg:'#e7f4e7',d:'planned completion'},limit:{n:'Goal 2 · Within 280 days',c:'#b7791f',bg:'#fdf3dd',d:'280-day limit'}};
 const f0=v=>v==null?'–':Math.round(v).toLocaleString(),f1=v=>v==null?'–':(+v).toFixed(1);
 const ml=m=>new Date(m+'-01T00:00:00').toLocaleDateString('en-GB',{month:'short',year:'numeric'});
 const dl=d=>d?new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'–';
 const hot=v=>v>30?'mp-hot':v>24?'mp-warm':'';
 const DEC=P.cls[CLS[0]].plans.grad[0].mo;const d0=new Date(P.asOf+'T00:00:00');
 const daysLeft=Math.round((new Date(d0.getFullYear(),d0.getMonth()+1,0)-d0)/864e5);const wl=Math.max(1,daysLeft/7);
 const gainTxt=(v,c)=>v>=0.05?`make up <b style="color:${c||'#0b6a0b'}">${f1(v)} days</b>`:v<=-0.05?`can lose up to <b>${f1(-v)} days</b>`:'hold the line';
 let cl=CLS[0],goal='grad',view='month';
 $('#mpSub').textContent=`Re-planned from ${dl(P.asOf)} · ${daysLeft} days left in ${ml(DEC)}`;
 // at a glance (current month, all classes)
 $('#mpGl').innerHTML=`<tr><th>Class</th><th>Goal</th><th class="n">Finish by</th><th class="n">Behind now</th><th class="n">Target 31 ${ml(DEC).slice(0,3)}</th><th class="n">Make up</th><th class="n">${ml(DEC).slice(0,3)} done / goal</th><th class="n">To do</th><th class="n">Per student / wk</th></tr>`+
  CLS.map(c=>{const x=P.cls[c];return ['grad','limit'].map((k,i)=>{const r=x.plans[k][0],g=G[k];const up=r.bn-r.be;const pw=r.rem/x.n/wl;
   return `<tr style="${i?'':'border-top:2px solid #d8d7cf'}">${i?'':`<td rowspan="2" style="vertical-align:middle"><b style="color:${CC[c]};font-size:15px">${c}</b><div class="small">${x.n} students</div></td>`}<td><span class="mg-pill" style="background:${g.c}">${g.n.replace(' · ',': ')}</span></td><td class="n">${dl(k==='grad'?x.grad:x.lim)}</td>${i?'':`<td rowspan="2" class="n" style="vertical-align:middle;font-weight:700;font-size:15px">${f1(x.b)}</td>`}<td class="n"><b>${f1(r.be)}</b></td><td class="n">${up>=0.05?'<b style="color:'+g.c+'">'+f1(up)+' days</b>':up<=-0.05?'may slip '+f1(-up)+' d':'hold'}</td><td class="n">${f0(r.mtd)} / <b>${f0(r.tot)}</b></td><td class="n"><b>${f0(r.rem)}</b></td><td class="n ${pw>7?'mp-hot':pw>5.5?'mp-warm':''}">${f1(pw)}</td></tr>`}).join('')}).join('');
 let ch=null;
 function render(){const x=P.cls[cl];
  $('#mpCl').innerHTML=CLS.map(c=>`<button class="sotab${c===cl?' on':''}" data-c="${c}" style="${c===cl?'background:'+CC[c]+';border-color:'+CC[c]:''}">${c}</button>`).join('');
  // goal cards
  $('#mpGoals').innerHTML=['grad','limit'].map(k=>{const g=G[k],r=x.plans[k][0],fin=k==='grad'?x.grad:x.lim;const pct=r.tot?Math.min(100,r.mtd/r.tot*100):0;const gain=r.bn-r.be;
   const nx=x.plans[k][1];
   return `<div class="card" style="border-top:5px solid ${g.c}"><div class="small" style="font-weight:700;color:${g.c};text-transform:uppercase;letter-spacing:.4px">${g.n} · finish by ${dl(fin)}</div>
    <div style="font-size:19px;font-weight:700;margin:8px 0 6px;line-height:1.35">${ml(DEC)} goal for ${cl}: ${gainTxt(gain,g.c)} by 31 ${ml(DEC).slice(0,3)}, from ${f1(r.bn)} to <b style="color:${g.c}">${f1(r.be)} days behind</b>.</div>
    <div class="small" style="margin-bottom:6px">${f0(r.tot)} missions in ${ml(DEC).slice(0,3)} · <b>${f0(r.mtd)} done</b> · <b>${f0(r.rem)} to go</b> (${f1(r.rem/x.n/wl)} per student a week, ${f0(r.rem/wl)} a week for the class)</div>
    <div class="mg-bar"><i style="width:${pct}%;background:${g.c}"></i></div><div class="small" style="margin-top:4px">${Math.round(pct)}% of the month's missions done with ${Math.round(daysLeft/new Date(d0.getFullYear(),d0.getMonth()+1,0).getDate()*100)}% of the month left · ${f0(r.rfh)} flight h and ${f0(r.rsh)} sim h to go</div>
    ${nx?`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--ring)" class="small"><b>Next: ${ml(nx.mo)}</b> · ${gainTxt(nx.gain,g.c)} (to ${nx.be==null?'graduated':f1(nx.be)+' days'}) · <b>${f0(nx.tot)} missions</b> (${f1(nx.per)} per student, ${f1(nx.wkPer)} a week) · ${f0(nx.fh)} flight h, ${f0(nx.sh)} sim h${nx.grad?` · ${nx.grad} graduate`:''}</div>`:''}</div>`}).join('');
  // chart
  const fut=[...new Set(['grad','limit'].flatMap(k=>x.plans[k].map(r=>r.mo)))].sort();
  const labs=[...x.hist.map(h=>'End '+ml(h[0]).slice(0,3)+' '+h[0].slice(2,4)),'Today',...fut.map(m=>'End '+ml(m).slice(0,3)+' '+m.slice(2,4))];
  const nh=x.hist.length;
  const actual=[...x.hist.map(h=>h[1]),x.b,...fut.map(()=>null)];
  const path=k=>[...x.hist.map(()=>null),x.b,...fut.map(m=>{const r=x.plans[k].find(z=>z.mo===m);return r?r.be:null})];
  $('#mpChT').innerHTML=`Are we making progress? ${cl} days behind plan, month by month`;
  if(ch)ch.destroy();
  ch=new Chart($('#mpCh'),{type:'line',data:{labels:labs,datasets:[
   {label:'Actual',data:actual,borderColor:'#0b0b0b',backgroundColor:'#0b0b0b',borderWidth:3,pointRadius:4},
   {label:'Goal 1 · On timeline',data:path('grad'),borderColor:G.grad.c,backgroundColor:G.grad.c,borderWidth:2.5,borderDash:[2,0],pointRadius:3},
   {label:'Goal 2 · Within 280 days',data:path('limit'),borderColor:'#e0a21a',backgroundColor:'#e0a21a',borderWidth:2.5,pointRadius:3},
   {label:'Above this line = cannot finish in 280 days',data:labs.map(()=>32),borderColor:'#d03b3b',borderDash:[6,5],borderWidth:1.5,pointRadius:0}]},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{label:i=>`${i.dataset.label}: ${i.raw==null?'–':f1(i.raw)+' days behind'}`}}},
    scales:{x:{grid:{display:false}},y:{title:{display:true,text:'Days behind plan (class average)'},grid:{color:c=>c.tick.value===0?'#0b0b0b':'#e1e0d9'}}}}});
  // month table
  let prev=x.startB;const past=x.hist.map(h=>{const r={mo:h[0],b:h[1],g:prev-h[1]};prev=h[1];return r});
  const head=`<tr><th rowspan="2">Month</th><th colspan="2" style="text-align:center">Actual</th><th colspan="3" style="text-align:center;background:${G.grad.bg};color:${G.grad.c}">Goal 1 · On timeline (finish ${dl(x.grad)})</th><th colspan="3" style="text-align:center;background:${G.limit.bg};color:${G.limit.c}">Goal 2 · Within 280 days (finish ${dl(x.lim)})</th></tr>
   <tr><th class="n">Behind (days)</th><th class="n">Gained / lost</th><th class="n">Target behind</th><th class="n">Make up</th><th class="n">Missions · hours</th><th class="n">Target behind</th><th class="n">Make up</th><th class="n">Missions · hours</th></tr>`;
  const gcell=v=>`<span style="color:${v>=0?'#0b6a0b':'#d03b3b'};font-weight:700">${v>=0?'+':'−'}${f1(Math.abs(v))}</span>`;
  const rowsP=past.map(r=>`<tr style="background:#faf9f5"><td><b>${ml(r.mo)}</b></td><td class="n">${f1(r.b)}</td><td class="n">${gcell(r.g)}</td><td colspan="6" class="small" style="color:var(--ink2)">completed month</td></tr>`).join('');
  const gc=(r,cur)=>r?`<td class="n"><b>${r.be==null?'graduates':f1(r.be)}</b></td><td class="n">${(()=>{if(r.be==null)return '<span class="small">class finishes</span>';const v=(cur?x.b:r.bs)-r.be;return v>=0.05?'<b>'+f1(v)+' d</b>':v<=-0.05?'<span class="small">may slip '+f1(-v)+' d</span>':'hold'})()}</td><td class="n ${hot(r.per)}"><b>${f0(cur?r.rem:r.tot)}</b>${cur?' to go':''}<div class="small">${f1(cur?r.rem/x.n:r.per)} per student · ${f1(cur?r.rem/x.n/wl:r.wkPer)} a week · ${f0(cur?r.rfh+r.rsh:r.fh+r.sh)} h</div></td>`:'<td colspan="3" class="small">graduated</td>';
  const rowsF=fut.map(m=>{const a=x.plans.grad.find(z=>z.mo===m),b=x.plans.limit.find(z=>z.mo===m);const cur=m===DEC;
   const act=cur?`<td class="n"><b>${f1(x.b)}</b> <span class="small">today</span></td><td class="n">${gcell(prev-x.b)} <span class="small">so far</span></td>`:'<td></td><td></td>';
   return `<tr${cur?' style="outline:2px solid #0f2742"':''}><td><b>${ml(m)}</b>${cur?' <span class="small">(now)</span>':''}</td>${act}${gc(a,cur)}${gc(b,cur)}</tr>`}).join('');
  $('#mpMt').innerHTML=head+rowsP+rowsF;
  // students
  $('#mpStuT').textContent=`Student plan · ${cl} · ${G[goal].n}`;
  $('#mpGoalSel').innerHTML=['grad','limit'].map(k=>`<button class="sotab${k===goal?' on':''}" data-g="${k}">${G[k].n}</button>`).join('');
  $('#mpView').innerHTML=[['month','By month'],['week','Next 12 weeks']].map(([k,v])=>`<button class="sotab${k===view?' on':''}" data-v="${k}">${v}</button>`).join('');
  const ST=P.stu.filter(s=>s.c===cl).slice().sort((a,b)=>b.b-a.b);const cols=view==='month'?fut.slice(0,8):P.weeks;
  const row=(s,mo)=>s.sc[goal].mon.find(r=>r.mo===mo);
  $('#mpStu').innerHTML=`<tr><th>Student</th><th class="n">Behind now (days)</th><th class="n">Target 31 ${ml(DEC).slice(0,3)}</th><th class="n">${ml(DEC).slice(0,3)}: to go</th>${cols.map(c=>`<th class="mpc">${view==='month'?ml(c):'Wk '+new Date(c+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</th>`).join('')}<th>Finishes</th></tr>`+
   ST.map(s=>{const k=s.sc[goal],d=row(s,DEC)||{};const lim=s.lim.slice(0,7);
    const cells=view==='month'?cols.map(m=>{const r=row(s,m);return r?`<td class="mpc ${hot(r.miss)}" title="${ml(m)}: ${f1(r.miss)} missions (${f1(r.wk)}/week) · make up ${f1(r.up)} days · ${f1(r.fh)} flight h, ${f1(r.sh)} sim h">${f0(r.miss)}</td>`:'<td class="mpc" style="color:#b5b4ac">–</td>'}).join('')
     :k.wk.map(v=>`<td class="mpc ${v>7?'mp-hot':v>5.5?'mp-warm':''}">${v>0?f1(v):'–'}</td>`).join('');
    return `<tr><td><b>${esc(s.n)}</b></td><td class="n" style="color:${s.b>32?'#d03b3b':s.b>14?'#ec835a':'#0b6a0b'};font-weight:700">${f1(s.b)}</td><td class="n">${d.be==null?'–':f1(d.be)}</td><td class="n"><b>${f0(d.rem)}</b></td>${cells}<td class="small">${k.fin?ml(k.fin):'–'}${k.fin&&k.fin>lim?' <b style="color:#d03b3b">past 280</b>':''}</td></tr>`}).join('');
 }
 $('#mpCl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cl=b.dataset.c;render()});
 $('#mpGoalSel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;goal=b.dataset.g;render()});
 $('#mpView').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;render()});
 render();
})();
// ---------- Missions & Goals: class status KPIs + catch-up need (D.mgp.cls) ----------
(function(){const P=D.mgp;if(!P||!P.cls)return;const $=s=>document.querySelector(s);
 const CC={CPA30:'#eb6834',CPA29:'#2a78d6',CPA32:'#1baf7a'};const CLS=['CPA30','CPA29','CPA32'].filter(c=>P.cls[c]);
 const f0=v=>v==null?'–':Math.round(v).toLocaleString(),f1=v=>v==null?'–':(+v).toFixed(1);
 const dl=d=>d?new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'–';
 const dd=(a,b)=>Math.round((new Date(a+'T00:00:00')-new Date(b+'T00:00:00'))/864e5);
 const ml=m=>new Date(m+'-01T00:00:00').toLocaleDateString('en-GB',{month:'short',year:'2-digit'});
 const chg=v=>v>0.4?{t:'lost',c:'#d03b3b'}:v<-0.4?{t:'gained',c:'#0b6a0b'}:{t:'held',c:'#b7791f'};
 $('#csSub').textContent=`Days behind the Timeline plan (class average) and where each class will finish. Data as of ${dl(P.asOf)}.`;
 $('#csK').innerHTML=CLS.map(c=>{const x=P.cls[c];if(x.gs){const r=(D.mg&&D.mg.cls||[]).find(z=>z[0]===c)||[];const sh=r[3]/x.n,dn=r[4]/x.n;
   return `<div class="card cs-card" style="border-top-color:${CC[c]}"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0;font-size:18px">${c} <span class="small" style="font-weight:500">${x.n} students</span></h3><span class="cs-badge" style="background:#5a5a5a">Ground school</span></div>
   <div class="cs-big" style="color:#0f2742">Flying starts ${dl(x.fps).replace(/ \d{4}$/,'')}</div><div class="small"><b>Days behind are measured once the flight path starts.</b></div>
   <div class="cs-rows"><span>Ground-school lessons done (avg)</span><span>${f1(dn)} of ${f1(sh)} planned by today</span><span>Lessons behind</span><span style="color:${dn<sh?'#d03b3b':'#0b6a0b'}">${f1(Math.max(0,sh-dn))} per student</span><span>Missions completed, last 7 days</span><span>${f0(x.a7)} (${f1(x.a7/x.n)} per student)</span></div>
   <div class="cs-dates"><div><div class="l">Flight path starts</div><div class="v">${dl(x.fps)}</div></div><div><div class="l">Planned completion</div><div class="v">${dl(x.grad)}</div><div class="small">unchanged</div></div><div><div class="l">280-day limit</div><div class="v">${dl(x.lim)}</div></div></div>
   <p class="small" style="margin:8px 0 0">32 days of ground school, then a 216-day flight path to the same graduation date.</p></div>`}
  const w=chg(x.d7),m=chg(x.d30);
  const st=x.d7>0.4?['Losing ground','#d03b3b']:x.d7<-0.4?['Making progress','#0b6a0b']:['Holding','#b7791f'];
  const slip=dd(x.proj,x.grad),pp=x.projPace,ppLate=pp&&pp>x.lim;
  const sinceFP=x.t30!==undefined&&x.t30===x.fps&&x.early;
  return `<div class="card cs-card" style="border-top-color:${CC[c]}">
   <div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0;font-size:18px">${c} <span class="small" style="font-weight:500">${x.n} students</span></h3><span class="cs-badge" style="background:${st[1]}">${st[0]}</span></div>
   <div class="cs-big" style="color:${w.c}">${x.d7>0?'−':'+'}${f1(Math.abs(x.d7))} days</div>
   <div class="small"><b>${w.t==='held'?'About the same as':w.t==='lost'?'Lost against':'Gained on'} the plan in the last 7 days</b>${x.t7===x.fps?' (since flight training began '+dl(x.fps)+')':''}</div>
   <div class="cs-rows"><span>Days behind plan now</span><span style="color:${x.b>21?'#d03b3b':x.b>7?'#ec835a':'#0b6a0b'}">${f1(x.b)} days</span>
    <span>Last 30 days${sinceFP?' (since '+dl(x.fps).replace(/ \\d{4}$/,'')+')':''}</span><span style="color:${m.c}">${m.t==='held'?'held':(x.d30>0?'lost ':'gained ')+f1(Math.abs(x.d30))+' days'}</span>
    <span>Missions completed, last 7 days</span><span>${f0(x.a7)} (${f1(x.a7/x.n)} per student)</span></div>
   <div class="chart" style="height:70px;margin-top:8px"><canvas id="csSp_${c}"></canvas></div>
   <div class="cs-dates"><div><div class="l">Planned completion</div><div class="v">${dl(x.grad)}</div></div>
    <div><div class="l">Projected</div><div class="v" style="color:${slip>0?'#d03b3b':'#0b6a0b'}">${dl(x.proj)}</div><div class="small">${slip>0?slip+' days late':'on time'}</div></div>
    <div><div class="l">280-day limit</div><div class="v">${dl(x.lim)}</div><div class="small">${dd(x.lim,x.proj)>=0?dd(x.lim,x.proj)+' days margin':'<b style="color:#d03b3b">'+(-dd(x.lim,x.proj))+' days past</b>'}</div></div></div>
   <p class="small" style="margin:8px 0 0">Projected = planned completion plus today's days behind, if the class flies at plan pace from here. ${x.early?'Too early to project from the current pace.':`At the last 28 days' pace (${f1(x.pace)} missions a month per student) the class would finish around <b style="color:${ppLate?'#d03b3b':'inherit'}">${dl(pp)}</b>${ppLate?', past the 280-day limit':''}.`}</p></div>`}).join('');
 CLS.forEach(c=>{const x=P.cls[c];if(x.gs)return;const v=x.ser.filter(s=>s[1]!=null);const up=x.d7>0.4;
  new Chart($('#csSp_'+c),{type:'line',data:{labels:v.map(s=>new Date(s[0]+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})),datasets:[{data:v.map(s=>s[1]),borderColor:up?'#d03b3b':'#0b6a0b',backgroundColor:up?'rgba(208,59,59,.12)':'rgba(11,106,11,.12)',fill:true,borderWidth:2,pointRadius:2,tension:.3}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:i=>`${f1(i.raw)} days behind`}}},scales:{x:{display:true,grid:{display:false},ticks:{font:{size:9},maxTicksLimit:5}},y:{display:true,ticks:{font:{size:9},maxTicksLimit:3},grid:{color:'#eee'}}}}})});
 const S=D.dsp;if(!S||!$('#dsCls'))return;const CX=S.cx,AATDCAP=S.aatd.n*S.aatd.sess,HPD=S.hpd||6,AC=S.ac;
 const TY=[['dual','Dual','#2a78d6'],['solo','Solo (day)','#1baf7a'],['spic','SPIC (day)','#7fc8a9'],['night','Night','#0f2742'],['aatd','AATD','#6d3fc0'],['brief','Brief / ground','#eda100']];
 const DAYS=S.days.map(d=>new Date(d+'T00:00:00'));const dlab=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 let goal='G';
 const v=(x,k)=>k==='night'?(x.ndual||0)+(x.nsolo||0)+(x.nspic||0):k==='brief'?(x.brief||0)+(x.ground||0):(x[k]||0);
 const sched=(x,isMax)=>{const o={};TY.forEach(([k])=>o[k]=isMax?v(x,k):v(x,k)/(1-CX));o.n=TY.reduce((s,[k])=>s+o[k],0);o.fh=isMax?(x.fh_day+x.fh_night):(x.fh_day+x.fh_night)/(1-CX);o.done=isMax?(x.n||0)*(1-CX):(x.n||0);return o};
 const W=i0=>[...Array(7)].map((_,k)=>i0+k).filter(k=>k<14);
 const avgSched=(src,c,ix,isMax)=>{const a={};TY.forEach(([k])=>a[k]=0);a.n=a.fh=a.done=0;ix.forEach(i=>{const o=sched(S[src][i][c],isMax);Object.keys(a).forEach(k=>a[k]+=o[k]/ix.length)});return a};
 function render(){
  $('#dsGoal').innerHTML=[['G','Goal 1 · Planned completion'],['L','Goal 2 · Within 280 days']].map(([k,x])=>`<button class="sotab${k===goal?' on':''}" data-g="${k}">${x}</button>`).join('');
  $('#dsCap').innerHTML=`Built from each student's <b>actual next missions</b> by name (syllabus order from the mission plan), so the mix of dual, solo, SPIC, AATD and briefs matches where every student is. <b>Need</b> = what ${goal==='G'?'Goal 1 (planned completion)':'Goal 2 (inside 280 days)'} requires, scheduled with a <b>${Math.round(CX*100)}% cancellation rate</b> (to complete 8, schedule 10). <b>Can do</b> = the most we can schedule with ${S.aatd.n} AATDs × ${S.aatd.sess} sessions (${AATDCAP} a day), ${AC} PA28 at ${HPD} hours a day, at most 2 activities and 1 flight per student a day, solos and SPIC in daylight only, CPA32 flying from 18 Dec. <b>Solos come first:</b> every student whose next mission is a solo gets it booked first (with its brief), in daylight, before any dual, SPIC or AATD is placed. CPA32 keeps 6 dual flights a day so its start is protected. Everything else goes CPA30, CPA29, CPA32, most days behind first.`;
  // solos first panel
  {const SD=[...Array(7)].map((_,i)=>i);
   const rows=CLS.map(c=>{const w=S.where[c],x=P.cls[c];const spd=SD.reduce((s,i)=>s+(S.MAX[i][c].solo||0)+(S.MAX[i][c].nsolo||0),0)/7;
    const done=spd*(1-CX);const clr=done>0?w.solo10/done:null;return {c,w,x,spd,done,clr}});
   const tot=rows.reduce((s,r)=>s+r.spd,0),due=rows.reduce((s,r)=>s+r.w.soloDue,0),s10=rows.reduce((s,r)=>s+r.w.solo10,0);
   $('#dsSolo').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px"><b style="font-size:16px;color:#0b6a0b">Solos first: our biggest delay factor</b><span class="small">Book every due solo before anything else · daylight only · ${Math.round(CX*100)}% cancellation rate</span></div>
    <div class="mp-tiles" style="margin-top:8px"><div><div class="l">Students due a solo now</div><div class="v">${due}</div><div class="small">next mission is a solo (or its brief)</div></div>
    <div><div class="l">Solos in the next 10 missions</div><div class="v">${s10}</div><div class="small">across all students</div></div>
    <div><div class="l">Solos we can schedule a day</div><div class="v">${f0(tot)}</div><div class="small">about ${f0(tot*(1-CX))} completed after cancellations</div></div>
    <div><div class="l">Days to clear the next 10 missions' solos</div><div class="v">${f0(s10/Math.max(tot*(1-CX),0.1))}</div><div class="small">at the solo-first pace</div></div></div>
    <div class="tablewrap" style="max-height:none;margin-top:8px"><table class="da-tbl cmp"><tr><th>Class</th><th class="n">Due now</th><th class="n">Solos in next 10</th><th class="n">Schedule / day</th><th class="n">Completed / day</th><th class="n">Days to clear</th></tr>${rows.map(r=>`<tr><td><b style="color:${CC[r.c]}">${r.c}</b></td><td class="n"><b>${r.w.soloDue}</b></td><td class="n">${r.w.solo10}</td><td class="n">${f1(r.spd)}</td><td class="n">${f1(r.done)}</td><td class="n">${r.clr==null?(r.x.gs?'not yet at solos':'n/a'):f0(r.clr)}</td></tr>`).join('')}</table></div>
    <p class="small" style="margin:6px 0 0">Rule for the team: when building tomorrow's schedule, place every solo first (with its brief the same day if needed), then fill the remaining aircraft with dual and SPIC, then the AATDs. Solos take daylight aircraft hours, so on heavy solo days CPA30 SPIC flights move to the next day.</p>`}
  // class cards
  $('#dsCls').innerHTML=CLS.map(c=>{const x=P.cls[c],w=S.where[c];const ix=x.gs?W(3):W(0);const nd=avgSched(goal,c,ix,false),mx=avgSched('MAX',c,ix,true);
   const gainN=(nd.done/x.n*x.dpm-1)*7,gainM=(mx.done/x.n*x.dpm-1)*7;const m7=w.mix7||{};const tot7=Object.values(m7).reduce((s,q)=>s+q,0)||1;
   const mixTxt=[['dual','dual'],['solo','solo'],['spic','SPIC'],['aatd','AATD'],['brief','brief'],['ground','ground']].filter(([k])=>m7[k]).map(([k,l])=>`${Math.round(m7[k]/tot7*100)}% ${l}`).join(' · ');
   const CT=[['dual','Dual',o=>o.dual+o.night],['solo','Solo',o=>o.solo],['spic','SPIC',o=>o.spic],['aatd','AATD',o=>o.aatd],['brief','Brief',o=>o.brief]];
   const row=(l,o)=>`<tr><td><b>${l}</b></td><td class="n"><b style="font-size:14px">${f0(o.n)}</b></td>${CT.map(z=>`<td class="n">${f0(z[2](o))}</td>`).join('')}<td class="n">${f1(o.fh/HPD)}</td></tr>`;
   return `<div style="border:1px solid var(--ring);border-top:5px solid ${CC[c]};border-radius:10px;padding:12px;background:#fff">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:17px;color:${CC[c]}">${c}</b><span class="small">${w.n} students · ${x.gs?'ground school until '+dl(x.fps).replace(/ \d{4}$/,''):'Phase '+w.phase}</span></div>
    <div class="small" style="margin:4px 0">Where they are: next mission ${w.lo===w.hi?w.lo:w.lo+' to '+w.hi} (most at ${w.med}). Next 7 missions per student: ${mixTxt}${w.solosAhead?` · <b>${w.solosAhead} solos</b> coming up (daylight)`:''}.</div>
    <div class="tablewrap" style="max-height:none;margin-top:6px"><table class="da-tbl cmp"><tr><th>${x.gs?'18 Dec+':'Daily'}</th><th class="n">Total</th>${CT.map(z=>`<th class="n">${z[1]}</th>`).join('')}<th class="n">A/C</th></tr>${row('Need',nd)}${row('Can do',mx)}</table></div>
    <div class="small" style="margin-top:6px">${gainM>=gainN?`<b style="color:#0b6a0b">We can do more than the plan needs.</b>`:`<b style="color:#d03b3b">Capacity is short of the plan.</b>`} At "can do", the class ${gainM>=0?'gains':'loses'} about <b>${f1(Math.abs(gainM))} days a week</b> against the Timeline plan (expected ${f1(mx.done)} completions a day after ${Math.round(CX*100)}% cancellations). The plan needs ${f1(nd.done)} completions a day.</div></div>`}).join('');
  // totals per day
  const DY=DAYS.map((d,i)=>{const o={cls:{},mx:{}};CLS.forEach(c=>{o.cls[c]=sched(S[goal][i][c],false);o.mx[c]=sched(S.MAX[i][c],true)});o.t={};['n','fh','done',...TY.map(z=>z[0])].forEach(k=>{o.t[k]=CLS.reduce((s,c)=>s+o.cls[c][k],0)});o.m={};['n','fh','done','aatd'].forEach(k=>o.m[k]=CLS.reduce((s,c)=>s+o.mx[c][k],0));return o});
  const A=k=>DY.slice(3,10).reduce((s,o)=>s+o.t[k],0)/7;const acN=Math.ceil(A('fh')/HPD-1e-9);
  $('#dsTiles').innerHTML=[['Total to schedule',f0(A('n')),`to complete ${f0(A('done'))} a day (18 to 24 Dec)`],['Dual flights',f0(A('dual')),'with an instructor'],['Solo flights',f0(A('solo')),'daylight only'],['SPIC flights',f0(A('spic')),'student pairs, daylight'],['AATD sessions',`<span style="color:${A('aatd')>AATDCAP?'#d03b3b':'#0b6a0b'}">${f0(A('aatd'))}</span>`,`of ${AATDCAP} a day (${S.aatd.n} AATDs)`],['Briefs / ground',f0(A('brief')),'no aircraft'],['PA28 aircraft',`<span style="color:${acN>AC?'#d03b3b':'#0b6a0b'}">${acN}</span>`,`${f0(A('fh'))} flight hours · ${AC} available`]].map(([l,x,s])=>`<div><div class="l">${l}</div><div class="v">${x}</div><div class="small">${s}</div></div>`).join('');
  if(ch)ch.destroy();
  ch=new Chart($('#dsCh'),{data:{labels:DAYS.map(dlab),datasets:[...TY.map(([k,l,col])=>({type:'bar',label:l,data:DY.map(o=>Math.round(o.t[k])),backgroundColor:col,stack:'s',borderRadius:2})),
    {type:'line',stack:'l1',label:'Can do (max to schedule)',data:DY.map(o=>Math.round(o.m.n)),borderColor:'#d03b3b',borderDash:[6,4],borderWidth:2,pointRadius:2},
    {type:'line',stack:'l2',label:'AATD capacity ('+AATDCAP+')',data:DY.map(()=>AATDCAP),borderColor:'#6d3fc0',borderDash:[2,3],borderWidth:1.5,pointRadius:0}]},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{label:i=>`${i.dataset.label}: ${f0(i.raw)}`,footer:i=>{const o=DY[i[0].dataIndex];return `Need to schedule ${f0(o.t.n)} (complete ${f0(o.t.done)}) · ${f1(o.t.fh/HPD)} PA28 · can do ${f0(o.m.n)}`}}}},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'Missions to schedule per day'}}}}});
  $('#dsTblT').textContent=`Scheduling sheet for the team · ${goal==='G'?'Goal 1 · Planned completion':'Goal 2 · Within 280 days'}`;
  $('#dsTblCap').innerHTML=`Missions to schedule each day (need, with ${Math.round(CX*100)}% cancellations). Per class: total, then dual · solo · SPIC · AATD · brief. Weekend rows shaded.`;
  $('#csDay').innerHTML=`<tr><th>Day</th>${CLS.map(c=>`<th class="n" style="color:${CC[c]}">${c}<div class="small" style="font-weight:500">dual · solo · SPIC · AATD · brief</div></th>`).join('')}<th class="n">Total</th><th class="n">AATD /${AATDCAP}</th><th class="n">PA28</th><th class="n">Can do</th></tr>`+
   DY.map((o,i)=>{const d=DAYS[i];const n=Math.ceil(o.t.fh/HPD-1e-9);return `<tr${d.getDay()===0||d.getDay()===6?' style="background:#faf9f5"':''}><td style="white-space:nowrap"><b>${dlab(d)}</b></td>${CLS.map(c=>{const x=o.cls[c];return `<td class="n"><b style="font-size:15px">${f0(x.n)}</b><div class="small">${f0(x.dual+x.night)} · ${f0(x.solo)} · ${f0(x.spic)} · ${f0(x.aatd)} · ${f0(x.brief)}</div></td>`}).join('')}<td class="n"><b style="font-size:16px">${f0(o.t.n)}</b></td><td class="n" style="${o.t.aatd>AATDCAP?'color:#d03b3b;font-weight:700':''}">${f0(o.t.aatd)}</td><td class="n" style="font-weight:700;color:${n>AC?'#d03b3b':'inherit'}">${n}</td><td class="n" style="color:${o.m.n>=o.t.n?'#0b6a0b':'#d03b3b'}">${f0(o.m.n)}</td></tr>`}).join('');
 }
 let ch=null;
 $('#dsGoal').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;goal=b.dataset.g;render()});
 render();
})();

function route(){const v=(location.hash||'#dana').slice(1);const ok=['dana','mg','summary','catch-up','solo','class-timeline','hours','bid','cnx','ipm','ipb','tm','spm'].includes(v)?v:'dana';
 if(['bid-dual','bid-solo','resources'].includes(ok))window.__initTools();
 document.querySelectorAll('.view').forEach(s=>s.classList.toggle('active',s.id==='v-'+ok));
 document.querySelectorAll('#nav a,#toolbar a').forEach(a=>a.classList.toggle('active',a.dataset.v===ok));
 Object.values(Chart.instances).forEach(c=>c.resize());}
addEventListener('hashchange',route); route();

(function(){const S=D.dsp,P=D.mgp;if(!S||!S.TEAM||!P)return;const $=s=>document.querySelector(s);
 const CLS=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};
 const CX=S.cx,HPD=S.hpd||6,AC=S.ac,AN=S.aatd.n,AS=S.aatd.sess,SM=S.solomax||14;
 const TY=[['dual','Dual','#2a78d6'],['solo','Solo','#1baf7a'],['aatd','AATD','#6d3fc0'],['brief','Briefs','#eda100']];
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1);const D0=s=>new Date(s+'T00:00:00');
 const dl=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 const dd=(a,b)=>Math.round((D0(a)-D0(b))/864e5);
 const t=new Date(),today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
 let i0=S.days.findIndex(d=>d>today);if(i0<0)i0=0;i0=Math.min(i0,Math.max(0,S.days.length-7));const IX=[...Array(7)].map((_,k)=>i0+k).filter(i=>i<S.days.length);
 // weekly average per class (dual = dual + night dual; solo = solo + SPIC; briefs = briefs + ground lessons)
 const A={};CLS.forEach(c=>{const o={dual:0,solo:0,aatd:0,brief:0,fh:0};IX.forEach(i=>{const x=S.TEAM[i][c];o.dual+=x.dual+x.night;o.solo+=x.solo+x.spic;o.aatd+=x.aatd;o.brief+=x.brief;o.fh+=x.fh});
  Object.keys(o).forEach(k=>o[k]/=IX.length);TY.forEach(([k])=>o[k]=r(o[k]));o.n=o.dual+o.solo+o.aatd+o.brief;o.ac=o.fh/HPD;o.n_st=P.cls[c].n;A[c]=o});
 // priority: classes already flying first, ranked by how far past the 280-day limit they finish at today's pace
 const over=c=>dd(P.cls[c].projPace,P.cls[c].lim);
 const PR=S.pri||CLS.slice().sort((a,b)=>(P.cls[a].gs-P.cls[b].gs)||(over(b)-over(a))||(P.cls[b].b-P.cls[a].b));
 const why=c=>{const x=P.cls[c];if(x.gs)return `Starts flying ${dl(x.fps)}. Keep it on plan from day one.`;const o=over(c);
  return `${f1(x.b)} days behind plan · ${x.nOver} students more than 32 days behind · at today's pace finishes ${o>0?`<b style="color:#d03b3b">${o} days past</b>`:`${-o} days inside`} the 280-day limit`};
 const T={dual:0,solo:0,aatd:0,brief:0,n:0,fh:0};CLS.forEach(c=>Object.keys(T).forEach(k=>T[k]+=A[c][k]));T.ac=Math.ceil(T.fh/HPD-0.15);T.dev=Math.min(AN,Math.ceil(T.aatd/AS));
 $('#tqvSub').innerHTML=`Average per day, ${dl(S.days[IX[0]])} to ${dl(S.days[IX[IX.length-1]])} · includes ${r(CX*100)}% cancellations`;
 $('#tqvCap').innerHTML=`Schedule the same plan every day this week. Fill the priority 1 class first, then priority 2, then priority 3. Book solos first, 2 days ahead and in daylight. The ${SM} solo slots a day go to priority 1 first; solos that do not fit move to the next day.`;
 $('#tqvPri').innerHTML=PR.map((c,k)=>{const o=A[c];return `<div style="border:${k===0?'3px':'1px'} solid ${CC[c]};border-radius:10px;padding:12px;background:${k===0?'#fff7f2':'#fff'}">
  <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px;color:${CC[c]}">${c}</b><span style="background:${k===0?'#d03b3b':k===1?'#eda100':'#8a8a8a'};color:#fff;border-radius:12px;padding:2px 10px;font-size:12px;font-weight:700">PRIORITY ${k+1}${k===0?' · FOCUS':''}</span></div>
  <div style="display:flex;gap:14px;margin:8px 0;flex-wrap:wrap"><div><div class="small">Per day</div><div style="font-size:26px;font-weight:700">${o.n}</div></div>
   ${TY.map(([kk,l,col])=>`<div><div class="small">${l}</div><div style="font-size:18px;font-weight:700;color:${col}">${o[kk]}</div></div>`).join('')}
   <div><div class="small">PA28</div><div style="font-size:18px;font-weight:700">${f1(o.ac)}</div></div></div>
  <div class="small">${why(c)}</div><div class="small" style="margin-top:4px">${o.n_st} students · about ${f1((o.dual+o.solo+o.aatd)/o.n_st)} flights or AATDs per student a day</div></div>`}).join('');
 $('#tqvT').innerHTML=`<tr><th>Class</th><th class="n">Priority</th>${TY.map(z=>`<th class="n">${z[1]}</th>`).join('')}<th class="n">Total per day</th><th class="n">Aircraft</th><th class="n">AATDs</th></tr>`+
  PR.map((c,k)=>{const o=A[c];return `<tr${k===0?' style="background:#fff7f2"':''}><td><b style="color:${CC[c]}">${c}</b></td><td class="n"><b>${k+1}</b></td>${TY.map(([kk])=>`<td class="n">${o[kk]||'–'}</td>`).join('')}<td class="n"><b>${o.n}</b></td><td class="n">${f1(o.ac)}</td><td class="n">${f1(o.aatd/AS)}</td></tr>`}).join('')+
  `<tr style="border-top:2px solid #0f2742"><td><b>All classes</b></td><td></td>${TY.map(([k])=>`<td class="n"><b>${T[k]}</b></td>`).join('')}<td class="n"><b style="font-size:15px">${T.n}</b></td><td class="n"><b style="color:${T.ac>AC?'#d03b3b':'#0b6a0b'}">${T.ac}</b> <span class="small">of ${AC}</span></td><td class="n"><b>${T.dev}</b> <span class="small">of ${AN}</span></td></tr>`;
 const lab=PR.map((c,k)=>`${c} (P${k+1})`);
 new Chart($('#tqvCh1'),{type:'bar',data:{labels:lab,datasets:TY.map(([k,l,col])=>({label:l,data:PR.map(c=>A[c][k]),backgroundColor:col}))},
  options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index'}},scales:{x:{stacked:true,title:{display:true,text:'missions per day'}},y:{stacked:true,grid:{display:false}}}},
  plugins:[{id:'t1',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 12px sans-serif';g.fillStyle='#0f2742';g.textBaseline='middle';const m=ch.getDatasetMeta(TY.length-1);m.data.forEach((b,j)=>g.fillText(A[PR[j]].n,b.x+6,b.y));g.restore()}}]});
 const acl=[...lab,'All classes'];
 new Chart($('#tqvCh2'),{type:'bar',data:{labels:acl,datasets:[...PR.map((c,k)=>({label:c,data:acl.map((_,j)=>j===k||j===PR.length?+f1(A[c].ac):0),backgroundColor:CC[c],stack:'a'})),
   {type:'line',label:`Available (${AC} PA28)`,data:acl.map(()=>AC),borderColor:'#d03b3b',borderDash:[6,4],borderWidth:2,pointRadius:0}]},
  options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}}},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,suggestedMax:AC+3,title:{display:true,text:'PA28 aircraft'}}}},
  plugins:[{id:'t2',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 12px sans-serif';g.textAlign='center';const top=[...PR.map(c=>f1(A[c].ac)),T.ac];const m=ch.getDatasetMeta(PR.length-1);
   acl.forEach((_,j)=>{const y=ch.scales.y.getPixelForValue(j<PR.length?A[PR[j]].ac:T.fh/HPD);g.fillStyle=j===PR.length&&T.ac>AC?'#d03b3b':'#0f2742';g.fillText(top[j],ch.scales.x.getPixelForValue(j),y-6)});g.restore()}}]});
 const nb=IX.length>1?r(IX.slice(1).reduce((s,i)=>s+CLS.reduce((q,c)=>q+S.TEAM[i][c].solo+S.TEAM[i][c].spic,0),0)/(IX.length-1)):0;
 $('#tqvNote').innerHTML=`Dual includes night dual. Solo includes SPIC (two students, no instructor). Briefs include ground lessons${A.CPA32.brief>5?' (CPA32 finishes its ground lessons first, so its briefs are front-loaded at the start of the week)':''}. Aircraft = flight hours ÷ ${HPD} hours per PA28 a day; AATDs = sessions ÷ ${AS} per device. Priority = classes already flying first, ranked by how far past the 280-day limit they would finish at today's pace. ${T.ac>AC?`<b style="color:#d03b3b">The plan needs ${T.ac} PA28 a day against ${AC}: when aircraft run out, cut from the priority 3 class first and never from the priority 1 class's solos.</b>`:''}`;
})();

(function(){const S=D.dsp,P=D.mgp,DA=D.dana;if(!S||!S.TEAM||!P||!DA||!DA.days)return;const $=s=>document.querySelector(s);
 const CLS=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},GOAL=0.8,CX=S.cx;
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>x==null?'–':r(x*100)+'%';const D0=s=>new Date(s+'T00:00:00');
 const dl=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),ds=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const PR=S.pri||['CPA29','CPA30','CPA32'];
 // daily target = flights the weekly plan needs completed per class (plan flights scheduled x 80%)
 const t=new Date(),today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
 let i0=S.days.findIndex(d=>d>today);if(i0<0)i0=0;i0=Math.min(i0,Math.max(0,S.days.length-7));const IX=[...Array(7)].map((_,k)=>i0+k).filter(i=>i<S.days.length);
 const fl=x=>x.dual+x.night+x.solo+x.spic;
 const TG={};CLS.forEach(c=>TG[c]=IX.reduce((s,i)=>s+fl(S.TEAM[i][c]),0)/IX.length*(1-CX));TG.all=CLS.filter(c=>!P.cls[c].gs).reduce((s,c)=>s+TG[c],0);
 const DY=DA.days,Y=DY[DY.length-1],L7=DY.slice(-7),L14=DY.slice(-14);
 const sumC=(arr,c)=>arr.reduce((a,x)=>{const v=c?(x.cls[c]||[0,0]):[x.pD+x.pS,x.cD+x.cS];return [a[0]+v[0],a[1]+v[1]]},[0,0]);
 const rate7=(()=>{const v=sumC(L7);return v[0]?1-v[1]/v[0]:CX})();
 // verdict per class: 7-day change in days behind (P.cls.d7 > 0 = lost days)
 const card=c=>{const x=P.cls[c];const y=Y.cls[c]||[0,0],w=sumC(L7,c);
  if(x.gs)return `<div style="border:1px solid ${CC[c]};border-radius:10px;padding:12px;background:#fff"><div style="display:flex;justify-content:space-between"><b style="font-size:17px;color:${CC[c]}">${c}</b><span class="small">Priority ${PR.indexOf(c)+1}</span></div><div style="font-size:20px;font-weight:700;margin:6px 0;color:#52514e">Ground school</div><div class="small">Starts flying ${dl(x.fps)}. Target from then: about ${r(TG[c])} flights completed a day.</div></div>`;
  const yOk=y[1]>=TG[c]*0.95;
  if(x.early)return `<div style="border:${PR.indexOf(c)===0?3:1}px solid ${CC[c]};border-radius:10px;padding:12px;background:#fff">
   <div style="display:flex;justify-content:space-between"><b style="font-size:17px;color:${CC[c]}">${c}</b><span class="small">Priority ${PR.indexOf(c)+1}</span></div>
   <div style="font-size:20px;font-weight:800;margin:6px 0;color:#0f2742">Just started flying</div><div class="small">Flying since ${dl(x.fps)}; the 7-day trend starts once it has a week of flying. Now ${f1(x.b)} days behind plan${x.b>0?' (ground-school lessons still open)':''}.</div>
   <div class="small" style="margin-top:4px">${dl(Y.d)}: <b style="color:${yOk?'#0b6a0b':'#d03b3b'}">${y[1]} of ${r(TG[c])}</b> target flights completed (${y[0]} scheduled).</div></div>`;
  const up=x.d7<=0;
  return `<div style="border:${PR.indexOf(c)===0?3:1}px solid ${CC[c]};border-radius:10px;padding:12px;background:${up?'#f2fbf5':'#fdf3f3'}">
   <div style="display:flex;justify-content:space-between"><b style="font-size:17px;color:${CC[c]}">${c}</b><span class="small">Priority ${PR.indexOf(c)+1}${PR.indexOf(c)===0?' · focus':''}</span></div>
   <div style="font-size:22px;font-weight:800;margin:6px 0;color:${up?'#0b6a0b':'#d03b3b'}">${up?'YES':'NO'} <span style="font-size:14px;font-weight:600">${up?`gained ${f1(-x.d7)} days`:`lost ${f1(x.d7)} days`} in 7 days</span></div>
   <div class="small">Now ${f1(x.b)} days behind plan.</div>
   <div class="small" style="margin-top:4px">${dl(Y.d)}: <b style="color:${yOk?'#0b6a0b':'#d03b3b'}">${y[1]} of ${r(TG[c])}</b> target flights completed (${y[0]} scheduled, ${pc(y[0]?y[1]/y[0]:null)} went).</div>
   <div class="small">Last 7 days: ${f1(w[1]/7)} completed a day vs ${r(TG[c])} target · ${pc(w[0]?w[1]/w[0]:null)} of scheduled went.</div></div>`};
 $('#scCls').innerHTML=PR.map(card).join('');
 $('#scSub').innerHTML=`Latest results ${dl(Y.d)} · flights only (dual and solo) · dispatch goal ${r(GOAL*100)}%`;
 // table
 const row=(lab,c,col)=>{const y=c?Y.cls[c]||[0,0]:[Y.pD+Y.pS,Y.cD+Y.cS],w=sumC(L7,c),tg=c?TG[c]:TG.all;const yr=y[0]?y[1]/y[0]:null,wr=w[0]?w[1]/w[0]:null;
  const g=(v,ok)=>`<b style="color:${ok?'#0b6a0b':'#d03b3b'}">${v}</b>`;
  return `<tr><td><b style="color:${col||'inherit'}">${lab}</b></td><td class="n">${r(tg)}</td><td class="n">${y[0]}</td><td class="n">${g(y[1],y[1]>=tg*0.95)}</td><td class="n">${y[0]-y[1]}</td><td class="n">${yr==null?'–':g(pc(yr),yr>=GOAL)}</td><td class="n">${f1(w[0]/7)}</td><td class="n">${g(f1(w[1]/7),w[1]/7>=tg*0.95)}</td><td class="n">${wr==null?'–':g(pc(wr),wr>=GOAL)}</td></tr>`};
 $('#scT').innerHTML=`<tr><th rowspan="2">Flights</th><th class="n" rowspan="2">Daily target<br>completed</th><th class="n" colspan="4" style="text-align:center">${dl(Y.d)}</th><th class="n" colspan="3" style="text-align:center">Last 7 days, per day</th></tr><tr><th class="n">Scheduled</th><th class="n">Completed</th><th class="n">Did not go</th><th class="n">Went</th><th class="n">Scheduled</th><th class="n">Completed</th><th class="n">Went</th></tr>`+
  PR.filter(c=>!P.cls[c].gs).map(c=>row(c,c,CC[c])).join('')+row('All classes',null).replace('<tr>','<tr style="border-top:2px solid #0f2742">');
 // chart 1: last 14 days
 new Chart($('#scCh1'),{type:'bar',data:{labels:L14.map(x=>ds(x.d)),datasets:[
   {label:'Scheduled',data:L14.map(x=>x.pD+x.pS),backgroundColor:'#cfd8e3',order:3},
   {label:'Completed',data:L14.map(x=>x.cD+x.cS),backgroundColor:L14.map(x=>(x.cD+x.cS)>=TG.all*0.95?'#1baf7a':'#d03b3b'),order:2},
   {type:'line',label:`Target completed (${r(TG.all)} a day)`,data:L14.map(()=>r(TG.all)),borderColor:'#0f2742',borderDash:[6,4],borderWidth:2,pointRadius:0,order:1},
   {type:'line',label:'Went (%)',data:L14.map(x=>(x.pD+x.pS)?r((x.cD+x.cS)/(x.pD+x.pS)*100):null),borderColor:'#eda100',borderWidth:2,pointRadius:2,yAxisID:'y2',order:0}]},
  options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index'}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,title:{display:true,text:'flights'}},y2:{position:'right',min:0,max:100,grid:{display:false},ticks:{callback:v=>v+'%'}}}},
  plugins:[{id:'g80',afterDatasetsDraw(ch){const y=ch.scales.y2.getPixelForValue(GOAL*100),g=ch.ctx;g.save();g.strokeStyle='#eda100';g.setLineDash([2,3]);g.beginPath();g.moveTo(ch.chartArea.left,y);g.lineTo(ch.chartArea.right,y);g.stroke();g.fillStyle='#b7791f';g.font='600 10px sans-serif';g.textAlign='right';g.fillText('80% goal',ch.chartArea.right-2,y-3);g.restore()}}]});
 // chart 2: causes
 const UNC=['Weather'],SKIP=['Same-day swap (not a loss)'];let win=7,ch2;
 const causes=arr=>{const m={};arr.forEach(x=>Object.entries(x.cat||{}).forEach(([k,v])=>{if(!SKIP.includes(k))m[k]=(m[k]||0)+v}));const lost=arr.reduce((s,x)=>s+(x.pD+x.pS)-(x.cD+x.cS),0),rec=Object.values(m).reduce((s,v)=>s+v,0);if(lost>rec)m['No reason recorded / incomplete']=lost-rec;return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 const top7=causes(L7).filter(([k])=>!UNC.includes(k)&&!k.startsWith('No reason'))[0];
 function rc(){const arr=win===1?[Y]:L7;const E=causes(arr);
  $('#scWin').innerHTML=[[1,dl(Y.d)],[7,'Last 7 days']].map(([k,l])=>`<button class="sotab${k===win?' on':''}" data-w="${k}">${l}</button>`).join('');
  ch2&&ch2.destroy();ch2=new Chart($('#scCh2'),{type:'bar',data:{labels:E.map(e=>e[0]),datasets:[{data:E.map(e=>e[1]),backgroundColor:E.map(e=>UNC.includes(e[0])?'#9fb3c8':e[0].startsWith('No reason')?'#cfcbc0':'#d03b3b')}]},
   options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:i=>`${i.raw} flights${UNC.includes(i.label)?' · cannot control':''}`}}},scales:{x:{beginAtZero:true,ticks:{precision:0}},y:{grid:{display:false}}}}});
  document.querySelectorAll('#scWin button').forEach(b=>b.onclick=()=>{win=+b.dataset.w;rc()})}
 rc();
 // focus line + realistic plan
 const avgK=(c,f)=>IX.reduce((s,i)=>s+f(S.TEAM[i][c]),0)/IX.length;const T=CLS.reduce((s,c)=>s+r(avgK(c,x=>x.dual+x.night))+r(avgK(c,x=>x.solo+x.spic))+r(avgK(c,x=>x.aatd))+r(avgK(c,x=>x.brief)),0),done=T*(1-CX),need=done/(1-rate7);
 const p1=PR.find(c=>!P.cls[c].gs);
 $('#scFocus').innerHTML=`<b>This week's focus:</b> get <b>${p1}</b> flights out first (priority 1)${top7?` · fix the top cause we control: <b>${top7[0]}</b> (${top7[1]} flights lost in 7 days)`:''} · last 7 days ${pc(1-rate7)} of scheduled flights went against our ${r(GOAL*100)}% goal.`;
 $('#scNote').innerHTML=`How to read this: <b>YES / NO</b> = did the class gain or lose days against the Timeline plan over the last 7 days (the real measure of progress). Daily target = flights the weekly catch-up plan needs completed each day (planned flights × ${r((1-CX)*100)}%). Green = at or above target, red = below. "Went" = completed ÷ scheduled; the dispatch goal is ${r(GOAL*100)}%. Causes come from ETA cancellation codes grouped by responsible department; red bars are causes we can fix, blue is weather, same-day swaps are not counted as losses.
  <br><b>Plan vs reality:</b> the weekly catch-up plan schedules ${r(T)} a day assuming ${r(CX*100)}% cancellations, to complete about ${r(done)}. At last week's actual rate (${pc(rate7)} did not go), we would need to schedule about <b style="color:#d03b3b">${r(need)}</b> to complete the same ${r(done)}. Every point of cancellations we remove brings that number down.`;
})();

(function(){const I=D.imp,C=D.cnxa,DA=D.dana,S=D.dsp,P=D.mgp;if(!I||!C)return;const $=s=>document.querySelector(s);
 const CLS=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},G=I.goal;
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>x==null||isNaN(x)?'–':r(x*100)+'%';const D0=s=>new Date(s+'T00:00:00');
 const dl=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),ds=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const tile=(l,v,s,col)=>`<div><div class="l">${l}</div><div class="v"${col?` style="color:${col}"`:''}>${v}</div><div class="small">${s}</div></div>`;
 const SKIP='Same-day swap (not a loss)',WX='Weather';
 const ACT={'N/A Aircraft':['Maintenance','Confirm tomorrow\'s serviceable PA28s at 1600 and only book what is up; hold 1 spare aircraft for Cathay; MX to give return-to-service times the day before.'],
  'MX - Aircraft':['Maintenance','Squawks found on the line: pre-flight issues reported to MX by 0700 so a swap aircraft can be assigned.'],
  'Prev Msn CX/INC':['Knock-on','When a mission cancels, rebook the next mission in the sequence the same day instead of letting the chain cancel.'],
  'Wrong Msn/Res/Tm':['Scheduling','Check the mission, aircraft and time against the student\'s next mission (Ryan\'s plan) before publishing.'],
  'Mission not reqd':['Scheduling','Check the student\'s completed missions before booking; never book a mission already done or not needed.'],
  'IP Day Off/ Vac':['Scheduling','Load IP leave into the schedule before bids are filled; block days off in ETA.'],
  'Res Dbl booked':['Scheduling','Resource conflict check before publishing.'],'Wrong Student':['Scheduling','Double-check student on each line before publishing.'],
  'Bidding Error':['Scheduling','Bids entered against the official list only.'],'Priority Shift':['Scheduling','Agree priority at the morning meeting, not on the day.'],
  'Crew RestViolate':['Scheduling','Check IP duty and rest before publishing.'],'SP Currency':['Scheduling','Track student currency; book a currency flight before it lapses.'],
  'Wrong Instructor':['Scheduling','Check the IP on each line before publishing.'],
  'IP Sick Part Day':['Instructor staffing','Standby IP each day to cover sick calls.'],'IP Sick Full Day':['Instructor staffing','Standby IP each day to cover sick calls.'],'IP Qualification':['Instructor staffing','Only assign IPs qualified for the mission (check list before publishing).'],
  'SP Sick':['Student','Students report sick by 1800 the day before so the slot can be refilled.'],'SP Grounded':['Student','Clear grounding items before scheduling.'],'SP Unprepared':['Student','Brief readiness check the day before.'],
  'Safety Stop':['Flight line','Review each safety stop at the weekly safety meeting.'],'ATC/ Ramp Delay':['Flight line','Earlier slots; brief ramp flow.'],
  'Stage Chck Unsat':['Standards','Pre-stage mock check before booking the stage check.'],'Prev Msn Unsat':['Standards','Book a remedial lesson instead of the next mission.'],
  'WX - Winds':['Weather','On wind days, swap solos to dual or AATD the day before (forecast check at 1600) instead of cancelling.'],'WX - Ceilings':['Weather','Marginal ceiling forecast: book AATD or ground lessons as the backup in the same slot.'],
  'WX - Visibility':['Weather','Same as ceilings: have an AATD/brief backup ready.'],'WX - T-Storm':['Weather','Morning slots on storm days; backup AATD in the afternoon.'],'TFR':['Weather','Check TFRs the day before and move the route.'],'WX - Heat':['Weather','Early morning slots in heat.']};
 let win='30';
 function render(){const w=C.wc.flight[win]||C.win[win];const days=+win;
  $('#impWin').innerHTML=['7','30','90'].map(k=>`<button class="sotab${k===win?' on':''}" data-w="${k}">Last ${k} days</button>`).join('')+`<span class="small" style="align-self:center;margin-left:8px">Cathay flights (dual and solo) · results to ${dl(C.asOf)}</span>`;
  // did-not-go from dana (flights) for 7/30, else cnx share
  const DY=DA.days.slice(-Math.min(days,DA.days.length));const sch=DY.reduce((s,x)=>s+x.pD+x.pS,0),done=DY.reduce((s,x)=>s+x.cD+x.cS,0);
  const useD=days<=DA.days.length;const S0=useD?sch:w.sched,DN=useD?done:w.sched-w.cnx;const rate=(S0-DN)/S0;const per=S0/Math.min(days,useD?DY.length:days);
  $('#impLede').innerHTML=`Goal: no more than <b>${r(G*100)}%</b> of scheduled flights fail to go. Today <b style="color:#d03b3b">${pc(rate)}</b> do (last ${win} days). This page shows where we lose flights before they reach the schedule (section 1) and after they are scheduled (section 2).`;
  const atG=per*(1-G),now=per*(1-rate);
  $('#impHero').innerHTML=[tile('Did not go',pc(rate),`of ${S0} scheduled flights · goal ${r(G*100)}%`,'#d03b3b'),tile('Flights scheduled a day',f1(per),`plan needs ${r(I.needDone/0.8)} at 20% cancellations, ${r(I.needDone/(1-G))} at 10%`),
   tile('Completed a day now',f1(now),`at ${r(G*100)}%: ${f1(atG)} from the same schedule`),tile('Gained at 10%',`+${r((atG-now)*7)}`,'more flights completed a week from the same schedule','#0b6a0b')].join('');
  // ---- section 1
  const wk=I.weeks.filter(x=>x.days>=5).slice(-8);const lw=wk[wk.length-1]||{req:0,sch:0,notS:0,done:0,days:7};
  const needS=I.needDone/(1-0.2);
  const sErr=Object.entries(w.code).filter(([k])=>(ACT[k]||[])[0]==='Scheduling').sort((a,b)=>b[1]-a[1]);const sErrN=sErr.reduce((s,e)=>s+e[1],0);
  const U=I.stu.filter(x=>x.c!=='CPA32'||D.mgp.cls.CPA32&&!D.mgp.cls.CPA32.gs);
  const under=U.filter(x=>x.sch7<x.tgt*0.8),none2=U.filter(x=>x.nx2===0);
  $('#impS1').innerHTML=`week of ${ds(lw.w)}`;
  $('#impSTiles').innerHTML=[tile('Scheduled a day vs needed',`${f1(lw.sch/lw.days)} / ${r(needS)}`,`flights · gap ${f1(Math.max(0,needS-lw.sch/lw.days))} a day`,lw.sch/lw.days<needS?'#d03b3b':'#0b6a0b'),
   tile('Requests not scheduled',lw.notS,`flight requests last week left as New, Denied or Not Scheduled`,lw.notS>0?'#d03b3b':null),
   tile('Students under-scheduled',under.length,`below 80% of their weekly flight target`,under.length?'#d03b3b':null),
   tile('Nothing booked next day',none2.length,`flying students with no flight on ${dl(new Date(D0(I.asOf).getTime()+864e5).toISOString().slice(0,10))}`,none2.length?'#d03b3b':null),
   tile('Lost to scheduling mistakes',sErrN,`flights in the last ${win} days (${pc(sErrN/w.sched)} of scheduled)`,'#d03b3b')].join('');
  $('#impWkCap').innerHTML=`Needed = flights the weekly plan needs scheduled (${r(needS)} a day, with 20% cancellations). Requested = bids entered. Gap between requested and scheduled = requests that never made the schedule.`;
  Chart.getChart('impWk')?.destroy();
  new Chart($('#impWk'),{type:'bar',data:{labels:wk.map(x=>ds(x.w)),datasets:[{label:'Requested',data:wk.map(x=>x.req),backgroundColor:'#cfd8e3'},{label:'Scheduled',data:wk.map(x=>x.sch),backgroundColor:'#1d5aa3'},{label:'Completed',data:wk.map(x=>x.done),backgroundColor:'#1baf7a'},
   {type:'line',label:'Needed (plan)',data:wk.map(x=>r(needS*x.days)),borderColor:'#d03b3b',borderDash:[6,4],borderWidth:2,pointRadius:0}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index'}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,title:{display:true,text:'flights per week'}}}}});
  $('#impSErr').innerHTML=`<tr><th>Reason</th><th class="n">Flights</th><th>Fix</th></tr>`+(sErr.length?sErr.map(([k,v])=>`<tr><td><b>${k}</b></td><td class="n">${v}</td><td class="small">${ACT[k][1]}</td></tr>`).join(''):'<tr><td colspan="3">None in this window.</td></tr>');
  // student table
  $('#impStuCap').innerHTML=`Last 7 days (${ds(I.w0)} to ${ds(I.asOf)}). Weekly target = flights per student the plan needs scheduled (CPA30 ${f1(I.tgt.CPA30)}, CPA29 ${f1(I.tgt.CPA29)} a week). Red = below 80% of target or no flight booked the next day. Sorted by days behind.`;
  // ---- section 2: execution, maintenance focus (weather is out of our control)
  const dep=Object.entries(w.dept).filter(([k])=>k!==SKIP);const cn=dep.reduce((s,e)=>s+e[1],0);const lost=S0-DN;
  const wx=(dep.find(e=>e[0]===WX)||[0,0])[1],mx=(dep.find(e=>e[0]==='Maintenance')||[0,0])[1];
  const naA=(w.code['N/A Aircraft']||0)+(w.code['MX - Aircraft']||0);
  const IW=I.inc.filter(x=>D0(x.d)>D0(I.asOf)-days*864e5);const incN=IW.length;
  const oth=dep.filter(e=>![WX,'Maintenance'].includes(e[0])).reduce((s,e)=>s+e[1],0);
  const F=D.fleetAvail,PA=F.PA28,down=F.detail.filter(x=>/PA28/.test(x.type)&&x.status==='Down'),needAc=Math.ceil(I.needAc-0.15);
  $('#impS2').innerHTML=`last ${win} days`;
  $('#impELede').innerHTML=`Weather is out of our control, so it is not a focus here (${wx} flights, ${pc(wx/S0)} of scheduled). The biggest problem we can fix is <b>aircraft availability</b>: flights lost because no serviceable PA28 was available, plus incompletes where the flight never got airborne (no Hobbs time).`;
  $('#impETiles').innerHTML=[tile('Lost to maintenance',mx,`${pc(mx/S0)} of scheduled · ${naA} coded N/A Aircraft or MX`,'#d03b3b'),
   tile('Incompletes, no Hobbs',incN,'flights that never flew; no reason recorded in ETA','#d03b3b'),
   tile('PA28 up this morning',`${PA.upNow} / ${PA.active}`,`plan needs ${needAc} a day · ${down.length} down now`,PA.upNow<needAc?'#d03b3b':'#0b6a0b'),
   tile('Other causes we control',oth,`${pc(oth/S0)} of scheduled (scheduling, knock-on, staffing...)`),
   tile('Weather',wx,'out of our control · not a focus','#8a8a8a')].join('');
  // aircraft up chart (last 30 days) with flights lost to maintenance
  const n=Math.min(30,F.dates.length),dts=F.dates.slice(-n),up=PA.start.slice(-n);const mxBy={};DA.days.forEach(x=>mxBy[x.d]=(x.cat||{}).Maintenance||0);
  const short=up.filter(v=>v<needAc).length;
  $('#impAcCap').innerHTML=`Serviceable PA28 at the start of each day (fleet status) against the ${needAc} the weekly plan needs. Red bars = flights lost to maintenance that day. Short of aircraft on <b>${short} of the last ${n} days</b>; 28-day average ${f1(PA.avg28)} up of ${PA.active}.${(()=>{const bad=dts.filter(d=>(mxBy[d]||0)>=3);if(!bad.length)return '';const u=bad.reduce((s,d)=>s+up[dts.indexOf(d)],0)/bad.length;return u>=needAc?` On the ${bad.length} days we lost 3 or more flights to maintenance we still started with ${f1(u)} PA28 up on average, so most losses come from <b>aircraft going down during the day</b> (squawks, inspections coming due), not from a short morning count.`:` On the ${bad.length} days we lost 3 or more flights to maintenance we started with only ${f1(u)} PA28 up on average.`})()}`;
  Chart.getChart('impAc')?.destroy();
  new Chart($('#impAc'),{type:'bar',data:{labels:dts.map(ds),datasets:[
    {type:'line',label:'PA28 up at start of day',data:up,borderColor:'#1d5aa3',backgroundColor:'rgba(29,90,163,.1)',fill:true,borderWidth:2,pointRadius:2,pointBackgroundColor:up.map(v=>v<needAc?'#d03b3b':'#1d5aa3'),tension:.2,yAxisID:'y'},
    {type:'line',label:`Needed (${needAc})`,data:dts.map(()=>needAc),borderColor:'#d03b3b',borderDash:[6,4],borderWidth:2,pointRadius:0,yAxisID:'y'},
    {label:'Flights lost to maintenance',data:dts.map(d=>mxBy[d]??null),backgroundColor:'#d03b3b',yAxisID:'y2',barPercentage:.6}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}},tooltip:{mode:'index'}},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:10}},y:{beginAtZero:true,suggestedMax:PA.active,title:{display:true,text:'PA28 up'}},y2:{position:'right',beginAtZero:true,suggestedMax:12,grid:{display:false},title:{display:true,text:'flights lost'}}}}});
  // down now table
  const ev=down.filter(x=>/Event Due|Inspection/i.test(x.cmnt||'')).length,noRet=down.filter(x=>!x.proj).length;
  $('#impDownCap').innerHTML=`As of ${dl((F.asOf||I.asOf).slice(0,10))}. ${down.length} of ${PA.active} PA28 down: ${ev} for a scheduled inspection or event due, ${down.length-ev} for squawks. <b style="color:#d03b3b">${noRet} have no return-to-service date.</b>`;
  $('#impDown').innerHTML=`<tr><th>Aircraft</th><th class="n">Days down</th><th>Why</th><th>Back in service</th></tr>`+down.sort((a,b)=>(b.days||0)-(a.days||0)).map(x=>{const insp=/Event Due|Inspection/i.test(x.cmnt||'');
   return `<tr><td><b>${x.ac}</b></td><td class="n"><b style="color:${x.days>=3?'#d03b3b':'inherit'}">${x.days??'–'}</b></td><td class="small"><b>${insp?'Scheduled inspection':x.reason||'Squawk'}</b> · ${(x.cmnt||'').replace(/^DVT[.:]?\s*/,'').slice(0,110)}</td><td>${x.proj?dl(x.proj.slice(0,10)):'<b style="color:#d03b3b">No date</b>'}</td></tr>`}).join('');
  // incompletes
  const byWk={};I.inc.forEach(x=>{const d=D0(x.d);d.setDate(d.getDate()-((d.getDay()+6)%7));const k=d.toISOString().slice(0,10);byWk[k]=(byWk[k]||0)+1});
  const wks=Object.keys(byWk).sort().slice(-12);
  $('#impIncCap').innerHTML=`A flight graded I (incomplete) with 0.0 Hobbs never got airborne. ETA records <b>no reason</b> for these, so we cannot tell how many were aircraft problems found at preflight. ${incN} in the last ${win} days (${I.inc.length} in 90 days). Each one needs a reason code the same day (MX squawk, weather, student, IP) so maintenance-related ones show up in the numbers above.`;
  Chart.getChart('impIncCh')?.destroy();
  new Chart($('#impIncCh'),{type:'bar',data:{labels:wks.map(ds),datasets:[{label:'Incompletes, no Hobbs',data:wks.map(k=>byWk[k]),backgroundColor:'#eda100'}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false},title:{display:true,text:'Per week (week starting)'}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}}});
  $('#impInc').innerHTML=`<tr><th>Date</th><th>Student</th><th>Class</th><th>Mission</th><th>IP</th></tr>`+(IW.length?IW.map(x=>`<tr><td>${ds(x.d)} ${x.t}</td><td>${x.s}</td><td><b style="color:${CC[x.c]}">${x.c}</b></td><td>${x.m}</td><td>${x.ip||'<span class="small">solo</span>'}</td></tr>`).join(''):'<tr><td colspan="5">None in this window.</td></tr>');
  const codes=Object.entries(w.code).filter(([k])=>k!=='Resched Same Day'&&!['Weather','Maintenance'].includes((ACT[k]||[''])[0])).sort((a,b)=>b[1]-a[1]).slice(0,8);
  $('#impCodes').innerHTML=`<tr><th>Reason (ETA code)</th><th>Owner</th><th class="n">Flights lost</th><th class="n">% of scheduled</th><th>What to do</th></tr>`+codes.map(([k,v])=>{const a=ACT[k]||['Other','Review at the weekly ops meeting.'];return `<tr><td><b>${k}</b></td><td>${a[0]}</td><td class="n"><b>${v}</b></td><td class="n">${pc(v/w.sched)}</td><td class="small">${a[1]}</td></tr>`}).join('');
  $('#impEAct').innerHTML=[
   `<b>Aircraft status call at 1600 every day</b>: MX confirms tomorrow's serviceable PA28s; scheduling books only what will be up. Target: at least ${needAc} PA28 up at the start of every day (short on ${short} of the last ${n} days).`,
   `<b>Return-to-service date on every down aircraft</b>: ${noRet} of ${down.length} down PA28 have none. MX updates fleet status by 0700 and 1600 so the team can plan around it.`,
   `<b>Plan inspections, don't let them surprise us</b>: ${ev} PA28 are down for an event due or scheduled inspection. Build a 2-week inspection forecast and do them overnight or on the lowest-demand day, one aircraft at a time.`,
   `<b>Line squawks fixed same day for Cathay aircraft</b> (most maintenance losses happen after the day starts): brakes, struts, mags and leaks are short jobs; give them priority so the aircraft flies the next morning.`,
   `<b>Swap, don't cancel</b>: when an aircraft goes down after the schedule is out, move the student to the next available PA28 the same day before cancelling (${naA} flights were coded N/A Aircraft or MX in the last ${win} days).`,
   `<b>Code every incomplete</b>: ${incN} flights in the last ${win} days never flew and have no reason. Dispatch records the cause (MX squawk at preflight, weather, student, IP) the same day.`].map(x=>`<li>${x}</li>`).join('');
  $('#impSAct').innerHTML=[`<b>Fill the gap</b>: schedule ${r(needS)} flights a day (we scheduled ${f1(lw.sch/lw.days)} last week). Use the daily plan on Missions & Goals.`,
   `<b>Clear the request queue</b>: ${lw.notS} flight requests last week never made the schedule. Every request is scheduled, or denied with a reason, by 1400 the day before.`,
   `<b>Book the under-scheduled students first</b>: ${under.length} students got less than 80% of their weekly flights. Start each day's schedule with the red names below.`,
   `<b>No student without a booking</b>: ${none2.length} flying students had no flight booked for the next day. Every flying student has a flight on the schedule every day (solos booked 2 days out).`,
   sErrN?`<b>Stop scheduling mistakes</b>: ${sErrN} flights lost to how they were booked (top: ${sErr.slice(0,2).map(e=>e[0]).join(', ')}). Second person checks the schedule before it is published.`:''].filter(Boolean).map(x=>`<li>${x}</li>`).join('');
  document.querySelectorAll('#impWin button').forEach(b=>b.onclick=()=>{win=b.dataset.w;render()})}
 let sf='red';
 function stu(){const U=I.stu.filter(x=>x.c!=='CPA32'||!D.mgp.cls.CPA32.gs);const rows=(sf==='red'?U.filter(x=>x.sch7<x.tgt*0.8||x.nx2===0):U).slice().sort((a,b)=>(b.b||0)-(a.b||0));
  $('#impStuF').innerHTML=[['red','Needs attention'],['all','All flying students']].map(([k,l])=>`<button class="sotab${k===sf?' on':''}" data-f="${k}">${l}</button>`).join('')+`<span class="small" style="align-self:center;margin-left:6px">${rows.length} students</span>`;
  const R=(v,bad)=>`<b style="color:${bad?'#d03b3b':'#0b6a0b'}">${v}</b>`;
  $('#impStu').innerHTML=`<tr><th>Student</th><th>Class</th><th class="n">Days behind</th><th class="n">Flights scheduled<br>last 7 days</th><th class="n">Weekly target</th><th class="n">Completed<br>last 7 days</th><th class="n">Requests not<br>scheduled</th><th class="n">Booked<br>next day</th><th class="n">Days since<br>last flight</th></tr>`+
   rows.map(x=>`<tr><td>${x.s}</td><td><b style="color:${CC[x.c]}">${x.c}</b></td><td class="n">${x.b??'–'}</td><td class="n">${R(x.sch7,x.sch7<x.tgt*0.8)}</td><td class="n">${f1(x.tgt)}</td><td class="n">${x.done7}</td><td class="n">${x.ns7?R(x.ns7,true):'0'}</td><td class="n">${R(x.nx2,x.nx2===0)}</td><td class="n">${x.dsl??'–'}</td></tr>`).join('');
  document.querySelectorAll('#impStuF button').forEach(b=>b.onclick=()=>{sf=b.dataset.f;stu()})}
 render();stu();
})();

(function(){const A=D.acd;if(!A||!A.req)return;const $=s=>document.querySelector(s);
 const OT=A.other,FL=A.fleet,UP=A.upNow,AN=A.aatdN,AS=A.aatdS,HPD=A.hpd,Q=A.req,NAVY='#0f2742',CAT='#1d5aa3',OTH='#c9cdd4';
 const D0=s=>new Date(s+'T00:00:00'),ds=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),dsh=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const f1=x=>(Math.round(x*10)/10).toFixed(1);
 const _t=new Date(),_today=`${_t.getFullYear()}-${String(_t.getMonth()+1).padStart(2,'0')}-${String(_t.getDate()).padStart(2,'0')}`;
 const N7=A.days.filter(d=>d.d>_today).slice(0,7);const cuCat=Math.ceil(N7.reduce((s,d)=>s+d.fh,0)/N7.length/HPD-0.15),cuAw=cuCat+OT,cuFl=N7.reduce((s,d)=>s+d.fl,0)/N7.length,cuSo=N7.reduce((s,d)=>s+d.ns,0)/N7.length;
 const WK=A.weeks.filter(w=>D0(w.w).getTime()+6*864e5>=D0(_today).getTime()).slice(0,8);const pk=WK.reduce((m,w)=>w.awAvg>m.awAvg?w:m,WK[0]);
 $('#acdSub').innerHTML=`Every number below is <b>airworthy PA28-181 on the line each day</b>: Cathay + ${OT} kept for other programs. Today ${UP} of our ${FL} are airworthy.`;
 const ind=(tag,title,cat,sub,foot,accent)=>{const aw=cat+OT,short=aw-UP;return `<div style="border-radius:14px;padding:16px 18px;background:linear-gradient(135deg,${accent} 0%,${NAVY} 100%);color:#fff;position:relative;overflow:hidden">
  <div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.8;font-weight:700">${tag}</div>
  <div style="font-size:17px;font-weight:700;margin:2px 0 10px">${title}</div>
  <div style="display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap">
   <div><div style="font-size:56px;font-weight:800;line-height:1">${aw}</div><div style="font-size:12px;opacity:.85">airworthy PA28-181 every day</div></div>
   <div style="display:flex;gap:8px;margin-bottom:6px"><span style="background:#ffffff;color:${NAVY};border-radius:999px;padding:4px 12px;font-weight:800;font-size:14px">Cathay ${cat}</span><span style="background:rgba(255,255,255,.18);border-radius:999px;padding:4px 12px;font-weight:600;font-size:14px">Other programs ${OT}</span></div></div>
  <div style="margin-top:12px;font-size:13px;opacity:.92">${sub}</div>
  <div style="margin-top:10px;display:inline-block;background:${short>0?'#d03b3b':'#0b6a0b'};border-radius:8px;padding:4px 10px;font-weight:700;font-size:13px">${short>0?`${short} more airworthy than today (${UP})`:`Covered by today's ${UP} airworthy`}</div>
  ${foot?`<div style="margin-top:8px;font-size:12px;opacity:.75">${foot}</div>`:''}</div>`};
 $('#acdInd').innerHTML=ind('1 · What we request',`Fly every dual and solo requested in the past ${Q.days||7} days`,Q.cat,`Past ${Q.days||7} days (${dsh(Q.from)} to ${dsh(Q.to)}) average: <b>${f1(Q.dual)}</b> duals × ${Q.hpf} h + <b>${f1(Q.soloReq)}</b> solos × ${Q.soloH} h = <b>${f1(Q.hours)} h</b> ÷ ${HPD} h per aircraft = <b>${Q.cat}</b> Cathay aircraft.`,`We scheduled ${f1(Q.sched)} of the ${f1(Q.flights)} flights requested a day. CPA32 started flying 18 Dec, so its rate is the average over its flying days.`,'#2a78d6')+
  ind('2 · Our catch-up goal','Fly every mission Cathay needs to catch up',cuCat,`Next 7 days average: <b>${f1(cuFl-cuSo)}</b> dual × ${Q.hpf} h + <b>${f1(cuSo)}</b> solo × ${Q.soloH} h a day, every student flying their next mission as soon as it is due = <b>${cuCat}</b> Cathay aircraft.`,`Peak week: ${pk.awAvg} airworthy (week of ${dsh(pk.w)}).`,'#6d3fc0');
 // weekly chart: demand from the past two days of requests (Bjarki 17 Dec)
 const pkR=WK.reduce((m,w)=>w.reqAw>m.reqAw?w:m,WK[0]);
 $('#acdWkSub').innerHTML=`based on the past ${Q.days||7} days of requests · average day of each week`;
 const labels=WK.map(w=>'Wk '+dsh(w.w));
 Chart.getChart('acdWk')?.destroy();
 new Chart($('#acdWk'),{type:'bar',data:{labels,datasets:[
   {label:'Cathay (requests)',data:WK.map(w=>w.reqCat),backgroundColor:CAT,borderRadius:{topLeft:0,topRight:0,bottomLeft:8,bottomRight:8},borderSkipped:false,stack:'s',barPercentage:.62},
   {label:`Other programs (${OT})`,data:WK.map(()=>OT),backgroundColor:OTH,borderRadius:{topLeft:8,topRight:8,bottomLeft:0,bottomRight:0},borderSkipped:false,stack:'s',barPercentage:.62},
   {type:'line',label:'Catch-up plan',data:WK.map(w=>w.awAvg),borderColor:'#6d3fc0',borderDash:[4,4],borderWidth:2,pointRadius:3,pointBackgroundColor:'#6d3fc0',stack:'l1'},
   {type:'line',label:`Airworthy today (${UP})`,data:WK.map(()=>UP),borderColor:'#d03b3b',borderWidth:2.5,pointRadius:0,stack:'l2'},
   {type:'line',label:`Fleet (${FL})`,data:WK.map(()=>FL),borderColor:'#8a8a8a',borderDash:[2,4],borderWidth:1.5,pointRadius:0,stack:'l3'}]},
  options:{maintainAspectRatio:false,layout:{padding:{top:22}},plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,pointStyle:'rectRounded',boxWidth:10,padding:16}},
    tooltip:{mode:'index',intersect:false,callbacks:{footer:it=>{const w=WK[it[0].dataIndex];return [`Airworthy needed: ${w.reqAw} (Cathay ${w.reqCat} + ${OT})`,...Object.entries(w.reqBy).map(([c,v])=>`${c}: ${f1(v.ac)} aircraft (${v.src==='req'?'requests':'catch-up plan'})`),`AATDs: ${w.reqDev}`,`Catch-up plan: ${w.awAvg} airworthy`]}}}},
   scales:{x:{stacked:true,grid:{display:false},ticks:{font:{size:12,weight:'600'}}},y:{stacked:true,beginAtZero:true,suggestedMax:Math.max(FL,...WK.map(w=>Math.max(w.reqAw,w.awAvg)))+3,grid:{color:'#eef0f3'},border:{display:false},title:{display:true,text:'airworthy PA28-181'}}}},
  plugins:[{id:'lbl',afterDraw(ch){const g=ch.ctx;g.save();const m0=ch.getDatasetMeta(0),m1=ch.getDatasetMeta(1);
   m0.data.forEach((b,i)=>{const h=b.base-b.y;if(h>22){g.fillStyle='#fff';g.font='700 13px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(WK[i].reqCat,b.x,b.y+h/2)}});
   m1.data.forEach((b,i)=>{const v=WK[i].reqAw;g.font='800 15px sans-serif';g.textAlign='center';g.textBaseline='bottom';const w=g.measureText(v).width+10;g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(b.x-w/2,b.y-24,w,20,6):g.rect(b.x-w/2,b.y-24,w,20);g.fill();g.fillStyle=v>UP?'#d03b3b':NAVY;g.fillText(v,b.x,b.y-6)});g.restore()}}]});
 $('#acdT').innerHTML=`<tr><th>Week of</th><th class="n">Cathay (requests)</th><th class="n">Other</th><th class="n">Airworthy needed</th><th class="n">vs today (${UP})</th><th class="n">AATDs (of ${AN})</th><th class="n">Catch-up plan</th></tr>`+
  WK.map(w=>`<tr><td><b>${dsh(w.w)}</b></td><td class="n"><b style="color:${CAT};font-size:15px">${w.reqCat}</b></td><td class="n">${OT}</td><td class="n"><b style="font-size:15px">${w.reqAw}</b></td><td class="n">${w.reqAw>UP?`<b style="color:#d03b3b">+${w.reqAw-UP}</b>`:'<b style="color:#0b6a0b">ok</b>'}</td><td class="n"><b style="color:${w.reqDev>AN?'#d03b3b':'inherit'}">${w.reqDev}</b></td><td class="n" style="color:#6d3fc0">${w.awAvg}</td></tr>`).join('');
 const hr=A.hr,np=w=>Math.ceil(w/hr-1e-9);
 $('#acdNote').innerHTML=`Aircraft = aircraft hours ÷ ${HPD} hours per PA28-181 a day, with a dual flight at ${Q.hpf} h (current Cathay average per flight) and a solo at ${Q.soloH} h (average time a solo ties up the aircraft). Indicator 1 and the week outlook bars = ETA dual and solo requests, average of the past ${Q.days||7} days, held for each class until it finishes (CPA32: average over its days since it started flying; a class with no requests comes from the catch-up plan). Indicator 2 and the purple catch-up line use the catch-up plan: every student flies their next mission as soon as it is due (one flight a day, solos in daylight, up to ${Q.soloPlan} solos a day, 20% of flights cancel and are flown again), with no aircraft limit. Week figure = average day of that week.<br>
  <b>Aircraft on the property:</b> over the last 28 days ${(+A.avg28).toFixed(1)} of our ${FL} PA28-181 were airworthy on an average day (${Math.round(hr*100)}% dispatch reliability). At that rate, ${Q.aw} airworthy (requested demand) takes <b>${np(Q.aw)}</b> PA28-181 on the property, ${cuAw} airworthy (catch-up, next 7 days) takes <b>${np(cuAw)}</b>, and the week-outlook peak of ${pkR.reqAw} (week of ${dsh(pkR.w)}) takes <b>${np(pkR.reqAw)}</b>. We have ${FL}.`;
})();

(function(){const G=D.goals;if(!G)return;const $=s=>document.querySelector(s);
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),f0=x=>r(x).toLocaleString('en-GB'),pc=x=>r(x*100)+'%';
 const D0=s=>new Date(s+'T00:00:00'),dsh=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const mon=D0(G.month+'-01').toLocaleDateString('en-GB',{month:'long'}),EL=G.el,ND=G.nd,frac=EL/ND;
 const allDays=[...Array(ND)].map((_,i)=>{const d=D0(G.month+'-01');d.setDate(i+1);return d});const lab=allDays.map(d=>d.getDate());
 const cum=a=>{let s=0;return a.map(v=>s+=v)};
 const bar=(v,goal,col)=>`<div style="height:10px;background:#eef0f3;border-radius:6px;overflow:hidden;margin:6px 0 2px;position:relative"><div style="height:100%;width:${Math.min(100,v/goal*100)}%;background:${col}"></div><div style="position:absolute;top:-2px;bottom:-2px;left:${frac*100}%;border-left:2px solid #0f2742"></div></div><div class="small" style="display:flex;justify-content:space-between"><span>${pc(v/goal)} of the ${mon} goal</span><span>| = where we should be today (${pc(frac)})</span></div>`;
 const head=(title,act,goal,unit,exp,proj,extra)=>{const ok=act>=exp*0.98;return `<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:16px">${title}</b><span style="background:${ok?'#0b6a0b':'#d03b3b'};color:#fff;border-radius:10px;padding:1px 9px;font-size:12px;font-weight:700">${ok?'ON TRACK':'BEHIND'}</span></div>
  <div style="display:flex;align-items:baseline;gap:8px;margin-top:6px"><span style="font-size:30px;font-weight:800">${f0(act)}</span><span style="font-size:15px;color:#52514e">of ${f0(goal)} ${unit} goal</span></div>
  ${bar(act,goal,ok?'#1baf7a':'#d03b3b')}
  <div class="small" style="margin-top:6px">Should be at <b>${f0(exp)}</b> by ${dsh(G.asOf)} · ${act>=exp?'ahead by':'behind by'} <b style="color:${ok?'#0b6a0b':'#d03b3b'}">${f0(Math.abs(act-exp))}</b> · at this pace ${mon} ends at <b>${f0(proj)}</b> (${pc(proj/goal)})</div>${extra||''}`};
 const trend=(id,daily,goal,col,unit)=>{const c=cum(daily),pace=c[c.length-1]/EL;
  new Chart($(id),{type:'line',data:{labels:lab,datasets:[
   {label:'Actual',data:lab.map((_,i)=>i<EL?r(c[i]*10)/10:null),borderColor:col,backgroundColor:col+'22',fill:true,borderWidth:3,pointRadius:0},
   {label:'Goal pace',data:lab.map((_,i)=>r(goal*(i+1)/ND)),borderColor:'#0f2742',borderDash:[6,4],borderWidth:2,pointRadius:0},
   {label:'At current pace',data:lab.map((_,i)=>i>=EL-1?r(pace*(i+1)):null),borderColor:col,borderDash:[2,3],borderWidth:2,pointRadius:0}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:10}}},tooltip:{mode:'index',intersect:false,callbacks:{title:it=>dsh(G.month+'-'+String(it[0].label).padStart(2,'0')),label:i=>i.raw==null?null:`${i.dataset.label}: ${f0(i.raw)} ${unit}`}}},
   scales:{x:{grid:{display:false},ticks:{maxTicksLimit:8,font:{size:9}},title:{display:true,text:mon,font:{size:10}}},y:{beginAtZero:true,ticks:{font:{size:9}}}}}})};
 // 1) hours
 const H=G.hours,ha=H.daily.reduce((s,v)=>s+v,0),he=H.goal*frac,hp=ha/EL*ND,ps=ha/H.nst;
 $('#glH').innerHTML=head(`Flight hours · ${mon}`,ha,H.goal,'h',he,hp,`<div class="small" style="margin-top:4px">Per student: <b>${f1(ps)} h</b> of ${H.perStu} h (${f1(H.perStu*frac)} h by today) · ${H.nst} students${Object.entries(H.cls).map(([c,x])=>` · ${c} ${f0(x.h)} h`).join('')}</div>`);
 trend('#glHc',H.daily,H.goal,'#2a78d6','h');
 // 2) missions
 const M=G.missions,ma=M.daily.reduce((s,v)=>s+v,0),me=M.goal*frac,mp=ma/EL*ND;
 $('#glM').innerHTML=head(`Flight missions · ${mon}`,ma,M.goal,'flights',me,mp,`<div class="small" style="margin-top:4px">Goal = ${H.goal} h ÷ ${G.hpf} h per flight (Cathay average, last 90 days) · about <b>${f1(M.goal/ND)}</b> completed flights a day needed, flying <b>${f1(ma/EL)}</b>${Object.entries(H.cls).map(([c,x])=>` · ${c} ${x.m}`).join('')}</div>`);
 trend('#glMc',M.daily,M.goal,'#1baf7a','flights');
 // 3) days to make up
 const K=G.mk,cs=Object.keys(K),gT=cs.reduce((s,c)=>s+K[c].goal,0),aT=cs.reduce((s,c)=>s+K[c].made,0),eT=gT*frac,ok=aT>=eT*0.98;
 $('#glD').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:16px">Days made up · ${mon}</b><span style="background:${ok?'#0b6a0b':'#d03b3b'};color:#fff;border-radius:10px;padding:1px 9px;font-size:12px;font-weight:700">${ok?'ON TRACK':'BEHIND'}</span></div>
  <div style="display:flex;align-items:baseline;gap:8px;margin-top:6px"><span style="font-size:30px;font-weight:800;color:${aT>=0?'inherit':'#d03b3b'}">${aT>=0?'+':''}${f1(aT)}</span><span style="font-size:15px;color:#52514e">of ${f1(gT)} days goal (all flying classes)</span></div>
  ${bar(Math.max(0,aT),gT,ok?'#1baf7a':'#d03b3b')}
  <div class="small" style="margin-top:6px">Should have made up <b>${f1(eT)}</b> by ${dsh(G.asOf)}. Goal = each class closes its gap evenly to its planned completion date.</div>
  <div class="small" style="margin-top:4px">${cs.map(c=>`<b>${c}</b>: ${K[c].made>=0?'+':''}${f1(K[c].made)} of ${f1(K[c].goal)} days (${f1(K[c].b0)} → ${f1(K[c].bNow)} behind)`).join(' · ')} · CPA32 starts flying 18 Dec</div>`;
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3'};const idx=d=>D0(d).getDate()-1;
 const tot=lab.map((_,i)=>{let s=0,any=false;cs.forEach(c=>{const p=K[c].ser.find(x=>idx(x[0])===i&&x[0].startsWith(G.month));if(p){s+=p[1];any=true}});return any&&i<EL?r(s*10)/10:null});
 new Chart($('#glDc'),{type:'line',data:{labels:lab,datasets:[
   {label:'All classes',data:tot,borderColor:'#6d3fc0',backgroundColor:'#6d3fc022',fill:true,borderWidth:3,pointRadius:0},
   ...cs.map(c=>({label:c,data:lab.map((_,i)=>{const p=K[c].ser.find(x=>idx(x[0])===i&&x[0].startsWith(G.month));return p&&i<EL?p[1]:null}),borderColor:CC[c]||'#888',borderWidth:1.5,pointRadius:0})),
   {label:'Goal pace',data:lab.map((_,i)=>r(gT*(i+1)/ND*10)/10),borderColor:'#0f2742',borderDash:[6,4],borderWidth:2,pointRadius:0}]},
  options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:10}}},tooltip:{mode:'index',intersect:false,callbacks:{title:it=>dsh(G.month+'-'+String(it[0].label).padStart(2,'0')),label:i=>i.raw==null?null:`${i.dataset.label}: ${i.raw>=0?'+':''}${f1(i.raw)} days`}}},
   scales:{x:{grid:{display:false},ticks:{maxTicksLimit:8,font:{size:9}},title:{display:true,text:mon+' (above 0 = days made up)',font:{size:10}}},y:{ticks:{font:{size:9}}}}}});
})();

(function(){const A=D.acd;if(!A||!A.months||!A.cls)return;const $=s=>document.querySelector(s);
 const CL=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},OT=A.other,UP=A.upNow,FL=A.fleet,Q=A.req,HPD=A.hpd;
 const F=D.fleetAvail,P44=F.PA44,D0=s=>new Date(s+'T00:00:00'),dsh=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),mn=m=>D0(m+'-01').toLocaleDateString('en-GB',{month:'short',year:'numeric'});
 const f1=x=>(Math.round(x*10)/10).toFixed(1),r=Math.round;
 const _t=new Date(),_today=`${_t.getFullYear()}-${String(_t.getMonth()+1).padStart(2,'0')}-${String(_t.getDate()).padStart(2,'0')}`;
 const N7=A.days.filter(d=>d.d>_today).slice(0,7);const cuAw=Math.ceil(N7.reduce((s,d)=>s+d.fh,0)/N7.length/HPD-0.15)+OT;
 const M=A.months;
 if($('#cmCh')){ // 1) monthly (replaced 16 Dec by the fleet-demand charts)
 $('#cmSub').innerHTML=`busiest week of each month, average day`;
 $('#cmCap').innerHTML=`Same catch-up model as the top of the page: every student flies their next mission as soon as it is due, ${r(D.dsp.cx*100)}% of flights cancel and are flown again, dual ${Q.hpf} h, solo ${Q.soloH} h, ${HPD} h per aircraft a day. PA28-181 bars include the ${OT} for other programs. Phase IV missions are on the PA44. The dashed line is what we request today (${Q.aw} airworthy).`;
 const ds=[...CL.map(c=>({label:`${c} PA28`,data:M.map(m=>m.c28[c]),backgroundColor:CC[c],stack:'p28',borderRadius:3})),{label:`Other programs (${OT})`,data:M.map(()=>OT),backgroundColor:'#c9cdd4',stack:'p28',borderRadius:3},
   {label:'Cathay PA44',data:M.map(m=>m.t44),backgroundColor:'#9b7bd8',stack:'p44',borderRadius:3},
   {type:'line',label:`Requested demand (${Q.aw})`,data:M.map(()=>Q.aw),borderColor:'#2a78d6',borderDash:[8,5],borderWidth:2,pointRadius:0,stack:'l1'},
   {type:'line',label:`PA28 airworthy today (${UP})`,data:M.map(()=>UP),borderColor:'#d03b3b',borderWidth:2,pointRadius:0,stack:'l2'}];
 new Chart($('#cmCh'),{type:'bar',data:{labels:M.map(m=>mn(m.mo)),datasets:ds},options:{maintainAspectRatio:false,layout:{padding:{top:18}},plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,pointStyle:'rectRounded',boxWidth:10}},tooltip:{mode:'index',intersect:false}},
  scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,grid:{color:'#eef0f3'},title:{display:true,text:'airworthy aircraft'}}}},
  plugins:[{id:'cm',afterDraw(ch){const g=ch.ctx;g.save();g.font='800 13px sans-serif';g.textAlign='center';const m=ch.getDatasetMeta(CL.length);m.data.forEach((b,i)=>{const v=M[i].t28+OT;g.fillStyle=v>UP?'#d03b3b':'#0f2742';g.fillText(v,b.x,b.y-5)});
   const m4=ch.getDatasetMeta(CL.length+1);m4.data.forEach((b,i)=>{if(M[i].t44){g.fillStyle='#5b3aa6';g.fillText(M[i].t44,b.x,b.y-5)}});g.restore()}}]});
 $('#cmT').innerHTML=`<tr><th>Month</th>${CL.map(c=>`<th class="n" style="color:${CC[c]}">${c}</th>`).join('')}<th class="n">Cathay PA28</th><th class="n">Other</th><th class="n">PA28 airworthy</th><th class="n">vs today (${UP})</th><th class="n">PA44 Cathay</th><th class="n">vs today (${P44.upNow})</th></tr>`+
  M.map(m=>{const ca=m.t28,aw=ca+OT;return `<tr><td><b>${mn(m.mo)}</b> <span class="small">wk ${dsh(m.w)}</span></td>${CL.map(c=>`<td class="n">${m.c28[c]?f1(m.c28[c]):'–'}</td>`).join('')}<td class="n"><b style="color:#1d5aa3">${ca}</b></td><td class="n">${OT}</td><td class="n"><b style="font-size:15px">${aw}</b></td><td class="n">${aw>UP?`<b style="color:#d03b3b">+${aw-UP}</b>`:'<b style="color:#0b6a0b">ok</b>'}</td><td class="n"><b>${m.t44||'–'}</b></td><td class="n">${m.t44>P44.upNow?`<b style="color:#d03b3b">+${m.t44-P44.upNow}</b>`:m.t44?'<b style="color:#0b6a0b">ok</b>':''}</td></tr>`}).join('');
 }
 // 2) by class
 const K=A.cls;const fin=c=>K[c].fin?D0(K[c].fin).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'–';
 $('#ccCap').innerHTML=`Aircraft per day for each class. <b>Requested</b> = average of the past ${Q.days||7} days of requests: duals × ${Q.hpf} h + solos × ${Q.soloH} h. <b>Catch-up</b> = next 4 weeks of the catch-up model. <b>Flying now</b> = completed flights a day over the last 30 days. CPA32 starts flying 18 Dec, so it has no requests or flights yet.`;
 new Chart($('#ccCh'),{type:'bar',data:{labels:CL,datasets:[{label:'Requested',data:CL.map(c=>K[c].reqAc),backgroundColor:'#2a78d6',borderRadius:4},{label:'Catch-up',data:CL.map(c=>K[c].cuAc),backgroundColor:'#6d3fc0',borderRadius:4},{label:'Flying now',data:CL.map(c=>K[c].doneAc),backgroundColor:'#c9cdd4',borderRadius:4}]},
  options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,pointStyle:'rectRounded',boxWidth:10}}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,title:{display:true,text:'aircraft a day'}}}}});
 const tot=k=>CL.reduce((s,c)=>s+K[c][k],0);
 $('#ccT').innerHTML=`<tr><th>Class</th><th class="n">Students</th><th class="n">Requested<br>dual / solo a day</th><th class="n">Aircraft<br>requested</th><th class="n">Catch-up<br>flights a day</th><th class="n">Aircraft<br>catch-up</th><th class="n">Completed<br>a day now</th><th class="n">Aircraft<br>now</th><th>All flights done</th></tr>`+
  CL.map(c=>{const x=K[c];return `<tr><td><b style="color:${CC[c]}">${c}</b></td><td class="n">${x.n}</td><td class="n">${f1(x.reqD)} / ${f1(x.soloPlan)}</td><td class="n"><b>${f1(x.reqAc)}</b></td><td class="n">${f1(x.cuFl)}</td><td class="n"><b>${f1(x.cuAc)}</b></td><td class="n">${f1(x.done)}</td><td class="n">${f1(x.doneAc)}</td><td>${fin(c)}</td></tr>`}).join('')+
  `<tr style="border-top:2px solid #0f2742"><td><b>Cathay</b></td><td class="n">${tot('n')}</td><td class="n">${f1(tot('reqD'))} / ${f1(tot('soloPlan'))}</td><td class="n"><b>${f1(tot('reqAc'))}</b></td><td class="n">${f1(tot('cuFl'))}</td><td class="n"><b>${f1(tot('cuAc'))}</b></td><td class="n">${f1(tot('done'))}</td><td class="n">${f1(tot('doneAc'))}</td><td></td></tr>`;
 // 3) airworthy last 30 days
 const n=Math.min(30,F.dates.length),dts=F.dates.slice(-n),up=F.PA28.start.slice(-n);
 const short=up.filter(v=>v<Q.aw).length;
 $('#caCap').innerHTML=`PA28-181 airworthy at the start of each day. We were below requested demand (${Q.aw}) on <b>${short} of the last ${n} days</b> and below the catch-up need (${cuAw}) on <b>${up.filter(v=>v<cuAw).length}</b>. Today ${UP} of ${FL} airworthy; 28-day average ${f1(F.PA28.avg28)}.`;
 new Chart($('#caCh'),{type:'line',data:{labels:dts.map(dsh),datasets:[{label:'Airworthy at start of day',data:up,borderColor:'#0ca30c',backgroundColor:'rgba(12,163,12,.12)',fill:true,borderWidth:2.5,pointRadius:2,tension:.25},
   {label:`Requested demand (${Q.aw})`,data:dts.map(()=>Q.aw),borderColor:'#2a78d6',borderDash:[8,5],borderWidth:2,pointRadius:0},{label:`Catch-up, next 7 days (${cuAw})`,data:dts.map(()=>cuAw),borderColor:'#6d3fc0',borderDash:[3,3],borderWidth:2,pointRadius:0},{label:`Fleet (${FL})`,data:dts.map(()=>FL),borderColor:'#8a8a8a',borderWidth:1,pointRadius:0}]},
  options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,boxWidth:8}}},scales:{x:{grid:{display:false},ticks:{maxTicksLimit:8}},y:{beginAtZero:true,suggestedMax:Math.max(FL,Q.aw,cuAw)+2}}}});
 const dn=F.detail.filter(x=>x.status==='Down').sort((a,b)=>(/PA28/.test(b.type)-/PA28/.test(a.type))||(a.days-b.days));
 $('#caT').innerHTML=`<tr><th>Down now</th><th>Type</th><th class="n">Days</th><th>Why</th></tr>`+dn.map(x=>`<tr><td><b>${x.ac}</b></td><td>${x.type.replace('-181','')}</td><td class="n"><b style="color:${x.days>=3?'#d03b3b':'inherit'}">${x.days}</b></td><td class="small">${/Event Due|Inspection/i.test(x.cmnt||'')?'Scheduled inspection':(x.reason||'Squawk')}</td></tr>`).join('');
 // 4) assumptions
 const AS=[['Dual flight (incl. SPIC and night)',`${Q.hpf} h of aircraft time (current Cathay average per flight)`],['Solo flight',`${Q.soloH} h of aircraft time`],['Solos planned a day',`${Q.soloPlan} (all classes); every dual that is due is scheduled`],['Aircraft time per PA28-181 a day',`${HPD} h`],['Kept for other programs',`${OT} PA28-181 airworthy`],
  ['Requested demand',`ETA dual and solo requests, average of the past ${Q.days||7} days (${dsh(Q.from)} to ${dsh(Q.to)}): ${f1(Q.dual)} duals and ${f1(Q.soloReq)} solos a day`],['Catch-up demand',`Every student flies their next mission as soon as it is due: 1 flight a day, every dual that is due, solos in daylight, up to ${Q.soloPlan} solos a day, no aircraft or AATD limit`],
  ['Cancellations in the catch-up model',`${r(D.dsp.cx*100)}% of flights cancel and are flown again`],['Phase IV missions','PA44'],['Historic dispatch reliability',`${f1(A.avg28)} of ${FL} PA28-181 airworthy on an average day (${r(A.hr*100)}%, last 28 days)`]];
 $('#asT').innerHTML=AS.map(([k,v])=>`<tr><td style="width:280px"><b>${k}</b></td><td>${v}</td></tr>`).join('');
})();

(function(){const A=D.acd;if(!A||!A.tw)return;const $=s=>document.querySelector(s);
 const T=A.tw,W=T.weeks,CL3=['CPA29','CPA30','CPA32'],CO={CPA29:'#2a78d6',CPA30:'#eb6834',CPA32:'#1baf7a'},OT=A.other;
 const R={PA28:{n:'PA28-181',k:'p28',u:'aircraft'},PA44:{n:'PA44',k:'p44',u:'aircraft'},AATD:{n:'AATD',k:'at',u:'devices'}};
 const D0=s=>new Date(s+'T00:00:00'),fdt=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),lbl=W.map(d=>D0(d).toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
 const f1=x=>(Math.round(x*10)/10).toFixed(1),cu=v=>Math.ceil(v-0.05);
 const tot=r=>W.map((_,i)=>CL3.reduce((s,c)=>s+T.c[c][R[r].k][i],0));
 const S={PA28:tot('PA28'),PA44:tot('PA44'),AATD:tot('AATD')};const S2=S.PA28.map(v=>v>0?v+OT:0);
 const pk=a=>{const m=Math.max(...a);return {m,i:a.indexOf(m)}};
 const fs=D.c32&&D.c32.flightStart||'2026-12-18';const ci=Math.max(0,W.findIndex(w=>D0(w).getTime()+6*864e5>=D0(fs).getTime()));
 const mark={id:'c32f',afterDatasetsDraw(ch){const {ctx,chartArea:a,scales:{x}}=ch;const px=x.getPixelForValue(ci);ctx.save();ctx.strokeStyle='#1baf7a';ctx.lineWidth=1.5;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(px,a.top);ctx.lineTo(px,a.bottom);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#0f6b4a';ctx.font='600 11px '+Chart.defaults.font.family;ctx.textAlign='left';ctx.fillText('CPA32 flying from '+D0(fs).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),px+4,a.bottom-22);ctx.restore()}};
 const pl={id:'pk',afterDatasetsDraw(ch){const {ctx}=ch;ctx.save();ctx.font='700 12px '+Chart.defaults.font.family;
   ch.data.datasets.forEach((ds,di)=>{if(!ds._pk)return;const m=ch.getDatasetMeta(di);const mx=Math.max(...ds.data);if(mx<=0)return;const i=ds.data.indexOf(mx),p=m.data[i];const t='Peak '+f1(mx);const w=ctx.measureText(t).width;const x=Math.min(p.x+4,ch.chartArea.right-w-6),y=di===0&&ch.data.datasets[1]&&ch.data.datasets[1]._pk?p.y+18:p.y-8;
    ctx.fillStyle='rgba(252,252,251,.92)';ctx.fillRect(x-2,y-12,w+6,16);ctx.fillStyle=ds.borderColor;ctx.textAlign='left';ctx.fillText(t,x,y)});
   const n=ch.data.datasets.length;const av=ch.getDatasetMeta(n-2).data,fl=ch.getDatasetMeta(n-1).data;ctx.textAlign='right';ctx.fillStyle='#0b6a0b';ctx.fillText('Available now: '+ch.data.datasets[n-2].data[0],av[av.length-1].x,av[av.length-1].y-6);if(ch.data.datasets[n-1].data[0]!==ch.data.datasets[n-2].data[0]){ctx.fillStyle='#6f6e68';ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.fillText('Active fleet: '+ch.data.datasets[n-1].data[0],fl[fl.length-1].x,fl[fl.length-1].y-5)}ctx.restore()}};
 $('#fdCap').innerHTML=`Average day of each week for Cathay students only (CPA29, CPA30, CPA32), from now until the last flight, on the same catch-up model as the top of the page: every student flies their next mission as soon as it is due, 20% of flights are cancelled and flown again, dual 1.98 h and solo 4 h of aircraft time, ${A.hpd} h per aircraft a day, AATD at ${A.aatdS} sessions per device a day. Phase IV missions fly on the PA44. The black PA28-181 line adds the ${OT} aircraft kept for other programs.`;
 const tiles=[['PA28','PA28-181 · Cathay',S.PA28],['PA28','PA28-181 · incl. 2 other programs',S2],['PA44','PA44 · Cathay',S.PA44],['AATD','AATD · Cathay',S.AATD]];
 $('#fdTiles').innerHTML=tiles.map(([r,lab,a])=>{const p=pk(a),av=T.avail[r],x=cu(p.m)-av;return `<div class="card kpi" style="border-left:4px solid ${lab.includes('other')?'#0b0b0b':'#2a78d6'};padding:12px 14px"><div class="lab">${lab}</div><div class="val" style="font-size:26px">${cu(p.m)} ${R[r].u}</div><div class="sub">Peak ${f1(p.m)} in the week of ${fdt(W[p.i])}. ${x>0?`<b style="color:#b42323">Short by ${x}</b> against the ${av} available now`:`Covered by the ${av} available now`}.</div></div>`}).join('');
 ['PA28','PA44','AATD'].forEach(r=>{const ds=[{label:'Cathay catch-up need',data:S[r].map(v=>+v.toFixed(2)),borderColor:'#2a78d6',backgroundColor:'rgba(42,120,214,.10)',fill:'origin',borderWidth:3,stepped:true,pointRadius:0,pointHoverRadius:5,_pk:1}];
  if(r==='PA28')ds.push({label:`Cathay + ${OT} other programs`,data:S2.map(v=>+v.toFixed(2)),borderColor:'#0b0b0b',borderWidth:2.5,stepped:true,pointRadius:0,fill:false,_pk:1});
  ds.push({label:'Available now',data:W.map(()=>T.avail[r]),borderColor:'#0ca30c',borderWidth:2.5,borderDash:[7,5],pointRadius:0,fill:false},{label:'Active fleet',data:W.map(()=>T.fleet[r]),borderColor:'#8a8a83',borderWidth:1.5,borderDash:[2,4],pointRadius:0,fill:false});
  const mx=Math.ceil(Math.max(T.fleet[r],...ds.flatMap(d=>d.data))+2);
  new Chart($('#fd'+r),{type:'line',data:{labels:lbl,datasets:ds},options:{maintainAspectRatio:false,layout:{padding:{top:24,right:16}},interaction:{mode:'index',intersect:false},
   scales:{y:{beginAtZero:true,max:mx,ticks:{stepSize:r==='PA28'?2:1},title:{display:true,text:R[r].n+' '+R[r].u+' needed',font:{weight:'600'}}},x:{grid:{display:false},title:{display:true,text:'Week starting',font:{weight:'600'}},ticks:{maxTicksLimit:9}}},
   plugins:{legend:{display:false},tooltip:{callbacks:{title:i=>R[r].n+' · week of '+fdt(W[i[0].dataIndex]),label:c=>c.dataset.label+': '+f1(c.raw)+(c.datasetIndex<(r==='PA28'?2:1)&&c.raw>0?' (round up to '+cu(c.raw)+')':'')}}}},plugins:[pl,mark]})});
 // monthly table
 const mo={};W.forEach((d,i)=>{(mo[d.slice(0,7)]=mo[d.slice(0,7)]||[]).push(i)});
 const cell=(v,r)=>{const n=cu(v);if(!n)return '<span class="neutral">0</span>';const x=n-T.avail[r];return `<b style="font-size:15px">${n}</b> ${x>0?`<span style="color:#b42323;font-weight:700">short ${x}</span>`:'<span style="color:#0b6a0b;font-weight:600">covered</span>'}`};
 const mx=(a,ix)=>Math.max(...ix.map(i=>a[i]));
 $('#fdT').innerHTML=`<tr><th>Month</th><th class="n">PA28-181: Cathay</th><th class="n">PA28-181: incl. 2 other</th><th class="n">PA44: Cathay</th><th class="n">AATD: Cathay</th></tr>`+Object.entries(mo).map(([m,ix])=>`<tr><td><b>${D0(m+'-01').toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</b></td><td class="n">${cell(mx(S.PA28,ix),'PA28')}</td><td class="n">${cell(mx(S2,ix),'PA28')}</td><td class="n">${cell(mx(S.PA44,ix),'PA44')}</td><td class="n">${cell(mx(S.AATD,ix),'AATD')}</td></tr>`).join('');
 // three classes
 const ov=W.map((_,i)=>i).filter(i=>CL3.every(c=>T.c[c].p28[i]+T.c[c].p44[i]+T.c[c].at[i]>0.05));
 const fin=c=>{let j=-1;W.forEach((_,i)=>{if(T.c[c].p28[i]+T.c[c].p44[i]>0.05)j=i});return j};
 $('#f3Cap').innerHTML=`Each class stacked, same catch-up model. ${ov.length?`All three classes fly at the same time from the week of <b>${fdt(W[ov[0]])}</b> to the week of <b>${fdt(W[ov[ov.length-1]])}</b> (shaded). Peak in that window: <b>${cu(mx(S.PA28,ov))} PA28-181</b> (${cu(mx(S2,ov))} with other programs), <b>${cu(mx(S.PA44,ov))} PA44</b> and <b>${cu(mx(S.AATD,ov))} AATD</b>.`:''} Last flights on this plan: ${CL3.map(c=>`${c} week of ${fin(c)>=0?fdt(W[fin(c)]):'–'}`).join(' · ')}.`;
 const band={id:'bd',beforeDatasetsDraw(ch){if(!ov.length)return;const {ctx,chartArea:a,scales:{x}}=ch;const w=x.getPixelForValue(1)-x.getPixelForValue(0);const x0=x.getPixelForValue(ov[0])-w/2,x1=x.getPixelForValue(ov[ov.length-1])+w/2;ctx.save();ctx.fillStyle='rgba(27,175,122,.12)';ctx.fillRect(x0,a.top,x1-x0,a.bottom-a.top);ctx.fillStyle='#0f4a33';ctx.font='600 11.5px '+Chart.defaults.font.family;ctx.textAlign='left';ctx.fillText('All 3 classes flying',x0+4,a.bottom-6);ctx.restore()}};
 ['PA28','PA44','AATD'].forEach(r=>{const k=R[r].k;const tl={id:'tl'+r,afterDatasetsDraw(ch){const p=pk(S[r]);if(p.m<=0)return;const {ctx,scales:{x,y}}=ch;ctx.save();ctx.font='700 12px '+Chart.defaults.font.family;ctx.fillStyle='#0b0b0b';ctx.textAlign='center';ctx.fillText('Peak '+f1(p.m)+' (all classes)',Math.min(Math.max(x.getPixelForValue(p.i),ch.chartArea.left+70),ch.chartArea.right-70),y.getPixelForValue(p.m)-6);ctx.restore()}};
  new Chart($('#f3'+r),{type:'line',data:{labels:lbl,datasets:[...CL3.map(c=>({label:c,data:T.c[c][k],borderColor:CO[c],backgroundColor:CO[c]+'cc',fill:true,stack:'s',stepped:true,pointRadius:0,borderWidth:1})),
   {label:'Available now',data:W.map(()=>T.avail[r]),borderColor:'#0ca30c',borderWidth:2.5,borderDash:[7,5],pointRadius:0,fill:false,stack:'a'},{label:'Active fleet',data:W.map(()=>T.fleet[r]),borderColor:'#8a8a83',borderWidth:1.5,borderDash:[2,4],pointRadius:0,fill:false,stack:'b'}]},
   options:{maintainAspectRatio:false,layout:{padding:{top:22,right:12}},interaction:{mode:'index',intersect:false},scales:{y:{stacked:true,beginAtZero:true,max:Math.ceil(Math.max(T.fleet[r],...S[r])+2),ticks:{stepSize:r==='PA28'?2:1},title:{display:true,text:R[r].n+' '+R[r].u+' needed'}},x:{grid:{display:false},ticks:{maxTicksLimit:9}}},
    plugins:{legend:{display:false},tooltip:{filter:i=>i.datasetIndex>2||i.raw>0.01,callbacks:{title:i=>'Week of '+fdt(W[i[0].dataIndex]),label:c=>c.dataset.label+': '+f1(c.raw),footer:i=>'All classes: '+f1(S[r][i[0].dataIndex])+' (round up to '+cu(S[r][i[0].dataIndex])+')'}}}},plugins:[band,tl,mark]})});
 const cf=v=>v>0.05?f1(v):'<span class="neutral">–</span>';
 $('#f3T').innerHTML=`<tr><th>Month</th>${['PA28','PA44','AATD'].map(r=>(r==='AATD'?'':CL3.map(c=>`<th class="n">${R[r].n.replace('-181','')} · ${c}</th>`).join(''))+`<th class="n">${R[r].n.replace('-181','')} total</th>`).join('')}</tr>`+
  Object.entries(mo).map(([m,ix])=>{const cells=['PA28','PA44','AATD'].map(r=>{const k=R[r].k;const i=ix.reduce((b,j)=>S[r][j]>S[r][b]?j:b,ix[0]);return (r==='AATD'?'':CL3.map(c=>`<td class="n">${cf(T.c[c][k][i])}</td>`).join(''))+`<td class="n" style="white-space:nowrap">${cell(S[r][i],r)}</td>`}).join('');return `<tr><td style="white-space:nowrap"><b>${D0(m+'-01').toLocaleDateString('en-GB',{month:'short',year:'numeric'})}</b></td>${cells}</tr>`}).join('');
})();

(function(){const B=D.bill;if(!B)return;const $=s=>document.querySelector(s);
 const TY=[['dual','Dual flights','#2a78d6'],['solo','Solo flights','#f08c2e'],['aatd','AATD','#6d3fc0']];
 const D0=s=>new Date(s+'T00:00:00'),fd=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
 const f1=x=>(Math.round(x*10)/10).toFixed(1),f0=x=>Math.round(x).toLocaleString('en-GB');
 const T=B.tot,TH=TY.reduce((s,[k])=>s+T[k].h,0),TN=TY.reduce((s,[k])=>s+T[k].n,0),nd=B.daily.length;
 $('#blPer').textContent=`Last 30 days (${fd(B.period[0])} to ${fd(B.period[1])}), completed, active Cathay classes`;
 const card=([l,v,s,c])=>`<div class="card" style="border-left:4px solid ${c}"><div class="kpi"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div></div>`;
 $('#blKpis').innerHTML=[['Total billable hours',f1(TH),`${f0(TN)} completed · ${f1(TH/nd)} hours a day on average`,'#173a63'],
  ...TY.map(([k,l,c])=>[l,f1(T[k].h)+' h',`${f0(T[k].n)} completed · avg ${f1(T[k].h/Math.max(1,T[k].n))} h each · ${Math.round(T[k].h/TH*100)}% of billable hours`,c])].map(card).join('');
 const lb=B.daily.map(r=>D0(r.d).toLocaleDateString('en-GB',{day:'numeric',month:'short'}));
 const lab=dec=>({id:'bl'+Math.random(),afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.textAlign='center';const F0=Chart.defaults.font.family;
  ch.data.datasets.forEach((ds,i)=>ch.getDatasetMeta(i).data.forEach((b,j)=>{const v=+ds.data[j];if(!(v>0))return;const h=Math.abs(b.base-b.y),txt=dec?v.toFixed(dec):String(v);g.font='700 '+(dec?9.5:10.5)+'px '+F0;if(h>=13&&g.measureText(txt).width<b.width+2){g.fillStyle='#fff';g.textBaseline='middle';g.fillText(txt,b.x,(b.y+b.base)/2)}}));
  const last=ch.getDatasetMeta(ch.data.datasets.length-1).data;g.textBaseline='bottom';g.fillStyle='#0b0b0b';g.font='700 11px '+F0;
  last.forEach((b,j)=>{const tot=ch.data.datasets.reduce((a,ds)=>a+(+ds.data[j]||0),0);if(tot>0){const y=Math.min(...ch.data.datasets.map((ds,i)=>ch.getDatasetMeta(i).data[j].y));g.fillText(dec?tot.toFixed(dec):tot,b.x,y-3)}});g.restore()}});
 const mk=(id,suf,unit,dec)=>new Chart($('#'+id),{type:'bar',data:{labels:lb,datasets:TY.map(([k,l,c])=>({label:l,data:B.daily.map(r=>r[k+suf]),backgroundColor:c,stack:'s'}))},
  options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},scales:{x:{stacked:true,grid:{display:false},ticks:{autoSkip:false,maxRotation:60,minRotation:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'12%',title:{display:true,text:unit}}},
   plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:12}},tooltip:{callbacks:{title:i=>fd(B.daily[i[0].dataIndex].d),label:c=>c.dataset.label+': '+(dec?(+c.raw).toFixed(dec):c.raw)+' '+unit.toLowerCase(),footer:i=>'Total: '+(dec?i.reduce((a,x)=>a+(+x.raw),0).toFixed(dec):i.reduce((a,x)=>a+(+x.raw),0))}}}},plugins:[lab(dec)]});
 mk('blHrs','H','Billable hours',1);mk('blCnt','','Completed',0);
})();

(function(){const S=D.dsp,A=D.acd;if(!S||!S.agg||!A||!A.req)return;const $=s=>document.querySelector(s);
 const CL=['CPA29','CPA30','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},OT=A.other,HPD=A.hpd,HD=A.req.hpf,HS=A.req.soloH,SP=A.req.soloPlan,AN=A.aatdN,AS=A.aatdS,UP=A.upNow;
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1);const D0=s=>new Date(s+'T00:00:00'),dsh=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
 const _t=new Date(),_today=`${_t.getFullYear()}-${String(_t.getMonth()+1).padStart(2,'0')}-${String(_t.getDate()).padStart(2,'0')}`;
 const IX=S.aggDays.map((d,i)=>[d,i]).filter(([d])=>d>_today).slice(0,7).map(x=>x[1]);
 // what is due per day (average of the next 7 days, catch-up model: every mission as soon as it is due, max SP solos a day)
 const due={};CL.forEach(c=>{const o={dual:0,solo:0,aatd:0,brief:0};IX.forEach(i=>{const x=S.agg[i][c]||{};o.dual+=(x.dual||0)+(x.spic||0)+(x.ndual||0)+(x.nspic||0);o.solo+=(x.solo||0)+(x.nsolo||0);o.aatd+=x.aatd||0;o.brief+=(x.brief||0)+(x.ground||0)});Object.keys(o).forEach(k=>o[k]/=IX.length);due[c]=o});
 const sum=(o,k)=>CL.reduce((s,c)=>s+o[c][k],0);
 // card B: fly everything that is due
 const B={};CL.forEach(c=>B[c]={...due[c]});
 // card A: aircraft we have (airworthy today minus 2 for other programs): solos first (up to SP), then duals with the hours left; AATD up to capacity
 const acA=Math.max(0,UP-OT),hA=acA*HPD;const Ah={};let soT=Math.min(SP,sum(due,'solo'));const soH=Math.min(soT*HS,hA);soT=soH/HS;
 const duT=Math.min(sum(due,'dual'),Math.max(0,hA-soH)/HD),atT=Math.min(sum(due,'aatd'),AN*AS);
 CL.forEach(c=>{const p=k=>sum(due,k)?due[c][k]/sum(due,k):0;Ah[c]={solo:soT*p('solo'),dual:duT*p('dual'),aatd:atT*p('aatd'),brief:due[c].brief}});
 const TY=[['dual','Dual','#2a78d6'],['solo','Solo','#1baf7a'],['aatd','AATD','#6d3fc0'],['brief','Briefs','#eda100']];
 const acNeed=o=>(sum(o,'dual')*HD+sum(o,'solo')*HS)/HPD,atNeed=o=>Math.ceil(sum(o,'aatd')/AS-1e-9);
 const card=(tag,title,o,acTxt,acVal,acCol,sub,accent)=>{const tot=TY.reduce((s,[k])=>s+r(sum(o,k)),0);
  return `<div class="card" style="border-top:5px solid ${accent};padding:16px">
  <div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:${accent};font-weight:800">${tag}</div>
  <div style="font-size:18px;font-weight:700;margin:2px 0 8px">${title}</div>
  <div style="display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap">
   <div><div style="font-size:48px;font-weight:800;line-height:1">${tot}</div><div class="small">missions to schedule a day</div></div>
   <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:4px">${TY.map(([k,l,c])=>`<div><div class="small">${l}</div><div style="font-size:22px;font-weight:800;color:${c}">${r(sum(o,k))}</div></div>`).join('')}</div></div>
  <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">
   <div style="background:${acCol};color:#fff;border-radius:10px;padding:8px 12px"><div style="font-size:11px;opacity:.85;text-transform:uppercase;font-weight:700">${acTxt}</div><div style="font-size:22px;font-weight:800">${acVal}</div></div>
   <div style="background:#6d3fc0;color:#fff;border-radius:10px;padding:8px 12px"><div style="font-size:11px;opacity:.85;text-transform:uppercase;font-weight:700">AATDs</div><div style="font-size:22px;font-weight:800">${atNeed(o)} of ${AN}</div></div></div>
  <div class="tablewrap" style="max-height:none;margin-top:12px"><table class="da-tbl"><tr><th>Class</th>${TY.map(([k,l])=>`<th class="n">${l}</th>`).join('')}<th class="n">Total</th><th class="n">PA28</th></tr>${CL.map(c=>{const x=o[c];return `<tr><td><b style="color:${CC[c]}">${c}</b></td>${TY.map(([k])=>`<td class="n">${r(x[k])||'–'}</td>`).join('')}<td class="n"><b>${TY.reduce((s,[k])=>s+r(x[k]),0)}</b></td><td class="n">${f1((x.dual*HD+x.solo*HS)/HPD)}</td></tr>`}).join('')}
   <tr style="border-top:2px solid #0f2742"><td><b>All classes</b></td>${TY.map(([k])=>`<td class="n"><b>${r(sum(o,k))}</b></td>`).join('')}<td class="n"><b>${tot}</b></td><td class="n"><b>${f1(acNeed(o))}</b></td></tr></table></div>
  <p class="small" style="margin:8px 0 0">${sub}</p></div>`};
 const needB=Math.ceil(acNeed(B)-0.15),awB=needB+OT;
 const lostD=r(sum(B,'dual')-sum(Ah,'dual')),lostS=r(sum(B,'solo')-sum(Ah,'solo')),lostA=r(sum(B,'aatd')-sum(Ah,'aatd'));
 $('#mnSub').innerHTML=`average day, next 7 days · ${SP} solos a day · dual ${HD} h, solo ${HS} h, ${HPD} h per aircraft`;
 $('#mn').innerHTML=card('1 · Aircraft currently available',`With the ${UP} airworthy PA28-181 (${acA} for Cathay)`,Ah,'PA28 for Cathay',`${acA} of ${UP}`,'#0f2742',
   `${OT} of today's ${UP} airworthy PA28-181 are left for other classes. The ${acA} Cathay aircraft give ${hA} aircraft hours a day: solos are booked first (up to ${SP}, ${HS} h each), then duals with the hours left (${HD} h each). AATDs up to ${AN*AS} sessions a day. Briefs are not limited by aircraft.`,'#0f2742')+
  card('2 · Fly every mission that is due',`What it takes to fly all available missions`,B,'PA28 airworthy needed',`${awB} <span style="font-size:13px;font-weight:600">(${needB} Cathay + ${OT})</span>`,awB>UP?'#d03b3b':'#0b6a0b',
   `Every mission students have due, with up to ${SP} solos a day. Compared with card 1 this adds <b>${lostD} duals</b>${lostS>0?`, <b>${lostS} solos</b>`:''}${lostA>0?` and <b>${lostA} AATD sessions</b>`:''} a day, and needs <b>${Math.max(0,awB-UP)} more airworthy PA28-181</b> than today (${UP}).`,'#6d3fc0');
 $('#mnNote').innerHTML=`Both cards are built from each student's next missions by name (the same catch-up model as the Aircraft Demand page), averaged over ${dsh(S.aggDays[IX[0]])} to ${dsh(S.aggDays[IX[IX.length-1]])}. Missions to schedule; about ${r(S.cx*100)}% of flights cancel and are flown again.`;
})();

// ---------- Flight Hours (Hours Tracker sheet + ETA results): hours per phase vs standard hours earned by the missions flown ----------
(function(){const H=D.hours;if(!H||!H.stu||!H.stu.length||!H.phH)return;const $=s=>document.querySelector(s);
 if(!document.getElementById('fhCss'))document.head.insertAdjacentHTML('beforeend',`<style>
.fhg{display:grid;grid-template-columns:230px repeat(4,1fr) 92px;gap:0 10px;align-items:center;min-width:980px}
.fhg .hd{font-size:11px;font-weight:700;color:var(--ink2);text-transform:uppercase;letter-spacing:.4px;padding:6px 0;border-bottom:2px solid rgba(15,39,66,.15)}
.fhg .hd b{display:block;font-size:12.5px;color:#0f2742;text-transform:none;letter-spacing:0}
.fhg .nm{font-size:12.5px;font-weight:600;text-align:right;padding-right:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:40px;display:flex;flex-direction:column;justify-content:center}
.fhg .nm small{font-size:10.5px;font-weight:500;color:var(--ink2)}
.fhg .cl{position:relative;height:40px;border-bottom:1px solid rgba(15,39,66,.05)}
.fhg .cl .tk{position:absolute;left:0;top:13px;height:14px;background:#d6e2f2;border-radius:7px}
.fhg .cl .br{position:absolute;left:0;top:15px;height:10px;border-radius:5px;box-shadow:0 1px 2px rgba(0,0,0,.15)}
.fhg .cl .pl{position:absolute;top:8px;bottom:8px;border-left:2px dashed rgba(15,39,66,.45)}
.fhg .cl .lb{position:absolute;top:1px;right:0;font-size:10.5px;font-weight:700;white-space:nowrap}
.fhg .cl .sb{position:absolute;bottom:0;left:0;font-size:10px;color:var(--ink2);white-space:nowrap}
.fhg .cl .na{position:absolute;top:13px;left:0;font-size:11px;color:#b8bcc4}
.fhg .tt{text-align:right}.fhg .tt span{display:inline-block;min-width:58px;text-align:center;font-size:12px;font-weight:800;padding:3px 8px;border-radius:10px}
</style>`.replace('<style>','<style id="fhCss">'));
 const CLS=['CPA30','CPA29','CPA32'].filter(c=>H.stu.some(s=>s.c===c));let cls=CLS[0],sortBy='ou';
 const PK=['1','2','3','4'],PN={'1':'Phase I','2':'Phase II','3':'Phase III','4':'Phase IV'},PHH=H.phH,TOT=PK.reduce((s,k)=>s+PHH[k],0);
 const f1=v=>(Math.round(v*10)/10).toFixed(1),sg=v=>(v>0.05?'+':v<-0.05?'':'')+f1(v);
 const fd=s=>s?new Date(s+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'';
 // under the standard is good, over is bad (Bjarki 16 Dec); tolerance per phase = 5% of the phase hours, at least 1 h
 const tol=k=>Math.max(1,PHH[k]*0.05);
 const SC={under:['#0f8a4a','#dff5e8'],ok:['#1baf7a','#e3f6ee'],over:['#e08a1e','#fdf0dc'],far:['#d03b3b','#fbe3e3'],none:['#8a8a83','#f0f0ee']};
 const st=(v,t)=>v<-t?'under':v<=t?'ok':v<=3*t?'over':'far';
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};
 const draw=()=>{
  $('#fhTabs').innerHTML='<span class="small">Class</span>'+CLS.map(c=>`<button class="sotab ${c===cls?'on':''}" data-c="${c}">${c}</button>`).join('')+'<span style="margin-left:14px" class="small">Sort</span>'+[['ou','Most over'],['now','Current phase'],['name','Name']].map(([k,l])=>`<button class="sotab ${k===sortBy?'on':''}" data-s="${k}">${l}</button>`).join('');
  $('#fhTabs').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cls=b.dataset.c;draw()});$('#fhTabs').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sortBy=b.dataset.s;draw()});
  const L=H.stu.filter(s=>s.c===cls).slice();const cur=s=>s.P[String(s.cur)]||{ou:0};
  L.sort(sortBy==='name'?(a,b)=>a.s.localeCompare(b.s):sortBy==='now'?(a,b)=>(b.cur-a.cur)||(cur(b).ou-cur(a).ou):(a,b)=>b.pOU-a.pOU);
  const C=H.cls.find(c=>c.c===cls)||{};const gs=L.every(s=>!s.cur);
  // class KPIs per phase
  const agg=k=>{const X=L.filter(s=>s.P[k].st!=='next');const a=X.reduce((q,s)=>q+s.P[k].act,0),d=X.reduce((q,s)=>q+s.P[k].std,0);return {n:X.length,a,d,ou:a-d,over:X.filter(s=>s.P[k].ou>tol(k)).length}};
  const tA=L.reduce((q,s)=>q+s.pAct,0),tS=L.reduce((q,s)=>q+s.pStd,0);
  $('#fhKpis').innerHTML=[['Students',L.length,`${cls} · ${gs?'ground school':'Phase '+['','I','II','III','IV'][Math.max(...L.map(s=>s.cur))]+' furthest'}`,'#0f2742',null],
   ...PK.map(k=>{const g=agg(k);return [PN[k]+` · std ${f1(PHH[k])} h`,g.n?sg(g.ou/g.n)+' h':'–',g.n?`per student (${g.n} started) · ${f1(g.a/g.n)} flown vs ${f1(g.d/g.n)} std · ${g.over} over`:'not started',g.n&&g.ou/g.n>tol(k)?'#d03b3b':'#0f8a4a',null]}),
   ['All phases',L.length&&tS?sg((tA-tS)/L.length)+' h':'–',`per student · ${sg(tA-tS)} h for the class · under is good`,(tA-tS)/Math.max(1,L.length)>3?'#d03b3b':'#0f8a4a',null]]
   .map(([l,v,s,c])=>`<div class="card kpi" style="border-left:4px solid ${c}"><div class="lab">${l}</div><div class="val">${v}</div><div class="sub">${s}</div></div>`).join('');
  // per-phase grid chart
  const mx={};PK.forEach(k=>mx[k]=Math.max(PHH[k]*1.25,...L.map(s=>s.P[k].act*1.05),...L.map(s=>s.P[k].std*1.05)));
  const x=(k,v)=>Math.min(100,Math.max(0,v)/mx[k]*100);
  let h=`<div class="cth"><b>Hours by phase · ${cls}</b><span>Hover a cell for details</span></div>
  <div class="ctl-leg"><span><i style="background:#d6e2f2;width:22px"></i>Standard hours earned by the missions flown in the phase</span><span><i style="border-left:2px dashed rgba(15,39,66,.45);width:0;height:12px;border-radius:0"></i>Full phase standard</span><span><i style="background:${SC.under[0]}"></i>Under the standard (good)</span><span><i style="background:${SC.ok[0]}"></i>On standard (±5%)</span><span><i style="background:${SC.over[0]}"></i>Over</span><span><i style="background:${SC.far[0]}"></i>Well over (more than 15%)</span></div>
  <div style="overflow-x:auto"><div class="fhg"><div class="hd" style="text-align:right;padding-right:6px">Student</div>${PK.map(k=>`<div class="hd">${PN[k]}<b>standard ${f1(PHH[k])} h · ${H.phFly[k]} flights</b></div>`).join('')}<div class="hd" style="text-align:right">Total over / under</div>`;
  L.forEach(s=>{h+=`<div class="nm">${s.s}<small>${s.cur?PN[s.cur]+' · '+f1(s.pAct)+' h flown':'Ground school'}</small></div>`;
   PK.forEach(k=>{const p=s.P[k];if(p.st==='next'&&p.act<=0){h+=`<div class="cl"><span class="na">${s.cur?'not started':'–'}</span></div>`;return}
    const t=tol(k),z=st(p.ou,t),[c1,c2]=SC[z];const tip=`${s.s} · ${PN[k]}${p.st==='now'?' (in progress)':' (complete)'} · flown ${f1(p.act)} h on ${p.n} flights · standard ${f1(p.std)} h for ${p.st==='now'?p.done+' of '+p.fly+' missions completed':'the whole phase'} · ${sg(p.ou)} h`;
    h+=`<div class="cl" title="${tip}"><div class="tk" style="width:${x(k,p.std)}%"></div><div class="br" style="width:${x(k,p.act)}%;background:${c1}"></div><div class="pl" style="left:${x(k,PHH[k])}%"></div><span class="lb" style="color:${c1}">${sg(p.ou)}</span><span class="sb">${f1(p.act)} / ${f1(p.std)} h${p.st==='now'?` · ${p.done}/${p.fly}`:''}</span></div>`});
   const tz=st(s.pOU,3),[t1,t2]=SC[s.cur?tz:'none'];h+=`<div class="tt"><span style="background:${t2};color:${t1}">${s.cur?sg(s.pOU):'–'}</span></div>`});
  h+=`</div></div><div style="text-align:center;font-size:12px;color:var(--ink2);margin-top:6px">Each cell: flown hours (bar) vs the standard hours earned in that phase (track). Label: flown / standard h · missions completed in the phase in progress.</div>`;
  $('#fhChart').innerHTML=h;
  $('#fhFoot').innerHTML=`${cls}: arrived ${fd(C.arr)}. Standard hours per phase (not cumulative): Phase I ${f1(PHH['1'])} h, Phase II ${f1(PHH['2'])} h, Phase III ${f1(PHH['3'])} h, Phase IV ${f1(PHH['4'])} h (${f1(TOT)} h in total). A completed phase earns its full standard; the phase in progress earns its standard in proportion to the missions completed (graded S). Flown = SE + ME Hobbs hours on that phase's flights (incl. repeats, not cancelled). Under the standard is good; over is extra cost.${cls==='CPA32'&&H.c32adj?` CPA32 starts flying ${fd(H.c32fs)}.`:''}`;
 };
 $('#fhLede').innerHTML=`Flight hours for every student, phase by phase, against the standard hours for the missions they have flown. Each phase has its own standard (not cumulative): Phase I ${f1(PHH['1'])} h, Phase II ${f1(PHH['2'])} h, Phase III ${f1(PHH['3'])} h, Phase IV ${f1(PHH['4'])} h. Over the standard is extra cost; under is good. Results as of ${fd(H.asOf)} (ETA results incl. Talon Ramp In solos).`;
 draw();
 // class totals by phase
 const col=(v,t)=>v>t?'#d03b3b':'#0b6a0b';
 $('#fhTotSub').textContent='flown vs standard hours, per phase and in total';
 const row=(lab,S,bold)=>{const cells=PK.map(k=>{const X=S.filter(s=>s.P[k].st!=='next');if(!X.length)return '<td class="n">–</td><td class="n">–</td>';const a=X.reduce((q,s)=>q+s.P[k].act,0),d=X.reduce((q,s)=>q+s.P[k].std,0);return `<td class="n">${Math.round(a).toLocaleString('en-GB')} / ${Math.round(d).toLocaleString('en-GB')}</td><td class="n"><b style="color:${col((a-d)/X.length,tol(k))}">${sg(a-d)}</b></td>`}).join('');
  const a=S.reduce((q,s)=>q+s.pAct,0),d=S.reduce((q,s)=>q+s.pStd,0);return `<tr${bold?' style="border-top:2px solid #0f2742;font-weight:700"':''}><td>${lab}</td><td class="n">${S.length}</td>${cells}<td class="n">${Math.round(a).toLocaleString('en-GB')} / ${Math.round(d).toLocaleString('en-GB')}</td><td class="n"><b style="color:${col((a-d)/Math.max(1,S.length),3)}">${sg(a-d)}</b></td><td class="n"><b>${S.length?sg((a-d)/S.length):'–'}</b></td></tr>`};
 $('#fhCls').innerHTML=`<tr><th>Class</th><th class="n">Students</th>${PK.map(k=>`<th class="n">${PN[k]}<br>flown / std h</th><th class="n">${PN[k]}<br>over / under</th>`).join('')}<th class="n">All phases<br>flown / std h</th><th class="n">Over / under</th><th class="n">Per student</th></tr>`+
  CLS.map(c=>row(`<b style="color:${CC[c]}">${c}</b>`,H.stu.filter(s=>s.c===c))).join('')+row('All classes',H.stu,true);
 $('#fhStuSub').textContent='all classes, most over first';
 const S=H.stu.slice().sort((a,b)=>(CLS.indexOf(a.c)-CLS.indexOf(b.c))||(b.pOU-a.pOU));
 $('#fhStu').innerHTML=`<tr><th>Class</th><th>Student</th><th>Phase now</th>${PK.map(k=>`<th class="n">${PN[k]}<br>flown / std</th><th class="n">±</th>`).join('')}<th class="n">Total flown</th><th class="n">Total std</th><th class="n">Over / under</th></tr>`+
  S.map(s=>`<tr><td><b style="color:${CC[s.c]}">${s.c}</b></td><td>${s.s}</td><td>${s.cur?PN[s.cur]:'Ground school'}</td>${PK.map(k=>{const p=s.P[k];return p.st==='next'&&p.act<=0?'<td class="n">–</td><td class="n">–</td>':`<td class="n">${f1(p.act)} / ${f1(p.std)}</td><td class="n"><b style="color:${col(p.ou,tol(k))}">${sg(p.ou)}</b></td>`}).join('')}<td class="n">${f1(s.pAct)}</td><td class="n">${f1(s.pStd)}</td><td class="n"><b style="color:${col(s.pOU,3)}">${s.cur?sg(s.pOU):'–'}</b></td></tr>`).join('');
})();

// ---------- Solo progress tracker (completed solos and cancelled solo attempts, last 7 / 30 days) ----------
(function(){const P=D.soloProg;if(!P||!P.days)return;const $=s=>document.querySelector(s);
 const CL=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};
 const DC={'Weather':'#5ba3d9','Maintenance':'#6250d6','Scheduling':'#f08c2e','Student':'#d03b3b','Instructor staffing':'#e6b422','Knock-on (earlier cancellation)':'#a68b5b','Same-day swap (not a loss)':'#cfcbc0','Flight line / Safety':'#1baf7a','Standards / check airmen':'#b040c8','Management / admin':'#52514e','No reason recorded':'#8a8a83','Other / unmapped':'#c9c9c3'};
 const D0=s=>new Date(s+'T00:00:00'),dl=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dw=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric'});
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>isFinite(x)?r(x*100)+'%':'–';let win=7,c1,c2;
 const sum=(a,f)=>a.reduce((s,o)=>s+f(o),0),S=o=>CL.reduce((s,c)=>s+o.S[c],0),X=o=>Object.values(o.X).reduce((s,v)=>s+v,0);
 function draw(){const W=P.days.slice(-win),Pv=P.days.slice(-2*win,-win);
  $('#spgWin').innerHTML=[7,30].map(k=>`<button class="sotab ${k===win?'on':''}" data-w="${k}">Last ${k} days</button>`).join('');
  $('#spgWin').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{win=+b.dataset.w;draw()});
  const s=sum(W,S),x=sum(W,X),i=sum(W,o=>o.I),u=sum(W,o=>o.U),ps=Pv.length?sum(Pv,S):null,att=s+i+u+x;
  $('#spgCap').innerHTML=`The 17 syllabus solos (incl. 1.11 D/S) for CPA30, CPA29 and CPA32, ${dl(W[0].d)} to ${dl(W[W.length-1].d)}. Completed = graded S (incl. solos assumed from Talon Ramp In). Cancelled = solo attempts cancelled in ETA, grouped by the department responsible.`;
  const tile=(l,v,sub,c)=>`<div><div class="l">${l}</div><div class="v"${c?` style="color:${c}"`:''}>${v}</div><div class="small">${sub}</div></div>`;
  $('#spgTiles').innerHTML=[tile('Solos completed',s,`${f1(s/win)} a day${ps!=null&&Pv.length===win?` · ${s===ps?'same as':(s>ps?'▲ ':'▼ ')+Math.abs(s-ps)+' vs'} the ${win} days before (${ps})`:''}`,'#0b6a0b'),
   ...CL.map(c=>tile(c,sum(W,o=>o.S[c]),`solos completed · ${f1(sum(W,o=>o.S[c])/win)} a day`,CC[c])),
   tile('Solo attempts cancelled',x,`${pc(x/Math.max(1,att))} of attempts · ${f1(x/win)} a day`,'#d03b3b'),tile('Incomplete / unsat',`${i} / ${u}`,'flown but not passed',null)].join('');
  c1&&c1.destroy();c2&&c2.destroy();const lab=W.map(o=>win===7?dw(o.d):dl(o.d));let cum=0;const cu=W.map(o=>cum+=S(o));
  c1=new Chart($('#spgS'),{type:'bar',data:{labels:lab,datasets:[...CL.map(c=>({label:c,data:W.map(o=>o.S[c]),backgroundColor:CC[c],stack:'s',borderRadius:3})),
    {type:'line',label:'Cumulative',data:cu,borderColor:'#0b6a0b',backgroundColor:'#0b6a0b',borderWidth:2,pointRadius:win===7?3:1.5,yAxisID:'y2',stack:'c'}]},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10}},tooltip:{callbacks:{footer:it=>'Total: '+S(W[it[0].dataIndex])}}},
    scales:{x:{stacked:true,grid:{display:false},ticks:{maxRotation:60,minRotation:win===7?0:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'10%',title:{display:true,text:'solos completed'},ticks:{precision:0}},y2:{position:'right',beginAtZero:true,grid:{display:false},title:{display:true,text:'cumulative'}}}},
   plugins:[{id:'st',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 11px sans-serif';g.textAlign='center';g.fillStyle='#0f2742';const m=ch.getDatasetMeta(CL.length-1);m.data.forEach((b,k)=>{const v=S(W[k]);if(v)g.fillText(v,b.x,Math.min(...CL.map((_,q)=>ch.getDatasetMeta(q).data[k].y))-4)});g.restore()}}]});
  const deps=Object.keys(DC).filter(dp=>W.some(o=>o.X[dp]));
  c2=new Chart($('#spgX'),{type:'bar',data:{labels:lab,datasets:deps.map(dp=>({label:dp,data:W.map(o=>o.X[dp]||0),backgroundColor:DC[dp],stack:'x',borderRadius:2}))},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:10.5}}},tooltip:{filter:q=>q.raw>0,callbacks:{footer:it=>'Total cancelled: '+X(W[it[0].dataIndex])}}},
    scales:{x:{stacked:true,grid:{display:false},ticks:{maxRotation:60,minRotation:win===7?0:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,grace:'10%',ticks:{precision:0},title:{display:true,text:'cancelled attempts'}}}},
   plugins:[{id:'xt',afterDatasetsDraw(ch){if(!deps.length)return;const g=ch.ctx;g.save();g.font='700 11px sans-serif';g.textAlign='center';g.fillStyle='#d03b3b';W.forEach((o,k)=>{const v=X(o);if(!v)return;const ys=deps.map((_,q)=>ch.getDatasetMeta(q).data[k].y);g.fillText(v,ch.getDatasetMeta(0).data[k].x,Math.min(...ys)-4)});g.restore()}}]});
  $('#spgCls').innerHTML=`<tr><th>Class · last ${win} days</th><th class="n">Completed</th><th class="n">Per day</th><th class="n">Cancelled</th><th class="n">Cancel rate</th></tr>`+CL.map(c=>{const a=sum(W,o=>o.S[c]),b=sum(W,o=>o.Xc[c]);return `<tr><td><b style="color:${CC[c]}">${c}</b></td><td class="n"><b>${a}</b></td><td class="n">${f1(a/win)}</td><td class="n">${b}</td><td class="n">${pc(b/Math.max(1,a+b))}</td></tr>`}).join('')+`<tr style="border-top:2px solid #0f2742"><td><b>All classes</b></td><td class="n"><b>${s}</b></td><td class="n">${f1(s/win)}</td><td class="n">${x}</td><td class="n">${pc(x/Math.max(1,att))}</td></tr>`;
  const R={};W.forEach(o=>Object.entries(o.Xr).forEach(([k,v])=>R[k]=(R[k]||0)+v));const RR=Object.entries(R).sort((a,b)=>b[1]-a[1]).slice(0,8);
  $('#spgR').innerHTML=`<tr><th>Top cancel reasons · last ${win} days</th><th class="n">Solo attempts</th><th class="n">Share</th></tr>`+(RR.length?RR.map(([k,v])=>`<tr><td>${k}</td><td class="n"><b>${v}</b></td><td class="n">${pc(v/x)}</td></tr>`).join(''):'<tr><td colspan="3">No cancelled solo attempts.</td></tr>');
 }
 draw();})();
(function(){const B=D.bid;if(!B||!B.days)return;const $=s=>document.querySelector(s);
 const CL=['CPA30','CPA29','CPA32'],CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};
 const RC={duty:'#e6b422',solo:'#f08c2e',res:'#6250d6',day:'#5ba3d9',grd:'#d03b3b'};
 const DC={'Weather':'#5ba3d9','Maintenance':'#6250d6','Scheduling':'#f08c2e','Student':'#d03b3b','Instructor staffing':'#e6b422','Knock-on (earlier cancellation)':'#a68b5b','Same-day swap (not a loss)':'#cfcbc0','Flight line / Safety':'#1baf7a','Standards / check airmen':'#b040c8','Management / admin':'#52514e','No reason recorded':'#8a8a83','Other / unmapped':'#c9c9c3'};
 const D0=s=>new Date(s+'T00:00:00'),dl=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dw=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>isFinite(x)?r(x*100)+'%':'–',sum=(a,f)=>a.reduce((s,o)=>s+f(o),0);
 const iso=d=>d.toISOString().slice(0,10),addD=(s,n)=>{const d=D0(s);d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
 const P=B.days.filter(o=>o.past),UP=B.days.filter(o=>!o.past),END=B.asOf,first=B.days[0].d;
 const GOALS=0.95,GOALE=0.80;let win='7',c1,c2,sf='all';
 const WL={'7':'Last 7 days','30':'Last 30 days','all':'Historic (since '+dl(first)+')'};
 $('#bdLede').innerHTML=`Bids for Team G (CPA29, CPA30, CPA32) against what Scheduling put on the schedule and what we completed. Data as of ${dl(END)}. Missions are how we measure progress, so the fourth box shows whether we complete enough missions each day to stay on our planned timeline and inside the 280-day limit.`;
 function range(){const n=win==='all'?9999:+win;const st=win==='all'?first:addD(END,-(n-1));return [st<first?first:st,END]}
 const tile=(col,l,v,s)=>`<div style="border-top-color:${col}"><div class="l">${l}</div><div class="v" style="color:${col}">${v}</div><div class="s">${s}</div></div>`;
 const clr=(x,g,w)=>x>=g?'#0b6a0b':x>=w?'#b06a00':'#b42323';
 function draw(){const [st,en]=range();const W=P.filter(o=>o.d>=st&&o.d<=en);const nd=Math.round((D0(en)-D0(st))/864e5)+1;
  $('#bdWin').innerHTML=Object.keys(WL).map(k=>`<button class="sotab ${k===win?'on':''}" data-w="${k}">${WL[k]}</button>`).join('');
  $('#bdWin').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{win=b.dataset.w;draw()});
  $('#bdPer').textContent=`${dl(st)} to ${dl(en)} · ${nd} days`;
  const bid=sum(W,o=>o.bid),schC=sum(W,o=>Math.min(o.sch,o.bid)),sch=sum(W,o=>o.sch),done=sum(W,o=>o.done),cnx=sum(W,o=>o.cnx),inc=sum(W,o=>o.inc),nores=sum(W,o=>o.nores);
  const rs=schC/bid,re=done/Math.max(1,sch),ns=bid-schC;
  // reasons in window
  const RD=B.reasons.days.filter(x=>x.d>=st&&x.d<=en),cats={};RD.forEach(x=>x.items.forEach(i=>cats[i[0]]=(cats[i[0]]||0)+i[4]));
  const rTot=Object.values(cats).reduce((a,b)=>a+b,0),rTop=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  // missions
  let mt=0;const mc={};for(let k=0;k<nd;k++){const d=addD(st,k),o=B.mdays[d]||{};CL.forEach(c=>{mc[c]=(mc[c]||0)+(o[c]||0);mt+=(o[c]||0)})}
  const mpd=mt/nd,NP=B.need.plan,NL=B.need.lim,gp=mpd-NP;
  const big=(a,al,b,bl)=>`<div style="display:flex;align-items:baseline;gap:10px;margin:6px 0 4px;flex-wrap:wrap"><div><div style="font-size:42px;font-weight:800;color:#0f2742;line-height:1">${a}</div><div class="small" style="text-transform:uppercase;letter-spacing:.3px">${al}</div></div><div style="font-size:28px;color:#8a8a83">→</div><div><div style="font-size:42px;font-weight:800;color:#0f2742;line-height:1">${b}</div><div class="small" style="text-transform:uppercase;letter-spacing:.3px">${bl}</div></div></div>`;
  const need=(v,l,gap)=>`<div style="flex:1;min-width:110px"><div style="font-size:42px;font-weight:800;color:#0f2742;line-height:1">${f1(v)}</div><div class="small" style="text-transform:uppercase;letter-spacing:.3px">${l}</div><div class="small" style="color:${gap>=0?'#0b6a0b':'#b42323'};font-weight:650;margin-top:2px">${gap>=0?'Actual is '+f1(gap)+' a day ahead':'Actual is '+f1(-gap)+' a day short'}</div></div>`;
  $('#bdTiles').innerHTML=[
   tile(clr(rs,GOALS,.85),'1 · Bid → Scheduled',pc(rs),big(bid,'missions bid',schC,'missions scheduled')+`${ns>0?`<b>${ns}</b> bid missions were not scheduled. `:''}Goal ${pc(GOALS)}.`),
   tile(clr(re,GOALE,.65),'2 · Execution',pc(re),big(sch,'missions scheduled',done,'missions executed')+`${cnx} cancelled, ${inc} incomplete${nores?`, ${nores} with no result yet`:''}. Goal ${pc(GOALE)}.`),
   tile(mpd>=NP?'#0b6a0b':mpd>=NL?'#b06a00':'#b42323','3 · Missions needed per day',`<span style="font-size:20px">Actual: ${f1(mpd)} completed a day</span>`,`<div style="display:flex;gap:14px;margin:8px 0 6px;flex-wrap:wrap">${need(NP,'Planned timeline',mpd-NP)}${need(NL,'280-day timeline',mpd-NL)}</div>Actual = missions completed a day in this period (${mt} in ${nd} days). ${mpd>=NP?'On pace for plan.':mpd>=NL?`Inside 280 days but <b>${f1(NP-mpd)}</b> a day short of plan.`:`<b>${f1(NL-mpd)}</b> a day short of the 280-day pace and <b>${f1(NP-mpd)}</b> short of plan.`}`)].join('');
  const seg=(v,c,l)=>v>0?`<div style="flex:${v};background:${c}" title="${l}: ${v}">${v/bid>.07?l+' '+v:v}</div>`:'';
  $('#bdFun').innerHTML=`<div class="small" style="margin-bottom:4px"><b>Bid to completed: ${pc(done/bid)}</b> of everything we bid was completed. Where the rest went:</div><div class="bd-fun">${seg(Math.min(done,schC),'#0b6a0b','Completed')}${seg(cnx,'#d03b3b','Cancelled')}${seg(inc,'#f08c2e','Incomplete')}${seg(Math.max(0,schC-done-cnx-inc),'#8a8a83','No result')}${seg(ns,'#b0a58e','Not scheduled')}</div>`;
  // charts
  c1&&c1.destroy();c2&&c2.destroy();const lab=W.map(o=>win==='7'?dw(o.d):dl(o.d));
  c1=new Chart($('#bdDay'),{type:'bar',data:{labels:lab,datasets:[
    {label:'Bid',data:W.map(o=>o.bid),backgroundColor:'#c9c4b8',borderRadius:3,stack:'a'},
    {label:'Scheduled',data:W.map(o=>o.sch),backgroundColor:'#1d5aa3',borderRadius:3,stack:'b'},
    {label:'Completed',data:W.map(o=>o.done),backgroundColor:'#0b6a0b',borderRadius:3,stack:'c'},
    {type:'line',label:'Bid → Scheduled %',data:W.map(o=>r(100*Math.min(o.sch,o.bid)/o.bid)),borderColor:'#173a63',borderWidth:2,pointRadius:win==='7'?3:1.5,yAxisID:'y2',stack:'d'},
    {type:'line',label:'Execution %',data:W.map(o=>r(100*o.done/Math.max(1,o.sch))),borderColor:'#d03b3b',borderWidth:2,pointRadius:win==='7'?3:1.5,yAxisID:'y2',stack:'e'}]},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:10}}},
    scales:{x:{grid:{display:false},ticks:{maxRotation:60,minRotation:win==='7'?0:60,font:{size:10.5}}},y:{beginAtZero:true,title:{display:true,text:'activities'},ticks:{precision:0}},y2:{position:'right',min:0,max:110,grid:{display:false},ticks:{callback:v=>v<=100?v+'%':''}}}}});
  const md=[];for(let k=0;k<nd;k++)md.push(addD(st,k));
  c2=new Chart($('#bdMs'),{type:'bar',data:{labels:md.map(d=>win==='7'?dw(d):dl(d)),datasets:[...CL.map(c=>({label:c,data:md.map(d=>(B.mdays[d]||{})[c]||0),backgroundColor:CC[c],stack:'m',borderRadius:2})),
    {type:'line',label:'Needed for plan ('+f1(NP)+')',data:md.map(()=>NP),borderColor:'#0f2742',borderDash:[6,4],borderWidth:2,pointRadius:0,stack:'p'},
    {type:'line',label:'Needed for 280 days ('+f1(NL)+')',data:md.map(()=>NL),borderColor:'#b42323',borderDash:[3,3],borderWidth:2,pointRadius:0,stack:'l'}]},
   options:{maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',labels:{boxWidth:10}},tooltip:{callbacks:{footer:it=>'Total: '+CL.reduce((s,c)=>s+((B.mdays[md[it[0].dataIndex]]||{})[c]||0),0)}}},
    scales:{x:{stacked:true,grid:{display:false},ticks:{maxRotation:60,minRotation:win==='7'?0:60,font:{size:10.5}}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'missions completed'},ticks:{precision:0}}}}});
  // class table
  $('#bdClsCap').innerHTML=`Missions completed a day in the selected period against what each class needs. "Needed" comes from the Missions &amp; Goals plan (missions a day to graduate on the planned date, and to finish within the 280-day limit).`;
  $('#bdCls').innerHTML=`<tr><th>Class</th><th class="n">Students</th><th class="n">Days behind</th><th class="n">Completed a day</th><th class="n">Needed: plan</th><th class="n">Gap to plan</th><th class="n">Needed: 280 days</th><th class="n">Gap to 280 days</th><th>Status</th></tr>`+
   CL.map(c=>{const n=B.need.cls[c],v=mc[c]/nd,g1=v-n.plan,g2=v-n.lim;const s=g1>=0?['On pace for plan','#0b6a0b']:g2>=0?['Inside 280 days, behind plan','#b06a00']:['Behind 280-day pace','#b42323'];
    return `<tr><td><b style="color:${CC[c]}">${c}</b></td><td class="n">${n.n}</td><td class="n">${f1(n.b)}</td><td class="n"><b>${f1(v)}</b></td><td class="n">${f1(n.plan)}</td><td class="n" style="color:${g1>=0?'#0b6a0b':'#b42323'}">${g1>=0?'+':''}${f1(g1)}</td><td class="n">${f1(n.lim)}</td><td class="n" style="color:${g2>=0?'#0b6a0b':'#b42323'}">${g2>=0?'+':''}${f1(g2)}</td><td><span style="color:${s[1]};font-weight:650">${s[0]}</span></td></tr>`}).join('')+
   `<tr style="border-top:2px solid #0f2742"><td><b>All classes</b></td><td class="n">${CL.reduce((s,c)=>s+B.need.cls[c].n,0)}</td><td></td><td class="n"><b>${f1(mpd)}</b></td><td class="n">${f1(NP)}</td><td class="n" style="color:${gp>=0?'#0b6a0b':'#b42323'}"><b>${gp>=0?'+':''}${f1(gp)}</b></td><td class="n">${f1(NL)}</td><td class="n" style="color:${mpd>=NL?'#0b6a0b':'#b42323'}"><b>${mpd>=NL?'+':''}${f1(mpd-NL)}</b></td><td></td></tr>`;
  // reasons
  $('#bdRsub').textContent=RD.length?`Scheduling replies ${dl(RD[0].d)} to ${dl(RD[RD.length-1].d)}`:'No replies in this period';
  const mx=Math.max(1,...Object.values(cats));
  $('#bdRcat').innerHTML=rTot?`<table class="da-tbl"><tr><th>Reason</th><th class="n">Missions</th><th class="n">Share</th><th></th></tr>`+rTop.map(([k,v])=>`<tr><td><span class="pill"><span class="dot" style="background:${RC[k]}"></span>${B.reasons.cats[k]}</span></td><td class="n"><b>${v}</b></td><td class="n">${pc(v/rTot)}</td><td style="width:40%"><span class="bd-bar" style="width:${r(100*v/mx)}%;background:${RC[k]}"></span></td></tr>`).join('')+`<tr style="border-top:2px solid #0f2742"><td><b>Total</b></td><td class="n"><b>${rTot}</b></td><td></td><td></td></tr></table>`:'<p class="small">No exceptions listed in this period.</p>';
  const cmap={duty:'Plan fewer or shorter missions per IP so the day fits the IP duty time (Ryan: 6 missions for one IP is too much).',solo:'Check posted solos before bidding duals, sims or briefs for the same student and day.',res:'Bid the CPA32 day flights early and ask Scheduling which aircraft blocks are open before bidding.',day:'Fit long day XCs into daylight: earlier start or a shorter mission.',grd:'Remove grounded students from the bid sheet before sending.'};
  $('#bdRnote').innerHTML=rTop.length?'<b>What to change:</b><br>'+rTop.slice(0,3).map(([k])=>'• '+cmap[k]).join('<br>'):'';
  const sw=B.win[win]||B.win.all;const dep=sw.dep.filter(([k])=>k!=='Same-day swap (not a loss)'),dt=dep.reduce((s,x)=>s+x[1],0),dm=Math.max(1,...dep.map(x=>x[1]));
  $('#bdCx').innerHTML=`<table class="da-tbl"><tr><th>Department</th><th class="n">Activities</th><th class="n">Share</th><th></th></tr>`+dep.slice(0,8).map(([k,v])=>`<tr><td><span class="pill"><span class="dot" style="background:${DC[k]||'#999'}"></span>${k}</span></td><td class="n"><b>${v}</b></td><td class="n">${pc(v/dt)}</td><td style="width:35%"><span class="bd-bar" style="width:${r(100*v/dm)}%;background:${DC[k]||'#999'}"></span></td></tr>`).join('')+`</table><p class="small" style="margin-top:8px">Top codes: ${sw.why.slice(0,4).map(([k,v])=>`${k} (${v})`).join(' · ')}. Full detail on the <a href="#cnx">Cancellation Analysis</a> page.</p>`;
  const rl=[];RD.slice().reverse().forEach(x=>{if(!x.items.length)rl.push(`<tr><td>${dw(x.d)}</td><td colspan="5" class="small">${x.note||'All bids scheduled.'}</td></tr>`);x.items.forEach((i,k)=>rl.push(`<tr><td>${k?'':dw(x.d)}</td><td>${i[1]}</td><td>${i[2]}</td><td>${i[3]}</td><td class="n">${i[4]}</td><td><span class="pill"><span class="dot" style="background:${RC[i[0]]}"></span>${B.reasons.cats[i[0]]}</span> <span class="small">${i[5]}</span></td></tr>`));if(x.items.length&&x.note)rl.push(`<tr><td></td><td colspan="5" class="small">Note: ${x.note}</td></tr>`)});
  $('#bdRl').innerHTML=`<tr><th>Bid for</th><th>IP</th><th>Student</th><th>Mission</th><th class="n">Missions</th><th>Reason from Scheduling</th></tr>`+(rl.join('')||'<tr><td colspan="6">No Scheduling replies in this period.</td></tr>');
  // daily table
  const tr=[...UP.filter(o=>o.bid).map(o=>({...o,up:1})),...W.slice().reverse()];
  $('#bdTbl').innerHTML=`<tr><th>Day</th><th class="n">Bid</th><th class="n">Already posted</th><th class="n">New bids</th><th class="n">Scheduled</th><th class="n">Bid → Sched</th><th class="n">Completed</th><th class="n">Cancelled</th><th class="n">Incomplete</th><th class="n">Execution</th></tr>`+tr.map(o=>{const a=Math.min(o.sch,o.bid)/o.bid,e=o.done/Math.max(1,o.sch);
   return `<tr${o.up?' style="background:#eef4fb"':''}><td>${dw(o.d)}${o.up?' <span class="small">(coming up)</span>':''}${o.src==='req'?' <span class="small">*</span>':''}</td><td class="n">${o.bid}</td><td class="n">${o.sheet?o.sheet.posted:'–'}</td><td class="n">${o.sheet?o.sheet.new:'–'}</td><td class="n">${o.sch}</td><td class="n" style="color:${o.up&&!o.sch?'inherit':clr(a,GOALS,.85)}">${o.up&&!o.sch?'not yet':pc(a)}</td><td class="n">${o.up?'–':o.done}</td><td class="n">${o.up?'–':o.cnx}</td><td class="n">${o.up?'–':o.inc}</td><td class="n" style="color:${o.up?'inherit':clr(e,GOALE,.65)}">${o.up?'–':pc(e)}</td></tr>`}).join('');
  drawStu();
 }
 function drawStu(){const S=B.stu;const foc=S.slice().sort((a,b)=>b.db-a.db).slice(0,10),fs=new Set(foc.map(x=>x.n));
  const act=x=>{if(x.c7>=x.req)return['On pace','#0b6a0b'];if(x.b7<Math.ceil(x.req))return['Bid more: '+x.b7+' bid vs '+f1(x.req)+' needed','#b42323'];return['Bid but not flown: get these out','#b06a00']};
  $('#bdFoc').innerHTML=`<tr><th>#</th><th>Student</th><th>Class</th><th>Phase</th><th class="n">Days behind</th><th class="n">Needed / week</th><th class="n">Bid last 7 days</th><th class="n">Done last 7 days</th><th class="n">Done last 30 days</th><th>280 days</th><th>What to do</th></tr>`+foc.map((x,i)=>{const a=act(x);return `<tr><td>${i+1}</td><td><b>${x.n}</b></td><td style="color:${CC[x.c]};font-weight:650">${x.c}</td><td>${x.ph}</td><td class="n" style="color:#b42323">${x.db}</td><td class="n">${f1(x.req)}</td><td class="n">${x.b7}</td><td class="n"><b>${x.c7}</b></td><td class="n">${x.c30}</td><td class="small">${x.risk}</td><td style="color:${a[1]};font-weight:650">${a[0]}</td></tr>`}).join('');
  $('#bdSF').innerHTML=['all',...CL].map(k=>`<button class="sotab ${k===sf?'on':''}" data-s="${k}">${k==='all'?'All classes':k}</button>`).join('');
  $('#bdSF').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sf=b.dataset.s;drawStu()});
  const L=S.filter(x=>sf==='all'||x.c===sf),m30=Math.max(1,...L.map(x=>x.c30));
  $('#bdStu').innerHTML=`<tr><th>#</th><th>Student</th><th>Class</th><th class="n">Done 7 days</th><th class="n">Done 30 days</th><th></th><th class="n">Bid 7 days</th><th class="n">Needed / week</th><th class="n">Days behind</th><th class="n">Missions behind</th><th>280 days</th></tr>`+L.map((x,i)=>`<tr class="${fs.has(x.n)?'bd-foc':x.c7<x.req&&x.db>0?'bd-slow':''}"><td>${i+1}</td><td>${fs.has(x.n)?'<b style="color:#b42323">● </b>':''}${x.n}</td><td style="color:${CC[x.c]};font-weight:650">${x.c}</td><td class="n"><b>${x.c7}</b></td><td class="n"><b>${x.c30}</b></td><td style="width:16%"><span class="bd-bar" style="width:${r(100*x.c30/m30)}%;background:${CC[x.c]}"></span></td><td class="n">${x.b7}</td><td class="n">${f1(x.req)}</td><td class="n" style="color:${x.db>0?'#b42323':'#0b6a0b'}">${x.db}</td><td class="n">${x.mb}</td><td class="small">${x.risk}</td></tr>`).join('');
  $('#bdStuNote').innerHTML=`Red rows (●) = the 10 students furthest behind. Amber rows = behind plan and completed fewer missions in the last 7 days than they need each week. Done = new INTG missions graded S. Bid 7 days = missions on the Team G bid sheet for that student, ${dl(addD(END,-6))} to ${dl(END)}.`;
 }
 $('#bdNotes').innerHTML=`<b>How the numbers are built.</b> Bid: ${B.src.bids}, last snapshot for each bid day (from ${dl(B.bidFrom)}); before that, requests submitted to Scheduling. Scheduled, completed, cancelled: ${B.src.sched} matched to ETA results. Bid → Scheduled counts at most the bid number each day (same-day adds can push scheduled above the bid). Reasons not scheduled: ${B.src.reasons}. Missions needed a day: Missions &amp; Goals plan (planned graduation date and the 280-day limit) for all students in CPA29, CPA30 and CPA32.`;
 draw();})();

(function(){const M=D.ipm;if(!M||!M.ips)return;const $=s=>document.querySelector(s);
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>x==null?'–':r(x)+'%',D0=s=>new Date(s+'T00:00:00'),dl=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'};
 const K=['tl','hrs','stg','out','exe','cnx'];
 const LB={tl:'Timeline',out:'Mission success',exe:'Scheduled → flown',cnx:'Cancellations',stg:'Stage checks',hrs:'Hours vs standard'};
 const SH={tl:'Timeline',out:'Mission success',exe:'Sched → flown',cnx:'Cancels',stg:'Stage checks',hrs:'Hours'};
 const KC={tl:'#1d5aa3',out:'#0f7a54',exe:'#6250d6',cnx:'#f08c2e',stg:'#b040c8',hrs:'#5ba3d9'};
 const ST={};D.studentTimeline.forEach(s=>ST[s.Student]=s);
 const R=M.ips.filter(x=>!x.lim),N=M.ips.filter(x=>x.lim);
 const col=v=>v==null?'#8a8a83':v>=75?'#0b6a0b':v>=50?'#b06a00':'#b42323',bg=v=>v==null?'#f1f0ec':v>=75?'#e3f3e3':v>=50?'#fff3d6':'#fbe3e3';
 const val=(x,k)=>{const m=x.m[k];switch(k){
   case 'tl':return m.v==null?'No primary students':`Students avg ${f1(m.v)} days behind${m.chg!=null?` (${m.chg<=0?'gained '+f1(-m.chg):'lost '+f1(m.chg)} days since 1 Dec)`:''}`;
   case 'hrs':return m.v==null?'No primary students':`Students ${m.v>=0?f1(m.v)+'% over':f1(-m.v)+'% under'} standard hours (${m.ou>=0?'+':''}${f1(m.ou)} h total)`;
   case 'exe':return `${m.fl} of ${m.sch} scheduled flown (${pc(m.v)}) · ${m.cx} cancelled, ${m.inc} incomplete`;
   case 'out':return `${m.S} S · ${m.I} I · ${m.U} U → ${pc(m.v)} satisfactory`;
   case 'cnx':return `${m.n} of ${m.ev} activities cancelled for reasons under the IP's control (${pc(m.v)})`;
   case 'stg':return m.n?`${m.p} of ${m.n} stage checks passed first time (${pc(m.v)})`:'No stage checks in the last 180 days';}};
 function improve(x){const L=K.filter(k=>x.sc[k]!=null&&x.sc[k]<70).sort((a,b)=>x.sc[a]-x.sc[b]).slice(0,2);if(!L.length)return '<span style="color:#0b6a0b;font-weight:650">Keep it up: no metric below 70.</span>';
  return L.map(k=>{const m=x.m[k];let t='';
   if(k==='tl'){const w=x.prim.map(n=>ST[n]).filter(Boolean).sort((a,b)=>b['Days Behind']-a['Days Behind'])[0];t=`Timeline: students ${f1(m.v)} days behind${m.chg>0?', and losing ground':''}. Get more missions out for ${w?w.Student+' ('+w['Days Behind']+' days)':'the students furthest behind'}.`}
   if(k==='hrs')t=`Hours: students are ${f1(m.v)}% over standard. Fly lessons to the standard time and finish missions in fewer repeats.`;
   if(k==='exe')t=`Scheduled → flown: only ${pc(m.v)} of scheduled missions flown. Fill cancelled slots and keep the student's next mission ready.`;
   if(k==='out')t=`Mission success: ${m.I} incompletes and ${m.U} unsats (${pc(m.v)} S). Brief students better so missions are completed first time.`;
   if(k==='cnx')t=`Cancellations: ${m.n} cancelled for IP reasons (${m.top.slice(0,2).map(([a,b])=>a+' '+b).join(', ')}). Improve availability and plan time off early so slots can be reassigned.`;
   if(k==='stg')t=`Stage checks: ${m.p} of ${m.n} passed first time. Tighten stage check prep and use a mock check before recommending.`;
   return '• '+t}).join('<br>')};
 const sc=(x,k)=>{const v=x.sc[k];return `<td class="n" style="padding:6px 4px" title="${val(x,k).replace(/"/g,'')}"><span style="display:inline-block;min-width:38px;padding:3px 6px;border-radius:6px;background:${bg(v)};color:${col(v)};font-weight:700;text-align:center">${v==null?'n/a':r(v)}</span></td>`};
 const avg=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
 const team={};K.forEach(k=>team[k]=avg(R.map(x=>x.sc[k]).filter(v=>v!=null)));
 const weak=K.slice().sort((a,b)=>team[a]-team[b]);
 $('#ipLede').innerHTML=`Every Cathay flight instructor (IP) scored on six measures, ${dl(M.from)} to ${dl(M.asOf)}. Timeline and hours use each IP's primary students. Mission outcomes, scheduled vs flown and cancellations use every activity the IP was booked on with a Cathay student. Use the scoreboard to see who is performing best and the "needs to improve" column to coach each IP.`;
 $('#ipK').innerHTML=[
  ['IPs ranked',R.length,`${N.length} more not ranked yet (new on Cathay or no primary students)`,''],
  ['Highest score',`${r(R[0].tot)}`,R[0].n,'#0b6a0b'],
  ['Team average',`${r(avg(R.map(x=>x.tot)))}`,'out of 100',''],
  ['Team focus',LB[weak[0]],`lowest team metric: average ${r(team[weak[0]])}. Next: ${LB[weak[1]]} (${r(team[weak[1]])})`,'#b42323']].map(([l,v,s,c])=>`<div class="card kpi"><div class="lab">${l}</div><div class="val"${c?` style="color:${c};${String(v).length>6?'font-size:22px':''}"`:''}>${v}</div><div class="sub">${s}</div></div>`).join('');
 $('#ipHow').innerHTML='Each metric is turned into a 0 to 100 score, then combined with the weights below. If an IP has no data for a metric (for example no primary students or no stage checks), that metric is left out and the others are re-weighted. Check rides: none yet for CPA29, CPA30 or CPA32; they will be added to the stage-check metric when they start.';
 const SCL={tl:'100 = students on plan; 0 = 40+ days behind (70%), plus trend since 1 Dec (30%)',out:'100 = 90%+ of graded missions S; 0 = 60% or less',exe:'100 = 85%+ of scheduled flown; 0 = 40% or less',cnx:'Only IP-controlled reasons count (IP sick, no show, grounded, unprepared, qualification). 100 = 1% or fewer; 0 = 8% or more',stg:'100 = 80%+ first-time pass; 0 = 20% or less',hrs:'100 = at or under standard hours; 0 = 25%+ over'};
 $('#ipW').innerHTML=K.map(k=>`<div style="flex:1;min-width:170px;border:1px solid var(--ring);border-left:5px solid ${KC[k]};border-radius:8px;padding:8px 10px;background:#fff"><div style="font-weight:700">${LB[k]} · ${M.wt[k]}%</div><div class="small">${SCL[k]}</div></div>`).join('');
 const clsT=x=>x.cls.map(c=>`<b style="color:${CC[c]}">${c}</b>`).join(' ');
 $('#ipBoard').innerHTML=`<tr><th>Rank</th><th>IP</th><th>Classes</th><th class="n">Overall</th>${K.map(k=>`<th class="n" style="white-space:normal;max-width:70px;line-height:1.2">${SH[k]}</th>`).join('')}<th style="min-width:340px">Needs to improve</th></tr>`+R.map((x,i)=>`<tr${i<3?' style="background:#f1f8f1"':i>=R.length-3?' style="background:#fdf1f1"':''}><td><b>${i+1}</b></td><td><b>${x.n}</b><div class="small">${x.prim.length} primary students</div></td><td>${clsT(x)}</td><td class="n"><span style="font-size:20px;font-weight:800;color:${col(x.tot)}">${r(x.tot)}</span></td>${K.map(k=>sc(x,k)).join('')}<td style="font-size:12.5px;min-width:340px">${improve(x)}</td></tr>`).join('');
 $('#ipChBox').style.height=(R.length*30+70)+'px';
 new Chart($('#ipCh'),{type:'bar',data:{labels:R.map(x=>x.n),datasets:K.map(k=>({label:LB[k],data:R.map(x=>{const w=K.filter(q=>x.sc[q]!=null).reduce((s,q)=>s+M.wt[q],0);return x.sc[k]==null?0:x.sc[k]*M.wt[k]/w}),backgroundColor:KC[k],stack:'s'}))},
  options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{boxWidth:10}},tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${f1(c.raw)} points`,footer:it=>'Overall: '+r(R[it[0].dataIndex].tot)}}},scales:{x:{stacked:true,max:100,title:{display:true,text:'overall score'}},y:{stacked:true,grid:{display:false}}}},
  plugins:[{id:'tot',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 11px sans-serif';g.fillStyle='#0f2742';const x=ch.scales.x;R.forEach((o,i)=>{const b=ch.getDatasetMeta(K.length-1).data[i];g.fillText(r(o.tot),x.getPixelForValue(o.tot)+4,b.y+4)});g.restore()}}]});
 new Chart($('#ipTeam'),{type:'bar',data:{labels:weak.map(k=>LB[k]),datasets:[{data:weak.map(k=>team[k]),backgroundColor:weak.map(k=>col(team[k])),borderRadius:4}]},
  options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>'Team average '+r(c.raw)}}},scales:{x:{min:0,max:100,title:{display:true,text:'average score'}},y:{grid:{display:false}}}},
  plugins:[{id:'v',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 12px sans-serif';g.fillStyle='#0f2742';ch.getDatasetMeta(0).data.forEach((b,i)=>g.fillText(r(team[weak[i]]),b.x+6,b.y+4));g.restore()}}]});
 $('#ipPer').textContent=`${dl(M.from)} to ${dl(M.asOf)}`;
 const raw=x=>{const m=x.m;return `<td><b>${x.n}</b></td><td class="n">${m.tl.v==null?'–':f1(m.tl.v)}</td><td class="n" style="color:${m.tl.chg==null?'inherit':m.tl.chg<=0?'#0b6a0b':'#b42323'}">${m.tl.chg==null?'–':(m.tl.chg>0?'+':'')+f1(m.tl.chg)}</td><td class="n" style="color:${m.hrs.v==null?'inherit':m.hrs.v<=0?'#0b6a0b':'#b42323'}">${m.hrs.v==null?'–':(m.hrs.v>0?'+':'')+f1(m.hrs.v)+'%'}</td><td class="n">${m.exe.fl} / ${m.exe.sch}</td><td class="n"><b>${pc(m.exe.v)}</b></td><td class="n">${m.out.S} / ${m.out.I} / ${m.out.U}</td><td class="n"><b>${pc(m.out.v)}</b></td><td class="n">${m.cnx.n}</td><td class="n"><b>${pc(m.cnx.v)}</b></td><td class="small">${m.cnx.top.map(([a,b])=>a+' '+b).join(' · ')}</td><td class="n">${m.stg.n?m.stg.p+' / '+m.stg.n:'–'}</td><td class="n"><b>${m.stg.n?pc(m.stg.v):'–'}</b></td>`};
 const rh=`<tr><th>IP</th><th class="n">Days behind (students)</th><th class="n">Change since 1 Dec</th><th class="n">Hours vs standard</th><th class="n">Flown / scheduled</th><th class="n">%</th><th class="n">S / I / U</th><th class="n">% S</th><th class="n">IP cancels*</th><th class="n">Rate</th><th>IP cancel reasons*</th><th class="n">Stage checks passed 1st time</th><th class="n">%</th></tr>`;
 $('#ipRaw').innerHTML=rh+R.map(x=>`<tr>${raw(x)}</tr>`).join('')+`<tr><td colspan="13" class="small">* Only cancellations under the IP's control: ${M.ipcodes.join(', ')}. Scheduling errors, weather, maintenance, student reasons and knock-on cancellations are not counted against the IP.</td></tr>`;
 $('#ipNew').innerHTML=`<tr><th>IP</th><th>Classes</th><th class="n">Events</th><th class="n">Provisional score</th><th>What we see so far</th></tr>`+N.map(x=>`<tr><td><b>${x.n}</b><div class="small">${x.prim.length} primary students</div></td><td>${clsT(x)}</td><td class="n">${x.ev}</td><td class="n"><span style="color:${col(x.tot)};font-weight:700">${x.tot==null?'–':r(x.tot)}</span></td><td class="small">${['tl','exe','out','cnx'].map(k=>val(x,k)).join(' · ')}</td></tr>`).join('');
 const all=[...R,...N].sort((a,b)=>a.n.localeCompare(b.n));
 $('#ipRoster').innerHTML=`<tr><th>IP</th><th>Classes taught (${dl(M.from)} on)</th><th class="n">Events with Cathay students</th><th>Primary students (days behind)</th></tr>`+all.map(x=>`<tr><td><b>${x.n}</b></td><td>${clsT(x)}</td><td class="n">${x.ev}</td><td class="small">${x.prim.length?x.prim.map(n=>{const s=ST[n];return `${n} <span style="color:${CC[s.Class]}">${s.Class}</span> (${s['Days Behind']})`}).join(' · '):'None assigned (flies as a secondary or cover IP)'}</td></tr>`).join('');
 $('#ipNotes').innerHTML=`<b>Sources.</b> Activities, grades, hours and cancellation codes: ETA results (prog.csv) for CPA29, CPA30 and CPA32. Scheduled activities: Financial Model Data_Flight_Schedule_API. Primary IP: AG student list. Hours vs standard: Hours Tracker per-phase standards (14.2 / 26.99 / 102.7 / 17 h) earned by missions graded S. Timeline: Timeline days behind; change since 1 Dec from the Missions &amp; Goals plan. ${M.stgNote} Ground-school and management instructors are not scored.`;
})();

(function(){const M=D.spm;if(!M||!M.stu)return;const $=s=>document.querySelector(s);
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),pc=x=>x==null?'–':r(x)+'%';
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},CL=['CPA30','CPA29','CPA32'];
 const SH={siu:'Grades S/I/U',stg:'Stage checks',hrs:'Hours',cnx:'Student cancels'},K=['siu','stg','hrs','cnx'],LB={siu:'S / I / U',stg:'Stage checks & checkrides',hrs:'Hours vs standard',cnx:'Student cancellations'},KC={siu:'#0f7a54',stg:'#b040c8',hrs:'#5ba3d9',cnx:'#f08c2e'};
 const col=v=>v==null?'#8a8a83':v>=75?'#0b6a0b':v>=50?'#b06a00':'#b42323',bg=v=>v==null?'#f1f0ec':v>=75?'#e3f3e3':v>=50?'#fff3d6':'#fbe3e3';
 const R=M.stu.filter(x=>!x.lim),N=M.stu.filter(x=>x.lim);let cf='all',so='low';
 const avg=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
 function probs(x){const P=[];
  if(x.sc.siu!=null&&x.sc.siu<60)P.push(`<b>Grades:</b> ${x.U} unsat and ${x.I} incomplete (${pc(x.siu)} S)${x.rep.length?'; repeated: '+x.rep.map(([m,c])=>m+' ×'+c).join(', '):''}`);
  else if(x.u30>=2)P.push(`<b>Grades:</b> ${x.u30} unsats in the last 30 days`);
  const ff=x.chk.filter(c=>c.first!=='S');if(ff.length)P.push(`<b>Stage checks:</b> ${ff.map(c=>`${c.m.replace('-Stg',' stage ').replace('Flt','flight').replace('Orl','oral')} not passed first time (${c.att} attempt${c.att>1?'s':''}${c.pass?', now passed':', not yet passed'})`).join('; ')}`);
  if(x.hp!=null&&x.hp>10)P.push(`<b>Hours:</b> ${f1(x.hp)}% over standard (+${f1(x.hou)} h)`);
  if(x.cx>=3||(x.sc.cnx!=null&&x.sc.cnx<50))P.push(`<b>Cancellations:</b> ${x.cx} caused by the student (${x.cxr.map(([a,b])=>a+' '+b).join(', ')})`);
  return P.length?P.join('<br>'):'<span style="color:#0b6a0b;font-weight:650">No problem areas flagged.</span>'}
 const sc=(x,k,t)=>{const v=x.sc[k];return `<td class="n" style="padding:6px 4px" title="${t}"><span style="display:inline-block;min-width:38px;padding:3px 6px;border-radius:6px;background:${bg(v)};color:${col(v)};font-weight:700;text-align:center">${v==null?'n/a':r(v)}</span></td>`};
 const prob=K.map(k=>R.filter(x=>x.sc[k]!=null&&x.sc[k]<60).length);
 $('#spLede').innerHTML=`Every Cathay student pilot (SP) scored on grades, stage checks, hours and student-caused cancellations, over their whole training to ${new Date(M.asOf+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}. Lowest scores are at the top so problem areas are seen first. The focus score is shown for reference only: it is the catch-up priority score from the timeline and is not part of the performance score.`;
 const wk=K.slice().sort((a,b)=>prob[K.indexOf(b)]-prob[K.indexOf(a)])[0];
 $('#spK').innerHTML=[['Students scored',R.length,`${N.length} more not scored yet`,''],['Average score',r(avg(R.map(x=>x.tot))),'out of 100',''],
  ['Below 60',R.filter(x=>x.tot<60).length,'students who need a performance plan','#b42323'],['Most common problem',LB[wk],`${prob[K.indexOf(wk)]} students score under 60`,'#b42323']]
  .map(([l,v,s,c])=>`<div class="card kpi"><div class="lab">${l}</div><div class="val"${c?` style="color:${c};${String(v).length>6?'font-size:22px':''}"`:''}>${v}</div><div class="sub">${s}</div></div>`).join('');
 $('#spHow').innerHTML=`Each metric is scored 0 to 100 and combined with the weights below. Missing metrics (for example no stage check yet) are left out and the rest re-weighted. Check rides: none yet for CPA29, CPA30 or CPA32; they will be scored with the stage checks once they start.`;
 const SCL={siu:'Share of graded missions S (stage checks not included). 100 = 92%+ S; 0 = 70% or less. Incompletes with no Hobbs time (weather, maintenance) are not counted.',stg:'First-time pass rate on stage check flights (80%) and orals (20%), and check rides when they start. A first-time pass = 100.',hrs:'Actual hours vs the standard for missions passed. 100 = at or under standard; 0 = 25%+ over. Over hours are bad.',cnx:'Only student-caused codes: '+M.spcodes.join(', ')+'. 100 = 0%; 0 = 6% or more of activities.'};
 $('#spW').innerHTML=K.map(k=>`<div style="flex:1;min-width:200px;border:1px solid var(--ring);border-left:5px solid ${KC[k]};border-radius:8px;padding:8px 10px;background:#fff"><div style="font-weight:700">${LB[k]} · ${M.wt[k]}%</div><div class="small">${SCL[k]}</div></div>`).join('');
 new Chart($('#spProb'),{type:'bar',data:{labels:K.map(k=>LB[k]),datasets:[{data:prob,backgroundColor:K.map(k=>KC[k]),borderRadius:4}]},options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>c.raw+' students under 60'}}},scales:{x:{beginAtZero:true,ticks:{precision:0},title:{display:true,text:'students scoring under 60'}},y:{grid:{display:false}}}},
  plugins:[{id:'v',afterDatasetsDraw(ch){const g=ch.ctx;g.save();g.font='700 12px sans-serif';g.fillStyle='#0f2742';ch.getDatasetMeta(0).data.forEach((b,i)=>g.fillText(prob[i],b.x+6,b.y+4));g.restore()}}]});
 const ca=(c,k)=>{const a=R.filter(x=>x.c===c).map(x=>k==='tot'?x.tot:x.sc[k]).filter(v=>v!=null);return avg(a)};
 $('#spCls').innerHTML=`<tr><th>Class</th><th class="n">Scored</th><th class="n">Overall</th>${K.map(k=>`<th class="n" style="white-space:normal;max-width:80px">${LB[k]}</th>`).join('')}</tr>`+CL.map(c=>{const n=R.filter(x=>x.c===c).length;if(!n)return `<tr><td><b style="color:${CC[c]}">${c}</b></td><td class="n">0</td><td colspan="5" class="small">Not enough flight training yet</td></tr>`;
  return `<tr><td><b style="color:${CC[c]}">${c}</b></td><td class="n">${n}</td><td class="n"><b style="color:${col(ca(c,'tot'))}">${r(ca(c,'tot'))}</b></td>${K.map(k=>{const v=ca(c,k);return `<td class="n" style="color:${col(v)};font-weight:650">${v==null?'–':r(v)}</td>`}).join('')}</tr>`}).join('');
 function board(){
  $('#spF').innerHTML=['all',...CL].map(k=>`<button class="sotab ${k===cf?'on':''}" data-c="${k}">${k==='all'?'All classes':k}</button>`).join('');
  $('#spS').innerHTML=[['low','Lowest score first'],['high','Highest score first'],['focus','Focus score']].map(([k,l])=>`<button class="sotab ${k===so?'on':''}" data-s="${k}">${l}</button>`).join('');
  $('#spF').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cf=b.dataset.c;board()});$('#spS').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{so=b.dataset.s;board()});
  let L=R.filter(x=>cf==='all'||x.c===cf);L=L.slice().sort(so==='low'?(a,b)=>a.tot-b.tot:so==='high'?(a,b)=>b.tot-a.tot:(a,b)=>(b.focus||0)-(a.focus||0));
  $('#spSub').textContent=`${L.length} students`;
  $('#spBoard').innerHTML=`<tr><th>#</th><th>Student</th><th>Class</th><th>Phase</th><th class="n">Overall</th>${K.map(k=>`<th class="n" style="white-space:normal;max-width:80px;line-height:1.2">${SH[k]}</th>`).join('')}<th class="n" style="color:#8a8a83">Focus score<br>(reference)</th><th style="min-width:340px">Problem areas</th></tr>`+
   L.map((x,i)=>`<tr${x.tot<50?' style="background:#fdf1f1"':''}><td>${i+1}</td><td><b>${x.n}</b><div class="small">IP ${x.ip||'–'} · ${x.m} missions</div></td><td style="color:${CC[x.c]};font-weight:650">${x.c}</td><td class="small">${x.ph}</td><td class="n"><span style="font-size:20px;font-weight:800;color:${col(x.tot)}">${r(x.tot)}</span></td>`+
    sc(x,'siu',`${x.S} S, ${x.I} I, ${x.U} U`)+sc(x,'stg',x.sn?`${x.sp} of ${x.sn} stage flights passed first time`:'No stage check yet')+sc(x,'hrs',x.hp==null?'':`${f1(x.hp)}% vs standard`)+sc(x,'cnx',`${x.cx} student-caused of ${x.ev}`)+
    `<td class="n" style="color:#6b6b66"><b>${x.focus??'–'}</b><div class="small">${(x.pri||'').replace(/ –.*/,'')} · ${x.db} d behind</div></td><td style="font-size:12.5px">${probs(x)}</td></tr>`).join('');
  $('#spBNote').innerHTML='Scores: green 75+, amber 50 to 74, red under 50. Hover a score for the numbers. Red rows = overall under 50. Focus score = catch-up priority score from the timeline (higher = needs more scheduling focus); reference only.';
 }
 board();
 $('#spNew').innerHTML=`<tr><th>Student</th><th>Class</th><th class="n">S / I / U</th><th class="n">Hours vs standard</th><th class="n">Student cancels</th><th class="n" style="color:#8a8a83">Focus score</th></tr>`+N.map(x=>`<tr><td><b>${x.n}</b><div class="small">IP ${x.ip||'–'}</div></td><td style="color:${CC[x.c]};font-weight:650">${x.c}</td><td class="n">${x.S} / ${x.I} / ${x.U}</td><td class="n">${x.hp==null?'–':(x.hp>0?'+':'')+f1(x.hp)+'%'}</td><td class="n">${x.cx}</td><td class="n" style="color:#6b6b66">${x.focus??'–'}</td></tr>`).join('');
 $('#spNotes').innerHTML='<b>Sources.</b> Grades, stage checks and cancellation codes: ETA results (prog.csv), all flight-training activities (Flight, AATD, oral/brief) since each student started. Hours vs standard: Hours Tracker per-phase standards earned by missions graded S. Focus score and days behind: timeline priority ranking.';
})();

(function(){const B=D.ipb;if(!B||!B.ips)return;const $=s=>document.querySelector(s);
 const r=Math.round,f1=x=>(Math.round(x*10)/10).toFixed(1),D0=s=>new Date(s+'T00:00:00'),dl=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dw=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},CL=['CPA30','CPA29','CPA32'];
 const col=v=>v==null?'#8a8a83':v>=90?'#0b6a0b':v>=60?'#b06a00':'#b42323';
 let cf='all',sel='';
 const IPS=B.ips.slice().sort((a,b)=>a.n.localeCompare(b.n));
 const tg=IPS.reduce((s,x)=>s+x.goal,0),td=IPS.reduce((s,x)=>s+x.done,0),tp=IPS.reduce((s,x)=>s+x.prev,0),tsc=r(IPS.reduce((s,x)=>s+x.stu.reduce((q,y)=>q+Math.min(y.done,y.goal),0),0)/tg*100);
 const onG=IPS.filter(x=>x.score>=90).length,stuAll=IPS.flatMap(x=>x.stu),noNext=stuAll.filter(x=>!x.next.length&&x.db>7);
 $('#ibLede').innerHTML=`Weekly mission goals for every IP and their primary students, what each student completed last week (${dl(B.w1[0])} to ${dl(B.w1[1])}), and a bid plan for the next flying day (<b>${dw(B.next)}</b>) and the coming week. Missions = new INTG missions graded S (flights, AATD and briefs). Use it in the IP one-on-ones and when building the bid sheet.`;
 $('#ibK').innerHTML=[['Team weekly goal',r(tg),'missions a week for all primary students',''],['Completed last week',td,`${td>=tp?'▲':'▼'} ${Math.abs(td-tp)} vs the week before (${tp})`,''],['Team score',tsc+'%','of weekly goals met',col(tsc)],
  ['IPs on goal',`${onG} of ${IPS.length}`,'scored 90% or more last week',onG<IPS.length/2?'#b42323':''],['Behind, nothing booked',noNext.length,`students 7+ days behind with no activity on ${dw(B.next)} yet`,noNext.length?'#b42323':'#0b6a0b']]
  .map(([l,v,s,c])=>`<div class="card kpi"><div class="lab">${l}</div><div class="val"${c?` style="color:${c}"`:''}>${v}</div><div class="sub">${s}</div></div>`).join('');
 $('#ibHow').innerHTML=[`<b>Weekly goal</b> per student = missions a week needed to graduate on the planned date (never less than the pace for the 280-day limit).`,
  `<b>Bid for the week</b> = weekly goal ÷ ${r(B.exe*100)}% (the share of scheduled activities completed over the last 30 days), capped at 14. We bid more than the goal because about ${r((1-B.exe)*100)}% of scheduled activities do not get done.`,
  `<b>Bid for ${dw(B.next)}</b> = the week's bid spread over 6 flying days. Compare it with what is already on the schedule (the "Booked" column) and add bids for the gap, starting with the students at the top of each IP's list (most days behind).`,
  `<b>Focus</b> column = the student's problem areas from SP Performance. Use it in the brief: what the IP should work on so the mission is completed first time.`,
  `The team goal here is the sum of every student's own pace, so it is higher than the class-level number on Missions &amp; Goals (there, students who are ahead offset those behind).`,
  `Check IP capacity: one IP can usually take about 4 to 5 dual, AATD or brief activities a day. If an IP's daily bid is higher, move solos and briefs to cover IPs or spread the extra over the week.`].map(x=>`<li>${x}</li>`).join('');
 const bar=(v)=>`<span style="display:inline-block;width:70px;height:10px;background:#eceae4;border-radius:5px;vertical-align:middle;margin-right:6px"><span style="display:block;height:10px;width:${Math.min(100,v||0)}%;background:${col(v)};border-radius:5px"></span></span><b style="color:${col(v)}">${v==null?'–':v+'%'}</b>`;
 const clsT=x=>x.cls.map(c=>`<b style="color:${CC[c]}">${c}</b>`).join(' ');
 function focus(x){const p=x.perf||{},F=[];
  if(p.siu!=null&&p.siu<85)F.push(`Grades ${r(p.siu)}% S (${p.U} U, ${p.I} I)${p.rep&&p.rep.length?': repeats '+p.rep.slice(0,2).map(([m,c])=>m+' ×'+c).join(', '):''}`);
  else if(p.u30>=2)F.push(`${p.u30} unsats in last 30 days`);
  if(p.chk&&p.chk.length)F.push(`Stage check prep (${p.chk.map(c=>c.m.replace('-StgFlt',' flight').replace('-StgOrl',' oral')+(c.pass?'':' not passed')).join(', ')})`);
  if(p.hp!=null&&p.hp>10)F.push(`Hours ${f1(p.hp)}% over: fly to standard`);
  if(p.cx>=3)F.push(`${p.cx} student cancels (${(p.cxr||[]).map(([a,b])=>a).slice(0,2).join(', ')})`);
  return F.length?F.join('<br>'):'<span style="color:#0b6a0b">No performance issues</span>'}
 function plan(ip){const P=[],L=ip.stu,top=L.filter(x=>x.db>7).slice(0,3),need=ip.dayBid,bk=ip.nextN;
  P.push(`<b>${dw(B.next)}:</b> bid <b>${need}</b> missions across ${L.length} students; <b>${bk}</b> already booked${need>bk?` → add <b>${need-bk}</b>`:' → covered'}.`);
  P.push(`<b>This week:</b> bid <b>${ip.wkBid}</b> to complete the goal of <b>${r(ip.goal)}</b> missions (last week ${ip.done}, the week before ${ip.prev}).`);
  if(top.length)P.push(`<b>Priority students:</b> ${top.map(x=>`${x.n} (${x.db} days behind, ${x.done} of ${f1(x.goal)} last week${x.next.length?'':', nothing booked'})`).join('; ')}.`);
  const nb=L.filter(x=>!x.next.length);if(nb.length)P.push(`<b>Nothing booked ${dw(B.next)}:</b> ${nb.map(x=>x.n).join(', ')}.`);
  const fl=L.filter(x=>x.perf&&x.perf.chk&&x.perf.chk.some(c=>!c.pass));if(fl.length)P.push(`<b>Stage check not yet passed:</b> ${fl.map(x=>x.n).join(', ')}: get the re-check on the schedule.`);
  if(need>6)P.push(`<b>Capacity:</b> ${need} a day is more than one IP can fly. Book solos and briefs with cover IPs and use the weekend.`);
  return P.map(x=>`<li>${x}</li>`).join('')}
 $('#ibSub').textContent=`${IPS.length} IPs · ${stuAll.length} students · highest priority first`;
 const S=B.ips;
 $('#ibSum').innerHTML=`<tr><th>IP</th><th>Classes</th><th class="n">Students</th><th class="n">Weekly goal</th><th class="n">Done last week</th><th class="n">Week before</th><th>Score last week</th><th class="n">Bid this week</th><th class="n">Bid ${dw(B.next)}</th><th class="n">Booked ${dw(B.next)}</th><th class="n">Performance score</th></tr>`+
  S.map(x=>`<tr style="cursor:pointer" onclick="ibOpen('${x.k}')"><td><b style="text-decoration:underline">${x.n}</b></td><td>${clsT(x)}</td><td class="n">${x.stu.length}</td><td class="n">${r(x.goal)}</td><td class="n"><b>${x.done}</b></td><td class="n">${x.prev}</td><td>${bar(x.score)}</td><td class="n">${x.wkBid}</td><td class="n">${x.dayBid}</td><td class="n" style="color:${x.nextN<x.dayBid?'#b42323':'#0b6a0b'};font-weight:650">${x.nextN}</td><td class="n"><b>${x.ipScore!=null?Math.round(x.ipScore):'–'}</b></td></tr>`).join('');
 const GR=t=>t==null?['–','New: not enough data','#8a8a83']:t>=85?['A','Strong','#0b6a0b']:t>=70?['B','Good','#3f8f3f']:t>=55?['C','Watch','#b06a00']:['D','Needs help','#b42323'];
 const DEPT=B.dept||{};const own=c=>{const d=DEPT[c]||'';return d==='Weather'?'weather':d==='Maintenance'?'maintenance':d==='Student'?'student':d==='Instructor staffing'?'IP':d==='Scheduling'?'scheduling':d.startsWith('Knock')?'knock-on':d.startsWith('Same-day')?'swap':d.startsWith('Flight line')?'safety':d.startsWith('Standards')?'standards':d?d.toLowerCase():'no reason'};
 const pbar=(a,b,l)=>{const p=b>0?Math.round(100*a/b):null;return `<div style="flex:1;min-width:150px;border:1px solid var(--ring);border-radius:8px;padding:6px 10px;background:#fff"><div class="small" style="text-transform:uppercase;letter-spacing:.3px;font-weight:650">${l}</div><div style="font-size:22px;font-weight:800;color:${col(p)}">${a} <span style="font-size:13px;color:#6b6b66;font-weight:600">of ${f1(b)} missions</span></div><div style="height:8px;background:#eceae4;border-radius:4px"><div style="height:8px;width:${Math.min(100,p||0)}%;background:${col(p)};border-radius:4px"></div></div><div class="small" style="margin-top:2px;font-weight:650;color:${col(p)}">${p==null?'':p+'% of goal'}</div></div>`};
 function whyL(x){const W=[];if(x.score>=100)return ['<span style="color:#0b6a0b">Goal met.</span>'];
  if(x.req7<x.wkBid)W.push(`<b>Not enough bid:</b> ${x.req7} activities requested, ${x.wkBid} needed.`);
  if(x.ns7)W.push(`<b>Not scheduled:</b> ${x.ns7} of the requests did not make the schedule.`);
  if(x.why.length)W.push(`<b>Cancelled ${x.why.reduce((s,q)=>s+q[1],0)}:</b> `+x.why.map(([c,n])=>`${c} ×${n} (${own(c)})`).join(', ')+'.');
  if(x.u7||x.i7)W.push(`<b>Not completed in the air:</b> ${x.u7?x.u7+' unsat':''}${x.u7&&x.i7?', ':''}${x.i7?x.i7+' incomplete':''}${x.up7.length?' ('+x.up7.join(', ')+')':''}.`);
  if(!W.length)W.push(`Missions were flown, but not enough new missions were graded S (repeats or briefs only).`);return W}
 function doL(x){const D7=[],p=x.perf||{},add=Math.max(0,x.wkBid-x.n7);
  D7.push(`<b>Complete ${Math.ceil(x.goal)} missions</b> (about ${f1(x.goal/6)} a flying day). Bid <b>${x.wkBid}</b> for the week: ${x.n7} booked so far${add?`, <b>add ${add}</b>`:''}.`);
  if(x.db>21)D7.push(`<b>Priority student:</b> ${x.db} days behind. Put first on the bid sheet every day.`);
  if(p.chk&&p.chk.some(c=>!c.pass))D7.push(`<b>Stage check:</b> book the re-check and fly a mock check first.`);
  else if(p.chk&&p.chk.length)D7.push(`<b>Stage checks:</b> needed more than one attempt before. Fly a mock check before the next one.`);
  if(p.siu!=null&&p.siu<85)D7.push(`<b>Grades:</b> ${Math.round(p.siu)}% S. Brief the mission in detail and set clear standards before flight${p.rep&&p.rep.length?' (repeats: '+p.rep.slice(0,2).map(([m,c])=>m).join(', ')+')':''}.`);
  if(p.hp!=null&&p.hp>10)D7.push(`<b>Hours:</b> ${f1(p.hp)}% over standard. Fly to the planned time and finish each lesson in one flight.`);
  if(p.cx>=3)D7.push(`<b>Attendance:</b> ${p.cx} student-caused cancels. Confirm readiness the day before.`);
  if(x.why.some(([c])=>own(c)==='IP'))D7.push(`<b>IP availability:</b> plan days off early so slots can be reassigned.`);
  return D7}
 function stuBlock(x){const g=GR(x.perf&&x.perf.tot);return `<div class="ib-stu" style="border:1px solid var(--ring);border-left:6px solid ${g[2]};border-radius:10px;padding:10px 12px;background:#fcfcfa;page-break-inside:avoid">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
   <div><div style="font-size:16px;font-weight:800">${x.n}</div><div class="small"><b style="color:${CC[x.c]}">${x.c}</b> · ${x.ph} · <b style="color:${x.db>21?'#b42323':x.db>7?'#b06a00':'#0b6a0b'}">${x.db} days behind</b>${x.last?' · last S '+x.last[0]:''}</div></div>
   <div style="display:flex;align-items:center;gap:8px"><div style="width:42px;height:42px;border-radius:50%;background:${g[2]};color:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center">${g[0]}</div><div style="font-size:12px;line-height:1.3"><b style="color:${g[2]}">${g[1]}</b><br><span class="small">Performance${x.perf&&x.perf.tot!=null?' '+Math.round(x.perf.tot)+'/100':''}</span></div></div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">${pbar(x.d30,x.goal30,'Last 30 days')}${pbar(x.done,x.goal,'Last 7 days')}
   <div style="flex:1;min-width:150px;border:2px solid #0f2742;border-radius:8px;padding:6px 10px;background:#fff"><div class="small" style="text-transform:uppercase;letter-spacing:.3px;font-weight:650">Next 7 days plan</div><div style="font-size:22px;font-weight:800;color:#0f2742">${Math.ceil(x.goal)} <span style="font-size:13px;color:#6b6b66;font-weight:600">missions to complete</span></div><div class="small" style="line-height:1.4">Bid <b>${x.wkBid}</b> · booked <b>${x.n7}</b>${Object.keys(x.n7mix).length?' ('+Object.entries(x.n7mix).map(([k,v])=>v+' '+k).join(', ')+')':''}<br>${dw(B.next)}: bid <b>${x.dayBid}</b>, booked <b>${x.next.length}</b></div></div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;line-height:1.45">
   <div><div style="font-weight:750;color:#b42323;margin-bottom:2px">Why last week fell short</div>${whyL(x).map(w=>'• '+w).join('<br>')}</div>
   <div><div style="font-weight:750;color:#0f2742;margin-bottom:2px">Next 7 days: do this</div>${doL(x).map(w=>'• '+w).join('<br>')}</div></div></div>`}
 const cel=(a,b)=>{const p=b>0?Math.round(100*a/b):null;return `<td class="n" style="white-space:nowrap"><b style="color:${col(p)}">${a}</b><span class="small">/${f1(b)}</span> <span style="font-size:11px;font-weight:700;color:${col(p)}">${p==null?'':p+'%'}</span></td>`};
 function whyS(x){if(x.score>=100)return '<span style="color:#0b6a0b">Goal met</span>';const W=[];
  if(x.req7<x.wkBid)W.push(`Bid ${x.req7}/${x.wkBid}`);if(x.ns7)W.push(`${x.ns7} not sched`);
  if(x.why.length)W.push('CX '+x.why.map(([c,n])=>`${c}${n>1?' ×'+n:''} (${own(c)})`).join(', '));
  if(x.u7)W.push(`${x.u7} U`);if(x.i7)W.push(`${x.i7} I`);if(!W.length)W.push('Repeats only');return W.join(' · ')}
 function doS(x){const p=x.perf||{},add=Math.max(0,x.wkBid-x.n7),D7=[`Bid <b>+${add}</b>`];
  if(x.db>21)D7.push('<b style="color:#b42323">Priority</b>');
  if(p.chk&&p.chk.some(c=>!c.pass))D7.push('Stage re-check');else if(p.chk&&p.chk.length)D7.push('Mock stage check');
  if(p.siu!=null&&p.siu<85)D7.push(`Grades ${Math.round(p.siu)}% S`);
  if(p.hp!=null&&p.hp>10)D7.push(`Hours +${Math.round(p.hp)}%`);
  if(p.cx>=3)D7.push('Attendance');return D7.join(' · ')}
 function stuRow(x){const g=GR(x.perf&&x.perf.tot);return `<tr style="page-break-inside:avoid${x.db>21?';background:#fdf1f1':''}"><td><span style="display:inline-flex;width:22px;height:22px;border-radius:50%;background:${g[2]};color:#fff;font-weight:800;font-size:12px;align-items:center;justify-content:center;vertical-align:middle" title="${g[1]}">${g[0]}</span> <b>${x.n}</b> <span class="small" style="color:${CC[x.c]};font-weight:650">${x.c}</span></td>
  <td class="n" style="color:${x.db>21?'#b42323':x.db>7?'#b06a00':'#0b6a0b'};font-weight:700">${x.db}</td>${cel(x.d30,x.goal30)}${cel(x.done,x.goal)}
  <td class="n" style="background:#eef2f8"><b>${Math.ceil(x.goal)}</b> <span class="small">bid</span> <b>${x.wkBid}</b> <span class="small">bkd</span> <b>${x.n7}</b></td><td class="n" style="white-space:nowrap;background:#eef2f8"><b>${x.dayBid}</b> / <b style="color:${x.next.length?'#0b6a0b':'#b42323'}">${x.next.length}</b></td>
  <td style="font-size:11.5px">${whyS(x)}</td><td style="font-size:11.5px">${doS(x)}</td></tr>`}
 const URG=x=>{const g=x.perf&&x.perf.tot;let p=(x.db>21?3:x.db>14?2:x.db>7?1:0)+(g==null?0:g<55?2:g<70?1:0)+((x.score??100)<50?1:0);
  return p>=4?['URGENT','#b42323',p]:p>=2?['HIGH','#e07a1f',p]:p>=1?['WATCH','#c9a000',p]:['ON TRACK','#0b6a0b',p]};
 function spark(x){const W=250,H=78,b=[...x.wk4,null],gl=x.goal,mx=Math.max(gl*1.15,...x.wk4,Math.ceil(gl))+0.5,bw=34,gap=14,x0=8,y0=H-16,sc=v=>(v/mx)*(y0-12);
  const lab=['3 wk ago','2 wk ago','Last wk','Next wk'];let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block">`;
  b.forEach((v,i)=>{const xx=x0+i*(bw+gap);if(i<4&&v!==null&&i<3||i===3&&false){} 
   if(i<4){}});
  for(let i=0;i<5;i++){const xx=x0+i*(bw+gap);if(i<4){const v=x.wk4[i],p=gl>0?v/gl:1,c=p>=.9?'#0b6a0b':p>=.6?'#d08a00':'#c0392b',h=sc(v);
    s+=`<rect x="${xx}" y="${y0-h}" width="${bw}" height="${Math.max(h,1)}" rx="3" fill="${c}"/><text x="${xx+bw/2}" y="${y0-h-3}" font-size="11" font-weight="700" text-anchor="middle" fill="${c}">${v}</text><text x="${xx+bw/2}" y="${H-3}" font-size="9" text-anchor="middle" fill="#6b6b66">${['3 wk','2 wk','1 wk','Last'][i]}</text>`}
   else{const tgt=Math.ceil(gl),h=sc(tgt);s+=`<rect x="${xx}" y="${y0-h}" width="${bw+8}" height="${h}" rx="3" fill="#fff" stroke="#0f2742" stroke-width="2" stroke-dasharray="4 2"/><text x="${xx+(bw+8)/2}" y="${y0-h-3}" font-size="12" font-weight="800" text-anchor="middle" fill="#0f2742">${tgt}</text><text x="${xx+(bw+8)/2}" y="${H-3}" font-size="9" font-weight="700" text-anchor="middle" fill="#0f2742">NEXT</text>`}}
  const gy=y0-sc(gl);s+=`<line x1="${x0-4}" x2="${x0+4*(bw+gap)-6}" y1="${gy}" y2="${gy}" stroke="#0f2742" stroke-dasharray="5 3" stroke-width="1.5"/><text x="${x0+4*(bw+gap)-8}" y="${gy-3}" font-size="9" text-anchor="end" fill="#0f2742">goal ${f1(gl)}</text><line x1="${x0-4}" x2="${W-4}" y1="${y0}" y2="${y0}" stroke="#ccc"/></svg>`;return s}
 function chips(x){const p=x.perf||{},C=[],ch=(t,c)=>`<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:${c}1a;color:${c};border:1px solid ${c}55;font-size:11px;font-weight:700;margin:0 4px 4px 0;white-space:nowrap">${t}</span>`;
  if(x.req7<x.wkBid)C.push(ch(`Not bid enough (${x.req7} of ${x.wkBid})`,'#b42323'));
  if(p.siu!=null&&p.siu<85)C.push(ch(`Grades ${Math.round(p.siu)}% S${p.rep&&p.rep.length?' · repeats '+p.rep.slice(0,2).map(([m])=>m.replace(/-.*/,'')).join(', '):''}`,'#b42323'));
  else if(p.u30>=2)C.push(ch(`${p.u30} unsats in 30 days`,'#e07a1f'));
  if(p.chk&&p.chk.some(c=>!c.pass))C.push(ch('Stage re-check needed','#b42323'));else if(p.chk&&p.chk.length)C.push(ch('Stage checks: mock check first','#e07a1f'));
  if(p.hp!=null&&p.hp>10)C.push(ch(`Hours +${Math.round(p.hp)}% over`,p.hp>25?'#b42323':'#e07a1f'));
  if(p.cx>=3)C.push(ch(`Attendance: ${p.cx} student cancels`,'#e07a1f'));
  if(x.why.some(([c])=>own(c)==='IP'))C.push(ch('IP availability','#e07a1f'));
  if(x.why.some(([c])=>own(c)==='weather'))C.push(ch('Weather cancels','#5b7c99'));
  return C.length?C.join(''):ch('No weaknesses flagged','#0b6a0b')}
 function stuViz(x){const u=URG(x),g=GR(x.perf&&x.perf.tot),add=Math.max(0,x.wkBid-x.n7);
  return `<div style="display:grid;grid-template-columns:205px 255px 190px 1fr;gap:12px;align-items:center;border:1px solid var(--ring);border-left:7px solid ${u[1]};border-radius:10px;padding:8px 12px;margin-bottom:8px;background:#fff;page-break-inside:avoid">
   <div><span style="display:inline-block;background:${u[1]};color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.5px;padding:2px 8px;border-radius:4px">${u[0]}</span>
    <div style="font-size:15px;font-weight:800;margin-top:4px;line-height:1.2">${x.n}</div>
    <div class="small"><b style="color:${CC[x.c]}">${x.c}</b> · ${x.ph}</div>
    <div style="display:flex;align-items:center;gap:6px;margin-top:4px"><span style="font-size:20px;font-weight:800;color:${x.db>21?'#b42323':x.db>7?'#b06a00':'#0b6a0b'}">${x.db}</span><span class="small" style="line-height:1.1">days<br>behind</span>
     <span style="display:inline-flex;width:26px;height:26px;border-radius:50%;background:${g[2]};color:#fff;font-weight:800;align-items:center;justify-content:center;margin-left:8px">${g[0]}</span><span class="small" style="line-height:1.1">${g[1]}</span></div></div>
   <div>${spark(x)}</div>
   <div style="background:#0f2742;color:#fff;border-radius:8px;padding:8px 10px"><div style="font-size:10.5px;letter-spacing:.5px;font-weight:700;opacity:.8">THIS WEEK</div>
    <div style="font-size:24px;font-weight:800;line-height:1.1">${Math.ceil(x.goal)} <span style="font-size:12px;font-weight:600">missions</span></div>
    <div style="font-size:12px;line-height:1.45">Bid <b>${x.wkBid}</b> · booked <b>${x.n7}</b>${add?` · <b style="color:#ffb3a7">add ${add}</b>`:''}<br>${dl(B.next)}: bid <b>${x.dayBid}</b>, booked <b style="color:${x.next.length?'#9fe3a6':'#ffb3a7'}">${x.next.length}</b></div></div>
   <div><div style="margin-bottom:2px">${chips(x)}</div><div class="small" style="line-height:1.35"><b>Last week ${x.done} of ${f1(x.goal)}:</b> ${whyS(x).replace('<span style="color:#0b6a0b">Goal met</span>','goal met')}</div></div></div>`}
 const IPM={};(D.ipm&&D.ipm.ips||[]).forEach(i=>IPM[i.k]=i);const RANKED=(D.ipm&&D.ipm.ips||[]).filter(i=>!i.lim);
 const ML={tl:'student timeline',hrs:'hours vs standard',stg:'stage check first-time passes',out:'mission success',exe:'scheduled missions flown',cnx:'IP-caused cancellations'};
 function mailText(ip){const first=(ip.n.split(',')[1]||ip.n).trim().split(' ')[0],m=IPM[ip.k],rk=RANKED.findIndex(i=>i.k===ip.k)+1,L=[];
  const st=ip.stu.slice().sort((a,b)=>URG(b)[2]-URG(a)[2]||b.db-a.db);
  L.push(`Subject: Your Cathay plan for the week of ${dl(B.next)}`,'',`Hi ${first},`,'');
  L.push(`The most important thing this week: fly every mission that is scheduled for your students. Following the plan is paramount. Every cancelled or incomplete mission puts a student further behind, and most of them are already behind.`,'');
  if(m&&m.tot!=null){const sc=Object.entries(m.sc).filter(([k,v])=>v!=null).sort((a,b)=>b[1]-a[1]);
   L.push(`YOUR PERFORMANCE SCORE: ${Math.round(m.tot)} out of 100${rk?`, rank ${rk} of ${RANKED.length} Cathay IPs`:' (not ranked yet: new on Cathay or no primary students)'}.`);
   if(sc.length)L.push(`Strongest: ${ML[sc[0][0]]} (${Math.round(sc[0][1])}). To improve: ${sc.slice(-2).reverse().map(([k,v])=>`${ML[k]} (${Math.round(v)})`).join(' and ')}.`);L.push('')}
  L.push(`LAST WEEK: your students completed ${ip.done} of ${Math.round(ip.goal)} planned missions (${ip.score}%).`,'');
  L.push(`THIS WEEK: ${Math.ceil(ip.goal)} missions to complete across ${st.length} students. ${dl(B.next)}: ${ip.nextN} activities booked so far.`,'');
  L.push('Your students, most urgent first:');
  st.forEach(x=>{const u=URG(x),p=x.perf||{},F=[];
   if(p.siu!=null&&p.siu<85)F.push(`grades ${Math.round(p.siu)}% S${p.rep&&p.rep.length?' (repeats '+p.rep.slice(0,2).map(([q])=>q.replace(/-.*/,'')).join(', ')+')':''}`);
   if(p.chk&&p.chk.some(c=>!c.pass))F.push('stage re-check');else if(p.chk&&p.chk.length)F.push('mock stage check before the next one');
   if(p.hp!=null&&p.hp>10)F.push(`hours ${Math.round(p.hp)}% over standard, fly to the planned time`);
   if(p.cx>=3)F.push('confirm readiness the day before (student cancels)');
   L.push(`- ${x.n} (${u[0]}, ${x.db} days behind, last week ${x.done} of ${f1(x.goal)}): complete ${Math.ceil(x.goal)} missions this week.${F.length?' Focus: '+F.join('; ')+'.':''}`)});
  L.push('');const K=[];
  const ipc=ip.stu.reduce((s,x)=>s+x.why.filter(([c])=>own(c)==='IP').reduce((q,w)=>q+w[1],0),0);
  if(ipc)K.push(`${ipc} of your students' missions ${ipc===1?'was':'were'} cancelled for IP reasons last week. Plan time off early so the slots can be given to another IP.`);
  if(m&&m.sc.stg!=null&&m.sc.stg<60)K.push(`Stage checks: only ${m.m.stg.p} of ${m.m.stg.n} of your recommended students passed first time. Fly a mock check before you recommend.`);
  if(m&&m.sc.hrs!=null&&m.sc.hrs<60)K.push(`Hours: your students are ${Math.round(m.m.hrs.v)}% over standard. Fly each lesson to the planned time and complete it in one flight.`);
  if(m&&m.sc.out!=null&&m.sc.out<70)K.push(`Mission success: ${m.m.out.I} incompletes and ${m.m.out.U} unsats. Brief thoroughly so missions are completed first time.`);
  if(K.length){L.push('KEY ISSUES FOR YOU:');K.forEach(k=>L.push('- '+k));L.push('')}
  L.push('If a scheduled mission is at risk (aircraft, weather, student not ready), tell me or Scheduling right away so we can save the slot with another mission.','','Thank you,','Bjarki');
  return L.join('\n')}
 window.ibCopy=function(id){const t=document.getElementById(id);t.select();try{navigator.clipboard?navigator.clipboard.writeText(t.value):document.execCommand('copy')}catch(e){document.execCommand('copy')}const b=document.getElementById(id+'b');if(b){b.textContent='Copied';setTimeout(()=>b.textContent='Copy email text',1500)}};
 const mailBox=ip=>{const id='ibm-'+ip.k.replace(/\W/g,''),txt=mailText(ip),rows=txt.split('\n').length+2;return `<details class="noprint" style="margin:0 0 10px;border:1px solid #0f2742;border-radius:8px;background:#fff"><summary style="cursor:pointer;padding:8px 12px;font-weight:700;color:#0f2742">Email to ${ip.n.split(',').reverse().join(' ').trim()}: open to copy and paste</summary><div style="padding:0 12px 10px"><div style="display:flex;justify-content:flex-end;margin-bottom:6px"><button class="sotab on" id="${id}b" onclick="ibCopy('${id}')">Copy email text</button></div><textarea id="${id}" readonly style="width:100%;box-sizing:border-box;font:13px/1.5 Aptos,Calibri,sans-serif;border:1px solid var(--ring);border-radius:6px;padding:10px;background:#fbfbf9" rows="${Math.min(40,rows)}">${txt.replace(/</g,'&lt;')}</textarea></div></details>`};
 let RCH=[];
 const MK=['tl','hrs','stg','out','exe','cnx'],MLB={tl:'Timeline',hrs:'Hours vs standard',stg:'Stage checks',out:'Mission success',exe:'Scheduled → flown',cnx:'IP cancellations'};
 const TEAMAVG={};MK.forEach(k=>{const a=RANKED.map(i=>i.sc[k]).filter(v=>v!=null);TEAMAVG[k]=a.length?a.reduce((s,v)=>s+v,0)/a.length:null});
 const scol=v=>v==null?'#8a8a83':v>=75?'#0b6a0b':v>=50?'#d08a00':'#b42323';
 function metricLine(m,k){const x=m.m[k];if(!x)return '';switch(k){
  case 'tl':return x.v==null?'No primary students.':`Your students are on average ${f1(x.v)} days behind plan${x.chg!=null?` and ${x.chg<=0?'gained '+f1(-x.chg):'lost '+f1(x.chg)} days since 1 Dec`:''}.`;
  case 'hrs':return x.v==null?'No primary students.':`Your students have flown ${f1(Math.abs(x.v))}% ${x.v>=0?'more':'less'} than the standard hours for the missions they have passed (${x.ou>=0?'+':''}${f1(x.ou)} h).`;
  case 'stg':return x.n?`${x.p} of ${x.n} students you prepared passed their stage check flight first time.`:'No stage checks in the last 180 days.';
  case 'out':return `${x.S} missions graded S, ${x.I} incomplete and ${x.U} unsat (${Math.round(x.v)}% S).`;
  case 'exe':return `${x.fl} of ${x.sch} activities scheduled with you were flown (${Math.round(x.v)}%). ${x.cx} cancelled, ${x.inc} incomplete.`;
  case 'cnx':return `${x.n} of ${x.ev} activities cancelled for IP reasons (${f1(x.v)}%)${x.top.length?': '+x.top.map(([a,b])=>a+' '+b).join(', '):''}.`}}
 const MDO={tl:'Get every booked mission flown and add bids for the students furthest behind.',hrs:'Fly each lesson to the planned time and complete it in one flight; avoid repeats.',stg:'Fly a mock stage check before you recommend a student.',out:'Brief thoroughly so missions are completed first time; set clear standards before flight.',exe:'Fly the schedule: be ready for every slot and save it with another mission if the planned one cannot go.',cnx:'Plan time off early so slots can be reassigned; avoid same-day IP cancellations.'};

 function kpiStrip(x){const TOT=152,e=x.exp||0,a=x.actm||0,mb=Math.max(0,Math.round(e-a));
  const hS=x.hStd,hA=x.hAct,ou=x.hOU,pct=hS>0?100*ou/hS:null,hc=ou==null?'#8a8a83':ou<=0?'#0b6a0b':(pct!=null&&pct<=5)?'#d08a00':'#b42323',tc=x.db>21?'#b42323':x.db>7?'#d08a00':'#0b6a0b';
  const mx=Math.max(hS||0,hA||0,1)*1.1;
  return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0">
  <div style="border:2px solid ${tc};border-radius:8px;padding:8px 12px;background:#fff"><div style="font-size:11px;font-weight:800;letter-spacing:.5px;color:${tc}">KPI 1 · TIMELINE</div>
   <div style="display:flex;gap:16px;align-items:baseline;flex-wrap:wrap;margin:2px 0"><div><span class="small">Should be at</span><br><b style="font-size:20px">${Math.round(e)}</b> <span class="small">missions · ${x.plph}</span></div><div><span class="small">Is at</span><br><b style="font-size:20px;color:${tc}">${a}</b> <span class="small">missions · ${x.ph}</span></div><div><span class="small">Gap</span><br><b style="font-size:20px;color:${tc}">${x.db} days</b> <span class="small">(${mb} missions)</span></div></div>
   <div style="position:relative;height:14px;background:#eceae4;border-radius:7px;margin-top:4px"><div style="position:absolute;left:0;top:0;height:14px;width:${Math.min(100,100*a/TOT)}%;background:${tc};border-radius:7px"></div><div style="position:absolute;top:-3px;left:calc(${Math.min(100,100*e/TOT)}% - 1px);width:3px;height:20px;background:#0f2742"></div></div>
   <div class="small" style="display:flex;justify-content:space-between;margin-top:2px"><span>0</span><span>▮ navy = where the plan says today · bar = actual</span><span>${TOT} missions</span></div></div>
  <div style="border:2px solid ${hc};border-radius:8px;padding:8px 12px;background:#fff"><div style="font-size:11px;font-weight:800;letter-spacing:.5px;color:${hc}">KPI 2 · FLIGHT HOURS</div>
   ${hS==null?'<div class="small">No hours data yet.</div>':`<div style="display:flex;gap:16px;align-items:baseline;flex-wrap:wrap;margin:2px 0"><div><span class="small">Should have (standard for ${a} missions)</span><br><b style="font-size:20px">${f1(hS)} h</b></div><div><span class="small">Has flown</span><br><b style="font-size:20px;color:${hc}">${f1(hA)} h</b></div><div><span class="small">${ou>0?'Over':'Under'}</span><br><b style="font-size:20px;color:${hc}">${ou>0?'+':''}${f1(ou)} h</b> <span class="small">(${pct>0?'+':''}${Math.round(pct)}%)</span></div></div>
   <div style="font-size:11px;margin-top:4px"><div style="display:flex;align-items:center;gap:6px"><span style="width:60px">Standard</span><div style="height:10px;width:${100*hS/mx}%;max-width:75%;background:#0f2742;border-radius:3px"></div></div><div style="display:flex;align-items:center;gap:6px;margin-top:2px"><span style="width:60px">Flown</span><div style="height:10px;width:${100*hA/mx}%;max-width:75%;background:${hc};border-radius:3px"></div></div></div>`}</div></div>
  <div style="background:#0f2742;color:#fff;border-radius:6px;padding:5px 10px;font-size:12.5px;font-weight:700;margin-bottom:6px">Fly every mission exactly as outlined in the plan: the planned syllabus mission, at the planned block time. No add-ons, no extra time. ${pct!=null&&pct>5?'Over-flying hours costs money and does not move the student forward.':''}</div>`}
 function weekPanel(x){const L=x.lwl||[],fl=L.filter(q=>q[3]==='completed').length,nf=L.filter(q=>q[3]!=='completed'&&q[3]!=='upcoming');
  const why=q=>q[3]==='cancelled'?`cancelled: ${q[4]||'no reason'} <span style="color:#6b6b66">(${own(q[4])})</span>`:q[3]==='incomplete'?'incomplete, no flight time logged':q[3]==='no result'?'not closed out in ETA yet':q[3];
  const tc=x.db>21?'#b42323':x.db>7?'#d08a00':'#0b6a0b',p=x.perf||{},hp=x.hStd>0?100*x.hOU/x.hStd:null,over=hp!=null&&hp>5,add=Math.max(0,x.wkBid-x.n7);
  const PR=[];if(x.db>7)PR.push(`<span style="background:${tc};color:#fff;padding:3px 10px;border-radius:5px;font-weight:800">TIMELINE: ${x.db} days behind, complete ${Math.ceil(x.goal)} missions this week</span>`);
  if(over)PR.push(`<span style="background:#b42323;color:#fff;padding:3px 10px;border-radius:5px;font-weight:800">FLIGHT HOURS: +${f1(x.hOU)} h (${Math.round(hp)}%) over. Fly each mission exactly as planned</span>`);
  if(!PR.length)PR.push(`<span style="background:#0b6a0b;color:#fff;padding:3px 10px;border-radius:5px;font-weight:800">ON TRACK: keep flying the plan</span>`);
  const F=[];if(x.req7<x.wkBid)F.push('get more missions on the schedule');if(nf.some(q=>own(q[4])==='IP'))F.push('IP availability');if(nf.some(q=>own(q[4])==='student'))F.push('student readiness and attendance');
  if(p.siu!=null&&p.siu<85)F.push('complete missions first time (grades)');if(p.chk&&p.chk.some(c=>!c.pass))F.push('stage re-check');if(over)F.push('block time: no extra time in the air');
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">${PR.join('')}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:6px">
   <div style="border:1px solid var(--ring);border-radius:8px;padding:8px 12px;background:#fbfbf9"><div style="font-size:11px;font-weight:800;letter-spacing:.5px;color:#6b6b66">LAST WEEK · ${dl(B.w1[0])} TO ${dl(B.w1[1])}</div>
    <div style="display:flex;gap:18px;margin:4px 0 6px;flex-wrap:wrap"><div><span class="small">Scheduled</span><br><b style="font-size:20px">${L.length}</b></div><div><span class="small">Flown</span><br><b style="font-size:20px;color:#0b6a0b">${fl}</b></div><div><span class="small">Not flown</span><br><b style="font-size:20px;color:${nf.length?'#b42323':'#0b6a0b'}">${nf.length}</b></div><div><span class="small">New missions passed</span><br><b style="font-size:20px;color:${col(x.score)}">${x.done}</b><span class="small"> of ${f1(x.goal)}</span></div></div>
    ${nf.length?`<div style="font-size:12px;line-height:1.5"><b>Why not flown:</b><br>${nf.map(q=>`• ${dw(q[0])} ${q[1]} ${q[2]}: ${why(q)}`).join('<br>')}</div>`:L.length?'<div class="small" style="color:#0b6a0b">Everything scheduled was flown.</div>':'<div class="small" style="color:#b42323"><b>Nothing was scheduled last week.</b></div>'}
    ${x.u7||x.i7?`<div class="small" style="margin-top:4px;color:#b06a00"><b>Flown but not passed:</b> ${x.u7?x.u7+' unsat':''}${x.u7&&x.i7?', ':''}${x.i7?x.i7+' incomplete':''}${x.up7.length?' ('+x.up7.join(', ')+')':''}. These need to be flown again.</div>`:''}
    ${x.req7<x.wkBid?`<div class="small" style="margin-top:4px;color:#b42323"><b>Not enough bid:</b> ${x.req7} requested, ${x.wkBid} needed.</div>`:''}</div>
   <div style="border:2px solid #0f2742;border-radius:8px;padding:8px 12px;background:#fff"><div style="font-size:11px;font-weight:800;letter-spacing:.5px;color:#0f2742">NEXT WEEK PLAN</div>
    <div style="display:flex;gap:18px;margin:4px 0 6px;flex-wrap:wrap"><div><span class="small">Missions to complete</span><br><b style="font-size:20px;color:#0f2742">${Math.ceil(x.goal)}</b></div><div><span class="small">Bid</span><br><b style="font-size:20px">${x.wkBid}</b></div><div><span class="small">Booked</span><br><b style="font-size:20px;color:${x.n7?'#0b6a0b':'#b42323'}">${x.n7}</b></div><div><span class="small">Still to add</span><br><b style="font-size:20px;color:${add?'#b42323':'#0b6a0b'}">${add}</b></div></div>
    ${(x.bs&&x.bs.length)||(x.snap&&x.snap.length)?`<div style="font-size:12px;line-height:1.5;margin-bottom:4px;background:#fff8e6;border:1px solid #f0d9a0;border-radius:6px;padding:4px 8px"><b>On Ryan's bid sheet:</b><br>${(x.snap||[]).map(q=>`• ${dw(q[0])} ${q[5]} ${q[4]} · IP ${q[2].split(',')[0]} · ${q[3]} <i>(${q[1].toLowerCase()})</i>`).join('<br>')}${(x.snap||[]).length&&(x.bs||[]).length?'<br>':''}${(x.bs||[]).map(q=>`• ${dw(q[0])} Solo ${q[2]}${q[3]?' · ramp-out '+q[3]:''} · IP ${q[4].split(',')[0]} <i>(${q[5]})</i>`).join('<br>')}</div>`:''}
    <div style="font-size:12px;line-height:1.5">${(x.n7l||[]).length?'<b>Booked:</b><br>'+x.n7l.map(q=>`• ${dw(q[0])} ${q[1]} ${q[2]}${q[3]!=='Scheduled'?' <i>('+q[3].toLowerCase()+')</i>':''}`).join('<br>'):'<b style="color:#b42323">Nothing booked yet: bid now.</b>'}</div>
    <div style="margin-top:6px;background:#eef2f8;border-radius:6px;padding:5px 8px;font-size:12px"><b>Focus:</b> ${['fly every booked mission as planned',...F].join(' · ')}.</div></div></div>`}
 function stuDetail(x,i){const u=URG(x),g=GR(x.perf&&x.perf.tot),p=x.perf||{},add=Math.max(0,x.wkBid-x.n7),avg4=x.wk4.reduce((s,v)=>s+v,0)/4,P=[],A=[];
  P.push(`<b>Timeline.</b> ${x.db} days behind plan (${x.mb} missions). Needs <b>${f1(x.goal)}</b> missions a week to graduate on time (${f1(x.g280)} to stay within 280 days). Average over the last 4 weeks: <b>${f1(avg4)}</b> a week${avg4<x.goal?`, <b style="color:#b42323">${f1(x.goal-avg4)} short every week</b>`:', on pace'}.`);
  const cx=x.why.reduce((s,q)=>s+q[1],0);
  P.push(`<b>Last week.</b> Completed <b>${x.done} of ${f1(x.goal)}</b>. ${x.req7} activities requested (${x.wkBid} needed), ${x.sch7} scheduled${cx?`, ${cx} cancelled (${x.why.map(([c,n])=>`${c}${n>1?' ×'+n:''}, ${own(c)}`).join('; ')})`:''}${x.i7||x.u7?`, ${x.i7} incomplete and ${x.u7} unsat${x.up7.length?' ('+x.up7.join(', ')+')':''}`:''}.`);
  if(p.siu!=null)P.push(`<b>Grades.</b> ${p.S} S, ${p.I} incomplete, ${p.U} unsat: <b style="color:${p.siu<85?'#b42323':'#0b6a0b'}">${Math.round(p.siu)}% S</b>.${p.rep&&p.rep.length?' Repeated missions: '+p.rep.map(([m,c])=>m+' ×'+c).join(', ')+'.':''}${p.u30>=2?` ${p.u30} unsats in the last 30 days.`:''}`);
  if(p.chkAll&&p.chkAll.length)P.push(`<b>Stage checks.</b> `+p.chkAll.map(c=>`${c.m.replace('-StgFlt',' flight').replace('-StgOrl',' oral')}: ${c.first==='S'?'<span style="color:#0b6a0b">passed first time</span>':`<span style="color:#b42323">${c.att} attempts${c.pass?', passed':', not yet passed'}</span>`}`).join(' · ')+'.');
  if(p.hP&&Object.keys(p.hP).length)P.push(`<b>Hours by phase.</b> `+Object.entries(p.hP).map(([k,v])=>`Phase ${['','I','II','III','IV'][+k]}: ${f1(v.act)} h vs ${f1(v.std)} standard <b style="color:${v.ou>1?'#b42323':'#0b6a0b'}">(${v.ou>=0?'+':''}${f1(v.ou)} h)</b>`).join(' · ')+'.');
  if(p.cx)P.push(`<b>Attendance.</b> ${p.cx} cancellations caused by the student${p.cxr&&p.cxr.length?' ('+p.cxr.map(([a,b])=>a+' '+b).join(', ')+')':''}.`);
  A.push(`<b>Fly each booked mission as planned</b> (planned mission, planned block time).`);
  A.push(`Complete <b>${Math.ceil(x.goal)}</b> missions this week (about ${f1(x.goal/6)} a flying day). Bid ${x.wkBid}; ${x.n7} booked${add?`, <b>add ${add}</b>`:''}. ${dl(B.next)}: ${x.next.length?x.next.map(n=>n[0]+' '+n[1]).join(', '):'<b style="color:#b42323">nothing booked</b>'}.`);
  if(p.chk&&p.chk.some(c=>!c.pass))A.push('Get the stage re-check booked and fly a mock check first.');else if(p.chk&&p.chk.length)A.push('Fly a mock stage check before recommending the next stage check.');
  if(p.siu!=null&&p.siu<85)A.push(`Brief each mission in detail and set clear completion standards${p.rep&&p.rep.length?'; finish '+p.rep.slice(0,2).map(([m])=>m).join(' and ')+' without another repeat':''}.`);
  if(p.hp!=null&&p.hp>10)A.push(`Cut hours: ${f1(p.hp)}% over standard. Fly to the planned block time.`);
  if(p.cx>=3)A.push('Confirm the student is ready and well the day before each mission.');
  return `<div style="border:2px solid ${u[1]};border-radius:12px;margin:0 0 22px;background:#fff;page-break-inside:avoid;overflow:hidden;box-shadow:0 2px 6px rgba(15,39,66,.12)">
   <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;background:${u[1]};color:#fff;padding:10px 16px">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="background:#fff;color:${u[1]};font-size:12px;font-weight:800;padding:3px 10px;border-radius:5px">${i+1} · ${u[0]}</span><span style="font-size:22px;font-weight:800;letter-spacing:.2px">${x.n}</span><span style="font-size:13px;opacity:.95"><b>${x.c}</b> · ${x.ph} · <b>${x.db} days behind</b></span></div>
    <div style="display:flex;align-items:center;gap:8px;background:#fff;border-radius:20px;padding:3px 10px 3px 3px"><span style="display:inline-flex;width:28px;height:28px;border-radius:50%;background:${g[2]};color:#fff;font-weight:800;align-items:center;justify-content:center">${g[0]}</span><span style="font-size:12px;color:#0f2742;font-weight:650">${g[1]}${x.perf&&x.perf.tot!=null?' · '+Math.round(x.perf.tot)+'/100':''}</span></div></div>
   <div style="padding:10px 14px">
   ${kpiStrip(x)}
   ${weekPanel(x)}
   <div style="display:grid;grid-template-columns:260px 1fr;gap:14px;margin-top:6px"><div>${spark(x)}<div style="margin-top:6px">${chips(x)}</div></div>
   <div style="font-size:12.8px;line-height:1.5">${P.map(t=>`<div style="margin-bottom:3px">${t}</div>`).join('')}
    <div style="background:#eef2f8;border-radius:6px;padding:6px 10px;margin-top:6px"><b style="color:#0f2742">This week's focus</b><ol style="margin:2px 0 0;padding-left:18px">${A.map(a=>`<li>${a}</li>`).join('')}</ol></div></div></div></div></div>`}

 function trendSvg(m){if(!m||!m.trend)return '';const T=m.trend.filter(p=>p[1]!=null);if(T.length<2)return '';const W=260,H=70,v=T.map(p=>p[1]),lo=Math.min(...v)-3,hi=Math.max(...v)+3,X=i=>10+i*(W-60)/(T.length-1),Y=y=>8+(H-26)*(1-(y-lo)/(hi-lo));
  const d=v[v.length-1]-v[0],c=d>0.5?'#9fe3a6':d<-0.5?'#ffb3a7':'#ffd27a',arrow=d>0.5?'▲':d<-0.5?'▼':'►',word=d>0.5?'Improving':d<-0.5?'Declining':'Flat';
  const pts=T.map((p,i)=>`${X(i)},${Y(p[1])}`).join(' ');
  return `<div style="text-align:center"><div style="font-size:11px;opacity:.75">PERFORMANCE · LAST 7 DAYS</div><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>${T.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p[1])}" r="${i===T.length-1?4.5:2.5}" fill="${c}"/>`).join('')}<text x="${X(0)}" y="${H-4}" font-size="10" fill="#cfd8e3">${dl(T[0][0])}</text><text x="${X(T.length-1)}" y="${H-4}" font-size="10" fill="#cfd8e3" text-anchor="end">${dl(T[T.length-1][0])}</text><text x="${W-2}" y="${Y(v[v.length-1])+4}" font-size="13" font-weight="800" fill="${c}" text-anchor="end">${Math.round(v[v.length-1])}</text></svg><div style="font-size:13px;font-weight:800;color:${c}">${arrow} ${word} ${d>=0?'+':''}${d.toFixed(1)} pts</div></div>`}
 const MTGT={tl:'Students on plan (0 days behind)',hrs:'At or under standard hours',stg:'80%+ pass stage checks first time',out:'90%+ of missions graded S',exe:'85%+ of scheduled activities flown',cnx:'1% or fewer IP-caused cancellations'};
 function perfBlock(ip,m){if(!m||m.tot==null)return '<p class="small">Not scored yet: new on Cathay or not enough data.</p>';
  const WT=D.ipm.wt,have=MK.filter(k=>m.sc[k]!=null),wsum=have.reduce((s,k)=>s+WT[k],0),pts=k=>m.sc[k]*WT[k]/wsum,mx=k=>100*WT[k]/wsum,lost=k=>mx(k)-pts(k);
  const ord=have.slice().sort((a,b)=>lost(b)-lost(a)),tot=Math.round(m.tot),lvl=tot>=75?['Strong','#0b6a0b']:tot>=60?['Good','#3f8f3f']:tot>=45?['Needs work','#d08a00']:['Needs significant work','#b42323'];
  const T=(m.trend||[]).filter(p=>p[1]!=null),dT=T.length>1?T[T.length-1][1]-T[0][1]:0;
  const R=2*Math.PI*52,arc=R*tot/100;
  const gauge=`<svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="52" fill="none" stroke="#eceae4" stroke-width="16"/><circle cx="75" cy="75" r="52" fill="none" stroke="${lvl[1]}" stroke-width="16" stroke-dasharray="${arc} ${R}" transform="rotate(-90 75 75)" stroke-linecap="round"/><text x="75" y="80" text-anchor="middle" font-size="36" font-weight="800" fill="${lvl[1]}">${tot}</text><text x="75" y="100" text-anchor="middle" font-size="11" fill="#6b6b66">out of 100</text></svg>`;
  const top2=ord.filter(k=>lost(k)>=2).slice(0,2);
  const bar=k=>{const e=pts(k),l=lost(k),M=mx(k);return `<div style="display:grid;grid-template-columns:150px 1fr 120px;gap:10px;align-items:center;margin:5px 0"><div style="font-size:12.5px;font-weight:700">${MLB[k]} <span class="small" style="font-weight:500">(${WT[k]}%)</span></div>
    <div style="position:relative;height:18px;width:${Math.max(25,4*M)}%;background:#f1f0ec;border-radius:4px;overflow:hidden"><div style="position:absolute;left:0;top:0;height:18px;width:${100*e/M}%;background:${scol(m.sc[k])}"></div><div style="position:absolute;left:${100*e/M}%;top:0;height:18px;width:${100*l/M}%;background:repeating-linear-gradient(45deg,#f6d4d4,#f6d4d4 4px,#fbeaea 4px,#fbeaea 8px)"></div></div>
    <div style="font-size:12px"><b style="color:${scol(m.sc[k])}">${f1(e)}</b> of ${f1(M)} pts${l>=2?` · <b style="color:#b42323">−${f1(l)}</b>`:''}</div></div>`};
  const card=(k,i)=>{const v=m.sc[k];return `<div style="border:1px solid var(--ring);border-left:6px solid ${scol(v)};border-radius:8px;padding:8px 12px;background:#fff">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:14px">${i+1}. ${MLB[k]}</b><span style="font-size:22px;font-weight:800;color:${scol(v)}">${v==null?'n/a':Math.round(v)}<span style="font-size:11px;color:#6b6b66">/100</span></span></div>
    <div style="height:8px;background:#eceae4;border-radius:4px;margin:4px 0"><div style="height:8px;width:${v||0}%;background:${scol(v)};border-radius:4px"></div></div>
    <div style="font-size:12px;line-height:1.45"><b>Now:</b> ${metricLine(m,k)}<br><b>Target:</b> ${MTGT[k]}.<br>${v!=null&&v<70?`<b style="color:#b42323">Do this:</b> ${MDO[k]}`:'<span style="color:#0b6a0b"><b>Good.</b> Keep it up.</span>'}</div></div>`};
  return `<div style="display:grid;grid-template-columns:170px 1fr;gap:16px;align-items:center;border:2px solid #0f2742;border-radius:10px;padding:12px 16px;background:#fff">
   <div style="text-align:center">${gauge}<div style="font-weight:800;color:${lvl[1]}">${lvl[0]}</div><div class="small" style="color:${dT>0.5?'#0b6a0b':dT<-0.5?'#b42323':'#b06a00'};font-weight:700">${dT>0.5?'▲ improving':dT<-0.5?'▼ declining':'► flat'} ${dT>=0?'+':''}${dT.toFixed(1)} this week</div></div>
   <div><div style="font-weight:800;font-size:14px;margin-bottom:2px">Where your points come from</div><div class="small" style="margin-bottom:4px">Coloured = points earned · striped red = points lost. The longest red stripes are where you can gain the most.</div>${have.map(bar).join('')}
    ${top2.length?`<div style="margin-top:8px;background:#fdf1f1;border:1px solid #f0c4c4;border-radius:8px;padding:8px 12px;font-size:13px"><b style="color:#b42323">Focus to improve your score:</b> ${top2.map(k=>`<b>${MLB[k]}</b> (up to +${Math.round(lost(k))} points): ${MDO[k]}`).join(' ')}</div>`:''}</div></div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:10px;margin-top:10px">${ord.map(card).join('')}</div>`}
 function report(ip){RCH.forEach(c=>c.destroy());RCH=[];const m=IPM[ip.k],rk=RANKED.findIndex(i=>i.k===ip.k)+1,st=ip.stu.slice().sort((a,b)=>URG(b)[2]-URG(a)[2]||b.db-a.db);
  const sch=st.reduce((s,x)=>s+x.sch7,0),done=st.reduce((s,x)=>s+x.done,0),own2={};st.forEach(x=>x.why.forEach(([c,n])=>{const o=own(c);own2[o]=(own2[o]||0)+n}));const inc=st.reduce((s,x)=>s+x.i7+x.u7,0),cxT=Object.values(own2).reduce((s,v)=>s+v,0);
  const weak=m&&m.tot!=null?MK.filter(k=>m.sc[k]!=null).sort((a,b)=>m.sc[a]-m.sc[b]):[];
  const urg=st.filter(x=>URG(x)[0]==='URGENT');
  const PR=[`<b>Our two key KPIs are timeline and flight hours.</b> Fly every mission exactly as outlined in the plan: the planned syllabus mission at the planned block time. That moves students forward on the timeline without adding hours.`,`<b>Execute the schedule.</b> Fly every mission booked for your students. ${ip.nextN} activities are booked for ${dw(B.next)}; the week's goal is <b>${Math.ceil(ip.goal)} missions</b> (last week ${ip.done}, ${ip.score}% of goal). Following the plan is paramount.`];
  if(urg.length)PR.push(`<b>Urgent students:</b> ${urg.map(x=>`${x.n} (${x.db} days behind, complete ${Math.ceil(x.goal)})`).join('; ')}. They go first every day.`);
  weak.slice(0,2).filter(k=>m.sc[k]<70).forEach(k=>PR.push(`<b>${MLB[k]} (score ${Math.round(m.sc[k])}):</b> ${MDO[k]}`));
  const cyc=['tl','hrs','stg','out','exe','cnx'];
  return `<div class="card" style="border:2px solid #0f2742;padding:0;overflow:hidden">
  <div style="background:#0f2742;color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
   <div><div style="font-size:12px;opacity:.75;letter-spacing:.5px">INSTRUCTOR REPORT · WEEK OF ${dl(B.next).toUpperCase()}</div><div style="font-size:24px;font-weight:800">${ip.n}</div><div style="font-size:13px;opacity:.9">${ip.cls.join(' · ')} · ${st.length} primary students · data to ${dl(B.asOf)}</div>${(()=>{const a=(D.ipoff&&D.ipoff.ips[ip.k]);if(!a)return '';const offs=D.ipoff.days.map((d,i)=>a.cal[i]?dw(d)+(a.cal[i]==='OFF'?'':' ('+a.cal[i]+')'):null).filter(Boolean).slice(0,6);return `<div style="font-size:12.5px;opacity:.9;margin-top:3px">Days off: <b>${a.off||'not listed'}</b>${offs.length?' · Off next 10 days: '+offs.join(', '):' · Working the next 10 days'}</div>`})()}</div>
   <div style="display:flex;gap:18px;align-items:center">
    ${trendSvg(m)}
    <div style="text-align:center"><div style="font-size:11px;opacity:.75">PERFORMANCE SCORE</div><div style="font-size:40px;font-weight:800;line-height:1;color:${m&&m.tot!=null?(m.tot>=70?'#9fe3a6':m.tot>=50?'#ffd27a':'#ffb3a7'):'#fff'}">${m&&m.tot!=null?Math.round(m.tot):'–'}</div><div style="font-size:11px;opacity:.75">out of 100</div></div>
    <div style="text-align:center"><div style="font-size:11px;opacity:.75">LAST WEEK</div><div style="font-size:40px;font-weight:800;line-height:1;color:${ip.score>=90?'#9fe3a6':ip.score>=60?'#ffd27a':'#ffb3a7'}">${ip.score}%</div><div style="font-size:11px;opacity:.75">${ip.done} of ${Math.round(ip.goal)} missions</div></div></div></div>
  <div style="padding:14px 18px">
   <div style="border:2px solid #b42323;background:#fdf6f6;border-radius:8px;padding:10px 14px"><div style="font-weight:800;color:#b42323;font-size:15px">This week's priorities</div><ol style="margin:4px 0 0;padding-left:20px;line-height:1.6;font-size:13.5px">${PR.map(p=>`<li>${p}</li>`).join('')}</ol></div>
   <h4 style="margin:16px 0 6px;font-size:17px">Your students: what to do with each one this week</h4><p class="small" style="margin:0 0 8px">Most urgent first. Urgency comes from days behind, the student's performance grade and last week's result.</p>
   ${st.map(stuDetail).join('')}
   <h4 style="margin:20px 0 8px;border-top:2px solid #0f2742;padding-top:10px;font-size:17px">Your overall performance</h4>
   ${perfBlock(ip,m)}
   <div class="grid g2" style="margin-top:14px">
    <div><h5 style="margin:0 0 4px">Last week: what happened to your students' schedule</h5><p class="small" style="margin:0 0 6px">${sch} activities scheduled: ${done} new missions completed, ${cxT} cancelled, ${inc} incomplete or unsat.</p><div style="height:240px"><canvas id="rpX"></canvas></div></div>
    <div><h5 style="margin:0 0 4px">Missions completed each week by your students</h5><p class="small" style="margin:0 0 6px">Stacked by student. Dashed line = weekly goal. Last bar = this week's target.</p><div style="height:240px"><canvas id="rpW"></canvas></div></div></div>
  </div></div>`}
 function drawReport(ip){const m=IPM[ip.k],st=ip.stu.slice().sort((a,b)=>URG(b)[2]-URG(a)[2]||b.db-a.db);
  if(m&&m.tot!=null&&$('#rpM'))RCH.push(new Chart($('#rpM'),{type:'bar',data:{labels:MK.map(k=>MLB[k]),datasets:[{label:ip.n,data:MK.map(k=>m.sc[k]),backgroundColor:MK.map(k=>scol(m.sc[k])),borderRadius:3}]},options:{indexAxis:'y',maintainAspectRatio:false,plugins:{legend:{display:false,position:'bottom',labels:{boxWidth:10}}},scales:{x:{min:0,max:100},y:{grid:{display:false}}}}}));
  const PAL=['#1d5aa3','#b2481c','#0f7a54','#6250d6','#d08a00'];
  RCH.push(new Chart($('#rpW'),{type:'bar',data:{labels:['3 wk ago','2 wk ago','1 wk ago','Last wk','This wk target'],datasets:[...st.map((x,i)=>({label:x.n.split(',')[0],data:[...x.wk4,null],backgroundColor:PAL[i%5],stack:'s'})),...st.map((x,i)=>({label:x.n.split(',')[0]+' target',data:[null,null,null,null,Math.ceil(x.goal)],backgroundColor:PAL[i%5]+'55',borderColor:PAL[i%5],borderWidth:1,stack:'s'})),{type:'line',label:'Weekly goal',data:Array(5).fill(Math.round(ip.goal)),borderColor:'#0f2742',borderDash:[6,4],pointRadius:0,borderWidth:2,stack:'g'}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,filter:l=>!l.text.endsWith('target')}}},scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,title:{display:true,text:'missions'}}}}}));
  const own2={};st.forEach(x=>x.why.forEach(([c,n])=>{const o=own(c);own2[o]=(own2[o]||0)+n}));const done=st.reduce((s,x)=>s+x.done,0),inc=st.reduce((s,x)=>s+x.i7+x.u7,0);
  const OC={weather:'#5ba3d9',IP:'#e6b422',student:'#d03b3b',scheduling:'#f08c2e',maintenance:'#6250d6',swap:'#cfcbc0',safety:'#1baf7a','knock-on':'#a68b5b'};
  const lab=['Completed (new missions)',...Object.keys(own2).map(k=>'Cancelled: '+k),'Incomplete / unsat'],val=[done,...Object.values(own2),inc],cl=['#0b6a0b',...Object.keys(own2).map(k=>OC[k]||'#999'),'#8a8a83'];
  RCH.push(new Chart($('#rpX'),{type:'doughnut',data:{labels:lab,datasets:[{data:val,backgroundColor:cl}]},options:{maintainAspectRatio:false,cutout:'55%',plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10,font:{size:11}}}}}}));}
 function cards(){
  if(!sel)sel=S[0].k;const ip=S.find(i=>i.k===sel)||S[0],ix=S.indexOf(ip);
  $('#ibF').innerHTML=`<button class="sotab" id="ibPrev">◀ Previous IP</button><button class="sotab" id="ibNext">Next IP ▶</button><button class="sotab on" onclick="ibShot('copy')">Copy report as image</button><button class="sotab" onclick="ibShot('save')">Save image</button><span class="small" id="ibShotMsg" style="align-self:center"></span>`;
  $('#ibSel').innerHTML=S.map(x=>`<option value="${x.k}"${x.k===ip.k?' selected':''}>${x.n} (#${S.indexOf(x)+1} priority)</option>`).join('');
  $('#ibSel').onchange=e=>{sel=e.target.value;cards()};
  $('#ibPrev').onclick=()=>{sel=S[(ix-1+S.length)%S.length].k;cards()};$('#ibNext').onclick=()=>{sel=S[(ix+1)%S.length].k;cards()};
  $('#ibCards').innerHTML=report(ip);drawReport(ip);
 }

 window.ibShot=async function(mode){const el=document.querySelector('#ibCards > .card');if(!el||!window.html2canvas)return;const st=$('#ibShotMsg');st.textContent='Creating image…';
  try{const cv=await html2canvas(el,{scale:1.5,backgroundColor:'#ffffff',useCORS:true,logging:false});
   const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const ip=(S.find(i=>i.k===sel)||S[0]).n.replace(/[^A-Za-z]+/g,'_');
   if(mode==='save'){let ok=false;try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:`Instructor_report_${ip}.png`,data:blob});ok=true}}catch(e){}
    if(!ok){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`Instructor_report_${ip}.png`;document.body.appendChild(a);a.click();a.remove()}st.textContent='Image saved.';return}
   let copied=false;try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);copied=true}catch(e){}
   const url=URL.createObjectURL(blob);const m=document.createElement('div');m.id='ibShotModal';m.style.cssText='position:fixed;inset:0;background:rgba(15,39,66,.7);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:30px';
   m.innerHTML=`<div style="background:#fff;border-radius:10px;padding:14px;max-width:1100px;width:95%"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px"><b style="font-size:15px">${copied?'Copied to the clipboard. Paste it into your email (Ctrl+V).':'Right-click the image and choose "Copy image", then paste it into your email.'}</b><button class="sotab on" id="ibShotClose">Close</button></div><img src="${url}" style="width:100%;border:1px solid #ddd"></div>`;
   document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.id==='ibShotClose'){m.remove();URL.revokeObjectURL(url)}};st.textContent=copied?'Copied.':'';
  }catch(e){st.textContent='Could not create the image: '+(e.message||e)}};
 window.ibOpen=k=>{sel=k;cards();document.getElementById('ibSel').scrollIntoView({behavior:'smooth'})};

 (function(){const PRI=x=>{let u=0,h=0;x.stu.forEach(s=>{const g=URG(s)[0];if(g==='URGENT')u++;else if(g==='HIGH')h++});return {u,h,need:x.stu.reduce((s,y)=>s+Math.ceil(y.goal),0),short:x.stu.reduce((s,y)=>s+Math.max(0,y.goal-y.done),0),v:u*100+h*30+x.stu.reduce((s,y)=>s+Math.ceil(y.goal),0)}};
  S.forEach(x=>x.pri=PRI(x));S.sort((a,b)=>b.pri.v-a.pri.v);const L=S;const mx=Math.max(...L.map(x=>Math.max(x.goal,x.done,x.prev)))*1.08;const pc=v=>100*v/mx;
  const row=x=>{const d=x.done-x.prev,arr=d>0?['▲','#0b6a0b','up '+d]:d<0?['▼','#b42323','down '+(-d)]:['►','#b06a00','same'],c=col(x.score),ps=IPM[x.k]&&IPM[x.k].tot!=null?Math.round(IPM[x.k].tot):null;
   return `<div onclick="ibOpen('${x.k}')" style="display:grid;grid-template-columns:230px 1fr 92px 120px 64px;gap:10px;align-items:center;padding:5px 0;border-bottom:1px solid #eeece6;cursor:pointer">
    <div><div style="display:flex;gap:6px;align-items:baseline"><span style="font-size:15px;font-weight:800;color:${x.pri.u?'#b42323':x.pri.h?'#e07a1f':'#6b6b66'}">#${L.indexOf(x)+1}</span><b>${x.n}</b></div><div class="small">${x.cls.join(' · ')} · ${x.stu.length} students</div><div style="font-size:11px;font-weight:700;color:${x.pri.u?'#b42323':'#e07a1f'}">${x.pri.u?x.pri.u+' urgent':''}${x.pri.u&&x.pri.h?' · ':''}${x.pri.h?x.pri.h+' high':''}${!x.pri.u&&!x.pri.h?'<span style="color:#0b6a0b">no urgent students</span>':''} · needs ${x.pri.need} this week</div></div>
    <div style="position:relative;height:30px">
     <div title="Week before: ${x.prev}" style="position:absolute;left:0;top:2px;height:8px;width:${pc(x.prev)}%;background:#c9c4b8;border-radius:3px"></div>
     <div title="Last week: ${x.done} of ${f1(x.goal)}" style="position:absolute;left:0;top:12px;height:16px;width:${pc(x.done)}%;background:${c};border-radius:3px;min-width:2px"></div>
     <div title="Weekly goal: ${Math.round(x.goal)}" style="position:absolute;top:-2px;left:calc(${pc(x.goal)}% - 2px);width:4px;height:34px;background:#12a150;border-radius:2px"></div>
     <div style="position:absolute;top:13px;left:calc(${pc(x.goal)}% + 6px);font-size:11px;font-weight:800;color:#12a150">${Math.round(x.goal)}</div></div>
    <div style="text-align:right"><b style="font-size:17px;color:${c}">${x.done}</b><span class="small">/${Math.round(x.goal)}</span><div style="font-size:11px;font-weight:800;color:${c}">${x.score}% of goal</div></div>
    <div style="font-size:12px;font-weight:700;color:${arr[1]}">${arr[0]} ${arr[2]}<div class="small" style="font-weight:500">vs week before (${x.prev})</div></div>
    <div style="text-align:center"><div style="display:inline-block;min-width:40px;padding:3px 6px;border-radius:6px;background:${ps==null?'#f1f0ec':ps>=70?'#e3f3e3':ps>=50?'#fff3d6':'#fbe3e3'};color:${ps==null?'#8a8a83':ps>=70?'#0b6a0b':ps>=50?'#b06a00':'#b42323'};font-weight:800">${ps??'–'}</div></div></div>`};
  $('#ibGraph').innerHTML=`<div style="display:grid;grid-template-columns:230px 1fr 92px 120px 64px;gap:10px;font-size:11px;font-weight:700;color:#6b6b66;text-transform:uppercase;letter-spacing:.3px;padding-bottom:4px;border-bottom:2px solid #0f2742"><div>Priority · IP</div><div>Missions completed last week vs goal</div><div style="text-align:right">Done / goal</div><div>Trend</div><div style="text-align:center">Overall score</div></div>`+L.map(row).join('')+
   `<div style="display:flex;gap:18px;flex-wrap:wrap;font-size:12px;margin-top:8px;color:#4b4b47"><span><span style="display:inline-block;width:22px;height:12px;background:#0b6a0b;border-radius:2px;vertical-align:middle"></span> <span style="display:inline-block;width:22px;height:12px;background:#d08a00;border-radius:2px;vertical-align:middle"></span> <span style="display:inline-block;width:22px;height:12px;background:#b42323;border-radius:2px;vertical-align:middle"></span> Last week (green 90%+ of goal, amber 60 to 89%, red under 60%)</span><span><span style="display:inline-block;width:22px;height:6px;background:#c9c4b8;border-radius:2px;vertical-align:middle"></span> Week before</span><span><span style="display:inline-block;width:4px;height:14px;background:#12a150;vertical-align:middle"></span> Weekly goal for the coming week</span><span>Overall score = IP Performance (0 to 100)</span></div><div class="small" style="margin-top:4px">Order = priority: IPs with the most URGENT students first, then HIGH, then the most missions their students need this week. Focus scheduling and execution from the top down.</div>`;})();
 cards();
 const UA=stuAll.filter(x=>URG(x)[0]==='URGENT').sort((a,b)=>URG(b)[2]-URG(a)[2]||b.db-a.db);
 $('#ibUrg').innerHTML=`<div class="card" style="border:2px solid #b42323"><h3 style="color:#b42323;margin-bottom:4px">Urgent this week: ${UA.length} students</h3><p class="cap">Furthest behind and/or lowest performance. Put them first on the bid sheet every day this week.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:6px">`+UA.map(x=>{const ip=B.ips.find(i=>i.stu.includes(x));const add=Math.max(0,x.wkBid-x.n7);return `<div style="border:1px solid #f0c4c4;background:#fdf3f3;border-radius:8px;padding:6px 10px;font-size:12.5px"><b>${x.n}</b> <span style="color:${CC[x.c]};font-weight:650">${x.c}</span> · IP ${ip?ip.n.split(',')[0]:''}<br><b style="color:#b42323">${x.db} days behind</b> · grade ${GR(x.perf&&x.perf.tot)[0]} · last week ${x.done}/${f1(x.goal)} · <b>complete ${Math.ceil(x.goal)}, bid ${x.wkBid}${add?', add '+add:''}</b></div>`}).join('')+`</div></div>`;
 $('#ibNotes').innerHTML=`<b>Sources.</b> Primary IP: AG student list. Weekly goal: Timeline required pace (missions a week to graduate on plan) and pace for the 280-day limit. Done: new INTG missions graded S in ETA. Booked: requests in the Financial Model schedule (status shown if not yet scheduled). Focus: SP Performance. Execution rate ${r(B.exe*100)}% = completed ÷ scheduled, last 30 days.`;
})();

(function(){const T=D.tm;if(!T)return;const $=s=>document.querySelector(s);
 const r=Math.round,f1=x=>x==null?'–':(Math.round(x*10)/10).toFixed(1),D0=s=>new Date(s+'T00:00:00'),dl=s=>D0(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dw=s=>D0(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
 const CC={CPA30:'#b2481c',CPA29:'#1d5aa3',CPA32:'#0f7a54'},H=T.hdr||{};
 const VC={'Good solo day':'#0b6a0b','Limited solo window':'#d08a00','No solos':'#b42323'};
 const hh=h=>{const m=Math.round(h*60);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
 const addD=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
 const recW=w=>w.verdict==='Good solo day'?`Plan 12 to 14 solos. Fill the rest of the aircraft with duals.`:w.verdict==='Limited solo window'?`Solos only ${w.win.map(([s,e])=>hh(s)+' to '+hh(e)).join(', ')}${w.longest<5?' (one solo per plane)':''}. Move the other solos to duals or SPIC and fly duals outside the window.`:`No solos (${w.issues.map(i=>i[0]).join(', ')}). Do not bid solos: bid dual and SPIC flights for the solo students so they stay current${w.dualh<6?'; duals limited too, so add AATD and briefs':''}.`;
 $('#tmLede').innerHTML=`What to focus on in the bids and the schedule, built from Ryan's bid workbook in SharePoint, the Financial Model schedule, ETA results and the NWS forecast. Results as of ${dl(T.asOf)}.`;
 // ---- message
 const M=[];
 M.push(`<b>Priorities, in this order:</b> (1) get Phase I students through Phase I as fast as possible; (2) schedule the students furthest behind first so they catch up; (3) slow down students who are ahead and give their slots to those behind; (4) plan 12 to 14 solos a day and keep every solo student current (a flight within 96 hours before the solo); (5) put as many missions on the schedule as the aircraft allow.`);
 const wxBad=T.wx.filter(w=>w.verdict!=='Good solo day');
 if(wxBad.length)M.push(`<b>Solos are bid two days out.</b> Today's solo bid is for <b>${dw(addD((T.wxUpd||T.asOf).slice(0,10),2))}</b>. If the forecast is not good enough, do not schedule solos and cancel later: bid duals instead so the day is used and students stay current.`);
 M.push(`<b>Weather:</b><br>`+wxBad.map(w=>`• <b>${dw(w.d)}</b> (${w.verdict.toLowerCase()}): ${recW(w)}`).join('<br>'));
 const nc=T.cur.filter(c=>c.cur==='NOT CURRENT'),dep=T.cur.filter(c=>c.cur!=='Current'&&c.cur!=='NOT CURRENT');
 if(nc.length||dep.length)M.push(`<b>Solo currency:</b> ${nc.length?`${nc.length} booked solo${nc.length>1?'s are':' is'} NOT current: ${nc.map(c=>`${c.n} (${dw(c.d)}, last flight ${c.gap} h before)`).join('; ')}. Book a dual or SPIC within 96 hours before, or move the solo. `:''}${dep.length?`${dep.length} depend on an earlier booked flight flying: ${dep.map(c=>c.n).join(', ')}.`:''}`);
 const p1n=T.p1.filter(x=>!x.next.length);M.push(`<b>Phase I:</b> ${T.p1.length} students in ground school or Phase I. ${p1n.length?`<b style="color:#b42323">${p1n.length} have nothing booked</b> in the next days: ${p1n.slice(0,8).map(x=>x.n).join(', ')}${p1n.length>8?'…':''}. `:'All have something booked. '}Aim for every Phase I student to fly daily.`);
 const bn=T.behind.filter(x=>!x.next.length);M.push(`<b>Furthest behind:</b> ${T.behind.slice(0,5).map(x=>`${x.n} (${x.db} d)`).join(', ')}. ${bn.length?`<b style="color:#b42323">Nothing booked for ${bn.map(x=>x.n).join(', ')}</b>: bid them first.`:'All have bookings; make sure they fly.'}`);
 if(T.ahead.length)M.push(`<b>Ahead of plan:</b> ${T.ahead.map(x=>`${x.n} (${-x.db} d ahead)`).join(', ')}. Hold them to plan pace and give the extra slots to students behind.`);
 if(H.planes){const free=(H.byHour||[]).filter(([h,n])=>h>=7&&h<=10).map(([h,n])=>[h,H.planes-n]).filter(([h,n])=>n>=4);M.push(`<b>Aircraft:</b> Ryan's latest IP bid sheet (${dw(H.date)}) bids <b>${H.planes} planes</b> (cap ${H.cap}) for ${H.sorties} sorties, ${H.solos} of them solos. Peak use is in the afternoon${free.length?`; mornings have spare aircraft (${free.map(([h,n])=>hh(h)+' '+n+' free').join(', ')}). Move duals and solo ramp-outs earlier to add missions`:''}.`)}
 M.push(`<b>Every day:</b> fly every booked mission as planned (planned mission, planned block time), and when a slot is lost to weather or maintenance, fill it with the next mission for a student who is behind.`);
 $('#tmMsg').innerHTML='<ol style="margin:0;padding-left:20px">'+M.map(m=>`<li style="margin-bottom:6px">${m}</li>`).join('')+'</ol>';

 // ---- IP availability in priority order
 const IO=D.ipoff||{days:[],ips:{}},IOD=IO.days,BI=IOD.indexOf(addD((T.wxUpd||T.asOf).slice(0,10),2));
 const stC={'':['#e9f6ec','#0b6a0b','On'],'OFF':['#e4e2dc','#55554f','Off'],'PTO':['#fbe3e3','#b42323','PTO'],'LEFT':['#2b2b28','#fff','Left']};
 const IPL=(D.ipb&&D.ipb.ips)||[];
 const ioFocus=(x,a)=>{const c=a.cal,offD=i=>c[i]!=='';const n=x.stu.length,u=x.pri?x.pri.u:0;
  if(c.includes('LEFT'))return `<b style="color:#b42323">Leaving AeroGuard${c[0]==='LEFT'?'':' after '+dw(IOD[c.indexOf('LEFT')-1])}: reassign ${n} students to a new primary IP now</b>`;
  const off3=[0,1,2].filter(offD).map(i=>dw(IOD[i]));const pto=a.pto.filter(p=>p.note!==undefined);
  let t=off3.length?`<b style="color:#b06a00">Off ${off3.join(', ')}</b>: book ${u?'urgent ':''}students with a cover or secondary IP on those days.`:(u?`<b style="color:#0b6a0b">Working the next 3 days: schedule first</b> (${u} urgent student${u>1?'s':''}).`:'Working the next 3 days: keep every student booked.');
  const longP=a.pto.filter(p=>(new Date(p.e)-new Date(p.s))/864e5>=3);if(longP.length)t+=` Time off ${longP.map(p=>dl(p.s)+' to '+dl(p.e)+(p.note?' ('+p.note+')':'')).join('; ')}: plan cover before then.`;
  return t};
 $('#tmIP').innerHTML=`<tr><th class="n">#</th><th>IP</th><th class="n">Students</th><th>Urgent / high</th><th>Days off</th>${IOD.map((d,i)=>`<th class="n" style="${i===BI?'background:#0f2742;color:#fff':''}">${dw(d).replace(' ','<br>')}</th>`).join('')}<th>Focus</th></tr>`+
  IPL.map((x,i)=>{const a=IO.ips[x.k]||{cal:IOD.map(()=>''),pto:[]};return `<tr><td class="n">${i+1}</td><td style="white-space:nowrap"><b>${x.n}</b></td><td class="n">${x.stu.length}</td><td>${x.pri?`<b style="color:#b42323">${x.pri.u}</b> / <b style="color:#b06a00">${x.pri.h}</b>`:''}</td><td class="small">${a.off||'<span style="color:#8a8a83">not on Ryan\'s list</span>'}</td>${a.cal.map((s,j)=>{const q=!a.off&&s==='';return `<td class="n" style="background:${q?'#f4f3ef':stC[s][0]};color:${q?'#8a8a83':stC[s][1]};font-weight:700;font-size:11px;${j===BI?'outline:2px solid #0f2742;outline-offset:-2px':''}">${q?'?':stC[s][2]}</td>`}).join('')}<td style="font-size:12px;min-width:200px">${ioFocus(x,a)}</td></tr>`}).join('');
 {const offT=IPL.filter(x=>IO.ips[x.k]&&IO.ips[x.k].cal[0]!==''&&IO.ips[x.k].cal[0]!=='LEFT'),offB=BI>=0?IPL.filter(x=>IO.ips[x.k]&&IO.ips[x.k].cal[BI]!==''&&IO.ips[x.k].cal[BI]!=='LEFT'):[],left=IPL.filter(x=>IO.ips[x.k]&&IO.ips[x.k].cal.includes('LEFT'));
  const nm=L=>L.map(x=>x.n.split(',')[0]+(x.pri&&x.pri.u?` (${x.pri.u} urgent)`:'')).join(', ');
  const work=IPL.filter(x=>IO.ips[x.k]&&!IO.ips[x.k].cal.slice(0,3).some(s=>s)&&x.pri&&x.pri.u).slice(0,4);
  M.splice(1,0,`<b>IP availability (priority order below):</b> ${left.length?`<b style="color:#b42323">${nm(left)} leaving AeroGuard: reassign their students.</b> `:''}Off ${dw(IOD[0])}: ${nm(offT)||'none'}. Off ${BI>=0?dw(IOD[BI])+' (bid day)':''}: ${nm(offB)||'none'}. Book students of IPs who are off with a cover or secondary IP. ${work.length?`Schedule first: ${work.map(x=>x.n.split(',')[0]).join(', ')} (working the next 3 days with urgent students).`:''}`);
  $('#tmMsg').innerHTML='<ol style="margin:0;padding-left:20px">'+M.map(m=>`<li style="margin-bottom:6px">${m}</li>`).join('')+'</ol>';}

 // ---- IP on/off 7-day view and week balance
 {const W=(D.ipoff||{}).week;if(W){const N7=W.next7;
  (new Chart($('#tmIpC'),{type:'bar',data:{labels:N7.map(x=>dw(x.d)),datasets:[
   {label:'On',data:N7.map(x=>x.on),backgroundColor:'#2e8b57',stack:'a'},
   {label:'Regular day off',data:N7.map(x=>x.off.filter(o=>o[1]==='OFF').length),backgroundColor:'#bdb9ae',stack:'a'},
   {label:'PTO',data:N7.map(x=>x.off.filter(o=>o[1]==='PTO').length),backgroundColor:'#d9534f',stack:'a'},
   {label:'Left',data:N7.map(x=>x.off.filter(o=>o[1]==='LEFT').length),backgroundColor:'#2b2b28',stack:'a'}]},
   options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom'},tooltip:{callbacks:{afterBody:it=>{const x=N7[it[0].dataIndex];return x.off.length?'Off: '+x.off.map(o=>o[0].split(',')[0]+(o[1]==='OFF'?'':' ('+o[1]+')')).join(', '):''}}}},scales:{x:{stacked:true},y:{stacked:true,beginAtZero:true,title:{display:true,text:'IPs'},ticks:{precision:0}}}},
   plugins:[{id:'lbl',afterDatasetsDraw(c){const g=c.ctx,m=c.getDatasetMeta(0);g.save();g.font='700 12px sans-serif';g.fillStyle='#fff';g.textAlign='center';m.data.forEach((b,i)=>{g.fillText(N7[i].on,b.x,b.y+14)});g.restore()}}]}));
  const mn=Math.min(...N7.map(x=>x.on)),mx=Math.max(...N7.map(x=>x.on)),lo=N7.filter(x=>x.on===mn);
  $('#tmIpCx').innerHTML=`Fewest IPs on: <b>${lo.map(x=>dw(x.d)).join(', ')}</b> (${mn} of ${N7[0].on+N7[0].off.length}). Most: ${mx}. On the low days, book the students of IPs who are off with a cover or secondary IP, and avoid giving more time off.`+(W.unk.length?` Weekly days off for ${W.unk.map(n=>n.split(',')[0]).join(', ')} are not on Ryan's list, so they count as on unless on PTO.`:'');
  const cell=(v,avg)=>`<td class="n" style="font-weight:800;background:${v<=avg-1?'#fbe3e3':v>=avg+1?'#e3eefb':'#eef8ee'}">${v}</td>`;
  const av=W.on.reduce((a,b)=>a+b,0)/7,av2=W.after.reduce((a,b)=>a+b,0)/7;
  $('#tmIpBal').innerHTML=`<div class="tablewrap" style="max-height:none"><table class="da-tbl" style="font-size:11.5px"><tr><th></th>${W.wk.map(w=>`<th class="n">${w}</th>`).join('')}</tr>
   <tr><td><b>IPs on now</b></td>${W.on.map(v=>cell(v,av)).join('')}</tr>
   <tr><td><b>After moves</b></td>${W.after.map(v=>cell(v,av2)).join('')}</tr>
   <tr><td class="small">Off now</td>${W.wk.map(w=>`<td class="small" style="vertical-align:top">${W.offBy[w].map(n=>n.split(',')[0]).join('<br>')}</td>`).join('')}</tr></table></div>
   <div style="margin-top:8px;line-height:1.55">${W.moves.length?`<b>Recommended moves:</b><ol style="margin:4px 0 0;padding-left:20px">${W.moves.map(m=>`<li><b>${m.ip}</b>: move days off from <b>${m.from}</b> to <b>${m.to}</b>.</li>`).join('')}</ol>`:'<b>The week is already balanced</b> (no day more than one IP away from the others).'}
   <div class="small" style="margin-top:4px">${W.n} IPs with regular days off on Ryan's list (leavers excluded) working 5 days each = ${(W.n*5/7).toFixed(1)} IPs a day on average, so the best possible spread is ${Math.floor(W.n*5/7)} to ${Math.ceil(W.n*5/7)} on every day. Moves keep two days off in a row. Check student pairings and the IP's agreement before changing any days off.</div></div>`;}}

 // ---- who to schedule by IP availability
 const IOS=((D.ipoff||{}).stu)||[],IOSm=Object.fromEntries(IOS.map(x=>[x.n,x]));
 const SC={P:['#0b6a0b','#e9f6ec','Own IP on'],S:['#1d5aa3','#e7effa','Secondary IP on'],C:['#6a3fa0','#f1eafa','Another CPA32 IP on'],X:['#b42323','#fbe3e3','No IP on']};
 const ipStrip=x=>{const s=IOSm[x.n];if(!s)return '–';return '<span style="white-space:nowrap">'+s.st.slice(0,7).map((v,i)=>`<span title="${dw(IOD[i])}: ${SC[v][2]}${v==='S'?' ('+s.sec+')':''}" style="display:inline-block;width:15px;height:15px;line-height:15px;text-align:center;font-size:9px;font-weight:800;margin-right:1px;border-radius:3px;background:${SC[v][1]};color:${SC[v][0]};${i===BI?'outline:2px solid #0f2742':''}">${v==='P'?'P':v==='S'?'S':v==='C'?'C':'–'}</span>`).join('')+'</span>'};
 const ipAct=x=>{const s=IOSm[x.n];if(!s)return '';const off=[0,1,2,3].filter(i=>s.st[i]!=='P');if(!off.length)return ' <span style="color:#0b6a0b">Own IP on all of the next 4 days: book every day.</span>';
  const onD=[0,1,2,3].filter(i=>s.st[i]==='P').map(i=>dw(IOD[i])),secD=off.filter(i=>s.st[i]==='S').map(i=>dw(IOD[i])),noD=off.filter(i=>s.st[i]==='X').map(i=>dw(IOD[i]));
  return ` <span style="color:#1d5aa3">${onD.length?'Own IP on '+onD.join(', ')+'. ':''}${secD.length?`Book ${secD.join(', ')} with ${s.sec.split(',')[0]} (secondary). `:''}${noD.length?`<b style="color:#b42323">No IP ${noD.join(', ')}</b>: solo if current, or AATD/brief with a cover IP.`:''}</span>`};
 {const DD=[0,1,2,3].filter(i=>i<IOD.length);const name=x=>{const [l,f]=x.n.split(', ');return l+' '+(f||'')[0]};
  const chip=(x,i,extra)=>{const col=x.ahead?'#1d5aa3':x.lvl>=3?'#b42323':x.lvl==2?'#d06a00':x.lvl==1?'#b08a00':'#4b4b47';return `<span title="${x.n} · ${x.c} · ${x.db} days behind · IP ${x.ip}${x.sec?' · secondary '+x.sec:''}" style="display:inline-block;margin:2px 3px 2px 0;padding:2px 7px;border-radius:10px;border:1.5px solid ${col};color:${col};font-size:11.5px;font-weight:${x.lvl>=2?800:600};background:${x.bk[i]?'#eef8ee':'#fff'};${x.bk[i]?'opacity:.8':''}">${name(x)}${extra||''}${x.bk[i]?' <span style="font-size:10px;color:#0b6a0b">booked</span>':''}</span>`};const nb=(L,i)=>{const n=L.filter(x=>!x.bk[i]).length;return n?`, <span style="color:#b42323">${n} not booked</span>`:', all booked'};
  // focus: priority students whose own IP is on now but off on later days -> fly them while the IP is on
  const focus=IOS.filter(x=>!x.ahead&&(x.lvl>=1||x.ph==='Phase I')&&x.st[1]==='P'&&x.st.slice(2,5).some(v=>v!=='P'));
  const stuck=IOS.filter(x=>!x.ahead&&x.st.slice(1,4).every(v=>v==='X'));
  const col=i=>{const L=IOS.filter(x=>!x.ahead),g=k=>L.filter(x=>x.st[i]===k),ah=IOS.filter(x=>x.ahead&&x.st[i]!=='X');const ipsOn=IPL.filter(x=>IO.ips[x.k]&&IO.ips[x.k].cal[i]==='').length;
   return `<div style="border:${i===BI?'3px solid #0f2742':'1px solid var(--ring)'};border-radius:10px;background:#fff;overflow:hidden"><div style="background:${i===BI?'#0f2742':'#eef1f5'};color:${i===BI?'#fff':'#0f2742'};padding:6px 10px;font-weight:800">${dw(IOD[i])}${i===BI?' · BID TODAY':i===0?' · today':''}<div style="font-weight:600;font-size:12px;opacity:.85">${ipsOn} Cathay IPs on · ${g('P').length+g('S').length+g('C').length} students can fly with an IP</div></div><div style="padding:6px 10px;font-size:12px">
    <div style="font-weight:800;color:#0b6a0b;margin-top:2px">Own IP on (${g('P').length}${nb(g('P'),i)}): schedule, top priority first</div>${g('P').map(x=>chip(x,i)).join('')}
    ${g('S').length?`<div style="font-weight:800;color:#1d5aa3;margin-top:6px">Own IP off, secondary on (${g('S').length}${nb(g('S'),i)})</div>${g('S').map(x=>chip(x,i,' → '+x.sec.split(',')[0])).join('')}`:''}
    ${g('C').length?`<div style="font-weight:800;color:#6a3fa0;margin-top:6px">CPA32, own IP off: book with another CPA32 IP (${g('C').length})</div>${g('C').map(x=>chip(x,i)).join('')}`:''}
    ${g('X').length?`<div style="font-weight:800;color:#b42323;margin-top:6px">No IP on (${g('X').length}): solo if current and weather allows, or AATD/brief with a cover IP</div>${g('X').map(x=>chip(x,i)).join('')}`:''}
    ${ah.length?`<div style="font-weight:800;color:#1d5aa3;margin-top:6px">Ahead of plan: only if slots are left (${ah.length})</div>${ah.map(x=>chip(x,i)).join('')}`:''}
   </div></div>`};
  $('#tmWho').innerHTML=`<div class="card" style="border-left:5px solid #b42323;margin-bottom:10px"><h3 style="margin:0 0 4px">Focus</h3><div style="font-size:13px;line-height:1.6">
   ${focus.length?`<div><b>Fly while their own IP is on (${dw(IOD[1])}):</b> ${focus.slice(0,14).map(x=>`<b>${name(x)}</b> <span class="small">(${x.ip.split(',')[0]} off ${x.st.slice(2,5).map((v,j)=>v!=='P'?dw(IOD[j+2]).split(' ')[0]:null).filter(Boolean).join('/')})</span>`).join(', ')}. Book these first, before the IP's days off.</div>`:''}
   ${stuck.length?`<div style="margin-top:4px"><b style="color:#b42323">No IP on for the next 3 days:</b> ${stuck.map(x=>`<b>${name(x)}</b> <span class="small">(${x.ip.split(',')[0]}${x.sec?', secondary '+x.sec.split(',')[0]:''})</span>`).join(', ')}. Assign a cover IP, or book solos (if current) and AATD.</div>`:''}
   <div style="margin-top:4px">Fill every IP-on slot: each IP who is working should have all of their students booked, most behind first. Book students whose own IP is off with their secondary IP, so no student loses a day. Students ahead of plan get the leftover slots.</div></div></div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px">${DD.map(col).join('')}</div>
   <p class="small" style="margin-top:6px">Chip colour = priority: <b style="color:#b42323">over 21 days behind</b>, <b style="color:#d06a00">15 to 21</b>, <b style="color:#b08a00">8 to 14</b>, <b style="color:#4b4b47">on plan</b>, <b style="color:#1d5aa3">ahead</b>. Green chips are already booked that day; white chips still need a booking. Within each group, students are listed by priority (days behind, Phase I first). Secondary IPs from Ryan's CPA29 IP Off Days and CPA30 Secondary IP sheets; CPA32 has no secondary list, so any other CPA32 IP who is on can cover.</p>`;
  if(focus.length)M.splice(2,0,`<b>Who to schedule:</b> fly ${focus.slice(0,8).map(x=>x.n.split(',')[0]).join(', ')}${focus.length>8?' and '+(focus.length-8)+' more':''} on ${dw(IOD[1])} while their own IP is on (their IP is off in the following days). ${stuck.length?`<b style="color:#b42323">${stuck.length} student${stuck.length>1?'s have':' has'} no IP on for 3 days</b> (${stuck.slice(0,5).map(x=>x.n.split(',')[0]).join(', ')}): assign a cover IP. `:''}Book students whose IP is off with their secondary IP so every working IP has a full day.`);
  $('#tmMsg').innerHTML='<ol style="margin:0;padding-left:20px">'+M.map(m=>`<li style="margin-bottom:6px">${m}</li>`).join('')+'</ol>';}

 // ---- bid target dashboard
 {const BD=D.bid||{},NE=BD.need||{},P7=(BD.days||[]).filter(x=>x.past).slice(-7),sum=k=>P7.reduce((a,x)=>a+(x[k]||0),0);
  const rate=sum('bid')?sum('done')/sum('bid'):0.5,brief7=P7.length?P7.reduce((a,x)=>a+((x.t&&x.t.brief&&x.t.brief.bid)||0),0)/P7.length:0;
  const BIDD2=addD((T.wxUpd||T.asOf).slice(0,10),2),w=T.wx.find(x=>x.d===BIDD2),cv=w&&w.civ?w.civ:[7,18];
  const cap=H.cap||H.planes||11,dayH=cv[1]-cv[0],blk=Math.floor(dayH/2.5),wxLim=w&&w.dualh<6,fl=cap*blk,sims=H.simSess||0,br=Math.round(brief7);
  const tgt=fl+sims+br,np=NE.plan||0,nl=NE.lim||0,bp=Math.ceil(np/rate),bl=Math.ceil(nl/rate),cl=NE.cls||{};
  const tile=(c,t,big,sub)=>`<div style="flex:1;min-width:230px;border:1px solid var(--ring);border-top:6px solid ${c};border-radius:10px;padding:10px 12px;background:#fff"><div style="font-size:12px;font-weight:800;color:${c};text-transform:uppercase;letter-spacing:.4px">${t}</div><div style="font-size:30px;font-weight:800;line-height:1.1;margin:4px 0">${big}</div><div style="font-size:12px;line-height:1.45;color:#3b3b37">${sub}</div></div>`;
  const clsL=k=>['CPA29','CPA30','CPA32'].filter(c=>cl[c]).map(c=>`${c} ${f1(cl[c][k])}`).join(' · ');
  const ok=tgt>=bp?['#0b6a0b',`The aircraft target covers the planned timeline (${tgt} vs ${bp} bids needed).`]:tgt>=bl?['#b06a00',`The aircraft target covers the 280-day pace but not the planned timeline (${bp} bids needed). Raise completion: every cancelled mission is a lost mission.`]:['#b42323',`Even a full aircraft bid (${tgt}) is short of the 280-day pace (${bl} bids at today's completion rate). Completion rate has to go up.`];
  $('#tmDash').innerHTML=`<div style="font-size:14px;font-weight:800;color:#0f2742;margin-bottom:6px">Daily target for the ${dw(BIDD2)} bid</div><div style="display:flex;gap:10px;flex-wrap:wrap">`+
   tile('#0f2742','1 · Bid for (aircraft available)',tgt+' missions',`<b>${fl} flights</b> (${cap} planes × ${blk} blocks of 2.5 h in daylight) + <b>${sims} AATD</b> + <b>${br} briefs</b> (7-day average). Ryan's IP Bid Sheet (${dl(H.date)}): ${H.planes} planes bid, cap ${cap}, ${H.sorties} flights.${D.fleetAvail?` Fleet up now: ${D.fleetAvail.PA28.upNow} PA28, ${D.fleetAvail.PA44.upNow} PA44.`:''}${wxLim?`<div style="color:#b42323;margin-top:3px"><b>Weather ${dw(BIDD2)}:</b> duals limited too; keep the bid, and have AATD and briefs ready to swap in.</div>`:''}`)+
   tile('#1d5aa3','2 · Needed for planned timeline',f1(np)+' a day',`Missions completed a day to graduate on the planned date (${clsL('plan')}). At the last 7 days' completion rate (${Math.round(rate*100)}% of bids completed) that means bidding <b>${bp}</b> a day.`)+
   tile('#b42323','3 · Needed for the 280-day limit',f1(nl)+' a day',`Missions completed a day to finish inside 280 days (${clsL('lim')}). At ${Math.round(rate*100)}% completion, bid <b>${bl}</b> a day.`)+
   `</div><div style="margin:8px 0 4px;font-size:13px;font-weight:700;color:${ok[0]}">${ok[1]}</div>`;
  M.splice(1,0,`<b>Bid target for ${dw(BIDD2)}: ${tgt} missions</b> (aircraft available). The planned timeline needs ${f1(np)} completed a day and the 280-day limit ${f1(nl)}; at the current ${Math.round(rate*100)}% completion rate that is ${bp} and ${bl} bids. Fill every aircraft block, then AATD and briefs.`);
  $('#tmMsg').innerHTML='<ol style="margin:0;padding-left:20px">'+M.map(m=>`<li style="margin-bottom:6px">${m}</li>`).join('')+'</ol>';}
 // ---- weather cards
 $('#tmWxSub').textContent=`NWS forecast for Deer Valley, updated ${new Date(T.wxUpd).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}`;
 const BIDD=addD((T.wxUpd||T.asOf).slice(0,10),2),bw=T.wx.find(w=>w.d===BIDD);
 if(bw){const bb=T.blocks.find(b=>b.d===BIDD),ns=bb?bb.solos.length:0,go=bw.verdict==='Good solo day',lim=bw.verdict==='Limited solo window',col=VC[bw.verdict];
  const win=bw.win.length?bw.win.map(([s,e])=>hh(s)+' to '+hh(e)).join(', '):'none';
  $('#tmBid').innerHTML=`<div style="border:2px solid ${col};border-radius:10px;overflow:hidden;margin-bottom:10px;background:#fff"><div style="background:${col};color:#fff;padding:8px 14px;font-size:16px;font-weight:800">Solo bid today for ${dw(BIDD)}: ${go?'GO':lim?'LIMITED GO':'NO GO'}</div><div style="padding:8px 14px;font-size:13.5px;line-height:1.55">Solos are bid two days out. ${go?`Weather is within solo limits (window ${win}). Bid ${ns?ns+' solos from Ryan\'s plan (target 12 to 14)':'12 to 14 solos'} and fill the remaining aircraft with duals.`:lim?`Solo weather only ${win} (${bw.issues.map(i=>i[0]).join(', ')}). Bid only the solos that fit inside that window and <b>replace the rest with dual flights</b>.`:`Weather is outside solo limits (${bw.issues.map(i=>i[0]).join(', ')}). <b>Do not bid solos. Replace ${ns?'all '+ns+' planned solos':'the solos'} with dual or SPIC flights</b> (each student's next dual mission). Bidding solos and cancelling later wastes the slot; duals use the day and keep students current for their next solo.`}${!go&&bw.dualh<6?' Duals are limited by weather too, so add AATD and briefs.':''}</div></div>`}
 $('#tmWx').innerHTML=T.wx.map(w=>`<div style="border:${w.d===BIDD?'3px solid '+VC[w.verdict]:'1px solid var(--ring)'};border-top:6px solid ${VC[w.verdict]};border-radius:8px;padding:8px 10px;background:#fff"><div style="font-weight:800">${dw(w.d)}</div>${w.d===BIDD?`<div style="display:inline-block;margin:2px 0;padding:1px 7px;border-radius:9px;background:${VC[w.verdict]};color:#fff;font-size:11px;font-weight:800">BID TODAY · ${w.verdict==='Good solo day'?'SOLOS GO':w.verdict==='No solos'?'NO GO: BID DUALS':'LIMITED: DUALS OUTSIDE WINDOW'}</div>`:''}<div style="font-weight:800;color:${VC[w.verdict]};font-size:13px">${w.verdict}</div><div class="small">Civil twilight: ${w.civ?hh(w.civ[0])+'–'+hh(w.civ[1]):'–'}<br>Solo window: <b>${w.win.length?w.win.map(([s,e])=>hh(s)+'–'+hh(e)).join(', '):'none'}</b><br>Max wind ${r(w.maxw)} kt${w.issues.length?'<br>'+w.issues.map(i=>i[0]).join(', '):''}${w.desc?'<br><i>'+w.desc+'</i>':''}</div><div style="font-size:11.5px;margin-top:4px;line-height:1.35">${recW(w)}</div></div>`).join('');
 $('#tmLim').textContent=T.limits+' Solos only between morning and evening civil twilight (daylight), worked out for Deer Valley each day; an hour counts if its middle is in daylight.';
 // ---- solo bids two days out
 const TODAY=(T.wxUpd||'').slice(0,10)||T.asOf;
 const hoursTo=(a,b)=>(new Date(b)-new Date(a))/36e5;
 function soloBidDay(w){const blk=T.blocks.find(b=>b.d===w.d),stu=blk?blk.solos:[],bidOn=addD(w.d,-2),isToday=bidOn===TODAY,past=bidOn<TODAY;
  const exp=s=>{const lf=T.lastf[s[0]];if(!lf)return null;const e=new Date(new Date(lf).getTime()+96*36e5);return e};
  const fit=Math.min(14,(H.planes||11)*Math.max(1,Math.floor(w.longest/3)));const nSolo=w.verdict==='Good solo day'?'12 to 14':w.verdict==='Limited solo window'?(stu.length?String(Math.min(stu.length,fit)):'up to '+fit):'0';
  const rows=stu.map(s=>{const e=exp(s),bookedFl=(T.nb[s[0]]||[]).filter(q=>q[0]<=w.d&&['dual','solo'].includes(q[1]));const lapse=e&&e<new Date(w.d+'T18:00:00');
   const act=w.verdict==='No solos'?(lapse&&!bookedFl.length?'<b style="color:#b42323">Bid a dual or SPIC instead. '+(e<new Date(TODAY+'T00:00:00')?'Not current now: fly a dual before any solo':'Currency runs out '+e.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+e.toTimeString().slice(0,5))+'</b>':'Bid a dual or SPIC instead (next syllabus dual)'):w.verdict==='Limited solo window'?(lapse&&!bookedFl.length?'Solo in the window only if current; otherwise <b>bid a dual</b>':'Solo inside the window, or a dual'):(lapse&&!bookedFl.length?'<b style="color:#b42323">Not current by then: bid a dual the day before the solo</b>':'Bid the solo');
   return `<tr><td><b>${s[0]}</b></td><td>${s[2]}</td><td class="small">${s[1].split(',')[0]}</td><td class="small">${T.lastf[s[0]]?dl(T.lastf[s[0]].slice(0,10))+' '+T.lastf[s[0]].slice(11):'–'}</td><td style="font-size:12px">${act}</td></tr>`}).join('');
  const vc=VC[w.verdict];
  return `<div style="border:2px solid ${vc};border-radius:10px;margin-bottom:12px;overflow:hidden;background:#fff">
   <div style="background:${vc};color:#fff;padding:8px 14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><b style="font-size:16px">Solos for ${dw(w.d)}: ${w.verdict}</b><span style="font-weight:700">${past?'Bid was due '+dw(bidOn):isToday?'BID TODAY ('+dw(bidOn)+')':'Bid on '+dw(bidOn)}</span></div>
   <div style="padding:8px 14px;font-size:13px;line-height:1.55">
    <div><b>Solo window:</b> ${w.win.length?w.win.map(([s,e])=>hh(s)+' to '+hh(e)).join(', '):'none'}${w.issues.length?' · '+w.issues.map(i=>i[0]).join(', '):''}</div>
    <div style="margin:4px 0;padding:6px 10px;border-radius:6px;background:${w.verdict==='Good solo day'?'#eef8ee':w.verdict==='No solos'?'#fdf1f1':'#fff6e0'}"><b>Bid ${nSolo} solos.</b> ${w.verdict==='Good solo day'?'Weather supports a full solo day; fill the remaining aircraft with duals.':w.verdict==='Limited solo window'?`Only bid solos that can ramp out and return inside the window. ${stu.length>fit?'Bid the other '+(stu.length-fit)+' solo students as dual or SPIC flights.':''} Put duals outside the window so the good hours go to solos.`:`Do not bid solos for this day. Scheduling them and cancelling later wastes the slot. Use the day for dual flights: bid the ${stu.length||'planned'} solo students as dual or SPIC flights (their next dual mission), keeping every one of them current for their next solo.`}${w.verdict!=='Good solo day'&&w.dualh<6?' Duals are limited by weather too: load AATD and briefs.':''}</div>
    ${stu.length?`<div class="tablewrap" style="max-height:320px"><table class="da-tbl" style="font-size:12.5px"><tr><th>Student (on Ryan's solo plan)</th><th>Planned solo</th><th>IP</th><th>Last flight</th><th>What to bid</th></tr>${rows}</table></div>`:'<div class="small">No solo block on Ryan\'s bid sheet for this day yet.</div>'}
   </div></div>`}
 const SB=T.wx.filter(w=>addD(w.d,-2)>=addD(TODAY,-1)).slice(0,5);
 $('#tmSB').innerHTML=`<div style="background:#0f2742;color:#fff;border-radius:8px;padding:8px 14px;margin-bottom:10px;font-size:13.5px"><b>Solos are bid two days out.</b> Today (${dw(TODAY)}) the solo bid is for <b>${dw(addD(TODAY,2))}</b>. When the forecast is not good enough, do not schedule solos and cancel them later: bid dual flights instead so the day is used and students stay current (a flight within 96 hours before their next solo).</div>`+SB.map(soloBidDay).join('');
 // ---- plan table
 $('#tmPlan').innerHTML=`<tr><th>Day</th><th>Weather</th><th class="n">Dual / SPIC</th><th class="n">Solo</th><th class="n">Solo target</th><th class="n">AATD</th><th class="n">Briefs</th><th class="n">Total</th><th class="n">Scheduled</th><th>Recommendation</th></tr>`+T.plan.map(p=>{const w=T.wx.find(x=>x.d===p.d);const lo=p.soloT[0],hi=p.soloT[1];const sc=p.solo>hi?'#b42323':p.solo<lo?'#d08a00':'#0b6a0b';
  const rec=[];if(p.solo>hi)rec.push(`${p.solo-hi} too many solos for the weather: convert to duals/SPIC`);else if(p.solo<lo)rec.push(`add ${lo-p.solo} solos`);if(p.dual<12)rec.push('add duals to fill the aircraft');if(p.sched<p.n)rec.push(`${p.n-p.sched} not yet scheduled: follow up with Scheduling`);
  return `<tr><td><b>${dw(p.d)}</b></td><td><b style="color:${w?VC[w.verdict]:'#6b6b66'}">${p.wx||'–'}</b></td><td class="n">${p.dual}</td><td class="n" style="color:${sc};font-weight:700">${p.solo}</td><td class="n">${hi?lo+'–'+hi:'0'}</td><td class="n">${p.aatd}</td><td class="n">${p.brief}</td><td class="n"><b>${p.n}</b></td><td class="n">${p.sched}</td><td style="font-size:12px">${rec.join('; ')||'On plan'}</td></tr>`}).join('');
 // ---- aircraft
 if(H.byHour&&H.byHour.length){$('#tmAcCap').innerHTML=`IP bid sheet for <b>${dw(H.date)}</b>: <b>${H.planes}</b> planes to bid (plane cap ${H.cap}), ${H.sorties} aircraft sorties, ${H.simSess} sim sessions${H.sims?' ('+H.sims[0]+' of '+H.sims[1]+' sims)':''}.`;
  new Chart($('#tmAc'),{type:'bar',data:{labels:H.byHour.map(([h])=>hh(h)),datasets:[{label:'Planes in use',data:H.byHour.map(([h,n])=>n),backgroundColor:H.byHour.map(([h,n])=>n>=H.planes?'#b42323':n>=H.planes-2?'#d08a00':'#1d5aa3'),borderRadius:3},{type:'line',label:'Planes bid',data:H.byHour.map(()=>H.planes),borderColor:'#0b6a0b',borderDash:[6,4],pointRadius:0,borderWidth:2}]},options:{maintainAspectRatio:false,plugins:{legend:{display:true,position:'bottom',labels:{boxWidth:10}}},scales:{y:{beginAtZero:true,max:Math.max(H.cap||0,H.planes)+1,ticks:{precision:0}},x:{grid:{display:false}}}}});
  const spare=H.byHour.filter(([h,n])=>h>=6&&h<=17).reduce((s,[h,n])=>s+Math.max(0,H.planes-n),0);$('#tmAcTxt').innerHTML=`About <b>${spare} plane-hours</b> unused between 06:00 and 18:00 (blue/amber bars below the green line). That is room for roughly <b>${r(spare/2.5)} more dual flights</b> or ${r(spare/4)} more solos, mostly in the morning.`}
 $('#tmChk').innerHTML=(H.checks&&H.checks.length)?'<ol style="margin:0;padding-left:18px">'+H.checks.map(c=>`<li>${c}</li>`).join('')+'</ol>':'<span style="color:#0b6a0b">No problems flagged.</span>';
 // ---- bid sheet solos
 $('#tmBs').innerHTML=`<p class="cap">Solo blocks from the workbook's Bid Sheet (as last saved). Projected days are Ryan's plan, not yet bid.</p>`+T.blocks.filter(b=>b.d>T.asOf).map(b=>{const w=T.wx.find(x=>x.d===b.d);const n=b.solos.length;return `<div style="border:1px solid var(--ring);border-radius:8px;padding:6px 10px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px"><b>${dw(b.d)} · ${b.kind}</b><span><b style="color:${n>14?'#b42323':n<12?'#d08a00':'#0b6a0b'}">${n} solos</b>${w?` · <b style="color:${VC[w.verdict]}">${w.verdict}</b>`:''}</span></div>${n?'<div class="small" style="margin-top:3px">'+b.solos.map(s=>{const m=/(\d{2})(\d{2})/.exec(s[4]||''),ro=m?+m[1]+m[2]/60:null,tw=w&&w.civ;const fl=ro!=null&&tw?(ro<tw[0]?` <b style="color:#b42323">ramp-out ${hh(ro)} is before civil twilight ${hh(tw[0])}</b>`:ro+2.5>tw[1]?` <b style="color:#b42323">ramp-out ${hh(ro)} may not be back before civil twilight ends ${hh(tw[1])}</b>`:''):'';return `${s[0]} <span style="color:#6b6b66">${s[2]}${s[3]?' '+s[3]:''}${ro!=null?' '+hh(ro):''}</span>${fl}`}).join(' · ')+'</div>':''}${w&&w.verdict!=='Good solo day'&&n?`<div style="font-size:12px;color:#b42323;margin-top:3px"><b>Weather:</b> ${recW(w)}</div>`:''}${b.left.length?`<div class="small" style="margin-top:3px;color:#b06a00"><b>Left off (not current / rest):</b> ${b.left.map(l=>l[0]).join(', ')}</div>`:''}</div>`}).join('')||'<p class="small">No upcoming solo blocks on the bid sheet.</p>';
 const CS={'Current':'#0b6a0b','NOT CURRENT':'#b42323'};
 $('#tmCur').innerHTML=`<tr><th>Solo</th><th>Student</th><th>Mission</th><th>Last flight</th><th class="n">Hours</th><th>Status</th></tr>`+T.cur.slice().sort((a,b)=>(a.cur==='Current')-(b.cur==='Current')||a.d.localeCompare(b.d)).map(c=>`<tr><td>${dw(c.d)} ${c.t}</td><td><b>${c.n}</b> <span style="color:${CC[c.c]}">${c.c}</span></td><td>${c.m}</td><td>${c.last?dl(c.last.slice(0,10))+' '+c.last.slice(11):'–'}</td><td class="n" style="color:${c.gap>96?'#b42323':'inherit'};font-weight:700">${c.gap??'–'}</td><td style="color:${CS[c.cur]||'#d08a00'};font-weight:700">${c.cur}${c.dep&&c.cur!=='Current'?` <span class="small">(${c.dep[1]} ${c.dep[2]} on ${dl(c.dep[0])})</span>`:''}</td></tr>`).join('');
 // ---- student tables
 const nx=x=>x.next.length?x.next.slice(0,4).map(q=>`${dl(q[0])} ${q[1]} ${q[2]}${q[3]!=='Scheduled'?' <i>('+q[3].toLowerCase()+')</i>':''}`).join('<br>')+(x.next.length>4?`<br>+${x.next.length-4} more`:''):'<b style="color:#b42323">Nothing booked</b>';
 const tbl=(L,act)=>`<tr><th>Student</th><th>IP</th><th>Phase</th><th class="n">Days behind</th><th class="n">Missions</th><th class="n">Weekly goal</th><th class="n">Done last wk</th><th>Last flight</th><th>Booked next days</th><th>IP on, next 7 days</th><th>Action</th></tr>`+L.map(x=>`<tr${!x.next.length?' style="background:#fdf1f1"':''}><td><b>${x.n}</b> <span style="color:${CC[x.c]};font-weight:650">${x.c}</span></td><td class="small">${x.ip||'–'}</td><td class="small">${x.ph}</td><td class="n" style="color:${x.db>21?'#b42323':x.db>7?'#b06a00':x.db<0?'#1d5aa3':'#0b6a0b'};font-weight:700">${x.db}</td><td class="n">${x.m}</td><td class="n">${f1(x.goal)}</td><td class="n">${x.done??'–'}</td><td class="small">${x.last?dl(x.last):'–'}</td><td style="font-size:11.5px">${nx(x)}</td><td>${ipStrip(x)}</td><td style="font-size:12px">${act(x)}${ipAct(x)}</td></tr>`).join('');
 $('#tmP1').innerHTML=tbl(T.p1,x=>!x.next.length?'<b style="color:#b42323">Bid a flight for the next flying day</b>':x.next.length<3?'Add more: aim for a flight every day':'Keep flying daily');
 $('#tmBh').innerHTML=tbl(T.behind,x=>`${!x.next.length?'<b style="color:#b42323">Bid first: nothing booked.</b> ':''}Complete ${Math.ceil(x.goal||0)} this week (about ${f1((x.goal||0)/6)} a day).`);
 $('#tmAh').innerHTML=T.ahead.length?tbl(T.ahead,x=>`Slow to plan pace (${f1(x.goal)}/wk); 280-day pace ${f1(x.g280)}/wk. Give extra slots to students behind.`):'<tr><td>No students more than 2 days ahead of plan.</td></tr>';
 $('#tmNotes').innerHTML=`<b>Sources.</b> Ryan Billman's Solo Planning Cathay.xlsx (SharePoint): IP Bid Sheet header (planes, sorties, self-check) for ${H.date?dw(H.date):'–'}; Bid Sheet solo blocks; Snapshot - Missions (last capture ${T.snapLast?dl(T.snapLast):'–'}). Booked/bid days ahead: Financial Model schedule requests. Last flight and progress: ETA results. Weather: ${T.wxSrc}. Phase I = ground school or Phase I. Ahead = 2 or more days ahead of plan.`;
})();

