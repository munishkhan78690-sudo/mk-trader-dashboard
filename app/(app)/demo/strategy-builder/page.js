"use client";

import { useEffect, useRef } from "react";

const HTML = "<div class=\"app\">\n\n\n<div class=\"main\">\n<!-- EDITOR PANEL -->\n<aside class=\"editor-panel\">\n<div class=\"panel-header\"><h2>Pine Script Editor</h2><span class=\"tag\">v5</span></div>\n<div class=\"toolbar-row\">\n<input id=\"strategyName\" value=\"BTC EMA Crossover Strategy\"/>\n<button class=\"btn\" id=\"btnSave\">\ud83d\udcbe Save</button>\n</div>\n<div class=\"toolbar-row\">\n<select id=\"loadSelect\"><option value=\"\">Load strategy\u2026</option></select>\n<button class=\"btn\" id=\"btnImportTrigger\">Import</button>\n<input accept=\".txt,.pine,.js\" hidden=\"\" id=\"importFile\" type=\"file\"/>\n<button class=\"btn\" id=\"btnExport\">Export</button>\n</div>\n<div class=\"toolbar-row\">\n<select id=\"templateSelect\">\n<option value=\"\">Strategy templates\u2026</option>\n<option value=\"ema\">EMA Crossover</option>\n<option value=\"rsi\">RSI Reversal</option>\n<option value=\"macd\">MACD Trend Follow</option>\n<option value=\"bb\">Bollinger Breakout</option>\n</select>\n</div>\n<div class=\"ai-box\">\n<input id=\"aiPrompt\" placeholder='AI Strategy Builder \u2014 e.g. \"BTC EMA Crossover Strategy\"'/>\n<button class=\"btn btn-primary\" id=\"btnAiGenerate\">\u2728 Generate</button>\n</div>\n<div class=\"autocomplete-bar\" hidden=\"\" id=\"autocomplete\">\n<span class=\"ac-label\">SUGGESTIONS</span>\n<div id=\"acChips\" style=\"display:flex;gap:6px;\"></div>\n</div>\n<div class=\"editor-wrap\">\n<div class=\"gutter\" id=\"gutter\">1</div>\n<div class=\"code-area\">\n<pre id=\"highlight\"><code></code></pre>\n<textarea id=\"editor\" spellcheck=\"false\"></textarea>\n</div>\n</div>\n<div class=\"console-panel\">\n<div class=\"console-header\">\n<span>PROBLEMS</span><span id=\"errCount\"></span>\n<button class=\"btn\" id=\"btnCompile\">\u25b6 Compile</button>\n</div>\n<div id=\"consoleList\"></div>\n</div>\n</aside>\n<!-- CHART PANEL -->\n<section class=\"chart-panel\">\n<div class=\"chart-toolbar\">\n<div class=\"tf-buttons\" id=\"tfButtons\"></div>\n<select id=\"chartTypeSelect\">\n<option value=\"candlestick\">Candlestick</option>\n<option value=\"heikinashi\">Heikin Ashi</option>\n<option value=\"line\">Line</option>\n<option value=\"area\">Area</option>\n<option value=\"renko\">Renko</option>\n</select>\n<div class=\"indicator-add\">\n<select id=\"indicatorSelect\"></select>\n<button class=\"btn\" id=\"btnAddIndicator\">+ Indicator</button>\n</div>\n</div>\n<div class=\"indicator-chips\" id=\"indicatorChips\"></div>\n<div class=\"chart-area\">\n<div class=\"draw-tools\" id=\"drawTools\"></div>\n<div class=\"canvas-wrap\">\n<canvas id=\"mainCanvas\"></canvas>\n<div hidden=\"\" id=\"textInputOverlay\"><input id=\"textDrawInput\" placeholder=\"Label\u2026\"/></div>\n</div>\n</div>\n<div class=\"sub-panel-wrap\" hidden=\"\" id=\"rsiWrap\">\n<span class=\"sub-panel-label\">RSI 14</span>\n<canvas class=\"sub\" id=\"rsiCanvas\"></canvas>\n</div>\n<div class=\"sub-panel-wrap\" hidden=\"\" id=\"macdWrap\">\n<span class=\"sub-panel-label\">MACD 12/26/9</span>\n<canvas class=\"sub\" id=\"macdCanvas\"></canvas>\n</div>\n</section>\n</div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";
const CSS = "*{box-sizing:border-box;}\nbutton,select,input{font-family:'Inter',sans-serif;}\n.app{display:flex;flex-direction:column;min-height:100%;}\n\n/* topbar */\n.topbar{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid var(--border);background:var(--surface);}\n.logo{width:28px;height:28px;border-radius:8px;background:var(--cyan);display:flex;align-items:center;justify-content:center;font-weight:700;color:#0A0E13;font-size:13px;}\n.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;}\n.crumb{color:var(--textMuted);font-size:12px;margin-left:6px;}\n.crumb b{color:var(--textMuted);font-weight:500;}\n.crumb .dot{margin:0 6px;color:var(--textFaint);}\n\n/* ticker */\n.ticker{overflow:hidden;border-bottom:1px solid var(--border);background:var(--surface);}\n.ticker-track{display:flex;gap:28px;width:max-content;padding:7px 16px;animation:scrollTicker 30s linear infinite;white-space:nowrap;font-family:'JetBrains Mono',monospace;font-size:11px;}\n.ticker-track span{color:var(--textMuted);}\n.ticker-track b{color:var(--text);margin:0 6px;}\n@keyframes scrollTicker{from{transform:translateX(0);}to{transform:translateX(-50%);}}\n@media (prefers-reduced-motion:reduce){.ticker-track{animation:none;}}\n\n/* main split */\n.main{flex:1;display:flex;min-height:0;}\n@media (max-width:980px){.main{flex-direction:column;}}\n\n/* ---------- editor panel ---------- */\n.editor-panel{width:440px;min-width:340px;border-right:1px solid var(--border);display:flex;flex-direction:column;background:var(--bg);}\n@media (max-width:980px){.editor-panel{width:100%;border-right:none;border-bottom:1px solid var(--border);}}\n.panel-header{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--border);}\n.panel-header h2{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;margin:0;}\n.tag{font-size:10px;padding:2px 7px;border-radius:99px;background:rgba(41,211,198,.12);color:var(--cyan);font-family:'JetBrains Mono',monospace;}\n\n.toolbar-row{display:flex;gap:6px;padding:8px 12px;flex-wrap:wrap;border-bottom:1px solid var(--border);}\n.toolbar-row input[type=text], .toolbar-row input:not([type]), #strategyName{\n  flex:1;min-width:120px;background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:7px 10px;color:var(--text);font-size:12.5px;outline:none;\n}\n#strategyName:focus, select:focus{border-color:var(--cyan);}\n.btn{background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:7px 11px;font-size:12px;cursor:pointer;white-space:nowrap;transition:.15s;}\n.btn:hover{background:var(--surface2);border-color:var(--borderLight);}\n.btn-primary{background:var(--cyan);color:#0A0E13;border-color:var(--cyan);font-weight:600;}\n.btn-primary:hover{filter:brightness(1.08);}\n.btn-primary:disabled{opacity:.6;cursor:default;}\nselect{background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:7px 8px;font-size:12px;flex:1;outline:none;}\n\n.ai-box{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid var(--border);background:linear-gradient(180deg, rgba(41,211,198,.05), transparent);}\n.ai-box input{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:8px 10px;color:var(--text);font-size:12.5px;outline:none;}\n.ai-box input:focus{border-color:var(--cyan);}\n\n.autocomplete-bar{display:flex;align-items:center;gap:8px;padding:6px 12px;border-bottom:1px solid var(--border);background:var(--surface);overflow-x:auto;}\n.autocomplete-bar .ac-label{font-size:10px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;white-space:nowrap;}\n.ac-chip{background:var(--surface2);border:1px solid var(--border);color:var(--cyan);font-family:'JetBrains Mono',monospace;font-size:11px;padding:3px 8px;border-radius:5px;cursor:pointer;white-space:nowrap;}\n.ac-chip:hover{border-color:var(--cyan);}\n\n.editor-wrap{position:relative;flex:1;min-height:220px;display:flex;overflow:hidden;background:var(--surface);}\n.gutter{width:38px;flex:none;background:var(--surface);color:var(--textFaint);font-family:'JetBrains Mono',monospace;font-size:12.5px;line-height:20px;padding:10px 6px 10px 0;text-align:right;overflow:hidden;border-right:1px solid var(--border);white-space:pre;}\n.code-area{position:relative;flex:1;overflow:hidden;}\n.code-area pre, .code-area textarea{\n  position:absolute;inset:0;margin:0;padding:10px 12px;font-family:'JetBrains Mono',monospace;font-size:12.5px;line-height:20px;\n  white-space:pre;overflow:auto;tab-size:4;\n}\n.code-area pre{color:var(--text);pointer-events:none;z-index:1;}\n.code-area textarea{background:transparent;color:transparent;caret-color:var(--text);z-index:2;border:none;outline:none;resize:none;}\n.tok-kw{color:var(--purple);font-weight:600;}\n.tok-fn{color:var(--blue);}\n.tok-str{color:var(--green);}\n.tok-num{color:var(--amber);}\n.tok-com{color:var(--textFaint);font-style:italic;}\n\n.console-panel{border-top:1px solid var(--border);max-height:150px;display:flex;flex-direction:column;background:var(--surface);}\n.console-header{display:flex;align-items:center;gap:8px;padding:8px 12px;font-size:11px;color:var(--textMuted);border-bottom:1px solid var(--border);font-family:'JetBrains Mono',monospace;}\n.console-header #errCount{color:var(--red);}\n.console-header .btn{margin-left:auto;padding:4px 10px;}\n#consoleList{overflow-y:auto;padding:6px 12px;font-family:'JetBrains Mono',monospace;font-size:11.5px;}\n.problem{display:flex;gap:8px;padding:3px 0;}\n.problem .ln{color:var(--textFaint);min-width:34px;}\n.problem.error{color:var(--red);}\n.problem.warning{color:var(--amber);}\n.problem.ok{color:var(--green);}\n\n/* ---------- chart panel ---------- */\n.chart-panel{flex:1;display:flex;flex-direction:column;min-width:0;}\n.chart-toolbar{display:flex;align-items:center;gap:14px;padding:10px 14px;border-bottom:1px solid var(--border);flex-wrap:wrap;background:var(--surface);}\n.tf-buttons{display:flex;gap:3px;background:var(--bg);padding:3px;border-radius:8px;border:1px solid var(--border);}\n.tf-btn{background:transparent;border:none;color:var(--textMuted);font-size:11.5px;padding:5px 9px;border-radius:6px;cursor:pointer;font-family:'JetBrains Mono',monospace;}\n.tf-btn.active{background:var(--cyan);color:#0A0E13;font-weight:700;}\n.chart-toolbar select{max-width:150px;flex:none;}\n.indicator-add{display:flex;gap:6px;margin-left:auto;}\n.indicator-add select{min-width:150px;}\n\n.indicator-chips{display:flex;gap:6px;padding:8px 14px;flex-wrap:wrap;border-bottom:1px solid var(--border);min-height:20px;}\n.chip{display:flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:99px;padding:4px 6px 4px 10px;font-size:11px;font-family:'JetBrains Mono',monospace;}\n.chip .dot{width:7px;height:7px;border-radius:99px;}\n.chip button{background:none;border:none;color:var(--textFaint);cursor:pointer;font-size:13px;line-height:1;padding:2px 4px;}\n.chip button:hover{color:var(--red);}\n\n.chart-area{position:relative;flex:1;display:flex;min-height:260px;}\n.draw-tools{width:44px;flex:none;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column;align-items:center;padding:8px 0;gap:4px;}\n.tool-btn{width:32px;height:32px;border-radius:7px;background:transparent;border:1px solid transparent;color:var(--textMuted);cursor:pointer;display:flex;align-items:center;justify-content:center;}\n.tool-btn:hover{background:var(--surface2);color:var(--text);}\n.tool-btn.active{background:rgba(41,211,198,.15);border-color:var(--cyan);color:var(--cyan);}\n.tool-sep{width:22px;height:1px;background:var(--border);margin:4px 0;}\n.canvas-wrap{position:relative;flex:1;min-width:0;}\n#mainCanvas{width:100%;height:100%;display:block;cursor:crosshair;}\n.sub-panel-wrap{height:110px;border-top:1px solid var(--border);position:relative;}\n.sub-panel-label{position:absolute;top:4px;left:8px;font-size:10px;color:var(--textFaint);font-family:'JetBrains Mono',monospace;z-index:2;}\ncanvas.sub{width:100%;height:100%;display:block;}\n\n#textInputOverlay{position:absolute;z-index:5;}\n#textDrawInput{background:var(--surface2);border:1px solid var(--cyan);color:var(--text);border-radius:5px;padding:4px 7px;font-size:12px;outline:none;}\n\n.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:9px 16px;border-radius:8px;font-size:12.5px;opacity:0;transition:opacity .25s;pointer-events:none;z-index:50;}\n.toast.show{opacity:1;}";

export default function StrategyBuilderPage() {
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
    /* ============================= DATA / STATE ============================= */

    const TEMPLATES={
    ema:{name:"BTC EMA Crossover Strategy",code:
    `//@version=5
    strategy("BTC EMA Crossover Strategy", overlay=true)

    fastLen = input.int(9, title="Fast EMA Length")
    slowLen = input.int(21, title="Slow EMA Length")

    fastEMA = ta.ema(close, fastLen)
    slowEMA = ta.ema(close, slowLen)

    longCondition = ta.crossover(fastEMA, slowEMA)
    shortCondition = ta.crossunder(fastEMA, slowEMA)

    if (longCondition)
        strategy.entry("Long", strategy.long)

    if (shortCondition)
        strategy.entry("Short", strategy.short)

    plot(fastEMA, color=color.aqua, title="Fast EMA")
    plot(slowEMA, color=color.orange, title="Slow EMA")
    `},
    rsi:{name:"RSI Reversal Strategy",code:
    `//@version=5
    strategy("RSI Reversal Strategy", overlay=false)

    rsiLen = input.int(14, title="RSI Length")
    oversold = input.int(30, title="Oversold Level")
    overbought = input.int(70, title="Overbought Level")

    rsiValue = ta.rsi(close, rsiLen)

    if (ta.crossover(rsiValue, oversold))
        strategy.entry("Long", strategy.long)

    if (ta.crossunder(rsiValue, overbought))
        strategy.close("Long")

    plot(rsiValue, title="RSI")
    hline(oversold, "Oversold", color=color.green)
    hline(overbought, "Overbought", color=color.red)
    `},
    macd:{name:"MACD Trend Follow",code:
    `//@version=5
    strategy("MACD Trend Follow", overlay=false)

    [macdLine, signalLine, histLine] = ta.macd(close, 12, 26, 9)

    if (ta.crossover(macdLine, signalLine))
        strategy.entry("Long", strategy.long)

    if (ta.crossunder(macdLine, signalLine))
        strategy.close("Long")

    plot(macdLine, color=color.blue, title="MACD")
    plot(signalLine, color=color.orange, title="Signal")
    plot(histLine, style=plot.style_columns, title="Histogram")
    `},
    bb:{name:"Bollinger Breakout",code:
    `//@version=5
    strategy("Bollinger Breakout", overlay=true)

    len = input.int(20, title="BB Length")
    mult = input.float(2.0, title="BB Multiplier")

    basis = ta.sma(close, len)
    dev = mult * ta.stdev(close, len)
    upper = basis + dev
    lower = basis - dev

    if (ta.crossover(close, upper))
        strategy.entry("Long", strategy.long)

    if (ta.crossunder(close, lower))
        strategy.entry("Short", strategy.short)

    plot(basis, color=color.gray, title="Basis")
    plot(upper, color=color.green, title="Upper Band")
    plot(lower, color=color.red, title="Lower Band")
    `}};

    const KEYWORDS=["strategy","indicator","study","if","else","for","while","var","varip","input","plot","plotshape",
    "plotchar","hline","true","false","and","or","not","import","export","method","type","switch","break","continue","return",
    "ta.ema","ta.sma","ta.rsi","ta.macd","ta.crossover","ta.crossunder","ta.stdev","ta.atr","ta.highest","ta.lowest","ta.wma","ta.vwap",
    "input.int","input.float","input.bool","input.string","input.source",
    "strategy.entry","strategy.close","strategy.exit","strategy.long","strategy.short","strategy.cancel",
    "color.red","color.green","color.blue","color.orange","color.aqua","color.gray","color.purple",
    "math.abs","math.max","math.min","math.round","str.tostring","array.new_float"];

    /* ============================= EDITOR ============================= */
    const editor=document.getElementById('editor');
    const highlight=document.getElementById('highlight').querySelector('code');
    const gutter=document.getElementById('gutter');
    const strategyNameInput=document.getElementById('strategyName');
    const consoleList=document.getElementById('consoleList');
    const errCountEl=document.getElementById('errCount');
    const acBar=document.getElementById('autocomplete');
    const acChips=document.getElementById('acChips');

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

    function updateHighlight(){
      const lines=editor.value.split('\n');
      highlight.innerHTML=lines.map(highlightLine).join('\n')+'\n';
      gutter.textContent=lines.map((_,i)=>i+1).join('\n');
    }

    function syncScroll(){
      document.getElementById('highlight').scrollTop=editor.scrollTop;
      document.getElementById('highlight').scrollLeft=editor.scrollLeft;
      gutter.scrollTop=editor.scrollTop;
    }

    function lintCode(code){
      const lines=code.split('\n');
      const problems=[];
      const stack=[];
      const pairs={'(':')','[':']','{':'}'};
      const closers={')':'(', ']':'[', '}':'{'};
      lines.forEach((line,idx)=>{
        const codePart=line.split('//')[0];
        for(const ch of codePart){
          if(pairs[ch])stack.push({ch,line:idx+1});
          else if(closers[ch]){
            if(stack.length===0||stack[stack.length-1].ch!==closers[ch]){
              problems.push({line:idx+1,type:'error',message:`Unexpected '${ch}'`});
            } else stack.pop();
          }
        }
      });
      stack.forEach(s=>problems.push({line:s.line,type:'error',message:`Unclosed '${s.ch}'`}));
      if(!/\b(strategy|indicator|study)\s*\(/.test(code)){
        problems.push({line:1,type:'warning',message:'No strategy() or indicator() declaration found'});
      }
      if(problems.length===0)problems.push({line:0,type:'ok',message:'No problems detected'});
      return problems;
    }

    function runLinter(){
      const problems=lintCode(editor.value);
      const errCount=problems.filter(p=>p.type==='error').length;
      errCountEl.textContent=errCount>0?`${errCount} error${errCount>1?'s':''}`:'';
      consoleList.innerHTML=problems.map(p=>
        `<div class="problem ${p.type}"><span class="ln">${p.line>0?'Ln '+p.line:''}</span><span>${p.type==='ok'?'✓ ':''}${p.message}</span></div>`
      ).join('');
    }

    function getCurrentWord(){
      const pos=editor.selectionStart;
      const before=editor.value.slice(0,pos);
      const m=before.match(/[\w.]+$/);
      return m?m[0]:'';
    }

    function showAutocomplete(){
      const word=getCurrentWord();
      if(word.length<2){acBar.hidden=true;return;}
      const matches=KEYWORDS.filter(k=>k.toLowerCase().startsWith(word.toLowerCase()) && k.toLowerCase()!==word.toLowerCase()).slice(0,8);
      if(matches.length===0){acBar.hidden=true;return;}
      acChips.innerHTML=matches.map(m=>`<span class="ac-chip" data-val="${m}">${m}</span>`).join('');
      acBar.hidden=false;
    }

    acChips.addEventListener('click',(e)=>{
      const chip=e.target.closest('.ac-chip');
      if(!chip)return;
      const val=chip.dataset.val;
      const pos=editor.selectionStart;
      const before=editor.value.slice(0,pos);
      const after=editor.value.slice(pos);
      const word=getCurrentWord();
      const newBefore=before.slice(0,before.length-word.length)+val;
      editor.value=newBefore+after;
      editor.focus();
      const newPos=newBefore.length;
      editor.setSelectionRange(newPos,newPos);
      acBar.hidden=true;
      updateHighlight();runLinter();
    });

    editor.addEventListener('input',()=>{updateHighlight();runLinter();showAutocomplete();});
    editor.addEventListener('scroll',syncScroll);
    editor.addEventListener('keydown',(e)=>{
      if(e.key==='Tab'){
        e.preventDefault();
        const pos=editor.selectionStart;
        editor.value=editor.value.slice(0,pos)+'    '+editor.value.slice(pos);
        editor.setSelectionRange(pos+4,pos+4);
        updateHighlight();
      }
      if(e.key==='Escape')acBar.hidden=true;
    });

    document.getElementById('btnCompile').addEventListener('click',()=>{runLinter();toast('Compiled — check Problems panel');});

    /* templates */
    document.getElementById('templateSelect').addEventListener('change',(e)=>{
      const key=e.target.value; if(!key)return;
      const t=TEMPLATES[key];
      editor.value=t.code; strategyNameInput.value=t.name;
      updateHighlight();runLinter();
      e.target.value='';
    });

    /* AI generator */
    document.getElementById('btnAiGenerate').addEventListener('click',()=>{
      const promptEl=document.getElementById('aiPrompt');
      const btn=document.getElementById('btnAiGenerate');
      const prompt=(promptEl.value||'BTC EMA Crossover Strategy').trim();
      const p=prompt.toLowerCase();
      let key='ema';
      if(p.includes('rsi'))key='rsi';
      else if(p.includes('macd'))key='macd';
      else if(p.includes('bollinger')||p.includes('breakout'))key='bb';
      else if(p.includes('ema')||p.includes('crossover'))key='ema';
      btn.disabled=true;btn.textContent='Generating…';
      _setTimeout(()=>{
        const t=TEMPLATES[key];
        const code=t.code.replace(/strategy\("[^"]*"/,`strategy("${prompt.replace(/"/g,"'")}"`);
        editor.value=code; strategyNameInput.value=prompt;
        updateHighlight();runLinter();
        btn.disabled=false;btn.textContent='✨ Generate';
        toast('Strategy generated from prompt');
      },900);
    });

    /* save / load / import / export */
    const loadSelect=document.getElementById('loadSelect');
    async function refreshLoadList(){
      try{
        const res=await window.storage.list('strategy:',false);
        loadSelect.innerHTML='<option value="">Load strategy…</option>';
        (res&&res.keys?res.keys:[]).forEach(k=>{
          const name=k.slice('strategy:'.length);
          const opt=document.createElement('option');opt.value=k;opt.textContent=name;
          loadSelect.appendChild(opt);
        });
      }catch(e){/* storage not available yet */}
    }
    document.getElementById('btnSave').addEventListener('click',async()=>{
      const name=strategyNameInput.value.trim()||'Untitled Strategy';
      try{
        await window.storage.set('strategy:'+name, JSON.stringify({name,code:editor.value,savedAt:Date.now()}), false);
        await refreshLoadList();
        toast(`Saved "${name}"`);
      }catch(e){toast('Save failed — try again');}
    });
    loadSelect.addEventListener('change',async()=>{
      const key=loadSelect.value; if(!key)return;
      try{
        const res=await window.storage.get(key,false);
        if(res){const data=JSON.parse(res.value);editor.value=data.code;strategyNameInput.value=data.name;updateHighlight();runLinter();toast(`Loaded "${data.name}"`);}
      }catch(e){toast('Load failed');}
    });
    document.getElementById('btnImportTrigger').addEventListener('click',()=>document.getElementById('importFile').click());
    document.getElementById('importFile').addEventListener('change',(e)=>{
      const file=e.target.files[0]; if(!file)return;
      const reader=new FileReader();
      reader.onload=()=>{editor.value=reader.result;updateHighlight();runLinter();toast(`Imported ${file.name}`);};
      reader.readAsText(file);
      e.target.value='';
    });
    document.getElementById('btnExport').addEventListener('click',()=>{
      const blob=new Blob([editor.value],{type:'text/plain'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url; a.download=(strategyNameInput.value||'strategy').replace(/\s+/g,'_')+'.pine';
      a.click(); URL.revokeObjectURL(url);
      toast('Exported .pine file');
    });

    /* init editor with default template */
    editor.value=TEMPLATES.ema.code;
    updateHighlight();runLinter();refreshLoadList();

    /* ============================= CHART ============================= */
    const mainCanvas=document.getElementById('mainCanvas');
    const ctx=mainCanvas.getContext('2d');
    const rsiCanvas=document.getElementById('rsiCanvas'), rsiCtx=rsiCanvas.getContext('2d');
    const macdCanvas=document.getElementById('macdCanvas'), macdCtx=macdCanvas.getContext('2d');
    const rsiWrap=document.getElementById('rsiWrap'), macdWrap=document.getElementById('macdWrap');

    const TIMEFRAMES=["1m","3m","5m","15m","30m","1H","4H","1D","1W","1M"];
    const TF_MS={"1m":60e3,"3m":3*60e3,"5m":5*60e3,"15m":15*60e3,"30m":30*60e3,"1H":3600e3,"4H":4*3600e3,"1D":86400e3,"1W":7*86400e3,"1M":30*86400e3};
    let state={timeframe:"1H",chartType:"candlestick",candles:[],drawings:[],tempDrawing:null,activeTool:null,indicators:[]};

    function genCandles(tf){
      const count=110;
      const vol=0.012;
      let price=100+Math.random()*40;
      const candles=[];
      let t=Date.now()-count*(TF_MS[tf]||3600e3);
      for(let i=0;i<count;i++){
        const open=price;
        const drift=(Math.random()-0.48)*vol*price;
        const close=Math.max(1,open+drift);
        const high=Math.max(open,close)+Math.random()*vol*price*0.6;
        const low=Math.max(0.5,Math.min(open,close)-Math.random()*vol*price*0.6);
        candles.push({t,o:open,h:high,l:low,c:close});
        price=close; t+=(TF_MS[tf]||3600e3);
      }
      return candles;
    }
    state.candles=genCandles(state.timeframe);

    /* timeframe buttons */
    const tfButtons=document.getElementById('tfButtons');
    tfButtons.innerHTML=TIMEFRAMES.map(tf=>`<button class="tf-btn ${tf===state.timeframe?'active':''}" data-tf="${tf}">${tf}</button>`).join('');
    tfButtons.addEventListener('click',(e)=>{
      const b=e.target.closest('.tf-btn'); if(!b)return;
      state.timeframe=b.dataset.tf;
      [...tfButtons.children].forEach(c=>c.classList.toggle('active',c===b));
      state.candles=genCandles(state.timeframe);
      state.drawings=[];
      drawAll();
    });

    document.getElementById('chartTypeSelect').addEventListener('change',(e)=>{
      state.chartType=e.target.value; drawAll();
    });

    /* indicators */
    const INDICATOR_DEFS={
      ema20:{label:"EMA 20",category:"overlay"},
      sma50:{label:"SMA 50",category:"overlay"},
      bb20:{label:"Bollinger 20/2",category:"band"},
      rsi14:{label:"RSI 14",category:"rsi"},
      macd:{label:"MACD 12/26/9",category:"macd"},
    };
    const indicatorSelect=document.getElementById('indicatorSelect');
    indicatorSelect.innerHTML=Object.entries(INDICATOR_DEFS).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('');
    const PALETTE=["#29D3C6","#FF9F43","#34D399","#F87171","#A78BFA","#38BDF8"];
    let colorIdx=0;
    document.getElementById('btnAddIndicator').addEventListener('click',()=>{
      const key=indicatorSelect.value;
      if(state.indicators.some(i=>i.key===key)){toast('Already added');return;}
      state.indicators.push({key,color:PALETTE[colorIdx++%PALETTE.length]});
      renderChips(); drawAll();
    });
    function renderChips(){
      const wrap=document.getElementById('indicatorChips');
      wrap.innerHTML=state.indicators.map(ind=>{
        const def=INDICATOR_DEFS[ind.key];
        return `<span class="chip"><span class="dot" style="background:${ind.color}"></span>${def.label}<button data-key="${ind.key}">×</button></span>`;
      }).join('');
      wrap.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
        state.indicators=state.indicators.filter(i=>i.key!==b.dataset.key);
        renderChips(); drawAll();
      }));
    }

    /* ---- math ---- */
    function sma(vals,period){return vals.map((_,i)=>i<period-1?null:vals.slice(i-period+1,i+1).reduce((a,b)=>a+b,0)/period);}
    function ema(vals,period){
      const k=2/(period+1); const out=[];
      vals.forEach((v,i)=>{ out.push(i===0?v:v*k+out[i-1]*(1-k)); });
      return out;
    }
    function rsiCalc(vals,period=14){
      const out=new Array(vals.length).fill(null);
      let gains=0,losses=0;
      for(let i=1;i<vals.length;i++){
        const diff=vals[i]-vals[i-1];
        const gain=Math.max(diff,0), loss=Math.max(-diff,0);
        if(i<=period){gains+=gain;losses+=loss; if(i===period){const rs=gains/period/((losses/period)||1e-9); out[i]=100-100/(1+rs);}}
        else{
          gains=(gains*(period-1)+gain)/period; losses=(losses*(period-1)+loss)/period;
          const rs=gains/(losses||1e-9); out[i]=100-100/(1+rs);
        }
      }
      return out;
    }
    function macdCalc(vals,fast=12,slow=26,signal=9){
      const emaFast=ema(vals,fast), emaSlow=ema(vals,slow);
      const macdLine=vals.map((_,i)=>emaFast[i]-emaSlow[i]);
      const signalLine=ema(macdLine,signal);
      const hist=macdLine.map((v,i)=>v-signalLine[i]);
      return {macdLine,signalLine,hist};
    }
    function bollinger(vals,period=20,mult=2){
      const basis=sma(vals,period);
      const upper=[],lower=[];
      vals.forEach((_,i)=>{
        if(i<period-1){upper.push(null);lower.push(null);return;}
        const win=vals.slice(i-period+1,i+1);
        const mean=basis[i];
        const variance=win.reduce((a,b)=>a+(b-mean)*(b-mean),0)/period;
        const sd=Math.sqrt(variance);
        upper.push(mean+mult*sd); lower.push(mean-mult*sd);
      });
      return {basis,upper,lower};
    }
    function heikinAshi(candles){
      const ha=[]; let prev=null;
      candles.forEach(c=>{
        const hc=(c.o+c.h+c.l+c.c)/4;
        const ho=prev?(prev.o+prev.c)/2:(c.o+c.c)/2;
        const hh=Math.max(c.h,ho,hc), hl=Math.min(c.l,ho,hc);
        const cur={t:c.t,o:ho,h:hh,l:hl,c:hc};
        ha.push(cur); prev=cur;
      });
      return ha;
    }

    /* ---- canvas sizing ---- */
    function fitCanvas(canvas){
      const dpr=window.devicePixelRatio||1;
      const rect=canvas.parentElement.getBoundingClientRect();
      canvas.width=rect.width*dpr; canvas.height=rect.height*dpr;
      canvas.style.width=rect.width+'px'; canvas.style.height=rect.height+'px';
      const c=canvas.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
      return {w:rect.width,h:rect.height};
    }

    /* ---- main draw ---- */
    function drawAll(){
      const {w,h}=fitCanvas(mainCanvas);
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--bg');
      ctx.fillRect(0,0,w,h);

      const candles=state.candles;
      if(!candles.length)return;
      const closes=candles.map(c=>c.c);
      const rightAxis=54, bottomAxis=22, topPad=14;
      const plotW=w-rightAxis, plotH=h-bottomAxis-topPad;

      const overlayVals=[];
      state.indicators.forEach(ind=>{
        if(ind.key==='ema20')overlayVals.push(ema(closes,20));
        if(ind.key==='sma50')overlayVals.push(sma(closes,50).map(v=>v==null?closes[0]:v));
        if(ind.key==='bb20'){const bb=bollinger(closes,20,2); overlayVals.push(bb.upper.map(v=>v==null?closes[0]:v),bb.lower.map(v=>v==null?closes[0]:v));}
      });

      let renkoBricks=null, priceMin,priceMax;
      if(state.chartType==='renko'){
        const allVals=candles.map(c=>c.h).concat(candles.map(c=>c.l));
        const box=(Math.max(...allVals)-Math.min(...allVals))/26 || 1;
        renkoBricks=toRenko(candles,box);
        const vals=renkoBricks.flatMap(b=>[b.o,b.c]);
        priceMin=Math.min(...vals); priceMax=Math.max(...vals);
      } else {
        const displayCandles=state.chartType==='heikinashi'?heikinAshi(candles):candles;
        let vals=[];
        if(state.chartType==='line'||state.chartType==='area') displayCandles.forEach(c=>vals.push(c.c));
        else displayCandles.forEach(c=>vals.push(c.h,c.l));
        overlayVals.forEach(arr=>arr.forEach(v=>{if(v!=null&&!isNaN(v))vals.push(v);}));
        priceMin=Math.min(...vals); priceMax=Math.max(...vals);
      }
      const pad=(priceMax-priceMin)*0.08||1;
      priceMin-=pad; priceMax+=pad;
      const yFor=p=>topPad+(priceMax-p)/(priceMax-priceMin)*plotH;

      /* grid + price labels */
      ctx.strokeStyle='#1B232E'; ctx.fillStyle='#8291A3'; ctx.font="10px 'JetBrains Mono'";
      for(let i=0;i<=4;i++){
        const p=priceMin+(priceMax-priceMin)*i/4;
        const y=yFor(p);
        ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(plotW,y);ctx.stroke();
        ctx.fillText(p.toFixed(2),plotW+6,y+3);
      }

      /* time labels */
      const n=state.chartType==='renko'?renkoBricks.length:candles.length;
      const step=Math.max(1,Math.floor(n/6));
      for(let i=0;i<n;i+=step){
        const x=(i+0.5)*(plotW/n);
        const c=candles[Math.min(i,candles.length-1)];
        const d=new Date(c.t);
        const label=["1D","1W","1M"].includes(state.timeframe)?`${d.getMonth()+1}/${d.getDate()}`:`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
        ctx.fillText(label,x-14,h-6);
      }

      const green=getComputedStyle(document.documentElement).getPropertyValue('--green').trim();
      const red=getComputedStyle(document.documentElement).getPropertyValue('--red').trim();

      if(state.chartType==='renko'){
        const bw=plotW/renkoBricks.length;
        renkoBricks.forEach((b,i)=>{
          const x=i*bw+bw*0.1;
          const y1=yFor(Math.max(b.o,b.c)), y2=yFor(Math.min(b.o,b.c));
          ctx.fillStyle=b.up?green:red;
          ctx.fillRect(x,y1,bw*0.8,Math.max(2,y2-y1));
        });
      } else {
        const displayCandles=state.chartType==='heikinashi'?heikinAshi(candles):candles;
        const cw=plotW/displayCandles.length;
        if(state.chartType==='line'||state.chartType==='area'){
          ctx.beginPath();
          displayCandles.forEach((c,i)=>{
            const x=(i+0.5)*cw, y=yFor(c.c);
            i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
          });
          ctx.strokeStyle='#29D3C6'; ctx.lineWidth=1.6; ctx.stroke();
          if(state.chartType==='area'){
            ctx.lineTo((displayCandles.length-0.5)*cw,topPad+plotH);
            ctx.lineTo(0.5*cw,topPad+plotH); ctx.closePath();
            const grad=ctx.createLinearGradient(0,topPad,0,topPad+plotH);
            grad.addColorStop(0,'rgba(41,211,198,.25)'); grad.addColorStop(1,'rgba(41,211,198,0)');
            ctx.fillStyle=grad; ctx.fill();
          }
        } else {
          displayCandles.forEach((c,i)=>{
            const x=(i+0.5)*cw;
            const up=c.c>=c.o;
            ctx.strokeStyle=up?green:red; ctx.fillStyle=up?green:red;
            ctx.beginPath(); ctx.moveTo(x,yFor(c.h)); ctx.lineTo(x,yFor(c.l)); ctx.stroke();
            const yOpen=yFor(c.o), yClose=yFor(c.c);
            const bodyTop=Math.min(yOpen,yClose), bodyH=Math.max(1.5,Math.abs(yClose-yOpen));
            ctx.fillRect(x-cw*0.32,bodyTop,cw*0.64,bodyH);
          });
        }

        /* overlays */
        let oi=0;
        state.indicators.forEach(ind=>{
          const drawLine=(vals,color)=>{
            ctx.beginPath(); let started=false;
            vals.forEach((v,i)=>{
              if(v==null)return;
              const x=(i+0.5)*cw, y=yFor(v);
              if(!started){ctx.moveTo(x,y);started=true;} else ctx.lineTo(x,y);
            });
            ctx.strokeStyle=color; ctx.lineWidth=1.4; ctx.stroke();
          };
          if(ind.key==='ema20'){drawLine(overlayVals[oi],ind.color);oi++;}
          if(ind.key==='sma50'){drawLine(overlayVals[oi],ind.color);oi++;}
          if(ind.key==='bb20'){drawLine(overlayVals[oi],ind.color);oi++;drawLine(overlayVals[oi],ind.color);oi++;}
        });
      }

      drawDrawings(yFor,plotW,plotH,topPad,candles.length);

      /* sub panels */
      const hasRsi=state.indicators.some(i=>i.key==='rsi14');
      const hasMacd=state.indicators.some(i=>i.key==='macd');
      rsiWrap.hidden=!hasRsi; macdWrap.hidden=!hasMacd;
      if(hasRsi)drawRsi(closes);
      if(hasMacd)drawMacd(closes);
    }

    function drawRsi(closes){
      const {w,h}=fitCanvas(rsiCanvas);
      rsiCtx.clearRect(0,0,w,h);
      const vals=rsiCalc(closes,14);
      const cw=w/vals.length;
      const yFor=v=>10+(100-v)/100*(h-24);
      rsiCtx.strokeStyle='#1B232E';
      [30,50,70].forEach(lvl=>{
        const y=yFor(lvl);
        rsiCtx.beginPath();rsiCtx.moveTo(0,y);rsiCtx.lineTo(w,y);rsiCtx.stroke();
        rsiCtx.fillStyle='#4B5563'; rsiCtx.font="9px 'JetBrains Mono'"; rsiCtx.fillText(lvl,w-20,y-2);
      });
      rsiCtx.beginPath(); let started=false;
      vals.forEach((v,i)=>{if(v==null)return; const x=(i+0.5)*cw,y=yFor(v); if(!started){rsiCtx.moveTo(x,y);started=true;}else rsiCtx.lineTo(x,y);});
      rsiCtx.strokeStyle='#A78BFA'; rsiCtx.lineWidth=1.4; rsiCtx.stroke();
    }
    function drawMacd(closes){
      const {w,h}=fitCanvas(macdCanvas);
      macdCtx.clearRect(0,0,w,h);
      const {macdLine,signalLine,hist}=macdCalc(closes);
      const all=[...macdLine,...signalLine,...hist].filter(v=>!isNaN(v));
      const mn=Math.min(...all), mx=Math.max(...all);
      const pad=(mx-mn)*0.1||1;
      const yFor=v=>10+(mx+pad-v)/(mx-mn+pad*2)*(h-20);
      const cw=w/macdLine.length;
      hist.forEach((v,i)=>{
        const x=(i+0.5)*cw, y0=yFor(0), y=yFor(v);
        macdCtx.fillStyle=v>=0?'#34D39966':'#F8717166';
        macdCtx.fillRect(x-cw*0.3,Math.min(y0,y),cw*0.6,Math.abs(y0-y));
      });
      const line=(vals,color)=>{
        macdCtx.beginPath(); let started=false;
        vals.forEach((v,i)=>{const x=(i+0.5)*cw,y=yFor(v); if(!started){macdCtx.moveTo(x,y);started=true;}else macdCtx.lineTo(x,y);});
        macdCtx.strokeStyle=color; macdCtx.lineWidth=1.3; macdCtx.stroke();
      };
      line(macdLine,'#38BDF8'); line(signalLine,'#FF9F43');
    }

    function toRenko(candles,box){
      const bricks=[]; let base=candles[0].c; let dir=0;
      candles.forEach(c=>{
        let diff=c.c-base;
        while(Math.abs(diff)>=box){
          const d=diff>0?1:-1;
          const o=base, cl=base+d*box;
          bricks.push({o,c:cl,up:d>0});
          base=cl; dir=d; diff=c.c-base;
        }
      });
      if(bricks.length===0)bricks.push({o:base,c:base+box*0.01,up:true});
      return bricks;
    }

    /* ---- drawings ---- */
    function drawDrawings(yFor,plotW,plotH,topPad,nCandles){
      const all=[...state.drawings];
      if(state.tempDrawing)all.push(state.tempDrawing);
      ctx.lineWidth=1.3;
      all.forEach(d=>{
        ctx.strokeStyle=d.color||'#29D3C6'; ctx.fillStyle=d.color||'#29D3C6';
        if(d.type==='hline'){
          ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(0,d.y); ctx.lineTo(plotW,d.y); ctx.stroke();
        } else if(d.type==='vline'){
          ctx.beginPath(); ctx.moveTo(d.x,topPad); ctx.lineTo(d.x,topPad+plotH); ctx.stroke();
        } else if(d.type==='trend'){
          ctx.beginPath(); ctx.moveTo(d.x1,d.y1); ctx.lineTo(d.x2,d.y2); ctx.stroke();
        } else if(d.type==='rect'){
          ctx.setLineDash([]);
          ctx.strokeRect(Math.min(d.x1,d.x2),Math.min(d.y1,d.y2),Math.abs(d.x2-d.x1),Math.abs(d.y2-d.y1));
          ctx.globalAlpha=0.08; ctx.fillRect(Math.min(d.x1,d.x2),Math.min(d.y1,d.y2),Math.abs(d.x2-d.x1),Math.abs(d.y2-d.y1)); ctx.globalAlpha=1;
        } else if(d.type==='brush'){
          ctx.beginPath();
          d.points.forEach((p,i)=>i===0?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y));
          ctx.stroke();
        } else if(d.type==='fib'){
          const levels=[0,0.236,0.382,0.5,0.618,0.786,1];
          const yTop=Math.min(d.y1,d.y2), yBot=Math.max(d.y1,d.y2);
          ctx.setLineDash([4,4]);
          levels.forEach(l=>{
            const y=yBot-(yBot-yTop)*l;
            ctx.beginPath();ctx.moveTo(Math.min(d.x1,d.x2),y);ctx.lineTo(plotW,y);ctx.stroke();
            ctx.fillText((l*100).toFixed(1)+'%',4,y-2);
          });
          ctx.setLineDash([]);
        } else if(d.type==='text'){
          ctx.font="12px 'Inter'"; ctx.fillText(d.text,d.x,d.y);
        }
      });
    }

    /* ---- drawing tool interactions ---- */
    const DRAW_TOOLS=[
      {key:'trend',title:'Trend Line',svg:'<path d="M4 20 L20 4" stroke="currentColor" stroke-width="2" fill="none"/>'},
      {key:'hline',title:'Horizontal Line',svg:'<path d="M3 12 H21" stroke="currentColor" stroke-width="2"/>'},
      {key:'vline',title:'Vertical Line',svg:'<path d="M12 3 V21" stroke="currentColor" stroke-width="2"/>'},
      {key:'fib',title:'Fibonacci',svg:'<path d="M3 6H21M3 10H21M3 14H21M3 18H21" stroke="currentColor" stroke-width="1.5"/>'},
      {key:'rect',title:'Rectangle',svg:'<rect x="4" y="6" width="16" height="12" stroke="currentColor" stroke-width="2" fill="none"/>'},
      {key:'brush',title:'Brush',svg:'<path d="M4 20 Q8 8 12 14 T20 4" stroke="currentColor" stroke-width="2" fill="none"/>'},
      {key:'text',title:'Text',svg:'<path d="M5 5H19M12 5V19" stroke="currentColor" stroke-width="2"/>'},
    ];
    const drawToolsWrap=document.getElementById('drawTools');
    drawToolsWrap.innerHTML=DRAW_TOOLS.map(t=>`<button class="tool-btn" data-tool="${t.key}" title="${t.title}"><svg width="18" height="18" viewBox="0 0 24 24">${t.svg}</svg></button>`).join('')
      + `<div class="tool-sep"></div><button class="tool-btn" id="btnClearDrawings" title="Clear drawings"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" stroke="currentColor" stroke-width="1.8" fill="none"/></svg></button>`;

    drawToolsWrap.addEventListener('click',(e)=>{
      const clear=e.target.closest('#btnClearDrawings');
      if(clear){state.drawings=[];drawAll();return;}
      const btn=e.target.closest('.tool-btn'); if(!btn)return;
      const tool=btn.dataset.tool;
      const wasActive=btn.classList.contains('active');
      drawToolsWrap.querySelectorAll('.tool-btn').forEach(b=>b.classList.remove('active'));
      state.activeTool=wasActive?null:tool;
      if(state.activeTool)btn.classList.add('active');
      mainCanvas.style.cursor=state.activeTool?'crosshair':'default';
    });

    let dragging=false, dragStart=null, brushPoints=null;
    const textOverlay=document.getElementById('textInputOverlay');
    const textInput=document.getElementById('textDrawInput');

    function canvasPos(e){
      const rect=mainCanvas.getBoundingClientRect();
      return {x:e.clientX-rect.left, y:e.clientY-rect.top};
    }

    mainCanvas.addEventListener('mousedown',(e)=>{
      if(!state.activeTool)return;
      const pos=canvasPos(e);
      if(state.activeTool==='hline'){state.drawings.push({type:'hline',y:pos.y,color:'#29D3C6'});drawAll();return;}
      if(state.activeTool==='vline'){state.drawings.push({type:'vline',x:pos.x,color:'#29D3C6'});drawAll();return;}
      if(state.activeTool==='text'){
        textOverlay.style.left=pos.x+'px'; textOverlay.style.top=pos.y+'px'; textOverlay.hidden=false;
        textInput.value=''; textInput.focus();
        textOverlay.dataset.x=pos.x; textOverlay.dataset.y=pos.y;
        return;
      }
      if(state.activeTool==='brush'){dragging=true; brushPoints=[pos]; state.tempDrawing={type:'brush',points:brushPoints,color:'#29D3C6'}; return;}
      dragging=true; dragStart=pos;
      state.tempDrawing={type:state.activeTool,x1:pos.x,y1:pos.y,x2:pos.x,y2:pos.y,color:state.activeTool==='fib'?'#FF9F43':'#29D3C6'};
    });
    mainCanvas.addEventListener('mousemove',(e)=>{
      if(!dragging)return;
      const pos=canvasPos(e);
      if(state.activeTool==='brush'){brushPoints.push(pos); drawAll(); return;}
      if(state.tempDrawing){state.tempDrawing.x2=pos.x; state.tempDrawing.y2=pos.y; drawAll();}
    });
    _winListen('mouseup',()=>{
      if(dragging && state.tempDrawing){state.drawings.push(state.tempDrawing);}
      dragging=false; state.tempDrawing=null; brushPoints=null;
      drawAll();
    });
    textInput.addEventListener('keydown',(e)=>{
      if(e.key==='Enter'){
        const text=textInput.value.trim();
        if(text){state.drawings.push({type:'text',x:+textOverlay.dataset.x,y:+textOverlay.dataset.y,text,color:'#EAEEF3'});}
        textOverlay.hidden=true; drawAll();
      } else if(e.key==='Escape'){textOverlay.hidden=true;}
    });
    textInput.addEventListener('blur',()=>{textOverlay.hidden=true;});

    _winListen('resize',()=>{drawAll();});

    /* toast */
    function toast(msg){
      const el=document.getElementById('toast');
      el.textContent=msg; el.classList.add('show');
      clearTimeout(toast._t); toast._t=_setTimeout(()=>el.classList.remove('show'),2200);
    }

    /* initial render */
    renderChips();
    _setTimeout(drawAll,30);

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
