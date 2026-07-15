"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<div class=\"field\"><label>CAPITAL</label><input id=\"capitalInput\" inputmode=\"numeric\" value=\"10000\"/></div>\n<button class=\"btn btn-primary\" id=\"btnRun\">\u25b6 Run Backtest</button>\n<button class=\"btn\" id=\"btnCsv\">\u2b07 CSV</button>\n<button class=\"btn\" id=\"btnPdf\">\u2b07 PDF</button>\n</div>\n\n<div class=\"wrap\">\n<div class=\"section-title\" id=\"strategyLabel\">BTC EMA Crossover Strategy \u00b7 Jan 2025 \u2013 Feb 2026 \u00b7 Daily</div>\n<div class=\"hero-grid\" id=\"heroGrid\"></div>\n<div class=\"section-title\">Performance metrics</div>\n<div class=\"stat-grid\" id=\"statGrid\"></div>\n<div class=\"section-title\">Equity &amp; balance</div>\n<div class=\"card\">\n<div class=\"card-header\">\n<h3>Equity Curve vs Balance</h3>\n<div class=\"legend\">\n<span><i class=\"dot\" style=\"background:#29D3C6\"></i>Equity</span>\n<span><i class=\"dot\" style=\"background:#7C8AA0\"></i>Balance</span>\n</div>\n</div>\n<canvas height=\"220\" id=\"equityCanvas\"></canvas>\n</div>\n<div class=\"two-col\" style=\"margin-top:14px;\">\n<div class=\"card\">\n<div class=\"card-header\"><h3>Monthly performance</h3></div>\n<canvas height=\"180\" id=\"monthlyCanvas\"></canvas>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Yearly performance</h3></div>\n<div id=\"yearlyList\"></div>\n</div>\n</div>\n<div class=\"section-title\">Trade list</div>\n<div class=\"card\">\n<div class=\"trade-scroll\">\n<table>\n<thead><tr>\n<th>#</th><th>Side</th><th>Entry date</th><th>Entry px</th><th>Exit date</th><th>Exit px</th><th>Qty</th><th>P&amp;L</th><th>P&amp;L %</th><th>Days</th>\n</tr></thead>\n<tbody id=\"tradeBody\"></tbody>\n</table>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;margin-left:2px;}\n.crumb b{color:var(--textMuted);font-weight:500;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.topbar .spacer{flex:1;}\n.topbar .field{display:flex;align-items:center;gap:6px;background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:5px 10px;}\n.topbar .field label{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.topbar .field input{background:transparent;border:none;color:var(--text);font-size:12.5px;width:88px;outline:none;font-family:'JetBrains Mono',monospace;}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 13px;font-size:12px;cursor:pointer;white-space:nowrap;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-primary{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);font-weight:700;}\n.btn-primary:hover{filter:brightness(1.08);}\n\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 60px;}\n.section-title{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;color:var(--textMuted);text-transform:uppercase;letter-spacing:.04em;margin:26px 0 10px;}\n\n.hero-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}\n@media (max-width:800px){.hero-grid{grid-template-columns:repeat(2,1fr);}}\n.hero-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px 18px;}\n.hero-card .lbl{font-size:11px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;}\n.hero-card .val{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;margin-top:6px;}\n.pos{color:var(--green);} .neg{color:var(--red);} .neu{color:var(--text);}\n\n.stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;}\n@media (max-width:800px){.stat-grid{grid-template-columns:repeat(2,1fr);}}\n.stat-card{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;}\n.stat-card .lbl{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.stat-card .val{font-family:'JetBrains Mono',monospace;font-size:15px;margin-top:5px;font-weight:500;}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\n.legend{display:flex;gap:14px;font-size:11px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;}\n.legend span{display:flex;align-items:center;gap:5px;}\n.legend .dot{width:8px;height:8px;border-radius:99px;display:inline-block;}\ncanvas{display:block;width:100%;}\n\n.two-col{display:grid;grid-template-columns:2fr 1fr;gap:14px;}\n@media (max-width:900px){.two-col{grid-template-columns:1fr;}}\n\ntable{width:100%;border-collapse:collapse;font-size:12px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10.5px;text-transform:uppercase;padding:7px 8px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--surface);}\ntd{padding:8px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:700;}\n.badge.long{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.short{background:rgba(248,113,113,.15);color:var(--red);}\n.trade-scroll{max-height:360px;overflow-y:auto;}\n\n.yearly-row{display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);font-size:12.5px;}\n.yearly-row:last-child{border-bottom:none;}\n.yearly-row .y{font-family:'Space Grotesk',sans-serif;font-weight:600;}\n.yearly-row .m{color:var(--textMuted);font-family:'JetBrains Mono',monospace;font-size:11px;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function BacktestPage() {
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
    function fmtPct(n){return (n>=0?'+':'')+n.toFixed(2)+'%';}
    function fmtNum(n){return n.toLocaleString('en-US',{maximumFractionDigits:2});}

    /* ---------------- data generation ---------------- */
    function genDailyCandles(days,startPrice){
      const candles=[]; let price=startPrice;
      let t=Date.now()-days*86400000;
      const trendPhase=Math.random()*Math.PI*2;
      for(let i=0;i<days;i++){
        const trend=Math.sin(trendPhase+i/38)*0.006;
        const noise=(Math.random()-0.5)*0.028;
        const change=price*(trend+noise);
        const open=price;
        const close=Math.max(1,open+change);
        const high=Math.max(open,close)+Math.random()*price*0.012;
        const low=Math.max(0.5,Math.min(open,close)-Math.random()*price*0.012);
        candles.push({t,o:open,h:high,l:low,c:close});
        price=close; t+=86400000;
      }
      return candles;
    }
    function ema(vals,period){const k=2/(period+1);const out=[];vals.forEach((v,i)=>{out.push(i===0?v:v*k+out[i-1]*(1-k));});return out;}

    /* ---------------- backtest engine ---------------- */
    function runBacktest(candles,initialCapital){
      const closes=candles.map(c=>c.c);
      const ema9=ema(closes,9), ema21=ema(closes,21);
      let balance=initialCapital, position=null;
      const trades=[]; const equityCurve=[]; const balanceCurve=[];

      function openTrade(side,idx,price){
        const qty=(balance*0.15)/price;
        position={side,entryIdx:idx,entryPrice:price,entryDate:candles[idx].t,qty};
      }
      function closeTrade(idx,price){
        const pnl=position.side==='long'?position.qty*(price-position.entryPrice):position.qty*(position.entryPrice-price);
        balance+=pnl;
        trades.push({
          side:position.side, entryDate:position.entryDate, entryPrice:position.entryPrice,
          exitDate:candles[idx].t, exitPrice:price, qty:position.qty, pnl,
          pnlPct: pnl/(position.qty*position.entryPrice)*100,
          durationDays: Math.max(0,Math.round((candles[idx].t-position.entryDate)/86400000))
        });
        position=null;
      }

      for(let i=21;i<candles.length;i++){
        const prevDiff=ema9[i-1]-ema21[i-1], diff=ema9[i]-ema21[i];
        const crossUp=prevDiff<=0&&diff>0, crossDown=prevDiff>=0&&diff<0;
        const price=candles[i].c;
        if(crossUp){ if(position&&position.side==='short')closeTrade(i,price); if(!position)openTrade('long',i,price); }
        else if(crossDown){ if(position&&position.side==='long')closeTrade(i,price); if(!position)openTrade('short',i,price); }
        let unreal=0;
        if(position)unreal=position.side==='long'?position.qty*(price-position.entryPrice):position.qty*(position.entryPrice-price);
        equityCurve.push({t:candles[i].t,v:balance+unreal});
        balanceCurve.push({t:candles[i].t,v:balance});
      }
      if(position){
        const last=candles[candles.length-1];
        closeTrade(candles.length-1,last.c);
        if(equityCurve.length)equityCurve[equityCurve.length-1].v=balance;
        if(balanceCurve.length)balanceCurve[balanceCurve.length-1].v=balance;
      }
      return {trades,equityCurve,balanceCurve,finalBalance:balance};
    }

    /* ---------------- stats ---------------- */
    function computeStats(trades,equityCurve,initialCapital,finalBalance){
      const wins=trades.filter(t=>t.pnl>0), losses=trades.filter(t=>t.pnl<=0);
      const grossProfit=wins.reduce((a,t)=>a+t.pnl,0);
      const grossLoss=losses.reduce((a,t)=>a+t.pnl,0);
      const netProfit=grossProfit+grossLoss;
      const profitFactor=grossLoss!==0?grossProfit/Math.abs(grossLoss):grossProfit>0?Infinity:0;
      const winRate=trades.length?wins.length/trades.length*100:0;
      const lossRate=trades.length?losses.length/trades.length*100:0;
      const avgWin=wins.length?grossProfit/wins.length:0;
      const avgLoss=losses.length?grossLoss/losses.length:0;
      const largestWin=trades.length?Math.max(...trades.map(t=>t.pnl)):0;
      const largestLoss=trades.length?Math.min(...trades.map(t=>t.pnl)):0;

      const eq=equityCurve.map(e=>e.v);
      let peak=eq[0]||initialCapital, maxDD=0;
      eq.forEach(v=>{peak=Math.max(peak,v);const dd=peak>0?(peak-v)/peak*100:0;maxDD=Math.max(maxDD,dd);});
      let trough=eq[0]||initialCapital, maxRU=0;
      eq.forEach(v=>{trough=Math.min(trough,v);const ru=trough>0?(v-trough)/trough*100:0;maxRU=Math.max(maxRU,ru);});

      const rets=[]; for(let i=1;i<eq.length;i++)rets.push((eq[i]-eq[i-1])/(eq[i-1]||1));
      const mean=arr=>arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:0;
      const stdev=arr=>{const m=mean(arr);return Math.sqrt(mean(arr.map(x=>(x-m)*(x-m))));};
      const sd=stdev(rets);
      const sharpe=sd>0?mean(rets)/sd*Math.sqrt(252):0;
      const negRets=rets.filter(r=>r<0);
      const downside=negRets.length?Math.sqrt(mean(negRets.map(x=>x*x))):0;
      const sortino=downside>0?mean(rets)/downside*Math.sqrt(252):0;
      const netProfitPct=initialCapital>0?netProfit/initialCapital*100:0;
      const calmar=maxDD>0?netProfitPct/maxDD:0;

      return {netProfit,grossProfit,grossLoss,profitFactor,winRate,lossRate,totalTrades:trades.length,
        winningTrades:wins.length,losingTrades:losses.length,avgWin,avgLoss,largestWin,largestLoss,
        maxDD,maxRU,sharpe,sortino,calmar,netProfitPct};
    }

    function monthlyBreakdown(trades){
      const map={};
      trades.forEach(t=>{
        const d=new Date(t.exitDate);
        const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
        map[key]=(map[key]||0)+t.pnl;
      });
      return Object.entries(map).sort((a,b)=>a[0]<b[0]?-1:1);
    }
    function yearlyBreakdown(trades){
      const map={};
      trades.forEach(t=>{
        const y=new Date(t.exitDate).getFullYear();
        if(!map[y])map[y]={pnl:0,count:0,wins:0};
        map[y].pnl+=t.pnl; map[y].count++; if(t.pnl>0)map[y].wins++;
      });
      return Object.entries(map).sort((a,b)=>a[0]-b[0]);
    }

    /* ---------------- rendering ---------------- */
    function fitCanvas(canvas,fixedH){
      const dpr=window.devicePixelRatio||1;
      const rect=canvas.parentElement.getBoundingClientRect();
      const h=fixedH||canvas.height||180;
      canvas.width=rect.width*dpr; canvas.height=h*dpr;
      canvas.style.width=rect.width+'px'; canvas.style.height=h+'px';
      const c=canvas.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
      return {w:rect.width,h};
    }

    function renderHero(stats){
      const grid=document.getElementById('heroGrid');
      const items=[
        {lbl:'NET PROFIT',val:fmtMoney(stats.netProfit),tone:stats.netProfit>=0?'pos':'neg'},
        {lbl:'PROFIT FACTOR',val:isFinite(stats.profitFactor)?stats.profitFactor.toFixed(2):'∞',tone:'neu'},
        {lbl:'WIN RATE',val:stats.winRate.toFixed(1)+'%',tone:'neu'},
        {lbl:'TOTAL TRADES',val:stats.totalTrades,tone:'neu'},
      ];
      grid.innerHTML=items.map(i=>`<div class="hero-card"><div class="lbl">${i.lbl}</div><div class="val ${i.tone}">${i.val}</div></div>`).join('');
    }

    function renderStatGrid(stats){
      const g=document.getElementById('statGrid');
      const items=[
        ['Gross Profit',fmtMoney(stats.grossProfit),'pos'],
        ['Gross Loss',fmtMoney(stats.grossLoss),'neg'],
        ['Loss Rate',stats.lossRate.toFixed(1)+'%','neu'],
        ['Winning Trades',stats.winningTrades,'pos'],
        ['Losing Trades',stats.losingTrades,'neg'],
        ['Avg Winning Trade',fmtMoney(stats.avgWin),'pos'],
        ['Avg Losing Trade',fmtMoney(stats.avgLoss),'neg'],
        ['Largest Win',fmtMoney(stats.largestWin),'pos'],
        ['Largest Loss',fmtMoney(stats.largestLoss),'neg'],
        ['Max Drawdown',stats.maxDD.toFixed(2)+'%','neg'],
        ['Max Run-up',stats.maxRU.toFixed(2)+'%','pos'],
        ['Sharpe Ratio',stats.sharpe.toFixed(2),'neu'],
        ['Sortino Ratio',stats.sortino.toFixed(2),'neu'],
        ['Calmar Ratio',stats.calmar.toFixed(2),'neu'],
      ];
      g.innerHTML=items.map(([l,v,t])=>`<div class="stat-card"><div class="lbl">${l.toUpperCase()}</div><div class="val ${t}">${v}</div></div>`).join('');
    }

    function renderEquityChart(equityCurve,balanceCurve){
      const canvas=document.getElementById('equityCanvas');
      const {w,h}=fitCanvas(canvas,220);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      const all=[...equityCurve.map(e=>e.v),...balanceCurve.map(e=>e.v)];
      const mn=Math.min(...all), mx=Math.max(...all);
      const pad=(mx-mn)*0.08||1;
      const top=10,bottom=h-20;
      const yFor=v=>top+(mx+pad-v)/(mx-mn+pad*2)*(bottom-top);
      const n=equityCurve.length;
      const xFor=i=>i/(n-1)*(w-4)+2;

      ctx.strokeStyle='#1B232E'; ctx.fillStyle='#4B5563'; ctx.font="9.5px 'JetBrains Mono'";
      for(let i=0;i<=3;i++){
        const v=mn+(mx-mn)*i/3; const y=yFor(v);
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
        ctx.fillText('$'+Math.round(v).toLocaleString(),4,y-2);
      }
      function line(curve,color,width){
        ctx.beginPath();
        curve.forEach((p,i)=>{const x=xFor(i),y=yFor(p.v); i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
        ctx.strokeStyle=color; ctx.lineWidth=width; ctx.stroke();
      }
      line(balanceCurve,'#7C8AA0',1.2);
      line(equityCurve,'#29D3C6',1.8);
    }

    function renderMonthlyChart(monthly){
      const canvas=document.getElementById('monthlyCanvas');
      const {w,h}=fitCanvas(canvas,180);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      if(!monthly.length)return;
      const vals=monthly.map(m=>m[1]);
      const mx=Math.max(...vals.map(Math.abs),1);
      const bw=w/monthly.length;
      const zeroY=h/2;
      ctx.strokeStyle='#232C38'; ctx.beginPath(); ctx.moveTo(0,zeroY); ctx.lineTo(w,zeroY); ctx.stroke();
      monthly.forEach(([key,pnl],i)=>{
        const bh=(Math.abs(pnl)/mx)*(h/2-16);
        const x=i*bw+bw*0.18;
        ctx.fillStyle=pnl>=0?'#34D399':'#F87171';
        ctx.fillRect(x, pnl>=0?zeroY-bh:zeroY, bw*0.64, bh);
        ctx.fillStyle='#4B5563'; ctx.font="8.5px 'JetBrains Mono'";
        ctx.save(); ctx.translate(x+bw*0.1,h-3); ctx.fillText(key.slice(2),0,0); ctx.restore();
      });
    }

    function renderYearly(yearly){
      const el=document.getElementById('yearlyList');
      el.innerHTML=yearly.map(([y,d])=>{
        const wr=d.count?(d.wins/d.count*100).toFixed(0):0;
        return `<div class="yearly-row"><div><div class="y">${y}</div><div class="m">${d.count} trades · ${wr}% win</div></div><div class="${d.pnl>=0?'pos':'neg'}" style="font-family:'JetBrains Mono',monospace;font-weight:600;">${fmtMoney(d.pnl)}</div></div>`;
      }).join('') || '<div style="color:var(--textMuted);font-size:12.5px;">No trades yet</div>';
    }

    function renderTrades(trades){
      const body=document.getElementById('tradeBody');
      const rows=[...trades].reverse();
      body.innerHTML=rows.map((t,i)=>{
        const n=trades.length-i;
        const d1=new Date(t.entryDate), d2=new Date(t.exitDate);
        const fmt=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        return `<tr>
          <td>${n}</td>
          <td><span class="badge ${t.side}">${t.side.toUpperCase()}</span></td>
          <td>${fmt(d1)}</td><td>${t.entryPrice.toFixed(2)}</td>
          <td>${fmt(d2)}</td><td>${t.exitPrice.toFixed(2)}</td>
          <td>${t.qty.toFixed(4)}</td>
          <td class="${t.pnl>=0?'pos':'neg'}">${fmtMoney(t.pnl)}</td>
          <td class="${t.pnl>=0?'pos':'neg'}">${fmtPct(t.pnlPct)}</td>
          <td>${t.durationDays}</td>
        </tr>`;
      }).join('');
    }

    /* ---------------- orchestration ---------------- */
    let CURRENT={candles:null,trades:null,equityCurve:null,balanceCurve:null,stats:null,initialCapital:10000};

    function runAndRender(){
      const capital=parseFloat(document.getElementById('capitalInput').value)||10000;
      const candles=genDailyCandles(400,60000+Math.random()*10000);
      const {trades,equityCurve,balanceCurve,finalBalance}=runBacktest(candles,capital);
      const stats=computeStats(trades,equityCurve,capital,finalBalance);
      CURRENT={candles,trades,equityCurve,balanceCurve,stats,initialCapital:capital};

      renderHero(stats);
      renderStatGrid(stats);
      renderEquityChart(equityCurve,balanceCurve);
      renderMonthlyChart(monthlyBreakdown(trades));
      renderYearly(yearlyBreakdown(trades));
      renderTrades(trades);

      const d1=new Date(candles[0].t), d2=new Date(candles[candles.length-1].t);
      const fmt=d=>d.toLocaleString('en-US',{month:'short',year:'numeric'});
      document.getElementById('strategyLabel').textContent=`BTC EMA Crossover Strategy · ${fmt(d1)} – ${fmt(d2)} · Daily · Capital ${fmtMoney(capital)}`;
    }

    document.getElementById('btnRun').addEventListener('click',()=>{runAndRender();toast('Backtest complete');});
    _winListen('resize',()=>{
      if(!CURRENT.equityCurve)return;
      renderEquityChart(CURRENT.equityCurve,CURRENT.balanceCurve);
      renderMonthlyChart(monthlyBreakdown(CURRENT.trades));
    });

    /* CSV export */
    document.getElementById('btnCsv').addEventListener('click',()=>{
      if(!CURRENT.trades){toast('Run a backtest first');return;}
      const header=['#','Side','Entry Date','Entry Price','Exit Date','Exit Price','Qty','PnL','PnL %','Duration Days'];
      const rows=CURRENT.trades.map((t,i)=>[i+1,t.side,new Date(t.entryDate).toISOString().slice(0,10),t.entryPrice.toFixed(2),
        new Date(t.exitDate).toISOString().slice(0,10),t.exitPrice.toFixed(2),t.qty.toFixed(6),t.pnl.toFixed(2),t.pnlPct.toFixed(2),t.durationDays]);
      const csv=[header,...rows].map(r=>r.join(',')).join('\n');
      const blob=new Blob([csv],{type:'text/csv'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a'); a.href=url; a.download='backtest_trades.csv'; a.click();
      URL.revokeObjectURL(url);
      toast('CSV exported');
    });

    /* PDF export */
    document.getElementById('btnPdf').addEventListener('click',()=>{
      if(!CURRENT.stats){toast('Run a backtest first');return;}
      if(!window.jspdf){toast('PDF library failed to load');return;}
      const {jsPDF}=window.jspdf;
      const doc=new jsPDF({unit:'pt',format:'a4'});
      const s=CURRENT.stats;
      doc.setFont('helvetica','bold'); doc.setFontSize(16);
      doc.text('MK Trader Pro — Backtesting Report',40,48);
      doc.setFontSize(10); doc.setFont('helvetica','normal'); doc.setTextColor(90);
      doc.text(document.getElementById('strategyLabel').textContent,40,66);

      const lines=[
        ['Net Profit',fmtMoney(s.netProfit)],['Profit Factor',isFinite(s.profitFactor)?s.profitFactor.toFixed(2):'inf'],
        ['Win Rate',s.winRate.toFixed(1)+'%'],['Total Trades',s.totalTrades],
        ['Gross Profit',fmtMoney(s.grossProfit)],['Gross Loss',fmtMoney(s.grossLoss)],
        ['Avg Win',fmtMoney(s.avgWin)],['Avg Loss',fmtMoney(s.avgLoss)],
        ['Largest Win',fmtMoney(s.largestWin)],['Largest Loss',fmtMoney(s.largestLoss)],
        ['Max Drawdown',s.maxDD.toFixed(2)+'%'],['Max Run-up',s.maxRU.toFixed(2)+'%'],
        ['Sharpe Ratio',s.sharpe.toFixed(2)],['Sortino Ratio',s.sortino.toFixed(2)],['Calmar Ratio',s.calmar.toFixed(2)],
      ];
      doc.setTextColor(20);
      let y=95;
      lines.forEach(([l,v],i)=>{
        const col=i%2, row=Math.floor(i/2);
        const x=40+col*260;
        const yy=y+row*18;
        doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(120);
        doc.text(l,x,yy);
        doc.setFont('helvetica','bold'); doc.setTextColor(20);
        doc.text(String(v),x+150,yy);
      });

      const chartY=95+Math.ceil(lines.length/2)*18+24;
      doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(20);
      doc.text('Equity Curve',40,chartY);
      const equityCanvas=document.getElementById('equityCanvas');
      try{
        const img=equityCanvas.toDataURL('image/png');
        doc.addImage(img,'PNG',40,chartY+10,500,140);
      }catch(e){}

      doc.save('backtest_report.pdf');
      toast('PDF exported');
    });

    /* init */
    runAndRender();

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
