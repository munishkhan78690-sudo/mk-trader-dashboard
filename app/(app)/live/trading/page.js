"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<div class=\"conn-badge\" id=\"connBadge\"><span class=\"dot\"></span><span id=\"connText\">Disconnected</span></div>\n<button class=\"btn btn-emergency\" id=\"btnEmergency\">\u26d4 Emergency Stop</button>\n</div>\n\n<div class=\"warn-strip\">\u26a0 Demo preview of the Live Trading interface \u2014 connect real Delta Exchange keys only in the production build.</div>\n<div class=\"wrap\">\n<!-- LEFT: chart + tables -->\n<div>\n<div class=\"card\">\n<div class=\"card-header\">\n<h3>BTC/USDT \u00b7 1m \u00b7 <span id=\"stratLabelInline\">BTC EMA Crossover Strategy</span></h3>\n<span class=\"price-now\" id=\"priceNow\">\u2014</span>\n</div>\n<canvas height=\"280\" id=\"chartCanvas\"></canvas>\n</div>\n<div class=\"card\">\n<div class=\"tabs\" id=\"tabs\">\n<button class=\"tab-btn active\" data-tab=\"open\">Open Positions</button>\n<button class=\"tab-btn\" data-tab=\"orders\">Open Orders</button>\n<button class=\"tab-btn\" data-tab=\"filled\">Filled Orders</button>\n<button class=\"tab-btn\" data-tab=\"cancelled\">Cancelled Orders</button>\n<button class=\"tab-btn\" data-tab=\"closed\">Closed Positions</button>\n<button class=\"tab-btn\" data-tab=\"history\">Trade History</button>\n</div>\n<div class=\"tbl-scroll\" id=\"tabBody\"></div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Execution logs</h3></div>\n<div class=\"log-scroll\" id=\"execLog\"><div class=\"empty\">No activity yet</div></div>\n</div>\n</div>\n<!-- RIGHT: strategy, broker, controls, info -->\n<div>\n<div class=\"card\">\n<div class=\"card-header\">\n<span class=\"strategy-name\" id=\"stratName\">BTC EMA Crossover Strategy</span>\n<div class=\"toggle on\" id=\"stratToggle\" title=\"Enable / disable strategy\"><div class=\"knob\"></div></div>\n</div>\n<div class=\"btn-row\">\n<button class=\"btn\" id=\"btnEditStrategy\">Edit</button>\n<button class=\"btn\" id=\"btnSaveStrategy\">Save</button>\n<button class=\"btn\" id=\"btnReplaceStrategy\">Replace</button>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Delta Exchange</h3></div>\n<div class=\"field-row\">\n<label>API KEY</label>\n<div class=\"field-input\"><input id=\"apiKey\" placeholder=\"Enter API key\" value=\"dlt_live_9f2a...c31e\"/></div>\n</div>\n<div class=\"field-row\">\n<label>SECRET KEY</label>\n<div class=\"field-input\"><input id=\"apiSecret\" placeholder=\"Enter secret key\" type=\"password\" value=\"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\"/>\n<button id=\"toggleSecret\">\ud83d\udc41</button>\n</div>\n</div>\n<div class=\"btn-row\">\n<button class=\"btn\" id=\"btnTest\">Test Connection</button>\n<button class=\"btn\" id=\"btnSaveApi\">Save API</button>\n</div>\n<div class=\"btn-row\">\n<button class=\"btn btn-cyan\" id=\"btnConnect\">Connect</button>\n<button class=\"btn btn-outline\" disabled=\"\" id=\"btnDisconnect\">Disconnect</button>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Trading controls</h3></div>\n<div class=\"field-row\">\n<label>LEVERAGE</label>\n<select id=\"leverageSelect\" style=\"background:var(--bg);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 10px;font-size:12.5px;outline:none;\">\n<option value=\"1\">1x</option><option value=\"2\">2x</option><option selected=\"\" value=\"5\">5x</option>\n<option value=\"10\">10x</option><option value=\"20\">20x</option>\n</select>\n</div>\n<div class=\"btn-row\">\n<button class=\"btn btn-amber\" disabled=\"\" id=\"btnStart\">\u25b6 Start Strategy</button>\n<button class=\"btn\" disabled=\"\" id=\"btnPause\">\u23f8 Pause</button>\n</div>\n<div class=\"btn-row\">\n<button class=\"btn\" disabled=\"\" id=\"btnResume\">\u21bb Resume</button>\n<button class=\"btn\" disabled=\"\" id=\"btnStop\">\u25a0 Stop Strategy</button>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Live information</h3></div>\n<div class=\"info-grid\">\n<div class=\"info-card\"><div class=\"l\">CURRENT BALANCE</div><div class=\"v\" id=\"infoBalance\">$0.00</div></div>\n<div class=\"info-card\"><div class=\"l\">AVAILABLE MARGIN</div><div class=\"v\" id=\"infoAvailMargin\">$0.00</div></div>\n<div class=\"info-card\"><div class=\"l\">USED MARGIN</div><div class=\"v\" id=\"infoUsedMargin\">$0.00</div></div>\n<div class=\"info-card\"><div class=\"l\">CURRENT P&amp;L</div><div class=\"v\" id=\"infoPnl\">$0.00</div></div>\n<div class=\"info-card\"><div class=\"l\">ROI</div><div class=\"v\" id=\"infoRoi\">0.00%</div></div>\n<div class=\"info-card\"><div class=\"l\">LEVERAGE</div><div class=\"v\" id=\"infoLeverage\">5x</div></div>\n</div>\n</div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"modalBackdrop\">\n<div class=\"modal\">\n<h2 id=\"modalTitle\">Start Strategy Live</h2>\n<p id=\"modalBody\">This will start placing real orders on your connected Delta Exchange account using real capital. Make sure your risk settings are correct before proceeding.</p>\n<div class=\"row\">\n<button class=\"btn\" id=\"modalCancel\">Cancel</button>\n<button class=\"btn btn-amber\" id=\"modalConfirm\">Confirm &amp; Start</button>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:12px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--amber);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;flex:none;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb b{color:var(--amber);font-weight:600;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.spacer{flex:1;}\n.conn-badge{display:flex;align-items:center;gap:6px;font-size:11px;padding:5px 10px;border-radius:99px;font-family:'JetBrains Mono',monospace;border:1px solid var(--border);color:var(--textMuted);}\n.conn-badge .dot{width:7px;height:7px;border-radius:99px;background:var(--textFaint);}\n.conn-badge.on{color:var(--green);border-color:rgba(52,211,153,.3);}\n.conn-badge.on .dot{background:var(--green);animation:blink 1.4s ease-in-out infinite;}\n@keyframes blink{0%,100%{opacity:1;}50%{opacity:.25;}}\n@media (prefers-reduced-motion:reduce){.conn-badge.on .dot{animation:none;}}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 13px;font-size:12px;cursor:pointer;white-space:nowrap;font-weight:600;}\n.btn:hover:not(:disabled){border-color:var(--borderLight);}\n.btn:disabled{opacity:.4;cursor:not-allowed;}\n.btn-amber{background:var(--amber);color:#0A0E13;border-color:var(--amber);}\n.btn-cyan{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);}\n.btn-red{background:var(--red);color:#0A0E13;border-color:var(--red);}\n.btn-outline{background:transparent;}\n.btn-emergency{background:var(--red);color:#fff;border-color:var(--red);font-weight:700;}\n\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n.warn-strip{display:flex;align-items:center;gap:8px;padding:7px 18px;background:rgba(255,159,67,.08);border-bottom:1px solid rgba(255,159,67,.25);color:var(--amber);font-size:11.5px;font-family:'JetBrains Mono',monospace;}\n\n.wrap{max-width:1320px;margin:0 auto;padding:16px;display:grid;grid-template-columns:1fr 360px;gap:14px;}\n@media (max-width:1040px){.wrap{grid-template-columns:1fr;}}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:14px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\n.price-now{font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:600;}\ncanvas{display:block;width:100%;}\n\n.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}\n.info-card{background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:10px 12px;}\n.info-card .l{font-size:9.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.info-card .v{font-size:15px;font-family:'JetBrains Mono',monospace;font-weight:600;margin-top:3px;}\n.pos{color:var(--green);} .neg{color:var(--red);} .neu{color:var(--text);}\n\n.field-row{display:flex;flex-direction:column;gap:5px;margin-bottom:9px;}\n.field-row label{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.field-input{display:flex;align-items:center;background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:8px 10px;gap:6px;}\n.field-input input{flex:1;background:transparent;border:none;color:var(--text);font-size:12.5px;outline:none;font-family:'JetBrains Mono',monospace;}\n.field-input button{background:none;border:none;color:var(--textFaint);cursor:pointer;font-size:12px;}\n.btn-row{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px;}\n.btn-row .btn{flex:1;}\n\n.strategy-name{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;}\n.toggle{position:relative;width:38px;height:21px;background:var(--surface2);border:1px solid var(--border);border-radius:99px;cursor:pointer;flex:none;}\n.toggle .knob{position:absolute;top:2px;left:2px;width:15px;height:15px;background:var(--textFaint);border-radius:99px;transition:.15s;}\n.toggle.on{background:rgba(52,211,153,.2);border-color:var(--green);}\n.toggle.on .knob{left:19px;background:var(--green);}\n\n.tabs{display:flex;gap:2px;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:3px;overflow-x:auto;margin-bottom:10px;}\n.tab-btn{background:transparent;border:none;color:var(--textMuted);font-size:11px;padding:6px 10px;border-radius:6px;cursor:pointer;white-space:nowrap;font-family:'JetBrains Mono',monospace;}\n.tab-btn.active{background:var(--amber);color:#0A0E13;font-weight:700;}\n\ntable{width:100%;border-collapse:collapse;font-size:11.5px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10px;text-transform:uppercase;padding:6px;border-bottom:1px solid var(--border);}\ntd{padding:7px 6px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 7px;border-radius:99px;font-size:10px;font-weight:700;}\n.badge.long{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.short{background:rgba(248,113,113,.15);color:var(--red);}\n.badge.open{background:rgba(255,159,67,.15);color:var(--amber);}\n.badge.filled{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.cancelled{background:rgba(130,145,163,.15);color:var(--textMuted);}\n.tbl-scroll{max-height:260px;overflow-y:auto;}\n.empty{color:var(--textFaint);font-size:12px;padding:20px 4px;text-align:center;}\n\n.log-scroll{max-height:220px;overflow-y:auto;display:flex;flex-direction:column-reverse;gap:5px;}\n.log-item{font-family:'JetBrains Mono',monospace;font-size:11px;display:flex;gap:8px;padding:4px 0;border-bottom:1px solid var(--border);}\n.log-item .t{color:var(--textFaint);min-width:58px;}\n.log-item .sys{color:var(--purple);}\n.log-item .buy{color:var(--green);font-weight:700;}\n.log-item .sell{color:var(--red);font-weight:700;}\n\n.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:80;opacity:0;pointer-events:none;transition:opacity .2s;}\n.modal-backdrop.show{opacity:1;pointer-events:auto;}\n.modal{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:26px;max-width:420px;width:90%;}\n.modal h2{font-family:'Space Grotesk',sans-serif;font-size:17px;margin:0 0 10px;}\n.modal p{color:var(--textMuted);font-size:13px;line-height:1.6;margin:0 0 18px;}\n.modal .row{display:flex;gap:10px;justify-content:flex-end;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function LiveTradingPage() {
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
    function fmtTime(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0');}

    /* ---------------- state ---------------- */
    const INITIAL_CAPITAL=10000;
    const MAX_CANDLES=90;
    let state={
      connected:false,
      runState:'stopped', // stopped | running | paused
      leverage:5,
      balance:INITIAL_CAPITAL,
      candles:[],
      ema9:0, ema21:0, prevDiff:0,
      positions:[],
      closedTrades:[],
      openOrders:[],
      filledOrders:[],
      cancelledOrders:[],
      execLog:[],
      timer:null,
      activeTab:'open',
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
    }

    function logExec(msg,cls){
      state.execLog.push({t:Date.now(),msg,cls:cls||'sys'});
      if(state.execLog.length>80)state.execLog.shift();
    }

    function placeOrder(side,qty,price){
      const order={id:'ORD'+Math.random().toString(36).slice(2,8).toUpperCase(),side,qty,price,status:'open',t:Date.now()};
      state.openOrders.push(order);
      logExec(`Order placed: ${side==='long'?'BUY':'SELL'} ${qty.toFixed(4)} BTC @ $${price.toFixed(2)}`,side==='long'?'buy':'sell');
      _setTimeout(()=>{
        state.openOrders=state.openOrders.filter(o=>o!==order);
        order.status='filled'; order.filledAt=Date.now();
        state.filledOrders.push(order);
        if(state.filledOrders.length>100)state.filledOrders.shift();
        logExec(`Order filled: ${order.side==='long'?'BUY':'SELL'} ${order.qty.toFixed(4)} BTC @ $${order.price.toFixed(2)}`,order.side==='long'?'buy':'sell');
        renderAllTables();
      },350);
      return order;
    }

    function openPosition(side,price){
      const usedMarginPortion=state.balance*0.15;
      const qty=(usedMarginPortion*state.leverage)/price;
      state.positions.push({side,entryPrice:price,qty,entryTime:Date.now(),usedMargin:usedMarginPortion});
      placeOrder(side,qty,price);
    }
    function closePosition(pos,price,reason){
      const pnl=pos.side==='long'?pos.qty*(price-pos.entryPrice):pos.qty*(pos.entryPrice-price);
      state.balance+=pnl;
      const trade={side:pos.side,entryPrice:pos.entryPrice,exitPrice:price,qty:pos.qty,pnl,pnlPct:pnl/(pos.qty*pos.entryPrice)*100,exitTime:Date.now(),reason:reason||'signal'};
      state.closedTrades.push(trade);
      if(state.closedTrades.length>200)state.closedTrades.shift();
      state.positions=state.positions.filter(p=>p!==pos);
      placeOrder(pos.side==='long'?'short':'long',pos.qty,price);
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

      renderTick(price);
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

    function tabRow(cells){return `<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`;}
    function renderTabBody(){
      const wrap=document.getElementById('tabBody');
      const tab=state.activeTab;
      let head=[],rows=[],empty='Nothing here yet';
      if(tab==='open'){
        head=['Side','Entry','Qty','Margin','P&L'];
        const price=state.candles.length?state.candles[state.candles.length-1].c:0;
        rows=state.positions.map(p=>{
          const pnl=p.side==='long'?p.qty*(price-p.entryPrice):p.qty*(p.entryPrice-price);
          return tabRow([`<span class="badge ${p.side}">${p.side.toUpperCase()}</span>`,p.entryPrice.toFixed(2),p.qty.toFixed(4),fmtMoney(p.usedMargin),`<span class="${pnl>=0?'pos':'neg'}">${fmtMoney(pnl)}</span>`]);
        });
        empty='No open positions';
      } else if(tab==='orders'){
        head=['ID','Side','Qty','Price','Status'];
        rows=state.openOrders.map(o=>tabRow([o.id,`<span class="badge ${o.side}">${o.side.toUpperCase()}</span>`,o.qty.toFixed(4),o.price.toFixed(2),`<span class="badge open">OPEN</span>`]));
        empty='No open orders';
      } else if(tab==='filled'){
        head=['ID','Side','Qty','Price','Filled at'];
        rows=[...state.filledOrders].reverse().slice(0,60).map(o=>tabRow([o.id,`<span class="badge ${o.side}">${o.side.toUpperCase()}</span>`,o.qty.toFixed(4),o.price.toFixed(2),fmtTime(o.filledAt||o.t)]));
        empty='No filled orders yet';
      } else if(tab==='cancelled'){
        head=['ID','Side','Qty','Price','Cancelled at'];
        rows=[...state.cancelledOrders].reverse().map(o=>tabRow([o.id,`<span class="badge ${o.side}">${o.side.toUpperCase()}</span>`,o.qty.toFixed(4),o.price.toFixed(2),fmtTime(o.t)]));
        empty='No cancelled orders';
      } else if(tab==='closed'){
        head=['Side','Entry','Exit','Qty','P&L'];
        rows=[...state.closedTrades].reverse().slice(0,60).map(t=>tabRow([`<span class="badge ${t.side}">${t.side.toUpperCase()}</span>`,t.entryPrice.toFixed(2),t.exitPrice.toFixed(2),t.qty.toFixed(4),`<span class="${t.pnl>=0?'pos':'neg'}">${fmtMoney(t.pnl)}</span>`]));
        empty='No closed positions yet';
      } else if(tab==='history'){
        head=['Side','Entry','Exit','P&L','P&L %','Exit time'];
        rows=[...state.closedTrades].reverse().slice(0,60).map(t=>tabRow([`<span class="badge ${t.side}">${t.side.toUpperCase()}</span>`,t.entryPrice.toFixed(2),t.exitPrice.toFixed(2),`<span class="${t.pnl>=0?'pos':'neg'}">${fmtMoney(t.pnl)}</span>`,t.pnlPct.toFixed(2)+'%',fmtTime(t.exitTime)]));
        empty='No trade history yet';
      }
      if(!rows.length){wrap.innerHTML=`<div class="empty">${empty}</div>`;return;}
      wrap.innerHTML=`<table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
    }

    function renderLog(){
      const wrap=document.getElementById('execLog');
      if(!state.execLog.length){wrap.innerHTML='<div class="empty">No activity yet</div>';return;}
      wrap.innerHTML=[...state.execLog].slice(-50).map(l=>
        `<div class="log-item"><span class="t">${fmtTime(l.t)}</span><span class="${l.cls}">${l.msg}</span></div>`
      ).join('');
    }

    function renderInfo(unreal,price){
      const usedMargin=state.positions.reduce((a,p)=>a+p.usedMargin,0);
      const availMargin=state.balance-usedMargin;
      const roi=(unreal/(state.balance||1))*100;
      document.getElementById('infoBalance').textContent=fmtMoney(state.balance);
      document.getElementById('infoAvailMargin').textContent=fmtMoney(availMargin);
      document.getElementById('infoUsedMargin').textContent=fmtMoney(usedMargin);
      const pnlEl=document.getElementById('infoPnl');
      pnlEl.textContent=fmtMoney(unreal); pnlEl.className='v '+(unreal>=0?'pos':'neg');
      const roiEl=document.getElementById('infoRoi');
      roiEl.textContent=(roi>=0?'+':'')+roi.toFixed(2)+'%'; roiEl.className='v '+(roi>=0?'pos':'neg');
      document.getElementById('infoLeverage').textContent=state.leverage+'x';
    }

    function renderAllTables(){renderTabBody();renderLog();}

    function renderTick(price){
      const unreal=state.positions.reduce((a,p)=>a+(p.side==='long'?p.qty*(price-p.entryPrice):p.qty*(p.entryPrice-price)),0);
      drawChart(); renderInfo(unreal,price); renderAllTables();
    }

    /* ---------------- tabs ---------------- */
    document.getElementById('tabs').addEventListener('click',(e)=>{
      const b=e.target.closest('.tab-btn'); if(!b)return;
      state.activeTab=b.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(t=>t.classList.toggle('active',t===b));
      renderTabBody();
    });

    /* ---------------- broker connection ---------------- */
    const connBadge=document.getElementById('connBadge');
    const connText=document.getElementById('connText');
    const btnConnect=document.getElementById('btnConnect');
    const btnDisconnect=document.getElementById('btnDisconnect');
    const btnStart=document.getElementById('btnStart');

    function updateConnUI(){
      connBadge.classList.toggle('on',state.connected);
      connText.textContent=state.connected?'Connected · Delta Exchange':'Disconnected';
      btnConnect.disabled=state.connected;
      btnDisconnect.disabled=!state.connected;
      updateControlButtons();
    }

    document.getElementById('toggleSecret').addEventListener('click',()=>{
      const el=document.getElementById('apiSecret');
      el.type=el.type==='password'?'text':'password';
    });
    document.getElementById('btnTest').addEventListener('click',()=>{
      const btn=document.getElementById('btnTest');
      btn.disabled=true; btn.textContent='Testing…';
      _setTimeout(()=>{
        btn.disabled=false; btn.textContent='Test Connection';
        toast('Connection test passed — credentials look valid');
      },900);
    });
    document.getElementById('btnSaveApi').addEventListener('click',async()=>{
      const key=document.getElementById('apiKey').value.trim();
      const secret=document.getElementById('apiSecret').value.trim();
      if(!key||!secret){toast('Enter API key and secret first');return;}
      try{
        await window.storage.set('broker:delta-exchange',JSON.stringify({key,savedAt:Date.now()}),false);
        toast('API credentials saved');
      }catch(e){toast('Save failed — try again');}
    });
    btnConnect.addEventListener('click',()=>{
      const key=document.getElementById('apiKey').value.trim();
      const secret=document.getElementById('apiSecret').value.trim();
      if(!key||!secret){toast('Enter API key and secret first');return;}
      btnConnect.disabled=true; btnConnect.textContent='Connecting…';
      _setTimeout(()=>{
        state.connected=true; updateConnUI();
        btnConnect.textContent='Connect';
        logExec('Connected to Delta Exchange','sys');
        toast('Connected to Delta Exchange');
      },900);
    });
    btnDisconnect.addEventListener('click',()=>{
      if(state.runState!=='stopped'){toast('Stop the strategy before disconnecting');return;}
      state.connected=false; updateConnUI();
      logExec('Disconnected from Delta Exchange','sys');
      toast('Disconnected');
    });

    /* ---------------- strategy panel ---------------- */
    document.getElementById('stratToggle').addEventListener('click',(e)=>{
      e.currentTarget.classList.toggle('on');
    });
    document.getElementById('btnEditStrategy').addEventListener('click',()=>toast('Opens Strategy Builder (Demo Mode)'));
    document.getElementById('btnSaveStrategy').addEventListener('click',()=>toast('Strategy saved'));
    document.getElementById('btnReplaceStrategy').addEventListener('click',()=>toast('Select a strategy from Demo Mode to replace'));

    /* ---------------- leverage ---------------- */
    document.getElementById('leverageSelect').addEventListener('change',(e)=>{
      state.leverage=parseInt(e.target.value,10);
      document.getElementById('infoLeverage').textContent=state.leverage+'x';
    });

    /* ---------------- trading controls ---------------- */
    const btnPause=document.getElementById('btnPause'), btnResume=document.getElementById('btnResume'), btnStop=document.getElementById('btnStop');

    function updateControlButtons(){
      btnStart.disabled=!state.connected||state.runState!=='stopped';
      btnPause.disabled=state.runState!=='running';
      btnResume.disabled=state.runState!=='paused';
      btnStop.disabled=state.runState==='stopped';
    }

    const modalBackdrop=document.getElementById('modalBackdrop');
    const modalTitle=document.getElementById('modalTitle');
    const modalBody=document.getElementById('modalBody');
    let pendingAction=null;

    function askConfirm(title,body,action){
      modalTitle.textContent=title; modalBody.textContent=body; pendingAction=action;
      modalBackdrop.classList.add('show');
    }
    document.getElementById('modalCancel').addEventListener('click',()=>{modalBackdrop.classList.remove('show');pendingAction=null;});
    document.getElementById('modalConfirm').addEventListener('click',()=>{
      modalBackdrop.classList.remove('show');
      if(pendingAction)pendingAction();
      pendingAction=null;
    });

    btnStart.addEventListener('click',()=>{
      askConfirm('Start Strategy Live','This will start placing real orders on your connected Delta Exchange account using real capital. Make sure your risk settings are correct before proceeding.',()=>{
        state.runState='running'; updateControlButtons();
        logExec('Strategy started — live execution active','sys');
        state.timer=_setInterval(tick,1200);
        toast('Strategy is now live');
      });
    });
    btnPause.addEventListener('click',()=>{
      state.runState='paused'; clearInterval(state.timer); updateControlButtons();
      logExec('Strategy paused — open positions remain live','sys');
      toast('Strategy paused');
    });
    btnResume.addEventListener('click',()=>{
      state.runState='running'; updateControlButtons();
      logExec('Strategy resumed','sys');
      state.timer=_setInterval(tick,1200);
      toast('Strategy resumed');
    });
    btnStop.addEventListener('click',()=>{
      askConfirm('Stop Strategy','This stops new orders from being placed. Existing open positions will remain open until closed manually or by Emergency Stop.',()=>{
        state.runState='stopped'; clearInterval(state.timer); updateControlButtons();
        logExec('Strategy stopped','sys');
        toast('Strategy stopped');
      });
    });
    document.getElementById('btnEmergency').addEventListener('click',()=>{
      askConfirm('Emergency Stop','This immediately closes ALL open positions at market price and halts the strategy. Use only in urgent situations.',()=>{
        const price=state.candles.length?state.candles[state.candles.length-1].c:0;
        [...state.positions].forEach(p=>closePosition(p,price,'emergency_stop'));
        state.runState='stopped'; clearInterval(state.timer); updateControlButtons();
        logExec('EMERGENCY STOP triggered — all positions closed','sys');
        renderTick(price);
        toast('Emergency stop executed — all positions closed');
      });
    });

    _winListen('resize',()=>{drawChart();});

    /* ---------------- init ---------------- */
    seed();
    updateConnUI();
    drawChart();
    renderInfo(0,state.candles[state.candles.length-1].c);
    document.getElementById('priceNow').textContent='$'+state.candles[state.candles.length-1].c.toFixed(2);
    renderAllTables();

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
