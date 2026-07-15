"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<div class=\"clock\">SIM TIME <b id=\"clockText\">\u2014</b></div>\n</div>\n<div class=\"wrap\">\n<div class=\"status-banner active\" id=\"statusBanner\">\n<div class=\"status-dot-big\"></div>\n<div>\n<h2 id=\"statusTitle\">Strategy Active</h2>\n<p id=\"statusSub\">No high-impact news in the pause window right now.</p>\n</div>\n<div class=\"spacer\"></div>\n<div class=\"sim-controls\">\n<button class=\"btn\" id=\"btnJump\">\u23ed Jump to next event</button>\n<button class=\"btn\" id=\"btnFwd1\">+1h</button>\n<button class=\"btn\" id=\"btnFwd6\">+6h</button>\n<button class=\"btn\" id=\"btnReset\">\u21ba Reset</button>\n</div>\n</div>\n<div class=\"grid2\">\n<div>\n<div class=\"card\">\n<div class=\"card-header\">\n<div><h3>News Filter</h3><p>Economic News Calendar Integration</p></div>\n<div class=\"toggle on\" id=\"filterToggle\"><div class=\"knob\"></div></div>\n</div>\n<p style=\"font-size:11.5px;color:var(--textMuted);margin:0;\">High-impact news se 30 min pehle strategy auto-pause, aur news khatam hone ke 30 min baad auto-resume ho jaati hai.</p>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>If a position is open when pause triggers</h3></div>\n<div class=\"radio-row\" id=\"radioRow\">\n<div class=\"radio-opt\" data-val=\"hold\">\n<div class=\"rdot\"></div>\n<div><div class=\"rt\">Hold Position</div><div class=\"rd\">Keep the open position running through the news window; only new entries are paused.</div></div>\n</div>\n<div class=\"radio-opt\" data-val=\"close\">\n<div class=\"rdot\"></div>\n<div><div class=\"rt\">Close Position and Pause</div><div class=\"rd\">Immediately close any open position before the news window begins, then pause.</div></div>\n</div>\n</div>\n<div class=\"sim-toggle-row\">\n<span class=\"t\">Simulate: strategy currently has an open position</span>\n<div class=\"toggle\" id=\"simPosToggle\"><div class=\"knob\"></div></div>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Supported news types</h3></div>\n<div class=\"chk-grid\" id=\"chkGrid\"></div>\n</div>\n</div>\n<div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Timeline (next 48h)</h3></div>\n<div class=\"timeline-wrap\" id=\"timeline\"></div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Automation log</h3></div>\n<div class=\"log-scroll\" id=\"autoLog\"><div class=\"empty\">No pause/resume events yet</div></div>\n</div>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Economic calendar</h3></div>\n<div class=\"cal-scroll\">\n<table>\n<thead><tr><th>Time</th><th>Event</th><th>Region</th><th>Impact</th><th>Status</th></tr></thead>\n<tbody id=\"calBody\"></tbody>\n</table>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:12px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;flex:none;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb b{color:var(--textMuted);font-weight:500;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.spacer{flex:1;}\n.clock{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--textMuted);}\n.clock b{color:var(--text);}\n\n.wrap{max-width:1180px;margin:0 auto;padding:20px 18px 60px;}\n.status-banner{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:14px;border:1px solid var(--border);margin-bottom:18px;}\n.status-banner.active{background:rgba(52,211,153,.07);border-color:rgba(52,211,153,.3);}\n.status-banner.paused{background:rgba(255,159,67,.08);border-color:rgba(255,159,67,.35);}\n.status-dot-big{width:12px;height:12px;border-radius:99px;flex:none;}\n.status-banner.active .status-dot-big{background:var(--green);animation:blink 1.4s ease-in-out infinite;}\n.status-banner.paused .status-dot-big{background:var(--amber);animation:blink 1.1s ease-in-out infinite;}\n@keyframes blink{0%,100%{opacity:1;}50%{opacity:.3;}}\n@media (prefers-reduced-motion:reduce){.status-dot-big{animation:none;}}\n.status-banner h2{font-family:'Space Grotesk',sans-serif;font-size:16px;margin:0;}\n.status-banner p{margin:2px 0 0;color:var(--textMuted);font-size:12.5px;}\n.status-banner .spacer{flex:1;}\n.sim-controls{display:flex;gap:6px;flex-wrap:wrap;}\n\n.grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}\n@media (max-width:860px){.grid2{grid-template-columns:1fr;}}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;margin-bottom:14px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\n.card-header p{margin:2px 0 0;color:var(--textMuted);font-size:11.5px;}\n\n.toggle{position:relative;width:40px;height:22px;background:var(--surface2);border:1px solid var(--border);border-radius:99px;cursor:pointer;flex:none;}\n.toggle .knob{position:absolute;top:2px;left:2px;width:16px;height:16px;background:var(--textFaint);border-radius:99px;transition:.15s;}\n.toggle.on{background:rgba(41,211,198,.2);border-color:var(--cyan);}\n.toggle.on .knob{left:20px;background:var(--cyan);}\n\n.radio-row{display:flex;flex-direction:column;gap:8px;}\n.radio-opt{display:flex;align-items:flex-start;gap:10px;background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:11px 13px;cursor:pointer;}\n.radio-opt.selected{border-color:var(--cyan);background:rgba(41,211,198,.06);}\n.radio-opt .rdot{width:16px;height:16px;border-radius:99px;border:2px solid var(--border);flex:none;margin-top:1px;position:relative;}\n.radio-opt.selected .rdot{border-color:var(--cyan);}\n.radio-opt.selected .rdot::after{content:'';position:absolute;inset:3px;border-radius:99px;background:var(--cyan);}\n.radio-opt .rt{font-size:12.5px;font-weight:600;font-family:'Space Grotesk',sans-serif;}\n.radio-opt .rd{font-size:11.5px;color:var(--textMuted);margin-top:2px;}\n\n.chk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}\n.chk-item{display:flex;align-items:center;gap:8px;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:8px 10px;font-size:12px;cursor:pointer;}\n.chk-item.checked{border-color:var(--cyan);}\n.chk-box{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--border);flex:none;display:flex;align-items:center;justify-content:center;font-size:10px;color:var(--cyan);}\n.chk-item.checked .chk-box{border-color:var(--cyan);background:rgba(41,211,198,.15);}\n.chk-country{color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-size:10px;margin-left:auto;}\n\n.sim-toggle-row{display:flex;align-items:center;justify-content:space-between;background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:10px 13px;margin-top:6px;}\n.sim-toggle-row .t{font-size:12px;color:var(--textMuted);}\n\n.timeline-wrap{position:relative;height:100px;background:var(--bg);border:1px solid var(--border);border-radius:10px;overflow:hidden;}\n.tl-grid-line{position:absolute;top:0;bottom:0;width:1px;background:#1B232E;}\n.tl-grid-label{position:absolute;bottom:4px;font-size:9px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;transform:translateX(-50%);}\n.tl-band{position:absolute;top:18px;bottom:18px;background:rgba(255,159,67,.18);border-left:1px solid rgba(255,159,67,.5);border-right:1px solid rgba(255,159,67,.5);}\n.tl-marker{position:absolute;top:8px;width:2px;height:60px;transform:translateX(-1px);}\n.tl-marker.high{background:var(--red);}\n.tl-marker.medium{background:var(--amber);}\n.tl-marker.low{background:var(--textFaint);}\n.tl-dot-label{position:absolute;top:0;font-size:9px;font-family:'JetBrains Mono',monospace;color:var(--textMuted);white-space:nowrap;transform:translateX(-50%);}\n.tl-now{position:absolute;top:0;bottom:0;width:2px;background:var(--cyan);z-index:5;}\n.tl-now::after{content:'NOW';position:absolute;top:-2px;left:6px;font-size:9px;color:var(--cyan);font-family:'JetBrains Mono',monospace;}\n\ntable{width:100%;border-collapse:collapse;font-size:12px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10px;text-transform:uppercase;padding:7px 8px;border-bottom:1px solid var(--border);}\ntd{padding:9px 8px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 8px;border-radius:99px;font-size:10px;font-weight:700;}\n.badge.high{background:rgba(248,113,113,.15);color:var(--red);}\n.badge.medium{background:rgba(255,159,67,.15);color:var(--amber);}\n.badge.low{background:rgba(130,145,163,.15);color:var(--textMuted);}\n.badge.window{background:rgba(255,159,67,.25);color:var(--amber);}\n.badge.upcoming{background:rgba(41,211,198,.12);color:var(--cyan);}\n.badge.passed{background:rgba(130,145,163,.1);color:var(--textFaint);}\n.cal-scroll{max-height:280px;overflow-y:auto;}\n\n.log-scroll{max-height:180px;overflow-y:auto;display:flex;flex-direction:column-reverse;gap:5px;}\n.log-item{font-family:'JetBrains Mono',monospace;font-size:11px;display:flex;gap:8px;padding:4px 0;border-bottom:1px solid var(--border);}\n.log-item .t{color:var(--textFaint);min-width:70px;}\n.empty{color:var(--textFaint);font-size:12px;padding:14px 4px;text-align:center;}\n\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:7px 12px;font-size:11.5px;cursor:pointer;white-space:nowrap;font-weight:600;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-cyan{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function NewsFilterPage() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.innerHTML = HTML;

    const _timers = [];
    const _setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); _timers.push(id); return id; };
    const _setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); _timers.push(id); return id; };
    const _winCleanups = [];
    const _winListen = (evt, fn) => { window.addEventListener(evt, fn); _winCleanups.push(() => window.removeEventListener(evt, fn)); };

    // ---- ported page script (mechanically transformed: setInterval/setTimeout/
    // window.addEventListener are tracked above so navigating away cleans up) ----
    function toast(msg){
      const el=document.getElementById('toast');
      el.textContent=msg; el.classList.add('show');
      clearTimeout(toast._t); toast._t=_setTimeout(()=>el.classList.remove('show'),2400);
    }
    function fmtTime(t){
      const d=new Date(t);
      return d.toLocaleString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
    }
    function fmtDuration(ms){
      const mins=Math.round(Math.abs(ms)/60000);
      const h=Math.floor(mins/60), m=mins%60;
      return (h>0?h+'h ':'')+m+'m';
    }

    /* ---------------- news types ---------------- */
    const NEWS_TYPES=[
      {key:'CPI',label:'CPI',region:'US'},
      {key:'NFP',label:'NFP',region:'US'},
      {key:'FOMC',label:'FOMC',region:'US'},
      {key:'RATE',label:'Interest Rate Decision',region:'GLOBAL'},
      {key:'GDP',label:'GDP',region:'US'},
      {key:'PPI',label:'PPI',region:'US'},
      {key:'ECB',label:'ECB',region:'EU'},
      {key:'BOE',label:'BOE',region:'UK'},
      {key:'BOJ',label:'BOJ',region:'JP'},
      {key:'OTHER',label:'All other high-impact events',region:'ALL'},
    ];

    /* ---------------- state ---------------- */
    const PAUSE_BEFORE=30*60000, RESUME_AFTER=30*60000;
    const REAL_START=Date.now();
    let state={
      filterOn:true,
      posMode:'hold',
      monitored:Object.fromEntries(NEWS_TYPES.map(n=>[n.key,true])),
      simulateOpenPos:false,
      simNow:REAL_START,
      prevPaused:false,
      events:[],
      autoLog:[],
    };

    function genEvents(){
      const defs=[
        ['CPI','high',14],['NFP','high',30],['FOMC','high',52],['RATE','high',20],
        ['GDP','medium',38],['PPI','medium',9],['ECB','high',44],['BOE','high',26],
        ['BOJ','medium',33],['OTHER','low',4],['OTHER','low',17],['GDP','high',60],
        ['CPI','high',68],['NFP','high',46],['OTHER','low',56],
      ];
      return defs.map(([key,impact,hoursFromStart],i)=>{
        const def=NEWS_TYPES.find(n=>n.key===key);
        return {
          id:'EV'+i, key, impact, region:def.region,
          name: key==='OTHER' ? 'Regional Economic Data' : def.label,
          time: REAL_START + hoursFromStart*3600000,
        };
      }).sort((a,b)=>a.time-b.time);
    }
    state.events=genEvents();

    /* ---------------- strategy state calc ---------------- */
    function computeState(){
      if(!state.filterOn)return {paused:false,reason:null,event:null,nextPauseStart:null};
      const active=state.events.filter(e=>e.impact==='high'&&state.monitored[e.key]);
      for(const e of active){
        const ps=e.time-PAUSE_BEFORE, pe=e.time+RESUME_AFTER;
        if(state.simNow>=ps&&state.simNow<=pe){
          return {paused:true,reason:e,event:e,resumeAt:pe};
        }
      }
      const upcoming=active.filter(e=>e.time-PAUSE_BEFORE>state.simNow).sort((a,b)=>a.time-b.time)[0];
      return {paused:false,reason:null,event:upcoming||null,nextPauseStart:upcoming?upcoming.time-PAUSE_BEFORE:null};
    }

    function logAuto(msg){
      state.autoLog.push({t:state.simNow,msg});
      if(state.autoLog.length>60)state.autoLog.shift();
    }

    /* ---------------- render ---------------- */
    function renderStatus(){
      const s=computeState();
      const banner=document.getElementById('statusBanner');
      const title=document.getElementById('statusTitle');
      const sub=document.getElementById('statusSub');

      if(s.paused!==state.prevPaused){
        if(s.paused){
          const posAction = state.simulateOpenPos
            ? (state.posMode==='close' ? 'Open position closed before pause.' : 'Open position held through the news window.')
            : 'No open position at pause time.';
          logAuto(`⏸ Strategy paused — ${s.event.name} (${s.event.region}) at ${fmtTime(s.event.time)}. ${posAction}`);
          toast(`Paused for ${s.event.name}`);
        } else {
          logAuto(`▶ Strategy resumed — news window closed.`);
          toast('Strategy resumed');
        }
      }
      state.prevPaused=s.paused;

      banner.classList.toggle('active',!s.paused);
      banner.classList.toggle('paused',s.paused);

      if(s.paused){
        title.textContent='Strategy Paused — News Window Active';
        sub.textContent=`${s.event.name} (${s.event.region}) · resumes in ${fmtDuration(s.resumeAt-state.simNow)}`;
      } else {
        title.textContent='Strategy Active';
        sub.textContent = s.event
          ? `Next auto-pause: ${s.event.name} in ${fmtDuration(s.nextPauseStart-state.simNow)}`
          : 'No high-impact news in the pause window right now.';
      }
      return s;
    }

    function renderChecklist(){
      const grid=document.getElementById('chkGrid');
      grid.innerHTML=NEWS_TYPES.map(n=>{
        const on=state.monitored[n.key];
        return `<div class="chk-item ${on?'checked':''}" data-key="${n.key}">
          <span class="chk-box">${on?'✓':''}</span><span>${n.label}</span><span class="chk-country">${n.region}</span>
        </div>`;
      }).join('');
      grid.querySelectorAll('.chk-item').forEach(el=>el.addEventListener('click',()=>{
        const k=el.dataset.key; state.monitored[k]=!state.monitored[k];
        renderAll();
      }));
    }

    function renderRadio(){
      document.querySelectorAll('.radio-opt').forEach(el=>{
        el.classList.toggle('selected',el.dataset.val===state.posMode);
      });
    }

    function renderTimeline(s){
      const wrap=document.getElementById('timeline');
      const windowStart=state.simNow-2*3600000, windowEnd=state.simNow+48*3600000, span=windowEnd-windowStart;
      const posFor=t=>((t-windowStart)/span*100)+'%';
      let html='';
      for(let h=0;h<=48;h+=6){
        const t=state.simNow+h*3600000;
        html+=`<div class="tl-grid-line" style="left:${posFor(t)}"></div><div class="tl-grid-label" style="left:${posFor(t)}">+${h}h</div>`;
      }
      state.events.filter(e=>e.time>=windowStart&&e.time<=windowEnd).forEach(e=>{
        const monitored=state.monitored[e.key];
        if(e.impact==='high'&&monitored){
          const ps=e.time-PAUSE_BEFORE, pe=e.time+RESUME_AFTER;
          html+=`<div class="tl-band" style="left:${posFor(Math.max(ps,windowStart))};width:${(Math.min(pe,windowEnd)-Math.max(ps,windowStart))/span*100}%"></div>`;
        }
        html+=`<div class="tl-marker ${e.impact}" style="left:${posFor(e.time)}" title="${e.name}"></div>`;
        html+=`<div class="tl-dot-label" style="left:${posFor(e.time)}">${e.key}</div>`;
      });
      html+=`<div class="tl-now" style="left:${posFor(state.simNow)}"></div>`;
      wrap.innerHTML=html;
    }

    function renderCalendar(s){
      const body=document.getElementById('calBody');
      body.innerHTML=state.events.map(e=>{
        const ps=e.time-PAUSE_BEFORE, pe=e.time+RESUME_AFTER;
        let status;
        if(e.impact==='high'&&state.monitored[e.key]&&state.simNow>=ps&&state.simNow<=pe)status=`<span class="badge window">PAUSE WINDOW</span>`;
        else if(e.time<state.simNow)status=`<span class="badge passed">PASSED</span>`;
        else status=`<span class="badge upcoming">UPCOMING</span>`;
        return `<tr>
          <td>${fmtTime(e.time)}</td>
          <td>${e.name}${!state.monitored[e.key]?' <span style="color:var(--textFaint)">(unmonitored)</span>':''}</td>
          <td>${e.region}</td>
          <td><span class="badge ${e.impact}">${e.impact.toUpperCase()}</span></td>
          <td>${status}</td>
        </tr>`;
      }).join('');
    }

    function renderAutoLog(){
      const wrap=document.getElementById('autoLog');
      if(!state.autoLog.length){wrap.innerHTML='<div class="empty">No pause/resume events yet</div>';return;}
      wrap.innerHTML=[...state.autoLog].slice(-40).map(l=>`<div class="log-item"><span class="t">${fmtTime(l.t)}</span><span>${l.msg}</span></div>`).join('');
    }

    function renderClock(){
      document.getElementById('clockText').textContent=fmtTime(state.simNow);
    }

    function renderAll(){
      const s=renderStatus();
      renderChecklist(); renderRadio(); renderTimeline(s); renderCalendar(s); renderAutoLog(); renderClock();
    }

    /* ---------------- controls ---------------- */
    document.getElementById('filterToggle').addEventListener('click',(e)=>{
      state.filterOn=!state.filterOn;
      e.currentTarget.classList.toggle('on',state.filterOn);
      logAuto(state.filterOn?'News Filter turned ON':'News Filter turned OFF');
      renderAll();
    });
    document.getElementById('simPosToggle').addEventListener('click',(e)=>{
      state.simulateOpenPos=!state.simulateOpenPos;
      e.currentTarget.classList.toggle('on',state.simulateOpenPos);
      renderAll();
    });
    document.getElementById('radioRow').addEventListener('click',(e)=>{
      const opt=e.target.closest('.radio-opt'); if(!opt)return;
      state.posMode=opt.dataset.val; renderAll();
    });
    document.getElementById('btnFwd1').addEventListener('click',()=>{state.simNow+=3600000;renderAll();});
    document.getElementById('btnFwd6').addEventListener('click',()=>{state.simNow+=6*3600000;renderAll();});
    document.getElementById('btnJump').addEventListener('click',()=>{
      const s=computeState();
      if(s.paused){toast('Already inside a pause window');return;}
      if(!s.event){toast('No upcoming monitored high-impact events');return;}
      state.simNow=s.nextPauseStart+60000;
      renderAll();
    });
    document.getElementById('btnReset').addEventListener('click',()=>{
      state.simNow=REAL_START; state.autoLog=[]; state.prevPaused=false;
      renderAll();
      toast('Simulation reset');
    });

    /* init */
    renderAll();

    return () => {
      _timers.forEach((id) => { clearInterval(id); clearTimeout(id); });
      _winCleanups.forEach((fn) => fn());
      root.innerHTML = "";
    };
  }, []);

  return (
    <>
      <style jsx global>{CSS}</style>
      <div ref={rootRef} className="page-root" />
    </>
  );
}
