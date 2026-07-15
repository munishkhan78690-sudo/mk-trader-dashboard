"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<button class=\"btn\" id=\"btnCsv\">\u2b07 CSV</button>\n<button class=\"btn btn-cyan\" id=\"btnPdf\">\u2b07 PDF</button>\n</div>\n\n<div class=\"controls-bar\">\n<div class=\"period-tabs\" id=\"periodTabs\">\n<button class=\"period-tab active\" data-p=\"daily\">Daily</button>\n<button class=\"period-tab\" data-p=\"weekly\">Weekly</button>\n<button class=\"period-tab\" data-p=\"monthly\">Monthly</button>\n<button class=\"period-tab\" data-p=\"yearly\">Yearly</button>\n</div>\n<div class=\"nav-arrows\">\n<button class=\"nav-btn\" id=\"btnPrev\">\u2190</button>\n<span class=\"period-label\" id=\"periodLabel\">\u2014</span>\n<button class=\"nav-btn\" id=\"btnNext\">\u2192</button>\n</div>\n<div class=\"spacer\"></div>\n<button class=\"btn\" id=\"btnToday\">Today</button>\n</div>\n<div class=\"wrap\">\n<div class=\"hero-grid\" id=\"heroGrid\"></div>\n<div class=\"section-title\">Breakdown</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3 id=\"chartTitle\">P&amp;L by hour</h3></div>\n<canvas height=\"200\" id=\"breakdownCanvas\"></canvas>\n</div>\n<div class=\"section-title\">Additional metrics</div>\n<div class=\"stat-grid\" id=\"statGrid\"></div>\n<div class=\"section-title\">Trade activity</div>\n<div class=\"card\">\n<div class=\"trade-scroll\">\n<table>\n<thead><tr><th>Time</th><th>Symbol</th><th>Side</th><th>Qty</th><th>Price</th><th>P&amp;L</th></tr></thead>\n<tbody id=\"tradeBody\"></tbody>\n</table>\n<div class=\"empty\" id=\"tradeEmpty\" style=\"display:none;\">No trades in this period</div>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:12px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.spacer{flex:1;}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 13px;font-size:12px;cursor:pointer;font-weight:600;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-cyan{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);}\n\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n.controls-bar{display:flex;align-items:center;gap:12px;padding:14px 18px;flex-wrap:wrap;border-bottom:1px solid var(--border);}\n.period-tabs{display:flex;gap:2px;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:3px;}\n.period-tab{background:transparent;border:none;color:var(--textMuted);font-size:12px;padding:7px 14px;border-radius:6px;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-weight:600;}\n.period-tab.active{background:var(--cyan);color:#0A0E13;}\n.nav-arrows{display:flex;align-items:center;gap:8px;}\n.nav-btn{background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:7px;width:32px;height:32px;cursor:pointer;font-size:14px;}\n.nav-btn:hover:not(:disabled){border-color:var(--borderLight);}\n.nav-btn:disabled{opacity:.35;cursor:default;}\n.period-label{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;min-width:170px;text-align:center;}\n.spacer{flex:1;}\n\n.wrap{max-width:1180px;margin:0 auto;padding:20px 18px 60px;}\n.section-title{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;color:var(--textMuted);text-transform:uppercase;letter-spacing:.04em;margin:24px 0 10px;}\n\n.hero-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}\n@media (max-width:800px){.hero-grid{grid-template-columns:repeat(2,1fr);}}\n.hero-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px 18px;}\n.hero-card .lbl{font-size:11px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;}\n.hero-card .val{font-family:'Space Grotesk',sans-serif;font-size:23px;font-weight:700;margin-top:6px;}\n.pos{color:var(--green);} .neg{color:var(--red);} .neu{color:var(--text);}\n\n.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}\n@media (max-width:700px){.stat-grid{grid-template-columns:1fr 1fr;}}\n.stat-card{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;}\n.stat-card .lbl{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.stat-card .val{font-family:'JetBrains Mono',monospace;font-size:15px;margin-top:5px;font-weight:500;}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\ncanvas{display:block;width:100%;}\n\ntable{width:100%;border-collapse:collapse;font-size:12px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10px;text-transform:uppercase;padding:7px 8px;border-bottom:1px solid var(--border);}\ntd{padding:8px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:700;}\n.badge.long{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.short{background:rgba(248,113,113,.15);color:var(--red);}\n.trade-scroll{max-height:360px;overflow-y:auto;}\n.empty{color:var(--textFaint);font-size:12px;padding:24px 4px;text-align:center;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function ReportsPage() {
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

    if (typeof window !== "undefined" && !window.jspdf && !document.getElementById("_jspdf_cdn")) {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.id = "_jspdf_cdn";
      document.head.appendChild(s);
    }

    // ---- ported page script (mechanically transformed: setInterval/setTimeout/
    // window.addEventListener are tracked above so navigating away cleans up) ----
    /* ---------------- ticker ---------------- */

    function toast(msg){
      const el=document.getElementById('toast');
      el.textContent=msg; el.classList.add('show');
      clearTimeout(toast._t); toast._t=_setTimeout(()=>el.classList.remove('show'),2200);
    }
    function fmtMoney(n){const s=n<0?'-':'';return s+'$'+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2});}
    function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}

    /* ---------------- mock trade activity (2 years) ---------------- */
    function generateTrades(count,spanDays){
      const trades=[]; const now=Date.now();
      for(let i=0;i<count;i++){
        const t=now-Math.random()*spanDays*86400000;
        const symbol=pick(['BTC/USDT','ETH/USDT','SOL/USDT']);
        const side=Math.random()>0.5?'long':'short';
        const qty=+(Math.random()*0.4+0.01).toFixed(4);
        const price=symbol==='BTC/USDT'?50000+Math.random()*30000:symbol==='ETH/USDT'?2000+Math.random()*2000:80+Math.random()*150;
        const pnlPct=(Math.random()-0.44)*8;
        const pnl=qty*price*pnlPct/100;
        trades.push({t,symbol,side,qty,price,pnl});
      }
      return trades.sort((a,b)=>a.t-b.t);
    }
    const ALL_TRADES=generateTrades(1600,730);

    /* ---------------- period logic ---------------- */
    let periodType='daily';
    let refDate=new Date();

    function getRange(type,ref){
      const d=new Date(ref);
      if(type==='daily'){
        const start=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
        return {start,end:start+86400000,label:d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})};
      }
      if(type==='weekly'){
        const day=d.getDay(); const diffToMon=(day===0?-6:1-day);
        const start=new Date(d.getFullYear(),d.getMonth(),d.getDate()+diffToMon).getTime();
        const end=start+7*86400000;
        const endLabel=new Date(end-86400000);
        return {start,end,label:`${new Date(start).toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${endLabel.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`};
      }
      if(type==='monthly'){
        const start=new Date(d.getFullYear(),d.getMonth(),1).getTime();
        const end=new Date(d.getFullYear(),d.getMonth()+1,1).getTime();
        return {start,end,label:d.toLocaleDateString('en-US',{month:'long',year:'numeric'})};
      }
      const start=new Date(d.getFullYear(),0,1).getTime();
      const end=new Date(d.getFullYear()+1,0,1).getTime();
      return {start,end,label:String(d.getFullYear())};
    }
    function shiftRef(type,ref,dir){
      const d=new Date(ref);
      if(type==='daily')d.setDate(d.getDate()+dir);
      else if(type==='weekly')d.setDate(d.getDate()+7*dir);
      else if(type==='monthly')d.setMonth(d.getMonth()+dir);
      else d.setFullYear(d.getFullYear()+dir);
      return d;
    }

    function filterTrades(range){return ALL_TRADES.filter(t=>t.t>=range.start&&t.t<range.end);}

    function computeStats(trades){
      const wins=trades.filter(t=>t.pnl>0);
      const netPnl=trades.reduce((a,t)=>a+t.pnl,0);
      const winRate=trades.length?wins.length/trades.length*100:0;
      const volume=trades.reduce((a,t)=>a+t.qty*t.price,0);
      const avgTrade=trades.length?netPnl/trades.length:0;
      const best=trades.length?Math.max(...trades.map(t=>t.pnl)):0;
      const worst=trades.length?Math.min(...trades.map(t=>t.pnl)):0;
      return {netPnl,totalTrades:trades.length,winRate,volume,avgTrade,best,worst};
    }

    function breakdown(type,trades,range){
      if(type==='daily'){
        const buckets=Array.from({length:24},(_,h)=>({label:h+'h',pnl:0}));
        trades.forEach(t=>{buckets[new Date(t.t).getHours()].pnl+=t.pnl;});
        return buckets;
      }
      if(type==='weekly'){
        const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
        const buckets=days.map(d=>({label:d,pnl:0}));
        trades.forEach(t=>{let day=new Date(t.t).getDay(); day=day===0?6:day-1; buckets[day].pnl+=t.pnl;});
        return buckets;
      }
      if(type==='monthly'){
        const daysInMonth=new Date(new Date(range.start).getFullYear(),new Date(range.start).getMonth()+1,0).getDate();
        const buckets=Array.from({length:daysInMonth},(_,i)=>({label:String(i+1),pnl:0}));
        trades.forEach(t=>{buckets[new Date(t.t).getDate()-1].pnl+=t.pnl;});
        return buckets;
      }
      const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const buckets=months.map(m=>({label:m,pnl:0}));
      trades.forEach(t=>{buckets[new Date(t.t).getMonth()].pnl+=t.pnl;});
      return buckets;
    }

    const CHART_TITLES={daily:'P&L by hour',weekly:'P&L by day',monthly:'P&L by day of month',yearly:'P&L by month'};

    /* ---------------- rendering ---------------- */
    function fitCanvas(canvas,fixedH){
      const dpr=window.devicePixelRatio||1;
      const rect=canvas.parentElement.getBoundingClientRect();
      const h=fixedH||canvas.height||200;
      canvas.width=rect.width*dpr; canvas.height=h*dpr;
      canvas.style.width=rect.width+'px'; canvas.style.height=h+'px';
      const c=canvas.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
      return {w:rect.width,h};
    }

    function renderHero(stats){
      document.getElementById('heroGrid').innerHTML=`
        <div class="hero-card"><div class="lbl">NET P&amp;L</div><div class="val ${stats.netPnl>=0?'pos':'neg'}">${fmtMoney(stats.netPnl)}</div></div>
        <div class="hero-card"><div class="lbl">TOTAL TRADES</div><div class="val neu">${stats.totalTrades}</div></div>
        <div class="hero-card"><div class="lbl">WIN RATE</div><div class="val neu">${stats.winRate.toFixed(1)}%</div></div>
        <div class="hero-card"><div class="lbl">VOLUME TRADED</div><div class="val neu">${fmtMoney(stats.volume)}</div></div>
      `;
    }
    function renderStatGrid(stats){
      document.getElementById('statGrid').innerHTML=`
        <div class="stat-card"><div class="lbl">AVG TRADE</div><div class="val ${stats.avgTrade>=0?'pos':'neg'}">${fmtMoney(stats.avgTrade)}</div></div>
        <div class="stat-card"><div class="lbl">BEST TRADE</div><div class="val pos">${fmtMoney(stats.best)}</div></div>
        <div class="stat-card"><div class="lbl">WORST TRADE</div><div class="val neg">${fmtMoney(stats.worst)}</div></div>
      `;
    }
    function renderChart(buckets){
      const canvas=document.getElementById('breakdownCanvas');
      const {w,h}=fitCanvas(canvas,200);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      if(!buckets.length)return;
      const mx=Math.max(...buckets.map(b=>Math.abs(b.pnl)),1);
      const bw=w/buckets.length;
      const zeroY=h/2;
      ctx.strokeStyle='#232C38'; ctx.beginPath(); ctx.moveTo(0,zeroY); ctx.lineTo(w,zeroY); ctx.stroke();
      const skipLabel=buckets.length>20;
      buckets.forEach((b,i)=>{
        const bh=(Math.abs(b.pnl)/mx)*(h/2-16);
        const x=i*bw+bw*0.15;
        ctx.fillStyle=b.pnl>=0?'#34D399':'#F87171';
        ctx.fillRect(x,b.pnl>=0?zeroY-bh:zeroY,bw*0.7,Math.max(0,bh));
        if(!skipLabel||i%2===0){
          ctx.fillStyle='#4B5563'; ctx.font="8.5px 'JetBrains Mono'";
          ctx.save(); ctx.translate(x+bw*0.15,h-3); ctx.fillText(b.label,0,0); ctx.restore();
        }
      });
    }
    function renderTrades(trades){
      const body=document.getElementById('tradeBody');
      const empty=document.getElementById('tradeEmpty');
      if(!trades.length){body.innerHTML='';empty.style.display='block';return;}
      empty.style.display='none';
      body.innerHTML=[...trades].reverse().slice(0,300).map(t=>{
        const d=new Date(t.t);
        const timeStr=periodType==='daily'?d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
        return `<tr>
          <td>${timeStr}</td><td>${t.symbol}</td>
          <td><span class="badge ${t.side}">${t.side.toUpperCase()}</span></td>
          <td>${t.qty.toFixed(4)}</td><td>${t.price.toFixed(2)}</td>
          <td class="${t.pnl>=0?'pos':'neg'}">${fmtMoney(t.pnl)}</td>
        </tr>`;
      }).join('');
    }

    let CURRENT={trades:[],stats:null,range:null};
    function renderAll(){
      const range=getRange(periodType,refDate);
      const trades=filterTrades(range);
      const stats=computeStats(trades);
      const buckets=breakdown(periodType,trades,range);
      CURRENT={trades,stats,range};

      document.getElementById('periodLabel').textContent=range.label;
      document.getElementById('chartTitle').textContent=CHART_TITLES[periodType];
      renderHero(stats);
      renderStatGrid(stats);
      renderChart(buckets);
      renderTrades(trades);

      document.getElementById('btnNext').disabled = range.end>Date.now();
    }

    /* ---------------- controls ---------------- */
    document.getElementById('periodTabs').addEventListener('click',(e)=>{
      const b=e.target.closest('.period-tab'); if(!b)return;
      periodType=b.dataset.p;
      document.querySelectorAll('.period-tab').forEach(t=>t.classList.toggle('active',t===b));
      refDate=new Date();
      renderAll();
    });
    document.getElementById('btnPrev').addEventListener('click',()=>{refDate=shiftRef(periodType,refDate,-1);renderAll();});
    document.getElementById('btnNext').addEventListener('click',()=>{
      const next=shiftRef(periodType,refDate,1);
      if(getRange(periodType,next).start>Date.now())return;
      refDate=next; renderAll();
    });
    document.getElementById('btnToday').addEventListener('click',()=>{refDate=new Date();renderAll();});
    _winListen('resize',()=>{renderChart(breakdown(periodType,CURRENT.trades,CURRENT.range));});

    /* ---------------- export ---------------- */
    document.getElementById('btnCsv').addEventListener('click',()=>{
      if(!CURRENT.trades.length){toast('No trades in this period to export');return;}
      const header=['Time','Symbol','Side','Qty','Price','PnL'];
      const rows=CURRENT.trades.map(t=>[new Date(t.t).toISOString(),t.symbol,t.side,t.qty.toFixed(6),t.price.toFixed(2),t.pnl.toFixed(2)]);
      const csv=[header,...rows].map(r=>r.join(',')).join('\n');
      const blob=new Blob([csv],{type:'text/csv'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a'); a.href=url; a.download=`report_${periodType}_${CURRENT.range.label.replace(/[^a-z0-9]/gi,'_')}.csv`; a.click();
      URL.revokeObjectURL(url);
      toast('CSV exported');
    });
    document.getElementById('btnPdf').addEventListener('click',()=>{
      if(!window.jspdf){toast('PDF library failed to load');return;}
      const {jsPDF}=window.jspdf;
      const doc=new jsPDF({unit:'pt',format:'a4'});
      const s=CURRENT.stats;
      doc.setFont('helvetica','bold'); doc.setFontSize(16);
      doc.text('MK Trader Pro — Reports & Analytics',40,48);
      doc.setFontSize(10); doc.setFont('helvetica','normal'); doc.setTextColor(90);
      doc.text(`${periodType.charAt(0).toUpperCase()+periodType.slice(1)} report · ${CURRENT.range.label}`,40,66);

      const lines=[
        ['Net P&L',fmtMoney(s.netPnl)],['Total Trades',s.totalTrades],
        ['Win Rate',s.winRate.toFixed(1)+'%'],['Volume Traded',fmtMoney(s.volume)],
        ['Avg Trade',fmtMoney(s.avgTrade)],['Best Trade',fmtMoney(s.best)],
        ['Worst Trade',fmtMoney(s.worst)],
      ];
      doc.setTextColor(20);
      let y=95;
      lines.forEach(([l,v],i)=>{
        const col=i%2, row=Math.floor(i/2);
        const x=40+col*260, yy=y+row*18;
        doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(120);
        doc.text(l,x,yy);
        doc.setFont('helvetica','bold'); doc.setTextColor(20);
        doc.text(String(v),x+150,yy);
      });

      const chartY=95+Math.ceil(lines.length/2)*18+24;
      doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(20);
      doc.text(CHART_TITLES[periodType],40,chartY);
      try{
        const img=document.getElementById('breakdownCanvas').toDataURL('image/png');
        doc.addImage(img,'PNG',40,chartY+10,500,140);
      }catch(e){}

      doc.save(`report_${periodType}.pdf`);
      toast('PDF exported');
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
