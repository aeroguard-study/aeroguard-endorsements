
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


document.getElementById('v-ipb').classList.add('active');
