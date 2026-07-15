"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<div class=\"hstat\"><span class=\"l\">VIRTUAL BALANCE</span><span class=\"v\" id=\"statBalance\">$10,000.00</span></div>\n<div class=\"hstat\"><span class=\"l\">LIVE P&amp;L</span><span class=\"v\" id=\"statPnl\">$0.00</span></div>\n<div class=\"hstat\"><span class=\"l\">EQUITY</span><span class=\"v\" id=\"statEquity\">$10,000.00</span></div>\n<button class=\"btn btn-run\" id=\"btnRun\">\u25b6 Start Paper Trading</button>\n<button class=\"btn btn-deploy\" id=\"btnDeploy\"><span class=\"pulse\"></span> Deploy Live</button>\n</div>\n\n<div class=\"status-bar\">\n<span class=\"status-dot\" id=\"statusDot\"></span>\n<span id=\"statusText\">Paused \u2014 press Start to begin simulated live data</span>\n</div>\n<div class=\"wrap\">\n<div>\n<div class=\"card\">\n<div class=\"card-header\">\n<h3>BTC/USDT \u00b7 1m \u00b7 BTC EMA Crossover Strategy</h3>\n<span class=\"price-now\" id=\"priceNow\">\u2014</span>\n</div>\n<canvas height=\"280\" id=\"chartCanvas\"></canvas>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Equity curve (live)</h3></div>\n<canvas height=\"120\" id=\"equityCanvas\"></canvas>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Real-time orders</h3></div>\n<div class=\"log-scroll\" id=\"orderLog\"><div class=\"empty\">No orders yet \u2014 start paper trading to see live execution</div></div>\n</div>\n</div>\n<div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Open positions</h3></div>\n<div class=\"pos-scroll\">\n<table>\n<thead><tr><th>Side</th><th>Entry</th><th>Current</th><th>P&amp;L</th></tr></thead>\n<tbody id=\"openBody\"></tbody>\n</table>\n<div class=\"empty\" id=\"openEmpty\">No open positions</div>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Closed positions \u00b7 trade history</h3></div>\n<div class=\"trade-scroll\">\n<table>\n<thead><tr><th>Side</th><th>Entry</th><th>Exit</th><th>P&amp;L</th></tr></thead>\n<tbody id=\"closedBody\"></tbody>\n</table>\n<div class=\"empty\" id=\"closedEmpty\">No closed trades yet</div>\n</div>\n</div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"modalBackdrop\">\n<div class=\"modal\">\n<h2>\ud83d\ude80 Deploy to Live Trading</h2>\n<p>This loads <b style=\"color:var(--text)\">BTC EMA Crossover Strategy</b> into the Live Trading page exactly as it ran here. You'll connect your Delta Exchange API keys and press Start Strategy to go live with real capital.</p>\n<div class=\"row\">\n<button class=\"btn\" id=\"modalCancel\">Cancel</button>\n<button class=\"btn btn-deploy\" id=\"modalConfirm\" style=\"padding:9px 16px;\">Continue to Live Trading \u2192</button>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:14px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;flex:none;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb b{color:var(--textMuted);font-weight:500;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.spacer{flex:1;}\n.hstat{display:flex;flex-direction:column;align-items:flex-end;line-height:1.25;}\n.hstat .l{font-size:9.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.hstat .v{font-size:14px;font-family:'JetBrains Mono',monospace;font-weight:600;}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 14px;font-size:12px;cursor:pointer;white-space:nowrap;font-weight:600;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-run{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);}\n.btn-run.running{background:var(--surface2);color:var(--red);border-color:var(--red);}\n.btn-deploy{background:var(--amber);color:#0A0E13;border-color:var(--amber);display:flex;align-items:center;gap:7px;}\n.btn-deploy .pulse{width:7px;height:7px;border-radius:99px;background:#0A0E13;animation:blink 1.4s ease-in-out infinite;}\n@keyframes blink{0%,100%{opacity:1;}50%{opacity:.25;}}\n@media (prefers-reduced-motion:reduce){.btn-deploy .pulse{animation:none;}}\n\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n.status-bar{display:flex;align-items:center;gap:8px;padding:7px 18px;font-size:11.5px;color:var(--textMuted);border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;background:var(--bg);}\n.status-dot{width:7px;height:7px;border-radius:99px;background:var(--textFaint);}\n.status-dot.live{background:var(--green);animation:blink 1.4s ease-in-out infinite;}\n\n.wrap{max-width:1280px;margin:0 auto;padding:18px;display:grid;grid-template-columns:2fr 1fr;gap:14px;}\n@media (max-width:980px){.wrap{grid-template-columns:1fr;}}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:14px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\n.price-now{font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:600;}\ncanvas{display:block;width:100%;}\n\ntable{width:100%;border-collapse:collapse;font-size:11.5px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10px;text-transform:uppercase;padding:6px 6px;border-bottom:1px solid var(--border);}\ntd{padding:7px 6px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 7px;border-radius:99px;font-size:10px;font-weight:700;}\n.badge.long{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.short{background:rgba(248,113,113,.15);color:var(--red);}\n.pos{color:var(--green);} .neg{color:var(--red);} .neu{color:var(--textMuted);}\n.empty{color:var(--textFaint);font-size:12px;padding:14px 4px;text-align:center;}\n\n.log-scroll{max-height:220px;overflow-y:auto;display:flex;flex-direction:column-reverse;gap:5px;}\n.log-item{font-family:'JetBrains Mono',monospace;font-size:11px;display:flex;gap:8px;padding:4px 0;border-bottom:1px solid var(--border);}\n.log-item .t{color:var(--textFaint);min-width:58px;}\n.log-item .buy{color:var(--green);font-weight:700;}\n.log-item .sell{color:var(--red);font-weight:700;}\n\n.pos-scroll,.trade-scroll{max-height:230px;overflow-y:auto;}\n\n/* modal */\n.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:80;opacity:0;pointer-events:none;transition:opacity .2s;}\n.modal-backdrop.show{opacity:1;pointer-events:auto;}\n.modal{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:26px;max-width:420px;width:90%;}\n.modal h2{font-family:'Space Grotesk',sans-serif;font-size:17px;margin:0 0 10px;display:flex;align-items:center;gap:8px;}\n.modal p{color:var(--textMuted);font-size:13px;line-height:1.6;margin:0 0 18px;}\n.modal .row{display:flex;gap:10px;justify-content:flex-end;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function ForwardTestPage() {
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
    /* ---------------- ticker ---------------- */

    function toast(msg){
      const el=document.getElementById('toast');
      el.textContent=msg; el.classList.add('show');
      clearTimeout(toast._t); toast._t=_setTimeout(()=>el.classList.remove('show'),2200);
    }
    function fmtMoney(n){const s=n<0?'-':'';return s+'$'+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2});}
    function fmtPct(n){return (n>=0?'+':'')+n.toFixed(2)+'%';}
    function fmtTime(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0');}

    /* ---------------- state ---------------- */
    const INITIAL_CAPITAL=10000;
    const MAX_CANDLES=90;
    let state={
      balance:INITIAL_CAPITAL,
      candles:[],
      ema9:0, ema21:0, prevDiff:0, primed:false,
      positions:[],
      closedTrades:[],
      orderLog:[],
      equityCurve:[],
      running:false,
      timer:null,
    };

    function seed(){
      let price=67000+Math.random()*3000;
      let t=Date.now()-40*60000;
      for(let i=0;i<40;i++){
        const change=price*(Math.random()-0.5)*0.006;
        const open=price, close=Math.max(1,open+change);
        const high=Math.max(open,close)+Math.random()*price*0.002;
        const low=Math.min(open,close)-Math.random()*price*0.002;
        state.candles.push({t,o:open,h:high,l:low,c:close});
        price=close; t+=60000;
      }
      const closes=state.candles.map(c=>c.c);
      state.ema9=closes[0]; state.ema21=closes[0];
      closes.forEach(c=>{ state.ema9=c*(2/10)+state.ema9*(1-2/10); state.ema21=c*(2/22)+state.ema21*(1-2/22); });
      state.prevDiff=state.ema9-state.ema21;
      state.primed=true;
      state.equityCurve.push({t:Date.now(),v:state.balance});
    }

    function logOrder(side,qty,price){
      state.orderLog.push({t:Date.now(),side,qty,price});
      if(state.orderLog.length>60)state.orderLog.shift();
    }

    function openPosition(side,price){
      const qty=(state.balance*0.15)/price;
      state.positions.push({side,entryPrice:price,qty,entryTime:Date.now()});
      logOrder(side==='long'?'BUY':'SELL',qty,price);
    }
    function closePosition(pos,price){
      const pnl=pos.side==='long'?pos.qty*(price-pos.entryPrice):pos.qty*(pos.entryPrice-price);
      state.balance+=pnl;
      state.closedTrades.push({side:pos.side,entryPrice:pos.entryPrice,exitPrice:price,qty:pos.qty,pnl,pnlPct:pnl/(pos.qty*pos.entryPrice)*100,exitTime:Date.now()});
      state.positions=state.positions.filter(p=>p!==pos);
      logOrder(pos.side==='long'?'SELL':'BUY',pos.qty,price);
      if(state.closedTrades.length>200)state.closedTrades.shift();
    }

    function tick(){
      const last=state.candles[state.candles.length-1];
      const change=last.c*(Math.random()-0.5)*0.006;
      const open=last.c, close=Math.max(1,open+change);
      const high=Math.max(open,close)+Math.random()*last.c*0.0015;
      const low=Math.min(open,close)-Math.random()*last.c*0.0015;
      const candle={t:Date.now(),o:open,h:high,l:low,c:close};
      state.candles.push(candle);
      if(state.candles.length>MAX_CANDLES)state.candles.shift();

      const price=close;
      state.ema9=price*(2/10)+state.ema9*(1-2/10);
      state.ema21=price*(2/22)+state.ema21*(1-2/22);
      const diff=state.ema9-state.ema21;
      const crossUp=state.prevDiff<=0&&diff>0, crossDown=state.prevDiff>=0&&diff<0;
      state.prevDiff=diff;

      if(crossUp){
        const shortPos=state.positions.find(p=>p.side==='short');
        if(shortPos)closePosition(shortPos,price);
        if(!state.positions.find(p=>p.side==='long'))openPosition('long',price);
      } else if(crossDown){
        const longPos=state.positions.find(p=>p.side==='long');
        if(longPos)closePosition(longPos,price);
        if(!state.positions.find(p=>p.side==='short'))openPosition('short',price);
      }

      const unreal=state.positions.reduce((a,p)=>a+(p.side==='long'?p.qty*(price-p.entryPrice):p.qty*(p.entryPrice-price)),0);
      const equity=state.balance+unreal;
      state.equityCurve.push({t:Date.now(),v:equity});
      if(state.equityCurve.length>240)state.equityCurve.shift();

      renderAll(unreal,equity,price);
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

    function drawChart(){
      const canvas=document.getElementById('chartCanvas');
      const {w,h}=fitCanvas(canvas,280);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      const candles=state.candles; if(!candles.length)return;
      const rightAxis=58,bottomAxis=18,topPad=10;
      const plotW=w-rightAxis, plotH=h-bottomAxis-topPad;
      const vals=[]; candles.forEach(c=>vals.push(c.h,c.l));
      let mn=Math.min(...vals), mx=Math.max(...vals);
      const pad=(mx-mn)*0.12||1; mn-=pad; mx+=pad;
      const yFor=p=>topPad+(mx-p)/(mx-mn)*plotH;
      const cw=plotW/candles.length;

      ctx.strokeStyle='#1B232E'; ctx.fillStyle='#8291A3'; ctx.font="9.5px 'JetBrains Mono'";
      for(let i=0;i<=3;i++){
        const p=mn+(mx-mn)*i/3; const y=yFor(p);
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(plotW,y);ctx.stroke();
        ctx.fillText(p.toFixed(1),plotW+6,y+3);
      }
      candles.forEach((c,i)=>{
        const x=(i+0.5)*cw, up=c.c>=c.o;
        ctx.strokeStyle=up?'#34D399':'#F87171'; ctx.fillStyle=up?'#34D399':'#F87171';
        ctx.beginPath();ctx.moveTo(x,yFor(c.h));ctx.lineTo(x,yFor(c.l));ctx.stroke();
        const yo=yFor(c.o),yc=yFor(c.c);
        ctx.fillRect(x-cw*0.32,Math.min(yo,yc),cw*0.64,Math.max(1.5,Math.abs(yc-yo)));
      });
      document.getElementById('priceNow').textContent='$'+candles[candles.length-1].c.toFixed(2);
    }

    function drawEquity(){
      const canvas=document.getElementById('equityCanvas');
      const {w,h}=fitCanvas(canvas,120);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      const curve=state.equityCurve; if(curve.length<2)return;
      const vals=curve.map(p=>p.v);
      const mn=Math.min(...vals), mx=Math.max(...vals);
      const pad=(mx-mn)*0.15||1;
      const yFor=v=>8+(mx+pad-v)/(mx-mn+pad*2)*(h-20);
      const xFor=i=>i/(curve.length-1)*(w-4)+2;
      ctx.beginPath();
      curve.forEach((p,i)=>{const x=xFor(i),y=yFor(p.v); i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
      ctx.strokeStyle='#29D3C6'; ctx.lineWidth=1.6; ctx.stroke();
      ctx.lineTo(xFor(curve.length-1),h-10); ctx.lineTo(xFor(0),h-10); ctx.closePath();
      const grad=ctx.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'rgba(41,211,198,.2)'); grad.addColorStop(1,'rgba(41,211,198,0)');
      ctx.fillStyle=grad; ctx.fill();
      ctx.beginPath(); ctx.strokeStyle='#232C38'; ctx.moveTo(0,yFor(INITIAL_CAPITAL)); ctx.lineTo(w,yFor(INITIAL_CAPITAL)); ctx.stroke();
    }

    function renderOpen(price){
      const body=document.getElementById('openBody');
      const empty=document.getElementById('openEmpty');
      if(!state.positions.length){body.innerHTML='';empty.style.display='block';return;}
      empty.style.display='none';
      body.innerHTML=state.positions.map(p=>{
        const pnl=p.side==='long'?p.qty*(price-p.entryPrice):p.qty*(p.entryPrice-price);
        return `<tr><td><span class="badge ${p.side}">${p.side.toUpperCase()}</span></td><td>${p.entryPrice.toFixed(2)}</td><td>${price.toFixed(2)}</td><td class="${pnl>=0?'pos':'neg'}">${fmtMoney(pnl)}</td></tr>`;
      }).join('');
    }
    function renderClosed(){
      const body=document.getElementById('closedBody');
      const empty=document.getElementById('closedEmpty');
      if(!state.closedTrades.length){body.innerHTML='';empty.style.display='block';return;}
      empty.style.display='none';
      body.innerHTML=[...state.closedTrades].reverse().slice(0,50).map(t=>
        `<tr><td><span class="badge ${t.side}">${t.side.toUpperCase()}</span></td><td>${t.entryPrice.toFixed(2)}</td><td>${t.exitPrice.toFixed(2)}</td><td class="${t.pnl>=0?'pos':'neg'}">${fmtMoney(t.pnl)}</td></tr>`
      ).join('');
    }
    function renderLog(){
      const wrap=document.getElementById('orderLog');
      if(!state.orderLog.length){wrap.innerHTML='<div class="empty">No orders yet — start paper trading to see live execution</div>';return;}
      wrap.innerHTML=[...state.orderLog].slice(-40).map(o=>
        `<div class="log-item"><span class="t">${fmtTime(o.t)}</span><span class="${o.side==='BUY'?'buy':'sell'}">${o.side}</span><span>${o.qty.toFixed(4)} BTC @ $${o.price.toFixed(2)}</span></div>`
      ).join('');
    }

    function renderAll(unreal,equity,price){
      document.getElementById('statBalance').textContent=fmtMoney(state.balance);
      const pnlEl=document.getElementById('statPnl');
      pnlEl.textContent=fmtMoney(unreal); pnlEl.className='v '+(unreal>=0?'pos':'neg');
      document.getElementById('statEquity').textContent=fmtMoney(equity);
      drawChart(); drawEquity();
      renderOpen(price); renderClosed(); renderLog();
    }

    /* ---------------- controls ---------------- */
    const btnRun=document.getElementById('btnRun');
    const statusDot=document.getElementById('statusDot');
    const statusText=document.getElementById('statusText');

    btnRun.addEventListener('click',()=>{
      state.running=!state.running;
      if(state.running){
        btnRun.textContent='⏸ Pause'; btnRun.classList.add('running');
        statusDot.classList.add('live'); statusText.textContent='Live — simulated market data streaming, strategy active';
        state.timer=_setInterval(tick,1200);
      } else {
        btnRun.textContent='▶ Start Paper Trading'; btnRun.classList.remove('running');
        statusDot.classList.remove('live'); statusText.textContent='Paused — press Start to resume simulated live data';
        clearInterval(state.timer);
      }
    });

    /* deploy modal */
    const modalBackdrop=document.getElementById('modalBackdrop');
    document.getElementById('btnDeploy').addEventListener('click',()=>modalBackdrop.classList.add('show'));
    document.getElementById('modalCancel').addEventListener('click',()=>modalBackdrop.classList.remove('show'));
    document.getElementById('modalConfirm').addEventListener('click',()=>{
      modalBackdrop.classList.remove('show');
      toast('Strategy loaded → Live Trading page (next module)');
    });

    _winListen('resize',()=>{drawChart();drawEquity();});

    /* init */
    seed();
    drawChart(); drawEquity(); renderLog();
    document.getElementById('priceNow').textContent='$'+state.candles[state.candles.length-1].c.toFixed(2);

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
