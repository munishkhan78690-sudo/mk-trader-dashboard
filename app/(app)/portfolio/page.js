"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"topbar\">\n\n\n\n<div class=\"spacer\"></div>\n<button class=\"btn btn-green\" id=\"btnDeposit\">+ Deposit</button>\n<button class=\"btn btn-amber\" id=\"btnWithdraw\">\u2212 Withdraw</button>\n</div>\n\n<div class=\"wrap\">\n<div class=\"hero-grid\" id=\"heroGrid\"></div>\n<div class=\"section-title\">Portfolio growth</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Portfolio Value over time</h3></div>\n<canvas height=\"220\" id=\"portfolioCanvas\"></canvas>\n</div>\n<div class=\"section-title\">Transactions</div>\n<div class=\"two-col\">\n<div class=\"card\">\n<div class=\"card-header\"><h3>Deposit history</h3></div>\n<div class=\"tbl-scroll\">\n<table>\n<thead><tr><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>\n<tbody id=\"depositBody\"></tbody>\n</table>\n<div class=\"empty\" id=\"depositEmpty\">No deposits yet</div>\n</div>\n</div>\n<div class=\"card\">\n<div class=\"card-header\"><h3>Withdrawal history</h3></div>\n<div class=\"tbl-scroll\">\n<table>\n<thead><tr><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>\n<tbody id=\"withdrawBody\"></tbody>\n</table>\n<div class=\"empty\" id=\"withdrawEmpty\">No withdrawals yet</div>\n</div>\n</div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"depositModal\">\n<div class=\"modal\">\n<h2>Deposit funds</h2>\n<div class=\"field-row\"><label>AMOUNT (USD)</label><input id=\"depAmount\" placeholder=\"1000\" type=\"number\"/></div>\n<div class=\"field-row\"><label>METHOD</label>\n<select id=\"depMethod\"><option>Bank Transfer</option><option>USDT (TRC20)</option><option>Credit / Debit Card</option><option>UPI</option></select>\n</div>\n<div class=\"row\"><button class=\"btn\" id=\"depCancel\">Cancel</button><button class=\"btn btn-green\" id=\"depSubmit\">Confirm Deposit</button></div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"withdrawModal\">\n<div class=\"modal\">\n<h2>Withdraw funds</h2>\n<div class=\"field-row\"><label>AMOUNT (USD)</label><input id=\"wdAmount\" placeholder=\"500\" type=\"number\"/></div>\n<div class=\"field-row\"><label>METHOD</label>\n<select id=\"wdMethod\"><option>Bank Transfer</option><option>USDT (TRC20)</option><option>UPI</option></select>\n</div>\n<div class=\"row\"><button class=\"btn\" id=\"wdCancel\">Cancel</button><button class=\"btn btn-amber\" id=\"wdSubmit\">Confirm Withdrawal</button></div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex-wrap:wrap;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n.spacer{flex:1;}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 14px;font-size:12px;cursor:pointer;font-weight:600;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-green{background:var(--green);color:#0A0E13;border-color:var(--green);}\n.btn-amber{background:var(--amber);color:#0A0E13;border-color:var(--amber);}\n\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n.wrap{max-width:1140px;margin:0 auto;padding:22px 18px 60px;}\n.section-title{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;color:var(--textMuted);text-transform:uppercase;letter-spacing:.04em;margin:26px 0 10px;}\n\n.hero-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}\n@media (max-width:800px){.hero-grid{grid-template-columns:repeat(2,1fr);}}\n.hero-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px 18px;}\n.hero-card .lbl{font-size:11px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;}\n.hero-card .val{font-family:'Space Grotesk',sans-serif;font-size:23px;font-weight:700;margin-top:6px;}\n.hero-card .sub{font-size:11px;margin-top:3px;font-family:'JetBrains Mono',monospace;}\n.pos{color:var(--green);} .neg{color:var(--red);} .neu{color:var(--textMuted);}\n\n.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;}\n.card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}\n.card-header h3{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:600;margin:0;}\ncanvas{display:block;width:100%;}\n\ntable{width:100%;border-collapse:collapse;font-size:12px;}\nth{text-align:left;color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-weight:500;font-size:10px;text-transform:uppercase;padding:8px;border-bottom:1px solid var(--border);}\ntd{padding:9px 8px;border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;color:var(--text);}\n.badge{padding:2px 9px;border-radius:99px;font-size:10px;font-weight:700;}\n.badge.completed{background:rgba(52,211,153,.15);color:var(--green);}\n.badge.pending{background:rgba(255,159,67,.15);color:var(--amber);}\n.tbl-scroll{max-height:280px;overflow-y:auto;}\n.empty{color:var(--textFaint);font-size:12px;padding:20px 4px;text-align:center;}\n\n.two-col{display:grid;grid-template-columns:1fr 1fr;gap:14px;}\n@media (max-width:860px){.two-col{grid-template-columns:1fr;}}\n\n.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:80;opacity:0;pointer-events:none;transition:opacity .2s;}\n.modal-backdrop.show{opacity:1;pointer-events:auto;}\n.modal{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:22px;max-width:380px;width:90%;}\n.modal h2{font-family:'Space Grotesk',sans-serif;font-size:16px;margin:0 0 14px;}\n.field-row{display:flex;flex-direction:column;gap:5px;margin-bottom:11px;}\n.field-row label{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.field-row input,.field-row select{background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:9px 11px;color:var(--text);font-size:12.5px;outline:none;}\n.field-row input:focus,.field-row select:focus{border-color:var(--cyan);}\n.modal .row{display:flex;gap:10px;justify-content:flex-end;margin-top:6px;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function PortfolioPage() {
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
    function fmtDate(t){const d=new Date(t);return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}

    /* ---------------- state ---------------- */
    let state={
      deposits:[],
      withdrawals:[],
      growthCurve:[],
      lockedInPositions:1180.50,
    };

    function seed(){
      const now=Date.now();
      state.deposits=[
        {t:now-120*86400000,method:'Bank Transfer',amount:5000,status:'completed'},
        {t:now-95*86400000,method:'USDT (TRC20)',amount:2000,status:'completed'},
        {t:now-40*86400000,method:'Credit / Debit Card',amount:3000,status:'completed'},
        {t:now-6*86400000,method:'UPI',amount:1000,status:'completed'},
      ];
      state.withdrawals=[
        {t:now-70*86400000,method:'Bank Transfer',amount:800,status:'completed'},
        {t:now-15*86400000,method:'USDT (TRC20)',amount:600,status:'pending'},
      ];

      let value=0, points=[];
      const days=126;
      let t=now-days*86400000;
      const depositsSorted=[...state.deposits].sort((a,b)=>a.t-b.t);
      const withdrawalsSorted=[...state.withdrawals].sort((a,b)=>a.t-b.t);
      let di=0, wi=0;
      for(let i=0;i<days;i++){
        while(di<depositsSorted.length && depositsSorted[di].t<=t){value+=depositsSorted[di].amount; di++;}
        while(wi<withdrawalsSorted.length && withdrawalsSorted[wi].t<=t && withdrawalsSorted[wi].status==='completed'){value-=withdrawalsSorted[wi].amount; wi++;}
        const drift=value*0.0035*(0.3+Math.sin(i/22));
        const noise=value*(Math.random()-0.48)*0.012;
        value=Math.max(0,value+drift*0.15+noise);
        points.push({t,v:value});
        t+=86400000;
      }
      state.growthCurve=points;
    }

    /* ---------------- derived metrics ---------------- */
    function computeMetrics(){
      const totalDeposited=state.deposits.reduce((a,d)=>a+d.amount,0);
      const totalWithdrawn=state.withdrawals.filter(w=>w.status==='completed').reduce((a,w)=>a+w.amount,0);
      const portfolioValue=state.growthCurve.length?state.growthCurve[state.growthCurve.length-1].v:0;
      const balance=Math.max(0,portfolioValue-state.lockedInPositions);
      const totalPnl=portfolioValue-totalDeposited+totalWithdrawn;
      const roi=totalDeposited>0?(totalPnl/totalDeposited*100):0;
      return {totalDeposited,totalWithdrawn,portfolioValue,balance,totalPnl,roi};
    }

    /* ---------------- render ---------------- */
    function renderHero(){
      const m=computeMetrics();
      const grid=document.getElementById('heroGrid');
      grid.innerHTML=`
        <div class="hero-card"><div class="lbl">BALANCE</div><div class="val">${fmtMoney(m.balance)}</div><div class="sub neu">Available cash</div></div>
        <div class="hero-card"><div class="lbl">PORTFOLIO VALUE</div><div class="val">${fmtMoney(m.portfolioValue)}</div><div class="sub neu">Balance + open positions (${fmtMoney(state.lockedInPositions)})</div></div>
        <div class="hero-card"><div class="lbl">TOTAL P&amp;L</div><div class="val ${m.totalPnl>=0?'pos':'neg'}">${fmtMoney(m.totalPnl)}</div><div class="sub ${m.totalPnl>=0?'pos':'neg'}">${m.totalPnl>=0?'▲':'▼'} since first deposit</div></div>
        <div class="hero-card"><div class="lbl">ROI</div><div class="val ${m.roi>=0?'pos':'neg'}">${(m.roi>=0?'+':'')+m.roi.toFixed(2)}%</div><div class="sub neu">On ${fmtMoney(m.totalDeposited)} deposited</div></div>
      `;
    }

    function fitCanvas(canvas,fixedH){
      const dpr=window.devicePixelRatio||1;
      const rect=canvas.parentElement.getBoundingClientRect();
      const h=fixedH||canvas.height||220;
      canvas.width=rect.width*dpr; canvas.height=h*dpr;
      canvas.style.width=rect.width+'px'; canvas.style.height=h+'px';
      const c=canvas.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
      return {w:rect.width,h};
    }

    function renderChart(){
      const canvas=document.getElementById('portfolioCanvas');
      const {w,h}=fitCanvas(canvas,220);
      const ctx=canvas.getContext('2d');
      ctx.clearRect(0,0,w,h);
      const curve=state.growthCurve; if(curve.length<2)return;
      const vals=curve.map(p=>p.v);
      const mn=Math.min(...vals), mx=Math.max(...vals);
      const pad=(mx-mn)*0.1||1;
      const topPad=10,bottomPad=22;
      const yFor=v=>topPad+(mx+pad-v)/(mx-mn+pad*2)*(h-topPad-bottomPad);
      const xFor=i=>i/(curve.length-1)*(w-4)+2;

      ctx.strokeStyle='#1B232E'; ctx.fillStyle='#8291A3'; ctx.font="9.5px 'JetBrains Mono'";
      for(let i=0;i<=3;i++){
        const v=mn+(mx-mn)*i/3; const y=yFor(v);
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
        ctx.fillText('$'+Math.round(v).toLocaleString(),4,y-3);
      }
      state.deposits.forEach(d=>{
        const idx=Math.round((d.t-curve[0].t)/(curve[curve.length-1].t-curve[0].t)*(curve.length-1));
        if(idx<0||idx>=curve.length)return;
        const x=xFor(idx), y=yFor(curve[idx].v);
        ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fillStyle='#29D3C6'; ctx.fill();
      });
      state.withdrawals.forEach(wd=>{
        const idx=Math.round((wd.t-curve[0].t)/(curve[curve.length-1].t-curve[0].t)*(curve.length-1));
        if(idx<0||idx>=curve.length)return;
        const x=xFor(idx), y=yFor(curve[idx].v);
        ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fillStyle='#F87171'; ctx.fill();
      });

      ctx.beginPath();
      curve.forEach((p,i)=>{const x=xFor(i),y=yFor(p.v); i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
      ctx.strokeStyle='#29D3C6'; ctx.lineWidth=1.8; ctx.stroke();
      ctx.lineTo(xFor(curve.length-1),h-bottomPad); ctx.lineTo(xFor(0),h-bottomPad); ctx.closePath();
      const grad=ctx.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'rgba(41,211,198,.22)'); grad.addColorStop(1,'rgba(41,211,198,0)');
      ctx.fillStyle=grad; ctx.fill();

      ctx.font="10px 'JetBrains Mono'"; ctx.fillStyle='#8291A3';
      ctx.beginPath();ctx.arc(w-190,h-8,3,0,Math.PI*2);ctx.fillStyle='#29D3C6';ctx.fill();
      ctx.fillStyle='#8291A3'; ctx.fillText('Deposit',w-182,h-5);
      ctx.beginPath();ctx.arc(w-110,h-8,3,0,Math.PI*2);ctx.fillStyle='#F87171';ctx.fill();
      ctx.fillStyle='#8291A3'; ctx.fillText('Withdrawal',w-102,h-5);
    }

    function renderTables(){
      const depBody=document.getElementById('depositBody'), depEmpty=document.getElementById('depositEmpty');
      const wdBody=document.getElementById('withdrawBody'), wdEmpty=document.getElementById('withdrawEmpty');
      if(!state.deposits.length){depBody.innerHTML='';depEmpty.style.display='block';}
      else{depEmpty.style.display='none';
        depBody.innerHTML=[...state.deposits].reverse().map(d=>`<tr><td>${fmtDate(d.t)}</td><td>${d.method}</td><td class="pos">+${fmtMoney(d.amount)}</td><td><span class="badge ${d.status}">${d.status.toUpperCase()}</span></td></tr>`).join('');
      }
      if(!state.withdrawals.length){wdBody.innerHTML='';wdEmpty.style.display='block';}
      else{wdEmpty.style.display='none';
        wdBody.innerHTML=[...state.withdrawals].reverse().map(w=>`<tr><td>${fmtDate(w.t)}</td><td>${w.method}</td><td class="neg">-${fmtMoney(w.amount)}</td><td><span class="badge ${w.status}">${w.status.toUpperCase()}</span></td></tr>`).join('');
      }
    }

    function renderAll(){renderHero();renderChart();renderTables();}
    _winListen('resize',renderChart);

    /* ---------------- deposit / withdraw modals ---------------- */
    const depositModal=document.getElementById('depositModal'), withdrawModal=document.getElementById('withdrawModal');
    document.getElementById('btnDeposit').addEventListener('click',()=>depositModal.classList.add('show'));
    document.getElementById('depCancel').addEventListener('click',()=>depositModal.classList.remove('show'));
    document.getElementById('btnWithdraw').addEventListener('click',()=>withdrawModal.classList.add('show'));
    document.getElementById('wdCancel').addEventListener('click',()=>withdrawModal.classList.remove('show'));

    document.getElementById('depSubmit').addEventListener('click',()=>{
      const amount=parseFloat(document.getElementById('depAmount').value);
      if(!amount||amount<=0){toast('Enter a valid amount');return;}
      const method=document.getElementById('depMethod').value;
      const t=Date.now();
      state.deposits.push({t,method,amount,status:'completed'});
      const last=state.growthCurve[state.growthCurve.length-1];
      state.growthCurve.push({t,v:last.v+amount});
      document.getElementById('depAmount').value='';
      depositModal.classList.remove('show');
      renderAll();
      toast(`Deposited ${fmtMoney(amount)}`);
    });
    document.getElementById('wdSubmit').addEventListener('click',()=>{
      const amount=parseFloat(document.getElementById('wdAmount').value);
      const m=computeMetrics();
      if(!amount||amount<=0){toast('Enter a valid amount');return;}
      if(amount>m.balance){toast('Amount exceeds available balance');return;}
      const method=document.getElementById('wdMethod').value;
      const t=Date.now();
      state.withdrawals.push({t,method,amount,status:'pending'});
      const last=state.growthCurve[state.growthCurve.length-1];
      state.growthCurve.push({t,v:Math.max(0,last.v-amount)});
      document.getElementById('wdAmount').value='';
      withdrawModal.classList.remove('show');
      renderAll();
      toast(`Withdrawal of ${fmtMoney(amount)} requested`);
      _setTimeout(()=>{
        const wd=state.withdrawals[state.withdrawals.length-1];
        wd.status='completed'; renderTables();
        toast(`Withdrawal ${fmtMoney(amount)} completed`);
      },3000);
    });

    /* init */
    seed();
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
