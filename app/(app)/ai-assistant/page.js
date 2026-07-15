"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"body\">\n<aside class=\"sidebar\">\n<h4>Capabilities</h4>\n<div id=\"modeList\"></div>\n<div class=\"sidebar-sep\"></div>\n<button class=\"new-chat-btn\" id=\"btnNewChat\">+ New conversation</button>\n</aside>\n<div class=\"main\">\n<div class=\"mode-header\">\n<h2 id=\"modeTitle\">Generate Pine Script</h2>\n<p id=\"modeDesc\">Describe a strategy in plain words and get ready-to-use Pine Script v5 code.</p>\n</div>\n<div class=\"chat-scroll\" id=\"chatScroll\"></div>\n<div class=\"suggest-row\" id=\"suggestRow\"></div>\n<div class=\"code-attach\" id=\"codeAttach\">\n<div class=\"ca-head\"><span>Attach Pine Script code</span><button class=\"new-chat-btn\" id=\"btnClearCode\" style=\"width:auto;padding:3px 9px;font-size:10.5px;\">Clear</button></div>\n<textarea id=\"codeInput\" placeholder=\"Paste your Pine Script strategy code here\u2026\"></textarea>\n</div>\n<div class=\"input-bar\">\n<textarea id=\"chatInput\" placeholder=\"Message the AI Assistant\u2026\" rows=\"1\"></textarea>\n<button class=\"send-btn\" id=\"btnSend\">\u27a4</button>\n</div>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\n.page-root{display:flex;flex-direction:column;height:100%;}\nbutton,textarea,input{font-family:'Inter',sans-serif;}\n\n.topbar{display:flex;align-items:center;gap:10px;padding:11px 18px;border-bottom:1px solid var(--border);background:var(--surface);flex:none;}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n\n..page-root{flex:1;display:flex;min-height:0;}\n\n/* sidebar */\n.sidebar{width:250px;flex:none;border-right:1px solid var(--border);background:var(--surface);padding:14px;overflow-y:auto;}\n.sidebar h4{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;text-transform:uppercase;margin:0 0 10px;letter-spacing:.04em;}\n.mode-btn{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;background:transparent;border:1px solid transparent;border-radius:10px;padding:10px;cursor:pointer;margin-bottom:4px;color:var(--text);}\n.mode-btn:hover{background:var(--surface2);}\n.mode-btn.active{background:rgba(41,211,198,.1);border-color:var(--cyan);}\n.mode-btn .ic{width:30px;height:30px;border-radius:8px;background:var(--surface2);display:flex;align-items:center;justify-content:center;flex:none;font-size:15px;}\n.mode-btn.active .ic{background:var(--cyan);color:#0A0E13;}\n.mode-btn .mt{font-size:12.5px;font-weight:600;font-family:'Space Grotesk',sans-serif;}\n.mode-btn .md{font-size:10.5px;color:var(--textMuted);margin-top:1px;line-height:1.3;}\n.sidebar-sep{height:1px;background:var(--border);margin:14px 0;}\n.new-chat-btn{width:100%;background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:9px;font-size:12px;cursor:pointer;font-weight:600;}\n.new-chat-btn:hover{border-color:var(--borderLight);}\n\n/* main */\n.main{flex:1;display:flex;flex-direction:column;min-width:0;}\n.mode-header{padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface);}\n.mode-header h2{font-family:'Space Grotesk',sans-serif;font-size:14px;margin:0;}\n.mode-header p{font-size:11.5px;color:var(--textMuted);margin:2px 0 0;}\n\n.chat-scroll{flex:1;overflow-y:auto;padding:20px;display:flex;flex-direction:column;gap:16px;}\n.msg{display:flex;gap:10px;max-width:760px;}\n.msg.user{align-self:flex-end;flex-direction:row-reverse;}\n.avatar{width:26px;height:26px;border-radius:7px;flex:none;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;}\n.avatar.ai{background:var(--cyan);color:#0A0E13;}\n.avatar.user{background:var(--surface2);border:1px solid var(--border);color:var(--textMuted);}\n.bubble{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px 14px;font-size:13px;line-height:1.6;}\n.msg.user .bubble{background:var(--surface2);}\n.bubble p{margin:0 0 8px;}\n.bubble p:last-child{margin-bottom:0;}\n.code-block{position:relative;background:var(--bg);border:1px solid var(--border);border-radius:9px;margin:8px 0;overflow:hidden;}\n.code-block .cb-head{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid var(--border);font-size:10px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;}\n.code-block .cb-head button{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:5px;padding:3px 8px;font-size:10px;cursor:pointer;}\n.code-block pre{margin:0;padding:10px 12px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:11.5px;line-height:19px;}\n.tok-kw{color:var(--purple);font-weight:600;} .tok-fn{color:var(--blue);} .tok-str{color:var(--green);} .tok-num{color:var(--amber);} .tok-com{color:var(--textFaint);font-style:italic;}\n\n.typing{display:flex;gap:4px;padding:6px 2px;}\n.typing span{width:6px;height:6px;border-radius:99px;background:var(--textFaint);animation:bounce 1.2s infinite;}\n.typing span:nth-child(2){animation-delay:.15s;} .typing span:nth-child(3){animation-delay:.3s;}\n@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.4;}30%{transform:translateY(-4px);opacity:1;}}\n\n.suggest-row{display:flex;gap:7px;flex-wrap:wrap;padding:0 20px 12px;}\n.suggest-chip{background:var(--surface);border:1px solid var(--border);color:var(--textMuted);border-radius:99px;padding:6px 12px;font-size:11.5px;cursor:pointer;}\n.suggest-chip:hover{border-color:var(--cyan);color:var(--text);}\n\n.code-attach{margin:0 20px 10px;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:10px 12px;display:none;}\n.code-attach.show{display:block;}\n.code-attach .ca-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;}\n.code-attach .ca-head span{font-size:10.5px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;text-transform:uppercase;}\n.code-attach textarea{width:100%;background:var(--bg);border:1px solid var(--border);border-radius:7px;padding:8px 10px;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11.5px;resize:vertical;min-height:80px;outline:none;}\n.code-attach textarea:focus{border-color:var(--cyan);}\n\n.input-bar{display:flex;gap:8px;padding:12px 20px 18px;border-top:1px solid var(--border);background:var(--surface);align-items:flex-end;}\n.input-bar textarea{flex:1;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:11px 13px;color:var(--text);font-size:13px;resize:none;outline:none;max-height:140px;font-family:'Inter',sans-serif;}\n.input-bar textarea:focus{border-color:var(--cyan);}\n.send-btn{background:var(--cyan);color:#0A0E13;border:none;border-radius:10px;width:42px;height:42px;flex:none;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center;font-weight:700;}\n.send-btn:disabled{opacity:.4;cursor:default;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function AiAssistantPage() {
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

    /* ---------------- syntax highlighting (shared style with Strategy Builder) ---------------- */
    function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
    const TOKEN_RE=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b(?:ta|math|str|array|input|strategy|color|line|label|table|syminfo|timeframe|matrix|map|request)\.\w+\b)|(\b(?:strategy|indicator|study|if|else|for|while|var|varip|import|export|method|type|switch|break|continue|return|true|false|and|or|not)\b)|(\b\d+\.?\d*\b)/g;
    function highlightLine(line){
      const esc=escapeHtml(line);
      return esc.replace(TOKEN_RE,(m,com,str,fn,kw,num)=>{
        if(com)return `<span class="tok-com">${m}</span>`;
        if(str)return `<span class="tok-str">${m}</span>`;
        if(fn)return `<span class="tok-fn">${m}</span>`;
        if(kw)return `<span class="tok-kw">${m}</span>`;
        if(num)return `<span class="tok-num">${m}</span>`;
        return m;
      });
    }
    function highlightCode(code){return code.split('\n').map(highlightLine).join('\n');}

    /* ---------------- modes ---------------- */
    const MODES={
      pine:{
        icon:'⌁', title:'Generate Pine Script', needsCode:false,
        desc:'Describe a strategy in plain words and get ready-to-use Pine Script v5 code.',
        sidebarDesc:'Describe → get working code',
        system:'You are the AI Assistant inside MK Trader Pro, a crypto/forex algo-trading platform. The user wants you to GENERATE Pine Script v5 code for a trading strategy or indicator based on their description. Always respond with a short explanation followed by a single ```pinescript fenced code block containing complete, syntactically plausible Pine Script v5 code (starting with //@version=5). Keep explanation concise (2-4 sentences).',
        suggestions:['BTC EMA crossover with stop loss','RSI mean-reversion strategy','Bollinger Band breakout indicator','MACD trend-following strategy'],
      },
      strategy:{
        icon:'✦', title:'Generate Strategy', needsCode:false,
        desc:'Turn a trading idea into a full strategy plan plus the Pine Script to run it.',
        sidebarDesc:'Idea → full strategy + code',
        system:'You are the AI Assistant inside MK Trader Pro. The user wants you to design a full trading STRATEGY from an idea: entry/exit rules, risk management, position sizing, and then the Pine Script v5 implementation. Structure your reply as: 1) short strategy logic summary, 2) a ```pinescript fenced code block with complete v5 code, 3) one line of risk-management advice. Keep prose concise.',
        suggestions:['Swing strategy for BTC on 4H','Scalping strategy for high volatility','Trend-following strategy with trailing stop','Range-bound mean reversion strategy'],
      },
      optimize:{
        icon:'⚙', title:'Optimize Strategy', needsCode:true,
        desc:'Paste your Pine Script and tell the AI what to improve — win rate, drawdown, fewer false signals.',
        sidebarDesc:'Improve an existing strategy',
        system:'You are the AI Assistant inside MK Trader Pro. The user will paste existing Pine Script v5 strategy code and describe what they want optimized (e.g. reduce drawdown, improve win rate, reduce whipsaws). Suggest concrete parameter or logic changes, explain the reasoning briefly, then give the FULL revised code in a single ```pinescript fenced block.',
        suggestions:['Reduce max drawdown','Improve win rate','Add a trailing stop loss','Reduce false signals in choppy markets'],
      },
      fix:{
        icon:'✕', title:'Fix Code Error', needsCode:true,
        desc:'Paste code that has an error or isn’t compiling, and describe the error message.',
        sidebarDesc:'Debug and repair broken code',
        system:'You are the AI Assistant inside MK Trader Pro. The user will paste Pine Script v5 code that has a bug or compile error, and may describe the error message. Identify the likely cause in 1-3 sentences, then return the corrected FULL code in a single ```pinescript fenced block. If no error is visible, say so and suggest what additional info you need.',
        suggestions:['Getting a syntax error on compile','Strategy compiles but never enters trades','Plot values look wrong','Undefined variable error'],
      },
      explain:{
        icon:'ⓘ', title:'Explain Strategy', needsCode:true,
        desc:'Paste any Pine Script and get a plain-language walkthrough of what it does.',
        sidebarDesc:'Understand code line by line',
        system:'You are the AI Assistant inside MK Trader Pro. The user will paste Pine Script v5 code. Explain in plain language: what indicators it uses, its entry/exit logic, and any risk management, in a short bulleted summary. Do not just restate the code line by line — explain intent and behavior. No large code block needed unless clarifying a specific snippet.',
        suggestions:['Explain this strategy simply','What indicators does this use?','Explain the entry and exit logic','What are the risks in this strategy?'],
      },
      improve:{
        icon:'▲', title:'Improve Backtest', needsCode:true,
        desc:'Paste your strategy code and backtest stats — get suggestions to strengthen the results.',
        sidebarDesc:'Turn weak stats into strong ones',
        system:'You are the AI Assistant inside MK Trader Pro. The user will paste Pine Script v5 code and optionally describe their backtest results (win rate, drawdown, profit factor, etc). Diagnose likely weaknesses (overfitting, poor risk/reward, no filter for choppy markets, etc) in a short bulleted list, then give ONE prioritized code change as a ```pinescript fenced block (not necessarily the full strategy — just the changed section with brief context).',
        suggestions:['My profit factor is only 1.1, help improve it','Win rate is 38%, too many losing trades','Max drawdown is 42%, too risky','Backtest looks good in trend but bad in chop'],
      },
    };
    const MODE_ORDER=['pine','strategy','optimize','fix','explain','improve'];

    let currentMode='pine';
    let history=[]; // {role, content} per mode, keyed separately
    let convos=Object.fromEntries(MODE_ORDER.map(k=>[k,[]])); // stores {role,text}

    /* ---------------- sidebar ---------------- */
    function renderSidebar(){
      const wrap=document.getElementById('modeList');
      wrap.innerHTML=MODE_ORDER.map(k=>{
        const m=MODES[k];
        return `<button class="mode-btn ${k===currentMode?'active':''}" data-mode="${k}">
          <span class="ic">${m.icon}</span>
          <span><span class="mt">${m.title}</span><br><span class="md">${m.sidebarDesc}</span></span>
        </button>`;
      }).join('');
      wrap.querySelectorAll('.mode-btn').forEach(b=>b.addEventListener('click',()=>switchMode(b.dataset.mode)));
    }

    function switchMode(key){
      currentMode=key;
      const m=MODES[key];
      document.getElementById('modeTitle').textContent=m.title;
      document.getElementById('modeDesc').textContent=m.desc;
      document.getElementById('codeAttach').classList.toggle('show',m.needsCode);
      renderSidebar();
      renderSuggestions();
      renderChat();
    }

    function renderSuggestions(){
      const row=document.getElementById('suggestRow');
      const m=MODES[currentMode];
      if(convos[currentMode].length){row.innerHTML='';return;}
      row.innerHTML=m.suggestions.map(s=>`<button class="suggest-chip" data-text="${s.replace(/"/g,'&quot;')}">${s}</button>`).join('');
      row.querySelectorAll('.suggest-chip').forEach(c=>c.addEventListener('click',()=>{
        document.getElementById('chatInput').value=c.dataset.text;
        document.getElementById('chatInput').focus();
      }));
    }

    /* ---------------- markdown-lite + code render ---------------- */
    function renderBubbleContent(text){
      const parts=text.split(/```(?:pinescript|pine|javascript|js)?\n?/);
      // parts alternate: text, code, text, code ... (first element is text before first fence)
      let html='';
      parts.forEach((part,i)=>{
        if(i%2===0){
          if(part.trim()){
            html+=part.trim().split(/\n{2,}/).map(p=>`<p>${escapeHtml(p).replace(/\n/g,'<br>')}</p>`).join('');
          }
        } else {
          const code=part.replace(/```$/,'').trim();
          html+=`<div class="code-block"><div class="cb-head"><span>pinescript</span><button class="copy-btn">Copy</button></div><pre><code>${highlightCode(code)}</code></pre></div>`;
        }
      });
      return html;
    }

    function renderChat(){
      const wrap=document.getElementById('chatScroll');
      const msgs=convos[currentMode];
      if(!msgs.length){
        wrap.innerHTML=`<div style="margin:auto;text-align:center;color:var(--textFaint);font-size:12.5px;max-width:320px;">
          <div style="font-size:26px;margin-bottom:8px;">${MODES[currentMode].icon}</div>
          Ask the AI Assistant to ${MODES[currentMode].title.toLowerCase()}. Try a suggestion below or type your own request.
        </div>`;
        renderSuggestions();
        return;
      }
      wrap.innerHTML=msgs.map(m=>{
        if(m.role==='user'){
          return `<div class="msg user"><div class="avatar user">U</div><div class="bubble">${renderBubbleContent(m.text)}</div></div>`;
        }
        if(m.role==='typing'){
          return `<div class="msg ai"><div class="avatar ai">AI</div><div class="bubble"><div class="typing"><span></span><span></span><span></span></div></div></div>`;
        }
        return `<div class="msg ai"><div class="avatar ai">AI</div><div class="bubble">${renderBubbleContent(m.text)}</div></div>`;
      }).join('');
      wrap.querySelectorAll('.copy-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
          const code=btn.closest('.code-block').querySelector('code').textContent;
          navigator.clipboard.writeText(code).then(()=>toast('Code copied — paste into Strategy Builder'));
        });
      });
      wrap.scrollTop=wrap.scrollHeight;
    }

    /* ---------------- send ---------------- */
    const chatInput=document.getElementById('chatInput');
    const btnSend=document.getElementById('btnSend');
    const codeInput=document.getElementById('codeInput');

    chatInput.addEventListener('input',()=>{
      chatInput.style.height='auto';
      chatInput.style.height=Math.min(140,chatInput.scrollHeight)+'px';
    });
    chatInput.addEventListener('keydown',(e)=>{
      if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}
    });
    btnSend.addEventListener('click',send);
    document.getElementById('btnClearCode').addEventListener('click',()=>{codeInput.value='';});
    document.getElementById('btnNewChat').addEventListener('click',()=>{
      convos[currentMode]=[];
      chatInput.value=''; codeInput.value='';
      renderChat();
      toast('New conversation started');
    });

    async function send(){
      const text=chatInput.value.trim();
      const code=codeInput.value.trim();
      if(!text)return;
      const m=MODES[currentMode];
      if(m.needsCode&&!code){toast('Paste your Pine Script code above first');return;}

      const displayText=text;
      convos[currentMode].push({role:'user',text:displayText});
      chatInput.value=''; chatInput.style.height='auto';
      renderChat();
      convos[currentMode].push({role:'typing'});
      renderChat();

      const userContent = code ? `${text}\n\n\`\`\`pinescript\n${code}\n\`\`\`` : text;

      const apiMessages=convos[currentMode]
        .filter(x=>x.role==='user'||x.role==='assistant')
        .slice(0,-1)
        .map(x=>({role:x.role,content:x.text}))
        .concat([{role:'user',content:userContent}]);

      try{
        const response=await fetch('/api/ai',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            model:'claude-sonnet-4-6',
            max_tokens:1000,
            system:m.system,
            messages:apiMessages,
          }),
        });
        const data=await response.json();
        const replyText=(data.content||[]).map(b=>b.type==='text'?b.text:'').join('\n').trim() || "I couldn't generate a response — try rephrasing your request.";
        convos[currentMode].pop(); // remove typing indicator
        convos[currentMode].push({role:'assistant',text:replyText});
      }catch(e){
        convos[currentMode].pop();
        convos[currentMode].push({role:'assistant',text:"Something went wrong reaching the AI Assistant. Please try again."});
      }
      renderChat();
    }

    /* init */
    switchMode('pine');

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
