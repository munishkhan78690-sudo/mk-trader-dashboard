"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"body\">\n<aside class=\"sidebar\">\n<button class=\"nav-btn active\" data-ch=\"ai\"><span class=\"ic\">\u2726</span><span><div class=\"nt\">AI Chat</div><div class=\"nd\">Instant platform Q&amp;A</div></span></button>\n<button class=\"nav-btn\" data-ch=\"support\"><span class=\"ic\">\ud83c\udfa7</span><span><div class=\"nt\">Support Chat</div><div class=\"nd\">Talk to our team</div></span></button>\n<button class=\"nav-btn\" data-ch=\"community\"><span class=\"ic\">\ud83d\udc65</span><span><div class=\"nt\">Community</div><div class=\"nd\" id=\"communityCount\">\u2014 online</div></span></button>\n<button class=\"nav-btn\" data-ch=\"developer\"><span class=\"ic\">{ }</span><span><div class=\"nt\">Developer Chat</div><div class=\"nd\">API &amp; webhooks</div></span></button>\n<button class=\"nav-btn\" data-ch=\"tickets\"><span class=\"ic\">\ud83c\udfab</span><span><div class=\"nt\">Tickets</div><div class=\"nd\" id=\"ticketCount\">0 open</div></span></button>\n</aside>\n<!-- AI CHAT -->\n<div class=\"panel active\" id=\"panel-ai\">\n<div class=\"panel-header\">\n<div class=\"agent-avatar\" style=\"background:var(--cyan);\">AI</div>\n<div><h2>AI Chat</h2><p><span class=\"d\"></span>Always online</p></div>\n</div>\n<div class=\"chat-scroll\" id=\"ai-scroll\"></div>\n<div class=\"input-bar\">\n<textarea id=\"ai-input\" placeholder=\"Ask about strategies, features, or how something works\u2026\" rows=\"1\"></textarea>\n<button class=\"send-btn\" id=\"ai-send\">\u27a4</button>\n</div>\n</div>\n<!-- SUPPORT CHAT -->\n<div class=\"panel\" id=\"panel-support\">\n<div class=\"panel-header\">\n<div class=\"agent-avatar\" style=\"background:var(--amber);\">N</div>\n<div><h2>Support Chat</h2><p id=\"supportStatusText\"><span class=\"d\"></span>Connecting\u2026</p></div>\n</div>\n<div class=\"chat-scroll\" id=\"support-scroll\"></div>\n<div class=\"input-bar\">\n<textarea id=\"support-input\" placeholder=\"Describe your issue\u2026\" rows=\"1\"></textarea>\n<button class=\"send-btn\" id=\"support-send\">\u27a4</button>\n</div>\n</div>\n<!-- COMMUNITY -->\n<div class=\"panel\" id=\"panel-community\">\n<div class=\"panel-header\">\n<div class=\"agent-avatar\" style=\"background:var(--purple);\">#</div>\n<div><h2>Community Chat</h2><p><span class=\"d\"></span><span id=\"communityCount2\">\u2014 traders online</span></p></div>\n</div>\n<div class=\"chat-scroll\" id=\"community-scroll\"></div>\n<div class=\"input-bar\">\n<textarea id=\"community-input\" placeholder=\"Say something to the community\u2026\" rows=\"1\"></textarea>\n<button class=\"send-btn\" id=\"community-send\">\u27a4</button>\n</div>\n</div>\n<!-- DEVELOPER -->\n<div class=\"panel\" id=\"panel-developer\">\n<div class=\"panel-header\">\n<div class=\"agent-avatar\" style=\"background:var(--blue);\">{ }</div>\n<div><h2>Developer Chat</h2><p><span class=\"d\"></span>API, webhooks &amp; Pine Script talk</p></div>\n</div>\n<div class=\"chat-scroll\" id=\"developer-scroll\"></div>\n<div class=\"input-bar\">\n<textarea id=\"developer-input\" placeholder=\"Ask the dev community\u2026\" rows=\"1\"></textarea>\n<button class=\"send-btn\" id=\"developer-send\">\u27a4</button>\n</div>\n</div>\n<!-- TICKETS -->\n<div class=\"panel\" id=\"panel-tickets\">\n<div class=\"panel-header\">\n<div><h2>Ticket System</h2><p style=\"color:var(--textMuted);\">Track and manage your support requests</p></div>\n<div class=\"spacer\"></div>\n<button class=\"btn btn-cyan\" id=\"btnNewTicket\">+ New Ticket</button>\n</div>\n<div class=\"tickets-wrap\" id=\"ticketsList\"></div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"ticketModal\">\n<div class=\"modal\">\n<h2>New Support Ticket</h2>\n<div class=\"field-row\"><label>SUBJECT</label><input id=\"tSubject\" placeholder=\"Brief summary of the issue\"/></div>\n<div class=\"field-row\"><label>CATEGORY</label>\n<select id=\"tCategory\"><option>Billing</option><option>API / Broker Connection</option><option>Strategy Builder</option><option>Backtesting</option><option>Live Trading</option><option>Other</option></select>\n</div>\n<div class=\"field-row\"><label>PRIORITY</label>\n<select id=\"tPriority\"><option>Low</option><option selected=\"\">Medium</option><option>High</option><option>Urgent</option></select>\n</div>\n<div class=\"field-row\"><label>DESCRIPTION</label><textarea id=\"tDesc\" placeholder=\"Describe what happened\u2026\"></textarea></div>\n<div class=\"row\">\n<button class=\"btn\" id=\"tCancel\">Cancel</button>\n<button class=\"btn btn-cyan\" id=\"tSubmit\">Submit Ticket</button>\n</div>\n</div>\n</div>\n<div class=\"modal-backdrop\" id=\"ticketDetailModal\">\n<div class=\"modal\" style=\"max-width:520px;\">\n<h2 id=\"tdSubject\">Ticket</h2>\n<div id=\"tdMeta\" style=\"font-size:11px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;margin-bottom:12px;\"></div>\n<div id=\"tdThread\" style=\"max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;margin-bottom:6px;\"></div>\n<div class=\"row\"><button class=\"btn\" id=\"tdClose\">Close</button></div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\n.page-root{display:flex;flex-direction:column;height:100%;}\nbutton,textarea,input,select{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:10px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex:none;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n\n..page-root{flex:1;display:flex;min-height:0;}\n\n.sidebar{width:220px;flex:none;border-right:1px solid var(--border);background:var(--surface);padding:12px;}\n.nav-btn{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:1px solid transparent;border-radius:10px;padding:10px;cursor:pointer;color:var(--text);margin-bottom:3px;}\n.nav-btn:hover{background:var(--surface2);}\n.nav-btn.active{background:rgba(41,211,198,.1);border-color:var(--cyan);}\n.nav-btn .ic{width:28px;height:28px;border-radius:8px;background:var(--surface2);display:flex;align-items:center;justify-content:center;flex:none;font-size:14px;}\n.nav-btn.active .ic{background:var(--cyan);color:#0A0E13;}\n.nav-btn .nt{font-size:12.5px;font-weight:600;font-family:'Space Grotesk',sans-serif;}\n.nav-btn .nd{font-size:10px;color:var(--textMuted);}\n.nav-online{display:flex;align-items:center;gap:5px;font-size:10px;color:var(--green);font-family:'JetBrains Mono',monospace;margin-top:1px;}\n.nav-online .d{width:5px;height:5px;border-radius:99px;background:var(--green);}\n\n.panel{flex:1;display:none;flex-direction:column;min-width:0;}\n.panel.active{display:flex;}\n.panel-header{display:flex;align-items:center;gap:10px;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface);}\n.panel-header .agent-avatar{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex:none;}\n.panel-header h2{font-family:'Space Grotesk',sans-serif;font-size:14px;margin:0;}\n.panel-header p{font-size:11px;color:var(--textMuted);margin:1px 0 0;display:flex;align-items:center;gap:5px;}\n.panel-header p .d{width:6px;height:6px;border-radius:99px;background:var(--green);}\n.panel-header .spacer{flex:1;}\n\n.chat-scroll{flex:1;overflow-y:auto;padding:18px 20px;display:flex;flex-direction:column;gap:12px;}\n.msg{display:flex;gap:9px;max-width:640px;}\n.msg.me{align-self:flex-end;flex-direction:row-reverse;}\n.avatar{width:26px;height:26px;border-radius:8px;flex:none;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#0A0E13;}\n.bubble-wrap{display:flex;flex-direction:column;gap:2px;}\n.msg.me .bubble-wrap{align-items:flex-end;}\n.msg-meta{font-size:10px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;display:flex;gap:6px;align-items:center;}\n.dev-badge{background:rgba(41,211,198,.15);color:var(--cyan);padding:1px 6px;border-radius:99px;font-size:9px;font-weight:700;}\n.bubble{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:9px 13px;font-size:13px;line-height:1.55;max-width:520px;}\n.msg.me .bubble{background:rgba(41,211,198,.14);border-color:rgba(41,211,198,.3);}\n.bubble p{margin:0 0 6px;} .bubble p:last-child{margin:0;}\n.code-block{background:var(--bg);border:1px solid var(--border);border-radius:8px;margin:6px 0;overflow:hidden;}\n.code-block pre{margin:0;padding:8px 10px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:11px;line-height:17px;color:var(--text);}\n.tok-kw{color:var(--purple);font-weight:600;} .tok-fn{color:var(--blue);} .tok-str{color:var(--green);} .tok-num{color:var(--amber);} .tok-com{color:var(--textFaint);}\n\n.typing{display:flex;gap:4px;padding:5px 2px;}\n.typing span{width:6px;height:6px;border-radius:99px;background:var(--textFaint);animation:bounce 1.2s infinite;}\n.typing span:nth-child(2){animation-delay:.15s;} .typing span:nth-child(3){animation-delay:.3s;}\n@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.4;}30%{transform:translateY(-4px);opacity:1;}}\n.system-msg{align-self:center;font-size:11px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;background:var(--surface);border:1px solid var(--border);border-radius:99px;padding:4px 12px;}\n\n.input-bar{display:flex;gap:8px;padding:12px 20px 16px;border-top:1px solid var(--border);background:var(--surface);align-items:flex-end;}\n.input-bar textarea{flex:1;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 13px;color:var(--text);font-size:13px;resize:none;outline:none;max-height:120px;font-family:'Inter',sans-serif;}\n.input-bar textarea:focus{border-color:var(--cyan);}\n.send-btn{background:var(--cyan);color:#0A0E13;border:none;border-radius:10px;width:40px;height:40px;flex:none;cursor:pointer;font-size:15px;font-weight:700;}\n.send-btn:disabled{opacity:.4;}\n\n/* tickets */\n.tickets-wrap{flex:1;overflow-y:auto;padding:18px 20px;}\n.ticket-row{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;margin-bottom:8px;cursor:pointer;}\n.ticket-row:hover{border-color:var(--borderLight);}\n.ticket-row .tid{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--textFaint);min-width:64px;}\n.ticket-row .tsubj{flex:1;font-size:12.5px;font-weight:600;font-family:'Space Grotesk',sans-serif;}\n.ticket-row .tcat{font-size:10.5px;color:var(--textMuted);font-family:'JetBrains Mono',monospace;}\n.status-badge{padding:2px 9px;border-radius:99px;font-size:10px;font-weight:700;}\n.status-badge.open{background:rgba(255,159,67,.15);color:var(--amber);}\n.status-badge.progress{background:rgba(56,189,248,.15);color:var(--blue);}\n.status-badge.resolved{background:rgba(52,211,153,.15);color:var(--green);}\n.btn{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:8px 13px;font-size:12px;cursor:pointer;font-weight:600;}\n.btn:hover{border-color:var(--borderLight);}\n.btn-cyan{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);}\n\n/* modal */\n.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:80;opacity:0;pointer-events:none;transition:opacity .2s;}\n.modal-backdrop.show{opacity:1;pointer-events:auto;}\n.modal{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:22px;max-width:440px;width:90%;}\n.modal h2{font-family:'Space Grotesk',sans-serif;font-size:16px;margin:0 0 14px;}\n.field-row{display:flex;flex-direction:column;gap:5px;margin-bottom:11px;}\n.field-row label{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.field-row input,.field-row select,.field-row textarea{background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:9px 11px;color:var(--text);font-size:12.5px;outline:none;}\n.field-row textarea{min-height:80px;resize:vertical;font-family:'Inter',sans-serif;}\n.field-row input:focus,.field-row select:focus,.field-row textarea:focus{border-color:var(--cyan);}\n.modal .row{display:flex;gap:10px;justify-content:flex-end;margin-top:6px;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function LiveChatPage() {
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
      clearTimeout(toast._t); toast._t=_setTimeout(()=>el.classList.remove('show'),2200);
    }
    function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
    function fmtTime(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}

    const TOKEN_RE=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b(?:ta|math|str|array|input|strategy|color|line|label|table|syminfo|timeframe)\.\w+\b)|(\b(?:strategy|indicator|study|if|else|for|while|var|true|false|and|or|not)\b)|(\b\d+\.?\d*\b)/g;
    function highlightLine(line){
      const esc=escapeHtml(line);
      return esc.replace(TOKEN_RE,(m,com,str,fn,kw,num)=>{
        if(com)return `<span class="tok-com">${m}</span>`; if(str)return `<span class="tok-str">${m}</span>`;
        if(fn)return `<span class="tok-fn">${m}</span>`; if(kw)return `<span class="tok-kw">${m}</span>`;
        if(num)return `<span class="tok-num">${m}</span>`; return m;
      });
    }
    function renderBubbleContent(text){
      const parts=text.split(/```(?:pinescript|pine)?\n?/);
      let html='';
      parts.forEach((part,i)=>{
        if(i%2===0){ if(part.trim())html+=part.trim().split(/\n{2,}/).map(p=>`<p>${escapeHtml(p).replace(/\n/g,'<br>')}</p>`).join(''); }
        else { const code=part.replace(/```$/,'').trim(); html+=`<div class="code-block"><pre><code>${code.split('\n').map(highlightLine).join('\n')}</code></pre></div>`; }
      });
      return html;
    }
    function avatarColor(name){
      const colors=['#29D3C6','#FF9F43','#34D399','#A78BFA','#38BDF8','#F87171'];
      let h=0; for(const c of name)h=(h*31+c.charCodeAt(0))%colors.length;
      return colors[h];
    }
    function initials(name){return name.replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase();}

    /* ---------------- nav ---------------- */
    document.querySelectorAll('.nav-btn').forEach(b=>b.addEventListener('click',()=>switchChannel(b.dataset.ch)));
    function switchChannel(ch){
      document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.ch===ch));
      document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+ch));
      if(ch==='community')startCommunity(); else stopCommunity();
      if(ch==='developer')startDeveloper(); else stopDeveloper();
    }

    /* =========================================================
       AI CHAT (real API)
       ========================================================= */
    let aiHistory=[];
    function renderGeneric(scrollId,messages,emptyIcon,emptyText){
      const wrap=document.getElementById(scrollId);
      if(!messages.length){
        wrap.innerHTML=`<div style="margin:auto;text-align:center;color:var(--textFaint);font-size:12.5px;max-width:280px;"><div style="font-size:24px;margin-bottom:6px;">${emptyIcon}</div>${emptyText}</div>`;
        return;
      }
      wrap.innerHTML=messages.map(m=>{
        if(m.role==='system')return `<div class="system-msg">${escapeHtml(m.text)}</div>`;
        if(m.role==='typing')return `<div class="msg"><div class="avatar" style="background:${m.color||'var(--cyan)'}">${m.avatarText||'AI'}</div><div class="bubble-wrap"><div class="bubble"><div class="typing"><span></span><span></span><span></span></div></div></div></div>`;
        const isMe=m.role==='me';
        return `<div class="msg ${isMe?'me':''}">
          <div class="avatar" style="background:${m.color||'var(--cyan)'}">${m.avatarText||'?'}</div>
          <div class="bubble-wrap">
            <div class="msg-meta">${!isMe?`<span>${escapeHtml(m.name||'')}</span>`:''}${m.badge?`<span class="dev-badge">${m.badge}</span>`:''}<span>${fmtTime(m.t)}</span></div>
            <div class="bubble">${renderBubbleContent(m.text)}</div>
          </div></div>`;
      }).join('');
      wrap.scrollTop=wrap.scrollHeight;
    }

    async function sendAi(){
      const input=document.getElementById('ai-input');
      const text=input.value.trim(); if(!text)return;
      input.value=''; input.style.height='auto';
      aiHistory.push({role:'me',text,t:Date.now(),color:'var(--surface2)',avatarText:'U'});
      renderGeneric('ai-scroll',aiHistory,'✦','Ask anything about MK Trader Pro — strategies, backtesting, live trading, or how a feature works.');
      aiHistory.push({role:'typing',color:'var(--cyan)',avatarText:'AI'});
      renderGeneric('ai-scroll',aiHistory,'✦','');
      try{
        const apiMessages=aiHistory.filter(m=>m.role==='me'||m.role==='assistant').map(m=>({role:m.role==='me'?'user':'assistant',content:m.text}));
        const response=await fetch('/api/ai',{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:1000,
            system:"You are the friendly in-platform AI Chat assistant for MK Trader Pro, a crypto/forex algo-trading platform with Pine Script strategy building, backtesting, paper trading, and live Delta Exchange execution. Answer the user's question conversationally and concisely (2-5 sentences typically). Use a short pinescript code block only if directly relevant.",
            messages:apiMessages}),
        });
        const data=await response.json();
        const replyText=(data.content||[]).map(b=>b.type==='text'?b.text:'').join('\n').trim()||"Sorry, I couldn't generate a response — try again.";
        aiHistory.pop();
        aiHistory.push({role:'assistant',text:replyText,t:Date.now(),color:'var(--cyan)',avatarText:'AI'});
      }catch(e){
        aiHistory.pop();
        aiHistory.push({role:'assistant',text:'Something went wrong reaching the AI. Please try again.',t:Date.now(),color:'var(--cyan)',avatarText:'AI'});
      }
      renderGeneric('ai-scroll',aiHistory,'✦','');
    }
    document.getElementById('ai-send').addEventListener('click',sendAi);
    document.getElementById('ai-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendAi();}});
    renderGeneric('ai-scroll',aiHistory,'✦','Ask anything about MK Trader Pro — strategies, backtesting, live trading, or how a feature works.');

    /* =========================================================
       SUPPORT CHAT (rule-based mock agent)
       ========================================================= */
    let supportHistory=[];
    const SUPPORT_RULES=[
      [/deposit|withdraw/i,"Deposits and withdrawals are handled directly by Delta Exchange once connected — check Portfolio → Withdrawal History for status, or I can raise a ticket if one seems stuck."],
      [/api|connect|delta/i,"For API connection issues: double check your API key/secret have trading permissions enabled on Delta Exchange, then hit Test Connection on the Live Trading page before Connect."],
      [/error|bug|crash|not working/i,"Sorry about that! Could you tell me which page it happened on (Strategy Builder, Backtest, Live Trading)? I can also open a ticket so our dev team can look deeper."],
      [/backtest/i,"Backtests run on the last ~1 year of historical data by default. If results look off, check your EMA/RSI lengths — the AI Assistant can also help optimize the strategy."],
      [/password|login|forgot/i,"You can reset your password from the login screen using 'Forgot password?' — a reset link goes to your registered email."],
      [/live trading|real money|broker/i,"Live Trading needs a connected Delta Exchange API key. Once connected, press Start Strategy — Emergency Stop is always available if you need to exit immediately."],
      [/thank/i,"You're welcome! Let me know if anything else comes up."],
    ];
    function getSupportReply(text){
      for(const [re,reply] of SUPPORT_RULES) if(re.test(text)) return reply;
      return "Got it — I'll look into that for you. In the meantime, feel free to check our docs, or I can open a support ticket so our team can follow up directly.";
    }
    function initSupport(){
      supportHistory.push({role:'system',text:'You are now in the queue…'});
      renderGeneric('support-scroll',supportHistory,'🎧','');
      _setTimeout(()=>{
        supportHistory.push({role:'system',text:'Neha (Support Specialist) joined the chat'});
        supportHistory.push({role:'assistant',text:"Hi! I'm Neha from MK Trader Pro Support 👋 How can I help you today?",t:Date.now(),color:'var(--amber)',avatarText:'N',name:'Neha'});
        document.getElementById('supportStatusText').innerHTML='<span class="d"></span>Online — avg reply time 1 min';
        renderGeneric('support-scroll',supportHistory,'🎧','');
      },1400);
    }
    async function sendSupport(){
      const input=document.getElementById('support-input');
      const text=input.value.trim(); if(!text)return;
      input.value='';
      supportHistory.push({role:'me',text,t:Date.now(),color:'var(--surface2)',avatarText:'U'});
      renderGeneric('support-scroll',supportHistory,'🎧','');
      supportHistory.push({role:'typing',color:'var(--amber)',avatarText:'N'});
      renderGeneric('support-scroll',supportHistory,'🎧','');
      _setTimeout(()=>{
        supportHistory.pop();
        supportHistory.push({role:'assistant',text:getSupportReply(text),t:Date.now(),color:'var(--amber)',avatarText:'N',name:'Neha'});
        renderGeneric('support-scroll',supportHistory,'🎧','');
      },900+Math.random()*700);
    }
    document.getElementById('support-send').addEventListener('click',sendSupport);
    document.getElementById('support-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendSupport();}});
    initSupport();

    /* =========================================================
       COMMUNITY & DEVELOPER (simulated group chat)
       ========================================================= */
    const COMMUNITY_USERS=['CryptoRahul','AlgoQueen','SatoshiSam','ChartWizard99','FXNinja','QuantPriya','PipHunter','MoonBagDev'];
    const COMMUNITY_MSGS=[
      "anyone else backtesting EMA crossovers on 4H today?",
      "BTC just tapped the upper Bollinger band on 1H 👀",
      "my RSI reversal strategy is finally green this week",
      "does the news filter actually pause before FOMC? testing it now",
      "what leverage are you all using on live for BTC/USDT",
      "forward tested for 3 days, results look promising so far",
      "anyone tried the Renko chart type here? kinda clean",
      "AI assistant just fixed a bracket error in 2 seconds lol",
      "drawdown creeping up, might pause my strategy for the week",
      "nice, equity curve finally broke above the previous high",
    ];
    let communityHistory=[{role:'system',text:'Welcome to the MK Trader Pro community 👋'}];
    let communityTimer=null;
    function startCommunity(){
      if(communityTimer)return;
      communityTimer=_setInterval(()=>{
        const user=COMMUNITY_USERS[Math.floor(Math.random()*COMMUNITY_USERS.length)];
        const text=COMMUNITY_MSGS[Math.floor(Math.random()*COMMUNITY_MSGS.length)];
        communityHistory.push({role:'assistant',text,t:Date.now(),color:avatarColor(user),avatarText:initials(user),name:user});
        if(communityHistory.length>80)communityHistory.shift();
        renderGeneric('community-scroll',communityHistory,'👥','');
      },5000+Math.random()*3000);
    }
    function stopCommunity(){clearInterval(communityTimer);communityTimer=null;}
    function sendCommunity(){
      const input=document.getElementById('community-input');
      const text=input.value.trim(); if(!text)return;
      input.value='';
      communityHistory.push({role:'me',text,t:Date.now(),color:'var(--cyan)',avatarText:'YOU',name:'You'});
      renderGeneric('community-scroll',communityHistory,'👥','');
    }
    document.getElementById('community-send').addEventListener('click',sendCommunity);
    document.getElementById('community-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendCommunity();}});
    renderGeneric('community-scroll',communityHistory,'👥','');

    const DEV_MSGS_PLAIN=[
      "webhook payloads now include the strategy_id field, updating docs shortly",
      "is there a rate limit on the backtest API? hitting 429s in a loop",
      "Pine Script v5 request.security() — anyone using repainting-safe params?",
      "just shipped a fix for the OTP resend timer, was firing early",
      "anyone building a Telegram alert bridge off the execution log?",
      "custom indicator upload — is unlimited support literal or is there a cap?",
    ];
    const DEV_CODE_MSG={user:'MK Dev Team',badge:'DEV',text:"Here's the recommended pattern for pulling live P&L via webhook:\n\n```pinescript\nalertcondition(strategy.opentrades.profit(0) != 0, title=\"PnL Update\", message=\"{{strategy.order.alert_message}}\")\n```"};
    let developerHistory=[{role:'system',text:'Developer &amp; API discussion — keep it technical 🛠'}];
    let developerTimer=null;
    function startDeveloper(){
      if(developerTimer)return;
      let count=0;
      developerTimer=_setInterval(()=>{
        count++;
        if(count===3){
          developerHistory.push({role:'assistant',text:DEV_CODE_MSG.text,t:Date.now(),color:'var(--cyan)',avatarText:'DEV',name:DEV_CODE_MSG.user,badge:'DEV'});
        } else {
          const users=['api_yash','webhook_wizard','pine_master','infra_dee'];
          const user=users[Math.floor(Math.random()*users.length)];
          const text=DEV_MSGS_PLAIN[Math.floor(Math.random()*DEV_MSGS_PLAIN.length)];
          developerHistory.push({role:'assistant',text,t:Date.now(),color:avatarColor(user),avatarText:initials(user),name:user});
        }
        if(developerHistory.length>80)developerHistory.shift();
        renderGeneric('developer-scroll',developerHistory,'{ }','');
      },6000+Math.random()*3000);
    }
    function stopDeveloper(){clearInterval(developerTimer);developerTimer=null;}
    function sendDeveloper(){
      const input=document.getElementById('developer-input');
      const text=input.value.trim(); if(!text)return;
      input.value='';
      developerHistory.push({role:'me',text,t:Date.now(),color:'var(--cyan)',avatarText:'YOU',name:'You'});
      renderGeneric('developer-scroll',developerHistory,'{ }','');
    }
    document.getElementById('developer-send').addEventListener('click',sendDeveloper);
    document.getElementById('developer-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendDeveloper();}});
    renderGeneric('developer-scroll',developerHistory,'{ }','');

    /* fake online counters */
    function tickOnline(){
      const c1=120+Math.floor(Math.random()*40);
      const c2=18+Math.floor(Math.random()*10);
      document.getElementById('communityCount').textContent=c1+' online';
      document.getElementById('communityCount2').textContent=c1+' traders online';
    }
    tickOnline(); _setInterval(tickOnline,7000);

    /* =========================================================
       TICKETS
       ========================================================= */
    let tickets=[
      {id:'TCK-1042',subject:'API key not connecting to Delta Exchange',category:'API / Broker Connection',priority:'High',status:'progress',created:Date.now()-2*86400000,
        thread:[{from:'you',text:'My API key keeps failing on Test Connection, permissions look fine on my end.'},{from:'agent',text:"Thanks for the report — can you confirm the key has 'Trading' and 'Read' scopes enabled? We're also checking if this is a wider Delta Exchange issue."}]},
      {id:'TCK-1038',subject:'Backtest report PDF export is blank',category:'Backtesting',priority:'Medium',status:'resolved',created:Date.now()-6*86400000,
        thread:[{from:'you',text:'Exported PDF has stats but the equity chart image is missing.'},{from:'agent',text:'Fixed in the latest build — please try exporting again and let us know.'}]},
    ];
    function renderTickets(){
      const wrap=document.getElementById('ticketsList');
      const openCount=tickets.filter(t=>t.status!=='resolved').length;
      document.getElementById('ticketCount').textContent=openCount+' open';
      if(!tickets.length){wrap.innerHTML='<div style="color:var(--textFaint);text-align:center;padding:30px;">No tickets yet</div>';return;}
      wrap.innerHTML=[...tickets].reverse().map(t=>`
        <div class="ticket-row" data-id="${t.id}">
          <span class="tid">${t.id}</span>
          <span class="tsubj">${escapeHtml(t.subject)}</span>
          <span class="tcat">${t.category}</span>
          <span class="status-badge ${t.status}">${t.status==='progress'?'IN PROGRESS':t.status.toUpperCase()}</span>
        </div>`).join('');
      wrap.querySelectorAll('.ticket-row').forEach(r=>r.addEventListener('click',()=>openTicketDetail(r.dataset.id)));
    }
    function openTicketDetail(id){
      const t=tickets.find(x=>x.id===id); if(!t)return;
      document.getElementById('tdSubject').textContent=`${t.id} — ${t.subject}`;
      document.getElementById('tdMeta').textContent=`${t.category} · Priority: ${t.priority} · Opened ${new Date(t.created).toLocaleDateString()}`;
      document.getElementById('tdThread').innerHTML=t.thread.map(m=>`
        <div class="msg ${m.from==='you'?'me':''}">
          <div class="avatar" style="background:${m.from==='you'?'var(--surface2)':'var(--amber)'}">${m.from==='you'?'U':'N'}</div>
          <div class="bubble-wrap"><div class="bubble">${escapeHtml(m.text)}</div></div>
        </div>`).join('');
      document.getElementById('ticketDetailModal').classList.add('show');
    }
    document.getElementById('tdClose').addEventListener('click',()=>document.getElementById('ticketDetailModal').classList.remove('show'));

    document.getElementById('btnNewTicket').addEventListener('click',()=>document.getElementById('ticketModal').classList.add('show'));
    document.getElementById('tCancel').addEventListener('click',()=>document.getElementById('ticketModal').classList.remove('show'));
    document.getElementById('tSubmit').addEventListener('click',()=>{
      const subject=document.getElementById('tSubject').value.trim();
      if(!subject){toast('Add a subject first');return;}
      const t={
        id:'TCK-'+(1043+tickets.length),
        subject, category:document.getElementById('tCategory').value, priority:document.getElementById('tPriority').value,
        status:'open', created:Date.now(),
        thread:[{from:'you',text:document.getElementById('tDesc').value.trim()||'(no description)'}],
      };
      tickets.push(t);
      document.getElementById('tSubject').value=''; document.getElementById('tDesc').value='';
      document.getElementById('ticketModal').classList.remove('show');
      renderTickets();
      toast(`Ticket ${t.id} submitted`);
      _setTimeout(()=>{
        t.thread.push({from:'agent',text:"Thanks for reaching out — our team will review this and respond within 24 hours."});
        t.status='progress';
        renderTickets();
      },1600);
    });

    renderTickets();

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
