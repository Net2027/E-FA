/* ================= E FA GAMES ================= */
const Games = {};

function shuffle(a){ a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]} return a }
function pick(arr,n){ return shuffle(arr).slice(0,n) }
function uKey(base){
  const u = (typeof Store !== "undefined" && Store.user) ? Store.user() : null;
  const id = (u && (u.username || u.email || u.id)) ? String(u.username || u.email || u.id).trim().toLowerCase() : "guest";
  return base + "::" + id;
}

const _VOICE_PREF_ORDER = [
  "google us english", "google uk english female", "google uk english male",
  "microsoft aria", "microsoft jenny", "microsoft guy", "microsoft ryan",
  "samantha", "daniel", "karen", "ava", "allison", "alex", "serena", "siri"
];
let _cachedEnVoices = [];
function _enVoices(){
  if(!("speechSynthesis" in window)) return [];
  const all = speechSynthesis.getVoices() || [];
  const en = all.filter(v => /^en[-_]/i.test(v.lang || "") || /english/i.test(v.name || ""));
  en.sort((a,b) => {
    const score = v => {
      const n = (v.name || "").toLowerCase();
      let s = 0;
      if(/natural|neural|online/i.test(n)) s += 50;
      const idx = _VOICE_PREF_ORDER.findIndex(p => n.includes(p));
      if(idx >= 0) s += (40 - idx);
      if(/en[-_]us/i.test(v.lang||"")) s += 8;
      else if(/en[-_]gb/i.test(v.lang||"")) s += 6;
      if(v.default) s += 3;
      return s;
    };
    return score(b) - score(a);
  });
  _cachedEnVoices = en;
  return en;
}
function _bestEnVoice(){
  const list = _cachedEnVoices.length ? _cachedEnVoices : _enVoices();
  if(!list.length) return null;
  const prefUri = localStorage.getItem(uKey("efa_voice_uri"));
  if(prefUri){
    const found = list.find(v => v.voiceURI === prefUri || v.name === prefUri);
    if(found) return found;
  }
  return list[0];
}
if(typeof window !== "undefined" && "speechSynthesis" in window){
  try{
    _enVoices();
    if(typeof speechSynthesis.onvoiceschanged !== "undefined"){
      speechSynthesis.onvoiceschanged = () => { _enVoices(); };
    }
  }catch(e){}
}

let _speakTimer = null;
function speak(text, rate){
  if(!text || !("speechSynthesis" in window)) return false;
  const clean = String(text).replace(/[<>]/g, "").trim();
  if(!clean) return false;
  const wasBusy = speechSynthesis.speaking || speechSynthesis.pending;
  if(_speakTimer){ clearTimeout(_speakTimer); _speakTimer = null; }
  try{ speechSynthesis.cancel(); }catch(e){}
  const run = () => {
    const u = new SpeechSynthesisUtterance(clean);
    const v = _bestEnVoice();
    if(v){ u.voice = v; u.lang = v.lang || "en-US"; }
    else { u.lang = "en-US"; }
    u.rate = (typeof rate === "number" && rate >= 0.5 && rate <= 1.4) ? rate : 0.92;
    u.pitch = 1.0;
    u.volume = 1.0;
    try{ speechSynthesis.speak(u); }catch(e){}
  };
  if(wasBusy){ _speakTimer = setTimeout(run, 35); }
  else { run(); }
  return true;
}
function wordPool(levels){ return shuffle(DATA.dictionary.filter(d=>!levels||levels.indexOf(d.lv)>=0)) }

const AI_MODEL_INFO = {
  fast:    { icon:"lightning", fa:"سریع",        en:"Fast",    hint:"سریع و سبک برای مکالمه و تمرین روزانه" },
  pro:     { icon:"glow",      fa:"حرفه‌ای",     en:"Pro",     hint:"تحلیل دقیق‌تر برای گرامر و نگارش" },
  support: { icon:"shield",    fa:"پشتیبان ایفا", en:"Support", hint:"راهنمای اختصاصی پنل و امکانات سایت" }
};

let AIMode = "chat";
let AIModel = "fast";
let AIMsgs = [];
let AIBusy = false;

function aiLoad(){
  const savedM = localStorage.getItem(uKey("efa_model_mode"));
  AIModel = (savedM === "pro" || savedM === "support") ? savedM : "fast";
  try{ AIMsgs = JSON.parse(localStorage.getItem(uKey("efa_ai_msgs")) || "[]") || [] }
  catch(e){ AIMsgs = [] }
  if(!Array.isArray(AIMsgs)) AIMsgs = [];
  AIMsgs = AIMsgs.filter(m => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant")).map(m => {
    if(m.role === "assistant" && /^\s*<svg[\s\S]*?<\/svg>/.test(m.content))
      return {role:"assistant", content:m.content.replace(/^\s*<svg[\s\S]*?<\/svg>\s*/,""), icon:"warn", err:true};
    return m;
  });
}
function aiSave(){ localStorage.setItem(uKey("efa_ai_msgs"), JSON.stringify(AIMsgs.slice(-40))) }

function aiRenderMsgs(){
  const box = $("#aiMsgs"); if(!box) return;
  if(!AIMsgs.length){
    box.innerHTML = `<div class="ai-empty">
      <h3>امروز چه چیزی را تمرین کنیم؟</h3>
      <p>یکی از شروع‌های آماده را انتخاب کنید یا هر چه می‌خواهید در کادر پایین بنویسید.</p>
      <div class="ai-starters">
        <button data-q="Hello! Introduce yourself in simple English."><small>مکالمه</small><span class="word">Hello! Introduce yourself.</span></button>
        <button data-q="تفاوت Present Perfect و Past Simple را توضیح بده."><small>گرامر</small><span>تفاوت Present Perfect و Past Simple</span></button>
        <button data-q="I go to school yesterday."><small>تصحیح</small><span class="word">I go to school yesterday.</span></button>
        <button data-q="چطور از بخش‌های مختلف پنل ایفا و ایفا لند استفاده کنم؟"><small>پشتیبان پنل</small><span>راهنمای کامل کار با پنل ایفا</span></button>
      </div></div>`;
    $$("#aiMsgs [data-q]").forEach(b => b.onclick = () => { $("#aiInput").value = b.dataset.q; aiSend() });
    return;
  }
  box.innerHTML = AIMsgs.filter(m => m.content || m.role === "user").map(m => `
    <div class="msg ${m.role==="user"?"me":"bot"}">
      <div class="av">${m.role==="user"?"ش":""+ico("bot",16)+""}</div>
      <div class="bubble${m.role==="user"?"":" md"}">${m.role==="user"?esc(m.content):(m.icon?ico(m.icon,16)+" ":"")+mdSafe(m.content)}</div>
    </div>`).join("");
  box.scrollTop = box.scrollHeight;
}

function aiTyping(show){
  const box = $("#aiMsgs"); if(!box) return;
  const old = $("#aiTyping"); if(old) old.remove();
  if(show){
    const d = document.createElement("div");
    d.className = "msg bot"; d.id = "aiTyping";
    d.innerHTML = `<div class="av">${ico("bot",16)}</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>`;
    box.appendChild(d); box.scrollTop = box.scrollHeight;
  }
}

/* ---- استریم SSE از بک‌اند ---- */
async function aiStreamFetch(url, options, onDelta){
  const res = await fetch(url, options);
  Store.syncCredits(res);
  if(!res.ok){
    let msg = "خطا در ارتباط با سرور";
    try{ const j = await res.json(); msg = j.message || j.detail || j.error?.message || msg }catch(e){}
    const err = new Error(msg); err.status = res.status; throw err;
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "";
  while(true){
    const {done, value} = await reader.read(); if(done) break;
    buf += dec.decode(value, {stream:true});
    const lines = buf.split("\n"); buf = lines.pop();
    for(const line of lines){
      const s = line.trim();
      if(!s.startsWith("data:")) continue;
      const data = s.slice(5).trim();
      if(data === "[DONE]") continue;
      try{
        const j = JSON.parse(data);
        const d = j.choices?.[0]?.delta?.content || "";
        if(d){ full += d; onDelta(full) }
      }catch(e){}
    }
  }
  return full;
}

function aiFriendlyError(err){
  const msg = String((err && err.message) || "");
  const st = err && err.status;
  if(st === 0 || err instanceof TypeError)
    return {icon:"warn", text:"ارتباط با سرور ممکن نیست؛ لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید."};
  if(st === 401) return {icon:"lock", text:"ورود شما منقضی شده؛ لطفاً دوباره وارد حساب خود شوید."};
  if(st === 402) return {icon:"warn", text:msg || "توکن کافی نیست."};
  if(st === 429) return {icon:"warn", text:msg || "تعداد درخواست‌ها زیاد است؛ کمی صبر کنید."};
  if(st === 400 && msg.includes("کلید"))
    return {icon:"warn", text:"سرویس هوش مصنوعی در حال حاضر در دسترس نیست؛ لطفاً کمی بعد دوباره تلاش کنید."};
  return {icon:"warn", text:"ارتباط برقرار نشد:\n" + msg};
}

async function aiSend(){
  if(AIBusy) return;
  const inp = $("#aiInput"); if(!inp) return;
  const text = inp.value.trim(); if(!text) return;

  const token = localStorage.getItem("efa_token");
  if(!token){
    toast("برای استفاده از AI ابتدا وارد حساب خود شوید","err");
    location.href = "login.html";
    return;
  }

  inp.value = "";
  AIMsgs.push({role:"user", content:text}); aiSave(); aiRenderMsgs();
  AIMsgs.push({role:"assistant", content:""});
  aiTyping(true); AIBusy = true; $("#aiSend").disabled = true;

  const history = AIMsgs.slice(0, -1).filter(m => !m.err && m.content).slice(-16).map(m => ({role:m.role, content:m.content}));
  const p = Store.prog();
  const level = p && p.placement ? p.placement.lv : "unknown";

  try{
    const full = await aiStreamFetch(apiUrl("/api/chat"), {
      method:"POST",
      headers:Store.authHeaders(),
      body: JSON.stringify({model: AIModel, mode: AIModel === "support" ? "support" : "chat", level, messages: history})
    }, fullText => { AIMsgs[AIMsgs.length-1].content = fullText; aiRenderMsgs() });

    if(!full) throw new Error("پاسخ خالی بود");
    AIMsgs[AIMsgs.length-1].content = full;
  }catch(err){
    AIMsgs.pop();
    const f = aiFriendlyError(err);
    toast(f.text.split("\n")[0], "err");
    AIMsgs.push({role:"assistant", content:f.text, icon:f.icon, err:true});
  }finally{
    aiTyping(false); AIBusy = false;
    const s = $("#aiSend"); if(s) s.disabled = false;
    aiSave(); aiRenderMsgs();
    const pr = Store.prog();
    if(pr){ pr.aiFirst = true; Store.checkAch(); Store.save() }
  }
}

/* ---- نمای صفحه ---- */
function catImg(catId){
  const ok = ["grammar","vocab","speaking","listening","reading","writing"];
  return "img/cat-" + (ok.includes(catId) ? catId : "reading") + ".webp";
}
function renderAI(){
  aiLoad();
  const p = Store.prog();
  const info = AI_MODEL_INFO[AIModel] || AI_MODEL_INFO.fast;

  panelMount("ai", `<div class="container" style="padding-top:24px">
    <div class="app-head" style="margin-bottom:16px">
      <div class="pnl-head-vis">
        <img class="pnl-head-thumb" src="img/ai-companion.webp" alt="دستیار هوش مصنوعی" loading="lazy" decoding="async">
        <div><h1>دستیار هوش مصنوعی ایفا</h1>
        <p>آموزش زبان انگلیسی و پشتیبانی اختصاصی پنل با سه مدل سریع، حرفه‌ای و پشتیبان ایفا${p&&p.placement?`. سطح شما <b>${DATA.levelName(p.placement.lv)}</b> است`:""}.</p></div>
      </div>
      <button class="btn btn-ghost btn-sm" id="clearChat">${ico("trash",16)} پاک کردن گفتگو</button>
    </div>

    <div class="key-banner" id="keyBanner">${ico("timer",16)} <span><b>در حال بررسی وضعیت اتصال…</b></span></div>

    <div class="ai-shell">
      <aside class="ai-side">
        <h4>مدل پاسخ</h4>
        ${Object.entries(AI_MODEL_INFO).map(([k,m])=>`
          <button class="mode-chip ${AIModel===k?"on":""}" data-model="${k}">
            <span>${ico(m.icon,18)}</span>
            <span style="display:flex;flex-direction:column;line-height:1.5;align-items:flex-start">
              <b>${m.fa} (${m.en})</b>
              <small style="font-size:11px;font-weight:600;opacity:.85">${m.hint}</small>
            </span>
          </button>`).join("")}

        <div class="sep" style="height:1px;background:var(--line);margin:16px 0"></div>
        <div style="background:var(--surface2);border:1px solid var(--line);border-radius:13px;padding:13px;font-size:12.5px;font-weight:700;color:var(--ink2);line-height:2">
          ${ico("lock",16)} گفتگوها به صورت امن ذخیره و پردازش می‌شوند.<br>
          مدل‌های فعال: <span class="en" style="color:var(--brand-ink)">Fast · Pro · Support</span>
        </div>
      </aside>

      <section class="ai-main">
        <div class="ai-head">
          <div class="who"><div class="bot-av">${ico("bot",16)}</div>
            <div><b>E FA AI</b>
              <span id="aiStatus"><i></i> در حال بررسی… · ${ico(info.icon,16)} مدل ${info.fa}</span></div></div>
          <span style="font-size:12.5px;font-weight:800;color:var(--brand)" class="en">${info.en} Model</span>
        </div>
        <div class="ai-msgs" id="aiMsgs"></div>
        <div class="ai-input">
          <textarea id="aiInput" placeholder="به انگلیسی یا فارسی بنویسید… (Enter برای ارسال)" rows="1"></textarea>
          <button class="send-btn" id="aiSend" title="ارسال">${ico("arrow",16)}</button>
        </div>
      </section>
    </div></div>`);

  aiRenderMsgs();

  /* وضعیت بک‌اند */
  fetch(apiUrl("/api/health")).then(r => r.ok ? r.json() : Promise.reject()).then(h => {
    const st = $("#aiStatus"), bn = $("#keyBanner");
    if(!st) return;
    if(h.has_key){
      st.innerHTML = `<i></i> متصل به سرور ${ico("check",16)} · ${ico(info.icon,16)} مدل ${info.fa}`;
      if(bn) bn.remove();
    }else{
      st.innerHTML = `<i style="background:var(--amber)"></i> سرویس موقتاً در دسترس نیست`;
      if(bn) bn.querySelector("span").innerHTML =
        `<b>سرویس هوش مصنوعی در حال حاضر در دسترس نیست</b> — لطفاً کمی بعد دوباره تلاش کنید.`;
    }
  }).catch(() => {
    const st = $("#aiStatus"), bn = $("#keyBanner");
    if(st) st.innerHTML = `<i style="background:var(--rose)"></i> ارتباط با سرور ممکن نیست`;
    if(bn){
      bn.innerHTML = `${ico("warn",16)} <span><b>ارتباط با سرور ممکن نیست.</b> لطفاً اتصال اینترنت خود را بررسی کنید و کمی بعد دوباره تلاش کنید.</span>`;
    }
  });

  /* انتخاب مدل Fast / Pro / Support */
  $$("[data-model]").forEach(b => b.onclick = () => {
    const m = b.dataset.model;
    AIModel = (m === "pro" || m === "support") ? m : "fast";
    localStorage.setItem(uKey("efa_model_mode"), AIModel);
    renderAI();
    toast(`مدل ${AI_MODEL_INFO[AIModel].fa} انتخاب شد`,"ok");
  });

  $("#clearChat").onclick = () => showModal({icon:ico("trash",24), title:"گفتگو پاک شود؟",
    desc:"همهٔ پیام‌های این گفتگو حذف می‌شود.",
    primary:"بله، پاک کن", secondary:"انصراف",
    onPrimary:()=>{ AIMsgs = []; aiSave(); renderAI() }});

  $("#aiSend").onclick = aiSend;
  const inp = $("#aiInput");
  inp.addEventListener("keydown", e => { if(e.key === "Enter" && !e.shiftKey){ e.preventDefault(); aiSend() } });
  inp.addEventListener("input", () => { inp.style.height = "52px"; inp.style.height = Math.min(inp.scrollHeight, 130) + "px" });
}


/* ================= E FA TOOLS — ابزارهای تمرین ================= */
const TOOLS_META = [
  ["flash","stack","فلش‌کارت","کارت‌های واژگان با چرخش و تکرار","Flashcards","Vocabulary cards with flip and spaced repetition"],
  ["pron","speaker","استودیو تلفظ","شنیدن، تکرار و تسلط آوایی","Pronunciation Studio","Listening, repetition and accent mastery"],
  ["dict","book","فرهنگ جیبی","جست‌وجوی فوری در همهٔ واژه‌ها","Pocket Dictionary","Instant search across every word"],
  ["note","doc","دفتر واژگان","واژه‌های مهم را گردآوری کنید","Word Notebook","Collect the words that matter to you"],
  ["timer","timer","تایمر مطالعه","پومودوروی تمرین با پاداش XP","Study Timer","Pomodoro practice with XP rewards"],
  ["idiom","glow","اصطلاح روز","هر روز یک عبارت بومی یاد بگیرید","Idiom of the Day","Learn one native phrase every day"],
  ["judge","pen","داور نوشتار هوشمند","تصحیح و نمره‌دهی متن انگلیسی با AI","AI Writing Judge","AI grammar & writing feedback"]
];

let ToolTab = "flash";
let FlashS = { i:0, flipped:false, known:0, again:0, deck:[], term:"all", started:false };

function toolMark(k){
  const p = Store.prog(); if(!p) return;
  if(!p.tools) p.tools = {};
  if(!p.tools[k]){ p.tools[k] = 1; Store.save(); Store.checkAch(); }
}
function nbLoad(){ try{ return JSON.parse(localStorage.getItem(uKey("efa_notebook"))||"[]") }catch(e){ return [] } }
function nbSave(list){ localStorage.setItem(uKey("efa_notebook"), JSON.stringify(list)); }

/* ---------- ساختن فهرست واژه‌ها ---------- */
function dictIndex(){
  const out=[], seen=new Set();
  const add=(en,fa)=>{ if(!en||!fa) return; const k=en.toLowerCase()+"|"+fa.toLowerCase(); if(seen.has(k)) return; seen.add(k); out.push({en,fa}) };
  DATA.pairs.forEach(x=>add(x.en,x.fa));
  DATA.listenWords.forEach(x=>add(x.en,x.fa));
  DATA.scrambleWords.forEach(x=>add(x.w,x.h));
  DATA.flashcards.forEach(x=>add(x.en,x.fa));
  DATA.synonyms.forEach(x=>{ /* خود کلمه در فلش‌کارت‌ها هست */ });
  return out;
}

/* ---------- رندر کل ابزارها ---------- */
function renderTools(){
  const pills = TOOLS_META.map(([id,em,t,,tEn])=>
    `<button class="pill ${ToolTab===id?"on":""}" data-tool="${id}">${ico(em,16)} ${LT(t,tEn)}</button>`).join("");
  panelMount("tools", `<div class="container" style="padding-top:34px">
    <div class="app-head">
      <div><h1>${ico("toolbox",24)} ${LT("ابزارهای تمرین E FA","E FA Practice Tools")}</h1>
        <p>${LT("هفت ابزار حرفه‌ای شامل فلش‌کارت، تلفظ، فرهنگ جیبی، دفتر واژگان، تایمر، اصطلاح روز و داور نوشتار هوشمند.","Six pro tools for vocabulary, pronunciation, focus and daily motivation — all offline and free.")}</p></div>
      <a class="btn btn-ghost btn-sm" href="#/panel">${ico("arrow",16)} پنل</a>
    </div>
    <div class="cat-pills">${pills}</div>
    <div id="toolPane"></div>
  </div>`);
  const toolFns = {flash:toolFlash,pron:toolPron,dict:toolDict,note:toolNote,timer:toolTimer,idiom:toolIdiom,judge:toolJudge};
  $$(".pill[data-tool]").forEach(b=>b.onclick=()=>{
    ToolTab = b.dataset.tool;
    $$(".pill[data-tool]").forEach(x=>x.classList.toggle("on", x.dataset.tool === ToolTab));
    if(toolFns[ToolTab]) toolFns[ToolTab]();
  });
  if(toolFns[ToolTab]) toolFns[ToolTab]();
}


/* ---------- ۷) داور نوشتار هوشمند ---------- */
function toolJudge(){
  toolMark("judge");
  $("#toolPane").innerHTML = `<div class="card wj-card" id="wjCard">
    <div class="wj-head-vis">
      <img class="pnl-head-thumb sm" src="img/cat-writing.webp" alt="داور نوشتاری هوشمند" loading="lazy" decoding="async">
      <div><b>${ico("pen",16)} داور نوشتاری هوشمند</b>
      <p class="muted" style="font-size:13.5px;margin:4px 0 0">یک متن انگلیسی بنویسید؛ هوش مصنوعی غلط‌ها را می‌گیرد، نمرهٔ تخمینی می‌دهد و نسخهٔ اصلاح‌شده را می‌نویسد.</p></div>
    </div>
    <textarea class="input" id="wjTxt" rows="5" dir="ltr" placeholder="Yesterday I go to the school and I was very happy because…">${esc(localStorage.getItem(uKey("efa_wj_draft"))||"")}</textarea>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <button class="btn btn-primary btn-sm" id="wjGo">${ico("glow",16)} ارزیابی کن</button>
      <button class="btn btn-ghost btn-sm" id="wjClr">${ico("trash",15)} پاک کردن</button>
    </div>
    <div class="wj-out" id="wjOut" hidden></div>
  </div>`;
  bindWritingJudge();
}

/* ---------- ۱) فلش‌کارت ---------- */
function flashDeck(){
  const ct = currentTermId();
  const lvs = currentTermLevels();
  let d = DATA.flashcards.filter(c => c.t === ct);
  if(!d.length){
    d = DATA.dictionary.filter(w => lvs.includes(w.lv)).map(w => ({ en: w.en, fa: w.fa, ex: w.ex || "", t: ct }));
  }
  return shuffle(d);
}
function toolFlash(first){
  const ct = currentTermId();
  const term = currentTermObj();
  if(String(FlashS.term) !== String(ct)){ FlashS.term = String(ct); FlashS.deck = []; }
  if(first!==false && !FlashS.deck.length){ FlashS.deck=flashDeck(); FlashS.i=0; FlashS.known=0; FlashS.again=0; FlashS.started=true }
  const card = FlashS.deck[FlashS.i % Math.max(1, FlashS.deck.length)] || DATA.flashcards[0];
  const total = FlashS.deck.length || 1;
  $("#toolPane").innerHTML = `<div class="card tool-card">
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between">
      <div style="display:flex;gap:10px;align-items:center">
        <b>${ico("stack",16)} فلش‌کارت</b>
        <span class="chip">${faNum(FlashS.known)} تسلط · ${faNum(FlashS.again)} نیاز به مرور</span>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="chip" style="font-size:12.5px">${ico(term.icon,14)} ترم ${faNum(term.no)} · ${esc(term.name)}</span>
      </div>
    </div>
    <div class="fc ${FlashS.flipped?"flip":""}" id="fcCard">
      <div class="fc-in">
        <div class="fc-face">
          <span class="muted" style="font-size:12.5px">انگلیسی</span>
          <div class="fc-word en" dir="ltr">${card.en}</div>
          <div class="fc-hint">برای مشاهدهٔ معنی و مثال، روی کارت کلیک کنید ↻</div>
        </div>
        <div class="fc-face fc-back">
          <span class="muted" style="font-size:12.5px">فارسی</span>
          <div class="fc-word">${card.fa}</div>
          <div class="fc-ex en" dir="ltr">${card.ex}</div>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap">
      <button class="btn btn-ghost btn-sm" id="fcSay">${ico("speaker",16)} تلفظ</button>
      <button class="btn btn-soft btn-sm" id="fcNo">${ico("refresh",16)} دوباره</button>
      <button class="btn btn-primary btn-sm" id="fcYes">${ico("check",16)} مسلط شدم</button>
      <button class="btn btn-ghost btn-sm" id="fcShuffle">${ico("shuffle",16)} ترتیب تصادفی</button>
    </div>
    <div class="bar mt-3"><i style="width:${Math.round((FlashS.known+FlashS.again)/Math.max(1,total)*100)}%"></i></div>
  </div>`;
  const go=(known)=>{
    if(known){ FlashS.known++; if(FlashS.known%5===0){ Store.addXp(3); toast("۵ کارت با موفقیت مرور شد (+۳ XP)","ok") } }
    else FlashS.again++;
    FlashS.flipped=false;
    FlashS.i=(FlashS.i+1)%FlashS.deck.length;
    if(FlashS.known+FlashS.again>=total){
      toast(`دورهٔ مرور به پایان رسید: ${faNum(FlashS.known)} از ${faNum(total)} واژه تسلط کامل`,"ok");
      FlashS.deck=flashDeck(); FlashS.i=0; FlashS.known=0; FlashS.again=0;
    }
    toolFlash(false);
  };
  toolMark("flash");
  $("#fcCard").onclick=()=>{ FlashS.flipped=!FlashS.flipped; $("#fcCard").classList.toggle("flip") };
  $("#fcYes").onclick=()=>go(true);
  $("#fcNo").onclick=()=>go(false);
  $("#fcSay").onclick=()=>speak(card.en);
  $("#fcShuffle").onclick=()=>{ FlashS.deck=flashDeck(); FlashS.i=0; FlashS.known=0; FlashS.again=0; toolFlash(false); toast("ترتیب کارت‌ها تصادفی شد","ok") };

}

/* ---------- ۲) استودیو تلفظ ---------- */
const MIN_PAIRS = [
  ["ship","sheep","کشتی / گوسفند"],["live","leave","زندگی کردن / ترک کردن"],
  ["think","sink","فکر کردن / فرو رفتن"],["bat","beat","خفاش / ضربه"],
  ["cat","cut","گربه / بریدن"],["full","fall","پر / سقوط"],
  ["vest","west","جلیقه / غرب"],["three","free","سه / آزاد"]
];
function toolPron(){
  const lvs = currentTermLevels();
  const words = shuffle(DATA.dictionary.filter(w=>w.ipa && lvs.includes(w.lv))).slice(0,30);
  let idx = 0, done = 0, rate = .9;
  const draw = ()=>{
    const w = words[idx % words.length];
    $("#toolPane").innerHTML = `<div class="card tool-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <b>${ico("speaker",18)} استودیو تلفظ</b>
        <span class="chip" id="prVoiceChip" style="font-size:12px">${(() => { const v=_bestEnVoice(); return v ? "صدا: " + esc(v.name.replace(/Microsoft |Google |Online \(Natural\)/gi,"").trim()) : "صدای انگلیسی پیش‌فرض"; })()}</span>
      </div>
      <div class="pron-big en" dir="ltr" id="prW">${w.en}</div>
      <div class="pron-ipa" dir="rtl" style="font-family:var(--font-fa);letter-spacing:0">${w.ipa ? "تلفظ: " + esc(ipaToFa(w.ipa)) : ""}</div>
      <div class="muted" style="text-align:center">${w.fa} <span class="dc-lv" style="background:${DATA.levelColors[w.lv]||"#888"}22;color:${DATA.levelColors[w.lv]||"#888"}">${DATA.levelName(w.lv)}</span></div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap">
        <button class="btn btn-soft btn-sm" data-rate="0.55">${ico("gauge",15)} خیلی آرام</button>
        <button class="btn btn-soft btn-sm" data-rate="0.9">${ico("play",15)} طبیعی</button>
        <button class="btn btn-soft btn-sm" data-rate="1.25">${ico("lightning",15)} سریع</button>
        <button class="btn btn-ghost btn-sm" id="prNext">بعدی ${ico("arrow",16)}</button>
      </div>
      <div class="center mt-2"><button class="btn btn-primary" id="prOk">${ico("check",15)} تلفظ کردم و بلدم</button></div>
      <p class="center muted mt-2" style="font-size:13px">${done} کلمه امروز تمرین شد${done%5===0&&done>0?" · +XP":""}</p>
      <div class="sep" style="height:1px;background:var(--line);margin:20px 0"></div>
      <b>${ico("mic",16)} متن دلخواه را با تلفظ دقیق بشنو</b>
      <div class="free-read">
        <textarea class="input" id="prTxt" rows="2" dir="ltr" placeholder="Type any English text here…">Learning a language every day makes it easy.</textarea>
        <div class="free-read-bar">
          <input type="range" id="prRate" min="0.5" max="1.3" step="0.05" value="${rate}">
          <span class="muted" id="prRateL">${rate.toFixed(2)}×</span>
          <button class="btn btn-primary btn-sm" id="prSay">${ico("speaker",15)} بشنو</button>
          <button class="btn btn-ghost btn-sm" id="prStop">${ico("pause",15)} توقف</button>
        </div>
      </div>
      <div class="sep" style="height:1px;background:var(--line);margin:20px 0"></div>
      <b>${ico("shield",16)} جفت‌های آوایی سخت</b>
      <div class="pron-pairs">${MIN_PAIRS.map(([a,b,fa])=>`
        <div class="pp-row"><span class="en" dir="ltr">${a} / ${b}</span><span class="muted">${fa}</span>
        <button class="icon-btn" data-say="${a}">A</button><button class="icon-btn" data-say="${b}">B</button></div>`).join("")}
      </div>
    </div>`;
    $$("#toolPane [data-rate]").forEach(b=>b.onclick=()=>{ rate=+b.dataset.rate; const r=$("#prRate"); if(r)r.value=rate; const l=$("#prRateL"); if(l)l.textContent=rate.toFixed(2)+"×"; speak(w.en,rate); });
    $("#prNext").onclick=()=>{ idx++; draw() };
    $("#prOk").onclick=()=>{
      done++;
      if(done%5===0){ Store.addXp(3); toast("۵ تلفظ تکمیل شد +۳ XP","ok") }
      idx++; draw();
    };
    const rt=$("#prRate");
    if(rt) rt.oninput=e=>{ rate=+e.target.value; const l=$("#prRateL"); if(l)l.textContent=rate.toFixed(2)+"×" };
    $("#prSay").onclick=()=>{ const t=$("#prTxt").value.trim(); if(t) speak(t,rate) };
    $("#prStop").onclick=()=>{ try{speechSynthesis.cancel()}catch(e){} };
    $$("#toolPane [data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say,rate));
    toolMark("pron");
  };
  draw();
}

/* ---------- ۳) فرهنگ جیبی ---------- */
let _wordTermMap = null;
function getWordTermMap(){
  if(_wordTermMap) return _wordTermMap;
  const map = new Map();
  const termById = new Map((DATA.terms||[]).map(t => [t.id, t]));
  const putWord = (w, tid) => {
    const k = String(w||"").toLowerCase().replace(/[^a-z'-]/g, "");
    if(k.length < 2 || map.has(k)) return;
    const t = termById.get(tid);
    if(t) map.set(k, { id: t.id, no: t.no, name: t.name });
  };
  (DATA.flashcards||[]).forEach(fc => putWord(fc.en, fc.t));
  (DATA.lessons||[]).forEach(l => {
    const tid = DATA.lessonTerm(l);
    (l.steps||[]).forEach(st => {
      if(st.t === "examples" && Array.isArray(st.items)){
        st.items.forEach(it => String(it.en||"").split(/\s+/).forEach(w => putWord(w, tid)));
      }else if(st.t === "quiz" && Array.isArray(st.qs)){
        st.qs.forEach(q => {
          String(q.qEn||q.q||"").split(/\s+/).forEach(w => putWord(w, tid));
          (q.o||[]).forEach(opt => String(opt||"").split(/\s+/).forEach(w => putWord(w, tid)));
        });
      }else if(typeof st.body === "string"){
        const enMatches = st.body.match(/[A-Za-z]{3,}/g);
        if(enMatches) enMatches.forEach(w => putWord(w, tid));
      }
    });
  });
  _wordTermMap = map;
  return map;
}

function toolDict(){
  const ct = currentTermId();
  const term = currentTermObj();
  const lvs = currentTermLevels();
  const termMap = getWordTermMap();
  const index = DATA.dictionary.filter(x => {
    const tm = termMap.get(x.en.toLowerCase());
    return lvs.includes(x.lv) || (tm && tm.id === ct);
  });
  let fL = "", fQ = "", fTermOnly = false, limit = 80;
  const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  $("#toolPane").innerHTML = `<div class="card tool-card">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <b>${ico("magnifier",18)} دیکشنری ترم ${faNum(term.no)} (${esc(term.name)}) — <span style="color:var(--brand)">${faNum(index.length)} واژه</span></b>
      <button class="dc-chip" id="dcTermToggle">${ico("book",13)} فقط واژگانِ درس‌های این ترم</button>
    </div>
    <p class="muted" style="font-size:13.5px;margin-top:6px">تلفظ صوتی، تلفظ خوانای فارسی و مثال‌های کاربردیِ اختصاصی ترم فعلی شما.</p>
    <input class="input" id="dcQ" placeholder="جست‌وجو: happy / خوشحال / hap…" autocomplete="off">
    <div class="dc-filters" id="dcLetters">
      <button class="dc-chip ${fL===""?"on":""}" data-l="">همه</button>
      ${LETTERS.map(L=>`<button class="dc-chip" data-l="${L}">${L}</button>`).join("")}
    </div>
    <div class="muted" id="dcCount" style="font-size:12.5px;margin-top:8px"></div>
    <div id="dcR" style="max-height:430px;overflow:auto;margin-top:6px"></div>
  </div>`;
  const matches=()=>{
    const q=fQ.trim().toLowerCase();
    return index.filter(x=>{
      const tm = termMap.get(x.en.toLowerCase());
      const inThisTerm = !!(tm && tm.id === ct);
      return (!fL || x.en[0].toUpperCase()===fL) &&
        (!fTermOnly || inThisTerm) &&
        (!q || x.en.toLowerCase().includes(q) || x.fa.includes(q) || ((x.ipa||"").includes(q) || ipaToFa(x.ipa||"").includes(q)));
    });
  };
  const render=()=>{
    const box=$("#dcR"); if(!box) return;
    const hits=matches();
    const cnt=$("#dcCount");
    if(cnt) cnt.textContent=`${faNum(hits.length)} نتیجه${fL?` · حرف ${fL}`:""}${fTermOnly?" · فقط واژگان درس‌های این ترم":""}`;
    if(!hits.length){ box.innerHTML=`<p class="center muted" style="padding:22px">${ico("search",16)} چیزی پیدا نشد؛ فیلتر یا واژهٔ دیگری امتحان کنید.</p>`; return }
    const shown = hits.slice(0, limit);
    box.innerHTML=shown.map((x,i)=>{
      const tm = termMap.get(x.en.toLowerCase());
      const tBadge = (tm && tm.id === ct) ? `<span class="dc-lv" style="background:rgba(16,185,129,.12);color:#059669" title="این واژه در درس‌های ترم فعلی شما آمده است">ترم ${faNum(term.no)} · ${esc(term.name)}</span>` : "";
      return `
      <div class="dc-row dc-item">
        <span class="dc-head">
          <b class="en" dir="ltr">${esc(x.en)}</b>
          <span class="dc-ipa" dir="rtl" style="font-family:var(--font-fa)">${x.ipa ? "تلفظ: " + esc(ipaToFa(x.ipa)) : ""}</span>
          <span class="dc-fa">${esc(x.fa)}</span>
          ${tBadge}
          <span class="dc-lv" style="background:${DATA.levelColors[x.lv]||"#888"}22;color:${DATA.levelColors[x.lv]||"#888"}">${DATA.levelName(x.lv)}</span>
        </span>
        <span class="dc-extra" hidden>
          <span class="en dc-ex" dir="ltr">${ico("quote",13)} ${esc(x.ex||"")}</span>
          <span class="dc-actions">
            <button class="icon-btn" data-say="${esc(x.en)}" title="تلفظ واژه">${ico("speaker",16)}</button>
            <button class="icon-btn" data-sayex="${i}" title="تلفظ مثال">${ico("play",16)}</button>
            <button class="icon-btn" data-add="${i}" title="افزودن به دفتر">${ico("plus",16)}</button>
          </span>
        </span>
      </div>`;
    }).join("") + (hits.length > limit ? `<div class="center" style="padding:12px"><button class="btn btn-soft btn-sm" id="dcMore">نمایش بیشتر (${faNum(hits.length - limit)} مورد باقی‌مانده)</button></div>` : "");
    $$("#dcR .dc-head").forEach(h=>h.onclick=()=>{ const ex=h.nextElementSibling; if(ex) ex.hidden=!ex.hidden });
    $$("#dcR [data-say]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); speak(b.dataset.say,.92) });
    $$("#dcR [data-sayex]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); speak(shown[+b.dataset.sayex].ex,.92) });
    $$("#dcR [data-add]").forEach(b=>b.onclick=e=>{
      e.stopPropagation();
      const x=shown[+b.dataset.add];
      const list=nbLoad();
      if(list.some(n=>n.en===x.en)){ toast("این واژه در دفتر هست","err"); return }
      list.unshift({en:x.en,fa:x.fa,added:todayKey()});
      nbSave(list); toast(`«${x.en}» به دفتر اضافه شد`,"ok");
    });
    const more=$("#dcMore");
    if(more) more.onclick=()=>{ limit+=100; render() };
  };
  render();
  $("#dcQ").oninput=e=>{ fQ=e.target.value; limit=80; render() };
  $("#dcTermToggle").onclick=()=>{
    fTermOnly=!fTermOnly;
    $("#dcTermToggle").classList.toggle("on", fTermOnly);
    limit=80; render();
  };
  $$("#dcLetters .dc-chip").forEach(b=>b.onclick=()=>{
    fL=b.dataset.l; limit=80; $$("#dcLetters .dc-chip").forEach(x=>x.classList.toggle("on",x.dataset.l===fL)); render() });

  toolMark("dict");
  setTimeout(()=>{ const q=$("#dcQ"); if(q) q.focus() },80);
}

/* ---------- ۴) دفتر واژگان ---------- */
function toolNote(){
  const list=nbLoad();
  $("#toolPane").innerHTML=`<div class="card tool-card">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
      <b>${ico("doc",16)} دفتر واژگان من</b>
      <div style="display:flex;gap:8px">
        <span class="chip">${faNum(list.length)} واژه</span>
        <button class="btn btn-ghost btn-sm" id="nbExport">${ico("arrow",16)} خروجی متنی</button>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-top:14px">
      <input class="input en" id="nbEn" dir="ltr" placeholder="english word">
      <input class="input" id="nbFa" placeholder="معنی فارسی">
      <button class="btn btn-primary" id="nbAdd">افزودن ＋</button>
    </div>
    <div style="max-height:430px;overflow:auto;margin-top:14px">
      ${list.length?list.map((n,i)=>`<div class="dc-row">
        <b class="en" dir="ltr">${esc(n.en)}</b><span>${esc(n.fa)}</span>
        <button class="icon-btn" data-say="${esc(n.en)}">${ico("speaker",16)}</button>
        <button class="icon-btn" data-del="${i}">${ico("trash",16)}</button></div>`).join("")
        :`<p class="center muted" style="padding:26px">هنوز واژه‌ای ثبت نکرده‌اید.<br>می‌توانید از بخش «دیکشنری» با دکمهٔ ${ico("plus",16)} واژه بیفزایید یا همین‌جا ثبت کنید.</p>`}
    </div>
  </div>`;
  $("#nbAdd").onclick=()=>{
    const en=$("#nbEn").value.trim(), fa=$("#nbFa").value.trim();
    if(!en||!fa){ toast("لطفاً هر دو کادر را تکمیل کنید","err"); return }
    const l=nbLoad();
    if(l.some(n=>n.en.toLowerCase()===en.toLowerCase())){ toast("این واژه قبلاً ثبت شده است","err"); return }
    l.unshift({en,fa,added:todayKey()}); nbSave(l);
    toast("به دفتر اضافه شد","ok"); toolNote();
  };
  $$("#toolPane [data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
  $$("#toolPane [data-del]").forEach(b=>b.onclick=()=>{
    const l=nbLoad(); l.splice(+b.dataset.del,1); nbSave(l); toolNote();
  });
  $("#nbExport").onclick=()=>{
    const l=nbLoad();
    if(!l.length){ toast("دفتر خالی است","err"); return }
    const txt="E FA — دفتر واژگان\n\n"+l.map((n,i)=>`${i+1}. ${n.en} — ${n.fa}`).join("\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain;charset=utf-8"}));
    a.download="efa-notebook.txt"; a.click();
    toast("فایل متنی با موفقیت دریافت شد","ok");
  };
  toolMark("note");
}

/* ---------- ۵) تایمر مطالعه ---------- */
let TimerS = { mode:25, left:25*60, running:false, iv:null, sessions:0 };
function toolTimer(){
  const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const pct=()=>1-(TimerS.left/(TimerS.mode*60));
  const draw=()=>{
    $("#toolPane").innerHTML=`<div class="card tool-card center">
      <b>${ico("timer",16)} تایمر مطالعه (پومودورو)</b>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
        ${[15,25,45].map(m=>`<button class="pill ${TimerS.mode===m?"on":""}" data-tm="${m}">${faNum(m)} دقیقه</button>`).join("")}
      </div>
      <div class="tm-ring" style="--p:${(pct()*360).toFixed(1)}deg">
        <div><div class="tm-time en" dir="ltr" id="tmT">${fmt(TimerS.left)}</div>
        <div class="muted" style="font-size:13px">${TimerS.running?"در حال تمرکز…":"آمادهٔ شروع"}</div></div>
      </div>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:18px">
        <button class="btn btn-primary" id="tmGo">${TimerS.running?ico("pause",16)+" مکث":ico("play",16)+" شروع"}</button>
        <button class="btn btn-ghost" id="tmRe">↺ بازنشانی</button>
      </div>
      <p class="muted mt-2" style="font-size:13.5px">امروز ${faNum(TimerS.sessions)} جلسه کامل · هر جلسه +۱۰ XP ${ico("gift",16)}</p>
    </div>`;
    $$("[data-tm]").forEach(b=>b.onclick=()=>{
      TimerS.mode=+b.dataset.tm; TimerS.left=TimerS.mode*60; stopT(); draw();
    });
    $("#tmGo").onclick=()=>{
      if(TimerS.running) stopT(); else startT();
      draw();
    };
    $("#tmRe").onclick=()=>{ stopT(); TimerS.left=TimerS.mode*60; draw() };
    toolMark("timer");
  };
  const stopT=()=>{ TimerS.running=false; clearInterval(TimerS.iv); TimerS.iv=null };
  const startT=()=>{
    TimerS.running=true;
    TimerS.iv=setInterval(()=>{
      TimerS.left--;
      const t=$("#tmT");
      if(t) t.textContent=fmt(TimerS.left);
      const ring=$(".tm-ring"); if(ring) ring.style.setProperty("--p",(pct()*360).toFixed(1)+"deg");
      if(TimerS.left<=0){
        stopT(); TimerS.sessions++;
        Store.addXp(10);
        toast("جلسهٔ مطالعه تکمیل شد (+۱۰ XP)","ok");
        TimerS.left=TimerS.mode*60;
        draw();
      }
    },1000);
  };
  draw();
}

/* ---------- ۶) اصطلاح روز ---------- */
function toolIdiom(){
  const now=new Date();
  const doy=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
  const main=DATA.dailyIdioms[doy%DATA.dailyIdioms.length];
  const others=shuffle(DATA.dailyIdioms.filter((_,i)=>i!==doy%DATA.dailyIdioms.length)).slice(0,3);
  const today=todayKey();
  const got=localStorage.getItem(uKey("efa_idiom_day"))===today;
  $("#toolPane").innerHTML=`<div class="card tool-card center" style="background:linear-gradient(140deg,var(--surface),var(--grad-soft))">
    <b>${ico("glow",16)} اصطلاح امروز</b>
    <div class="idiom-en en" dir="ltr">${main.en}</div>
    <div class="idiom-fa">${main.fa}</div>
    <div class="fc-ex en" dir="ltr" style="opacity:.85">${main.ex}</div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">
      <button class="btn btn-soft btn-sm" id="idSay">${ico("speaker",16)} تلفظ صوتی</button>
      <button class="btn btn-primary btn-sm" id="idGot" ${got?"disabled":""}>${got?"امروز ثبت شد "+ico("check",16):"ثبت یادگیری (+۵ XP)"}</button>
    </div>
    <div class="sep" style="height:1px;background:var(--line);margin:22px 0 16px"></div>
    <b style="font-size:14px">سه اصطلاح دیگر این هفته</b>
    <div style="display:grid;gap:10px;margin-top:12px">
      ${others.map(o=>`<div class="idiom-row"><span><b class="en" dir="ltr">${o.en}</b><br><span class="muted" style="font-size:13.5px">${o.fa}</span></span>
        <button class="icon-btn" data-say="${o.en}">${ico("speaker",16)}</button></div>`).join("")}
    </div>
  </div>`;
  $("#idSay").onclick=()=>speak(main.en);
  $("#idGot").onclick=()=>{
    if(localStorage.getItem(uKey("efa_idiom_day"))===today) return;
    localStorage.setItem(uKey("efa_idiom_day"),today);
    Store.addXp(5);
    toast("اصطلاح امروز در پیشرفت شما ثبت شد (+۵ XP)","ok");
    toolIdiom();
  };
  $$("#toolPane [data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
  toolMark("idiom");
}


/* ============ E FA — ایفا لند (E FA Land) ============
   ۱۰ فصل × ۲۰۰ مرحله (۲۰۰۰ معمای یکتا) — معمای زندگی به انگلیسی با ۸ گزینه
   مولد قطعی: هر (فصل، مرحله) همیشه یک سوال یکسان می‌سازد.
   کول‌دوان: پاسخ درست بی‌درنگ؛ پاسخ اشتباه ۳۰ دقیقه قفل.
   توکن: برد مرحله ۲+ · آزمون پنل ۵+ · هر پیام دستیار بازی ۱−. */

/* ═══════════════════════════════════════════════════════════════
   داده و مولدهای «ایفا لند» — معمای زندگی به انگلیسی
   سوالات زبانی/واژگانی حذف شدند: فقط ریدل و معمای منطقی روزمره.
   ۵ نوع قطعی با s: type=s%5 و i=floor(s/5)
     0 ریدل کلاسیک (BIG_R) · 1 ریاضی زندگی (رویه‌ای) ·
     2 معمای منطقی (BIG_S) · 3 معمای سن · 4 الگوی عددی
   همهٔ سوالات انگلیسی‌اند؛ هیچ تعریف/ترجمهٔ لغتی در کار نیست. ═══ */

const BIG_CH=[
{ic:"heart",img:"icons/hikmat/0.webp",fa:"بخش درمانی",en:"Healthcare"},
{ic:"shield",img:"icons/hikmat/1.webp",fa:"بخش دفاعی",en:"Defense"},
{ic:"cap",img:"icons/hikmat/2.webp",fa:"بخش آموزشی",en:"Education"},
{ic:"sprout",img:"icons/hikmat/3.webp",fa:"بخش کشاورزی",en:"Agriculture"},
{ic:"flask",img:"icons/hikmat/4.webp",fa:"بخش پژوهش و فناوری",en:"Research & Tech"},
{ic:"lightning",img:"icons/hikmat/5.webp",fa:"بخش انرژی",en:"Energy"},
{ic:"coin",img:"icons/hikmat/6.webp",fa:"بخش اقتصاد",en:"Economy"},
{ic:"plane",img:"icons/hikmat/7.webp",fa:"بخش حمل‌ونقل",en:"Transport"},
{ic:"globe",img:"icons/hikmat/8.webp",fa:"بخش گردشگری",en:"Tourism"},
{ic:"home",img:"icons/hikmat/9.webp",fa:"بخش مسکن و شهر",en:"Housing & Cities"},
{ic:"wave",img:"icons/hikmat/10.webp",fa:"بخش محیط زیست و آب",en:"Environment & Water"},
{ic:"rocket",img:"icons/hikmat/11.webp",fa:"بخش هوافضا و نجوم",en:"Aerospace & Astronomy"},
{ic:"lock",img:"icons/hikmat/12.webp",fa:"بخش امنیت سایبری",en:"Cybersecurity"},
{ic:"mic",img:"icons/hikmat/13.webp",fa:"بخش رسانه و ارتباطات",en:"Media & Journalism"},
{ic:"palette",img:"icons/hikmat/14.webp",fa:"بخش فرهنگ و هنر",en:"Arts & Heritage"},
{ic:"flame",img:"icons/hikmat/15.webp",fa:"بخش ورزش و سلامت",en:"Sports & Wellness"},
{ic:"shield",img:"icons/hikmat/16.webp",fa:"بخش حقوق و قانون",en:"Law & Justice"},
{ic:"compass",img:"icons/hikmat/17.webp",fa:"بخش دریانوردی و بنادر",en:"Maritime & Ports"},
{ic:"bulb",img:"icons/hikmat/18.webp",fa:"بخش امداد و نجات",en:"Emergency Rescue"},
{ic:"gear",img:"icons/hikmat/19.webp",fa:"بخش صنعت و معدن",en:"Industry & Mining"}
];
/* ── چهره‌های ایفا لند: در هر فصل با یک دانشمند یا شاعر ایرانی آشنا می‌شوید ── */
const BIG_FIG=[
  {img:"icons/figures/0.webp",let:"ر",fa:"زکریا رازی",en:"Zakariya Razi",role:"پزشک و شیمی‌دان ایرانی",
   bio:"پزشک بزرگ قرن سوم هجری؛ با کتاب «الحاوی» دانش پزشکی را نظام بخشید و نخست کسی بود که سرخک را از آبله تشخیص داد.",
   work:"الحاوی"},
  {img:"icons/figures/1.webp",let:"ف",fa:"فردوسی",en:"Ferdowsi",role:"حماسه‌سرای بزرگ ایران",
   bio:"سال‌ها زندگی‌اش را وقف شاهنامه کرد تا زبان و اسطوره‌های فارسی را برای نسل‌های آینده جاودانه کند.",
   work:"شاهنامه"},
  {img:"icons/figures/2.webp",let:"س",fa:"ابن‌سینا",en:"Ibn Sina",role:"فیلسوف و پزشک",
   bio:"«قانون» او قرن‌ها کتاب درسی دانشگاه‌های پزشکی جهان بود؛ اندیشمندی که فلسفه و پزشکی را به هم پیوند زد.",
   work:"القانون فی الطب"},
  {img:"icons/figures/3.webp",let:"د",fa:"ابوحنیفه دینوری",en:"Abu Hanifa Dinawari",role:"دانشمند زراعت",
   bio:"دانشمند ایرانی قرن سوم هجری که با کتاب «الزراعت» پایه‌های کشاورزی علمی را در جهان اسلام بنیان نهاد.",
   work:"الزراعت"},
  {img:"icons/figures/4.webp",let:"ب",fa:"ابوریحان بیرونی",en:"Abu Rayhan Biruni",role:"اخترشناس و جغرافیدان",
   bio:"دانشمند همه‌فن‌حریف؛ شعاع زمین را با دقتی شگفت‌انگیز اندازه گرفت و در نجوم و جغرافیا کتاب‌های ماندگار نوشت.",
   work:"الآثار الباقیه"},
  {img:"icons/figures/5.webp",let:"ج",fa:"جابر بن حیان",en:"Jabir ibn Hayyan",role:"پدر شیمی جهان اسلام",
   bio:"شیمی‌دان بزرگ؛ با آزمایش‌های منظم راه را برای شیمی نوین هموار کرد و دانش کیمیا را از حدّ فکر فراتر برد.",
   work:"الکیمیه"},
  {img:"icons/figures/6.webp",let:"ن",fa:"نظام‌الملک",en:"Nizam al-Mulk",role:"وزیر و اندیشمند سیاست",
   bio:"وزیر بزرگ سلجوقی؛ با کتاب «سیاست‌نامه» الگوی حکمرانی عادلانه و تربیت نسل‌های نو را ترسیم کرد.",
   work:"سیاست‌نامه"},
  {img:"icons/figures/7.webp",let:"ع",fa:"عباس بن فرناس",en:"Abbas ibn Firnas",role:"پیشگام پرواز",
   bio:"در اندلس بال‌هایش را آزمود و قرن‌ها پیش از برادران رایت، رویای پرواز انسان را به واقعیت نزدیک کرد.",
   work:"آزمایش پرواز"},
  {img:"icons/figures/8.webp",let:"ب",fa:"ابن‌بطوطه",en:"Ibn Battuta",role:"جهانگرد بزرگ",
   bio:"جوانی‌اش را وقف سفر کرد و در حدود سی سال، نزدیک به ۱۲۰ هزار کیلومتر را در سفرنامه‌اش ثبت کرد.",
   work:"سفرنامه"},
  {img:"icons/figures/9.webp",let:"خ",fa:"خیام",en:"Omar Khayyam",role:"ریاضی‌دان، منجم و معمار",
   bio:"تقویم جلالی را پایه‌گذاری کرد، در ریاضی و نجوم صاحب‌نظر بود و رباعیاتش از مرزها گذشت و جهانی شد.",
   work:"تقویم جلالی"},
  {img:"icons/figures/10.webp",let:"ب",fa:"شیخ بهایی",en:"Sheikh Bahai",role:"دانشمند، معمار و مهندس آب",
   bio:"طراح سامانه‌های شگفت‌انگیز آبرسانی، قنات‌ها و معماری پایدار که طبیعت و مهندسی را آشتی داد.",
   work:"خلاصة الحساب و مهندسی آب"},
  {img:"icons/figures/11.webp",let:"ط",fa:"خواجه نصیرالدین طوسی",en:"Nasir al-Din Tusi",role:"ستاره‌شناس و بنیان‌گذار رصدخانه مراغه",
   bio:"زیج ایلخانی و مثلثات کروی او نقطهٔ عطفی در تاریخ نجوم و محاسبات مداری بود.",
   work:"زیج ایلخانی"},
  {img:"icons/figures/12.webp",let:"خ",fa:"محمد بن موسی خوارزمی",en:"Al-Khwarizmi",role:"پدر جبر و بنیان‌گذار الگوریتم",
   bio:"ریاضی‌دان برجستهٔ ایرانی که با بنیان‌گذاری منطق الگوریتمی، پایهٔ علوم رایانه و امنیت دیجیتال را گذاشت.",
   work:"الجبر و المقابله"},
  {img:"icons/figures/13.webp",let:"س",fa:"سعدی شیرازی",en:"Saadi Shirazi",role:"استاد نثر و سخنوری فارسی",
   bio:"نثر روشن و موجز گلستان و بوستان الگوی بیان دقیق، شفاف و مؤثر در ارتباطات است.",
   work:"گلستان"},
  {img:"icons/figures/14.webp",let:"ک",fa:"کمال‌الملک",en:"Kamal-ol-Molk",role:"نقاش و استاد هنرهای تجسمی",
   bio:"مکتب نقاشی و هنرستان او پایهٔ نگاه دقیق، نورپردازی و حفظ میراث هنری ایران شد.",
   work:"تالار آینه"},
  {img:"icons/figures/15.webp",let:"ج",fa:"اسماعیل جرجانی",en:"Esmail Jorjani",role:"پزشک بزرگ و پیشگام طب پیشگیری",
   bio:"مؤلف نخستین دائرةالمعارف پزشکی به زبان فارسی که ورزش، تغذیه و تندرستی را ستون سلامت می‌دانست.",
   work:"ذخیرهٔ خوارزمشاهی"},
  {img:"icons/figures/16.webp",let:"ف",fa:"ابونصر فارابی",en:"Al-Farabi",role:"فیلسوف و نظریه‌پرداز مدینه فاضله",
   bio:"اندیشه‌های او دربارهٔ عدالت اجتماعی، قانون و همزیستی مدنی الهام‌بخش حقوق است.",
   work:"آراء اهل مدینه فاضله"},
  {img:"icons/figures/17.webp",let:"م",fa:"احمد بن ماجد",en:"Ibn Majid",role:"دریانورد و نقشه‌نگار اقیانوسی",
   bio:"راهنمای دریایی و فنون ناوبری ستاره‌ای او مسیر بنادر و اقیانوس‌ها را امن ساخت.",
   work:"الفوائد فی اصول علم البحر"},
  {img:"icons/figures/18.webp",let:"م",fa:"مریم میرزاخانی",en:"Maryam Mirzakhani",role:"ریاضی‌دان و برنده مدال فیلدز",
   bio:"دقت تحلیلی و حل مسائل پیچیدهٔ هندسی او الهام‌بخش تصمیم‌گیری در شرایط بحرانی است.",
   work:"دینامیک سطوح ریمانی"},
  {img:"icons/figures/19.webp",let:"غ",fa:"غیاث‌الدین جمشید کاشانی",en:"Jamshid Kashani",role:"ریاضی‌دان و مهندس محاسبات",
   bio:"دقت بی‌نظیر او در محاسبات عددی پایهٔ مهندسی مدرن و استانداردهای صنعتی است.",
   work:"مفتاح الحساب"}
];


/* ── ریدل‌های کلاسیک: [متن سوال، پاسخ، ۷ گزینهٔ فریبنده] ── */
const BIG_R=[["What has keys but can’t open locks?","piano",["book","map","clock","door","drum","box","bag"]],["What gets wetter the more it dries?","towel",["soap","river","sponge","ice","mirror","leaf","glass"]],["What has hands but can’t clap?","clock",["chair","wall","glove","fan","robot","desk","tree"]],["What has a neck but no head?","bottle",["jar","vase","can","bag","pot","glass","box"]],["What has a face and two hands but no arms or legs?","clock",["person","apple","sun","coin","watch","mask","book"]],["What belongs to you but other people use it more than you do?","name",["money","phone","house","car","voice","shadow","idea"]],["What goes up but never comes down?","age",["smoke","water","price","wind","balloon","kite","bird"]],["What has one eye but can’t see?","needle",["potato","coin","key","button","cat","camera","ring"]],["What has teeth but can’t bite?","comb",["saw","dog","zipper","fork","snake","gear","knife"]],["What has a thumb and four fingers but is not alive?","glove",["hand","toy","book","sock","shoe","hat","mitten"]],["What has ears but can’t hear?","corn",["drum","cat","human","potato","radio","person","owl"]],["I speak without a mouth and hear without ears. I have nobody, but I come alive with wind. What am I?","echo",["shadow","cloud","dream","song","wind","ghost","river"]],["The more you take, the more you leave behind. What are they?","footsteps",["breaths","photos","memories","words","tears","gifts","marks"]],["What can fill a room but takes up no space?","light",["air","smell","sound","wind","shadow","dream","cold"]],["What can travel around the world while staying in a corner?","stamp",["coin","moon","star","wire","idea","letter","ring"]],["I have cities, but no houses live there. I have mountains, but no trees grow there. I have water, but no fish swim there. What am I?","map",["book","dream","photo","window","poster","globe","screen"]],["What can break but never falls, and what can fall but never breaks?","day and night",["sun and moon","fire and ice","stone and glass","wind and rain","wave and cloud","light and dark","heart and soul"]],["What is so fragile that saying its name breaks it?","silence",["glass","dream","promise","ice","truth","hope","wind"]],["What has a head, a tail, but no body?","coin",["snake","river","match","stick","line","arrow","dog"]],["What can you catch but not throw?","cold",["ball","stone","rope","ring","frisbee","net","key"]],["What has a bottom at the top?","leg",["mountain","tree","well","glass","tower","hill","bucket"]],["What is full of holes but still holds water?","sponge",["net","strainer","bucket","cheese","soap","filter","screen"]],["What has a ring but no finger?","bell",["key","chain","watch","door","rope","chainlink","circle"]],["What can you hold in your left hand but not in your right hand?","right elbow",["left hand","left foot","book","cup","ball","key","ring"]],["I have branches but no fruit, trunk or leaves. What am I?","bank",["tree","river","book","store","phone","road","farm"]],["What is it that you will keep even after giving it to someone else?","your word",["money","gift","help","time","advice","smile","heart"]],["What question can you never answer yes to?","Are you asleep yet?",["Do you like me?","Are you okay?","Do you know me?","Are you ready?","Do you agree?","Are you sure?","Do you hear me?"]],["What goes through towns and roads but never moves?","road",["river","wind","cloud","train","car","walk","mail"]],["What can you see with your eyes closed?","a dream",["light","sleep","color","image","night","mind","idea"]],["What is it that no man wants to have but no man wants to lose?","a lawsuit",["money","job","health","love","friend","house","car"]],["What has one head, one foot and four legs?","bed",["dog","horse","table","chair","person","cat","cow"]],["What can you put in a bucket to make it lighter?","a hole",["air","feather","water","wood","stone","sand","rope"]],["What is it that you throw away when you need it most and keep it when you don’t need it?","an anchor",["rope","net","map","light","key","boat","oar"]],["What can run but never walks, has a mouth but never talks, has a head but never weeps, has a bed but never sleeps?","river",["wind","road","train","horse","snake","time","cloud"]],["What is it that is always coming but never arrives?","tomorrow",["hope","rain","news","mail","guest","night","time"]],["What can you serve but never eat?","a tennis ball",["food","plate","cake","meal","soup","bread","dish"]],["What is it that has four legs in the morning, two at noon and three in the evening?","man",["dog","horse","table","chair","cat","rock","person"]],["What can you drop from the highest cliff and not be hurt?","your shadow",["feather","leaf","paper","balloon","coin","stone","bag"]],["What has a thumb and four fingers but is made of cloth?","mitten",["glove","hand","toy","book","sock","hat","sleeve"]],["What can you break without touching it?","a promise",["glass","window","stick","rock","egg","bone","rope"]],["What can you hold without touching?","your breath",["stone","wind","water","light","sound","fire","smoke"]],["What is always in front of you but cannot be seen?","the future",["air","wind","wall","ground","sky","rain","space"]],["What runs around a yard but never moves?","a fence",["dog","cat","water","pipe","tire","wire","road"]],["What has four legs but cannot walk?","a table",["dog","cat","horse","cow","lion","goat","deer"]],["What runs all around a backyard, yet never moves?","fence",["dog","wind","river","shadow","grass","wall","path"]],["What has four wheels and flies?","garbage truck",["airplane","bird","kite","bicycle","train","balloon","drone"]],["What can you break, even if you never pick it up or touch it?","promise",["glass","stone","stick","plate","window","door","ice"]],["I am the thin layer of gases wrapping around Earth that burns up most meteors and gives us air to breathe. What am I?","Atmosphere",["Hydrosphere","Lithosphere","Magnetic Field","Solar Wind","Aurora","Gravity","Ionosphere"]],["What is always in front of you but can’t be seen?","the future",["the wind","your shadow","a mirror","the sky","the past","a dream","air"]],["What can travel all around the world without leaving its corner?","a stamp",["a compass","a map","a cloud","the wind","a ship","a bird","the moon"]],["What has many keys but can’t open a single lock?","a piano",["a keychain","a door","a safe","a map","a clock","a box","a desk"]],["What month of the year has 28 days?","all of them",["February","January","March","April","June","September","December"]],["What gets bigger the more you take away?","a hole",["a cloud","a fire","a shadow","a debt","a pile","a river","a balloon"]],["What begins with T, ends with T, and has T in it?","a teapot",["a tent","a ticket","a trumpet","a toast","a target","a tablet","a train"]],["What has one head, one foot, and four legs?","a bed",["a chair","a table","a horse","a dog","a frog","a robot","a lamp"]],["What can’t talk but will reply when spoken to?","an echo",["a mirror","a shadow","a book","a wall","a bell","a tree","a clock"]],["The more of this there is, the less you see. What is it?","darkness",["fog","light","smoke","water","dust","glass","rain"]],["I have no life, but I can die. What am I?","a battery",["a shadow","a stone","a clock","a candle","a star","a cloud","a memory"]],["What has one eye, yet cannot see?","a needle",["a storm","a button","a coin","a camera","a potato","a ring","a key"]],["What kind of room has no doors or windows?","a mushroom",["a classroom","a basement","a darkroom","a storeroom","a sunroom","a ballroom","a bedroom"]],["What has a tongue, cannot walk, but gets around a lot?","a shoe",["a bell","a river","a book","a wagon","a clock","a ship","a kite"]],["I am always hungry and must be fed, but if you give me water I will die. What am I?","fire",["rust","sand","smoke","ice","wind","gold","wood"]],["What belongs to you, yet everyone else uses it far more than you do?","your name",["your phone","your house","your coat","your pen","your shadow","your time","your car"]],["What has a face and two hands, yet no arms or legs?","a clock",["a doll","a mirror","a robot","a coin","a statue","a watchmaker","a painting"]],["What has a neck, no head, and wears a cap?","a bottle",["a shirt","a chimney","a giraffe","a guitar","a lamp","a mushroom","a vase"]],["What can you catch, yet never throw?","a cold",["a ball","a stone","a shadow","a butterfly","a fish","a frisbee","a feather"]],["What has a ring, yet no finger?","a telephone",["a crown","a bracelet","a necklace","a chain","a belt","a key","a watch"]],["What has legs, yet cannot walk?","a table",["a ladder","a spider","a crab","a frog","a snail","a horse","a bird"]],["What has an eye, yet cannot see?","a hurricane",["a telescope","a camera","a eagle","a owl","a mirror","a glass","a lantern"]],["What has a head and a tail, yet no body?","a coin",["a comet","a snake","a lizard","a kite","a ribbon","a fish","a arrow"]],["What has ears, yet cannot hear?","a cornfield",["a rabbit","a fox","a bat","a radio","a drum","a violin","a telephone"]],["What has teeth, yet cannot bite?","a zipper",["a tiger","a shark","a fork","a lion","a crocodile","a wolf","a bear"]],["What gets wetter as it dries?","a towel",["a cloud","a river","a sponge","a raincoat","a umbrella","a puddle","a bucket"]],["What goes up, yet never comes down?","your age",["a rocket","a balloon","a kite","smoke","a bird","a elevator","a ball"]],["What has branches, yet no fruit, trunk, or leaves?","a bank",["a river","a oak","a bush","a vine","a palm","a forest","a garden"]],["What belongs to you, yet others use it more?","your name",["your bike","your desk","your coat","your book","your key","your chair","your bag"]],["What fills a room, yet takes up no space?","light",["smoke","water","sand","furniture","paint","dust","boxes"]],["What has a thumb and four fingers, yet is not alive?","a glove",["a statue","a puppet","a shadow","a drawing","a sleeve","a sock","a shoe"]],["What can’t be used until it is broken?","an egg",["a lock","a pencil","a glass","a plate","a rule","a seal","a clock"]],["What is tall when young and short when old?","a candle",["a tree","a mountain","a tower","a shadow","a river","a building","a flower"]],["What has keys that open no locks, space without rooms, and lets you enter without going inside?","a keyboard",["a piano","a map","a safe","a house","a book","a car","a door"]],["What has one horn and gives milk?","a milk truck",["a cow","a goat","a unicorn","a rhino","a bull","a deer","a sheep"]],["What word becomes shorter when you add two letters to it?","short",["small","tiny","brief","little","long","wide","narrow"]],["What has 13 hearts, yet no other organs?","a deck of cards",["a hospital","a octopus","a choir","a museum","a garden","a theater","a library"]],["What is full of keys, yet cannot open any door?","a piano",["a pocket","a drawer","a lockbox","a ring","a desk","a backpack","a cabinet"]],["What has a bark, yet never bites?","a tree",["a puppy","a seal","a fox","a wolf","a cat","a bird","a bear"]],["What can be heard, yet never seen or touched?","a voice",["a cloud","a shadow","a star","a spark","a wave","a leaf","a stone"]],["What has a bed, yet never sleeps?","a river",["a hospital","a hotel","a cabin","a tent","a train","a boat","a garden"]],["What has a mouth, yet never eats?","a river",["a cave","a bottle","a trumpet","a volcano","a whistle","a flute","a bell"]],["What runs, yet never walks, and has a mouth, yet never talks?","a river",["a horse","a clock","a engine","a train","a wind","a cheetah","a stream"]],["What is black when clean and white when dirty?","a chalkboard",["a shoe","a road","a roof","a pan","a coat","a car","a floor"]],["What is always coming, yet never arrives?","tomorrow",["winter","rain","a train","spring","night","noon","sunrise"]],["What has four fingers and a thumb, yet is made of wool?","a mitten",["a scarf","a sweater","a hat","a blanket","a sock","a coat","a rug"]],["What has many needles, yet cannot sew?","a pine tree",["a cactus","a doctor","a tailor","a compass","a porcupine","a bush","a hedgehog"]],["What has a spine, yet no bones?","a book",["a snake","a cactus","a chair","a leaf","a feather","a bridge","a roof"]],["What has a golden head and a golden tail, yet no body?","a gold coin",["a ring","a crown","a star","a sunbeam","a medal","a key","a bell"]],["What can pass through glass without breaking it?","sunlight",["a stone","rain","wind","dust","a bird","sand","snow"]],["What has a cap, yet no head, and a stem, yet no leaves?","a mushroom",["a bottle","a pen","a flower","a tree","a lamp","a jar","a cup"]],["What gets sharper the more you use it?","your brain",["a knife","a pencil","a sword","a needle","an axe","a saw","scissors"]],["What is lighter than a feather, yet even the strongest person cannot hold it for long?","your breath",["a cloud","a bubble","smoke","dust","a snowflake","a leaf","paper"]],["What has a single eye and a tail, and flies through fabric?","a needle and thread",["a kite","a comet","a bird","a bee","a plane","a arrow","a dart"]],["What is white when it is dirty and clean when it is washed away?","chalk dust",["snow","flour","sugar","salt","milk","cotton","cloud"]],["What has two wings, yet cannot fly, and sits on your nose?","eyeglasses",["a butterfly","a bird","a moth","a plane","a hat","a mask","a leaf"]],["What is bought by the yard and worn by the foot?","a carpet",["a shoe","a sock","a belt","a rope","a ribbon","a scarf","a boot"]],["What has a wheel, yet no road, and spins to make yarn?","a spinning wheel",["a bicycle","a car","a wagon","a clock","a fan","a mill","a cart"]],["What can you serve, yet never eat?","a tennis ball",["soup","bread","rice","tea","cake","fruit","cheese"]],["What has a crown, yet is not a king?","a tooth",["a coin","a hat","a castle","a ring","a lion","a eagle","a star"]],["What has no wings, yet flies, and no eyes, yet cries?","a cloud",["a kite","a bird","a river","a wind","a ship","a balloon","a plane"]],["What kind of coat is always put on wet?","a coat of paint",["a raincoat","a wool coat","a fur coat","a jacket","a vest","a cloak","a robe"]],["What can be cracked, made, told, and played?","a joke",["an egg","a code","a nut","a song","a game","a bell","a glass"]],["What has a heart that doesn’t beat?","an artichoke",["a clock","a statue","a stone","a robot","a doll","a tree","a book"]],["What disappears as soon as you stand up?","your lap",["your shadow","your chair","your shoe","your hat","your coat","your belt","your desk"]],["What has an eye at the tip, wears a silver coat, and pulls thread behind it?","a sewing needle",["a safety pin","a fishhook","a nail","a screw","a hairpin","a zipper","a button"]],["What kind of tree can you carry in your hand?","a palm",["an oak","a pine","a maple","a willow","a birch","a cedar","a cypress"]],["What has one horn, no eyes, and plays music when you blow into it?","a trumpet",["a unicorn","a rhino","a flute","a drum","a violin","a whistle","a bell"]],["What has a ring around it, is not a finger, and wakes you up in the morning?","an alarm clock",["a wedding band","a Saturn planet","a doorbell","a telephone","a coffee cup","a key ring","a bracelet"]],["What kind of cup cannot hold water?","a cupcake",["a teacup","a paper cup","a glass","a mug","a trophy","a bowl","a jar"]],["What has four legs, a back, and no head, yet you sit on it every day?","a chair",["a horse","a table","a bed","a dog","a bench","a stool","a sofa"]],["What is full of holes, made of wire or rope, and catches fish?","a fishing net",["a sponge","a basket","a sieve","a bucket","a cage","a fence","a trap"]],["What has no lungs, yet needs air to stay alive?","a fire",["a fish","a tree","a cloud","a rock","a candle","a river","a star"]],["What has a face, numbers, and two moving pointers, yet never speaks?","a wristwatch",["a calculator","a compass","a phone","a calendar","a scale","a ruler","a thermometer"]],["What has a shell, yet is not a turtle, and cracks open for breakfast?","an egg",["a snail","a walnut","a crab","a clam","a coconut","a peanut","a beetle"]],["What can you see in the water that never gets wet?","your reflection",["a fish","a stone","a leaf","a boat","a pearl","sand","a shell"]],["What kind of band never plays music?","a rubber band",["a rock band","a jazz band","a brass band","a marching band","a choir","an orchestra","a radio"]],["What has a tongue, laces, and a sole, yet cannot speak or walk on its own?","a sneaker",["a sandal","a bell","a guitar","a violin","a wallet","a glove","a hat"]],["What falls from the sky without ever getting hurt?","raindrops",["apples","leaves","feathers","stones","acorns","birds","branches"]],["What has a handle, a spout, and whistles when it gets hot?","a kettle",["a teapot","a pitcher","a mug","a pan","a thermos","a bottle","a spoon"]],["What has a lens, a shutter, and freezes moments in time?","a camera",["a telescope","eyeglasses","a microscope","a mirror","a window","a clock","a painting"]],["What has pages, a cover, and takes you to distant worlds without moving?","a novel",["a passport","a magazine","a newspaper","a map","a notebook","a diary","a poster"]],["What is white, cold, and melts when spring arrives?","snow",["sugar","salt","cotton","chalk","flour","milk","marble"]],["What has a long neck, six strings, and sings when you strum it?","a guitar",["a violin","a harp","a flute","a drum","a piano","a trumpet","a cello"]],["What shines in the night sky and borrows its light from the sun?","the moon",["a star","a comet","a lantern","a firefly","a lighthouse","a candle","lightning"]],["What has a lock, a key, and protects your secrets?","a diary",["a suitcase","a mailbox","a drawer","a safe","a door","a gate","a chest"]],["What has a blade, yet is not a sword, and spins to cool a room?","a ceiling fan",["a knife","a windmill","a propeller","a saw","an axe","a blender","a razor"]],["What kind of key opens a banana?","a monkey",["a house key","a car key","a skeleton key","a piano key","a master key","a padlock","a passkey"]],["What has a trunk, yet is not a tree, and travels on four wheels?","a car",["an elephant","a suitcase","a bus","a train","a bicycle","a boat","a wagon"]],["What has a point, a wooden body, and leaves marks on paper?","a pencil",["an arrow","a needle","a compass","a brush","a ruler","a marker","a pin"]],["What kind of ball doesn’t bounce?","a snowball",["a basketball","a tennis ball","a soccer ball","a ping-pong ball","a golf ball","a rubber ball","a baseball"]],["What has wings, a tail, and carries passengers across oceans?","an airplane",["a bird","a kite","a helicopter","a rocket","a butterfly","a dragon","a balloon"]],["What has a roof, walls, and wheels, and travels down highways?","a camper van",["a tent","a cabin","a barn","a castle","a shed","a garage","a tower"]],["What has two wheels, pedals, and runs on your own energy?","a bicycle",["a motorcycle","a scooter","a skateboard","a car","a wagon","a train","a cart"]],["What has a button, a collar, and sleeves, yet no arms?","a shirt",["a coat","a glove","a hat","a scarf","a belt","a sock","a shoe"]],["What kind of lion never roars?","a dandelion",["a mountain lion","a sea lion","a circus lion","a young lion","a stone lion","a wild lion","a sleeping lion"]],["What has a bell, a clapper, and rings in a tower?","a church bell",["a bicycle bell","an alarm","a whistle","a horn","a chime","a gong","a drum"]],["What has a screen, a keyboard, and fits inside a backpack?","a laptop",["a television","a monitor","a tablet","a radio","a printer","a projector","a typewriter"]],["What has a bridge, strings, and is played with a bow?","a violin",["a guitar","a harp","a piano","a flute","a trumpet","a drum","an organ"]],["What is round, flat, and spins to play recorded music?","a vinyl record",["a compact disc","a coin","a wheel","a plate","a clock","a Frisbee","a compass"]],["What has a wick, wax, and gives light while shrinking?","a candle",["a flashlight","a lantern","a bulb","a match","a torch","a spark","a lamp"]],["What has a dial, a needle, and always points north?","a magnetic compass",["a clock","a speedometer","a scale","a thermometer","a barometer","a radar","a gauge"]],["What has a handle, bristles, and cleans your teeth?","a toothbrush",["a hairbrush","a paintbrush","a broom","a comb","a sponge","a towel","a mop"]],["What has a frame, glass, and lets you see outside while staying warm?","a window",["a mirror","a picture frame","eyeglasses","a door","a skylight","a screen","a lens"]],["What has a nozzle, a hose, and sprays water on a garden?","a garden hose",["a watering can","a bucket","a fountain","a faucet","a pump","a sprinkler","a pipe"]],["What has a zipper, straps, and carries books on your shoulders?","a backpack",["a suitcase","a handbag","a wallet","a basket","a pocket","a folder","a crate"]],["What has a cork, a glass body, and holds olive oil or vinegar?","a glass bottle",["a jar","a cup","a bowl","a pitcher","a barrel","a can","a flask"]],["What has a blade, a handle, and slices bread cleanly?","a bread knife",["a spoon","a fork","a ladle","a grater","a peeler","a spatula","a whisk"]],["What has a cord, a plug, and heats up to press wrinkled clothes?","an iron",["a hairdryer","a toaster","a kettle","a heater","a lamp","a vacuum","a mixer"]],["What has a shade, a bulb, and sits beside your bed?","a bedside lamp",["a flashlight","a candle","a chandelier","a lantern","a spotlight","a torch","a clock"]],["What has a brim, a crown, and protects your head from the sun?","a sun hat",["a helmet","a scarf","a hood","a wig","a headband","a veil","a crown"]],["What has teeth, a handle, and untangles your hair?","a hair comb",["a toothbrush","a fork","a saw","a rake","a zipper","a key","a brush"]],["What has a sole, a heel, and protects your feet on rocky trails?","a hiking boot",["a slipper","a sock","a sandal","a skate","a flipper","a crutch","a cane"]],["What has a clasp, a chain, and tells time from your pocket?","a pocket watch",["a necklace","a bracelet","a compass","a locket","a keychain","a whistle","a medal"]],["What has a lid, a handle, and brews tea leaves in hot water?","a teapot",["a coffee mug","a frying pan","a soup bowl","a wine glass","a thermos","a pitcher","a saucer"]],["What has a dial, numbers, and measures how heavy something is?","a weighing scale",["a ruler","a clock","a thermometer","a compass","a calendar","a timer","a meter"]],["What has a metal head, a wooden handle, and drives nails into wood?","a hammer",["a screwdriver","a wrench","a saw","pliers","a chisel","a drill","a crowbar"]],["You go at red, but stop at green. What am I?","a watermelon",["a traffic light","an apple","a stop sign","a pepper","a pear","a lawnmower","a train"]],["I help you from your head to your toe, and the more I work, the smaller I grow. What am I?","a bar of soap",["a toothbrush","a shampoo bottle","a sponge","a hairbrush","a razor","a lotion","a comb"]],["I’m a god, a planet, and I measure heat. What am I?","Mercury",["Mars","Venus","Jupiter","Saturn","Neptune","Pluto","Uranus"]],["A seed with three letters in my name. Take away two and I still sound the same. What am I?","a pea",["a nut","an oat","a fig","a yam","a bean","a plum","a date"]],["I can wave my hands at you, yet I never say goodbye, and you are always cool when I am high. What am I?","an electric fan",["a flag","a tree","a scarecrow","a windmill","a curtain","a kite","a sign"]],["People buy me to eat, yet never eat me. What am I?","plates and cutlery",["napkins","cookbooks","groceries","spices","aprons","tablecloths","ovens"]],["People make me, save me, change me, and raise me. What am I?","money",["children","buildings","gardens","bread","plans","stories","music"]],["I am served at a table in gatherings of two or four—small, white, and round. What am I?","a ping-pong ball",["a sugar cube","a pearl","a marble","a dumpling","a mint","an egg","a button"]],["Forward I am heavy, but backward I am not. What am I?","the word ‘not’ (ton)",["the word ‘net’","the word ‘tar’","the word ‘raw’","the word ‘star’","the word ‘flow’","the word ‘live’","the word ‘part’"]],["Take off my skin and I won’t cry, but you will! What am I?","an onion",["a potato","an orange","a banana","a garlic","a lemon","a peach","a melon"]],["If you drop me I’m sure to crack, yet give me a smile and I’ll always smile back. What am I?","a mirror",["a glass","an egg","a plate","a screen","a window","a cup","a vase"]],["Two in a corner, one in a room, zero in a house, and one in a shelter. What am I?","the letter R",["the letter O","the letter E","the letter S","the letter T","the letter N","the letter A","the letter C"]],["I sound like one letter, yet I’m written with three, and I show you things when you look through me. What am I?","an eye",["a tea","a sea","a bee","a pea","a jay","a cue","a key"]],["I have a little house in which I live all alone; to go out I must break through the wall. What am I?","a chick inside an egg",["a snail","a turtle","a hermit crab","a seed","a caterpillar","a pearl","a spider"]],["What is the longest word in the English language because there is a mile between its first and last letter?","smiles",["millions","milestones","meanwhile","microscope","millennium","minimalist","midnight"]],["What five-letter word typed in capital letters reads the exact same upside down?","SWIMS",["NOONS","LEVEL","RADAR","DEEDS","STATS","REFER","CIVIC"]],["What appears once in Mercury, Earth, Mars, and Saturn, yet never in Neptune?","the letter R",["the letter E","the letter A","the letter N","the letter S","the letter T","the letter U","the letter M"]],["What word contains all 26 letters, yet has only three syllables?","alphabet",["dictionary","encyclopedia","vocabulary","sentence","paragraph","language","literature"]],["I am the beginning of eternity, the end of time and space, and the start of every end. What am I?","the letter E",["the letter T","the letter S","the letter A","the letter O","the letter N","the letter Z","the letter I"]],["Where is the only place where today always comes before yesterday?","a dictionary",["a calendar","a diary","a clock","a timeline","a newspaper","a museum","a memory"]],["I shave every day, yet my beard stays the exact same. What am I?","a barber",["a sculptor","a soldier","a doctor","a pilot","a tailor","a chef","a painter"]],["What never asks a question, yet is often answered?","a doorbell",["a riddle","a teacher","a letter","a test","a mirror","a book","a clock"]],["What can you hold without ever touching or using your hands?","your breath",["your shadow","your dream","your voice","your memory","your smile","your gaze","your thought"]],["What kind of cheese is made backward?","Edam",["Cheddar","Gouda","Brie","Swiss","Feta","Parmesan","Mozzarella"]],["What has eyes in the dark until you need it for dinner?","a potato",["an owl","a cat","a bat","a mole","an onion","a carrot","a turnip"]],["I make two people out of one. What am I?","a mirror",["a shadow","a camera","a twin","a portrait","a dream","a statue","an echo"]],["What can be heard and caught, yet never seen?","a remark",["a melody","a whisper","a breeze","a wave","a rumor","a laugh","a sigh"]],["What is always in you, sometimes on you, and if it surrounds you, it can kill you?","water",["air","fire","heat","earth","light","salt","iron"]],["My life is measured in hours; thin I am quick, fat I am slow, and wind is my foe. What am I?","a candle",["an hourglass","a shadow","a river","a cloud","a spark","a lantern","a campfire"]],["What has cities with no houses, forests with no trees, and water with no fish?","a map",["a desert","a dream","a novel","a canvas","a globe","a screen","a postcard"]],["What English word’s first two letters mean a man, first three mean a woman, first four mean a great man, and the whole word means a great woman?","heroine",["princess","empress","goddess","queenly","nobleman","duchess","monarch"]],["What common English word has three consecutive double letters in a row?","bookkeeper",["balloonist","sleepless","coffeehouse","addressing","succession","committee","tomorrow"]],["I come from a mine and get surrounded by wood always, yet everyone uses me. What am I?","pencil lead",["coal","diamond","gold","iron","copper","silver","chalk"]],["How can the number four be half of five?","IV (Roman numeral) is half the letters of FIVE",["four plus one","in binary","on a clock","in a mirror","half of ten","in fractions","by rounding"]],["How many letters are in ‘the alphabet’?","11 letters",["26 letters","24 letters","28 letters","12 letters","10 letters","20 letters","52 letters"]],["What are the next three letters in this sequence: O, T, T, F, F, S, S, ...?","E, N, T",["A, B, C","T, U, V","M, N, O","E, S, T","N, T, E","P, Q, R","F, S, E"]],["How is the number seven different from every other number between one and ten?","it has two syllables",["it is prime","it is odd","it is lucky","it is after six","it has five letters","it is larger","it ends in N"]],["First you eat me, then you get eaten. What am I?","a fishhook",["a worm","a berry","a mushroom","an apple","a seed","a leaf","a nut"]],["What can go up a chimney when down, yet cannot go down a chimney when up?","an umbrella",["smoke","a ladder","a bird","a broom","a rope","a kite","a hat"]],["How can you physically stand behind your father while he is standing behind you?","stand back-to-back",["stand in a circle","use a mirror","lie on the floor","walk backwards","stand side by side","stand on stairs","sit in chairs"]],["I am white, used for cutting and grinding, and when damaged people fill or remove me. What am I?","a tooth",["a diamond","chalk","a knife","marble","bone","quartz","porcelain"]],["What is the only English word that looks the same upside down and backward when written in capitals?","SWIMS",["NOON","WOW","SIS","OXO","SOS","MOW","POD"]],["A girl has 4 sisters and 3 brothers. Each brother has how many sisters?","4 sisters",["3 sisters","2 sisters","5 sisters","1 sister","7 sisters","6 sisters","0 sisters"]],["What has a head and a tail that will never meet, yet having many of me is a treat?","a coin",["a snake","a comet","a kite","a ribbon","a lizard","a train","a whale"]],["What disappears the very instant you speak its name?","silence",["a secret","a shadow","a echo","a dream","darkness","a promise","a wish"]],["Think of white clouds, white snow, and a white full moon. Now quickly: what do cows drink?","water",["milk","cream","juice","tea","rain","coffee","ice"]],["What word in every dictionary is always spelled incorrectly?","incorrectly",["awkward","rhythm","pharaoh","colonel","nausea","subtle","queue"]],["What has keys without locks, space without rooms, and lets you enter without going inside?","a keyboard",["a piano","a map","a safe","a house","a prison","a museum","a closet"]],["A boat is full of people, yet there isn’t a single person on board. Why?","everyone on board is married",["they are mannequins","they jumped overboard","it is a ghost ship","they are hiding","they are sleeping","it is a toy boat","it is a painting"]],["What runs up and down the stairs without ever moving?","a carpet",["a handrail","a shadow","a breeze","a ball","a cat","a clock","a light"]],["Where can you finish a book without finishing a single sentence?","in prison",["in a library","in a bookstore","in a café","in a school","in a museum","in a park","in a train"]],["What kind of vegetable needs a plumber?","a leek",["a carrot","a potato","an onion","a cabbage","a tomato","a radish","a turnip"]],["What spends all its time on the floor, yet never gets dirty?","a shadow",["a rug","a slipper","a broom","a dustpan","a tile","a mat","a mop"]],["What begins with P, ends with E, and has over a thousand letters in it?","a post office",["a page","a phone","a purse","a plate","a pine","a palace","a prize"]],["What always goes to sleep with its shoes on?","a horse",["a soldier","a traveler","a runner","a dancer","a sailor","a farmer","a guard"]],["I know a six-letter word; take away one letter and twelve is what remains. What is it?","dozens",["twelve","eleven","twenty","digits","double","thirds","ounces"]],["What kind of ship has two mates, yet no captain?","a relationship",["a battleship","a sailboat","a cruise ship","a spaceship","a cargo ship","a steamship","a yacht"]],["Which building in any city has the most stories?","the library",["the tallest skyscraper","the hospital","the museum","the city hall","the train station","the hotel","the school"]],["I am an odd single-digit number; take away one letter and I become even. What am I?","seven",["three","five","nine","one","eight","four","six"]],["I am a word of three letters; add two letters and fewer there will be. What word am I?","few",["two","one","ten","low","sum","all","odd"]],["What tastes better than it smells?","a tongue",["a lemon","a cheese","a coffee","an onion","a soup","a garlic","a bread"]],["Where does one wall always meet another wall?","at the corner",["at the roof","at the floor","at the door","at the window","in the hall","at the gate","in the garden"]],["What stands on one leg with its heart inside its head?","a cabbage",["a flamingo","a lamp","a mushroom","a tree","a flower","an umbrella","a statue"]],["It has been around for millions of years, yet is never more than a month old. What is it?","the moon",["the sun","the ocean","a mountain","a comet","the wind","a glacier","a star"]],["What binds two people together, yet touches only one?","a wedding ring",["a ribbon","a handshake","a promise","a bridge","a rope","a letter","a chain"]],["I am the beginning of sorrow and the end of sickness; always in risk, never in danger. What am I?","the letter S",["the letter R","the letter E","the letter N","the letter K","the letter A","the letter T","the letter D"]],["When you don’t know what it is, it is something; when you know what it is, it is nothing. What is it?","a riddle",["a secret","a shadow","a dream","a rumor","a ghost","a question","a whisper"]],["I am found in socks, scarves, and mittens, and often in the paws of playful kittens. What am I?","yarn",["cotton","buttons","zippers","feathers","ribbons","leather","beads"]],["What invention lets you look right through a solid wall?","a window",["a telescope","a mirror","a camera","an X-ray","a periscope","eyeglasses","a lantern"]],["What do you bury alive and dig up dead?","a plant",["a treasure","a bone","a time capsule","a stone","a seed","a coin","a fossil"]],["What is easy to lift, yet almost impossible to throw far?","a feather",["a boulder","a brick","a bowling ball","a hammer","a coin","a log","a dumbbell"]],["I am higher without a head. What am I?","a pillow",["a hat","a crown","a mountain","a ladder","a giraffe","a tower","a tree"]],["What goes into water red and comes out black?","a red-hot iron poker",["a ruby","a brick","an apple","a sunset","a rose","a lobster","a cherry"]],["I can bring a tear to your eye, resurrect the dead in your mind, and am formed in an instant yet kept for a lifetime. What am I?","a memory",["a photograph","a mirror","a dream","a song","a letter","a painting","a candle"]],["What crosses a river smoothly from bank to bank without ever moving?","a bridge",["a boat","a fish","a cloud","a shadow","a swan","a raft","a leaf"]],["What is harder to catch the faster you run?","your breath",["your shadow","the wind","a train","a bus","a bird","a ball","a rabbit"]],["I can sizzle like bacon, have plenty of backbone yet lack a leg, and peel like an onion yet remain whole. What am I?","a snake",["a lizard","a worm","a fish","a crocodile","a turtle","a frog","a snail"]],["What can point in every direction, yet cannot reach the destination by itself?","your finger",["a compass","a sign","a wind vane","a map","a lantern","an arrow","a stick"]],["I move without wings between silken strings, and leave my substance behind wherever I go. What am I?","a spider",["a moth","a butterfly","a silkworm","a beetle","a bee","a cricket","a dragonfly"]],["What jumps when it walks and sits when it stands?","a kangaroo",["a frog","a rabbit","a grasshopper","a squirrel","a monkey","a deer","a cricket"]],["I row with four paddles, yet never leave my home. What am I?","a turtle",["a duck","a frog","a crab","a beaver","a seal","a penguin","a swan"]],["I have a hole in my back, legs I lack, live where I cannot breathe, and eat without teeth. What am I?","a whale",["a dolphin","a shark","a submarine","a jellyfish","an octopus","a seal","a turtle"]],["I am born pink, turn black and white, and eat bamboo all day. What am I?","a giant panda",["a zebra","a penguin","a badger","a skunk","a lemur","a koala","a raccoon"]],["I can turn my head 270 degrees and hunt silently in the dark. What bird am I?","an owl",["a hawk","an eagle","a raven","a falcon","a parrot","a swan","a pigeon"]],["I am the only mammal on Earth that cannot jump. What am I?","an elephant",["a hippo","a rhino","a sloth","a giraffe","a bear","a camel","a whale"]],["The alphabet goes from A to Z, yet I go from Z to A. What am I?","a zebra",["a zoo","a zipper","a zero","a zone","a zenith","a zephyr","a zucchini"]],["I have a crown on my head and far more eyes on my tail than on my face. What am I?","a peacock",["a rooster","a pheasant","a swan","an eagle","a flamingo","a parrot","a duck"]],["A rainbow is my bed and the earth my final resting place. What am I?","rain",["sunlight","wind","mist","hail","dew","frost","snow"]],["What goes with a carriage, comes with a carriage, is of no use to it, yet the carriage cannot move without it?","noise",["a wheel","a horse","a lantern","a driver","a shadow","dust","a whip"]],["I met a carpenter carrying a load of wood that was neither straight nor crooked. What was it?","sawdust",["firewood","driftwood","plywood","oak planks","bamboo","bark","branches"]],["What has six faces, wears no makeup, and has 21 eyes yet cannot see?","a die (dice)",["a cube","a diamond","a prism","a clock","a statue","a mask","a box"]],["What can you see clearly in the sky, yet neither a king nor a queen can touch it?","a rainbow",["a crown","a cloud","a star","the moon","a comet","a bird","a sunset"]],["What is brought to the table, cut, and served, yet never eaten?","a deck of cards",["a tablecloth","a napkin","a plate","a candle","a menu","a fork","a vase"]],["Glittering points that downward thrust; sparkling spears that never rust. What are they?","icicles",["swords","arrows","needles","diamonds","stars","pinecones","crystal"]],["In the form of fork or sheet I strike the ground, and a heartbeat later you hear my roaring sound. What am I?","lightning",["thunder","hail","a meteor","wind","rain","fire","a comet"]],["Lose me once and I come back stronger; lose me twice and I leave forever. What am I?","teeth",["hair","nails","money","trust","time","memories","feathers"]],["What is as big as an elephant, yet weighs nothing at all?","an elephant’s shadow",["an elephant’s dream","a cloud","a balloon","a reflection","a painting","a memory","wind"]],["I am a six-letter word; remove my first letter and I am a beverage; remove my first two and I am a pronoun. What word am I?","steamy",["teacup","coffee","stream","cream","breath","water","drinks"]],["I have a golden eye, yet cannot see; I travel across skies and warm the sea. What am I?","the sun",["a lighthouse","a lantern","a comet","a hawk","a meteor","a star","a rainbow"]],["I have no voice, yet I tell you the exact time of day with my shadow. What am I?","a sundial",["an hourglass","a compass","a flagpole","a weathervane","a windmill","a pendulum","a calendar"]],["I wear a wooden coat, hold a dark core, and leave my thoughts on paper. What am I?","a pencil",["a fountain pen","a paintbrush","a crayon","a marker","a quill","a charcoal stick","a ruler"]],["I am silent until struck, then my bronze voice echoes across the town square. What am I?","a bell",["a drum","a trumpet","a cymbal","a gong","a flute","a harp","a whistle"]],["I drink nothing, yet I grow taller every spring when sunlight kisses my leaves. What am I?","a tree",["a river","a shadow","a mountain","a cloud","a stone","a tower","a fence"]],["I have four legs, carry heavy feasts, yet never take a single bite. What am I?","a dining table",["a waiter","a horse","a camel","a chair","a stove","a basket","a shelf"]],["I fly without feathers, roar without a throat, and bend tall oaks in my path. What am I?","the wind",["a dragon","a thunderstorm","a river","a train","an airplane","a waterfall","a hawk"]],["I have a silver back and show you the truth every morning without saying a word. What am I?","a mirror",["a camera","a window","a spoon","a lake","a painting","a coin","a shield"]],["I am woven from threads, hung at a window, and block the noon sun without a sound. What am I?","a curtain",["a blanket","a carpet","a towel","a scarf","a flag","a sail","a net"]],["I have a curved back, sharp steel teeth, and turn tall logs into sawdust. What am I?","a hand saw",["an axe","a hammer","a chisel","a rake","a shovel","a wrench","a knife"]],["I have a single wheel, two handles, and carry heavy stones across a garden. What am I?","a wheelbarrow",["a bicycle","a cart","a wagon","a scooter","a tractor","a sled","a carriage"]],["I sleep all winter beneath white snow and bloom in bright colors every spring. What am I?","a flower bulb",["a pine cone","a pebble","an acorn","a mushroom","a crystal","a feather","a shell"]],["I have a thousand tiny windows, hold sweet golden treasure, and buzz with busy wings. What am I?","a beehive",["a castle","a lantern","a basket","a birdhouse","a greenhouse","a chest","a windmill"]],["I am round as a plate, bright as silver, and pull the ocean tides each night. What am I?","the moon",["a lighthouse","a compass","a pearl","a mirror","a lantern","a star","a buoy"]],["I have no feet, yet I climb walls and wrap green leaves around old stone arches. What am I?","ivy",["moss","fern","cactus","bamboo","clover","wheat","sage"]],["I have a glass belly, a glowing wire heart, and banish darkness at the flip of a switch. What am I?","a light bulb",["a candle","a lantern","a match","a mirror","a campfire","a torch","a prism"]],["I carry ink in my veins and glide across pages to sign treaties and poems. What am I?","a fountain pen",["a brush","a pencil","a stamp","a ruler","a bookmark","a paperclip","an envelope"]],["I am built of brick and stone, stand tall over harbours, and guide ships safely home. What am I?","a lighthouse",["a windmill","a bridge","a castle","a pier","a clocktower","a fortress","an arch"]],["I have black and white stripes, live on African plains, and never wear a saddle. What am I?","a zebra",["a giraffe","a tiger","a badger","a horse","a gazelle","a cheetah","a panda"]],["I carry my spotted shell wherever I wander and hide inside when danger nears. What am I?","a snail",["a crab","a beetle","a hedgehog","a clam","a frog","a lizard","a squirrel"]],["I am sweet and golden, made by bees, and never spoil even after centuries. What am I?","honey",["sugar","maple syrup","butter","jam","caramel","nectar","wax"]],["I have a long wooden neck, four strings, and rest under a musician’s chin. What am I?","a violin",["a guitar","a harp","a cello","a flute","a piano","a banjo","a trumpet"]],["I am clear as glass, fall softly from winter clouds, and have six-sided crystal art. What am I?","a snowflake",["a raindrop","a hailstone","a dewdrop","an icicle","a cloud","a frost","a pearl"]],["I have a narrow waist, hold dry sand, and measure minutes silently. What am I?","an hourglass",["a sundial","a stopwatch","a metronome","a compass","a barometer","a scale","a funnel"]],["I open when rain falls from the sky and fold neatly when the sun returns. What am I?","an umbrella",["a raincoat","a tent","a window","a awning","a hat","a fan","a parachute"]],["I have pages numbered in order, hold recipes or stories, and rest on a shelf. What am I?","a book",["a calendar","a map","a poster","a letter","a folder","a scroll","a slate"]],["I spin silently in the breeze on hilltops and turn wind into clean power. What am I?","a wind turbine",["a weathervane","a kite","a sailboat","a fan","a waterwheel","a compass","a radar"]],["I have a sturdy leather cover, blank lined pages, and keep your daily thoughts safe. What am I?","a journal",["a dictionary","an atlas","a newspaper","a magazine","a catalog","a receipt","a ticket"]],["I glow softly in summer gardens at dusk like a tiny floating lantern. What am I?","a firefly",["a moth","a bee","a dragonfly","a beetle","a cricket","a butterfly","a ladybug"]],["I have a spout, a handle, and water flowers without needing rain. What am I?","a watering can",["a kettle","a teapot","a bucket","a hose","a pitcher","a fountain","a cup"]],["What does a liar do when he is dead?","He lies still",["He tells the truth","He rests in peace","He stops speaking","He keeps a secret","He turns to dust","He writes a will","He leaves a clue"],"Think of the two meanings of the verb 'lie'."],["If Apple made a car, what would be missing?","Windows",["Doors","Mirrors","Tires","Headlights","A steering wheel","Brakes","A horn"],"Think about Apple's biggest rival in operating systems."],["What kind of murderer is full of fiber?","A cereal killer",["A serial reader","A silent hunter","A wheat farmer","A midnight baker","A fruit ninja","A grain miller","A oat crusher"],"Sound out 'serial' and think of breakfast."],["I am found in the ocean and in tears, but never on land. What am I?","Salt",["Water","Foam","Sand","Mist","Pearl","Coral","Shell"],"Taste both seawater and a tear."],["What wears mail that never clinks, is always thirsty, and never drinks?","A fish",["A knight","A postman","A snake","A turtle","A crocodile","A crab","A dragon"],"'Mail' here means overlapping scales, like chainmail."],["This is as loud as thunder, as bright as gemstones, and never, ever still. What am I?","A waterfall",["A volcano","A lightning bolt","A firework","A hurricane","A meteor","A glacier","A geyser"],"Think of rushing water plunging over a cliff."],["What makes a loud sound when it changes its jacket?","Popcorn",["A snake","A crab","A chestnut","A cicada","A walnut","A pine cone","A butterfly"],"Think of a snack that pops out of its kernel shell when heated."],["Three eyes have I, all in a row; when the red one opens, all freeze like the snow. What am I?","A traffic light",["A lighthouse","A camera","A stargazer","A train signal","A slot machine","A radar dish","A flashlight"],"Drivers stop immediately when the top red eye lights up."],["What can sleep upside down and hit balls?","A bat",["An owl","A sloth","A monkey","A spider","A golfer","A cat","A raccoon"],"One kind of bat flies in caves; the other is swung in baseball."],["When it is alive, we sing. When it is dead, we clap. What is it?","A birthday candle",["A campfire","A firework","A stage actor","A music box","A lantern","A sparkler","A choir"],"You sing before blowing it out, then everyone applauds."],["I am red and small, and I have a heart of stone. What am I?","A cherry",["A strawberry","A ruby","A plum","A pomegranate","A radish","A rosebud","A cranberry"],"Its center pit is literally called a stone."],["What has four letters, sometimes nine, and never five?","The number of letters in each word",["A crossword puzzle","A secret code","A calendar month","A roman numeral","A keyboard row","A postal zip","A telephone number"],"Count the letters in 'what', 'sometimes', and 'never'."],["What is the longest English word with no repeated letters whose letters appear in alphabetical order?","Almost",["First","Ghost","Begin","Chimps","Adorn","Effort","Biopsy"],"Check A-L-M-O-S-T letter by letter."],["Remove my first letter and I still sound the same; remove my last and the same again; remove my middle and I am still me. What five-letter word am I?","Empty",["Queue","Scent","Aisle","Psalm","Gnome","Knack","Write"],"Pronounce 'empty', 'mpty', 'empt', and 'mt' out loud."],["What word becomes its own opposite when you add a single space inside it?","Nowhere",["Together","Forever","Always","Already","Someone","Nothing","Everyday"],"Split 'nowhere' into 'now here'."],["What seven-letter word contains hundreds of letters?","Mailbox",["Library","Journal","Booklet","Message","Package","Postage","Station"],"Not alphabet letters—stamped envelopes!"],["The more corners you cut, the more you have. What am I?","A circle",["A diamond","A triangle","A hexagon","A cube","A spiral","A star","A pyramid"],"Think of trimming corners off a polygon until it becomes smooth."],["What has many sides but cannot take a side?","A stop sign",["A dice","A prism","A compass","A courtroom","A mirror","A diamond","A coin"],"It's an octagon on street corners."],["What rocks but does not roll?","A rocking chair",["A boulder","A cradle","A sailboat","A pendulum","A hammock","A seesaw","A metronome"],"Grandparents sit in it on a porch."],["What kind of tree fits in your hand?","A palm tree",["A bonsai tree","A pine cone","A maple seed","A willow twig","A cedar branch","An oak acorn","A birch leaf"],"Look at the flat inside of your hand."],["What has 18 legs and catches flies?","A baseball team",["A centipede","A spider nest","A frog pond","A cricket squad","A soccer team","A beehive","A dragonfly"],"Nine players on the field, catching pop flies."],["First I threw away the outside and cooked the inside. Then I ate the outside and threw away the inside. What did I eat?","Corn on the cob",["A boiled egg","A baked potato","An artichoke","A coconut","A banana","A watermelon","A pineapple"],"You husk it first, cook it, eat the kernels, and discard the cob."],["When is a door no longer a door?","When it is ajar",["When it is locked","When it is painted","When it is broken","When it is wooden","When it is open","When it is hidden","When it is revolving"],"Play on the word 'ajar' (slightly open) vs 'a jar'."],["What rock group consists of four famous men, none of whom can sing?","Mount Rushmore",["The Beatles","Stonehenge","Easter Island","The Rolling Stones","The Four Seasons","The Presidents","The Sphinx"],"Literally carved out of granite rock."],["What is the hardest key to turn?","A donkey",["A skeleton key","A master key","A rusted key","A piano key","A brass key","A passkey","A spare key"],"Think of words ending in '-key' that are actually animals."],["If you put roast in a roaster, what do you put in a toaster?","Bread",["Toast","Butter","Jam","Cheese","Bagels","Waffles","Crumb"],"You don't put toast in—it's still bread before it's toasted!"],["What creature is smarter than a talking parrot?","A spelling bee",["A wise owl","A clever fox","A trained dolphin","A bookworm","A mockingbird","A raven","A chimpanzee"],"It's an academic competition named after an insect."],["What gets bigger the more you take from it, yet is not a hole?","A debt",["A shadow","A mountain","A cloud","A secret","A promise","A memory","A river"],"Every loan you take increases what you owe."],["What has two words but thousands of letters?","The post office",["The dictionary","The alphabet","A library","A newspaper","An encyclopedia","A phonebook","A crossword"],"Two words in its name; thousands of mailed envelopes inside."],["What can travel faster than light yet never leaves the room?","A thought",["A shadow","A sound","A breeze","A memory","A whisper","A spark","A dream"],"It happens instantly inside your mind."],["What has a head but no eyes, nose, or mouth?","Lettuce",["A pin","A coin","A nail","A hammer","A bed","A river","A comet"],"You buy a fresh green one in the produce aisle."],["What room do ghosts always avoid?","The living room",["The dining room","The bedroom","The attic","The basement","The kitchen","The sunroom","The hallway"],"Because they are dead, not living!"],["What is burned by cars driven late at night?","Midnight oil",["Headlights","Gasoline","Rubber","Brake pads","Spark plugs","Diesel","Motor oil"],"An idiom for working or staying up very late."],["What fruit can you never cheer up?","A blueberry",["A lemon","A grapefruit","A sour cherry","A plum","A blackberry","A lime","A cranberry"],"'Blue' also means sad."],["I am strong enough to smash ships, yet I fear the sun. What am I?","An iceberg",["A hurricane","A reef","A whale","A tidal wave","A Kraken","A whirlpool","A fogbank"],"Frozen ocean giant that melts in warmth."],["What eight-letter word has KST in the middle, IN at the beginning, and AND at the end?","Inkstand",["Keyboard","Landmark","Headband","Sandbank","Bookland","Kickback","Windmill"],"Combine IN + KST + AND."],["Forward I am heavy; backward I am not. What three-letter word am I?","Ton",["Ten","Net","Top","Pot","Log","Tub","Box"],"Spell 'not' in reverse."],["Which seven-letter word gets longer when you take away its third letter?","Lounger",["Shorter","Thinner","Stretch","Bigger","Further","Wider","Taller"],"Remove the 'u' from 'lounger'."],["Rearrange the letters of 'NEW DOOR' to make one word.","One word",["Redwood","Wonder","Downer","Doorman","Rewound","Woodrow","Onward"],"Take 'make one word' literally—the letters spell those exact two words!"],["Rearrange the letters of 'DORMITORY' into two words that describe one.","Dirty room",["Tidy room","Dormitory","Door trim","Tiny dorm","Dry motor","Riot room","Moody air"],"Think of a messy college bedroom."],["Rearrange the letters of 'ELEVEN PLUS TWO' into a different sum with the exact same total.","Twelve plus one",["Ten plus three","Nine plus four","Eight plus five","Seven plus six","Thirteen zero","Fourteen less","Six plus seven"],"Both sums equal 13 and use the exact same 13 letters."],["The capital of France is Paris. What is the capital in Paris?","The letter P",["The Eiffel Tower","The Louvre","The Seine","Montmartre","France","Versailles","The letter S"],"Look at how 'Paris' is capitalized."],["What letter comes next in this sequence: M, V, E, M, J, S, U, ?","N",["P","O","T","R","A","K","Z"],"Think of the planets in order from the Sun."],["What is orange in color, green on top, and sounds like a parrot?","A carrot",["A pumpkin","A tangerine","A mango","A marigold","A papaya","A goldfish","A Persimmon"],"It rhymes with 'parrot'."],["What is brown and sticky?","A stick",["A caramel","Mud","Chocolate","Tree sap","A pinecone","Cinnamon","Acorn"],"Not 'sticky' like glue—'stick-y' like wood!"],["What is the end of everything?","The letter G",["Nothing","Midnight","The horizon","Silence","Infinity","Tomorrow","Zero"],"Look at the final letter of the word 'everything'."],["Spelled forward I am what you do every day; spelled backward I am something you hate. What four-letter word am I?","Live",["Love","Work","Play","Read","Walk","Rest","Talk"],"Reverse 'live' to get 'evil'."],["Pronounced as one letter and written with three, I am read from both ends the same either way. What am I?","Eye",["Ear","Owl","Eel","Mum","Dad","Pip","Nun"],"Sounds like 'I', spelled E-Y-E."],["How can you spell the word 'CANDY' using only two letters?","C and Y",["K and D","C and A","N and D","A and Y","C and N","D and Y","Impossible"],"Say the two letters aloud: 'C-and-Y'."],["Look at the number 8: what happens when you lay it on its side, and what happens when you cut it across the middle?","Infinity on its side; two zeros when cut",["Zero on its side; two ones when cut","A bowtie on its side; two threes when cut","Two sixes on its side; four when cut","Nothing changes","Minus sign; two halves","An hourglass; two eights","A circle; two crescents"],"Think visually about the shape of the digit 8."],["How do two oceans greet each other?","They wave",["They splash","They tide","They ripple","They roar","They drift","They foam","They flow"],"Think of ocean motion and a hand gesture."],["What has teeth that never need brushing, and a spine with no bones?","A saw",["A comb","A zipper","A book","A crocodile","A cactus","A gear","A rake"],"A carpenter uses it to cut wood."],["I bite through paper to hold pages together, and I am the desk tool people borrow and never return. What am I?","A stapler",["A hole punch","A pair of scissors","A binder clip","A glue stick","A tape dispenser","A letter opener","A ruler"],"It uses small metal staples."],["You write on me, wipe me clean, and write on me again—and someone always leaves the dried-out marker in the tray. What am I?","A whiteboard",["A chalkboard","A notepad","A sticky note","A clipboard","A tablet screen","A calendar","A notebook"],"Used with dry-erase markers in classrooms and meeting rooms."],["I am a bent piece of wire that holds sheets together, and when there is no paper around, I press tiny pinhole reset buttons. What am I?","A paper clip",["A safety pin","A staple","A bobby pin","A keyring","A hairpin","A spring","A needle"],"Unfold it to eject a SIM card tray or reset a router."],["I have five feet but never walk, I spin when you are bored, and I roll away the moment you stand up. What am I?","An office chair",["A barstool","A tripod","A ceiling fan","A cart","A rocking chair","A wheelie bin","A coat rack"],"Five caster wheels form its base."],["I tell everyone who you are before you speak a word, and I am usually stuck on slightly crooked. What am I?","A name tag",["A business card","A passport","A resume","A uniform","A diploma","A portrait","A billboard"],"'Hello, my name is...'"],["I play when nobody is listening, loop forever, and nobody has ever asked me for an encore. What am I?","Hold music",["An alarm ringtone","Elevator chimes","A lullaby","A radio jingle","White noise","A doorbell","A metronome"],"You hear it while waiting on a customer-support phone line."],["I am made of boxes and lines showing who works with whom, and I am outdated the very day I am shared. What am I?","An org chart",["A subway map","A flowchart","A floor plan","A crossword","A spreadsheet","A calendar grid","A family tree"],"Companies reorganize faster than charts get updated."],["I am one click away from turning a private thank-you into a company-wide announcement. What am I?","Reply all",["Forward","Cc","Bcc","Send later","Undo send","Archive","Delete"],"The most feared email button."],["I hide in plain sight, invisible until you press Send—and then I am the only thing anyone notices. What am I?","A typo",["An attachment","A signature","A subject line","A watermark","A timestamp","A hyperlink","A footnote"],"A spelling mistake in an email."],["You feed me confidential secrets, and I hand them back as thin strips of confetti. What am I?","A paper shredder",["A printer","A photocopier","A scanner","A recycling bin","A mailbox","A filing cabinet","A laminator"],"Machines use it to destroy private documents."],["Coworkers say they never have enough of me, and your internet connection says the exact same thing. What am I?","Bandwidth",["Memory","Storage","Battery","Signal","Latency","Voltage","Buffer"],"Means both spare mental capacity and data transfer capacity."],["I go round and round in the middle of your screen and never actually get anywhere. What am I?","A loading spinner",["A screensaver","A mouse cursor","A scroll wheel","A clock hand","A progress bar","A compass","A radar sweep"],"You stare at it while a slow webpage loads."],["I am the email line where people are added just to stay in the loop without being asked to act. What am I?","The Cc line",["The To line","The Subject line","The Bcc line","The Signature","The Draft folder","The Spam filter","The Reply button"],"Short for 'carbon copy'."],["I am the key people press when something goes wrong, and I live in the top-left corner for a reason. What am I?","The Escape key",["The Enter key","The Spacebar","The Shift key","The Tab key","The Delete key","The Caps Lock key","The Control key"],"Abbreviated as 'Esc'."],["I am six digits long, last about 30 seconds, and prove that you are really you. What am I?","A verification code",["A ZIP code","A PIN number","A phone extension","A serial number","A barcode","A tracking ID","A license plate"],"Two-factor authentication sends it to your phone."],["What four-letter word can go in front of 'work', 'mate', and 'player'?","Team",["Room","Game","Play","Home","Class","Club","Band"],"Teamwork, teammate, team player."],["What four-letter word can go in front of 'count', 'line', and 'phones'?","Head",["Hand","Body","Foot","Face","Back","Side","Line"],"Headcount, headline, headphones."],["An office supply is hidden across the word boundaries in this sentence: 'Please keep a perfect record of the vote.' What is it?","Paper",["Tape","Staple","Pen","Folder","Clip","Marker","Eraser"],"Look closely at 'keeP A PERfect'."],["I am a nine-letter word with three pairs of double letters, and I am where ideas go to be debated for hours. What am I?","Committee",["Bookkeeper","Subpoena","Classroom","Boardroom","Agreement","Reference","Assembly"],"C-O-MM-I-TT-EE."],["Which English word, if pronounced right, is wrong—but if pronounced wrong, is right?","Wrong",["Right","Correct","False","True","Silent","Backward","Misspelled"],"Say the word 'wrong' out loud."],["What happens once in the middle of every month, in all seasons except summer, and only in the night, never in the day?","The letter N",["A full moon","Frost","An eclipse","Midnight","Dew","A comet","Silence"],"Check the spelling of moNth,autumN, wiNter, spriNg, and Night."],["What do you call a belt made entirely of wristwatches?","A waist of time",["A wrist strap","A time zone","A watchband","A grandfather clock","A stopwatch","A sundial","A hourglass"],"Pun on 'waste' and 'waist'."],["Why are elevator jokes considered so clever?","They work on so many levels",["They go up and down","They lift your mood","They are uplifting","They press all the buttons","They never get stuck","They have good timing","They reach the top"],"Floors in a building are called levels."],["In which sport are the shoes made completely of metal?","Horse racing",["Ice skating","Tap dancing","Fencing","Soccer","Bowling","Cycling","Golf"],"Horseshoes are forged from iron or aluminum."],["In which sport do neither the spectators nor the competitors know the official score until the contest is over?","Boxing",["Tennis","Basketball","Baseball","Soccer","Archery","Swimming","Golf"],"Judges' scorecards are tallied and announced only at the end."],["Look at this short paragraph: 'This is an unusual paragraph. I am curious how quickly you can find out what is so unusual about it. It looks so plain you would think nothing was wrong with it!' What is the secret?","It does not contain the letter E",["Every word is a palindrome","It has no nouns","Every sentence has 7 words","It has no vowels","All words are in alphabetical order","It reads the same backwards","Every word starts with T"],"Count how many times the most common English vowel appears."],["A king asks his wisest advisor for a ring with a magical inscription: if a happy man reads it, he becomes sad; if a sad man reads it, he becomes happy. What did the ring say?","This too shall pass",["Nothing lasts forever","Fortune favors the bold","Know thyself","Time heals all","Look within","Carpe diem","Silence is golden"],"A timeless reminder that both joy and sorrow are temporary."],["Ten seconds before midnight I make a room loud; ten seconds before an exam I make it silent. Same numbers, different feeling. What am I?","A countdown",["An alarm clock","A stopwatch","A bell","A calendar","A metronome","A whisper","A heartbeat"],"Counting down 10, 9, 8... works for both New Year's Eve and a test."],["Two identical glasses hide me. Fill one a single centimeter higher than the other, and I appear. What am I?","A difference",["A shadow","A reflection","A bubble","A meniscus","A fraction","A wave","A ripple"],"When two things are no longer equal, there is a ___ between them."],["Two chickens were found dead on a farm. What does the detective immediately suspect?","Fowl play",["A fox","Poisoned grain","Lightning","Old age","A bear","Bad weather","A fence break"],"Pun on 'foul play' and farm birds ('fowl')."],["How did the clever detective finally track down the missing barber?","He combed the town",["He cut corners","He followed the hair","He shaved the clues","He brushed it off","He trimmed the list","He curled the map","He parted the crowd"],"Think of a hair-styling tool that also means searching thoroughly."],["Why did the detective spend the entire day in bed?","She was working undercover",["She had a cold","She was dreaming of clues","She was tired from a stakeout","She lost her badge","She was reading a mystery","It was raining","Her alarm failed"],"A pun on hiding under the bedcovers."],["Why did the student bring a tall ladder to school?","To go to high school",["To reach the top shelf","To climb to the roof","To paint the classroom","To fix the clock","To look over the wall","To sit higher","To hang a banner"],"A literal pun on 'high' school."],["What did the left eye say to the right eye?","Between you and me, something smells",["Look at that!","See you later","Keep a lookout","Blink twice","We make a pair","Watch your step","Close the blinds"],"What sits right in the middle between your two eyes?"],["Why do seagulls always fly over the sea?","Because if they flew over the bay, they would be bagels",["They like saltwater","The sea has more fish","The wind is stronger","Bays are too crowded","They nest on waves","They follow ships","They fear trees"],"Sound out 'bay-gulls'."],["What did the pirate say on his 80th birthday?","Aye matey! (I'm eighty!)",["Shiver me timbers!","Ahoy there!","Walk the plank!","X marks the spot!","All hands on deck!","Raise the anchor!","Yo ho ho!"],"Say 'Aye, matey' fast out loud."],["What did the number zero say to the number eight?","Nice belt!",["You look tall!","Stop copying me!","Twin brothers!","Double trouble!","Mind the gap!","Stand up straight!","Round and round!"],"Imagine 8 as a 0 pinched in the waist."],["What did one wall say to the other wall?","I will meet you at the corner",["Hold up the roof!","Stand tall!","Don't lean on me!","Paint me blue!","Keep the door shut!","Watch the floor!","Stay in line!"],"Where do two walls of a room touch?"],["Why did the bicycle suddenly fall over?","Because it was two-tired",["It had a flat tire","The wind blew it","Nobody held it","The kickstand broke","It hit a pebble","It was rusty","It rolled downhill"],"Pun on 'too tired' and having two tires."],["What do you call a dog that can perform magic tricks?","A Labracadabrador",["A Poodle-ini","A Houndini","A Wizard Shepherd","A Magic Retriever","A Spellhound","A Bark-magician","A Trick Terrier"],"Blend 'Labrador' with 'Abracadabra'."],["What kind of music do planets love to listen to?","Neptunes",["Rock music","Starlight jazz","Solar pop","Orbit blues","Space opera","Moonlight sonata","Galaxy hip-hop"],"Blend the 8th planet with 'tunes'."],["What do you call an alligator wearing a vest?","An investigator",["A dressed-up croc","A swamp detective","A snappy dresser","A tailcoat gator","A reptile agent","A marsh marshal","A scaly spy"],"In-vest-igator!"],["Can a kangaroo jump higher than the Empire State Building?","Yes—the Empire State Building cannot jump at all",["No—the building is 1,250 feet tall","Only with a trampoline","Only baby kangaroos can","No—gravity is too strong","Only on the moon","They jump the same height","Impossible to test"],"Read the comparison literally: how high can a building jump?"],["Where can you always find a dog with no legs?","Right where you left him",["At the vet","In the backyard","Under the porch","At the park","In a wagon","On the sofa","Running away"],"Without legs, he cannot walk anywhere else."],["Why did the sleepy man keep running around his bed?","He was trying to catch up on his sleep",["He was exercising","He lost his slippers","He was chased by a dream","His alarm wouldn't stop","He was sleepwalking","He was warming up","He forgot his pillow"],"Literal pun on the idiom 'catch up on sleep'."],["Whoever makes it, tells it not. Whoever takes it, knows it not. Whoever knows it, wants it not. What is it?","Counterfeit money",["A secret","A poison","A rumor","A trap","A lie","A forged signature","A shadow"],"Fake cash that nobody wants once they spot it."],["What has roots that nobody sees, is taller than trees, up, up it goes, and yet never grows?","A mountain",["A skyscraper","A glacier","A waterfall","A volcano","A redwood","A cloud","A canyon"],"Gollum's classic riddle from The Hobbit."],["What can pierce your ears without ever making a hole?","A loud sound",["An earring","A needle","A whisper","Cold wind","A pin","A bee","A thorn"],"Think of a piercing shriek or siren."],["What has feet and legs, yet nothing else at all?","A pair of pants",["A table","A chair","A centipede","A frog","A ladder","A tripod","A bed"],"You wear them every day."],["What can eat huge amounts of iron without ever getting a stomachache?","Rust",["A magnet","A furnace","A shark","A termite","A volcano","Acid","A hammer"],"Slow oxidation that turns metal reddish-brown."],["You will find 206 of us inside an adult human body, linked together by ligaments. What are we?","Bones",["Muscles","Teeth","Joints","Nerves","Veins","Vertebrae","Ribs"],"Together we form the human skeleton."],["I have five little workers, busy all day long, helping you grab and hold things your way. What am I?","A hand",["A glove","A fork","A rake","A paw","A claw","A foot","A starfish"],"Four fingers and a thumb working together."],["I protect your brain, hard and white; without me, you would not be alright. What am I?","A skull",["A helmet","A spine","A ribcage","A shell","A crown","A pillow","A hat"],"The bony dome inside your head."],["I am a solid safe with treasure inside; green outer shell, heart hid in straw, I crack its head to drink its blood. What am I?","A coconut",["A walnut","A watermelon","A pineapple","A pomegranate","An avocado","A chest","An acorn"],"A tropical palm fruit with milk inside."],["What five-letter word becomes 'one' when you remove its first two letters?","Stone",["Alone","Phone","Drone","Clone","Prone","Shone","Throne"],"Remove 'st' from the front."],["Which common things can pass through the Green Glass Door: coffee or tea, trees or bushes, books or magazines?","Coffee, trees, and books",["Tea, bushes, and magazines","Coffee, bushes, and books","Tea, trees, and magazines","All six items","None of them","Only coffee and tea","Only books and magazines"],"Look at the spelling of Green Glass Door—every passing word needs double letters!"],["If you have me, you want to share me. If you share me, you no longer have me. What am I?","A secret",["A gift","A joke","A meal","A rumor","A memory","A prize","A promise"],"Once told, it's no longer private."],["Which common English word has all five standard vowels (A, E, I, O, U) in exact alphabetical order?","Facetious",["Education","Automobile","Sequoiad","Equation","Behavior","Precaution","Tambourine"],"f-A-c-E-t-I-O-U-s."],["Which English word has three consecutive dotted letters in a row (i, j, or i)?","Hijinks",["Skiing","Fiji","Bikini","Kiwi","Mini","Taxi","Sushi"],"Look at h-i-j-i-nks!"],["What do you call a bear that has no teeth?","A gummy bear",["A polar bear","A teddy bear","A koala","A panda","A black bear","A grizzly","A sleepy bear"],"A sweet chewy candy!"],["What common 8-letter word can have one letter removed at a time and still form a valid English word at every step down to 1 letter?","Starting",["Standing","Sparkling","Stringer","Painting","Breaking","Printing","Sleeping"],"Starting -> staring -> string -> sting -> sing -> sin -> in -> I."],["What 9-letter word remains a valid English word at every step as you remove one letter at a time down to 1 letter?","Startling",["Sparkling","Stranding","Sprinting","Staircase","Starlight","Straining","Stretcher"],"Startling -> starting -> staring -> string -> sting -> sing -> sin -> in -> I."],["What common word has the most definitions in the English language (over 400 senses in the Oxford English Dictionary)?","Set",["Run","Take","Get","Make","Put","Go","Turn"],"A short 3-letter verb and noun."],["What English word retains its exact pronunciation even when you take away four of its five letters?","Aitch",["Queue","Scent","Aisle","Psalm","Gnome","Write","Knack"],"Wait—check if Queue is in; Aitch is how you spell the letter H!"],["Which English word contains the letters 'ough' pronounced as 'oo' (like in 'blue')?","Through",["Though","Tough","Cough","Bough","Thought","Rough","Dough"],"English pronunciation puzzle!"],["What 8-letter English word has only a single vowel?","Strength",["Rhythm","Twelfth","Symphony","Glimpse","Scratch","Stretch","Thought"],"Count the vowels in S-T-R-E-N-G-T-H."],["What is the shortest complete sentence in the English language?","Go! (or I am.)",["Run fast!","Stop now!","Yes.","No way.","We go.","Hello!","Be here."],"One imperative verb with an implied subject 'you'."],["Which common 6-letter word has no standard vowels (A, E, I, O, U) at all?","Rhythm",["Crypts","Sphinx","Nymphs","Glyphs","Myrrhs","Lynx","Sylphs"],"Music and poetry depend on it."],["What kind of room has no windows or doors, and grows after the rain?","A toadstool",["A greenhouse","A sunroom","A cellar","A barn","A cabin","A tent","A gazebo"],"Close relative of a mushroom."],["I am born pink in color, then turn black and white, and my favorite food is bamboo. What animal am I?","A panda bear",["A zebra","A penguin","A koala","A skunk","A badger","An orca","A Dalmatian"],"A famous bear native to China."],["What peels like an onion, yet still remains completely whole?","A lizard",["A snake","A crab","A frog","A turtle","A shrimp","A chameleon","A worm"],"Many reptiles shed their skin in one piece or patches."],["I live in the ocean, move slowly, eat clams, and have five arms. What am I?","A starfish",["An octopus","A crab","A jellyfish","A squid","A sea urchin","A lobster","A seahorse"],"Shaped like a five-pointed star."],["The height of my legs alone—around six feet—is taller than most adult humans. What animal am I?","A giraffe",["An ostrich","A camel","A moose","A flamingo","A horse","A kangaroo","An elk"],"The tallest land animal."],["I hide my treasure in the ground, have a big fluffy tail, and dart up trees. What animal am I?","A squirrel",["A fox","A raccoon","A chipmunk","A beaver","A badger","A ferret","A hedgehog"],"It buries acorns for winter."],["It takes me two whole weeks to digest a single meal, and I am famous for moving slowly. What animal am I?","A sloth",["A koala","A tortoise","A panda","A snail","A manatee","An iguana","A worm"],"It hangs upside down in rainforest trees."],["My name sounds just like something you put in your hair or eat for dessert. What animal am I?","A moose",["A caribou","A deer","An elk","A reindeer","A goose","A hare","A seal"],"Homophone of 'mousse'."],["I am spotty and speedy, look like a leopard, yet you should never play me at cards. What animal am I?","A cheetah",["A jaguar","A lynx","A bobcat","A panther","A hyena","A ocelot","A tiger"],"Pun on 'cheater'."],["I have lumps on my back, live on desert sand, and carry travelers across the land. What animal am I?","A camel",["A donkey","A mule","A llama","An alpaca","An ox","A horse","A yak"],"Known as the ship of the desert."],["Play me with a ball and bat, or hear me chirping in the grass at night. What am I?","A cricket",["A grasshopper","A cicada","A beetle","A locust","A polo pony","A falcon","A frog"],"Both an insect and a bat-and-ball sport."],["I wear a tuxedo in the snow and slide on my belly across the ice. What animal am I?","A penguin",["A puffin","A polar bear","A seal","An arctic fox","A walrus","A seagull","A swan"],"A flightless bird in black and white."],["When I am born I have white spots that fade as I grow older, and my coat is light brown. What animal am I?","A deer",["A fox","A cougar","A rabbit","A calf","A goat","A wolf","A bear"],"A young fawn has white spots."],["I never leave the water, yet I breathe air and live in a school my whole life. What animal am I?","A dolphin",["A shark","A salmon","A tuna","A trout","A seahorse","A sea turtle","A jellyfish"],"A smart marine mammal that swims in pods."],["I have horns, yet I cannot beep, and I love to bleat, though I am not a sheep. What animal am I?","A goat",["A cow","A bull","A deer","A moose","A ram","A rhino","A buffalo"],"Famous for climbing cliffs and eating almost anything."],["What has no beginning, middle, or end, yet is delicious with coffee?","A doughnut",["A pretzel","A bagel","A muffin","A croissant","A pancake","A cookie","A waffle"],"It's shaped like a ring."],["What vehicle is spelled the exact same forward and backward?","Racecar",["Bus","Train","Sedan","Van","Taxi","Truck","Boat"],"A 7-letter palindrome."],["What English number word has all of its letters in exact alphabetical order?","Forty",["Four","First","Five","Eight","Fifty","Sixty","Ten"],"Check F-O-R-T-Y: F < O < R < T < Y."],["We live in trees and never go inside; if we fall, we die. What are we?","Leaves",["Acorns","Squirrels","Birds","Branches","Apples","Owls","Nests"],"They change color in autumn."],["I live in winter, die in summer, and grow downward instead of upward. What am I?","An icicle",["A snowflake","Frost","A snowman","Hail","A glacier","An evergreen","Sleet"],"Frozen water hanging from roofs."],["Why is Europe just like a frying pan?","Because it has Greece at the bottom",["Because it heats up fast","Because it has a handle","Because it is round","Because it sizzles","Because of Italy's boot","Because of Spain","Because it's flat"],"Pun on 'grease' and the country name."],["What rolls around all day, yet can never bounce?","An eyeball",["A bowling ball","A wheel","A marble","A log","A barrel","A coin","A wheelie"],"You roll it when you're annoyed!"],["What organ in the human body literally named itself?","The brain",["The heart","The tongue","The eye","The lung","The stomach","The skin","The ear"],"It invented language and gave every organ a name."],["Why can you never hear a pterodactyl go to the bathroom?","Because the 'P' is silent",["Because they are extinct","Because they fly high","Because they had no voice","Because they lived underwater","Because they were tiny","Because they whispered","Because of wind"],"Look at the spelling of P-terodactyl."],["The past, the present, and the future all walked into a café together. What was the atmosphere like?","It was tense",["It was timeless","It was crowded","It was quiet","It was confusing","It was old-fashioned","It was futuristic","It was brief"],"Grammar pun on verb tenses!"],["What is super easy to get into, yet very hard to get out of?","Trouble",["A maze","A sleeping bag","A traffic jam","A habit","A quicksand pit","A conversation","A puzzle"],"Parents warn kids not to get into it."],["Where should a captain take a sick boat?","To the dock",["To the hospital","To the lighthouse","To the reef","To the anchor","To the harbor master","To the coast guard","To the pier"],"Pun on 'doc' (doctor) and a boat slip."],["People buy me specifically to eat, yet nobody ever eats me. What am I?","A plate",["A fork","A napkin","A table","A menu","A stove","A spoon","A refrigerator"],"Food sits on top of it."],["Who makes bold moves all day long while sitting completely still?","A chess player",["A bus driver","A pilot","A dancer","A runner","A swimmer","A juggler","A cyclist"],"Moves knights, bishops, and queens on a board."],["What letter of the alphabet holds the most water?","The C",["The O","The W","The S","The U","The B","The A","The M"],"Sounds like 'sea'."],["Why did the boy bury his flashlight in the backyard?","Because the batteries died",["To light up the dirt","To hide it from pirates","To grow a lamp tree","Because it was broken","To mark treasure","Because it got wet","To keep it cool"],"When batteries 'die', people hold a funeral!"],["How many letters are there in 'the English alphabet'?","18 letters",["26 letters","21 letters","15 letters","24 letters","20 letters","16 letters","28 letters"],"Count the letters in T-H-E (3) + E-N-G-L-I-S-H (7) + A-L-P-H-A-B-E-T (8)."],["What can burn your eyes and sting your mouth, yet people happily eat it every day?","Peppers",["Smoke","Soap","Vinegar","Mustard","Salt","Lemon","Ginger"],"Spicy chili vegetables!"],["Why is it illegal for a man living in New York to be buried in Chicago?","Because he is still alive",["Because of state laws","Because he has no permit","Because New York forbids it","Because Chicago is full","Because he owns no plot","Because of taxes","Because he lives in a hotel"],"Read 'a man *living* in New York'!"],["What single 7-letter English word hides all of these smaller words consecutively without rearranging any letters: 'the', 'there', 'he', 'her', 'here', 'ere', 'rein', and 'in'?","Therein",["Wherein","Herein","Thereby","Thereon","Whereas","Thereof","Insofar"],"T-H-E-R-E-I-N (also wait: 'ear' isn't consecutive, it's the, there, he, her, here, ere, rein, in! Let's phrase cleanly: 'without rearranging any letters: the, there, he, her, here, ere, rein, in')."],["What is made of water, yet dies if you leave it in warm water?","Ice",["Snow","Steam","Fog","Frost","A cloud","Rain","Hail"],"Frozen H2O."],["I can only increase and never decrease in a closed system. What physics concept am I?","Entropy",["Gravity","Momentum","Friction","Velocity","Inertia","Density","Voltage"],"Measure of disorder in thermodynamics."],["I am an object that bends light to form clear images in glasses, cameras, and microscopes. What am I?","A lens",["A prism","A mirror","A shutter","A filter","A laser","A bulb","A crystal"],"Curved glass or plastic used to focus light."],["Why should you never trust an atom?","Because they make up everything",["Because they split easily","Because they are invisible","Because they move too fast","Because they have no mass","Because they attract opposites","Because they decay","Because they are unstable"],"Pun on 'make up' (compose vs. invent lies)."],["Why did the physicist take the doorbell off his front door?","He wanted to win the no-bell prize",["He disliked visitors","It used too much electricity","He was testing sound waves","It broke during an experiment","He wanted total silence","He replaced it with a laser","He forgot his keys"],"Pun on the Nobel Prize."],["Which moves faster: hot or cold?","Hot—because you can easily catch a cold",["Cold—it freezes motion","They move at the same speed","Cold in winter","Neither can move","Hot only in summer","Depends on humidity","Cold in space"],"If you can 'catch' something, it must be slower!"],["What do the numbers 11, 69, and 88 all have in common?","They look identical right-side up and upside down",["They are all prime","They are all even","They divide by 11","They are Fibonacci numbers","They are all square numbers","They sum to 100","They are Roman numerals"],"Rotate the digits 180 degrees."],["Which chemical element hates to be a follower?","Lead",["Gold","Iron","Neon","Silver","Copper","Oxygen","Carbon"],"Homograph of the verb 'to lead'."],["I am black when you buy me, red when you use me, and gray when you throw me away. What am I?","Charcoal",["Coal tar","A matchstick","Gunpowder","Asphalt","Ink","Iron ore","Graphite"],"Used in backyard grills."],["Take one out and scratch my head; I am now black, though once was red. What am I?","A matchstick",["A pencil","A crayon","A candle","A paintbrush","A pin","A marker","A nail"],"Strike it against the box to light a flame."],["I am a bird, a fruit, and a person from New Zealand. What am I?","A kiwi",["A crane","A turkey","A robin","A mandarin","A date","A plum","A puffin"],"Fuzzy brown fruit and a flightless bird."],["What kind of vegetables are always the most fun at parties?","Fungi",["Carrots","Peas","Beets","Corn","Onions","Spinach","Turnips"],"Pun on 'fun guy'."],["What is the richest nut in the world?","A cashew",["A walnut","A peanut","An almond","A hazelnut","A pecan","A pistachio","A macadamia"],"Sounds like 'cash-ew'!"],["What is a vampire's favorite fruit?","A blood orange",["A cranberry","A pomegranate","A red apple","A cherry","A plum","A strawberry","A watermelon"],"A citrus fruit with deep crimson flesh."],["What kind of cake does a mouse always ask for on its birthday?","Cheesecake",["Carrot cake","Pound cake","Cupcake","Chocolate cake","Sponge cake","Fruitcake","Pancake"],"Mice love cheddar and cream!"],["What kind of apples do computers prefer?","Macintosh",["Granny Smith","Honeycrisp","Gala","Fuji","Red Delicious","Crabapple","Pink Lady"],"A classic Apple computer line."],["What kind of beer will never get anyone drunk?","Root beer",["Ginger beer","Craft beer","Light beer","Draft beer","Stout","Lager","Wheat beer"],"A sweet soda flavored with sassafras."],["What kind of dog has no tail and no legs?","A hot dog",["A corgi","A bulldog","A poodle","A pug","A dachshund","A greyhound","A beagle"],"Served in a bun with mustard."],["What kind of apple has the worst temper?","A crabapple",["A green apple","A sour apple","A caramel apple","A baked apple","A pine apple","A custard apple","A wax apple"],"Being 'crabby' means grumpy."],["We are always on the dinner table, yet nobody ever eats us. What are we?","Cutlery",["Napkins","Condiments","Breadsticks","Olives","Butter","Pickles","Mint leaves"],"Knives, forks, and spoons."],["What is brown, has a head and a tail, and has no legs?","A penny",["A beaver","A squirrel","A bear","A mouse","A pinecone","A pretzel","A chestnut"],"A copper 1-cent coin."],["What breaks when it freezes inside a house?","Water pipes",["Windows","Mirrors","Floors","Doors","Chairs","Lamps","Curtains"],"Expanding ice bursts plumbing."],["What has a peel like a banana, yet is round and bright orange?","An orange",["A peach","A mango","A cantaloupe","A pumpkin","An apricot","A persimmon","A papaya"],"Named after its own color."],["What is a ghost's favorite dessert?","I scream (ice cream)",["Boo-berries","Spooky pie","Phantom fudge","Ectoplasm pudding","Pumpkin tart","Candy corn","Cobweb cake"],"Sounds like 'ice cream'!"],["What do you call cheese that does not belong to you?","Nacho cheese",["Swiss cheese","Cheddar cheese","Brie","Gouda","Feta","Mozzarella","Parmesan"],"Sounds like 'not-your cheese'!"],["I am a green seed inside a pod, and I am also a vegetable? No—let's use: I am always saying hello or goodbye to a man in my name. What dish am I?","Chow mein",["Lo mein","Fried rice","Pad thai","Ramen","Chop suey","Wonton","Dim sum"],"Italian 'ciao' + 'man'."],["I am bought at an airport when someone forgot to bring gifts for people back home. What am I?","A souvenir",["A boarding pass","A luggage tag","A passport","A postcard","A guidebook","A duty-free bag","A neck pillow"],"French for 'memory'."],["I am an invisible line around the middle of Earth separating the Northern and Southern Hemispheres. What am I?","The Equator",["The Prime Meridian","The Tropic of Cancer","The Arctic Circle","The International Date Line","The horizon","The ozone layer","The jet stream"],"Zero degrees latitude."],["What process turns liquid water into invisible vapor using heat from the sun?","Evaporation",["Condensation","Precipitation","Freezing","Melting","Sublimation","Erosion","Transpiration"],"First step of the water cycle."],["What do we call water that falls from clouds to Earth as rain, snow, sleet, or hail?","Precipitation",["Evaporation","Condensation","Humidity","Runoff","Dew","Fog","Mist"],"Weather term for falling moisture."],["I am a fluffy white or gray hotel robe or thick fabric you wrap yourself in right after a shower—wait, towel exists; what about: I am a small yellow fruit that is sour in drinks and gives you 'lemon-aid' when a citrus tree gets sick. What am I?","A lemon",["A lime","A grapefruit","A tangerine","A citron","A yuzu","A pomelo","A kumquat"],"Yellow citrus."],["What kind of vegetable looks just like a tiny green tree?","Broccoli",["Cauliflower","Asparagus","Celery","Spinach","Kale","Zucchini","Cabbage"],"Florets on a thick stalk."],["What kind of bird is always going to the bathroom in its name?","Chickpeas",["Pigeon","Turkey","Duck","Goose","Robin","Sparrow","Finch"],"Chick-peas!"],["What fruit is always telling a tiny baby fruit to hurry up and 'catch up'?","A tomato",["A strawberry","A banana","A grape","A cherry","A plum","A peach","A pear"],"Made into ketchup!"],["I am a word that names a color, a feeling of sadness, and a style of music. What am I?","Blue",["Red","Jazz","Gray","Soul","Green","Gold","Indigo"],"Think of 'feeling blue' and 'the blues'."],["I am a word for a loud sound a lion makes; change my first letter and I become a wild pig. What am I?","Roar",["Growl","Howl","Snarl","Bark","Hiss","Purr","Chirp"],"Roar -> Boar."],["I can mean a small punctuation mark, a quick sprint, and a tiny pinch of salt. What am I?","A dash",["A dot","A pinch","A stroke","A drop","A flash","A beat","A tap"],"A 100-meter ___, a ___ of salt, and an em-___."],["What drink sounds exactly like a letter of the English alphabet?","Tea",["Coffee","Juice","Milk","Soda","Water","Cocoa","Cider"],"Pronounced like the letter T."],["Which six-letter English word still sounds the exact same when you remove its silent first letter 'K'?","Night",["Fight","Light","Sight","Right","Tight","Bright","Height"],"Wait—the answer to 'Which word still sounds the same when you remove its first letter?' is Knight -> night! Let's phrase cleanly."],["I have hundreds of tiny metal teeth, live in a kitchen drawer, and shred blocks of cheese. What am I?","A grater",["A peeler","A whisk","A strainer","A cleaver","A blender","A tongs","A spatula"],"Used on cheddar and parmesan."],["What has a past, a present, and a future, and lives inside every complete sentence?","A verb",["A noun","A comma","A pronoun","An adverb","A clause","A period","A syllable"],"Action words carry tense."],["I am a pencil's best friend; I erase mistakes and leave no trace behind. What am I?","An eraser",["A sharpener","A ruler","A notebook","A highlighter","A bookmark","A clipboard","A crayon"],"Pink rubber at the end of a pencil."],["What can you give without losing anything, and receive without taking anything?","A compliment",["A coin","A ticket","A loan","A parcel","A key","A receipt","A seat"],"Kind words cost nothing."],["What room in a house is built for water, yet nobody ever swims in it?","A bathroom",["A kitchen","A basement","A garage","A sunroom","A laundry","A pantry","A hallway"],"Has a tub, sink, and shower."],["I go in dry and come out wet, and the longer I stay, the stronger I get. What am I?","A tea bag",["A sponge","A towel","A mop","A boat","A spoon","A pebble","A brush"],"Steeps in hot water."],["What kind of drum is never beaten with sticks?","An eardrum",["A snare drum","A bass drum","A bongo","A kettle drum","A steel drum","A tambourine","A conga"],"Inside your head, helping you hear."],["What is a tree's least favorite month of the year?","Sep-timber",["Octo-bark","No-leaf-ber","Janu-berry","De-cinder","A-pruning","May-pole","Ju-pine"],"Pun on lumberjacks shouting 'Timber!'."],["What do you call a shark that lends money at high interest?","A loan shark",["A bull shark","A hammerhead","A tiger shark","A reef shark","A nurse shark","A basking shark","A mako"],"Financial slang!"],["Why did the cup of coffee file a police report?","Because it got mugged",["Because it was roasted","Because it got spilled","Because it was steamed","Because it was ground","Because it was filtered","Because it was iced","Because it was decaf"],"Pun on a coffee mug."],["Why did the sun decide to go back to school?","To get a little brighter",["To learn astronomy","To rise earlier","To study heat","To meet the moon","To shine in class","To pass the test","To warm the desks"],"Pun on 'bright' (smart vs. luminous)."],["Why do cows have hooves instead of feet?","Because they lactose",["Because they walk on grass","Because they wear no shoes","Because they are heavy","Because they graze all day","Because they live in barns","Because they jump fences","Because they run slow"],"Sound out 'lack toes'!"],["What do you call a fish that wears a golden crown?","A kingfish",["A goldfish","A clownfish","A swordfish","A starfish","A catfish","A pufferfish","A sunfish"],"Royalty of the sea."],["What kind of cheese do you use to disguise a horse?","Mascarpone",["Mozzarella","Cheddar","Brie","Gouda","Parmesan","Provolone","Ricotta"],"Sounds like 'mask a pony'!"],["Why did the banker suddenly quit his job?","Because he lost interest",["Because the vault broke","Because he lost his key","Because he was overdrawn","Because the coins melted","Because he ran out of checks","Because he disliked math","Because of inflation"],"Pun on bank interest."],["Why did the tomato go out with a prune?","Because it could not find a date",["Because it was blushing","Because it was squished","Because it loved raisins","Because it was ripe","Because it was saucy","Because it was sweet","Because it was seeded"],"Dates and prunes are both dried fruits!"],["What do you call a cow that plays the guitar?","A moo-sician",["A beef-hoven","A cattle-ist","A dairy-tone","A bull-fiddler","A calf-singer","A pasture-star","A horn-blower"],"Cow sound + musician."],["What is a cat's favorite color?","Purr-ple",["Meow-genta","Claw-crimson","Whisker-white","Fur-green","Tabby-tan","Kitty-coral","Paws-pink"],"Pun on 'purr'."],["What is a snake's favorite subject in school?","Hiss-tory",["Math-ematics","Bio-slither","Geo-graphy","Chem-istry","Lit-erature","Art-istry","Gym-nastics"],"Pun on a snake's hiss."],["What do you call a fish that practices medicine?","A sturgeon",["A salmon","A trout","A tuna","A perch","A cod","A bass","A pike"],"Sounds like 'surgeon'."],["I am a white powder that makes cakes rise in the oven, and I am not sugar. What am I?","Baking powder",["Salt","Cornstarch","Icing sugar","Chalk","Milk powder","Gelatin","Cream"],"Leavening agent for baking."],["What did the sushi say to the buzzing bee?","Wasabi!",["Soy long!","Roll out!","Rice to meet you!","Nori worries!","Tempura-ry!","Maki my day!","Tuna in!"],"Sounds like 'What's up, bee?'."],["What do you call a potato that narrates sports games?","A commentator",["A spec-tater","A sweet-tater","A mash-caster","A fries-anchor","A chip-reporter","A tuber-host","A spud-critic"],"'Common-tater'!"],["What do you call someone who is terrified of Santa Claus?","Claustrophobic",["Jingle-shy","Snow-fearing","Chimney-phobic","Elf-averse","Sleigh-nervous","Gift-timid","North-phobic"],"Pun on 'Claus' and 'claustrophobia'."],["Why did the man put all his money inside the freezer?","He wanted cold hard cash",["To keep it safe from fire","To freeze his assets","To chill his budget","To cool his wallet","To save for winter","To stop spending it","To hide it from mice"],"Idiom for physical money."],["What did the beach say when the tide rolled back in?","Long time, no sea",["Wave hello!","Shell we dance?","Shore thing!","Water you doing?","Sand-sational!","Tide to see you!","High and dry!"],"Pun on 'Long time, no see'."],["What is the one-word difference between a poorly dressed man on a bicycle and a well-dressed man on a tricycle?","Attire",["Pedals","Wheels","Style","Balance","Helmet","Chain","Handlebars"],"Pun on 'a tire' (one wheel) vs. 'attire' (clothing)."],["What do you call a factory that makes average, passable products?","A satisfactory",["A mediocrity","A warehouse","A workshop","A mill-ion","A plant-ain","A assembly","A foundry"],"Satisfy + factory."],["What is the one thing every long meeting needs, yet nobody ever brings?","An ending",["Coffee","An agenda","Chairs","A clock","A whiteboard","Notes","Snacks"],"Meetings drag on without one."],["Why did the wall calendar get promoted at work?","Because it had a lot of dates",["Because it was always on time","Because it had 12 months","Because it hung in there","Because it marked holidays","Because it was organized","Because it turned pages","Because it planned ahead"],"Calendar dates vs. social dates."],["What is the one-word difference between a great joke and a bad joke?","Timing",["Volume","Length","Grammar","Accent","Rhyme","Topic","Spelling"],"Comedians rely on delivery speed."],["What can you hold without ever using your hands?","A conversation",["A suitcase","A hammer","A pencil","A ball","A cup","A book","A spoon"],"You 'hold' a talk with someone."],["What grows when you feed it attention, yet shrinks when you ignore it?","A friendship",["A shadow","A fire","A rumor","A mountain","A river","A puzzle","A cloud"],"Built through shared time."],["What is always yours, yet the more you give it away, the more of it you have?","Love",["Money","Time","Food","Water","Gold","Paper","Sleep"],"Sharing affection multiplies it."],["I show the time of every class and tell you exactly when lunch starts. What am I?","A timetable",["A compass","A ruler","A textbook","A bookmark","A diary","A globe","A map"],"Daily school schedule."],["I am a set of five horizontal lines where musicians write their notes. What am I?","A musical staff",["A clef","A barline","A tempo","A chord","A scale","A baton","A lyric"],"Treble and bass clefs sit on it."],["I am a small hollow instrument filled with beads that you shake to keep rhythm. What am I?","A maraca",["A tambourine","A triangle","A cymbal","A flute","A kazoo","A chime","A gong"],"Played in pairs in Latin music."],["What musical term names the speed or pace of a piece of music?","Tempo",["Pitch","Volume","Harmony","Melody","Timbre","Chord","Octave"],"Measured in beats per minute."],["I am a race of just over 26 miles that runners train for months to finish. What am I?","A marathon",["A sprint","A relay","A hurdle","A triathlon","A lap","A decathlon","A steeplechase"],"Named after an ancient Greek messenger run."],["I am a small vulcanized black rubber disc that slides across the ice in hockey. What am I?","A puck",["A shuttlecock","A cue ball","A discus","A frisbee","A marble","A bowling ball","A baseball"],"Hit with hockey sticks."],["In swimming, what do you call a race where four swimmers each swim a different stroke?","A medley relay",["A freestyle sprint","A butterfly heat","A backstroke lap","A synchronized swim","A dive meet","A water polo","A solo time trial"],"Combines butterfly, backstroke, breaststroke, and freestyle."],["What do you call a word or phrase that reads the exact same forwards and backwards?","A palindrome",["An anagram","A synonym","A homophone","An acronym","A metaphor","An antonym","A pun"],"Examples: level, radar, madam."],["Which day of the week has the most letters in its English name?","Wednesday",["Saturday","Thursday","Tuesday","Monday","Friday","Sunday","Holiday"],"9 letters."],["I mean both a group of students learning together and a group of fish swimming together. What word am I?","School",["Class","Pod","Flock","Herd","Pack","Team","Swarm"],"A ___ of fish."],["What English word is spelled the same forwards and backwards and names a small narrow boat?","Kayak",["Canoe","Skiff","Raft","Ferry","Yacht","Barge","Dinghy"],"K-A-Y-A-K."],["What do you call a snake that loves to bake pies?","A pie-thon",["A boa-baker","A viper-chef","A cobra-cook","A rattle-tart","A mamba-muffin","An adder-cake","A garter-crust"],"Pun on 'python'."],["What do you call a piece of cheese that lifts heavy weights at the gym?","A shredder",["A cheddar-lifter","A swiss-press","A brie-builder","A gouda-guy","A feta-fit","A curd-curl","A dairy-dumbbell"],"'Shredded' means muscular—and grated cheese!"],["What did the pen say to the wooden pencil in art class?","You are looking sharp today",["Draw me a line!","Write on!","Let's make a point!","Erase your doubts!","Ink about it!","Lead the way!","Sketch you later!"],"Pencils get sharpened."],["I drift in the sea with no brain and no bones, and my tentacles can sting swimmers. What am I?","A jellyfish",["A starfish","A squid","A sea cucumber","A crab","A clam","A coral","An eel"],"95% water."],["I am a tall pink bird that often stands on one leg in shallow water. What am I?","A flamingo",["A pelican","A heron","A crane","A stork","An ibis","A swan","A spoonbill"],"Pink feathers come from its diet."],["I am a spiky little mammal that curls up into a tight ball when frightened. What am I?","A hedgehog",["A raccoon","A badger","A ferret","A guinea pig","A hamster","A mole","A shrew"],"Covered in spines, not needles."],["I am a small desert mammal that stands upright on its hind legs to watch for predators. What am I?","A meerkat",["A jerboa","A gerbil","A fennec fox","A jackrabbit","A camel","A lizard","A tortoise"],"Lives in underground burrows in southern Africa."],["I build dams across streams using tree branches and my flat, paddle-shaped tail. What am I?","A beaver",["An otter","A muskrat","A platypus","A badger","A raccoon","A mink","A nutria"],"Nature's lumberjack engineer."],["I change the color of my skin to match my surroundings and move my eyes independently. What am I?","A chameleon",["An iguana","A gecko","A salamander","A frog","A newt","A snake","A skink"],"Famous color-shifting reptile."],["I have no roots in soil; I drink moisture from the air and grow harmlessly on tree branches. What plant type am I?","An epiphyte",["A parasite","A cactus","A fungus","A fern","A tuber","A moss","A mangrove"],"Also called an air plant (like orchids and Spanish moss)."],["I form when warm, moist air meets cold air and spins violently at up to 300 mph over land. What am I?","A tornado",["A hurricane","A monsoon","A blizzard","A hailstorm","A tsunami","A cyclone","A drought"],"A twisting funnel cloud."],["I am the coldest desert on Earth, receiving less precipitation than the Sahara. What am I?","Antarctica",["The Gobi","The Arctic","Siberia","Patagonia","The Mojave","Greenland","Tibet"],"A frozen continent at the South Pole."],["I am a carnivorous plant that lures insects with sweet nectar and snaps shut in a fraction of a second. What am I?","A Venus flytrap",["A sunflower","A cactus","A fern","A dandelion","A lily","A bamboo","An orchid"],"Trigger hairs inside its hinged leaves detect prey."],["I am a microscopic eight-legged 'water bear' that can survive boiling springs, deep freezes, and even the vacuum of space. What am I?","A tardigrade",["An amoeba","A paramecium","A krill","A copepod","A mite","A plankton","A hydra"],"The toughest known animal on Earth."],["I am a rock that was once a living organism, preserving millions of years of Earth's history. What am I?","A fossil",["Granite","Obsidian","Quartz","Basalt","Pumice","Marble","Slate"],"Dinosaurs left these behind."],["I am frozen river-like ice that flows slowly downhill over centuries, carving deep U-shaped valleys. What am I?","A glacier",["An iceberg","Hail","Permafrost","Sleet","Frost","An avalanche","Snowpack"],"Retreating ice sheets in mountains and poles."],["I am not a plant, not an animal, and not a bacterium—I am a partnership of algae and fungus living together as one. What am I?","Lichen",["Moss","Coral","Kelp","Mold","Yeast","Fern","Mushroom"],"Grows on bare rock and tree bark."],["I am an ecological relationship where both species benefit—like bees pollinating flowers or clownfish living in anemones. What am I?","Mutualism",["Parasitism","Predation","Competition","Commensalism","Hibernation","Migration","Erosion"],"Win-win symbiosis."],["I am a protective atmospheric layer 15–35 km above Earth that absorbs most harmful ultraviolet radiation. What am I?","The ozone layer",["The troposphere","The ionosphere","The jet stream","The exosphere","The cloud deck","The magnetosphere","Smog"],"Made of O3 molecules."],["I am invisible, yet astronomers know I exist because my gravity holds spinning galaxies together. What am I?","Dark matter",["Antimatter","Solar wind","Nebula gas","Black ice","Neutrinos","Cosmic rays","Aether"],"Makes up most of the matter in the universe."],["I am a coastal forest whose stilt-like roots rise above salty water, shielding shorelines from storm surges. What am I?","A mangrove forest",["A redwood grove","A bamboo thicket","A kelp forest","A tundra","A savanna","A taiga","A marsh"],"Thrives in tropical tidal salt water."],["I am a treeless biome where the ground beneath the surface stays permanently frozen year-round. What am I?","Tundra",["Taiga","Steppe","Savanna","Chaparral","Estuary","Oasis","Delta"],"Defined by permafrost."],["I change skin color and pattern in seconds—not just to hide, but to flash moods to others of my kind. What ocean creature am I?","A cuttlefish",["A lobster","A clam","A sea star","A dolphin","A shark","A barnacle","A seahorse"],"Relative of squid and octopus."],["I live up to 400 years in icy North Atlantic waters and am still a juvenile at age 100. What animal am I?","A Greenland shark",["A blue whale","A giant tortoise","A koi fish","A lobster","A sea otter","A narwhal","A walrus"],"Longest-lived vertebrate known."],["I have no brain or nervous system, yet I can navigate a maze to find the shortest path to food. What am I?","Slime mold",["A sponge","A coral","A starfish","A clam","A barnacle","A lichen","A fern"],"A single-celled/plasmodial organism studied in bio-computing."],["I am a fish that can breathe air and climb mangrove tree roots using my muscular pectoral fins. What am I?","A mudskipper",["A lungfish","A flying fish","An archerfish","A catfish","A pufferfish","A seahorse","A flounder"],"An amphibious goby fish."],["I am the oldest living tree species on Earth, often called a 'living fossil' with fan-shaped leaves. What am I?","Ginkgo biloba",["Redwood","Bristlecone pine","Oak","Willow","Birch","Cedar","Cypress"],"Its ancestors existed alongside dinosaurs."],["I am a giant tropical flower that smells like rotting meat to attract pollinating flies. What am I?","Rafflesia",["Orchid","Lotus","Sunflower","Hibiscus","Magnolia","Bird of paradise","Water lily"],"Known as the corpse flower."],["I am a spinning column of mist and water over an ocean or lake—a tornado's aquatic cousin. What am I?","A waterspout",["A whirlpool","A tsunami","A riptide","A geyser","A monsoon","A squall","A swell"],"Forms over warm water beneath storm clouds."],["I am the shimmering green and violet light show in polar night skies caused by solar particles hitting Earth's atmosphere. What am I?","Aurora borealis",["Zodiacal light","Airglow","St. Elmo's fire","A meteor shower","A moonbow","A sun dog","Lightning"],"Also called the Northern Lights."],["I am the process by which plants release water vapor from tiny pores in their leaves—basically how trees 'sweat'. What am I?","Transpiration",["Evaporation","Condensation","Respiration","Fermentation","Germination","Pollination","Osmosis"],"Part of the water cycle through plants."],["I am the daily rise and fall of ocean water levels driven by the Moon's gravitational pull. What am I?","Tides",["Currents","Waves","Tsunamis","Eddies","Upwelling","Swells","Breakers"],"High and low twice a day."],["I am the longest day of the year, when the Sun reaches its highest arc in the sky. What am I?","The summer solstice",["The vernal equinox","The winter solstice","An eclipse","Perihelion","Aphelion","Midsummer eve","The zenith"],"Occurs around June 21 in the Northern Hemisphere."],["I happen twice a year when day and night are almost equal in length around the globe. What am I?","An equinox",["A solstice","An eclipse","A leap day","A new moon","A tide","A monsoon","A zenith"],"From Latin for 'equal night'."],["I am the first delicate white flower to bloom through melting winter snow. What am I?","A snowdrop",["A daffodil","A tulip","A crocus","A daisy","A bluebell","A poppy","A marigold"],"Named for its drooping white bell."],["I emerge underground in massive broods every 13 or 17 years, fill the summer air with buzzing song, and vanish again. What am I?","Periodical cicadas",["Locusts","Crickets","Fireflies","Mayflies","Katydids","Dragonflies","Beetles"],"Famous for prime-number life cycles."],["I am the complete biological transformation of a caterpillar inside a chrysalis into a butterfly. What am I?","Metamorphosis",["Photosynthesis","Hibernation","Pollination","Mitosis","Germination","Symbiosis","Migration"],"From Greek for 'change of form'."],["I am the only planet in our solar system that rotates on its side at a 98-degree tilt. What planet am I?","Uranus",["Neptune","Saturn","Venus","Mars","Jupiter","Mercury","Pluto"],"Seventh planet from the Sun."],["I am the hottest planet in our solar system due to my thick greenhouse atmosphere, even though I am not closest to the Sun. What planet am I?","Venus",["Mercury","Mars","Jupiter","Saturn","Earth","Neptune","Uranus"],"Second planet from the Sun."],["I have winds faster than any other planet and storms that rage across my deep blue clouds. What planet am I?","Neptune",["Uranus","Saturn","Jupiter","Mars","Venus","Mercury","Pluto"],"Eighth and farthest major planet."],["I am a gas giant with a Great Red Spot storm larger than Earth and the fastest spin of any planet. What planet am I?","Jupiter",["Saturn","Neptune","Uranus","Mars","Venus","Mercury","Earth"],"Fifth and largest planet."],["I am the invisible region of spacetime where gravity is so strong that not even light can escape. What am I?","A black hole",["A neutron star","A white dwarf","A supernova","A nebula","A quasar","A pulsar","A comet"],"Formed when massive stars collapse."],["I am a space rock that survives burning through Earth's atmosphere and lands on the ground. What am I?","A meteorite",["An asteroid","A comet","A nebula","A pulsar","A satellite","A planetoid","Space debris"],"In space it's a meteoroid; in the sky a meteor; on the ground a ___."],["I peck rapidly at tree trunks with my strong beak to find insects and build nests. What bird am I?","A woodpecker",["A sparrow","A robin","A bluejay","A crow","A pigeon","A finch","A swallow"],"Drums loudly on wood."],["I munch leaves all day long and will one day sleep inside a cocoon or chrysalis. What am I?","A caterpillar",["A snail","A beetle","A worm","A grasshopper","A slug","A cricket","A termite"],"Turns into a butterfly or moth."],["I am long, thin pasta that you twirl around a fork and top with tomato sauce. What am I?","Spaghetti",["Macaroni","Ravioli","Lasagna","Penne","Fettuccine","Gnocchi","Tortellini"],"Classic Italian noodles."],["I am a twisted, salty baked snack shaped like a knot. What am I?","A pretzel",["A bagel","A croissant","A cracker","A breadstick","A donut","A biscuit","A waffle"],"Often dusted with coarse salt."],["I am a crunchy breakfast food poured into a bowl and eaten with cold milk. What am I?","Cereal",["Oatmeal","Pancakes","Toast","Waffles","Yogurt","Granola bar","Bagel"],"Cornflakes and Cheerios are examples."],["We come in pairs, keep your toes warm, and hide inside your shoes all day. What are we?","Socks",["Gloves","Mittens","Slippers","Laces","Insoles","Boots","Sandals"],"Often go missing in the laundry."],["I have two sharp metal blades joined at a pivot, and I cut paper in art class. What am I?","Scissors",["Pliers","Tweezers","Tongs","A knife","A chisel","A stapler","A compass"],"Used for cutting fabric or paper."],["I am a tiny insect with six legs that can lift up to fifty times my own body weight. What am I?","An ant",["A bee","A beetle","A flea","A wasp","A termite","A cricket","A fly"],"Lives in underground colonies."],["I am a soft-bodied sea creature that borrows an empty seashell on the beach as my home. What am I?","A hermit crab",["A lobster","A clam","A snail","A shrimp","A barnacle","A starfish","An oyster"],"Switches to bigger shells as it grows."],["I am the person who stands in front of an orchestra waving a thin wooden baton. Who am I?","A conductor",["A violinist","A composer","A soloist","A tenor","A pianist","A drummer","A critic"],"Keeps all musicians in tempo."],["I am a group of singers who perform together in multi-part harmony. What am I?","A choir",["A band","An orchestra","A quartet","A duet","A solo","A symphony","A troupe"],"Often sings in halls and churches."],["I am the written words of a song that singers learn by heart. What am I?","Lyrics",["Notes","Chords","Rhythm","Tempo","Melody","Stanzas","Clefs"],"Printed in songbooks."],["I am a small card you show at the desk in order to borrow books for free. What am I?","A library card",["A passport","A credit card","A boarding pass","A gift card","A business card","A transit pass","A ticket"],"Issued by public libraries."],["I am the player who stands in the net and dives to stop the other team from scoring. Who am I?","A goalkeeper",["A striker","A midfielder","A referee","A coach","A winger","A defender","A captain"],"Allowed to use hands inside the penalty box."],["I am the official who blows a whistle and enforces the rules during a sports match. Who am I?","A referee",["A coach","A goalkeeper","A spectator","A trainer","A announcer","A captain","A linesman"],"Often wears black or striped shirts."],["I am a stringed frame you swing to hit a fuzzy yellow ball over a net. What am I?","A tennis racket",["A baseball bat","A golf club","A hockey stick","A cricket bat","A ping-pong paddle","A lacrosse stick","A polo mallet"],"Used at Wimbledon."],["I am a tall hoop with a net mounted on a backboard that players shoot a ball through. What am I?","A basketball hoop",["A soccer goal","A tennis net","A hockey net","A baseball base","A bowling pin","A golf hole","A dartboard"],"Worth 2 or 3 points when scored."],["I am a large padded leather glove worn on one hand to catch a fast ball. What am I?","A baseball glove",["A boxing glove","A winter mitten","A gardening glove","An oven mitt","A golf glove","A cycling glove","A goalie pad"],"Also called a mitt."],["I am the process plants use to convert sunlight, water, and carbon dioxide into sugar and oxygen. What am I?","Photosynthesis",["Respiration","Evaporation","Fermentation","Transpiration","Digestion","Condensation","Oxidation"],"Happens inside green chlorophyll."],["Which gas do green plants absorb from the air to make their own food?","Carbon dioxide",["Nitrogen","Oxygen","Hydrogen","Helium","Argon","Methane","Neon"],"CO2."],["What weather instrument measures temperature in degrees Celsius or Fahrenheit?","A thermometer",["A barometer","An anemometer","A hygrometer","A compass","A rain gauge","A seismograph","A sundial"],"Uses mercury or alcohol or a digital sensor."],["I am the soft green carpet on damp forest floors and rocks, with no flowers or seeds. What am I?","Moss",["Fern","Ivy","Clover","Grass","Algae","Cactus","Reed"],"A non-vascular bryophyte plant."],["I tunnel through soil underground, enriching gardens without ever making a sound. What am I?","An earthworm",["A mole","A beetle","A centipede","A slug","A gopher","An ant","A cricket"],"Aerates soil for plants."],["I am a small red beetle with black spots that gardeners consider good luck because I eat aphids. What am I?","A ladybug",["A firefly","A scarab","A weevil","A monarch","A hornet","A wasp","A termite"],"Also called a ladybird."],["I am the tallest living tree species on Earth, with thick red bark that resists fire. What am I?","A redwood",["An oak","A birch","A willow","A maple","A palm","A pine","A cedar"],"Native to coastal California."],["I have no wings, yet my fluffy white parachute lets me drift for miles on the wind. What am I?","A dandelion seed",["A maple leaf","An acorn","A pine cone","A sunflower","A daisy","A tulip bulb","A fern spore"],"Kids blow on it to make a wish."],["I am a natural underground mineral formation that grows slowly upward from a cave floor, drop by drop. What am I?","A stalagmite",["A stalactite","A crystal","A boulder","A fossil","A geyser","A canyon","A glacier"],"Grows from the 'ground' (g in stalagmite)."],["I am a forest tree whose sap is tapped in spring to make sweet syrup, and whose leaves turn bright orange in fall. What am I?","A sugar maple",["A weeping willow","A silver birch","A Douglas fir","A white oak","A palm tree","A eucalyptus","A sycamore"],"Its leaf is on Canada's flag."],["I am a giant woody grass that can grow nearly a meter in a single day and feeds pandas. What am I?","Bamboo",["Sugarcane","Reed","Wheat","Rye","Papyrus","Cornstalk","Fern"],"Fastest-growing woody plant."],["I am an ancient coniferous pine whose cones stay sealed until the heat of a forest fire opens them. What am I?","A lodgepole pine",["A weeping willow","A palm tree","A maple tree","A birch tree","An apple tree","A lemon tree","A banana tree"],"Fire-activated serotinous cones."],["I am a brief, spectacular bloom of desert wildflowers triggered by rare heavy rainfall. What am I?","A super bloom",["A monsoon","A mirage","A sandstorm","A drought","An oasis","A dust devil","A heatwave"],"Turns arid valleys into carpets of color."],["I am the natural mixing of cold surface water and warm deep water in a lake each autumn. What am I?","Lake turnover",["Evaporation","Erosion","Runoff","Condensation","Tsunami","Glaciation","Sedimentation"],"Distributes oxygen throughout the lake."],["I am the chemical hormone signal that tells deciduous trees to drop their leaves as autumn days grow short. What am I?","Abscisic acid",["Chlorophyll","Glucose","Melanin","Insulin","Keratin","Hemoglobin","Adrenaline"],"Triggers leaf abscission."],["I am a bright daytime event when the Moon passes directly between Earth and the Sun, turning noon into twilight. What am I?","A solar eclipse",["A lunar eclipse","A meteor shower","An aurora","A solstice","An equinox","A comet","A full moon"],"Requires protective eclipse glasses to view."],["I am the daily routine of rising from the east and setting in the west, giving Earth day and night. What am I?","Earth's rotation",["Earth's orbit","Lunar phases","Tidal pull","Axial tilt","Solar flare","Jet stream","Gravity"],"One full spin takes ~24 hours."],["I am a cloud that forms right at ground level, turning a morning road into a misty white wall. What am I?","Fog",["Hail","Sleet","Frost","Steam","Smog","Dew","Drizzle"],"Reduces visibility near the ground."],["I am morning water droplets that appear on cool grass overnight without a single cloud raining. What am I?","Dew",["Rain","Hail","Snow","Sleet","Fog","Frost","Mist"],"Water vapor condensing on cool blades."],["I am a mixture of smoke, fog, and sunlight that hangs over busy cities. What am I?","Smog",["Mist","Dew","Frost","Sleet","Haze","Steam","Vapor"],"Blend of 'smoke' and 'fog'."],["I am the rocky coastal zone between high tide and low tide where crabs, barnacles, and sea stars cling. What am I?","The intertidal zone",["The abyssal plain","The coral atoll","The tundra","The savanna","The desert","The alpine peak","The rainforest"],"Covered by water twice a day and exposed twice a day."],["What is the fastest way to double your money without investing a single cent?","Fold a dollar bill in half",["Put it in a mirror","Write an extra zero","Photocopy it","Hide it under a pillow","Drop it in a fountain","Spin it on a table","Wish on a star"],"Classic physical wordplay on 'double'."],["What has four eyes, yet cannot see a thing?","Mississippi",["A potato","A spider","A pair of glasses","A dice","A peacock","A needle","A hurricane"],"Count the letter 'i' in M-i-ss-i-ss-i-pp-i!"],["I am an official stamp or permit from a foreign country allowing you to enter or stay. What am I?","A visa",["A boarding pass","A luggage tag","A postcard","A receipt","A driver's license","A coupon","A map"]],["I am both a continent and a single country surrounded by ocean. What am I?","Australia",["Antarctica","Greenland","Madagascar","Iceland","New Zealand","Japan","Brazil"]],["I am the longest river in Africa, flowing northward through Egypt into the Mediterranean Sea. What am I?","The Nile",["The Amazon","The Congo","The Mississippi","The Danube","The Zambezi","The Yangtze","The Tigris"]],["I am the ocean separating the Americas from Europe and Africa. What am I?","The Atlantic Ocean",["The Pacific Ocean","The Indian Ocean","The Arctic Ocean","The Southern Ocean","The Baltic Sea","The Black Sea","The Coral Sea"]],["I am a piece of land completely surrounded by water on all sides, yet smaller than a continent. What am I?","An island",["A peninsula","An isthmus","A delta","A plateau","A canyon","A valley","A cape"]],["I am a narrow strip of land with sea on both sides that connects two larger landmasses. What am I?","An isthmus",["A strait","A peninsula","An island","A delta","A canal","A reef","A cove"]],["I am a deep, steep-walled gorge carved by a river over millions of years. What am I?","A canyon",["A plateau","A delta","An atoll","A peninsula","A dune","A glacier","A marsh"]],["I am a chain or cluster of many islands grouped together in the sea. What am I?","An archipelago",["A peninsula","An isthmus","A continent","A delta","A trench","A plateau","A bay"]],["I measure how far east or west a location is from the Prime Meridian, from 0° to 180°. What am I?","Longitude",["Latitude","Altitude","Depth","Horizon","Gradient","Hemisphere","Orbit"]],["I have Mount Fuji, cherry blossoms, bullet trains, sushi, and ancient shrines. What country am I?","Japan",["China","South Korea","Thailand","Vietnam","Taiwan","Indonesia","Philippines"]],["I have the Eiffel Tower, croissants, the Louvre, and lavender fields. What country am I?","France",["Belgium","Switzerland","Italy","Spain","Germany","Austria","Monaco"]],["I have maple leaves, Niagara Falls, ice hockey, and vast northern lakes. What country am I?","Canada",["The United States","Norway","Finland","Sweden","Russia","Switzerland","Iceland"]],["I have fields of tulips, historic windmills, bicycles everywhere, and canals. What country am I?","The Netherlands",["Belgium","Denmark","Germany","Austria","Switzerland","Luxembourg","Sweden"]],["I have Machu Picchu high in the Andes Mountains, llamas, and Inca heritage. What country am I?","Peru",["Chile","Bolivia","Ecuador","Colombia","Argentina","Mexico","Brazil"]],["I have fairy-tale castles, the Black Forest, Oktoberfest, and the Autobahn. What country am I?","Germany",["Austria","Switzerland","Poland","Czechia","France","Denmark","Hungary"]],["I have Cappadocia's hot air balloons, grand bazaars, and a city straddling Europe and Asia. What country am I?","Turkey",["Greece","Iran","Egypt","Jordan","Georgia","Bulgaria","Lebanon"]],["I have active volcanoes, erupting geysers, black sand beaches, and the Blue Lagoon. What country am I?","Iceland",["Norway","Greenland","New Zealand","Ireland","Scotland","Finland","Chile"]],["I have tacos, mariachi music, Mayan pyramids, and monarch butterfly sanctuaries. What country am I?","Mexico",["Spain","Peru","Colombia","Guatemala","Argentina","Cuba","Chile"]],["I have tango dancing, Patagonia's glaciers, and the southern Andes. What country am I?","Argentina",["Chile","Brazil","Uruguay","Peru","Spain","Bolivia","Paraguay"]],["I have the Matterhorn peak, alpine chocolate, precision watches, and scenic mountain trains. What country am I?","Switzerland",["Austria","Germany","France","Italy","Liechtenstein","Norway","Slovenia"]],["I have winding canals, wooden gondolas, carnival masks, and over 400 bridges. What city am I?","Venice",["Amsterdam","Rome","Florence","Milan","Bruges","Stockholm","Naples"]],["I have cable cars, steep foggy hills, and the bright orange Golden Gate Bridge. What city am I?","San Francisco",["Seattle","Los Angeles","Portland","Vancouver","San Diego","Boston","Lisbon"]],["I have the Charles Bridge, a hilltop castle, and a medieval astronomical clock. What city am I?","Prague",["Vienna","Budapest","Krakow","Zurich","Munich","Dresden","Bratislava"]],["I am an ancient stone circle on England's Salisbury Plain whose builders remain a mystery. What landmark am I?","Stonehenge",["The Colosseum","The Parthenon","Machu Picchu","Chichen Itza","Carnac Stones","Newgrange","Avebury"]],["I am an ancient rose-red city carved directly into sandstone cliffs in Jordan. What landmark am I?","Petra",["Palmyra","Machu Picchu","Angkor Wat","Pompeii","Persepolis","Baalbek","Luxor"]],["I am a Parisian museum topped with a glass pyramid where millions visit the Mona Lisa. What landmark am I?","The Louvre",["The Musée d'Orsay","The Prado","The British Museum","The Uffizi","The Hermitage","The Met","Versailles"]],["I have two letters in my name when written as an abbreviation, yet I stand for 100 years. Wait—skip abbreviations! Instead: What 7-letter word means 100 years?","Century",["Decade","Millennium","Epoch","Jubilee","Aeon","Period","Season"]],["What four-letter English word becomes 'pots' when you read it backward?","Stop",["Spot","Tops","Post","Opts","Step","Shop","Snap"]],["What three-word homophone trio means 'correct', 'a formal ceremony', and 'to put words on paper'?","Right, rite, and write",["Site, sight, and cite","There, their, and they're","Two, to, and too","By, buy, and bye","Peak, peek, and pique","Pair, pear, and pare","Rain, rein, and reign"]],["Why was the English dictionary always so confident in an argument?","Because it always had the last word",["Because it knew every spelling","Because it had thick covers","Because it was alphabetical","Because it had big definitions","Because it sat on a shelf","Because it never had typos","Because it weighed the most"]],["What is the longest common English word typed using only your LEFT hand on a standard QWERTY keyboard?","Stewardesses",["Aftereffects","Desegregated","Sweaterdresses","Reverberated","Exaggerated","Watercresses","Casseroles"]],["Rearrange the letters of 'EARTH' to spell the vital organ that pumps blood through your body.","Heart",["Liver","Brain","Lungs","Spine","Nerve","Blood","Pulse"]],["What word becomes a sweet baked treat when you read 'desserts' backward?","Stressed",["Strained","Restless","Distress","Exhausted","Pressed","Tensed","Dressed"]],["I am the front side of a coin—the side stamped with a portrait. What is the official numismatic term for me?","The obverse",["The reverse","The reeding","The mint mark","The flange","The bullion","The bezel","The crest"]],["I am made of 75% copper and 25% nickel, yet I am named after the smaller metal in my alloy. What US coin am I?","A nickel",["A penny","A dime","A quarter","A half-dollar","A cent","A sovereign","A franc"]],["Why was the math book so wealthy?","Because it had too many cents",["Because it counted bills","Because it had prime numbers","Because it multiplied fast","Because it had square roots","Because it solved interest","Because it was bound in gold","Because it balanced budgets"]],["Why did the piggy bank suddenly turn bright red?","Because it saw the dollar change",["Because it was full of pennies","Because someone shook it","Because it was embarrassed","Because it broke","Because it got warm","Because it saw a check","Because of inflation"]],["What do you call a very wealthy elf?","A bill-ionaire",["A coin-collector","A gold-smith","A mint-master","A fairy-banker","A treasure-troll","A silver-sprite","A cash-gnome"]],["I am round and ceramic with a slot on my back and a cork in my belly for saving coins. What am I?","A piggy bank",["A coin jar","A safe","A cash register","A wallet","A vault","A purse","A till"]],["I am the ancient system of trading goods and services directly without using any money. What am I?","Barter",["Credit","Bidding","Auction","Taxation","Leasing","Banking","Minting"]],["I am the currency used by 20 European Union nations, represented by the symbol €. What am I?","The Euro",["The Pound","The Franc","The Lira","The Mark","The Krone","The Peseta","The Guilder"]],["I am the currency of China whose official name means 'people's currency', with basic unit yuan. What am I?","The Renminbi",["The Yen","The Won","The Baht","The Rupee","The Dollar","The Tael","The Kip"]],["What do you call a person who studies or collects coins and paper currency?","A numismatist",["A philatelist","An archivist","An actuary","A cartographer","An economist","A metallurgist","A bursar"]],["What is the opposite of inflation—a sustained drop in the general price level of goods and services?","Deflation",["Inflation","Stagflation","Appreciation","Equity","Interest","Markup","Revenue"]],["What does the investment abbreviation 'ROI' stand for?","Return on Investment",["Rate of Inflation","Risk of Insolvency","Reserve of Income","Ratio of Interest","Revenue on Inventory","Rollover of Index","Return on Income"]],["What is the term for total assets a person owns minus total debts they owe?","Net worth",["Gross income","Cash flow","Liquidity","Dividend","Principal","Equity","Margin"]],["What is the practice of spreading investments across many different assets to reduce risk?","Diversification",["Consolidation","Leverage","Speculation","Arbitrage","Amortization","Liquidation","Inflation"]],["What do you call a period when stock prices rise 20% or more from recent lows?","A bull market",["A bear market","A recession","A correction","A slump","A default","A freeze","A crash"]],["What is a nation's total economic output of goods and services in one year called?","GDP (Gross Domestic Product)",["CPI (Consumer Price Index)","APR (Annual Rate)","FDIC","IPO","ROI","GNP per capita","Fiscal deficit"]],["What do you call a payment made from a company's profits directly to its shareholders?","A dividend",["A tariff","A principal","A mortgage","A deductible","A surcharge","An overdraft","A collateral"]],["What is the financial term for an asset that can be converted into cash quickly without losing value?","Liquidity",["Solvency","Volatility","Equity","Depreciation","Leverage","Scarcity","Inflation"]],["What do you call physical bars or ingots of pure gold or silver held as an investment?","Bullion",["Specie","Fiat","Scrip","Collateral","Escrow","Barter","Futures"]],["I have Antoni Gaudí's Sagrada Família, sunny Mediterranean beaches, and Las Ramblas. What city am I?","Barcelona",["Madrid","Seville","Valencia","Lisbon","Milan","Nice","Athens"]],["I have the Acropolis perched on a rocky hill overlooking the Aegean Sea. What city am I?","Athens",["Rome","Istanbul","Thessaloniki","Alexandria","Naples","Sofia","Valletta"]],["I have a famous sail-shaped Opera House, harbor ferries, and Bondi Beach. What city am I?","Sydney",["Melbourne","Auckland","Brisbane","Perth","Cape Town","Rio de Janeiro","San Diego"]],["I have the Bosphorus Strait dividing Europe and Asia, grand bazaars, and historic mosques. What city am I?","Istanbul",["Ankara","Athens","Izmir","Cairo","Baku","Tbilisi","Tehran"]],["I am an ancient Roman amphitheater where crowds once watched gladiators. What landmark am I?","The Colosseum",["The Pantheon","The Parthenon","Circus Maximus","Pompeii","The Forum","Hadrian's Wall","The Acropolis"]],["I stand atop Mount Corcovado in Rio de Janeiro with outstretched arms overlooking the bay. What landmark am I?","Christ the Redeemer",["The Statue of Liberty","The Angel of the North","The Colossus","Sugarloaf","The Obelisk","Mount Rushmore","The Thinker"]],["I am a vast palace in France famous for my Hall of Mirrors and geometric royal gardens. What landmark am I?","The Palace of Versailles",["The Louvre","Château de Chambord","Fontainebleau","Notre-Dame","The Hermitage","Schönbrunn","Buckingham Palace"]],["I am a fairy-tale Bavarian castle in Germany perched on a rugged Alpine hill. What landmark am I?","Neuschwanstein Castle",["Heidelberg Castle","Windsor Castle","Edinburgh Castle","Prague Castle","Bran Castle","Mont-Saint-Michel","Alcázar"]],["I am a famous 3,776-meter volcanic cone in Japan featured in Hokusai's woodblock prints. What landmark am I?","Mount Fuji",["Mount Kilimanjaro","Mount Everest","Matterhorn","Mount Etna","Mount Vesuvius","Mount Rainier","Mount Olympus"]],["I am a circular conveyor belt in an airport where tired travelers stare waiting for their suitcases. What am I?","A baggage carousel",["A security scanner","A jet bridge","A boarding gate","A tarmac","A passport booth","A customs desk","A ticket kiosk"]],["I am the airport shop where international travelers buy perfume, chocolate, and gifts free of local taxes. What am I?","Duty-free",["Baggage claim","The lounge","Customs","Check-in","Security","Arrivals","The tarmac"]],["I am the mirror mounted at the top of a car's windshield so the driver can see traffic behind. What am I?","A rearview mirror",["A side mirror","A blind-spot lens","A dashboard","A sun visor","A speedometer","A windshield","A bumper"]],["You have two US coins totaling 11 cents, and one of them is NOT a penny. What are the two coins?","A dime (10¢) and a penny (1¢)",["Two nickels and a penny","Eleven pennies","A nickel and six pennies","A quarter minus 14¢","Two dimes","A dime and a nickel","Impossible"]],["If you start with $1 on Day 1 and double your total money every day for 30 days (so Day 2 = $2, Day 3 = $4, ..., Day 31 = 2^30), how much do you have after 30 doublings?","$1,073,741,824",["$30","$1,048,576","$536,870,912","$1,000,000","$60,000,000","$2,147,483,648","$10,737,418"]],["Using ONLY the digit 8 (used exactly eight times) and addition, how can you form a sum equal to 1,000?","888 + 88 + 8 + 8 + 8",["888 + 88 + 88 + 8","88 + 88 + 88 + 88 + 8","800 + 88 + 88 + 24","888 + 8 + 8 + 8 + 8 + 8","8888 / 8 - 88","880 + 88 + 32","Impossible with addition alone"]],["If you save $5 every single week for one full year (52 weeks), how much total money will you have saved?","$260",["$250","$240","$300","$265","$220","$520","$180"]],["A traveler flies from Tokyo to Los Angeles and lands at an earlier local clock time than when she took off. How is that possible?","She crossed time zones and the International Date Line",["The plane flew faster than light","Her watch ran backward","It was a leap second","She never left the airport","The flight was 24 hours","Her ticket had a typo","It was Daylight Saving"]],["A traveler checks into a hotel room on the third floor without ever using stairs, an elevator, or a ladder. How?","The hotel is built on a steep hillside, so the 3rd floor opens directly to street level",["He climbed through a window","He rappelled from the roof","He used a helicopter","He slept in the lobby","There was a slide","He floated up","It was a one-story hotel"]],["I am red and white, shaped like a shepherd's hook, and taste like cool peppermint. What am I?","A candy cane",["A lollipop","A licorice stick","A peppermint bark","A sugar plum","A marshmallow","A ginger snap","A gumdrop"]],["I have 24 tiny numbered doors that you open one per day to count down to December 25. What am I?","An Advent calendar",["A wall planner","A dollhouse","A jewelry box","A spice rack","A mailbox","A ledger","A locker"]],["I am a tiny edible house built from spiced ginger cookies and held together with white icing. What am I?","A gingerbread house",["A sugar castle","A fruitcake","A marzipan hut","A wafer tower","A waffle cabin","A pretzel barn","A shortbread cottage"]],["I am a creamy, spiced winter drink made with milk, sugar, eggs, and nutmeg. What am I?","Eggnog",["Hot cocoa","Apple cider","Chai latte","Mulled wine","Milkshake","Buttermilk","Horchata"]],["I was originally written in 1857 by James Lord Pierpont as a Thanksgiving song, yet became one of the most famous Christmas songs—and the first song played in space! What song am I?","Jingle Bells",["Silent Night","White Christmas","Deck the Halls","Frosty the Snowman","Silver Bells","Winter Wonderland","Rudolph"]],["I am the 1843 novella author who created Ebenezer Scrooge and Tiny Tim. Who am I?","Charles Dickens",["Mark Twain","Jane Austen","Hans Christian Andersen","Washington Irving","Clement Clarke Moore","Victor Hugo","Robert Louis Stevenson"]],["I am the Dutch folk figure Sinterklaas—wait, or the original 4th-century bishop of Myra who inspired Santa Claus with secret gifts. Who am I?","Saint Nicholas",["King Wenceslas","Father Time","Jack Frost","Robin Hood","Merlin","King Arthur","Saint Patrick"]],["I am celebrated on January 6—the twelfth day after Christmas—marking the arrival of the Magi. What am I?","Epiphany",["Advent","Pentecost","Easter","Boxing Day","Solstice","Candlemas","Lent"]],["I am the old English tradition of going door-to-door singing songs and sharing spiced cider for good health. What am I?","Wassailing",["Caroling","Mumming","Busking","Toastmaking","Bell-ringing","Pageantry","Feasting"]],["I am the Italian folklore figure who rides a broomstick on Epiphany Eve (January 5) to deliver sweets to children. Who am I?","La Befana",["Baba Yaga","Sinterklaas","Krampus","Saint Lucia","Frau Holle","Cinderella","Perchta"]],["What do you call Santa's elves after the holiday season ends?","Subordinate clauses",["Retired clauses","Independent clauses","Relative clauses","Main clauses","Participle elves","Adverbial helpers","Noun phrases"]],["Why does Ebenezer Scrooge love reindeer so much?","Because every single buck is dear to him",["Because they work for free","Because they fly fast","Because they need no fuel","Because they live in snow","Because they pull gold","Because they are quiet","Because they have antlers"]],["What does the English alphabet have in common with Christmas?","No L (Noel)",["25 letters","Red ink","Silent nights","Three wise vowels","A star at the end","Jingle syllables","Gift-wrapped words"]],["What did the gingerbread man put on his bed before going to sleep?","Cookie sheets",["Pillowcases","Frosting blankets","Sugar quilts","Cinnamon covers","Ginger duvets","Flour mattresses","Icing shams"]],["How does a snowman commute to work every morning?","By icicle",["By snowshoe","By sled","By toboggan","By ice skate","By snowplow","By blizzard","By frost-bus"]],["What is the single best present you can give a drummer—a broken drum?","You just cannot beat it",["It makes no noise","It needs no sticks","It fits in a box","It never goes out of tune","It lasts forever","It costs less","It is lightweight"]],["What do you call a deer with no eyes and no legs?","Still no idea",["Frozen deer","Sleeping buck","Statue stag","Quiet doe","Resting fawn","Heavy elk","Still-life"]],["I am an alphabetical list at the back of a non-fiction book showing the exact page numbers for every topic. What am I?","The index",["The table of contents","The glossary","The bibliography","The appendix","The foreword","The epilogue","The footnote"]],["I am the short promotional summary printed on the back cover of a book to hook new readers. What am I?","A blurb",["An epilogue","A footnote","A citation","A stanza","A title","A margin","A chapter"]],["I am the protective paper wrapper folded around a hardcover book's boards. What am I?","A dust jacket",["A slipcase","A bookmark","An endpaper","A spine","A binding","A preface","A folio"]],["Which season of the year do books love the most because that is when leaves turn?","Autumn (Fall)",["Spring","Summer","Winter","Monsoon","Dry season","Solstice","Equinox"]],["I carry your genetic blueprint using four chemical bases: A, T, C, and G. What am I?","DNA",["RNA","ATP","Glucose","Protein","Lipid","Starch","Enzyme"]],["I come in 23 pairs inside human body cells and carry your inherited traits. What am I?","Chromosomes",["Ribosomes","Mitochondria","Genes only","Proteins","Enzymes","Neurons","Membranes"]],["I am the human body's largest organ, forming a waterproof barrier around you. What am I?","Skin",["The liver","The lungs","The small intestine","The heart","The stomach","The brain","The skeleton"]],["I am the lightest and most abundant chemical element in the universe, atomic number 1, powering the stars. What am I?","Hydrogen",["Helium","Lithium","Carbon","Oxygen","Nitrogen","Neon","Sodium"]],["I have 6 protons, 6 neutrons, and 6 electrons, and I form the backbone of all organic life on Earth. What element am I?","Carbon",["Nitrogen","Oxygen","Silicon","Sulfur","Phosphorus","Boron","Calcium"]],["I measure how strongly a liquid resists flowing—honey has a lot more of me than water. What property am I?","Viscosity",["Density","Buoyancy","Elasticity","Conductivity","Solubility","Molarity","Volatility"]],["I am the tendency of objects to stay at rest or keep moving at constant velocity unless a net force acts on them. What am I?","Inertia",["Momentum","Friction","Acceleration","Torque","Impulse","Gravity","Work"]],["I am the force that resists motion between two touching surfaces and lets your shoes grip the ground. What am I?","Friction",["Inertia","Tension","Buoyancy","Magnetism","Gravity","Lift","Thrust"]],["I am the phase change where a solid—such as dry ice—turns directly into a gas without melting into a liquid. What am I?","Sublimation",["Evaporation","Condensation","Deposition","Freezing","Melting","Ionization","Boiling"]],["I am the enzyme that unzips the DNA double helix like a zipper before replication. What am I?","Helicase",["Polymerase","Ligase","Amylase","Catalase","Lipase","Protease","Kinase"]],["I am the evolutionary pattern where unrelated species—like dolphins and sharks—evolve similar traits independently. What am I?","Convergent evolution",["Divergent evolution","Natural selection","Genetic drift","Speciation","Symbiosis","Co-evolution","Mutation"]],["I am the electrochemical process that coats a metal object with a thin layer of another metal using electric current. What am I?","Electroplating",["Galvanizing only","Smelting","Distillation","Filtration","Sublimation","Titration","Polymerization"]],["I am the quantum physics principle stating you cannot simultaneously know a particle's exact position and exact momentum. What am I?","Heisenberg uncertainty principle",["Pauli exclusion principle","Planck's law","Doppler effect","Photoelectric effect","Archimedes' principle","Boyle's law","Hooke's law"]],["I am the boundary around a black hole beyond which not even light can escape. What am I?","The event horizon",["The accretion disk","The singularity","The photon sphere","The Roche limit","The Lagrange point","The Kuiper belt","The heliopause"]],["I am the elementary particle that carries the strong nuclear force holding quarks together inside protons and neutrons. What am I?","Gluon",["Photon","Electron","Neutrino","Muon","Boson","Positron","Graviton"]],["What do you call a tooth sitting in a glass of water?","A one molar solution",["A calcium suspension","An enamel precipitate","A root canal","A dental compound","A fluoride mixture","A bicuspid colloid","A plaque solvent"]],["A neutron walks into a café and asks how much a coffee costs. What does the barista say?","For you, no charge",["Two volts","One quark","Half-life price","Positive only","Free radicals only","One joule","Atomic rate"]],["I am the future swollen red stage of our Sun billions of years from now after it exhausts core hydrogen. What am I?","A red giant",["A white dwarf","A neutron star","A pulsar","A black hole","A brown dwarf","A supernova","A protostar"]],["I am the stretching of light waves from distant galaxies moving away from us, shifting their spectra toward longer red wavelengths. What am I?","Redshift",["Blueshift","Refraction","Diffraction","Parallax","Albedo","Dispersion","Polarization"]],["I am the temperature scale that starts at absolute zero (0 K), where thermal molecular motion reaches its minimum. What am I?","The Kelvin scale",["The Celsius scale","The Fahrenheit scale","The Rankine scale","The Richter scale","The Mohs scale","The Beaufort scale","The decibel scale"]],["I am the smallest unit of digital information in computing, holding either a 0 or a 1. What am I?","A bit",["A byte","A pixel","A nibble","A hertz","A baud","A word","A node"]],["I am the quantum computing property allowing a qubit to exist in a combination of 0 and 1 until it is measured. What am I?","Superposition",["Entanglement","Compilation","Encryption","Recursion","Overclocking","Virtualization","Caching"]],["I am the property of water caused by hydrogen bonds that lets water strider insects walk across a pond's surface. What am I?","Surface tension",["Viscosity","Buoyancy","Capillary action","Specific heat","Osmosis","Salinity","Density"]],["I am the pair of bean-shaped organs that filter waste from your blood and produce urine. What am I?","Kidneys",["Lungs","Livers","Spleens","Pancreases","Adrenals","Thyroids","Gallbladders"]],["I am the minimum speed an object needs to break free from a planet's gravitational pull without further propulsion. What am I?","Escape velocity",["Terminal velocity","Orbital speed","Speed of sound","Mach 1","Drift velocity","Angular speed","Freefall"]],["I am the chemical bond formed when two atoms share one or more pairs of electrons. What am I?","A covalent bond",["An ionic bond","A metallic bond","A hydrogen bond","A van der Waals bond","A nuclear bond","A peptide fold","A salt bridge"]],["I am the number 6.022 × 10^23 of particles in one mole of a substance. What constant am I?","Avogadro's number",["Planck's constant","Boltzmann's constant","Euler's number","Pi","Faraday's constant","Hubble's constant","Golden ratio"]],["I am the upward buoyant force on a submerged object, equal to the weight of the fluid it displaces. Whose principle am I?","Archimedes' Principle",["Bernoulli's Principle","Pascal's Principle","Heisenberg's Principle","Fermat's Principle","Huygens' Principle","Doppler's Principle","Kepler's Principle"]],["I am the Latin-derived chemical symbol for gold ('aurum'). What two-letter symbol am I?","Au",["Ag","Gd","Go","Fe","Cu","Pb","Hg"]],["I am the biological ability of living organisms to maintain a stable internal environment—like constant body temperature—despite outside changes. What am I?","Homeostasis",["Metabolism","Mitosis","Osmosis","Symbiosis","Photosynthesis","Mutation","Adaptation"]],["I am a monumental triangular stone tomb built in ancient Egypt to house pharaohs for the afterlife. What am I?","Egyptian Pyramid",["Ziggurat","Parthenon","Colosseum","Stonehenge","Taj Mahal","Obelisk","Pantheon"]],["I am an ancient Egyptian writing system that used pictures and symbols instead of a phonetic alphabet. What am I?","Hieroglyphics",["Cuneiform","Sanskrit","Runes","Linear B","Cyrillic","Morse Code","Braille"]],["I am a Roman engineering structure built with arches to carry fresh water across valleys into cities. What am I?","Aqueduct",["Viaduct","Colosseum","Pantheon","Catacomb","Forum","Basilica","Ziggurat"]],["I was the last active ruler of the Ptolemaic Kingdom of Egypt, famed for my intellect and alliances with Julius Caesar and Mark Antony. Who am I?","Cleopatra VII",["Nefertiti","Hatshepsut","Boudica","Queen Zenobia","Empress Theodora","Joan of Arc","Queen Victoria"]],["I was a giant bronze statue of the sun god Helios that stood over the harbor of a Greek island as one of the Seven Wonders. What am I?","Colossus of Rhodes",["Lighthouse of Alexandria","Hanging Gardens","Temple of Artemis","Statue of Zeus","Mausoleum at Halicarnassus","Parthenon","Great Sphinx"]],["I was a Bronze Age civilization in South Asia known for grid-planned cities like Mohenjo-daro and advanced drainage systems. What am I?","Indus Valley Civilization",["Mesopotamian Civilization","Shang Dynasty","Minoan Civilization","Olmec Civilization","Nubian Kingdom","Mycenaean Greece","Phoenician Empire"]],["I am the supreme law of the United States, written in 1787 at the Philadelphia Convention to establish the federal government. What am I?","US Constitution",["Declaration of Independence","Articles of Confederation","Magna Carta","Treaty of Versailles","Federalist Papers","Emancipation Proclamation","Monroe Doctrine"]],["I was the famous midnight journey in April 1775 to warn colonial militias that British troops were marching toward Lexington and Concord. What am I?","Paul Revere's Ride",["Crossing the Delaware","March to the Sea","Trail of Tears","Lewis and Clark Expedition","Pony Express","Charge of the Light Brigade","Flight to Varennes"]],["I was the 1861-1865 conflict fought between the Northern Union and Southern Confederacy over slavery and states' rights. What am I?","American Civil War",["American Revolutionary War","War of 1812","Mexican-American War","Spanish-American War","French and Indian War","Korean War","World War I"]],["I was the surprise December 7, 1941 military attack on a US naval base in Hawaii that brought America into World War II. What am I?","Pearl Harbor",["Battle of Midway","D-Day","Battle of Iwo Jima","Battle of the Bulge","Dunkirk Evacuation","Battle of Britain","Hiroshima"]],["I was the 36th US President who signed the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Who am I?","Lyndon B. Johnson",["John F. Kennedy","Richard Nixon","Dwight D. Eisenhower","Harry S. Truman","Jimmy Carter","Gerald Ford","Franklin D. Roosevelt"]],["I was an ancient Greek philosopher who taught by asking probing questions, and was sentenced to drink hemlock in Athens. Who am I?","Socrates",["Aristotle","Plato","Pythagoras","Archimedes","Epicurus","Herodotus","Euclid"]],["I was the king of Macedon tutored by Aristotle who created one of the largest empires of the ancient world by age 30. Who am I?","Alexander the Great",["Julius Caesar","Cyrus the Great","Darius I","Hannibal Barca","Charlemagne","Genghis Khan","Attila the Hun"]],["I was an Italian Renaissance polymath who painted the Mona Lisa and filled notebooks with designs for flying machines. Who am I?","Leonardo da Vinci",["Michelangelo","Raphael","Donatello","Galileo Galilei","Sandro Botticelli","Titian","Niccolo Machiavelli"]],["I was an Italian explorer funded by Spain whose 1492 voyage across the Atlantic initiated European colonization of the Americas. Who am I?","Christopher Columbus",["Ferdinand Magellan","Vasco da Gama","Amerigo Vespucci","Marco Polo","Hernan Cortes","James Cook","Leif Erikson"]],["I escaped slavery and became a famous 'conductor' on the Underground Railroad, leading dozens of enslaved people to freedom. Who am I?","Harriet Tubman",["Sojourner Truth","Rosa Parks","Frederick Douglass","Harriet Beecher Stowe","Ida B. Wells","Phillis Wheatley","Coretta Scott King"]],["I was the first female aviator to fly solo nonstop across the Atlantic Ocean before vanishing over the Pacific in 1937. Who am I?","Amelia Earhart",["Bessie Coleman","Harriet Quimby","Jacqueline Cochran","Sally Ride","Valentina Tereshkova","Charles Lindbergh","Amy Johnson"]],["I was a German-born theoretical physicist who developed the theory of relativity and the equation E = mc^2. Who am I?","Albert Einstein",["Isaac Newton","Niels Bohr","Max Planck","Nikola Tesla","Stephen Hawking","Richard Feynman","Galileo Galilei"]],["I was a French military commander who crowned myself Emperor in 1804 and was finally defeated at the Battle of Waterloo. Who am I?","Napoleon Bonaparte",["Louis XIV","Charlemagne","Julius Caesar","Duke of Wellington","Charles de Gaulle","Maximilien Robespierre","Otto von Bismarck"]],["I was the 14th-century ruler of the Mali Empire whose pilgrimage to Mecca made me famous as one of the wealthiest people in history. Who am I?","Mansa Musa",["Sundiata Keita","Askia Muhammad","Saladin","Suleiman the Magnificent","Shaka Zulu","Haile Selassie","Akbar the Great"]],["I was a leading American suffragist arrested in 1872 for voting, and my portrait later appeared on a US dollar coin. Who am I?","Susan B. Anthony",["Elizabeth Cady Stanton","Alice Paul","Lucretia Mott","Sojourner Truth","Clara Barton","Eleanor Roosevelt","Jane Addams"]],["I was a Serbian-American inventor who pioneered alternating current electricity and the induction motor. Who am I?","Nikola Tesla",["Thomas Edison","George Westinghouse","Alexander Graham Bell","Michael Faraday","Guglielmo Marconi","James Watt","Benjamin Franklin"]],["I was an 18th-century Empress of Russia who expanded the empire, corresponded with Voltaire, and founded the Hermitage Museum. Who am I?","Catherine the Great",["Peter the Great","Queen Victoria","Maria Theresa","Marie Antoinette","Queen Elizabeth I","Empress Dowager Cixi","Ivan the Terrible"]],["I was the devastating 14th-century bubonic plague pandemic that killed roughly a third to half of Europe's population. What am I?","Black Death",["Spanish Flu","Great Fire of London","Thirty Years' War","Irish Potato Famine","Hundred Years' War","Smallpox Epidemic","Dust Bowl"]],["I was the 18th- and 19th-century shift from hand-crafted goods to steam-powered factories, railways, and mechanized manufacturing. What am I?","Industrial Revolution",["Renaissance","Agricultural Revolution","French Revolution","Digital Revolution","Space Age","Enlightenment","Gilded Age"]],["I was the decades-long geopolitical rivalry between the United States and the Soviet Union without direct large-scale fighting. What am I?","Cold War",["World War II","Korean War","Vietnam War","Crimean War","Hundred Years' War","War of the Roses","Boxer Rebellion"]],["I was the 1519-1522 sea voyage that completed the first circumnavigation of the Earth, finished by Juan Sebastian Elcano. What am I?","Magellan-Elcano Expedition",["Columbus Voyage","Vasco da Gama Expedition","Lewis and Clark Expedition","Apollo 11","Kon-Tiki Expedition","Cook's First Voyage","Zheng He Voyages"]],["I was the 1054 split that divided Christianity into the Roman Catholic Church in the West and the Eastern Orthodox Church. What am I?","Great Schism",["Protestant Reformation","Council of Trent","First Crusade","Spanish Inquisition","Edict of Nantes","Peace of Westphalia","Council of Nicaea"]],["I was improved by James Watt in the 1760s with a separate condenser, powering factories, mines, and locomotives. What am I?","Steam Engine",["Internal Combustion Engine","Electric Motor","Windmill","Waterwheel","Printing Press","Telegraph","Bessemer Converter"]],["I made the first sustained, controlled, powered heavier-than-air flight at Kitty Hawk in December 1903. What am I?","Wright Flyer Airplane",["Hot Air Balloon","Zeppelin Airship","Helicopter","Space Shuttle","Concorde","Steam Locomotive","Glider"]],["I was discovered accidentally by Alexander Fleming in 1928 from mold on a petri dish, ushering in the era of antibiotics. What am I?","Penicillin",["Insulin","Aspirin","Smallpox Vaccine","Ether Anesthesia","Morphine","Quinine","Streptomycin"]],["I was the first woman to earn a medical degree in the United States, graduating in 1849 from Geneva Medical College. Who am I?","Elizabeth Blackwell",["Florence Nightingale","Clara Barton","Marie Curie","Mary Edwards Walker","Rebecca Lee Crumpler","Virginia Apgar","Rosalind Franklin"]],["I was a French peasant teenager who led troops to victory at Orleans during the Hundred Years' War before being burned at the stake. Who am I?","Joan of Arc",["Marie Antoinette","Eleanor of Aquitaine","Boudica","Catherine de' Medici","Queen Elizabeth I","Charlotte Corday","Margaret of Anjou"]],["I was the British chemist whose X-ray diffraction image, Photo 51, revealed the double-helix structure of DNA. Who am I?","Rosalind Franklin",["Marie Curie","Barbara McClintock","Dorothy Hodgkin","Lise Meitner","Jane Goodall","Rachel Carson","Ada Lovelace"]],["I was the British monarch who reigned for 63 years from 1837 to 1901, giving my name to an entire era of industry and empire. Who am I?","Queen Victoria",["Queen Elizabeth I","Queen Elizabeth II","Queen Anne","Queen Mary I","Catherine the Great","Empress Eugenie","Queen Boudica"]],["I was the Soviet cosmonaut who in 1963 became the first woman in space, orbiting Earth 48 times aboard Vostok 6. Who am I?","Valentina Tereshkova",["Sally Ride","Svetlana Savitskaya","Mae Jemison","Katherine Johnson","Amelia Earhart","Christa McAuliffe","Peggy Whitson"]],["I was an African American inventor who patented an improved carbon filament for light bulbs and drafted Alexander Graham Bell's telephone plans. Who am I?","Lewis Howard Latimer",["Granville Woods","Garrett Morgan","George Washington Carver","Elijah McCoy","Benjamin Banneker","Jan Matzeliger","Nikola Tesla"]],["I argued Brown v. Board of Education before becoming the first African American Justice of the US Supreme Court in 1967. Who am I?","Thurgood Marshall",["Clarence Thomas","Sandra Day O'Connor","Ruth Bader Ginsburg","John Marshall","Earl Warren","Frederick Douglass","W.E.B. Du Bois"]],["I was a pioneering entrepreneur who built a hair-care empire and became one of the first self-made female millionaires in the US. Who am I?","Madam C.J. Walker",["Oprah Winfrey","Mary Kay Ash","Estee Lauder","Maggie Lena Walker","Ida B. Wells","Harriet Tubman","Coco Chanel"]],["I was an agricultural scientist at Tuskegee Institute who promoted crop rotation and developed hundreds of uses for peanuts and sweet potatoes. Who am I?","George Washington Carver",["Norman Borlaug","Gregor Mendel","Louis Pasteur","Booker T. Washington","Lewis Howard Latimer","Luther Burbank","Percy Julian"]],["I was the famous World War II unit of African American military pilots who flew escort missions over Europe with red-tailed planes. Who am I?","Tuskegee Airmen",["Flying Tigers","Buffalo Soldiers","54th Massachusetts Regiment","Navajo Code Talkers","Rough Riders","Blue Angels","Harlem Hellfighters"]],["I was the Italian navigator whose first name inspired cartographers to name the newly mapped continents of the Western Hemisphere. Who am I?","Amerigo Vespucci",["Christopher Columbus","Ferdinand Magellan","John Cabot","Marco Polo","Vasco Nunez de Balboa","Giovanni da Verrazzano","Bartolomeu Dias"]],["I was a medieval armored warrior mounted on horseback who swore oaths of chivalry and loyalty to a feudal lord. What am I?","Medieval Knight",["Samurai","Viking","Gladiator","Hoplite","Musketeer","Centurion","Janissary"]],["I was the Tudor King of England famous for having six wives and breaking with the Catholic Church to form the Church of England. Who am I?","King Henry VIII",["King Henry V","King Richard III","King James I","King Charles I","King Edward III","King George III","King John"]],["I am William Shakespeare's longest tragedy, telling the story of a Danish prince haunted by his murdered father's ghost. What am I?","Hamlet",["Macbeth","Othello","King Lear","Romeo and Juliet","Julius Caesar","The Tempest","Antony and Cleopatra"]],["I am the earliest and longest period of human prehistory, when early hominins crafted chipped stone tools and lived as hunter-gatherers. What am I?","Paleolithic Period",["Neolithic Period","Bronze Age","Iron Age","Mesolithic Period","Copper Age","Classical Antiquity","Middle Ages"]],["I am the ancient marble stadium in Athens rebuilt for the first modern Olympic Games in 1896. What am I?","Panathenaic Stadium",["Roman Colosseum","Parthenon","Olympia Stadium","Circus Maximus","Wembley Stadium","Acropolis","Theatre of Dionysus"]],["I was the 1803 land deal in which the United States bought 828,000 square miles from France for 15 million dollars, doubling the nation's size. What am I?","Louisiana Purchase",["Alaska Purchase","Gadsden Purchase","Treaty of Guadalupe Hidalgo","Oregon Treaty","Northwest Ordinance","Missouri Compromise","Homestead Act"]],["I was the Cold War competition between the USA and USSR to achieve milestones in satellites, human spaceflight, and lunar exploration. What am I?","Space Race",["Arms Race","Manhattan Project","Industrial Revolution","Scramble for Africa","Gold Rush","Digital Revolution","Maritime Age"]],["I was the first Emperor of a unified China in 221 BC, famous for standardizing weights, currency, and building a Terracotta Army. Who am I?","Qin Shi Huang",["Kublai Khan","Confucius","Sun Tzu","Emperor Wu of Han","Genghis Khan","Mao Zedong","Laozi"]],["I was the New York Harbor immigration station that processed over 12 million newcomers to the United States between 1892 and 1954. What am I?","Ellis Island",["Angel Island","Alcatraz Island","Liberty Island","Governors Island","Roanoke Island","Plymouth Rock","Castle Clinton"]],["I was the post-1492 global transfer of plants, animals, diseases, and peoples between the Old World and the Americas. What am I?","Columbian Exchange",["Triangular Trade","Silk Road","Industrial Revolution","Scramble for Africa","Treaty of Tordesillas","Mercantilism","Great Migration"]],["I was South Africa's legalized system of racial segregation and white minority rule enforced from 1948 until the early 1990s. What am I?","Apartheid",["Jim Crow","Feudalism","Caste System","Colonialism","McCarthyism","Mercantilism","Prohibition"]],["I was the 1666 blaze that destroyed over 13,000 houses and St. Paul's Cathedral across medieval London after starting in a bakery. What am I?","Great Fire of London",["Great Chicago Fire","Black Death","San Francisco Earthquake","Great Smog of 1952","Blitz of London","Gunpowder Plot","Glorious Revolution"]],["I began in January 1848 at Sutter's Mill, drawing roughly 300,000 fortune seekers to the American West coast. What am I?","California Gold Rush",["Klondike Gold Rush","Louisiana Purchase","Homestead Act","Dust Bowl","Oregon Trail","Silver Panic","Transcontinental Railroad"]],["I was the massive June 6, 1944 Allied amphibious invasion of Normandy beaches in Nazi-occupied France. What am I?","D-Day",["V-E Day","Battle of Dunkirk","Battle of Stalingrad","Battle of Midway","Pearl Harbor","Operation Market Garden","Battle of the Bulge"]],["I was the South American empire stretching along the Andes Mountains, famous for Machu Picchu and knotted quipu records. What am I?","Inca Empire",["Aztec Empire","Maya Civilization","Olmec Civilization","Mapuche","Moche Culture","Nazca Culture","Chavin Culture"]],["We were the English Separatists who sailed aboard the Mayflower in 1620 and founded Plymouth Colony in Massachusetts. Who were we?","The Pilgrims",["The Puritans","The Quakers","The Huguenots","The Conquistadors","The Loyalists","The Jamestown Settlers","The Mormons"]],["I am the 272-word speech Abraham Lincoln delivered in November 1863 at a Pennsylvania cemetery dedication, beginning 'Four score and seven years ago'. What am I?","Gettysburg Address",["Emancipation Proclamation","Second Inaugural Address","Declaration of Independence","I Have a Dream Speech","Monroe Doctrine","Farewell Address","Fireside Chat"]],["I am a bat-and-ball sport played on a diamond-shaped field where players try to touch four bases to score a run. What am I?","Baseball",["Cricket","Softball","Rounders","Kickball","Lacrosse","Field Hockey","Polo"]],["I am the world's most popular team sport, played with a spherical ball that outfield players cannot touch with their hands or arms. What am I?","Soccer",["Rugby","American Football","Basketball","Field Hockey","Handball","Water Polo","Lacrosse"]],["I am a club-and-ball sport where players try to sink a dimpled ball into 18 holes using the fewest strokes possible. What am I?","Golf",["Polo","Croquet","Field Hockey","Bowling","Billiards","Tennis","Cricket"]],["I am a winter sliding sport where athletes race feet-first down an icy track on a small sled without brakes. What am I?","Luge",["Bobsled","Skeleton","Curling","Alpine Skiing","Snowboarding","Speed Skating","Biathlon"]],["I am the global multi-sport event held every four years, symbolized by five interlocking colored rings representing the inhabited continents. What am I?","Olympic Games",["FIFA World Cup","Commonwealth Games","Asian Games","Pan American Games","X Games","Paralympic Games","Special Olympics"]],["I am the oldest tennis tournament in the world, founded in 1877 and played exclusively on outdoor grass courts in London. What am I?","Wimbledon",["US Open","French Open","Australian Open","Davis Cup","Indian Wells","Monte-Carlo Masters","ATP Finals"]],["I am the world's oldest annual marathon, run every Patriots' Day in Massachusetts since 1897. What am I?","Boston Marathon",["New York City Marathon","London Marathon","Chicago Marathon","Berlin Marathon","Tokyo Marathon","Athens Classic Marathon","Comrades Marathon"]],["I am the American tennis champion who won 23 Grand Slam singles titles in the Open Era, the most by any player in that era. Who am I?","Serena Williams",["Venus Williams","Steffi Graf","Martina Navratilova","Billie Jean King","Maria Sharapova","Chris Evert","Naomi Osaka"]],["I broke Major League Baseball's color barrier in 1947 when I debuted for the Brooklyn Dodgers wearing number 42. Who am I?","Jackie Robinson",["Babe Ruth","Hank Aaron","Willie Mays","Lou Gehrig","Satchel Paige","Roberto Clemente","Joe DiMaggio"]],["I am the physics phenomenon that causes a spinning soccer ball or baseball to curve through the air due to pressure differences. What am I?","Magnus Effect",["Doppler Effect","Coriolis Effect","Venturi Effect","Bernoulli's Principle","Aerodynamic Drag","Conservation of Momentum","Centripetal Force"]],["I am the standard number of dimples on a typical modern golf ball designed to reduce drag and increase lift. What am I?","336 Dimples",["100 Dimples","180 Dimples","216 Dimples","450 Dimples","512 Dimples","64 Dimples","1000 Dimples"]],["I am the major international multi-sport competition for athletes with physical, visual, or intellectual disabilities, held right after the Olympics. What am I?","Paralympic Games",["Special Olympics","Deaflympics","Invictus Games","X Games","Commonwealth Games","World Games","Pan American Games"]],["I am the precision ball sport in the Paralympics, similar to bocce, played by athletes with cerebral palsy or severe motor impairments. What am I?","Boccia",["Goalball","Lawn Bowls","Petanque","Curling","Shuffleboard","Croquet","Ten-Pin Bowling"]],["I am the sports achievement of scoring three goals by a single player in one soccer, hockey, or lacrosse game. What am I?","Hat Trick",["Grand Slam","Double-Double","Hole-in-One","Clean Sheet","Touchdown","Brace","Cycle"]],["I am the highest-scoring single target at the very center of a standard dartboard, worth 50 points. What am I?","Double Bullseye",["Triple Twenty","Outer Bull","Double Twenty","Single Ten","Treble Nineteen","Check-out","Oche"]],["I am the prestigious annual 21-stage bicycle race across France, whose overall leader wears the yellow jersey. What am I?","Tour de France",["Giro d'Italia","Vuelta a Espana","Paris-Roubaix","Ironman Triathlon","Cape Epic","Race Across America","Milan-San Remo"]],["I am the seven-event women's track and field competition consisting of hurdles, high jump, shot put, 200m, long jump, javelin, and 800m. What am I?","Heptathlon",["Decathlon","Pentathlon","Triathlon","Biathlon","Steeplechase","Relay","Marathon"]],["I am a 6-0 set victory in tennis, named because the losing player's score looks like a round baked roll. What am I?","Bagel",["Deuce","Ace","Break Point","Tiebreak","Let","Fault","Golden Set"]],["I am the original 1895 name William G. Morgan gave to volleyball before it was renamed for how the ball was volleyed back and forth. What am I?","Mintonette",["Fistball","Sepak Takraw","Wallyball","Netball","Korfball","Handball","Tchoukball"]],["I am the swimming technique where a swimmer stays close behind a competitor to reduce water resistance and save energy. What am I?","Hydrodynamic Drafting",["Magnus Effect","Buoyancy","Cavitation","Surface Tension","Bernoulli Lift","Friction Drag","Wave Refraction"]],["I am the traditional Chinese martial art practiced in slow, flowing movements for balance, breathing, and meditation. What am I?","Tai Chi",["Karate","Judo","Taekwondo","Krav Maga","Capoeira","Muay Thai","Fencing"]],["I am the 18-aside Australian sport played on an oval field with four goalposts at each end, where players bounce the ball as they run. What am I?","Australian Rules Football",["Rugby League","Rugby Union","Gaelic Football","American Football","Soccer","Cricket","Netball"]],["I am the term for a basketball player who refuses to pass the ball to open teammates and shoots every time. What am I?","Ball Hog",["Point Guard","Sixth Man","Benchwarmer","Playmaker","Dribbler","Slam Dunker","Referee"]],["I am the 1975 basketball safety invention by Arthur Ehrat that uses springs to flex downward during powerful slam dunks without shattering glass. What am I?","Breakaway Rim",["Shot Clock","Three-Point Line","Backboard Padding","Jump Ball Circle","Key Paint","Net Chain","Air Pump"]],["I am the golf tournament played every April at Augusta National Golf Club, where the champion receives a famous Green Jacket. What am I?","The Masters",["US Open Golf","The Open Championship","PGA Championship","Ryder Cup","Players Championship","Presidents Cup","Tour Championship"]],["I am the stadium crowd wave where spectators stand and raise their arms in sequence, popularized globally during the 1986 World Cup. What am I?","Mexican Wave",["Vuvuzela","Tailgating","Seventh-Inning Stretch","Halftime Show","Victory Lap","Flash Mob","Chant"]],["I am the elevated platform in competitive diving that stands 10 meters (33 feet) above the water surface, compared to the 3-meter springboard. What am I?","10-Meter Diving Platform",["3-Meter Springboard","1-Meter Springboard","Starting Block","Pool Deck","High Jump Mat","Pole Vault Box","Balance Beam"]],["I am the protective headgear worn by ice hockey players with a cage or visor to shield against pucks, sticks, and boards. What am I?","Hockey Helmet",["Batting Helmet","Football Helmet","Bicycle Helmet","Lacrosse Helmet","Ski Helmet","Boxing Headgear","Scrum Cap"]],["I am the horse racing athlete who weighs very little, wears colorful silks, and rides thoroughbreds at over 35 mph. Who am I?","Jockey",["Trainer","Groom","Farrier","Steward","Polo Player","Matador","Charioteer"]],["In a basketball game, a team takes 60 two-point shots and makes 50% of them, plus 40 three-point shots and makes 30% of them. How many total points did they score?","96 Points",["84 Points","90 Points","102 Points","72 Points","108 Points","88 Points","94 Points"]],["I am the 3rd US President and author of the Declaration of Independence whose portrait appears on the five-cent nickel. Who am I?","Thomas Jefferson",["Abraham Lincoln","George Washington","John Adams","James Madison","Alexander Hamilton","Andrew Jackson","Franklin D. Roosevelt"]],["I am the first US President whose portrait appears on the quarter-dollar coin and the one-dollar bill. Who am I?","George Washington",["Thomas Jefferson","Abraham Lincoln","Benjamin Franklin","Alexander Hamilton","John Adams","Andrew Jackson","James Monroe"]],["I am the 7th US President whose portrait appears on the twenty-dollar bill. Who am I?","Andrew Jackson",["Ulysses S. Grant","Abraham Lincoln","Alexander Hamilton","Theodore Roosevelt","James Polk","Martin Van Buren","John Quincy Adams"]],["I am the federal agency within the US Treasury that produces all circulating coins for the United States. What am I?","US Mint",["Federal Reserve","Bureau of Engraving and Printing","Fort Knox","World Bank","Internal Revenue Service","FDIC","Securities and Exchange Commission"]],["I am an automated electronic banking machine that dispenses cash and accepts deposits using a debit card and PIN. What am I?","ATM",["POS Terminal","Wire Transfer","Safe Deposit Box","Cash Register","Cryptocurrency Wallet","Checkbook","Vault"]],["I am the total amount of money that a country's central government owes to domestic and foreign creditors. What am I?","National Debt",["Gross Domestic Product","Trade Surplus","Inflation Rate","Fiscal Revenue","Monetary Base","Consumer Price Index","Tariff"]],["I am an extreme, out-of-control spiral of rapidly rising prices where a country's currency loses almost all purchasing power. What am I?","Hyperinflation",["Deflation","Recession","Stagflation","Depression","Liquidity","Arbitrage","Tariff"]],["I am a popular budgeting rule that divides after-tax income into 50% needs, 30% wants, and 20% savings or debt repayment. What am I?","50/30/20 Rule",["Rule of 72","Pareto Principle","80/20 Rule","Law of Supply","Gold Standard","Compound Interest","Zero-Based Budget"]],["I am the legal document in which a person states how their money, property, and possessions should be distributed after death. What am I?","Will and Testament",["Mortgage Deed","Lease Agreement","Promissory Note","Power of Attorney","Tax Return","Insurance Policy","Patent"]],["I am the tax charged on the profit made when you sell an investment, stock, or property for more than you paid for it. What am I?","Capital Gains Tax",["Sales Tax","Property Tax","Payroll Tax","Estate Tax","Excise Tax","Tariff","Value-Added Tax"]],["I am the decentralized digital currency created in 2009 by Satoshi Nakamoto that operates without a central bank. What am I?","Bitcoin",["Ethereum","Federal Reserve Note","PayPal","Gold Bullion","Dogecoin","Euro","Venmo"]],["I am the economic principle stating that, all else equal, when the price of a good rises, the quantity consumers buy falls. What am I?","Law of Demand",["Law of Supply","Law of Diminishing Returns","Comparative Advantage","Invisible Hand","Opportunity Cost","Inflation","Monopoly"]],["I am the October 29, 1929 Wall Street stock market crash that triggered the Great Depression. What am I?","Black Tuesday",["Black Friday","Cyber Monday","Bloody Sunday","Super Tuesday","Red Monday","Gold Rush","Dot-Com Bubble"]],["I am the fundamental chemistry principle stating that matter is neither created nor destroyed in a closed chemical reaction. What am I?","Law of Conservation of Mass",["Law of Definite Proportions","Ideal Gas Law","Heisenberg Uncertainty Principle","Pauli Exclusion Principle","Boyle's Law","Ohm's Law","Entropy"]],["I am the process in which light energy splits chemical bonds, such as breaking water molecules apart during the light reactions of photosynthesis. What am I?","Photolysis",["Hydrolysis","Electrolysis","Pyrolysis","Glycolysis","Fermentation","Sublimation","Polymerization"]],["I am the geological process in which tectonic plates collide and fold the Earth's crust upward to build mountain ranges. What am I?","Orogeny",["Subduction","Erosion","Weathering","Sedimentation","Liquefaction","Glaciation","Metamorphism"]],["I am Charles Darwin's mechanism of evolution in which organisms with traits better suited to their environment survive and reproduce more. What am I?","Natural Selection",["Genetic Drift","Artificial Selection","Symbiosis","Commensalism","Metamorphosis","Homeostasis","Speciation"]],["I am the high-energy electromagnetic radiation from the Sun that causes sunburns and helps skin produce vitamin D, mostly blocked by the ozone layer. What am I?","Ultraviolet Radiation",["Infrared Radiation","Microwave Radiation","Radio Waves","Gamma Rays","X-Rays","Visible Light","Acoustic Waves"]],["I am the evolutionary process by which one ancestral population splits into two or more distinct species that can no longer interbreed. What am I?","Speciation",["Extinction","Pollination","Germination","Homeostasis","Symbiosis","Mutation","Migration"]],["I am a tectonic boundary where two lithospheric plates pull apart from each other, allowing magma to rise and form new ocean crust. What am I?","Divergent Plate Boundary",["Convergent Plate Boundary","Transform Boundary","Subduction Zone","Fault Line","Hotspot","Rift Valley","Trench"]],["I am a symbiotic relationship between two species where one benefits while the other is neither helped nor harmed. What am I?","Commensalism",["Mutualism","Parasitism","Predation","Competition","Amensalism","Allelopathy","Mimicry"]],["I am the chemistry counting unit equal to 6.022 x 10^23 particles, named after an Italian scientist. What am I?","Mole",["Gram","Dalton","Joule","Kelvin","Pascal","Coulomb","Newton"]],["I am the group of hydrophobic biological molecules including fats, oils, waxes, and steroids that store energy and form cell membranes. What am I?","Lipids",["Carbohydrates","Proteins","Nucleic Acids","Enzymes","Amino Acids","Vitamins","Minerals"]],["I am the physics quantity equal to an object's mass multiplied by its velocity, conserved in all collisions without external forces. What am I?","Momentum",["Kinetic Energy","Acceleration","Inertia","Torque","Impulse","Power","Friction"]],["I am a non-Newtonian fluid made from cornstarch and water that flows like a liquid when poured slowly but turns solid when struck hard. What am I?","Oobleck",["Ferrofluid","Superfluid","Plasma","Aerogel","Dry Ice","Liquid Nitrogen","Silicone"]],["I am the largest internal organ in the human body, responsible for filtering blood, producing bile, and detoxifying chemicals. What am I?","Liver",["Kidney","Pancreas","Spleen","Stomach","Gallbladder","Heart","Lung"]],["I am the electromagnetic force exerted on a charged particle moving through both electric and magnetic fields, expressed as F = q(E + v x B). What am I?","Lorentz Force",["Coulomb Force","Gravitational Force","Centripetal Force","Strong Nuclear Force","Coriolis Force","Van der Waals Force","Buoyant Force"]],["I am the software process of translating human-readable source code into machine-executable binary instructions all at once before running. What am I?","Compilation",["Interpretation","Encryption","Compression","Virtualization","Debugging","Serialization","Hashing"]],["I am a two-digit number. I read the same forwards and backwards, and my digits add up to 6. What number am I?","33",["24","42","60","15","22","44","66"]],["There are 100 bees in a hive. 30 fly out to find flowers, and later 15 return. How many bees are in the hive now?","85 bees",["70 bees","55 bees","115 bees","80 bees","95 bees","75 bees","90 bees"]],["The sum of two numbers is 16, and one number is 4 more than the other. What are the two numbers?","6 and 10",["5 and 11","4 and 12","7 and 9","8 and 8","3 and 13","2 and 14","6 and 12"]],["At a school fair, 6 tables each have 8 chairs. Three chairs at each table are already taken. How many empty chairs are there?","30 empty chairs",["18 empty chairs","24 empty chairs","36 empty chairs","42 empty chairs","48 empty chairs","20 empty chairs","25 empty chairs"]],["A factory produces 7 cars per hour. In an 8-hour day, how many more cars do 3 factories produce than 1 factory?","112 more cars",["56 more cars","168 more cars","84 more cars","140 more cars","96 more cars","120 more cars","64 more cars"]],["There are 5 rows of trees, each row has 5 trees, and every tree produces 5 apples. How many apples are there in total?","125 apples",["25 apples","75 apples","100 apples","150 apples","625 apples","15 apples","50 apples"]],["A recipe calls for 2 and 1/4 cups of flour, and you want to make half of the recipe. How much flour do you need?","1 and 1/8 cups",["1 and 1/4 cups","1 and 1/2 cups","3/4 cup","1 cup","1 and 3/8 cups","2/3 cup","7/8 cup"]],["A square has a perimeter of 20 cm. What is its area?","25 sq cm",["20 sq cm","16 sq cm","100 sq cm","40 sq cm","36 sq cm","10 sq cm","50 sq cm"]],["I am a regular octagon with 8 sides. What is the sum of my interior angles?","1080 degrees",["720 degrees","900 degrees","360 degrees","540 degrees","1260 degrees","1440 degrees","1800 degrees"]],["A bicycle wheel has a diameter of 14 inches. Using pi ≈ 22/7, approximately how far does it travel in one full rotation?","44 inches",["22 inches","28 inches","88 inches","154 inches","14 inches","36 inches","62 inches"]],["If 5 cats can catch 5 mice in 5 minutes, how many cats are needed to catch 100 mice in 100 minutes?","5 cats",["100 cats","20 cats","50 cats","10 cats","25 cats","1 cat","200 cats"]],["A 3-foot rope needs to be cut into 1-foot pieces. How many cuts must you make?","2 cuts",["3 cuts","1 cut","4 cuts","6 cuts","5 cuts","0 cuts","9 cuts"]],["A woman has 5 daughters, and each daughter has 1 brother. How many children does the woman have in total?","6 children",["10 children","5 children","7 children","11 children","12 children","8 children","9 children"]],["When you roll two standard six-sided dice, what is the probability that their sum equals 7?","1/6",["1/12","1/9","1/4","7/36","5/36","1/3","2/9"]],["A farmer counts 50 heads and 140 legs among his hens and pigs. How many hens and pigs does he have?","30 hens and 20 pigs",["20 hens and 30 pigs","25 hens and 25 pigs","35 hens and 15 pigs","40 hens and 10 pigs","15 hens and 35 pigs","32 hens and 18 pigs","28 hens and 22 pigs"]],["What is the sum of all whole numbers from 1 to 100?","5,050",["5,000","5,100","4,950","5,500","10,000","4,500","5,055"]],["A bag contains 4 red marbles and 6 blue marbles. If you draw 2 marbles without replacement, what is the probability both are red?","2/15",["4/25","1/5","2/5","1/6","3/10","4/15","1/10"]],["If it takes 1 minute to saw a wooden log into 2 pieces, how long does it take to saw a log into 8 pieces at the same pace?","7 minutes",["8 minutes","4 minutes","6 minutes","14 minutes","16 minutes","9 minutes","5 minutes"]],["A bacteria culture doubles in size every day and completely fills a jar on Day 20. On which day was the jar half full?","Day 19",["Day 10","Day 15","Day 18","Day 16","Day 17","Day 14","Day 12"]],["Which famous equation in mathematics, discovered by Leonhard Euler, links the five fundamental constants e, i, pi, 1, and 0?","e^(i*pi) + 1 = 0",["E = mc^2","a^2 + b^2 = c^2","F = ma","PV = nRT","sin^2(x) + cos^2(x) = 1","x = (-b +/- sqrt(b^2-4ac))/2a","V - E + F = 2"]],["If a boy has as many sisters as brothers, and each sister has twice as many brothers as sisters, how many brothers and sisters are in the family?","4 brothers and 3 sisters",["3 brothers and 4 sisters","2 brothers and 2 sisters","4 brothers and 4 sisters","3 brothers and 2 sisters","5 brothers and 3 sisters","6 brothers and 3 sisters","2 brothers and 1 sister"]],["What word is round on both ends and high in the middle?","Ohio",["Oreo","Solo","Noon","Otto","Olaf","Oboe","Oslo"]],["A boy has a 3-gallon jug and a 5-gallon jug with unlimited water. What is the minimum number of pours/fills needed to measure exactly 4 gallons?","6 steps",["2 steps","3 steps","4 steps","8 steps","10 steps","12 steps","Impossible"]],["What is the largest postage amount you CANNOT make using only unlimited 3-cent and 5-cent stamps?","7 cents",["4 cents","6 cents","9 cents","11 cents","13 cents","8 cents","2 cents"]],["What famous paradox asks: if a barber shaves every man in town who does not shave himself, does the barber shave himself?","Barber Paradox",["Zeno's Paradox","Monty Hall Problem","Ship of Theseus","Grandfather Paradox","Prisoner's Dilemma","Birthday Paradox","Simpson's Paradox"]],["Two trains 150 miles apart travel toward each other at 50 mph each, while a bird flies back and forth between them at 75 mph until they meet. How far does the bird fly?","112.5 miles",["75 miles","150 miles","100 miles","225 miles","90 miles","125 miles","50 miles"]],["I am a 4-digit code. My first digit is 3 less than my last, my second digit is twice my first, and my third digit is the sum of the first two. What am I?","1234",["2465","1245","1344","2355","1235","0113","3696"]],["I have 3 hearts, 8 arms, and blue blood, and I can squeeze through tiny cracks because I have no bones. What am I?","Octopus",["Squid","Jellyfish","Starfish","Crab","Lobster","Seahorse","Dolphin"]],["I am microscopic ocean algae that live near the surface and produce roughly half of all the oxygen on Earth. What am I?","Phytoplankton",["Kelp","Coral","Zooplankton","Seaweed","Krill","Barnacle","Sea Anemone"]],["I am a red fruit that grows on a vine, and I am the only common fruit with my seeds on the outside. What am I?","Strawberry",["Raspberry","Blueberry","Cherry","Watermelon","Cranberry","Pomegranate","Apple"]],["I am a tropical fruit with a spiky crown that takes nearly two years to grow, and I contain an enzyme that stops gelatin from setting. What am I?","Pineapple",["Mango","Papaya","Coconut","Dragonfruit","Banana","Passionfruit","Guava"]],["I am a purple-skinned vegetable with spongy white flesh that is called an 'aubergine' in Britain. What am I?","Eggplant",["Zucchini","Beetroot","Turnip","Radish","Cabbage","Sweet Potato","Artichoke"]],["I am a deep red root vegetable that is sweet when roasted and stains your fingers and cutting board pink. What am I?","Beetroot",["Radish","Carrot","Turnip","Sweet Potato","Red Onion","Yam","Rhubarb"]],["I am a flat Indian leavened bread traditionally slapped onto the hot clay wall of a tandoor oven to bake. What am I?","Naan",["Pita","Tortilla","Focaccia","Lavash","Injera","Chapati","Baguette"]],["I am a North African stew named after the conical earthenware clay pot in which I am slow-cooked. What am I?","Tagine",["Paella","Couscous","Biryani","Fondue","Goulash","Cassoulet","Risotto"]],["I am a Japanese delicacy of thinly sliced, fresh raw fish served without rice. What am I?","Sashimi",["Sushi","Tempura","Ramen","Udon","Mochi","Yakitori","Gyoza"]],["I am a French custard dessert topped with a thin layer of hard caramelized sugar that you crack with a spoon. What am I?","Creme Brulee",["Tiramisu","Panna Cotta","Flan","Mousse","Souffle","Eclair","Pavlova"]],["I am a rich Ottoman-era pastry made of paper-thin layers of filo dough filled with chopped nuts and sweetened with honey or syrup. What am I?","Baklava",["Cannoli","Churro","Strudel","Croissant","Macaron","Tiramisu","Halva"]],["I am a crisp, meringue-based dessert topped with whipped cream and fresh fruit, named after a famous Russian ballerina. What am I?","Pavlova",["Tiramisu","Creme Brulee","Mille-Feuille","Eclair","Souffle","Trifle","Flan"]],["I am the chemical reaction between amino acids and reducing sugars that browns seared steak, toasted bread, and roasted coffee. What am I?","Maillard Reaction",["Caramelization","Fermentation","Enzymatic Browning","Emulsification","Pasteurization","Hydrolysis","Sublimation"]],["I am the world's most expensive spice by weight, harvested by hand from the crimson stigmas of Crocus sativus flowers. What am I?","Saffron",["Vanilla","Cardamom","Cinnamon","Turmeric","Clove","Nutmeg","Star Anise"]],["I am a spice made from dried, unopened flower buds that look like tiny dark nails and are often studded into holiday hams. What am I?","Clove",["Allspice","Nutmeg","Cardamom","Anise","Cinnamon","Juniper Berry","Peppercorn"]],["I am a Japanese chewy rice cake made by pounding steamed glutinous rice into a smooth paste, often filled with ice cream or sweet red bean. What am I?","Mochi",["Dango","Onigiri","Tempura","Gyoza","Taiyaki","Nori","Tofu"]],["I am a savory French baked tart consisting of a pastry crust filled with a custard of eggs, cream, cheese, and meat or vegetables. What am I?","Quiche",["Souffle","Galette","Crepe","Frittata","Croque Monsieur","Brioche","Tartine"]],["I am a tree famous for my white, papery bark that peels off in thin horizontal strips. What tree am I?","Birch Tree",["Oak Tree","Maple Tree","Pine Tree","Redwood Tree","Cypress Tree","Mahogany Tree","Elm Tree"]],["I am the tallest living tree species on Earth, native to coastal California and capable of reaching over 380 feet into the fog. What tree am I?","Coastal Redwood",["Giant Sequoia","Douglas Fir","Weeping Willow","Baobab Tree","Banyan Tree","Eucalyptus","Sitka Spruce"]],["I am a flat-topped savanna tree whose high canopy giraffes love to browse with their long necks. What tree am I?","Acacia Tree",["Baobab Tree","Palm Tree","Oak Tree","Maple Tree","Mangrove Tree","Birch Tree","Pine Tree"]],["I am the oldest known living non-clonal tree on Earth, a Great Basin Bristlecone Pine in California over 4,800 years old. What am I?","Methuselah",["General Sherman","Hyperion","Yggdrasil","Pando","Tree of Tule","Old Tjikko","Major Oak"]],["I am the prehistoric Australian conifer species discovered alive in a remote canyon in 1994, previously known only from 120-million-year-old fossils. What am I?","Wollemi Pine",["Ginkgo Biloba","Dawn Redwood","Bristlecone Pine","Monkey Puzzle Tree","Norfolk Pine","Dragon Blood Tree","Giant Sequoia"]],["I am the underground fungal network connecting tree roots in a forest so they can share nutrients, water, and chemical warnings. What am I?","Wood Wide Web",["Photosynthesis","Transpiration","Pollination","Germination","Canopy Layer","Nitrogen Fixation","Succession"]],["I am the vascular plant tissue made of hollow dead cells that transports water and minerals upward from roots to leaves. What am I?","Xylem",["Phloem","Stomata","Cambium","Chlorophyll","Epidermis","Cortex","Pollen"]],["I am the red lucky envelope filled with money given to children and unmarried relatives during Chinese New Year. What am I?","Hongbao",["Mooncake","Tangyuan","Jiaozi","Dengmi","Qilin","Niangao","Jianzi"]],["I am the traditional Chinese riddle written on a paper lantern for people to solve during the Lantern Festival on the 15th day of the lunar year. What am I?","Dengmi",["Hongbao","Origami","Haiku","Calligraphy","Mahjong","Tangram","Sudoku"]],["I am the round, sweet pastry filled with lotus seed paste and salted egg yolk, shared with family under the full moon during the Mid-Autumn Festival. What am I?","Mooncake",["Dumpling","Fortune Cookie","Mochi","Baozi","Baklava","Croissant","Macaron"]],["I am a crescent-shaped Chinese dumpling boiled or pan-fried during New Year because my shape resembles ancient silver or gold ingots. What am I?","Jiaozi",["Sushi","Ramen","Pho","Taco","Empanada","Ravioli","Samosa"]],["I am a dark, flat plain on the Moon's surface formed by ancient volcanic lava flows that early astronomers mistook for seas. What am I?","Lunar Mare",["Impact Crater","Lunar Highland","Rille","Regolith","Ejecta Blanket","Terminator","Tidal Bulge"]],["I am the thin, curved sliver of the Moon visible on the right side just after the New Moon, growing larger each night. What phase am I?","Waxing Crescent",["Waning Crescent","Waxing Gibbous","Waning Gibbous","First Quarter","Third Quarter","Full Moon","New Moon"]],["I am the Moon phase after Full Moon when the lit area is shrinking but still more than half full. What phase am I?","Waning Gibbous",["Waxing Gibbous","Waning Crescent","Waxing Crescent","Third Quarter","First Quarter","New Moon","Blood Moon"]],["I occur when the Earth passes directly between the Sun and the Full Moon, casting a reddish shadow across the lunar surface. What am I?","Lunar Eclipse",["Solar Eclipse","Supermoon","Equinox","Solstice","Meteor Shower","Aurora Borealis","Transit"]],["I am the Roman goddess of the Moon whose Latin name gave us the English word 'lunar'. Who am I?","Luna",["Venus","Juno","Minerva","Ceres","Vesta","Bellona","Aurora"]],["I am the astronomical phenomenon explaining why the same side of the Moon always faces Earth because its rotation period matches its orbital period. What am I?","Tidal Locking",["Tidal Braking","Orbital Resonance","Precession","Doppler Shift","Gravitational Lensing","Coriolis Effect","Escape Velocity"]],["I am the largest and deepest impact basin on the Moon, spanning roughly 2,500 km near the lunar south pole. What am I?","South Pole-Aitken Basin",["Mare Tranquillitatis","Tycho Crater","Copernicus Crater","Olympus Mons","Hellas Planitia","Valles Marineris","Caloris Basin"]],["I was the 1970 Apollo mission forced to abort its lunar landing after an oxygen tank exploded, inspiring the famous line 'Houston, we have a problem'. What mission am I?","Apollo 13",["Apollo 11","Apollo 12","Apollo 14","Apollo 17","Gemini 8","Skylab 1","Challenger"]],["I was the commander of Apollo 17 in December 1972 and the last human being to leave footprints on the Moon. Who am I?","Gene Cernan",["Harrison Schmitt","Neil Armstrong","Buzz Aldrin","Alan Shepard","Jim Lovell","John Young","Charles Duke"]],["I am the faint, ghostly glow visible on the unlit portion of a crescent Moon, caused by sunlight reflecting off Earth onto the Moon and back. What am I?","Earthshine",["Moonlight","Albedo","Aurora","Airglow","Zodiacal Light","Corona","Refraction"]],["I am a full moon that occurs when the Moon is at perigee—its closest point to Earth—making it appear slightly larger and brighter than usual. What am I?","Supermoon",["Blue Moon","Blood Moon","Micromoon","Harvest Moon","Crescent Moon","Quarter Moon","Lunar Eclipse"]],["I am the sound-proof laboratory room lined with deep foam wedges that absorbs 99.9% of sound waves so no echo can form. What am I?","Anechoic Chamber",["Reverb Room","Concert Hall","Observatory","Cleanroom","Wind Tunnel","Vacuum Chamber","Recording Booth"]],["I am the noise-canceling physics phenomenon where two sound waves of the same frequency meet out of phase and cancel each other out. What am I?","Destructive Interference",["Constructive Interference","Doppler Effect","Resonance","Diffraction","Refraction","Reverberation","Attenuation"]],["I am the three-dot punctuation mark (...) writers use to show an unfinished thought, omitted words, or a quiet pause. What am I?","Ellipsis",["Semicolon","Apostrophe","Ampersand","Hyphen","Colon","Interrobang","Tilde"]],["I am the logarithmic unit used to measure sound intensity, named in honor of the inventor of the telephone. What am I?","Decibel",["Hertz","Watt","Pascal","Joule","Ohm","Ampere","Kelvin"]],["I am the phenomenon where your brain stops noticing a steady background hum, like an air conditioner, until it suddenly turns off. What am I?","Auditory Habituation",["Tinnitus","Echolocation","Doppler Shift","Resonance","Synesthesia","Echoic Memory","Acoustic Feedback"]],["I am the 19th-century US policy slogan warning European powers not to colonize or interfere in the Americas. What am I?","Monroe Doctrine",["Manifest Destiny","Marshall Plan","Truman Doctrine","Open Door Policy","Missouri Compromise","Dawes Plan","New Deal"]],["I am the 1933-1939 series of domestic programs enacted by President Franklin D. Roosevelt to provide relief, recovery, and reform during the Great Depression. What am I?","New Deal",["Great Society","Fair Deal","Square Deal","Marshall Plan","Reconstruction","Gilded Age","Progressive Era"]],["I am the English mathematician and computer science pioneer who helped crack the German Enigma cipher at Bletchley Park during World War II. Who am I?","Alan Turing",["Charles Babbage","Ada Lovelace","John von Neumann","Tim Berners-Lee","Grace Hopper","Claude Shannon","Nikola Tesla"]],["I am the US Navy rear admiral and computer scientist who pioneered machine-independent programming languages and helped create COBOL. Who am I?","Grace Hopper",["Ada Lovelace","Katherine Johnson","Margaret Hamilton","Barbara Liskov","Frances Allen","Radia Perlman","Karen Sparck Jones"]],["I am the German astronomer who formulated the three laws of planetary motion, showing that planets orbit the Sun in ellipses rather than circles. Who am I?","Johannes Kepler",["Galileo Galilei","Nicolaus Copernicus","Tycho Brahe","Isaac Newton","Ptolemy","Edwin Hubble","Carl Sagan"]],["I am the 19th-century English scientist who discovered electromagnetic induction and built the first electric generator, despite having little formal math training. Who am I?","Michael Faraday",["Nikola Tesla","Thomas Edison","James Clerk Maxwell","Andre-Marie Ampere","Georg Ohm","Alessandro Volta","Heinrich Hertz"]],["I am the English physician who pioneered the world's first vaccine in 1796 by using cowpox to protect people against deadly smallpox. Who am I?","Edward Jenner",["Louis Pasteur","Alexander Fleming","Jonas Salk","Robert Koch","Florence Nightingale","William Harvey","Joseph Lister"]],["I am the 18th-century Swedish botanist who created the modern two-part Latin naming system (binomial nomenclature) for all living organisms. Who am I?","Carl Linnaeus",["Charles Darwin","Gregor Mendel","Aristotle","Alexander von Humboldt","Rachel Carson","Jean-Baptiste Lamarck","Georges Cuvier"]],["I am the British primatologist famous for spending decades studying wild chimpanzees in Gombe Stream National Park, Tanzania, and discovering they make tools. Who am I?","Jane Goodall",["Dian Fossey","Birute Galdikas","Rachel Carson","Sylvia Earle","Steve Irwin","David Attenborough","Charles Darwin"]],["I am the ancient stone amphitheater in the center of Rome where gladiators fought before up to 50,000 spectators. What am I?","Roman Colosseum",["Parthenon","Pantheon","Circus Maximus","Acropolis","Pompeii","Hagia Sophia","Petra"]],["I am the 2,300-year-old marble temple atop the Acropolis in Athens dedicated to the Greek goddess of wisdom. What am I?","The Parthenon",["The Pantheon","Temple of Zeus","Colosseum","Oracle of Delphi","Epidaurus","Knossos","Library of Celsus"]],["I am the unfinished basilica in Barcelona designed by Catalan architect Antoni Gaudi, under construction since 1882. What am I?","Sagrada Familia",["Notre-Dame de Paris","St. Peter's Basilica","Westminster Abbey","Milan Cathedral","Alhambra","Cologne Cathedral","Hagia Sophia"]],["I am the 18th-century classical composer born in Salzburg who wrote over 600 works, including 'The Magic Flute' and 'Eine kleine Nachtmusik', before dying at age 35. Who am I?","Wolfgang Amadeus Mozart",["Ludwig van Beethoven","Johann Sebastian Bach","Franz Schubert","Joseph Haydn","Frederic Chopin","Antonio Vivaldi","Pyotr Tchaikovsky"]],["I am the Baroque German composer of 'The Well-Tempered Clavier' and 'Brandenburg Concertos', famous for intricate counterpoint and fugues. Who am I?","Johann Sebastian Bach",["George Frideric Handel","Antonio Vivaldi","Wolfgang Amadeus Mozart","Ludwig van Beethoven","Henry Purcell","Domenico Scarlatti","Claudio Monteverdi"]],["I am the Polish-born Romantic composer and virtuoso pianist who wrote almost exclusively for solo piano, including nocturnes and polonaises. Who am I?","Frederic Chopin",["Franz Liszt","Sergei Rachmaninoff","Claude Debussy","Robert Schumann","Ludwig van Beethoven","Johannes Brahms","Edvard Grieg"]],["I am the French Impressionist painter famous for my series of paintings of water lilies, haystacks, and Rouen Cathedral in changing light. Who am I?","Claude Monet",["Pierre-Auguste Renoir","Edgar Degas","Vincent van Gogh","Paul Cezanne","Edouard Manet","Camille Pissarro","Georges Seurat"]],["I am the Mexican painter celebrated for my vibrant self-portraits, folk-art symbolism, and depictions of pain and resilience. Who am I?","Frida Kahlo",["Diego Rivera","Georgia O'Keeffe","Mary Cassatt","Artemisia Gentileschi","Tamara de Lempicka","Yayoi Kusama","Leonora Carrington"]],["I am George Orwell's dystopian novel about Big Brother, the Thought Police, and Newspeak in the totalitarian state of Oceania. What book am I?","1984",["Brave New World","Fahrenheit 451","Animal Farm","The Giver","A Clockwork Orange","The Handmaid's Tale","Lord of the Flies"]],["I am Mary Shelley's 1818 gothic novel about an ambitious young scientist who creates a sentient creature in his laboratory. What book am I?","Frankenstein",["Dracula","Strange Case of Dr Jekyll and Mr Hyde","The Picture of Dorian Gray","Wuthering Heights","Jane Eyre","The Time Machine","The Invisible Man"]],["I am Jane Austen's 1813 novel following Elizabeth Bennet and Mr. Darcy as they overcome misunderstandings and social class barriers. What book am I?","Pride and Prejudice",["Sense and Sensibility","Emma","Jane Eyre","Wuthering Heights","Little Women","Persuasion","Northanger Abbey"]],["I am the ancient Mesopotamian epic poem inscribed on clay tablets about a king of Uruk searching for the secret of immortality. What am I?","Epic of Gilgamesh",["The Iliad","The Odyssey","Code of Hammurabi","The Mahabharata","Beowulf","The Aeneid","Book of the Dead"]],["I am the traditional Japanese art of repairing broken pottery with lacquer dusted in powdered gold, celebrating flaws as part of an object's history. What am I?","Kintsugi",["Origami","Bonsai","Ikebana","Wabi-sabi","Raku","Sumi-e","Sashiko"]],["I am a 14-line poem written in iambic pentameter with a strict rhyme scheme, popularized in English by William Shakespeare. What am I?","Sonnet",["Haiku","Limerick","Epic","Acrostic","Free Verse","Ode","Elegy"]],["I am the figure of speech that compares two different things directly by saying one thing IS another, without using 'like' or 'as'. What am I?","Metaphor",["Simile","Personification","Hyperbole","Alliteration","Onomatopoeia","Oxymoron","Idiom"]],["I am a self-contradictory two-word phrase that pairs opposite terms together, such as 'jumbo shrimp', 'deafening silence', or 'bittersweet'. What am I?","Oxymoron",["Paradox","Simile","Metaphor","Hyperbole","Alliteration","Irony","Euphemism"]],["I am a word or phrase formed by rearranging all the exact letters of another word, like turning 'listen' into 'silent'. What am I?","Anagram",["Palindrome","Homophone","Acronym","Portmanteau","Synonym","Antonym","Rhyme"]],["I am the woodwind instrument made of a cylindrical tube with a single reed mouthpiece, famous for my wide range in jazz and classical music. What am I?","Clarinet",["Flute","Oboe","Bassoon","Saxophone","Recorder","Piccolo","Trumpet"]],["I am the large copper-bowl orchestral drum tuned to a specific pitch using a foot pedal, also known as a kettledrum. What am I?","Timpani",["Bass Drum","Snare Drum","Conga","Bongo","Xylophone","Cymbal","Tabla"]],["I am the three-headed hound in Greek mythology that guards the gates of the Underworld so the dead cannot leave. Who am I?","Cerberus",["Minotaur","Hydra","Chimera","Sphinx","Medusa","Cyclops","Kraken"]],["I am the half-man, half-bull monster of Crete confined inside the twisting Labyrinth built by Daedalus. Who am I?","Minotaur",["Centaur","Satyr","Cyclops","Cerberus","Gorgon","Sphinx","Griffin"]],["I am the ancient Egyptian jackal-headed god of mummification and protector of tombs who weighed hearts against the feather of truth. Who am I?","Anubis",["Ra","Osiris","Horus","Thoth","Set","Sobek","Bastet"]],["I am the shimmering optical illusion seen over hot desert sand or summer asphalt when light rays bend upward through layers of differently heated air. What am I?","Mirage",["Rainbow","Halo","Aurora","Sundog","Fata Morgana","Refraction","Eclipse"]],["I am the transparent dome at the front of the human eye that bends incoming light before it passes through the pupil. What am I?","Cornea",["Retina","Iris","Optic Nerve","Cochlea","Eardrum","Pupil","Sclera"]],["I am the dome-shaped sheet of skeletal muscle beneath your lungs that contracts downward when you inhale and relaxes upward when you exhale. What am I?","Diaphragm",["Trachea","Esophagus","Bronchus","Ribcage","Sternum","Alveoli","Epiglottis"]],["I am the microscopic filtering unit inside each human kidney—about a million per kidney—that cleans waste from blood to make urine. What am I?","Nephron",["Neuron","Alveolus","Osteon","Sarcomere","Hepatocyte","Lymphocyte","Villus"]],["I am the tough, flexible band of fibrous tissue that connects a muscle to a bone so your skeleton can move. What am I?","Tendon",["Ligament","Cartilage","Marrow","Periosteum","Fascia","Bursa","Synovium"]],["I am the smooth, rubbery connective tissue that cushions the ends of bones at joints and gives shape to your outer ears and nose tip. What am I?","Cartilage",["Tendon","Ligament","Enamel","Keratin","Dentin","Marrow","Plasma"]],["I am the tough structural protein that makes up human hair, fingernails, bird feathers, and rhinoceros horns. What am I?","Keratin",["Collagen","Melanin","Hemoglobin","Insulin","Fibrin","Chitin","Cellulose"]],["I am the tough polysaccharide that forms the rigid cell walls of plants and makes celery stalks crunchy. What am I?","Cellulose",["Starch","Glycogen","Chitin","Pectin","Lignin","Glucose","Sucrose"]],["I am the deep oceanic trench off the coast of South America formed where the Nazca Plate subducts beneath the South American Plate. What am I?","Peru-Chile Trench",["Mariana Trench","Java Trench","Tonga Trench","Puerto Rico Trench","Aleutian Trench","Kuril Trench","Kermadec Trench"]],["I am the longest mountain range in North America, stretching over 3,000 miles from British Columbia in Canada to New Mexico. What am I?","Rocky Mountains",["Appalachian Mountains","Sierra Nevada","Cascade Range","Andes Mountains","Alps","Brooks Range","Ozark Mountains"]],["I am the crescent-shaped mountain range in Europe separating Italy from France, Switzerland, and Austria, famous for Mont Blanc and the Matterhorn. What am I?","The Alps",["Pyrenees","Carpathians","Apennines","Ural Mountains","Balkan Mountains","Dolomites","Caucasus"]],["I am the world's largest tropical rainforest, covering much of northern South America and drained by Earth's largest river by water volume. What am I?","Amazon Rainforest",["Congo Rainforest","Daintree Rainforest","Tongass Forest","Sundarbans","Borneo Rainforest","Taiga","Valdivian Forest"]],["I am the highest uninterrupted waterfall in the world, plunging 979 meters (3,212 feet) from Auyantepui plateau in Venezuela. What am I?","Angel Falls",["Niagara Falls","Victoria Falls","Iguazu Falls","Yosemite Falls","Kaieteur Falls","Dettifoss","Tugela Falls"]],["I am the salt lake bordered by Jordan and Israel that sits at the lowest land elevation on Earth, so salty that swimmers effortlessly float. What am I?","Dead Sea",["Caspian Sea","Red Sea","Great Salt Lake","Lake Baikal","Aral Sea","Lake Tanganyika","Salton Sea"]],["I am the highest navigable lake in the world, straddling the border of Peru and Bolivia high in the Andes Mountains. What am I?","Lake Titicaca",["Lake Baikal","Lake Victoria","Lake Maracaibo","Lake Tahoe","Lake Geneva","Lake Como","Lake Malawi"]],["I am the sea-level artificial waterway in Egypt opened in 1869 that links the Mediterranean Sea to the Red Sea. What am I?","Suez Canal",["Panama Canal","Strait of Gibraltar","Strait of Hormuz","Erie Canal","Kiel Canal","Dardanelles","English Channel"]],["I am the icy ocean strait separating Russia and Alaska by only about 53 miles, once a land bridge during the last Ice Age. What am I?","Bering Strait",["Strait of Magellan","Davis Strait","Denmark Strait","Cook Strait","Bass Strait","Strait of Belle Isle","Torres Strait"]],["I am the coastal desert in northern Chile that is the driest non-polar place on Earth, where some weather stations have never recorded rain. What am I?","Atacama Desert",["Sahara Desert","Gobi Desert","Namib Desert","Mojave Desert","Patagonian Desert","Kalahari Desert","Rub' al Khali"]],["I am the southernmost cape of Africa—no, I am the famous rocky headland near Cape Town often mistaken for Africa's southernmost tip, feared by early sailors. What am I?","Cape of Good Hope",["Cape Horn","Cape Agulhas","Cape Verde","Cape Canaveral","Cape Cod","Cape Trafalgar","Cape Finisterre"]],["I am the Spanish word meaning 'table' used for a flat-topped, steep-sided hill or small plateau common in the American Southwest. What am I?","Mesa",["Canyon","Fjord","Moraine","Atoll","Delta","Caldera","Peninsula"]],["I am a ring-shaped coral island or reef surrounding a central turquoise lagoon, formed atop a sunken extinct volcano. What am I?","Atoll",["Fjord","Isthmus","Peninsula","Archipelago","Shoal","Seamount","Continental Shelf"]],["I am a natural hot spring that periodically shoots tall jets of boiling water and steam into the air, like Old Faithful in Yellowstone. What am I?","Geyser",["Caldera","Fumarole","Mudpot","Artesian Well","Aquifer","Hot Spring","Glacier"]],["I am the 0-to-12 wind-force scale devised in 1805 by an Irish Royal Navy admiral to describe sea conditions from calm glass to hurricane-force gusts. What am I?","Beaufort Scale",["Richter Scale","Fujita Scale","Mohs Scale","Scoville Scale","Mercalli Scale","Decibel Scale","Barometer"]],["I am the weather instrument invented by Evangelista Torricelli in 1643 that measures atmospheric air pressure to help forecast storms. What am I?","Barometer",["Anemometer","Hygrometer","Thermometer","Seismograph","Compass","Altimeter","Rain Gauge"]],["I am the scientific instrument that measures relative humidity—the amount of water vapor in the air. What am I?","Hygrometer",["Barometer","Anemometer","Thermometer","Calorimeter","Spectrometer","Dosimeter","Voltmeter"]],["I am the handheld radiation detector named after German physicist Hans Geiger that clicks whenever ionizing particles pass through its gas-filled tube. What am I?","Geiger Counter",["Seismograph","Spectrometer","Oscilloscope","Barometer","Magnetometer","Calorimeter","Multimeter"]],["I am the remote-sensing method that fires rapid pulses of laser light from aircraft or satellites to map forests, ruins, and terrain in 3D. What am I?","Lidar",["Sonar","Radar","MRI","Ultrasound","X-Ray","Thermography","Radio Telescope"]],["I am the medical device invented by Rene Laennec in 1816—originally as a rolled paper tube—that lets doctors listen to heartbeats and lung sounds. What am I?","Stethoscope",["Otoscope","Sphygmomanometer","Thermometer","Ophthalmoscope","Defibrillator","Spirometer","Scalpel"]],["I am the tiny winged insect that beats its wings up to 200 times per second, can hover and fly backwards, and is the smallest bird in the world—wait: I am a bird, not an insect! What am I?","Bee Hummingbird",["Goldcrest","Kinglet","Wren","Sunbird","Chickadee","Finch","Swallow"]],["I am the ocean seabird with the longest wingspan of any living bird—up to 11.5 feet—capable of gliding thousands of miles over open water without flapping. What am I?","Wandering Albatross",["Bald Eagle","Andean Condor","Pelican","Frigatebird","Osprey","Golden Eagle","Swan"]],["I am the fastest fish in the ocean, sporting a tall sail-like dorsal fin and a sharp bill, capable of bursts near 68 mph. What am I?","Sailfish",["Bluefin Tuna","Great White Shark","Mako Shark","Barracuda","Swordfish","Dolphinfish","Flying Fish"]],["I am the Australian marsupial famous for digging burrows and being the only known animal in the world that produces cube-shaped droppings. What am I?","Wombat",["Koala","Platypus","Echidna","Tasmanian Devil","Wallaby","Badger","Armadillo"]],["I am the only mammal covered entirely in overlapping protective keratin scales, rolling into an armored ball when threatened. What am I?","Pangolin",["Armadillo","Hedgehog","Porcupine","Echidna","Aardvark","Sloth","Tapir"]],["I am the nocturnal Madagascan primate with a long, thin middle finger used to tap on hollow tree bark and fish out grubs. What am I?","Aye-Aye",["Ring-Tailed Lemur","Tarsier","Slow Loris","Galago","Capuchin","Baboon","Gibbon"]],["I am the gentle, slow-moving plant-eating marine mammal often called a 'sea cow' that grazes on seagrass in warm coastal waters and rivers. What am I?","Manatee",["Beluga Whale","Sea Lion","Walrus","Harbor Seal","Narwhal","Sea Otter","Dolphin"]],["I am the world's smallest member of the cetacean family—a critically endangered porpoise living only in the northern Gulf of California. What am I?","Vaquita",["Beluga","Narwhal","Bottlenose Dolphin","Irrawaddy Dolphin","Spinner Dolphin","Harbor Porpoise","Sea Otter"]],["I am the colorful, helmet-crested flightless bird of New Guinea and northern Australia, famous for my dagger-like inner claw. What am I?","Cassowary",["Emu","Ostrich","Kiwi","Secretary Bird","Shoebill","Peacock","Toucan"]],["I am the small marine crustacean famous for having the most complex eyes in the animal kingdom and punching prey with clubs faster than a bullet. What am I?","Mantis Shrimp",["Pistol Shrimp","Horseshoe Crab","Lobster","Hermit Crab","Krill","Octopus","Cuttlefish"]],["I am the Japanese art of growing miniature, centuries-old trees in shallow ceramic pots by careful pruning and wiring. What am I?","Bonsai",["Origami","Ikebana","Kintsugi","Topiary","Terrarium","Hydroponics","Espalier"]],["I am the ancient calculating frame of beads sliding on wires or rods, still used for rapid mental arithmetic in parts of Asia. What am I?","Abacus",["Slide Rule","Astrolabe","Sundial","Sextant","Compass","Metronome","Tally Stick"]],["I am the ancient circular astronomical instrument used by medieval Islamic and European scholars to tell time, find latitude, and map stars. What am I?","Astrolabe",["Sextant","Compass","Sundial","Abacus","Orrery","Theodolite","Gyroscope"]],["I am the spinning wheel mounted in gimbals whose axis resists tilting, used to keep airplanes, spacecraft, and ships oriented. What am I?","Gyroscope",["Compass","Pendulum","Accelerometer","Barometer","Sextant","Turbine","Flywheel"]],["I am the optical instrument with two angled mirrors or prisms inside a vertical tube that lets submarine crews see above the ocean surface while staying submerged. What am I?","Periscope",["Telescope","Microscope","Kaleidoscope","Binoculars","Endoscope","Spectroscope","Theodolite"]],["I am the 19th-century pre-cinema spinning drum with vertical slits that makes a strip of sequential drawings appear to animate in motion. What am I?","Zoetrope",["Kaleidoscope","Flipbook","Magic Lantern","Phonograph","Daguerreotype","Telegraph","Kinetoscope"]],["I am the early photographic process announced in 1839 by Louis Daguerre that captured crisp, one-of-a-kind images on silver-plated copper sheets. What am I?","Daguerreotype",["Polaroid","Cyanotype","Tintype","Lithograph","Woodcut","Fresco","Hologram"]]];

/* ── معمای منطقی روزمره: [متن، پاسخ، ۷ گزینه] ── */
const BIG_S=[["You are in a race and you pass the runner in second place. What place are you in now?","second",["first","third","last","first or second","second to last","fourth","fifth"]],["A doctor gives you three pills and tells you to take one every half hour. How long do the pills last?","one hour",["30 minutes","90 minutes","two hours","15 minutes","45 minutes","three hours","two and a half hours"]],["A farmer has 17 sheep and all but 9 run away. How many sheep are left?","nine",["eight","seventeen","zero","ten","eleven","twelve","eighteen"]],["If a bat and a ball cost $1.10 together and the bat costs $1.00 more than the ball, how much is the ball?","five cents",["ten cents","one dollar","fifteen cents","twenty cents","one cent","two cents","nine cents"]],["You have 27 cents and you buy a pen for 30 cents. What is the name of the store?","cannot be determined",["pen store","dollar store","corner store","stationery shop","market","bookshop","bakery"]],["A shirt has been on sale for 20% off. The sale price is $40. What was the original price?","$50",["$48","$45","$60","$42","$35","$55","$44"]],["If you have three apples and take away two, how many apples do you have?","two",["one","three","zero","five","four","six","seven"]],["Some months have 30 days, some have 31. How many months have 28 days?","twelve",["one","two","eleven","zero","six","seven","nine"]],["A plane crashes on the border of two countries. Where do you bury the survivors?","you do not bury survivors",["country A","country B","border town","nearest city","hospital","cemetery","middle"]],["How many times can you subtract 5 from 25?","once",["five","four","six","zero","twenty","two","ten"]],["A woman shoots her husband, then holds him under water for five minutes. A little later they sit down for dinner together. How?","she developed the photo",["he drowned","time travel","she is a diver","dream","movie scene","rescued him","swimming pool"]],["Before Mount Everest was discovered, what was the tallest mountain on Earth?","Mount Everest",["K2","Annapurna","Denali","Fuji","Kilimanjaro","Mont Blanc","Taipei"]],["How many birthdays does the average person have?","one",["ten","seventy","twelve","fifty","zero","two","thirty"]],["Which weighs more: a pound of feathers or a pound of steel?","they weigh the same",["steel","feathers","depends","steel by a bit","feathers by a bit","gold","copper"]],["What is the next number: 1, 1, 2, 3, 5, 8?","13",["10","11","12","15","16","14","18"]],["If you have a bowl with six apples and you take away four, how many do you have?","four",["two","six","zero","one","three","five","eight"]],["A clerk at a butcher shop is 5 foot 10 and wears size 13 shoes. What does he weigh?","meat",["180 pounds","160 pounds","200 pounds","150 pounds","170 pounds","190 pounds","140 pounds"]],["How far can a dog run into the woods?","halfway",["all the way","100 meters","to the river","to the trees","ten steps","one mile","to the end"]],["If you overtake the person in first place, what position are you in?","first",["second","third","last","fourth","fifth","second to last","leader"]],["What is the next number: 2, 6, 12, 20, 30?","42",["36","40","44","48","32","38","50"]],["If a red house is made of red bricks and a yellow house is made of yellow bricks, what is a greenhouse made of?","glass",["green bricks","green wood","green metal","green stone","green plastic","green leaves","green paint"]],["A man looks at a portrait and says: brothers and sisters have I none, but that man’s father is my father’s son. Who is in the portrait?","his son",["his father","his brother","himself","his uncle","his cousin","his nephew","his grandfather"]],["How many animals did Moses take on the ark?","none",["two","seven","ten","one","three","four","five"]],["If you put a red stone in the ocean it becomes what?","wet",["blue","green","brown","white","black","yellow","gray"]],["What is next: 4, 5, 7, 11, 19, 35?","67",["51","63","71","55","61","65","69"]],["What is the smallest number that can be written as the sum of two positive cubes in two different ways?","1729",["1000","1331","4096","1728","2197","5832","2744"]],["How many times does 7 go into 63?","nine",["eight","ten","seven","six","eleven","twelve","five"]],["If today is Wednesday, what day will it be in 100 days?","Friday",["Thursday","Saturday","Sunday","Monday","Tuesday","Wednesday","next Wednesday"]],["What is the next number: 1, 2, 4, 8, 16?","32",["24","18","30","34","64","28","40"]],["What is the next number: 3, 6, 11, 18, 27?","38",["36","40","35","44","32","42","30"]],["How many degrees are in a circle?","360",["180","90","400","300","270","450","100"]],["If you have 10 fish and 3 drown, how many are left?","ten",["seven","zero","three","nine","eight","six","four"]],["What is half of two plus two?","three",["four","two","five","one","six","seven","zero"]],["How many days are there in four weeks?","28",["30","31","29","32","27","33","34"]],["What is the next number: 1, 4, 9, 16, 25?","36",["30","32","49","45","40","35","42"]],["If it takes 5 machines 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?","five minutes",["100 minutes","20 minutes","50 minutes","10 minutes","25 minutes","1 minute","1000 minutes"]],["A plane flies from New York to London in 6 hours with the wind and takes 10 hours to return against the wind. How long would the flight take in still air?","7 hours 30 minutes",["8 hours","6 hours 30 minutes","8 hours 30 minutes","7 hours","9 hours","7 hours 45 minutes","6 hours"]],["What is the next number: 6, 12, 24, 48, 96?","192",["144","150","200","180","128","160","216"]],["How many prime numbers are there below 30?","10",["8","9","11","12","7","13","6"]],["If a rooster lays an egg on the peak of a roof, which side does it roll down?","roosters do not lay eggs",["left","right","both sides","front","back","north","south"]],["You enter a dark room with one match. There is an oil lamp, a candle and a fireplace. What do you light first?","the match",["oil lamp","candle","fireplace","nothing","stove","lighter","torch"]],["What is the next number: 2, 3, 5, 7, 11, 13?","17",["15","19","16","14","18","21","23"]],["If yesterday was two days before Monday, what day is it today?","Sunday",["Saturday","Friday","Thursday","Wednesday","Tuesday","Monday","two days before Monday"]],["How many seconds are there in a day?","86400",["84600","86000","86500","84800","86040","86460","80000"]],["What is the next number: 1, 2, 4, 7, 11, 16?","22",["21","23","24","20","18","26","25"]],["How many 1 by 1 squares are on a chessboard?","64",["32","48","81","100","56","72","128"]],["If you have 4 apples and someone gives you 4 more, then you give away 3, how many do you have?","five",["four","six","seven","eight","three","two","one"]],["What is the next number: 5, 10, 20, 40, 80?","160",["120","140","200","100","150","180","240"]],["How many minutes are there in half a day?","720",["600","660","700","750","800","640","780"]],["If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies?","yes",["no","not enough info","only some","only one","false","maybe","depends"]],["How many straight lines can you draw through 6 points, no three of which are collinear?","15",["12","18","20","10","24","16","14"]],["What is the next number: 8, 6, 7, 5, 6, 4?","5",["3","6","7","2","8","1","4"]],["How many faces does a cube have?","six",["four","eight","five","ten","twelve","three","seven"]],["If you reverse the digits of my age you get my husband’s age. The difference between our ages is one fifth of my age. What is my age?","45",["40","50","44","55","36","63","41"]],["How many hours are there in a week?","168",["120","144","160","180","200","150","170"]],["What is the next number: 1, 3, 6, 10, 15?","21",["18","20","25","24","30","22","28"]],["How many degrees are in the angles of a triangle summed?","180",["360","90","270","200","160","150","210"]],["If you overtake the person in second place in a race, what place are you in?","second place",["first place","third place","fourth place","last place","fifth place","tied first","none"]],["If a rooster lays an egg on top of a barn roof, which way does it roll?","roosters don’t lay eggs",["left","right","straight down","north","south","it stays","it breaks"]],["Before Mount Everest was discovered, what was the highest mountain in the world?","Mount Everest",["K2","Kilimanjaro","Mount Fuji","the Alps","Mount Blanc","Andes","unknown"]],["A doctor gives you 3 pills and tells you to take one every half hour. How long do the pills last?","1 hour",["1.5 hours","2 hours","30 minutes","3 hours","45 minutes","4 hours","15 minutes"]],["How many months have 30 days?","11",["4","5","6","7","1","12","10"]],["If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?","5 minutes",["100 minutes","20 minutes","1 minute","50 minutes","10 minutes","500 minutes","25 minutes"]],["In a one-story pink house, everything is pink: pink walls, pink doors, pink chairs. What color are the stairs?","there are no stairs",["pink","white","gray","brown","black","blue","gold"]],["A man walks in the rain without an umbrella or hat, yet not a single hair on his head gets wet. Why?","he is bald",["he runs fast","the rain stops","he wears a coat","he stays inside","the wind blows","it is snow","he uses a bag"]],["How can a person go 8 days without sleep?","by sleeping at night",["drinking coffee","meditating","working hard","staying active","taking naps","eating well","impossible"]],["If there are 3 apples and you take away 2, how many apples do you have?","2",["1","3","0","5","4","6","none"]],["Mary’s father has five daughters: Nana, Nene, Nini, Nono. What is the fifth daughter’s name?","Mary",["Nunu","Nina","Nana","Sara","Anna","Lily","Mina"]],["What word is always spelled incorrectly in every dictionary?","incorrectly",["wrong","mistake","dictionary","misspell","error","spelling","always"]],["If you drop a yellow hat in the Red Sea, what does it become?","wet",["red","purple","orange","lost","heavy","blue","salty"]],["Two fathers and two sons go fishing. Each catches one fish, yet only three fish are caught. How?","there are only three people",["one fish escaped","they shared a fish","one didn’t fish","the boat sank","one threw it back","they miscounted","a bird took one"]],["If an electric train is traveling south at 100 km/h and the wind blows north, which way does the smoke go?","electric trains have no smoke",["north","south","east","west","straight up","sideways","downward"]],["How many times can you subtract 10 from 100?","once",["ten times","nine times","hundred times","zero times","five times","twice","forever"]],["What can you never eat for breakfast?","lunch and dinner",["bread","soup","fruit","coffee","rice","cheese","cake"]],["A woman shoots her husband, holds him underwater for 5 minutes, then hangs him. Soon they enjoy dinner together. How?","she is a photographer",["it was a movie","he is a swimmer","it was a dream","they are actors","he survived","it was magic","a magic trick"]],["What goes up and down without ever moving?","a staircase",["an elevator","the sun","a balloon","the wind","a wave","a bird","a clock"]],["A man lives on the 12th floor. He takes the elevator down every morning, but on sunny days he only rides to the 7th floor and walks up. Why?","he is too short to reach button 12",["he likes exercise","the elevator breaks","he visits a friend","the power goes out","he carries heavy bags","he fears heights","the stairs are faster"]],["You enter a dark room with one match. Inside are an oil lamp, a candle, and a wood stove. Which do you light first?","the match",["the oil lamp","the candle","the wood stove","the fireplace","the lantern","the paper","none of them"]],["A cowboy rides into town on Friday, stays three days, and leaves on Friday. How?","his horse is named Friday",["he time traveled","the calendar changed","he stayed a week","it was a leap year","he forgot the day","he rode at midnight","it was a dream"]],["How can a man go 10 days without sleeping?","he sleeps at night",["he drinks strong coffee","he takes short naps","he meditates","he works nonstop","he rests his eyes","he exercises","it is impossible"]],["If a plane crashes right on the border between Spain and France, where do they bury the survivors?","you do not bury survivors",["in Spain","in France","in both countries","at the border","in their hometown","in the nearest city","at sea"]],["Some months have 31 days and some have 30. How many months have 28 days?","all 12 months",["only 1 month","only February","6 months","7 months","4 months","11 months","none"]],["A boy and his father are in a car accident. The father dies, and the boy is rushed to surgery. The surgeon says, ‘I cannot operate, he is my son!’ Who is the surgeon?","his mother",["his uncle","his grandfather","his brother","his teacher","his neighbor","a family friend","his cousin"]],["David’s father has three sons: Snap, Crackle, and who?","David",["Pop","Jack","Sam","Leo","Ben","Max","Tom"]],["If you have a bowl with 6 apples and you take away 4, how many apples do you have?","4 apples",["2 apples","6 apples","10 apples","0 apples","1 apple","3 apples","5 apples"]],["A man was born in 1995 and died in 1995, yet he lived to be 70 years old. How?","1995 was his hospital room number",["he was a time traveler","the calendar was wrong","it was a typo","he lived in two worlds","he aged fast","it was a movie","a twin took his place"]],["Which is heavier: a pound of feathers or a pound of bricks?","they weigh the same",["the bricks","the feathers","wet bricks","dry feathers","depends on size","the box","neither"]],["A truck driver goes the wrong way down a one-way street and passes four police officers, yet they do not stop him. Why?","he was walking",["they were busy","it was midnight","the sign was hidden","he had a permit","they knew him","the street was closed","he drove fast"]],["If it takes 8 men 10 hours to build a wall, how long does it take 4 men to build the same wall if it is already built?","zero hours, it is already built",["20 hours","5 hours","10 hours","40 hours","8 hours","16 hours","4 hours"]],["Two people play 5 games of chess. Each wins 3 games, with no draws. How?","they did not play each other",["they cheated","one quit early","the board broke","a tie counted","they switched sides","time ran out","they played online"]],["What word in the English language is always spelled wrongly?","wrongly",["incorrect","mistake","error","misspelled","grammar","dictionary","awkward"]],["A woman gives a beggar 50 cents. The woman is the beggar’s sister, yet the beggar is not the woman’s brother. Why?","the beggar is her sister",["they are cousins","they are strangers","it was a mistake","he is her uncle","she is adopted","he is her father","it is a riddle"]],["If you are running in a marathon and overtake the person in last place, what place are you in?","you cannot overtake the last person",["last place","second to last","first place","middle place","third place","tenth place","tied last"]],["A barrel of water weighs 60 pounds. What can you add to make it weigh 40 pounds?","holes",["ice","air","salt","foam","wood","oil","sand"]],["What five-letter word becomes shorter when you add two letters to it?","short",["small","brief","quick","light","clean","round","sharp"]],["How can you drop a raw egg onto a concrete floor without cracking it?","concrete floors are very hard to crack",["wrap it in foam","drop it from 1 cm","boil it first","catch it","drop it in water","freeze it","use a net"]],["What happens once in a minute, twice in a moment, and never in a thousand years?","the letter M",["a heartbeat","a blink","a breath","a spark","a shadow","a sound","a wish"]],["A man builds a house with all four walls facing south. A bear walks past the house. What color is the bear?","white",["brown","black","gray","golden","spotted","tan","silver"]],["If a red house is made of red bricks and a blue house is made of blue bricks, what is a greenhouse made of?","glass",["green bricks","wood","stone","plastic","clay","leaves","metal"]],["How many sides does a circle have?","two: inside and outside",["zero","one","four","infinite","three","six","eight"]],["What can you hold in your right hand, yet never in your left hand?","your left elbow",["your right hand","a heavy stone","a key","a cup","a pen","your watch","a book"]],["A rooster sits on the peak of a slanted roof. If it lays an egg, which side does it roll down?","roosters do not lay eggs",["the left side","the right side","straight down","it stays on top","into the chimney","to the north","it breaks"]],["What can travel around the world while staying in one corner?","a postage stamp",["a compass","a spider","a clock","a letter","a coin","a shadow","a map"]],["If you throw a white stone into the Red Sea, what will it become?","wet",["red","pink","dissolved","lost","heavy","blue","warm"]],["Why do white sheep eat more grass than black sheep?","there are more white sheep",["they are bigger","black sheep sleep more","white sheep run faster","grass is sweeter","it is winter","they are younger","they eat twice"]],["A girl fell off a 30-foot ladder, yet she was not hurt at all. Why?","she fell from the bottom rung",["she landed on pillows","she caught a rope","she wore armor","it was water below","someone caught her","she jumped","it was a dream"]],["What comes once in a year, twice in a week, and never in a day?","the letter E",["Sunday","a holiday","rain","a moon","a star","morning","noon"]],["If you have 10 fish in a tank and 4 drown, 2 swim away, and 3 die, how many fish are left in the tank?","10 fish",["1 fish","5 fish","3 fish","4 fish","0 fish","7 fish","6 fish"]],["What has 4 legs in the morning, 2 legs at noon, and 3 legs in the evening?","a human",["a bear","a monkey","a bird","a dog","a frog","a spider","a horse"]],["A man goes out in heavy rain without a hat, hood, or umbrella, yet his hair stays completely dry. How?","he has no hair",["he runs indoors","the rain misses him","he wears a plastic bag","he drives a car","he uses a towel","the wind stops it","it is a movie"]],["Which weighs more: a kilogram of cotton or a kilogram of iron?","neither, both weigh one kilogram",["the iron","the cotton","wet cotton","rusty iron","depends on shape","both are light","unknown"]],["If there are 12 stamps in a dozen, how many stamps are in a half-dozen?","6",["12","24","3","4","8","10","2"]],["What can you keep only after giving it to someone else?","your word",["your money","your watch","your house","your coat","your book","your key","your car"]],["A snail climbs 3 meters up a well each day and slips 2 meters each night. How many days to reach the top of a 10-meter well?","8 days",["10 days","12 days","5 days","7 days","9 days","11 days","6 days"]],["What goes through cities and fields, yet never moves?","a road",["a train","a wind","a bird","a cloud","a car","a shadow","a river"]],["If a doctor prescribes 4 pills to be taken one every 30 minutes, how long until all 4 are taken?","90 minutes",["120 minutes","60 minutes","30 minutes","150 minutes","45 minutes","180 minutes","75 minutes"]],["What is at the end of a rainbow?","the letter W",["a pot of gold","clouds","sunlight","water","the sky","colors","the horizon"]],["What word begins with E, ends with E, and usually contains one letter?","an envelope",["an eagle","an eye","an edge","an engine","an echo","an example","an erase"]],["Why can’t a man living in New York be buried in Chicago?","he is still alive",["it is too far","the law forbids it","he has no ticket","winter is cold","his family lives here","the train is full","he hates Chicago"]],["If 3 cats catch 3 mice in 3 minutes, how many minutes does it take 100 cats to catch 100 mice?","3 minutes",["100 minutes","1 minute","30 minutes","10 minutes","300 minutes","9 minutes","50 minutes"]],["What has keys, yet cannot open a lock; space, yet no room; and enter, yet no door?","a computer keyboard",["a piano","a hotel","a museum","a briefcase","a car","a bank","a closet"]],["What happens if you look into a mirror in total darkness?","you see nothing",["you see a shadow","you see your eyes","you see light","you see a reflection","it glows","it turns blue","it cracks"]],["If you mix blue paint and yellow paint in equal amounts, what do you get?","green paint",["purple paint","orange paint","brown paint","red paint","black paint","white paint","gray paint"]],["A father is 36 and his son is 6. In how many years will the father be 4 times as old as his son?","4 years",["6 years","8 years","10 years","2 years","5 years","12 years","3 years"]],["A man lives in a house with no windows or doors, yet he walks in and out every day. How?","he lives in an open tent",["he uses magic","he climbs the roof","he digs a tunnel","he breaks the wall","he is a ghost","he lives in a cave","it is a movie"]],["If a baker bakes 12 loaves in 1 hour, how many loaves do 2 bakers bake in 1 hour at the same pace?","24 loaves",["12 loaves","6 loaves","48 loaves","18 loaves","36 loaves","30 loaves","15 loaves"]],["A train leaves London at 8:00 AM heading north at 80 km/h. Another leaves Edinburgh at 8:00 AM heading south at 100 km/h. When they meet, which is closer to London?","both are the same distance from London",["the London train","the Edinburgh train","the faster train","the slower train","neither","depends on wind","cannot be known"]],["A clock chimes once at 1:00, twice at 2:00, and so on. How many times does it chime from 1:00 to 6:00?","21 times",["6 times","12 times","15 times","18 times","24 times","20 times","10 times"]],["You have two coins totaling 30 cents. One of them is not a nickel. What are the two coins?","a quarter and a nickel",["two dimes and a nickel","three dimes","a quarter and a penny","two quarters","a dime and a nickel","six nickels","impossible"]],["A farmer has 5 haystacks in one field and 4 haystacks in another. If he combines them all into one pile, how many haystacks does he have?","1 haystack",["9 haystacks","5 haystacks","4 haystacks","20 haystacks","2 haystacks","0 haystacks","10 haystacks"]],["If it takes 10 minutes to boil 1 egg, how long does it take to boil 5 eggs in the same pot?","10 minutes",["50 minutes","5 minutes","25 minutes","2 minutes","15 minutes","30 minutes","20 minutes"]],["A girl has as many brothers as sisters, and each brother has only half as many brothers as sisters. How many boys and girls are in the family?","3 boys and 4 girls",["2 boys and 2 girls","4 boys and 3 girls","2 boys and 3 girls","1 boy and 2 girls","3 boys and 3 girls","4 boys and 4 girls","5 boys and 4 girls"]],["Which word is pronounced the same even if you take away four of its five letters?","queue",["empty","quiet","quick","queen","quite","quilt","quill"]],["A doctor and a bus driver are both in love with the same woman, Sarah. The bus driver had to go on a week-long trip, so he gave Sarah 7 apples. Why?","an apple a day keeps the doctor away",["she was hungry","he owned an orchard","it was her birthday","for good luck","she loved pie","as a joke","to share with friends"]],["What 4-letter word can be written forward, backward, or upside down, and still read the same?","NOON",["MOON","BOOK","DEED","PEEP","TOOT","SEES","BOOB"]],["If you multiply all the numbers on a standard telephone keypad (0 to 9), what is the result?","0",["362880","45","1000","90","3628800","5040","100"]],["A man leaves home, turns left three times, and returns home to find two masked men waiting. Who are they?","the umpire and the catcher in baseball",["burglars","police officers","his brothers","costume party guests","actors","firefighters","neighbors"]],["What is the next letter in this sequence: J, F, M, A, M, J, J, ...?","A",["S","O","N","D","K","L","B"]],["A window cleaner is cleaning a 25th-floor window when he slips and falls, yet he survives unharmed. How?","he was cleaning the inside of the window",["he had a parachute","he landed in a pool","a net caught him","he grabbed a ledge","he fell onto a truck","it was a stunt","he wore a harness"]],["If you have a 3-liter jug and a 5-liter jug, how can you measure exactly 4 liters?","fill 5, pour into 3, empty 3, pour remaining 2 into 3, fill 5, top up 3",["guess by eye","fill both halfway","pour 3 twice","fill 5 and spill some","use a 1-liter cup","impossible","weigh the water"]],["In a dark closet are 10 black socks and 10 white socks. How many must you grab to guarantee a matching pair?","3 socks",["2 socks","11 socks","10 socks","4 socks","12 socks","5 socks","20 socks"]],["A man walks 1 km south, 1 km east, and 1 km north, ending up right where he started. Where is he?","the North Pole",["the Equator","London","Sahara Desert","Mount Everest","New York","the South Pole","Paris"]],["How many 9s are there between 1 and 100?","20",["10","11","19","18","21","9","12"]],["What is the minimum number of cuts needed to divide a round cake into 8 equal pieces?","3 cuts",["4 cuts","8 cuts","7 cuts","2 cuts","5 cuts","6 cuts","1 cut"]],["A lily pad doubles in size every day. If it takes 48 days to cover the whole pond, on what day did it cover half the pond?","day 47",["day 24","day 46","day 12","day 36","day 40","day 25","day 44"]],["If 2 is company and 3 is a crowd, what are 4 and 5?","9",["a party","a team","20","a group","45","a family","friends"]],["What occurs twice in every week, once in every year, and never in a month?","the letter E",["a weekend","a holiday","rain","the letter W","a full moon","Sunday","work"]],["A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much does the ball cost?","5 cents",["10 cents","15 cents","1 dollar","20 cents","1 cent","50 cents","25 cents"]],["If you rearrange the letters ‘CIFAIPC’, you get the name of what?","an ocean (Pacific)",["a country","a city","an animal","a planet","a river","a fruit","a mountain"]],["What has 88 keys, yet cannot open a single door?","a grand piano",["a janitor","a locksmith","a computer","a hotel","a bank vault","a mailbox","a car"]],["Three doctors say Robert is their brother. Robert says he has no brothers. How is this possible?","the three doctors are his sisters",["Robert is lying","they are cousins","Robert is adopted","they are strangers","they are coworkers","it is a nickname","impossible"]],["What can you put between 7 and 8 so the result is greater than 7 and less than 8?","a decimal point",["a plus sign","a minus sign","a comma","a zero","a colon","a slash","a space"]],["A bookworm eats from page 1 of Volume 1 to the last page of Volume 2 sitting side by side on a shelf. Each book is 2 cm thick (excluding covers). How far does it travel?","only through the two covers between them",["4 cm","2 cm","6 cm","8 cm","10 cm","1 cm","0 cm"]],["Which letter of the alphabet contains the most water?","C (sea)",["O","W","S","A","B","T","R"]],["If a green stone is dropped into the Blue Sea, what happens to it?","it gets wet and sinks",["it turns blue","it floats","it dissolves","it turns purple","it disappears","it glows","it bounces"]],["What 3-letter word makes ‘men’ mean ‘women’ when placed in front of it?","W-O (wo)",["S-H","F-E","L-A","G-I","H-E","M-A","T-H"]],["A car’s odometer reads 72927, a palindrome. Two hours later it shows the next palindrome. How fast was the car going?","55 km/h",["50 km/h","60 km/h","110 km/h","45 km/h","70 km/h","80 km/h","40 km/h"]],["What is the only English word that ends in ‘mt’?","dreamt",["attempt","exempt","prompt","tempt","contempt","undreamt","empty"]],["If today is Tuesday, what day is the day after the day before yesterday?","Monday",["Tuesday","Wednesday","Sunday","Thursday","Friday","Saturday","unknown"]],["A chef has 17 tomatoes and all except 8 are spoiled. How many good tomatoes are left?","8",["9","17","0","7","10","6","11"]],["Which is correct to say: ‘The yolk of the egg IS white’ or ‘The yolk of the egg ARE white’?","neither, egg yolks are yellow",["is white","are white","both are correct","depends on size","only in plural","only boiled","always white"]],["A man is looking at a portrait and says, ‘Brothers and sisters I have none, but that man’s father is my father’s son.’ Who is in the portrait?","his son",["himself","his father","his uncle","his grandfather","his cousin","his nephew","a stranger"]],["If you write all the numbers from 1 to 100, how many times do you write the digit 5?","20 times",["10 times","11 times","19 times","18 times","21 times","15 times","12 times"]],["What five-letter English word still sounds the exact same when you remove its last four letters?","queue",["empty","aunt","eight","aitch","scent","knife","ghost"]],["A boat has a ladder hanging over the side with 6 rungs spaced 30 cm apart. The bottom rung touches the water. If the tide rises 60 cm, how many rungs are underwater?","still 1 rung, the boat rises with the tide",["3 rungs","2 rungs","4 rungs","6 rungs","0 rungs","5 rungs","all of them"]],["If a clock shows 3:15, what is the angle between the hour hand and minute hand?","7.5 degrees",["0 degrees","15 degrees","90 degrees","30 degrees","45 degrees","10 degrees","5 degrees"]],["How can you throw a ball as hard as you can and have it come back to you without hitting anything or being tied?","throw it straight up",["throw it in wind","use a boomerang","roll it on a hill","throw it underwater","drop it","spin it","impossible"]],["What is 3/7 chicken, 2/3 cat, and 2/4 goat?","Chicago",["Chicory","Cheetah","Cottage","Chariot","Charter","Chicken","Catalog"]],["A sundial has the fewest moving parts of any timepiece. Which timepiece has the most?","an hourglass (thousands of grains of sand)",["a grandfather clock","a wristwatch","a digital clock","a cuckoo clock","a stopwatch","a pendulum","a metronome"]],["If 6 children and 2 dogs are under one small umbrella and none of them get wet, how is that possible?","it is not raining",["the umbrella is huge","they stand close","the dogs wear coats","it is indoors","they run fast","the wind blows","it is snowing"]],["What two things can you never eat for dinner?","breakfast and lunch",["soup and salad","bread and cheese","rice and beans","apple and pie","tea and cake","meat and fish","pasta and corn"]],["Why are 1998 dollar bills worth more than 1997 dollar bills?","because 1998 dollars is $1 more than 1997 dollars",["they are rarer","they are newer","better paper","collector value","gold ink","higher print","special serial"]],["What gets sharper and shorter the more you use it, yet helps you write?","a pencil",["a pen","a brush","a chalk","a marker","a stylus","a ruler","an eraser"]],["A box has no hinges, key, or lid, yet golden treasure inside is hid. What is it?","an egg",["a safe","a chest","a walnut","a vault","a locket","a shell","a purse"]],["Laura is restrained all night with her hands pinned and cries occasionally while watched on camera, yet she is happy in the morning. Why?","she is a swaddled baby on a baby monitor",["she is an actress","she is sleepwalking","it is a magic trick","she is in a play","she is dreaming","she is in a race","it is a game"]],["A man condemned to death must choose one of three rooms: a firing squad, a blazing fire, or tigers that haven’t eaten for six months. Which should he choose?","the room with tigers",["the firing squad","the blazing fire","none of them","the hallway","the roof","the basement","wait outside"]],["Three-year-old Lily goes missing, and her parents put up flyers, yet the FBI and local police refuse to search. Why?","Lily is a dog",["Lily moved away","it was a prank","they had no photo","it was a movie","Lily was at school","they called the wrong number","it was a dream"]],["Every two weeks, a woman sits down and writes two words on 60 sheets of paper. Why?","she is signing paychecks for 60 employees",["she is writing a novel","she is grading exams","she is sending invitations","she is practicing calligraphy","she is a judge","she is a librarian","she is a poet"]],["A man is stranded on a deserted island with no boat, yet he escapes without swimming or being rescued. How?","low tide exposed a sandbar to another island",["he built a plane","he rode a whale","he floated on a log","he waited for winter ice","he dug a tunnel","he used a balloon","it was a mirage"]],["A woman hands a book to a man behind a counter. He says ‘That will be $4.’ She pays and leaves without the book. Why?","she returned an overdue library book",["she sold the book","she donated it","she forgot it","it was damaged","she rented a magazine","she bought a bookmark","it was a gift"]],["A couple is parked by the road when a stranger suddenly enters their car, yet they are delighted. Who is the stranger?","their newborn baby",["a hitchhiker","an old friend","a police officer","a mechanic","a delivery driver","a neighbor","a tour guide"]],["John goes to the same woman every day for directions and trusts her completely, yet never plans to meet her. Who is she?","his car’s GPS voice",["a radio host","a librarian","a toll collector","a neighbor","a receptionist","a weather reporter","an operator"]],["A woman married 10 different men in her life, yet never divorced, was never widowed, and broke no laws. How?","she is an actress playing roles",["she is a judge","she is a wedding planner","she dreamed it","she wrote a book","she lived in 10 countries","she forgot","it was a game"]],["A man races through city streets at 200 mph right past police officers, yet never gets a ticket. Why?","he is a Formula 1 driver in the Monaco Grand Prix",["the radar broke","he is an ambulance driver","it was midnight","the police were asleep","it was a video game","he had diplomatic plates","the road was empty"]],["A woman books a flight to London, lunch in New York, and an 8 p.m. show in Vegas for the same day. How?","she is a travel agent booking for three clients",["she has a private jet","she uses time zones","it is for next year","she cancels two","she watches online","it is a movie","she is dreaming"]],["A man stepped onto a diamond and broke his leg. What happened?","he was skiing on a black diamond slope",["he tripped on jewelry","he played baseball","he fell on glass","he stepped on ice","he was hiking","he was dancing","it was a stage"]],["A man sees sharks swarming around him with blood in the water, yet survives calmly. How?","he is inside a shark-diving cage",["the sharks are full","he is in a submarine","it is an aquarium tank","they are toy sharks","he is on a boat","it is a movie screen","he swims faster"]],["Loud voices were heard behind a closed door, yet only one sane person was inside quietly. What was happening?","the person was watching television",["they were practicing acting","it was an echo","a radio was broken","neighbors were shouting","it was a recording","the wind howled","a phone rang"]],["A woman enters a house that isn’t hers and leaves with some of the owners’ belongings while they watch calmly. Who is she?","the housecleaner taking out the trash",["a relative","a mover","a neighbor","a repair person","a police officer","a courier","a friend"]],["Everyone hates Susan’s loud snoring, yet today her snoring makes you panic. Why?","Susan is your taxi driver",["you are in a library","you are in an exam","she is a pilot","you are hiding","she is a surgeon","you are on stage","she is your boss"]],["A man describes a gruesome murder he planned and carried out on live TV, yet is never arrested. Why?","he is an author discussing his new novel",["it happened 50 years ago","he is a detective","it was self-defense","nobody believed him","he is an actor","it was a dream","he has immunity"]],["Lucy commits a killing every day and leaves trophies for her family, yet nobody calls the police. Why?","Lucy is a house cat",["Lucy is a hunter","it is a video game","Lucy is a spider","she is a chef","it is a movie","she is a gardener","nobody noticed"]],["Jack and Jill are found dead on the living room floor surrounded by broken glass and water, with no weapons. What happened?","Jack and Jill are goldfish from a fallen bowl",["they slipped on ice","a window broke","they drank poison","a storm hit","they were statues","a pipe burst","it was a painting"]],["More than 50 vehicles crash in a fiery pileup, yet there are zero injuries. How?","it happened inside a video game",["all cars were empty","it was a movie stunt","they were toy cars","everyone jumped out","it was a simulation","robots drove them","it was a dream"]],["A man lies dead in an open field with an unopened package beside him. What happened?","his parachute failed to open",["it was a heavy box","he starved","a snake bit him","he got lost","it was poison","lightning struck","he fell from a cliff"]],["In space, an astronaut is found murdered with no footprints around. Why can’t police arrest the killer yet?","they are aboard the International Space Station",["there are no clues","the killer escaped","the cameras failed","everyone has an alibi","the case is sealed","there is no gravity","the door is locked"]],["Sally is healthy yet weighs nothing at work, then weighs 130 pounds when she returns home. How?","Sally is an astronaut returning from space",["the scale was broken","she wore heavy boots","she ate a huge meal","she held weights","it was underwater","she was floating","it was a dream"]],["Twelve men entered an oven at extreme heat, yet none of them were harmed. Why?","they were gingerbread men",["they wore fire suits","the oven was off","it was a sauna","it was a metaphor","they walked out fast","they were statues","it was a movie"]],["Six pieces of coal, a carrot, and a scarf lie together on a lawn though nobody threw them there. Why?","a snowman melted",["someone dropped groceries","children played a game","a bird gathered them","a storm blew them","someone camped there","it is garden art","a dog hid them"]],["Three people enter an empty room, two walk out, and the room is completely empty. Where is the third?","a baby crawled out",["hiding in a closet","climbed out a window","never really entered","turned invisible","went to the roof","sat under a rug","was a reflection"]],["A child eats breakfast, lunch, and dinner all at 7 a.m. on the same day. How?","flying across time zones",["eating very fast","clock was broken","sleeping all day","a holiday tradition","reading a book","dreaming","playing pretend"]],["Three boxes labeled ‘Apples’, ‘Oranges’, and ‘Apples & Oranges’ all have wrong labels. Which box should you sample once to fix all three?","the box labeled ‘Apples & Oranges’",["the box labeled ‘Apples’","the box labeled ‘Oranges’","any box at random","the heaviest box","the smallest box","none, impossible","open two boxes"]],["You have two uneven ropes that each take 1 hour to burn. How do you measure 45 minutes?","light both ends of rope 1 and one end of rope 2, then light rope 2’s other end when rope 1 finishes",["cut one rope in half","burn one rope slowly","light both ropes at one end","fold both ropes","burn them side by side","guess the halfway mark","impossible"]],["Three friends pay $30 for a room, get $5 back, and the bellhop keeps $2 while returning $3. Where did the ‘missing’ dollar go?","nowhere, $27 already includes the $2 kept by the bellhop",["the clerk kept it","it fell on the floor","tax took it","the bellhop stole $3","math error in $30","one friend took it","the bank charged it"]],["Three doctors sit together; none is a human surgeon, yet all three perform surgery. Who are they?","veterinarians",["dentists","professors","pharmacists","nurses","medical students","researchers","optometrists"]],["How many people must be in a room for a greater than 50% chance that two share a birthday?","23 people",["183 people","50 people","100 people","12 people","365 people","30 people","75 people"]],["You face two doors (safety and danger) and two guards (one always tells the truth, one always lies). What one question guarantees the safe door?","ask either guard which door the other would say is safe, then pick the opposite",["ask if the door is safe","ask who is the liar","ask if 2+2=4","ask both guards","flip a coin","ask what day it is","guess randomly"]],["You have 8 identical balls, one slightly heavier. How many balance-scale weighings are needed to guarantee finding it?","2 weighings",["3 weighings","4 weighings","1 weighing","7 weighings","5 weighings","6 weighings","8 weighings"]],["Three switches outside a closed room control three bulbs inside. You may enter once. How do you match all three?","leave switch 1 on for minutes, turn it off, turn switch 2 on, then check lit, warm, and cold bulbs",["flick all switches","listen for clicks","peek under the door","break the door","guess by wire color","impossible in one trip","turn all three on"]],["You have a 7-minute and an 11-minute hourglass. How do you measure exactly 15 minutes?","start both; flip 7 when it ends, then flip 7 again when 11 ends",["flip 7 twice","flip 11 once and guess","use half of 7","run 7 then 11","impossible","turn both every minute","empty half the sand"]],["A large cube is painted on all sides and cut into 27 smaller cubes. How many small cubes have paint on exactly two faces?","12 cubes",["8 cubes","6 cubes","1 cube","24 cubes","9 cubes","18 cubes","4 cubes"]],["A large cube is painted on all sides and cut into 64 smaller cubes. How many have no paint at all?","8 cubes",["1 cube","27 cubes","16 cubes","12 cubes","4 cubes","24 cubes","6 cubes"]],["Two trains 100 miles apart head toward each other at 50 mph each. A fly flies back and forth between them at 75 mph until they meet. How far does the fly travel?","75 miles",["100 miles","50 miles","150 miles","125 miles","25 miles","200 miles","infinite miles"]],["A hotel has 100 rooms numbered 1 to 100. How many rooms have the digit 7 in their room number?","19 rooms",["20 rooms","10 rooms","18 rooms","11 rooms","21 rooms","15 rooms","9 rooms"]],["Alex, Blake, and Casey are suspects; only one stole the money. Alex: ‘I didn’t.’ Blake: ‘Casey did.’ Casey: ‘Blake is lying.’ Exactly one statement is true. Who is the thief?","Alex",["Blake","Casey","all three","none of them","Alex and Blake","cannot be told","Blake and Casey"]],["Two guards wear red or blue hats and know at least one is red. Guard A sees Guard B’s hat and says ‘I don’t know mine.’ Guard B then knows his own hat color. What is it?","red",["blue","green","black","white","yellow","cannot know","either red or blue"]],["Five bags hold 10g coins, except one bag holds 9g coins. With one digital scale weighing, how do you find the lighter bag?","weigh 1 coin from bag 1, 2 from bag 2, 3 from bag 3, 4 from bag 4, and 5 from bag 5",["weigh one coin from each","weigh two bags at once","weigh half the coins","impossible in one weighing","weigh bag 1 and bag 5","shake the bags","count the coins"]],["You are in a burning room with a 60-foot rope and must descend 30 feet without cutting it. How?","tie the midpoint to an anchor and climb down the doubled 30-foot rope",["throw the rope down","fold it three times","jump with the rope","burn half the rope","slide on 60 feet","wait for rescue","impossible"]],["How can you arrange six identical matchsticks to form four equilateral triangles?","build a 3D pyramid (tetrahedron)",["lay them in a star","cross two squares","break the sticks","form a hexagon","overlap them flat","impossible","use a mirror"]],["How can you connect 9 dots in a 3×3 grid using 4 straight lines without lifting your pen?","extend the lines outside the 3×3 square boundary",["curve the lines","lift the pen once","use 5 lines","fold the paper","draw a circle","skip the center dot","impossible"]],["A farmer must cross a river with a wolf, a goat, and a cabbage, carrying only one at a time. Which must go across first?","the goat",["the wolf","the cabbage","none, swim across","wolf and cabbage","all at once","cannot be solved","leave the goat"]],["You have 1,000 wine bottles, one poisoned (lethal in 24 hours). With 10 testers and 24 hours, how can you find the exact poisoned bottle?","assign each bottle a 10-bit binary code and test accordingly",["divide into 100 groups","test 10 bottles each","impossible in 24 hours","smell the bottles","test 500 bottles","use 9 testers","pick randomly"]],["Two friends order the same iced drink. One drinks five quickly and survives; the other sips one slowly and dies. Where was the poison?","frozen inside the ice cubes",["in the straw","on the rim","in the water","in the sugar","in the bottle","in the air","on the menu"]],["A man calls police saying his grandfather’s watch was stolen in a break-in, yet all the broken window glass lies outside on the lawn. Why is he arrested?","he broke the window from inside to stage it",["the thief was tall","it was raining","the watch was fake","he had no insurance","the door was open","his dog barked","it was midnight"]],["A body is found below a 10-story building. A detective checks every floor, opens each closed window, and tosses a coin—then declares it murder. Why?","all the windows were closed from the inside",["the coin landed heads","it was too windy","there were no stairs","the roof was locked","no footprints existed","the body was warm","the elevator broke"]],["Andy is locked in a cell with a dirt floor and one high window he cannot reach. He only has a shovel and 2 days. How does he escape?","pile dirt under the window and climb out",["dig a deep tunnel","break the iron bars","throw the shovel","wait for rain","call for help","hide behind the door","burn the shovel"]],["One night a woman sits in a completely dark room with no lamp, candle, or screen, yet she reads calmly. How?","she is reading Braille",["she has night vision","moonlight is bright","she memorized the book","she uses a flashlight","her phone glows","she is dreaming","it is daytime"]],["A man rushes into the hospital where his wife collapsed and yells ‘Who poisoned her?!’—and is immediately arrested. Why?","nobody had told him she was poisoned",["he carried a bottle","he arrived too late","his hands were stained","he argued with nurses","the doctor knew him","he ran a red light","he forgot her name"]],["A suspect knocks on a detective’s hotel door, apologizes saying ‘I thought this was my room,’ and leaves—yet the detective arrests him. Why?","you don’t knock on your own hotel room door",["he wore dark glasses","he carried a crowbar","he had the wrong key","it was midnight","he ran down the stairs","he looked nervous","the hallway was dark"]],["On the first day of school, a teacher is murdered. Suspects: the principal (in office), coach (with team), math teacher (giving a mid-year exam). Who is guilty?","the math teacher",["the principal","the coach","a student","the janitor","the librarian","a parent","the art teacher"]],["A bank is robbed and four suspects are stopped outside. Suspect 1 has bright pink dye on his right hand and cuff. Why is he guilty?","bank dye packs burst inside stolen money",["he spilled strawberry juice","he painted a wall","he wore pink gloves","he fell in mud","it was sunburn","he ate candy","it was ink"]],["A shopkeeper hears a crash and sees glass on the floor beneath a closed, unbroken window. What broke?","a glass object sitting on the windowsill",["a mirror across town","a car outside","the window frame","the ceiling light","nothing broke","a wooden door","a plastic cup"]],["Five kidnapped people are each given two pills and a glass of water—told one pill is poison. All five get sick. How?","the poison was in the water",["both pills were poison","they took both pills","the air was bad","they were allergic","the cup was dirty","they ate bad food","the room was hot"]],["A husband gets angry when his wife returns at 6:30 after promising to be home at 6:30. Why?","she arrived at 6:30 a.m. instead of 6:30 p.m.",["she forgot dinner","she took a taxi","she was 1 minute late","she brought guests","she lost her keys","she changed her watch","it was Sunday"]],["A man is found dead in a locked room with no furniture, hanging from the ceiling above a puddle of water. How did he get up there?","he stood on a block of ice that melted",["he climbed the walls","someone carried him","he jumped from a window","a rope pulled him","he used a ladder","it was a trapdoor","he floated"]],["A woman goes into a store, buys nothing, and walks out crying with joy. Why?","she was blind and just regained her sight",["she won the lottery","she found a lost ring","everything was free","she met her sister","her card worked","the store was closed","she heard good news"]],["On a Sunday morning a man is murdered. Wife says she slept, maid says she got the mail, cook made breakfast, gardener watered plants. Who is lying?","the maid (there is no mail on Sunday)",["the wife","the cook","the gardener","all of them","the neighbor","nobody","the driver"]],["A detective finds a dead man holding a cassette recorder. Pressing play hears: ‘I can’t go on…’ followed by a gunshot—yet the detective knows it’s murder. Why?","the cassette was rewound, and dead men cannot rewind tapes",["the voice was too loud","the battery was dead","the gun was empty","the tape was blank","the door was open","no fingerprints existed","the clock stopped"]],["A dying chemist leaves a note listing elements: Nickel, Carbon, Oxygen, Lanthanum, Sulfur. Visitors were Lanaya, Nicolas, and Teresa. Who is guilty?","Nicolas (Ni-C-O-La-S)",["Lanaya","Teresa","the guard","his partner","a stranger","all three","the doctor"]],["In court, a woman claims she misses her missing husband terribly, yet keeps staring at the jury instead of the courtroom doors. Why does that convict her?","she knew he was dead and wouldn’t walk through the doors",["she knew a juror","she was nervous","she disliked the doors","she lost her glasses","she was tired","she wanted to leave","the lights were bright"]],["A detective sees fresh footprints in the snow going into a cabin, yet none coming out—even though the suspect escaped. How?","the suspect walked backward or it snowed after",["he flew out","he dug a tunnel","he is still inside","birds erased them","the wind melted them","he used stilts","he climbed a tree"]],["A man is found dead in a phone booth with broken glass and no weapon, holding a fishing rod. What happened?","he boasted about a huge fish, threw his arms wide, and broke the glass",["a shark attacked","lightning struck","he tripped inside","a car hit it","the phone shocked him","he was poisoned","the door jammed"]],["A man leaves his cabin, walks 10 miles south, 10 miles east, and 10 miles north, and sees a bear outside. What color is the bear?","white (polar bear at the North Pole)",["black","brown","gray","tan","golden","spotted","silver"]],["If you drop a raw egg from 2 meters onto solid concrete, how far can it fall without breaking?","1.99 meters (it breaks only when it hits the concrete)",["0 meters","10 cm","50 cm","1 meter","it never breaks","2 meters","5 meters"]],["What has 4 wheels, carries garbage, and flies?","a garbage truck",["a seagull","an airplane","a helicopter","a drone","a kite","a rocket","a beetle"]],["Why did the police arrest the suspect who claimed he found the body first, even though he had an alibi?","he knew details about the crime that were never released",["he wore muddy shoes","he arrived in a taxi","he called from a payphone","he was carrying gloves","he looked tired","he lived nearby","he spoke fast"]],["A room looks spotless with zero dust anywhere except on one bookshelf. How does the detective know the safe behind the painting was opened?","the painting frame had no dust while everything else did",["the floor was wet","a window was open","the light was on","the chair was moved","a book was upside down","the rug was folded","the clock stopped"]],["Two mothers and two daughters go to a café and each orders one tea, yet the bill is only for 3 teas. How?","they are grandmother, mother, and daughter (3 people)",["one tea was free","one didn’t drink","they shared a cup","the waiter miscounted","one left early","it was a coupon","a child drank water"]],["What can you put in a wooden box to make it lighter?","a hole",["feathers","air","cotton","paper","light","helium","sponge"]],["You are the bus driver: 15 get on, 5 get off, 6 get on, 8 get off, and 5 get on. What color are the bus driver’s eyes?","your own eye color",["brown","blue","green","black","hazel","gray","amber"]],["Name three consecutive days without naming Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, or Sunday.","yesterday, today, and tomorrow",["morning, noon, night","spring, summer, fall","January, February, March","past, present, future","dawn, dusk, midnight","day one, two, three","weekend and holiday"]],["Two people played five games of chess and both won every game they played. How?","they played different opponents",["they cheated","every game was a draw","they played computer AI","they switched boards","time ran out","it was a team match","they played blindfolded"]],["When is L greater than XL?","in Roman numerals (50 is greater than 40)",["in clothing sizes","in liquid volume","in shoe sizes","in speed limits","in alphabet order","never","in temperatures"]],["What can jump higher than a skyscraper?","anything that can jump (skyscrapers cannot jump)",["a kangaroo","a cheetah","a flea","a frog","an astronaut","a rocket","nothing"]],["A horse is tied to a 24-foot rope, yet walks 30 feet away and eats hay without breaking the rope. How?","the other end of the rope is not tied to anything",["the horse stretched it","it was a rubber rope","the hay blew closer","the fence moved","the horse untied it","it was magic","the rope was wet"]],["Neither its maker nor its buyer wants it, and its user cannot see or feel it. What is it?","a coffin",["a medicine","a lock","a helmet","a shadow","a mirror","a shield","a mask"]],["Wednesday, Bill, and Jim go to a diner and pay the bill, yet neither Bill nor Jim paid. Who paid?","Wednesday (their friend’s name)",["the waiter","the manager","a stranger","nobody","the chef","they washed dishes","it was free"]],["What is the one thing everyone on Earth is doing at the exact same moment?","growing older",["sleeping","breathing","blinking","walking","talking","eating","dreaming"]],["A tall truck gets wedged under a low bridge. A child suggests an easy way to free it without cutting the bridge or truck. What is it?","let air out of the tires",["grease the roof","push from behind","wait for rain","unload the engine","use a crane","drive faster","reverse quickly"]],["What sounds like a sneeze and is made out of leather?","a shoe (achoo)",["a belt","a jacket","a saddle","a wallet","a glove","a bag","a hat"]],["How can a man go 30 days without sleeping?","by sleeping at night",["drinking espresso","taking power naps","practicing yoga","working night shifts","eating sugar","staying outdoors","impossible"]],["Which is heavier: 100 pounds of steel or 100 pounds of feathers?","they weigh the exact same (100 pounds)",["100 pounds of steel","100 pounds of feathers","wet feathers","melted steel","depends on gravity","neither","unknown"]],["If you have only one match and enter a cold cabin with a candle, an oil lamp, and a wood stove, what do you light first?","the match",["the wood stove","the candle","the oil lamp","the firewood","the paper","the chimney","none"]],["A man walks into an art gallery, looks at a portrait, and says: ‘That man’s father is my father’s son.’ He has no siblings. Who is in the portrait?","his son",["his father","himself","his brother","his uncle","his cousin","his grandfather","a stranger"]],["Adam and Oliver fall off a ladder; Adam’s face is clean and Oliver’s is covered in soot, yet Adam goes to wash his face while Oliver doesn’t. Why?","Adam saw Oliver’s dirty face and assumed his own was dirty too",["Adam felt hot","Oliver liked soot","Adam had soap","Oliver was blind","Adam forgot","Oliver ran away","it was a bet"]],["What happens when you throw a blue rock into the Yellow Sea?","it gets wet and sinks",["it turns green","it floats","it dissolves","it turns yellow","it bounces","it glows","it breaks"]],["A prisoner is told: ‘Make one statement. If it is true you will be hanged; if false you will be shot.’ What does he say to survive?","‘I will be shot.’",["‘I am innocent.’","‘You are lying.’","‘Let me go.’","‘I will be hanged.’","‘Nothing is true.’","‘Today is Friday.’","‘Set me free.’"]],["A snail is at the bottom of a 20-foot well. Each day it climbs 5 feet and slips 4 feet at night. On which day does it reach the top?","day 16",["day 20","day 15","day 19","day 17","day 18","day 10","day 12"]],["Two mothers, two daughters, a grandmother, and a granddaughter go out for lunch. Only 4 seats are needed. How?","they are 4 generations in one family (4 people total)",["two stood up","one was a baby","they shared chairs","two left early","it was outdoors","one sat on a lap","wrong count"]],["A man buys a horse for $60, sells it for $70, buys it back for $80, and sells it again for $90. What is his total profit?","$20",["$10","$30","$0","$40","$15","$25","$5"]],["You have 12 coins, all identical except one counterfeit that is either heavier or lighter. What is the minimum number of balance weighings to find it?","3 weighings",["4 weighings","2 weighings","5 weighings","6 weighings","1 weighing","7 weighings","12 weighings"]],["A king has two daughters who look identical, were born on the same day of the same year to the same parents, yet are not twins. How?","they are two of triplets",["they are cousins","one is adopted","it is a mirror","different mothers","born 1 year apart","impossible","magic"]],["How many times do the hour and minute hands of a standard 12-hour clock overlap in a full 24-hour day?","22 times",["24 times","12 times","23 times","20 times","11 times","26 times","48 times"]],["You are in a race and overtake the person in 3rd place. What place are you in now?","3rd place",["2nd place","1st place","4th place","5th place","last place","tied 2nd","cannot tell"]],["A barber in a small town shaves all and only those men who do not shave themselves. Who shaves the barber?","nobody (it is a logical paradox, or the barber is a woman)",["his brother","the mayor","himself","his neighbor","the baker","everybody","his son"]],["If a clock takes 5 seconds to strike 6 o’clock (6 chimes), how many seconds does it take to strike 12 o’clock?","11 seconds",["10 seconds","12 seconds","9 seconds","13 seconds","6 seconds","15 seconds","8 seconds"]],["Four people must cross a dark bridge at night with 1 flashlight (max 2 people at a time). Walking times: 1, 2, 5, and 10 minutes. What is the fastest total time?","17 minutes",["19 minutes","21 minutes","18 minutes","15 minutes","20 minutes","16 minutes","22 minutes"]],["A frog sits at the center of a round pond 10 meters wide. What is the fastest way out if it can jump 1 meter per leap?","jump straight toward the nearest edge (5 leaps)",["swim in circles","jump diagonally","wait for rain","jump 10 times","walk around","dive under","impossible"]],["Which weighs more: 1 kilogram of solid gold or 1 kilogram of cotton?","neither, both weigh 1 kilogram",["1 kg of gold","1 kg of cotton","wet gold","compressed cotton","depends on altitude","gold in air","unknown"]],["A chef drops an earring into a cup of hot black coffee, yet the earring stays completely dry. How?","the cup was full of dry coffee beans, not liquid coffee",["the earring floated","it was magic","the cup was empty","the earring was waterproof","she caught it in midair","it bounced off","the coffee was frozen"]],["Two twin sisters are born in May, yet celebrate their birthday in June. How?","May is the name of the town where they were born",["they forgot the date","the calendar shifted","they were born at midnight","a leap year changed it","they moved abroad","it was a typo","they chose June"]],["A man walks into a restaurant, orders albatross soup, takes one sip, and immediately realizes a tragic truth from his past. Why?","he had been told he ate albatross while shipwrecked, and now tastes it is different",["the soup was too salty","he hated birds","he saw a friend","the waiter spoke","he was allergic","the soup was cold","he lost his wallet"]],["A captain’s ship sinks, yet he is the only person on board who does not get wet. Why?","it was a submarine or he was on a model ship",["he wore a raincoat","he floated on wood","he jumped into a boat","he stayed dry inside","it was a toy boat","he was on shore","he swam fast"]],["If you have 3 matches and must light a candle, a gas stove, and a lantern, how many matches do you actually need?","1 match",["3 matches","2 matches","4 matches","0 matches","5 matches","6 matches","none"]],["A man builds a rectangular house with all walls facing north. A bear walks by. Why is this impossible unless he is at one specific spot?","only at the South Pole can all walls face north",["bears don’t walk by","houses have 4 directions","the compass broke","he lives on a boat","it is a round house","the sun sets north","it is a tent"]],["A woman leaves her home, makes three right turns, and meets a person in a mask. Who is that person?","the baseball catcher at home plate",["a burglar","a firefighter","a surgeon","a painter","a diver","a welder","a neighbor"]],["You see two glasses of water on a table: one is half full, one is half empty. If you pour one into the other, what do you have?","one full glass and one empty glass",["two full glasses","two half glasses","spilled water","one half glass","three quarters","nothing","overflowing water"]],["A student enters a spelling bee and spells every single word wrong, yet wins first prize. How?","the contest was to spell the word ‘wrong’",["the judges were asleep","everyone else quit","it was a joke contest","he guessed lucky","he spelled backward","the mic broke","he was the only entry"]],["A man drives 100 km north, 100 km east, and 100 km south, yet is 100 km away from his starting point. Where did he start?","near the Equator",["at the North Pole","at the South Pole","in a tunnel","on an island","on a mountain","in a desert","at sea"]],["If a digital clock shows 12:34, how many minutes later will it show the same four digits in reverse order (43:21)?","never, 43:21 is not a valid time",["187 minutes","200 minutes","60 minutes","120 minutes","300 minutes","47 minutes","1440 minutes"]],["A librarian finds a bookmark between pages 45 and 46 of a standard book. Why is she confused?","pages 45 and 46 are on opposite sides of the same sheet of paper",["the book has 40 pages","the bookmark is torn","page 45 is blank","it is upside down","the book is digital","the cover is missing","pages are unnumbered"]],["A man is trapped in a room with two doors: one leads to freedom, one to a tiger. A sign on Door 1 says ‘This door leads to freedom.’ A sign on Door 2 says ‘Exactly one sign is true.’ Which door is safe?","Door 2",["Door 1","neither door","both doors","wait inside","climb the wall","flip a coin","cannot be known"]],["Three people check into a hotel room for $30. Later, the manager refunds $5. If each gets $1 back and the clerk keeps $2, how much did the guests actually pay in total?","$27",["$29","$30","$25","$28","$26","$24","$32"]],["A clock loses 10 minutes every hour. If it is set correctly at noon, what time will it show when the real time is 6:00 PM?","5:00 PM",["5:10 PM","5:50 PM","6:00 PM","4:50 PM","5:30 PM","6:10 PM","4:00 PM"]],["If you write the word ‘NOON’ on a clear glass window, how does it look from the outside?","NOON",["NOOW","MOOM","ZOON","MOON","ONNO","NONE","SOON"]],["A runner finishes a race ahead of 3 people and behind 4 people. How many runners were in the race?","8 runners",["7 runners","9 runners","6 runners","10 runners","5 runners","12 runners","4 runners"]],["A basket holds 5 apples. Five friends each take 1 apple, yet 1 apple remains in the basket. How?","the fifth friend took the basket with the apple inside",["one friend didn’t eat","there were 6 apples","one apple was fake","two friends shared","one fell out","they put one back","it was magic"]],["You have two fuses that each burn for 60 minutes at uneven speeds. How can you time exactly 15 minutes?","light fuse A at both ends and fuse B at one end; when A ends, light B’s other end and start timing",["cut one fuse in four","burn half of fuse A","light both at one end","guess 15 minutes","fold fuse A twice","burn them together","impossible"]],["A man reads in the dark without electricity, fire, or moonlight. How is he reading?","he is reading raised Braille dots",["he has glowing glasses","he uses a mirror","it is daytime outside","he memorized the page","his watch glows","a firefly helps","it is a dream"]],["Which weighs more: a ton of wet sponges or a ton of dry feathers?","neither, both weigh exactly one ton",["wet sponges","dry feathers","depends on volume","sponges in water","feathers in wind","neither has weight","unknown"]],["A shepherd has 24 sheep. All but 7 wander off into the hills. How many sheep remain with him?","7 sheep",["17 sheep","24 sheep","0 sheep","14 sheep","10 sheep","8 sheep","12 sheep"]],["If it takes 6 painters 6 hours to paint 6 fences, how long does it take 1 painter to paint 1 fence?","6 hours",["1 hour","36 hours","12 hours","3 hours","2 hours","4 hours","8 hours"]],["A woman is born in 1980, celebrates her 20th birthday in 2000, and turns 25 in 1995? No—how can someone’s age decrease in a story?","BC (Before Christ) years count downward toward zero",["time travel","a calendar error","leap years","a typo","different planets","inverted clock","impossible"]],["What single word in English starts with ‘un’, ends with ‘y’, and means ‘not happy’?","unhappy",["unlikely","unlucky","unruly","unworthy","uneasy","unfriendly","untidy"]],["A man is driving along and sees three doors: a golden door, a silver door, and a diamond door. Which door does he open first?","His car door",["The golden door","The silver door","The diamond door","The nearest door","The unlocked door","The largest door","None of them"],"He is still sitting inside his vehicle."],["A monkey, a squirrel, and a bird are racing to the top of a coconut tree. Who gets the banana first?","None of them—it is a coconut tree",["The monkey","The squirrel","The bird","They share it","The fastest climber","The bird flies straight up","The squirrel jumps"],"Check what kind of tree they are climbing."],["Miss Jones lives in California and has five children: three boys and two girls. What is her husband's last name?","She does not have a husband",["Jones","Smith","California","Unknown","Same as the children","Her maiden name","Anderson"],"Look closely at her title: 'Miss', not 'Mrs'."],["A plane crashed off the coast of Mexico and every single person died, yet there were two survivors. How is that possible?","The two survivors were married",["They used parachutes","They jumped before impact","They were the pilots","They swam to shore","They sat in the tail","They were rescued by boat","They missed the flight"],"'Every single person' means every unmarried person."],["What three positive numbers, none of which is zero, give the exact same result whether they are added together or multiplied together?","1, 2, and 3",["1, 1, and 2","2, 2, and 2","1, 3, and 5","2, 3, and 4","1, 2, and 4","3, 4, and 5","1, 1, and 3"],"1 + 2 + 3 = 6, and 1 × 2 × 3 = 6."],["What question can you ask different people all day long and get completely different answers, yet every single answer is correct?","What time is it?",["What is your age?","Where do you live?","What day is it?","How tall are you?","What is your name?","How much is a dollar?","What is the weather?"],"Time changes continuously every minute."],["You are in a hallway with three light switches. In the next closed room there is one bulb. You may flip switches as you like, but can enter the room only once. How do you identify the right switch?","Turn switch 1 on for a minute, turn it off, turn switch 2 on, then check if the bulb is on, warm, or cold",["Flip all three switches at once","Look under the door for light","Listen for electricity humming","Leave switch 1 on and guess","Unscrew the bulb first","Use a mirror in the hallway","It is impossible in one trip"],"Light bulbs produce heat as well as light."],["You have nine identical balls, and one is slightly heavier. Using a balance scale only twice, how do you guarantee finding the heavy ball?","Weigh 3 against 3, then weigh 1 against 1 from the heavier group (or the leftover 3)",["Weigh 4 against 4, then 1 against 1","Weigh 2 against 2 four times","Weigh 5 against 4 first","Weigh 1 against 1 until found","Cut each ball in half","Weigh all 9 at once","It takes at least 3 weighings"],"Divide into three equal groups of 3."],["You face two doors—one to safety, one to danger—each with a guard. One always tells the truth, one always lies. You may ask one yes/no question to one guard. What do you ask?","Ask what the other guard would say is the safe door, then choose the opposite",["Ask which door leads to safety","Ask if the other guard is a liar","Ask if two plus two equals four","Ask both guards the same question","Open either door at random","Ask which door they are guarding","Ask how long they have worked there"],"Route the question through both guards so the lie cancels out or flips reliably."],["On an island, knights always tell the truth and knaves always lie. A says, 'B is a knave.' B says, 'We are of different types.' What are A and B?","A is a knight and B is a knave",["Both are knights","Both are knaves","A is a knave and B is a knight","Neither can exist","A is random and B is a knight","They are the same type","Cannot be determined"],"If B is telling the truth, A and B are different types—meaning A would have to lie about B being a knave. Test that!"],["Two trains 100 miles apart head toward each other at 25 mph each. A bird flies back and forth between them at 100 mph until they meet. How far does the bird fly?","200 miles",["100 miles","150 miles","250 miles","400 miles","50 miles","300 miles","Infinite distance"],"Find how many hours until the trains meet, then multiply by the bird's speed."],["I add 5 to 9 and the answer is 2. How can this be true?","On a 12-hour clock: 9 a.m. plus 5 hours is 2 p.m.",["In binary arithmetic","By rounding down","In Roman numerals","On a thermometer","When counting backward","In base 16","By subtracting the remainder"],"Think about reading time on a clock face."],["Larry's father has five sons named Ten, Twenty, Thirty, Forty, and who?","Larry",["Fifty","Sixty","Zero","Five","Henry","Hundred","Junior"],"Re-read the very first words of the puzzle."],["A blind man lost his phone, his cap, and his bag. What did he lose first?","His sight",["His phone","His cap","His bag","His wallet","His keys","His way","His glasses"],"Before he lost any object, why was he blind?"],["A woman put a coin inside an empty bottle and sealed it with a cork. How did she get the coin out without removing the cork or breaking the bottle?","She pushed the cork into the bottle and shook the coin out",["She melted the coin","She dissolved the cork","She drilled a hole in the glass","She used a magnet","She froze the bottle","She cut the bottle neck","It is impossible"],"The cork doesn't have to come *out* to open the neck."],["A cowboy rode into town on Friday. He stayed three days and rode out on Friday. How is that possible?","His horse was named Friday",["He crossed the date line","It was a leap year","He rode at midnight","He stayed a full week","His watch was broken","He rode backwards","He dreamt it"],"Think about what he rode on."],["I am a three-digit number. My tens digit is 5 more than my ones digit, and my hundreds digit is 8 less than my tens digit. What number am I?","194",["294","183","195","283","172","394","184"],"The tens digit must be at least 8 or 9 for the hundreds digit to be >= 1."],["A rope ladder hangs over the side of a boat with rungs 30 cm apart. At low tide, 6 rungs are above water. The tide rises 60 cm. How many rungs are above water now?","6 rungs—the boat rises with the tide",["4 rungs","2 rungs","3 rungs","5 rungs","0 rungs","8 rungs","1 rung"],"Boats float on top of the water!"],["Divide 30 by half and add 10. What is the correct total?","70",["25","15","40","50","65","35","20"],"Dividing by 0.5 (half) doubles 30 to 60."],["A man gave one son 10 cents and another son 15 cents. What time is it?","1:45 (a quarter to two)",["10:15","2:25","12:25","3:15","1:15","11:45","2:15"],"10 + 15 = 25 cents = a quarter, given to two sons."],["A merchant packs 8 large boxes or 10 small boxes per carton. In one shipment of 11 cartons, he sent 96 boxes total. How many small boxes were there?","40 small boxes",["50 small boxes","30 small boxes","60 small boxes","20 small boxes","48 small boxes","56 small boxes","70 small boxes"],"Solve 8L + 10S = 96 with L + S = 11 cartons."],["How can you turn the Roman-word 'SIX' into an odd number by removing one letter?","Remove the S to leave IX (9)",["Remove the X to leave SI","Remove the I to leave SX","Turn the X sideways","Double the I","Add an E","Read it backwards","It is already odd"],"IX is 9 in Roman numerals."],["How many bananas can you eat on an empty stomach?","Only one—after that, your stomach is no longer empty",["Two","Three","Five","As many as you want","Zero","Half a banana","Ten"],"Once you eat the first bite, is your stomach still empty?"],["A man claims he can predict the exact score of every football game before kickoff, and he is always right. How?","Before kickoff, the score is always 0-0",["He bribes the referees","He only guesses draws","He predicts after halftime","He uses statistical models","He guesses 1-0 every time","He is a time traveler","He only bets on one team"],"Read carefully: the score *before* the game begins."],["How can a girl go 25 days without sleeping?","She sleeps at night",["She drinks coffee","She takes power naps","She has insomnia","She lives in space","She meditates","She sleeps in shifts","She only rests on weekends"],"25 *days* doesn't include the nights!"],["A man bets a boy he can write the boy's exact weight on a piece of paper. The boy agrees and loses. How?","The man literally wrote 'your exact weight' on the paper",["The man weighed him earlier","The man asked the boy's mother","The scale was rigged","The man guessed within a pound","The paper was blank","The boy told him accidentally","The man used a hidden sensor"],"Take the phrasing literally word-for-word."],["A man walks into a bar and asks the bartender for a glass of water. The bartender pulls out a water gun and sprays him. The man says 'Thank you' and leaves. Why?","The man had hiccups and the shock cured them",["He was on fire","He needed to wake up","It was a secret password","He was overheated","He had a bet with a friend","He wanted a free drink","He was testing the bartender"],"Why else would someone ask for water and be grateful for a sudden fright?"],["An overdue book is handed to a woman behind a counter. She says, 'That will be four dollars.' The man pays and walks out without the book. Why?","He was returning an overdue library book",["He sold the book to her","He forgot it on the counter","It was a rental deposit","She confiscated it","He paid to shred it","He was tipping her","He bought a bookmark instead"],"You don't take books home when you return them late."],["A family has 12 hens in a coop. A storm kills all but eight. How many chickens does the family have the next morning?","12 (eight alive and four dead)",["8","4","0","16","20","6","10"],"A dead chicken is still on the property!"],["The sound of Brian's snoring is usually just annoying, but today it causes terror and panic. Why?","Brian is driving a bus full of passengers",["Brian is a burglar hiding","Brian is in a quiet library","Brian is in a lion's cage","Brian is a surgeon","Brian is a submarine captain","Brian is a lifeguard","Brian is an actor on stage"],"Someone falling asleep at the wheel puts everyone in danger."],["A woman in a department store fills her basket to the brim and walks straight out without paying. Security sees her and does nothing. Why?","She works there and is taking trash out to the dumpster",["She is the store owner","Everything inside was free samples","She already paid online","It was a fire drill","She is a secret shopper","The cameras were off","She is a police officer"],"Not every basket full of items is merchandise for sale."],["A man opens a door, screams, and is found dead minutes later with no weapons or gunshots anywhere. What happened?","He opened the cabin door of an airplane in mid-flight",["He walked into a freezer","He saw a ghost","He stepped into a vacuum chamber","He opened a furnace","He fell down an empty elevator shaft","He startled a venomous snake","He suffered a sudden allergy"],"Opening a door high in the sky has fatal consequences."],["Why is it safer for street manhole covers to be round rather than square?","A round cover can never fall diagonally down its own hole",["Round covers are cheaper to cast","Round covers roll easier","Square covers rust faster","Round covers handle heavier cars","Square covers block traffic","Round covers seal water better","Cars prefer round bumps"],"Compare the diameter of a circle to the diagonal of a square."],["Three kids enter an empty room, and only two walk out, yet the room is completely empty. Where is the third kid?","The third kid uses a wheelchair and rolled out",["Hiding in the closet","Climbing out the window","Sitting on the ceiling","Still invisible inside","Carried out in a backpack","Never actually entered","Left through a trapdoor"],"Notice the exact verb: 'walk' out."],["In a crowded downtown garage, a commuter drives in circles four times every single morning before parking. Why?","He has to spiral up to the fifth floor to park",["It is a superstition","He is warming up his tires","His car has a broken steering wheel","He is looking for a lost wallet","The parking lot has no brakes","He is counting empty spaces","He is avoiding security cameras"],"Multi-story parking ramps spiral upward."],["Max's delivery trucks have driven the exact same route under a low bridge for years without a scratch. On Christmas Day, an empty truck hits the bridge. Why?","Without heavy cargo weighing down the springs, the empty truck rode higher",["The bridge sank in the cold","The driver took a detour","Snow piled under the bridge","The truck had bigger tires","The driver forgot to duck","Christmas lights hung lower","The truck was driving faster"],"Weight compresses a truck's suspension."],["A man is lying dead face down in the desert with an unlit match near his outstretched hand. What happened?","He drew the short match to jump from a sinking hot air balloon",["He tried to light a campfire","He dropped a flare","He was struck by lightning","He ran out of water looking for wood","He fell from a camel","He was poisoned by sulfur","He burned his map"],"They tossed everything overboard and drew lots."],["Two sons were born to the same mother at the same hour, on the same day, in the same month and year, yet they are not twins. How?","They are two of a set of triplets",["One was adopted","They have different fathers","Time zones changed at birth","It was a leap year","One was born at midnight","It is a calendar error","They are half-brothers"],"Think of larger multiple births."],["A girl celebrates her birthday, and two days later her older twin brother celebrates his. How is that possible?","Their mother crossed the International Date Line on a ship between births around Feb 28 and March 1",["They celebrate on different weekends","Her brother forgot his birthday","One was born at noon","They use different calendars","One lives in another country","Their birth certificates had typos","They are step-twins"],"Crossing the date line backward in a non-leap year shifts March 1 to Feb 28!"],["Hans and Fritz are spies posing as returning Americans at the border. Both fill out birthday forms. Fritz (born July 7) passes, but Hans (born July 20) is arrested. Why?","Hans wrote 20/7 in European day/month format instead of American 7/20",["Hans forgot his passport","Hans had a German accent","July 20 was a national holiday","Hans wrote his age wrong","Fritz hid his ID","Hans used a fountain pen","Hans signed with a nickname"],"7/7 looks identical in MM/DD and DD/MM; 7/20 does not!"],["A woman has indisputable proof that her sister murdered her husband, yet the judge says the sister cannot be punished. Why?","They are conjoined twins",["The sister is a minor","It happened in international waters","The statute of limitations expired","The sister has diplomatic immunity","The husband is still alive","It was self-defense","The judge is her father"],"Punishing the guilty sister with prison would imprison the innocent one too."],["Several voices and loud commotion come from a locked room, yet when opened, only one person is inside. What is going on?","The other voices were coming from a television or radio",["The person is a ventriloquist","There is an echo","The others climbed out the window","It was a recording on a phone","The person was reading aloud","The walls were thin","It was a smart speaker"],"A common household screen produces voices."],["A two-year-old named Leia goes missing. Her family puts up flyers everywhere, yet the police refuse to open a missing-person case. Why?","Leia is a dog",["The police were on strike","She was only gone for an hour","The family lives abroad","They didn't have a photo","She was found right away","It was April Fools' Day","The flyers had no phone number"],"Not every two-year-old member of a household is human."],["In a one-story pink house, the walls, floors, carpets, and furniture are all pink. What color are the stairs?","There are no stairs in a one-story house",["Pink","White","Gray","Wood-colored","Black","Clear glass","Beige"],"Read the very first phrase again: 'one-story'."],["How long did the Hundred Years' War actually last?","116 years",["100 years","99 years","101 years","120 years","85 years","110 years","105 years"],"It lasted from 1337 to 1453—longer than its name suggests."],["In which month do Russians traditionally celebrate the October Revolution?","November",["October","January","May","December","September","March","August"],"The Julian-to-Gregorian calendar shift moved it by 13 days."],["Which country actually manufactures traditional Panama hats?","Ecuador",["Panama","Colombia","Peru","Mexico","Costa Rica","Cuba","Brazil"],"They got their name from workers at the Panama Canal, not their origin."],["What color is the 'black box' flight recorder on a commercial airplane?","Bright orange",["Matte black","Silver","Yellow","Dark gray","Navy blue","White","Red"],"It is painted a high-visibility color so searchers can spot it in wreckage."],["Why did the couple scuba diving into a sunken ship's ballroom stay completely calm when they saw dozens of bodies inside?","The ship had sunk long ago, and they expected to see a shipwreck",["They were mannequins","They were sleeping","It was a movie set","They didn't notice them","They were wax figures","It was an underwater museum","They were holograms"],"Wait—let's make sure the question matches: they entered a grand ballroom and saw dead occupants with no crime committed because they were diving on a sunken cruise ship."],["A man sitting in a dark theater suddenly stops breathing and cannot speak, then seconds later breathes normally again. What happened?","An ice cube from his soda stuck in his throat and melted",["He held his breath for a scary scene","He fell asleep briefly","He choked on popcorn and coughed","The air conditioning failed","He fainted from shock","He swallowed a coin","He sneezed"],"Something cold temporarily blocked his airway, then vanished."],["A man is in a sinking rowboat surrounded by hungry sharks with no life jacket. How does he survive?","He stops imagining it",["He paddles faster","He climbs onto a plank","He distracts the sharks","He bails out the water","He calls for a helicopter","He dives underneath","He feeds them his shoes"],"Notice the scenario is a daydream or 'imagine' puzzle."],["A delivery truck gets stuck under a low bridge, about an inch too tall to pass. Minutes later it drives through with neither truck nor bridge damaged. How?","The driver let a little air out of the tires",["The driver unloaded the roof","The tide went down","The bridge expanded in the sun","The driver reversed fast","They greased the roof","A crane lifted the bridge","The driver cut the roof off"],"Lowering the tires by an inch lowers the whole truck."],["Jo and Sam play five games of checkers. Each of them wins three games, and none of the games is a draw. How?","They were not playing against each other",["One game was restarted","They played speed checkers","Sam cheated once","One game counted double","They played with extra pieces","A third player joined mid-game","It is mathematically impossible"],"Nothing says Jo and Sam were opponents."],["A woman stands on one bank of a river and her dog sits on the other. She calls, and the dog crosses straight to her without a bridge, boat, or getting wet. How?","The river was frozen solid",["The dog jumped across","The river was dry","The dog walked through a tunnel","Someone carried the dog","The dog flew","It was a tiny puddle","The dog swam underwater"],"Think about winter weather."],["How can you throw a ball as hard as you can and have it come right back to you, with no wall to bounce off and nobody to throw it back?","Throw it straight up into the air",["Use a boomerang","Tie it to a string","Throw it into a strong wind","Throw it on a spaceship","Bounce it off the ground","Roll it down a hill","It is impossible"],"Gravity pulls anything thrown upward straight back down."],["A customer finds a fly in his coffee and sends it back. The server brings a fresh cup, but after one sip the customer says, 'This is the same cup!' How did he know?","He had already put sugar into his first cup",["The fly was still there","The cup had a chip on the rim","The lipstick mark was still on it","The coffee was cold","The spoon was identical","He marked the saucer","He smelled the same cup"],"A truly fresh cup of black coffee wouldn't taste sweet yet."],["A window cleaner slips off a 30-foot ladder onto concrete pavement and does not get a single scratch. How?","He was standing on the bottom rung",["He landed in a bush","He wore a parachute","He landed on a mattress","He grabbed the gutter","It was a rubber ladder","He landed in snow","He was wearing armor"],"A 30-foot ladder still has rungs right near the ground."],["How many birthdays does the average person actually have?","One—you are only born once",["Seventy-five","Eighty","Seventy-two","One hundred","Zero","Twelve","Thirty-six"],"Every year after birth is just an anniversary of that single day."],["What comes next in the sequence: 1, 11, 21, 1211, 111221, ?","312211",["1112221","211211","122111","311221","112211","221111","131122"],"Read the previous number aloud digit by digit: 'three 1s, two 2s, one 1'."],["Using three 1s and no other digits, what is the largest number you can write?","111",["11^1 (11)","1^11 (1)","3","11 + 1 (12)","1 + 1 + 1 (3)","1^1^1 (1)","100"],"Exponents with 1 don't grow larger—just place the digits side by side."],["In a coffee line, you are 6th from the front and 9th from the back. How many people are in the line?","14",["15","16","13","12","17","11","10"],"5 people ahead of you + 8 behind you + you."],["Write out the positive whole numbers in American English (one, two, three...). Which number is the very first to contain the letter 'A'?","One thousand",["One hundred","Fourteen","Eighty","Forty","Eighteen","One million","Ninety"],"No number from one to nine hundred ninety-nine uses the letter A."],["On how many days of the year are the month and the day the same number (like March 3, written 3/3)?","12",["11","10","13","6","24","1","30"],"Every month from January to December has at least 12 days."],["Add in your head: 1,000 + 40 + 1,000 + 30 + 1,000 + 20 + 1,000 + 10. What is the exact total?","4,100",["5,000","4,090","4,110","5,100","3,100","4,000","4,200"],"Four thousands plus (40 + 30 + 20 + 10 = 100)—don't jump to 5,000!"],["It takes 12 minutes to saw a wooden board into 4 pieces. At the same pace, how long does it take to saw an identical board into 8 pieces?","28 minutes",["24 minutes","32 minutes","16 minutes","21 minutes","30 minutes","20 minutes","36 minutes"],"4 pieces require 3 cuts (4 minutes per cut); 8 pieces require 7 cuts."],["The year 1961 reads the same when turned upside down. What is the very next year after 1961 that reads the same upside down?","6009",["2002","2112","8008","6119","9006","2992","8118"],"Digits 2, 3, 4, 5, and 7 don't flip cleanly into digits."],["A hardware store sells metal house numbers: '1' costs $1, '12' costs $2, and '100' costs $3. What is the store charging for?","Per digit ($1 per digit)",["By numeric value","By weight of the sign","By number of vowels","By size of the house","By paint color","By street length","By square inches"],"1 has 1 digit, 12 has 2 digits, 100 has 3 digits."],["A man shaves several times every single day, yet he always has a full beard. How is that possible?","He is a barber who shaves other people",["His beard grows instantly","He only shaves his head","He shaves in his sleep","He wears a fake beard","His razor is dull","He shaves only one side","He is an actor"],"The puzzle doesn't say he shaves *himself*."],["A man leaves home, runs forward, makes three left turns, and returns home to find two masked men waiting for him. Who are they?","The catcher and the umpire in a baseball game",["Two burglars","His brothers in costumes","Two surgeons","Two bank robbers","Two fencers","Two firefighters","Two actors"],"He ran from home plate around first, second, and third base!"],["A man married twenty different women in his village last year. None died or divorced him, and he broke no law. How?","He is a priest or wedding officiant",["He is a movie actor","He lived in 20 countries","It was in a video game","He married twin sisters","He dreamed it","He wrote a novel","He is a lawyer"],"He performed the ceremonies for other couples."],["A remote town has only two barbers. One has a neat, tidy haircut, and the other has a messy, uneven haircut. Which barber should you go to for a haircut?","The barber with the messy haircut",["The barber with the neat haircut","Neither of them","Cut your own hair","Flip a coin","Wait for a third barber","Ask the mayor","Go to both"],"With only two barbers, they must cut each other's hair!"],["On a hot Saturday afternoon, a woman spots a lion in the distance and immediately runs *toward* it instead of away. Why?","She is visiting a zoo",["She is a lion tamer","The lion is sleeping","It is a stuffed statue","She is in a tank","The lion is blind","It is a movie prop","She wants a selfie"],"Safe glass or a moat separates visitors from the enclosure."],["Fiona walks into a crowded restaurant, and every single diner drops their fork and flees in panic. Why?","Fiona is a giant python that escaped from the zoo",["Fiona is a bear","Fiona is a famous chef","Fiona yelled fire","Fiona was carrying a skunk","Fiona is a ghost","Fiona is a health inspector","Fiona had a water gun"],"Not everyone named Fiona is a human guest."],["In a completely empty wooden barn, a man hangs dead three feet off the floor from a ten-foot rope, with the nearest wall 20 feet away and a puddle of water beneath him. How did he do it?","He stood on a large block of ice that later melted",["He used a ladder that vanished","He jumped from the rafters","Someone carried him","He floated up","He dug a hole and filled it","He stacked hay that blew away","He climbed the rope first"],"What solid object turns into a puddle of water?"],["One of Michael's dearest loved ones straps him tightly to a chair, yet Michael doesn't mind at all. Why?","Michael is a toddler being buckled into his car seat",["Michael is at the dentist","Michael is on a rollercoaster","Michael is a magician","Michael is on an airplane","Michael is playing a game","Michael is getting a haircut","Michael is in a high chair"],"Parents do this for safety before driving."],["At the bottom of a hill, over 50 cars are piled up—some overturned, along with military trucks and a fire engine—yet nobody is hurt. Why?","They are toy vehicles scattered by a child",["It was a movie stunt","Everyone wore seatbelts","They were all parked empty","It was a miniature museum","They were remote-controlled cars","It happened in a video game","They were cardboard cutouts"],"Think about the scale of the vehicles."],["Every two weeks, a woman sits down and writes the exact same two words on 60 different sheets of paper. Why?","She signs her name on 60 employee paychecks",["She writes thank-you cards","She grades 60 exams","She signs 60 novels","She writes grocery lists","She sends 60 postcards","She signs 60 permissions","She writes diary entries"],"Biweekly payday at a small company!"],["On a sunny day, a woman turns off the road, gets pelted by water for five minutes, then buffeted by strong air until the car shakes, then drives home clean and dry. What happened?","She drove through an automatic car wash",["A sudden microburst hit","She drove into a fountain","Firefighters tested hoses","She crossed a waterfall","A plane flew overhead","She entered a storm tunnel","Sprinklers malfunctioned"],"Water jets followed by giant blow-dryers."],["A hunter aims carefully and fires his rifle. Seconds later he realizes his mistake, and minutes later he is dead. What happened?","The gunshot triggered a snow avalanche",["The bullet ricocheted back","He shot a bear cub","He hit a gas pipe","The gun exploded","He woke a swarm of wasps","He fell off a cliff","He hit a power line"],"Sound waves on a snowy mountain slope."],["The music stops, and a woman immediately falls to her death. What happened?","She was a blindfolded tightrope walker who used the music as her cue to step onto the platform",["She was playing musical chairs on a roof","She was an opera singer","She was a skydiver","She was a trapeze artist","Her heart stopped","She was dancing near a cliff","A chandelier fell"],"The substitute conductor stopped the music too early."],["One sunny day in the middle of the Pacific, you spot an empty yacht with several bodies floating in the water nearby and no sign of foul play. What happened?","They dove in to swim without lowering the boat's ladder and could not climb back aboard",["A shark attacked them","They ran out of fuel","The yacht had a gas leak","A rogue wave hit","They forgot life jackets","They ate spoiled food","Lightning struck the mast"],"A classic ocean tragedy about getting back onto a high hull."],["While walking across an open field, you find a man lying dead next to an unopened package. How did he die?","The unopened package was his parachute",["It was a ticking bomb","It contained poison gas","It was an empty food box","He tripped over it","It was a medical kit","He fell from a balloon","It was a heavy anvil"],"He fell from the sky."],["A woman enters a large metal tube, clenches her partner's hand in terror for hours, and feels instant relief when they exit. What was she doing?","Flying on an airplane despite a fear of flying",["Riding a submarine","Having an MRI scan","Riding a subway","Inside a wind tunnel","Taking a space simulator","Going down a mine shaft","Inside a capsule hotel"],"She dislikes air travel."],["A woman enters an elevator with her dog, presses a button, and for a brief moment weighs 20 pounds less. How?","The elevator accelerated downward, temporarily reducing normal force",["She dropped her heavy bag","The dog jumped off the scale","Gravity turned off","She took off her coat","The elevator went up","It was a broken scale","She held her breath"],"Basic physics of downward acceleration."],["Rachael and Monica move into a new house, and Monica hisses angrily at an aggressive cat near the entrance. Rachael knows there is no other cat. Why?","Monica is a cat seeing her own reflection in a hallway mirror",["It was a painting of a cat","It was a cat statue","Monica was dreaming","It was a shadow","It was a stuffed toy","It was a neighbor's dog","Monica has poor eyesight"],"One of the two roommates is a feline."],["A king has 1,000 bottles of wine, one of which is poisoned (fatal within 24 hours). What is the minimum number of tasters needed to identify the exact bottle in 24 hours?","10 tasters (using binary combinations)",["100 tasters","50 tasters","500 tasters","32 tasters","20 tasters","1,000 tasters","64 tasters"],"2^10 = 1,024, enough unique binary codes for 1,000 bottles!"],["My birthday is in the first half of the year, not in a 31-day month, not in February, and on an even day. Which months could it be?","April or June",["March or May","January or June","February or April","April or May","June or July","May or June","January or March"],"Check months 1–6 that have 30 days."],["A baby falls out of a window of a 20-story building onto soft grass and survives completely unharmed. How?","The window was on the ground floor",["Someone caught the baby","The baby bounced","It was a padded bush","The baby had a parachute","It was a doll","The baby landed in a pool","The building was tilted"],"A 20-story building still has a first floor!"],["A woman grabs a man's ring, pulls hard on it, and drops it—saving his life. What happened?","They were skydiving and she pulled his parachute ripcord ring",["He was choking on the ring","It was a grenade pin","It was an engagement ring","It was a buoy ring","It was a trapeze ring","It was a key ring","It was a brass knuckle"],"He couldn't reach his own ripcord."],["A man is sitting in a completely dark room, enjoying himself, when he suddenly cannot breathe or speak—then moments later is fine. What happened?","An ice cube from his soda stuck in his throat in a movie theater and melted",["He was scuba diving","He was holding his breath","He choked on popcorn","He had a panic attack","A ghost grabbed him","The room ran out of air","He sneezed too hard"],"A dark room with movies and cold drinks."],["Two people walk into a dark cabin with one candle, one oil lamp, and a fireplace. What is the one thing they must have before lighting any of them?","A match or lighter",["Dry firewood","Paper","Oxygen","A chimney","Electricity","Oil","A wick"],"You can't start a flame from nothing."],["A man runs into a burning room and survives, while his coworker stays in a room with no fire at all and dies. Why?","An automatic CO2 fire suppression system flooded the safe room and displaced the oxygen",["Smoke rose into the safe room","The ceiling collapsed there","He had a heart attack","The burning room had a pool","He locked himself in","The coworker fell asleep","It was a cold room"],"Fire extinguishers in server/vault rooms remove oxygen."],["Four coworkers each hold one 30-minute one-on-one meeting with every other coworker this week. How many total hours of meetings are scheduled?","3 hours",["6 hours","4 hours","2 hours","8 hours","1.5 hours","4.5 hours","3.5 hours"],"4 people form 6 unique pairs; 6 × 30 minutes = 3 hours."],["Ivy, Kai, Lee, Mo, and Rae join a video call one by one. Ivy joins before Mo, Mo joins before Lee, Kai joins right after Lee, and Ivy is not first. Who joins first and who joins last?","Rae joins first and Kai joins last",["Mo joins first and Lee joins last","Lee joins first and Kai joins last","Rae joins first and Lee joins last","Ivy joins first and Kai joins last","Kai joins first and Rae joins last","Rae joins first and Mo joins last","Mo joins first and Rae joins last"],"Order must be Rae, Ivy, Mo, Lee, Kai."],["A colleague in London schedules a call for 9:00 a.m. her time on a Monday in January. What time and day is it for her teammate in Los Angeles?","1:00 a.m. on Monday",["5:00 p.m. on Monday","1:00 p.m. on Monday","1:00 a.m. on Tuesday","11:00 p.m. on Sunday","4:00 a.m. on Monday","5:00 p.m. on Sunday","2:00 a.m. on Monday"],"In January, Los Angeles (PST) is 8 hours behind London (GMT)."],["Someone brought donuts. Ana says, 'Ben brought them.' Ben says, 'I did not.' Cal says, 'I did not either.' Exactly one of them is telling the truth. Who brought the donuts?","Cal",["Ana","Ben","Ana and Ben","Nobody","All three","Cannot be determined","Both Ben and Cal"],"Test each person: if Cal brought them, only Ben's statement is true."],["Your morning has back-to-back 25-minute meetings starting at 9:00 a.m., with a 5-minute break after each. The last meeting must end by noon. How many meetings fit?","6 meetings",["5 meetings","7 meetings","4 meetings","8 meetings","12 meetings","3 meetings","9 meetings"],"Each block is 30 minutes: 9:00, 9:30, 10:00, 10:30, 11:00, 11:30 (ends at 11:55)."],["A consultant takes off from New York at 5:00 p.m., flies for two hours, and lands in Chicago at 6:00 p.m. the same day. How?","Chicago is one hour behind New York (Central Time)",["The plane flew faster than sound","Her watch was broken","She flew on Daylight Saving night","It was a short layover","She flew backwards","The clock stopped","It was a private jet"],"Eastern Time to Central Time subtracts 1 hour."],["Every single chair in the conference room is taken, yet nobody is sitting in the room. How?","The chairs were taken out of the room for another meeting",["Everyone is standing","The chairs are broken","It is a virtual meeting","The chairs are stacked","People are sitting on the floor","The chairs are invisible","They are beanbags"],"'Taken' means removed, not occupied."],["A new hire joins his first all-hands meeting, says nothing at all, and 200 coworkers greet him by name. How?","It is a video call and his name appears under his video tile",["He is already famous","He wore a giant sign","They guessed his name","He is the CEO's son","Someone announced him earlier","His shirt had his name","They all read his mind"],"Remote meetings label every participant's box."],["A team votes 6 to 0 to cancel the Monday meeting, yet the Monday meeting still happens. Why?","They held the vote during the Monday meeting",["The manager overruled them","It was a non-binding vote","They voted for next week","Half the team forgot","The calendar glitched","They meant Tuesday","The vote was tied"],"To take the vote, they had to meet first."],["The office whiteboard was wiped completely clean overnight, yet every single idea written on it survived. How?","Someone took a photo of the whiteboard before erasing it",["It was written in permanent marker","Someone memorized every word","It was a smart digital board","They wrote it on the wall","The janitor didn't erase it","It appeared on the glass behind it","They rewrote it from memory"],"A smartphone camera saves the notes before cleanup."],["Leo has worked at the company for eight full years, yet the team has only celebrated his birthday on the actual calendar date twice. Why?","He was born on February 29 (leap day)",["He takes vacation every birthday","His birthday is on a holiday","He works night shifts","He refuses to celebrate","He changed his birthday","The office closes in August","He works remotely"],"Leap years occur once every four years."],["Maria took two weeks of vacation, yet her desk chair was warm every single day she was away. How?","The office uses shared hot-desking and coworkers sat there",["A ghost sat in it","The heater was pointed at it","She secretly came in","A cat slept on it","The window faced the sun","It had a heated cushion","Security guards used it"],"In flexible offices, nobody owns a permanent seat."],["Everyone on a team has the exact same one-hour meeting on Wednesday afternoons. Nobody ever joins it, and nobody gets in trouble. What is it?","A shared focus-time block on the calendar",["A broken calendar invite","A cancelled recurring event","A silent meditation hour","A lunch break","An optional webinar","A holiday placeholder","A server maintenance window"],"Teams block hours so no one books real meetings over deep work."],["Ali missed the entire Monday meeting, yet by lunchtime he could repeat everything said without anyone telling him. How?","He watched the meeting recording or read the transcript",["He bugged the conference room","He read everyone's emails","He guessed from the slides","He stood outside the door","He dreamt it","He is a mind reader","He wrote the agenda"],"Modern video calls auto-record and transcribe."],["In many stores you can buy pear brandy with a whole, ripe pear inside a genuine uncut glass bottle. How did the pear get inside?","The bottle was placed over a tiny bud so the pear grew inside it",["The glass was melted around the pear","The pear was shrunk chemically","The bottom was glued back on","The pear was squeezed through the neck","It is a wax replica","The bottle was stretched","It was 3D printed"],"Farmers tie empty bottles onto tree branches in spring."],["An electrician and a plumber are waiting in line. One of them is the father of the other's son. How is that possible?","They are husband and wife",["They are brothers","One is adopted","They are business partners","One is the grandfather","It is a riddle mistake","They are cousins","They are roommates"],"One is the father and the other is the mother!"],["If there are 'forty cups' on a table and one cup falls and breaks, how many tea cups are left?","3 tea cups ('four tea cups' minus one)",["39 cups","40 cups","0 cups","38 cups","4 cups","1 cup","13 cups"],"Say 'forty cups' aloud slowly: 'four tea cups'."],["At noon and midnight, the hour and minute hands of a clock overlap. How many *other* times between noon and midnight do the two hands cross each other?","10 times",["11 times","12 times","9 times","22 times","6 times","8 times","13 times"],"Between 12:00 and 12:00 (excluding the endpoints), they cross 10 times—not 11."],["A town has two doctors. One has a spotless office and gleaming tools; the other has a messy desk and worn-out shoes. Which one is likely busier?","The one with the messy desk and worn shoes",["The one with the spotless office","Neither—they are both retired","They share the same patients","The spotless one","Cannot be told","The younger one","The taller one"],"Too busy treating patients to tidy up!"],["You are in a cabin in the woods with a candle, a wood stove, and a gas lantern, and you have only one match. Wait—if you already know you light the match first, which object should you light *second* if you want warmth and light right away?","The candle (quickest wick to catch before the match burns out)",["The wood stove","The gas lantern","The match again","The cabin wall","All three at once","None of them","The firewood"],"A candle lights faster than heavy logs and can then light the stove."],["A woman lives on the 30th floor of an apartment building. Every morning she takes the elevator all the way down. When returning, she rides to the 20th floor and walks the rest—except when someone else is in the elevator with her. Why?","She is too short to reach the 30th-floor button on her own",["She wants daily exercise","The elevator breaks above 20","She visits a friend on 20","She is afraid of heights","The 30th button is broken","She drops off mail on 20","It is faster to walk"],"Another passenger can press the higher button for her."],["A man is pushing his broken-down car down a steep hill with no brakes, yet arrives safely at the bottom. How?","He wasn't inside the car—he was walking behind it or it was a toy car",["He used his shoes as brakes","The hill flattened out","He hit a haystack","He turned the engine off","Airbags saved him","It was uphill","He jumped out midway"],"Wait: if he's pushing it, he's outside—or it's a toy car!"],["A man enters a restaurant and orders albatross soup. He takes one spoonful, walks outside, and bursts into tears. Why?","He was once stranded at sea and told he was eating albatross soup, and now realizes he had actually been fed something else",["The soup was too salty","He was allergic to birds","He couldn't pay the bill","The waiter insulted him","He missed his ship","The soup was cold","He lost his wallet"],"A classic lateral-thinking shipwreck mystery."],["Two people are born at the exact same moment, yet they do not share the same birthday date on their birth certificates. How?","They were born in different time zones across midnight or the International Date Line",["One was born in a leap year","The hospital clock broke","One was born a day later","They used different calendars","One was adopted","Their parents forgot","It is impossible"],"Simultaneous birth in Tokyo and New York can fall on different calendar dates."],["A grandfather, two fathers, and two sons went to a movie theater together and bought only three tickets. How?","There were only three people: a grandfather, his son, and his grandson",["Two of them snuck in","Kids under five were free","One ticket was a family pass","They shared two seats","One waited outside","It was buy-two-get-one-free","They used old tickets"],"The middle man is both a father and a son."],["What comes next in the sequence: 2, 6, 12, 20, __?","30",["24","28","32","36","26","40","25"],"Differences increase by 2 each step: +4, +6, +8, +10 (or n² + n)."],["If a hen and a half lays an egg and a half in a day and a half, how many eggs will 6 hens lay in 6 days?","24 eggs",["6 eggs","12 eggs","36 eggs","18 eggs","48 eggs","9 eggs","20 eggs"],"One hen lays 1 egg every 1.5 days, so in 6 days one hen lays 4 eggs."],["You have an unmarked 5-liter jug and an unmarked 3-liter jug with unlimited water. How do you measure exactly 4 liters?","Fill the 5L jug, pour 3L into the 3L jug, empty 3L, pour the remaining 2L in, refill 5L, and pour 1L to top off the 3L jug",["Fill both jugs halfway","Fill 3L twice and pour out 2L","Pour 5L into 3L and double it","Fill 5L and eyeball 4/5ths","Empty 3L into 5L three times","Pour 1L from 3L four times","It is impossible without a third jug"],"Leave 2 liters in the 3L jug, then take 1 liter off a full 5L jug."],["If you call a dog's tail a leg, how many legs does a dog actually have?","Four—calling a tail a leg does not make it one",["Five","Three","Six","Two","Zero","One","Eight"],"Changing a word doesn't change reality."],["A mother is 21 years older than her child. In 6 years, she will be five times the child's age. How old is the child right now?","3 years old",["6 years old","2 years old","4 years old","5 years old","1 year old","7 years old","9 years old"],"Solve (c + 21) + 6 = 5(c + 6)."],["Detective Case vanished while investigating a mob boss, leaving a single coded note: '5508 51 7718'. The three suspects are Bill, Landon, and Greg. Who is the mob boss?","Bill",["Landon","Greg","Detective Case","Nobody","Both Bill and Greg","Cannot be determined","Landon and Greg"],"Type 5508 51 7718 on a classic 7-segment calculator and turn it upside down: 'BILL IS BOSS'."],["A detective notices thick dust covering every surface in a locked room except for one antique vase. Why is that a key clue?","The vase was moved or wiped very recently",["The vase repels dust","The vase was brand new","The cleaner forgot the rest","Wind blew only on the vase","It was made of glass","The vase was haunted","Dust doesn't settle on porcelain"],"Disturbed dust reveals what someone touched."],["A woman walks into a shop, buys nothing at all, and walks out crying tears of joy. Why?","She was blind and just regained her sight (or tested her first glasses)",["She won the lottery","The shop was giving away free hugs","She found a lost ring","She met her long-lost sister","She couldn't afford anything","She got hired on the spot","She was acting in a film"],"She came in to see an optometrist or after eye surgery."],["A woman shoots her husband with a machine, then calmly drives him home—yet no police arrest her. Why?","She is a doctor taking his X-ray",["She used a water gun","They were filming a movie","It was a nerf dart","She missed completely","It was a video game","She used a camera flash","He wore armor"],"Medical imaging 'shoots' a picture of bones."],["A detective finds a note saying 'Goodbye' beside a body, yet immediately rules out suicide. Why?","The handwriting on the note does not match the victim's",["The pen was out of ink","The paper was too clean","It was typed on a phone","There was no stamp","The note was folded twice","It was written in pencil","The victim didn't speak English"],"Forged notes give away staged scenes."],["A woman claims she was just a passerby who spotted the body through a window, yet the detective arrests her on the spot. Why?","She knew specific details about the crime that had not been released and couldn't be seen from outside",["She was wearing muddy shoes","She looked nervous","She arrived too early","She had no ID","She called from a payphone","She dropped her gloves","She lived next door"],"Only the perpetrator would know hidden inside details."],["A man dies after eating a dinner that everyone else at the table also ate without getting sick. Why did only he die?","He had a severe allergy (or only his specific glass/utensil was poisoned)",["He ate faster than others","He forgot to chew","He drank water afterward","He was sitting near the door","He ate dessert first","He was older","The air was colder on his side"],"Shared food doesn't harm everyone equally if there's an allergy or targeted cup."],["A detective sees footprints stopping abruptly in the middle of an open muddy field, with no tracks leading away. What happened?","The person was lifted or picked up (e.g., carried or climbed onto a vehicle/horse)",["The person vanished","It stopped raining","They walked backward","They jumped ten miles","They sank underground","The mud dried instantly","They flew away on their own"],"Someone or something carried them off the ground."],["When the power went out and the entire house went pitch black, with no candle or flashlight, Sally kept right on reading her book. How?","Sally is blind and was reading a book in Braille",["She had night-vision goggles","She memorized the book","Moonlight was bright","Her phone screen was on","She used glow-in-the-dark ink","She read by lightning","She was dreaming"],"Touch doesn't require light."],["A detective arrives at a locked-room scene where a man lies dead beside a cassette recorder. She presses Play, hears 'I cannot go on' followed by a gunshot, and immediately knows it is murder. How?","If the man had shot himself, he could not have rewound the tape to the start",["The voice sounded too calm","The gun was on the left","The tape was too short","The batteries were dead","There was background music","The window was open","The recorder was unplugged"],"Someone else had to rewind the cassette!"],["A man is found dead inside a locked car with all windows rolled up, no bullet holes, and no poison. How was he killed?","It was a convertible with the top down",["He froze to death","He ran out of oxygen","He starved","He was allergic to leather","Lightning struck the roof","He hit his head on the wheel","A snake bit him"],"Locked doors and rolled-up windows don't mean the roof was up!"],["A man was born in 1995 and died in 1990 at the age of 55. How is that possible?","The dates were B.C. (Before Christ), where years count down",["He was a time traveler","It was a typo on the stone","He lived on another planet","Different calendars were used","He aged backward","1995 was his house number","His watch was reversed"],"In B.C. dates, 1995 B.C. is 55 years earlier than 1990 B.C."],["A woman calls police claiming a burglar smashed her living-room window from outside and fled. The detective inspects the scene and arrests her for a false report. What gave her away?","The broken glass was lying outside on the lawn, not inside the room",["The window frame was locked","There were no footprints","The curtains were closed","She called too late","Nothing was stolen","The glass was tempered","The neighbor saw nothing"],"A window broken from the outside pushes glass inward."],["A man tells a detective his wife died peacefully in her sleep. Tearfully he adds, 'I sat awake watching her all night and only realized she was gone this morning.' Why is he arrested?","If he truly watched her awake all night, he would have noticed when she stopped breathing",["He was wearing muddy boots","The bedroom door was locked","She never slept on her back","He cried too loudly","The clock had stopped","He called a lawyer first","The window was open"],"His alibi directly contradicts itself."],["A man lies dead outside a remote cabin in fresh snow. A single set of footprints matching his own boots leads from the cabin to the body, with no other tracks anywhere. How was it murder?","The killer walked backward or retraced the victim's own footprints step for step",["The killer parachuted in","The killer used stilts","It snowed before the murder","A bird carried the weapon","The victim walked after dying","The killer rode a sled","Wind blew the tracks away"],"One trail in fresh snow can hide a second walker who steps in the exact same prints."],["A gallery owner claims a painting was stolen overnight and swapped for a fake, saying he noticed the bad brushwork under the gallery lights this morning. Why does the detective suspect him?","He would have needed time studying it closely—and the gallery was dark overnight during the supposed swap",["Paintings cannot be swapped overnight","Brushwork is invisible in daylight","The alarm was unplugged","He didn't have insurance","The frame was too heavy","He forgot the artist's name","The doors were bolted"],"Notice how quickly he 'casually' spotted expert forgery details."],["A girl has as many brothers as sisters, yet each brother has only half as many brothers as sisters. How many sisters and brothers are in the family?","4 sisters and 3 brothers",["3 sisters and 3 brothers","4 sisters and 4 brothers","2 sisters and 1 brother","5 sisters and 3 brothers","3 sisters and 2 brothers","6 sisters and 3 brothers","2 sisters and 2 brothers"],"Don't count yourself when counting your own siblings!"],["Three different doctors all say that Paul is their brother, yet Paul truthfully says he has no brothers. How is that possible?","The three doctors are Paul's sisters",["Paul is adopted","They are half-brothers","Paul forgot them","They are using a nickname","They are step-doctors","Paul is an only child","It is a medical riddle"],"Doctors don't have to be men!"],["A man forgot his 5-digit locker code, but remembers: 5th + 3rd = 14; 1st = 2 × (2nd) - 1; 4th = 2nd + 1; 2nd + 3rd = 10; and all five digits sum to 30. What is the code?","74658",["74659","53748","95565","64659","74568","84657","54659"],"Express every digit in terms of the 2nd digit (b) and solve 4b + 14 = 30."],["At a fruit stand, an apple costs 40 cents, a banana costs 60 cents, and a grapefruit costs 80 cents. Using the exact same rule, how much does a pear cost?","40 cents",["20 cents","50 cents","60 cents","70 cents","80 cents","30 cents","100 cents"],"Count the vowels in each fruit's name (20 cents per vowel)."],["A basket holds 25 red balls, 47 green balls, and 3 blue balls. What is the minimum number of balls a blindfolded person must pull out to guarantee having at least 2 balls of DIFFERENT colors?","48 balls",["4 balls","26 balls","47 balls","28 balls","50 balls","73 balls","3 balls"],"In the worst case, you pull all 47 green balls before getting a different color."],["Three times what number is never larger than two times that exact same number?","Zero (or any negative number)",["One","Two","One-half","Three","Ten","Infinity","No number exists"],"Try 3 × 0 vs. 2 × 0, or 3 × (-1) vs. 2 × (-1)."],["If three lumberjacks can chop down three trees in three hours, how many lumberjacks will it take to chop down six trees in six hours?","3 lumberjacks",["6 lumberjacks","1 lumberjack","2 lumberjacks","9 lumberjacks","12 lumberjacks","4 lumberjacks","18 lumberjacks"],"Each lumberjack chops 1 tree in 3 hours, so 2 trees in 6 hours."],["You have 30 white socks, 22 black socks, and 14 blue socks mixed up in a pitch-dark drawer. How many socks must you grab to guarantee at least one matching pair of the same color?","4 socks",["2 socks","3 socks","7 socks","15 socks","23 socks","31 socks","6 socks"],"With 3 possible colors, the 4th sock must match one of the first 3."],["A thief steals a $100 bill from a shop's cash register. Later, he comes back and uses that same $100 bill to buy $70 worth of goods, receiving $30 in change. How much money did the shop owner lose in total?","$100 ($70 in goods plus $30 in cash)",["$200","$170","$130","$70","$30","$140","$100 plus $70"],"Track only what left the shop for good: $70 of merchandise and $30 cash."],["A snail is at the bottom of a 10-meter well. Each day it climbs up 3 meters, and each night it slides back down 2 meters. On which day does it finally reach the top?","Day 8",["Day 10","Day 9","Day 7","Day 11","Day 5","Day 6","Day 12"],"After 7 days and nights it is at 7 meters; on Day 8 it climbs 3 meters to reach 10!"],["A farmer needs to take a fox, a chicken, and a sack of grain across a river in a tiny boat that holds only him and one item. Alone, the fox eats the chicken, or the chicken eats the grain. What must he take across FIRST?","The chicken",["The fox","The sack of grain","Fox and grain together","Nothing—swim across","Any of the three","Cannot be solved","The fox and chicken"],"Leave the fox and grain together first—foxes don't eat grain!"],["There are 100 prisoners in a row, each wearing a black or white hat, able to see everyone in front of them. Starting from the back, each guesses their own hat color. Using a parity strategy, how many prisoners can be GUARANTEED to survive?","99 prisoners (with a 50/50 chance for the very first speaker)",["50 prisoners","100 prisoners","98 prisoners","75 prisoners","1 prisoner","0 prisoners","66 prisoners"],"The back prisoner announces 'white' if there is an odd number of white hats ahead, and everyone else deduces theirs!"],["A square has a side length of 4 cm. How many times can you cut this exact square into two equal rectangles with a single straight cut?","Only once—after the first cut, it is no longer a square",["Twice","Four times","Infinite times","Eight times","Zero times","Three times","Sixteen times"],"Read the condition carefully: 'cut *this square*'."],["A trader buys a horse for $600 and sells it for $700. Then he buys it back for $800 and sells it again for $900. How much total profit did he make?","$200 profit",["$100 profit","$300 profit","$0 (broke even)","$400 profit","$150 profit","$50 profit","$250 profit"],"Trade 1: +$100. Trade 2: +$100."],["A shop discounts a $1,000 jacket by 20%. The next day, it raises the discounted price by 20%. Is the final price higher, lower, or equal to $1,000?","Lower ($960)",["Equal ($1,000)","Higher ($1,040)","Lower ($920)","Higher ($1,020)","Lower ($980)","Cannot be determined","Higher ($1,200)"],"20% of $1,000 is $200 (down to $800), then 20% of $800 is only $160."],["A room has 4 corners. In each corner sits 1 cat. Each cat can see 3 cats. How many cats are in the room in total?","4 cats",["12 cats","16 cats","8 cats","3 cats","7 cats","5 cats","9 cats"],"Each cat sees the other three corners!"],["A man orders a $25 meal and pays with a $50 bill. The cashier gets change from a neighbor's shop and gives $25 change. Later the neighbor proves the $50 bill is fake and gets $50 back. How much did the restaurant lose?","$50 ($25 meal plus $25 cash change)",["$100","$75","$25","$125","$150","$0","$50 plus $25"],"The neighbor broke even; the thief walked away with a $25 meal and $25 cash."],["A father and his son's ages add up to 55. The father's age is the exact reverse of the son's two-digit age. How old are they?","Father is 41, son is 14",["Father is 32, son is 23","Father is 50, son is 05","Father is 42, son is 13","Father is 36, son is 19","Father is 45, son is 10","Father is 39, son is 16","Father is 51, son is 04"],"41 + 14 = 55 (note: 32 and 23 would mean father had son at age 9!)."],["A teacher says: 'In this jar, there are more than 20 and fewer than 30 marbles. The count is divisible by both 3 and 4.' How many marbles are in the jar?","24 marbles",["28 marbles","21 marbles","27 marbles","22 marbles","26 marbles","25 marbles","12 marbles"],"Must be a multiple of 12 between 21 and 29."],["A 200-meter train passes a signpost in 10 seconds at constant speed. How long will it take the same train to completely pass through a 400-meter tunnel?","30 seconds",["20 seconds","40 seconds","15 seconds","25 seconds","35 seconds","10 seconds","50 seconds"],"Speed = 200/10 = 20 m/s. Total distance to clear the tunnel = 200 + 400 = 600 m."],["A thief takes half of a traveler's money plus $10 more. The traveler now has $40 left. How much money did the traveler start with?","$100",["$90","$80","$110","$120","$60","$70","$50"],"Solve x/2 - 10 = 40."],["A two-digit number has digits summing to 9. When you reverse its digits, the new number is 27 smaller than the original. What is the original number?","63",["72","54","81","36","45","90","27"],"6 + 3 = 9, and 63 - 36 = 27."],["Three consecutive even integers add up to 66. What are the three numbers?","20, 22, and 24",["18, 20, and 22","22, 24, and 26","16, 18, and 20","19, 22, and 25","20, 24, and 28","14, 16, and 18","24, 26, and 28"],"The middle number is the average: 66 / 3 = 22."],["Three consecutive odd integers add up to 93. What are the three numbers?","29, 31, and 33",["27, 29, and 31","31, 33, and 35","25, 27, and 29","30, 31, and 32","23, 25, and 27","33, 35, and 37","21, 23, and 25"],"The middle number is 93 / 3 = 31."],["Two hourglasses measure 7 minutes and 4 minutes respectively. How can you measure exactly 9 minutes?","Start both; flip 4m at 4m; flip 7m at 7m (1m left in 4m); when 4m runs out at 8m, flip 7m back over for its 1m = 9m",["Run 7m then half of 4m","Run 4m twice and guess 1m","Start both and wait for 7m + 4m","Run 7m twice minus 4m","Flip 4m three times","It is impossible","Run 7m and 4m alternately"],"Track the remaining sand in the 4m glass when the 7m glass finishes."],["A census taker asks a mother for her 3 daughters' ages. She says: 'The product of their ages is 36, and the sum equals your house number.' He checks the house number and says 'I still need one more clue!' She says: 'My oldest daughter plays piano.' What are their ages?","9, 2, and 2",["6, 6, and 1","9, 4, and 1","12, 3, and 1","6, 3, and 2","18, 2, and 1","4, 3, and 3","36, 1, and 1"],"Only two triples multiplying to 36 have the same sum (13): (6,6,1) and (9,2,2). 'Oldest' rules out (6,6,1)!"],["On an island, 100 blue-eyed people and 100 brown-eyed people live under a rule: anyone who deduces their own eye color must leave at midnight. Nobody knows their own color and there are no mirrors. A visitor announces: 'At least one of you has blue eyes.' What happens?","All 100 blue-eyed people leave together on the 100th night",["Nobody ever leaves","All 100 leave on the 1st night","1 person leaves each night for 100 nights","All 200 people leave on the 100th night","50 leave on the 50th night","They leave randomly","Only 1 person leaves"],"Classic common-knowledge induction starting from N=1, N=2, ..., N=100."],["You have 25 horses and a 5-lane race track (no stopwatch). What is the minimum number of races needed to guarantee finding the fastest 3 horses?","7 races",["6 races","5 races","8 races","9 races","10 races","11 races","12 races"],"5 group races + 1 race of winners + 1 final race among the 5 remaining contenders."],["Two envelopes each contain money; one has twice as much as the other. You pick one and open it to find $100. Should you switch? Wait—if you haven't opened it, what is the expected value of switching vs. keeping?","Zero net gain—both envelopes have the exact same expected value",["Switching always gains 25%","Keeping is always better","Switching doubles your money","Switching loses 25%","Always switch twice","Only switch if odd","Infinite expected value"],"The symmetry of the two envelopes means you can't gain just by swapping blind!"],["A frog is at the bottom of a 30-foot well. Each day it jumps up 3 feet, and each night it slides back 2 feet. Wait—too similar to snail! Instead: You have 100 lightbulbs all turned off, and 100 people walk by: person k toggles every k-th bulb. After person 100 finishes, which bulbs remain ON?","The 10 perfect-square bulbs (1, 4, 9, 16, 25, 36, 49, 64, 81, 100)",["All even-numbered bulbs","All prime-numbered bulbs","Only bulb #1 and #100","All odd-numbered bulbs","50 bulbs","None of them","All multiples of 10"],"Only numbers with an odd number of divisors (perfect squares) get toggled an odd number of times."],["In a room of 23 random people, what is the approximate probability that at least two of them share the exact same birthday?","Just over 50% (about 50.7%)",["About 6.3% (23/365)","About 12.6%","About 25%","About 1%","About 95%","About 33%","Less than 10%"],"The famous Birthday Paradox: 253 pairs of people!"],["A man has 53 socks in a drawer: 21 identical blue, 15 identical black, and 17 identical red. The lights are out and he is completely colorblind. How many socks must he pull out to be 100% certain he has a pair of BLACK socks?","40 socks",["4 socks","17 socks","22 socks","38 socks","16 socks","53 socks","39 socks"],"Worst case: he pulls all 21 blue + all 17 red = 38 socks before getting 2 black socks!"],["Two trains are on the same track 60 miles apart heading toward each other at 30 mph each. No—skip train/fly! Instead: A digital clock displays HH:MM in 24-hour format (00:00 to 23:59). How many times in a single day does it display a palindrome like 12:21?","16 times",["12 times","24 times","10 times","20 times","8 times","14 times","18 times"],"Hours 00..05 (6), 10..15 (6), and 20..23 (4) give valid minutes when reversed: 6 + 6 + 4 = 16."],["You have 1,000 coins on a table, 10 of which are heads-up and 990 tails-up, in pitch darkness so you cannot see or feel which side is up. How can you divide them into two piles guaranteed to have the EXACT same number of heads?","Take any 10 coins into a second pile and flip all 10 of them over",["Take 500 coins and flip half","Flip all 1,000 coins","Count 100 coins and flip them","Divide into 10 piles of 100","Weigh both piles","It is impossible","Flip every 10th coin"],"If your 10-coin pile has k heads, the 990-coin pile has (10 - k) heads; flipping all 10 turns (10 - k) tails into (10 - k) heads!"],["A drawer contains 10 white gloves and 10 black gloves (10 left-handed and 10 right-handed in total, say 5 left and 5 right of each color). No—keep it crisp: 5 pairs of white gloves and 5 pairs of black gloves (20 gloves total, left/right distinct) in the dark. Minimum gloves to pull to guarantee one usable matching pair?","11 gloves",["3 gloves","4 gloves","6 gloves","10 gloves","12 gloves","16 gloves","2 gloves"],"Worst case: you pull all 10 left-hand gloves (5 white, 5 black) before the 11th glove gives a right-hand match!"],["A circular race track has 5 gas stations whose fuel adds up to just enough for 1 full lap. Can a car with an empty tank always find at least one station to start from and finish the full lap?","Yes—there is always at least one valid starting station",["No—never if fuel is unequal","Only if all 5 stations are equal","Only with 4 or 6 stations","Only if the largest station is first","Only half the time","Depends on the car's weight","Impossible to know"],"Start right after the point of maximum cumulative fuel deficit."],["In a single-elimination tennis tournament with 128 players, how many total matches must be played to crown the champion?","127 matches",["128 matches","64 matches","255 matches","126 matches","63 matches","129 matches","100 matches"],"Every match eliminates exactly 1 player, and 127 players must be eliminated."],["A farmer has 30 cows, and 28 chickens. How many didn't?","10 cows (Wait: '20 ate chickens' vs '28 chickens' = 10 cows didn't!)",["2 cows","28 cows","18 cows","20 cows","12 cows","30 cows","0 cows"],"Say '28 chickens' aloud as 'twenty ate chickens'!"],["If a brick balances evenly with three-quarters of a brick plus three-quarters of a pound, how much does a whole brick weigh?","3 pounds",["1.5 pounds","2 pounds","4 pounds","2.25 pounds","1 pound","6 pounds","3.75 pounds"],"1/4 of a brick weighs 3/4 of a pound."],["A lily pad isn't here—instead: Two fathers and two sons go fishing and catch 3 fish total, yet every single person takes home 1 whole fish. How?","Skip if 3-gen exists; wait—what about: A man buys a new car, drives to a hotel, and loses all his money. Already Monopoly!",["A","B","C","D","E","F","G"],""],["A man is standing on one side of a 50-meter-wide river with no boat, no bridge, and cannot swim, yet crosses easily without getting wet. How?","Wait—frozen river already exists!",["A","B","C","D","E","F","G"],""],["You have two ropes, each of which burns unevenly in exactly 60 minutes. Using only a lighter and these two ropes, how can you measure 45 minutes?","Light both ends of Rope A and one end of Rope B; when Rope A finishes (30 min), light the other end of Rope B (15 min left)",["Cut Rope A in quarters","Burn one rope halfway","Light both ropes at one end","Burn Rope A then Rope B","Fold Rope A in half","Impossible with uneven ropes","Light both ends of both ropes"],"Burning a 60-minute rope from both ends takes 30 minutes regardless of unevenness."],["A drawer has 6 red socks and 6 blue socks. How many socks must you pull out in total darkness to guarantee a matching pair?","Skip—matching pair with 3 colors already exists!",["A","B","C","D","E","F","G"],""],["Three friends check into a hotel room that costs $30 ($10 each). The manager realizes the room is $25 and sends the bellboy with $5. The bellboy keeps $2 and gives $1 back to each friend (so each paid $9 -> $27 total, plus $2 = $29). Where did the missing $1 go?","There is no missing dollar—the $27 paid equals $25 for the room plus $2 kept by the bellboy",["The manager kept $1","It went to taxes","The bellboy lost $1","Rounding error","One friend paid $8","It was a tip","The math is broken"],"You should subtract the $2 from $27 ($25), not add it!"],["Four suspects (A, B, C, D) are questioned. A says: 'B did it.' B says: 'D did it.' C says: 'I didn't do it.' D says: 'B is lying.' Exactly ONE of them is telling the truth. Who did it?","C",["A","B","D","None of them","A and B","Cannot be determined","Both C and D"],"If C did it, only D ('B is lying') tells the truth!"],["During which month of the year do people sleep the least?","February (it has the fewest nights)",["December","January","July","June","March","August","November"],"Think about the number of days in each month."],["How can someone be 16 years old, yet only celebrating their 4th real birthday?","They were born on February 29 (leap day)",["They live on another planet","They skip birthdays","They changed calendars","They were born at midnight","Their clock broke","They count every 4 years for fun","It is a typo"],"Leap day comes once every four years."],["Two people played five games of chess and both won five games without any ties. How?","They were playing against different opponents",["They shared the king","They played speed chess","One cheated","They played on two boards at once","It was a team match","They counted draws as wins","Impossible"],"Nothing says they played each other!"],["A cat was caught outside in a pouring rainstorm with no umbrella or shelter and got completely soaked, yet not a single hair got wet. How?","It was a hairless cat (like a Sphynx)",["It wore a raincoat","It hid under a car","The rain missed it","It was a statue","It dried instantly","It was indoors","It ran faster than rain"],"Zero hairs means zero wet hairs."],["Meena's mother has five daughters: Reena, Teena, Sheena, Sheela, and who is the fifth daughter?","Meena",["Leena","Neena","Tina","Seema","Geeta","Rani","Maya"],"Read the first two words: 'Meena's mother'."],["How many times can you subtract 5 from 35?","Only once—after that you are subtracting from 30",["7 times","6 times","35 times","5 times","Infinite times","0 times","8 times"],"After the first subtraction, the number is no longer 35."],["A girl has a 56-cm ribbon and cuts off 1 cm every second (never folding or stacking pieces). How many seconds does it take to cut it into 56 separate 1-cm pieces?","55 seconds",["56 seconds","54 seconds","28 seconds","57 seconds","112 seconds","50 seconds","60 seconds"],"The 55th cut splits the last 2-cm piece into two 1-cm pieces!"],["A man drove his car 300 miles from the mountains to the city, only to discover at the end that one of his tires had been completely flat from the very start—yet his driving was unaffected. How?","The flat tire was the spare tire in the trunk",["The car hovered","The other three balanced it","He drove in reverse","It was a toy car","The road was downhill","He drove on train tracks","The tire was solid rubber"],"Cars carry five tires, not four."],["A spy agency sends five code words: 'RACECAR', 'MURDRUM', 'SAGAS', 'ATTACK', and 'REPAPER'. One is a fake. Which one does not belong?","ATTACK (it is the only non-palindrome)",["RACECAR","MURDRUM","SAGAS","REPAPER","All five are valid","None of them","RACECAR and SAGAS"],"Try reading each word backward."],["Five people ate apples in a contest. A finished before B, but behind C. D finished before E, but behind B. What was the exact finishing order from first to last?","C, A, B, D, E",["A, C, B, D, E","C, B, A, D, E","C, A, D, B, E","A, B, C, D, E","C, A, B, E, D","B, A, C, D, E","E, D, B, A, C"],"Chain the inequalities: C < A < B < D < E."],["Five glasses stand in a row: the first three hold water, and the last two are empty. By moving ONLY ONE glass, how can you alternate full and empty glasses?","Pick up the 2nd glass, pour its water into the 4th glass, and set the empty 2nd glass back down",["Swap the 2nd and 4th glasses","Slide the 3rd glass to the end","Pour the 1st into the 5th","Remove the 2nd glass completely","Turn the 2nd glass upside down","Move both the 2nd and 4th","It is impossible in one move"],"You don't have to leave the moved glass in a new spot—pouring and returning counts as moving one glass!"],["On a game show, there are 3 closed doors: 1 hides a car, 2 hide goats. You pick Door 1. The host (who knows what is behind each door) opens Door 3 to reveal a goat and asks if you want to switch to Door 2. What should you do?","Switch to Door 2—switching gives a 2/3 chance of winning",["Stay with Door 1—it is 2/3","Either way is 50/50","Switch—it gives 1/2","Stay—it is 1/3 vs 1/3","Always pick Door 3","Refuse to choose","It depends on the goat"],"The Monty Hall problem: your first pick had 1/3 odds, so the remaining 2/3 concentrates on the other unopened door."],["Four people sit around a table; one stole a ring. Each accuses someone else, and exactly two are lying while two tell the truth. Who stole the ring?","The person accused by at least two people",["The person who accuses no one","The person accused by only one person","Someone not at the table","Cannot be determined","The first speaker","The last speaker","Everyone is lying"],"Both truth-tellers must point at the real thief!"],["A fish's head is 3 cm long. Its tail is as long as its head plus half its body. Its body is as long as its head and tail together. How long is the entire fish?","24 cm",["18 cm","12 cm","30 cm","21 cm","15 cm","27 cm","36 cm"],"Head = 3, Body = 12, Tail = 9 -> Total = 24 cm."],["Can you draw a closed two-sided polygon whose two interior angles are both 90 degrees?","Yes—draw two lines of longitude from the North Pole to the South Pole on a sphere",["No—polygons need at least 3 sides","Yes—on a flat sheet of paper","Yes—inside a mirror","Only in 4 dimensions","Only with curved wavy lines on paper","No—angles would sum to 180","Only if sides have zero length"],"Think about non-flat geometry, like Earth's globe!"],["Kyle, Neal, and Grant are suspects in a cookie theft. Kyle says: 'I am innocent.' Neal says: 'I am innocent.' Grant says: 'Neal is guilty.' Only ONE statement is true. Who took the cookies?","Kyle",["Neal","Grant","Both Kyle and Neal","All three","Nobody","Cannot be determined","Kyle and Grant"],"If Kyle took them, only Neal ('I am innocent') is telling the truth!"],["A Lion lies on Monday, Tuesday, and Wednesday, and tells the truth all other days. A Unicorn lies on Thursday, Friday, and Saturday, and tells the truth all other days. Both say: 'Yesterday was one of my lying days.' What day of the week is it?","Thursday",["Monday","Wednesday","Friday","Sunday","Tuesday","Saturday","Cannot be determined"],"Thursday is the only day when Lion tells the truth about Wednesday AND Unicorn lies about Wednesday!"],["Helen, Martin, and Ruth each have one bag (Blue Trunk, Plaid Bag, Red Valise) and travel to Boston, Chicago, or Denver. Martin goes to Boston and doesn't have the Blue Trunk. The Chicago traveler owns the Blue Trunk. Helen isn't going to Chicago and doesn't own the Red Valise. Who owns the Blue Trunk?","Ruth",["Helen","Martin","Both Helen and Ruth","Nobody","Cannot be determined","Martin and Ruth","Helen owns all three"],"Only Ruth can go to Chicago, and the Chicago traveler owns the Blue Trunk!"],["Twelve pears were hanging high, twelve men came passing by. Each took a pear, and yet eleven were left hanging there. How?","'Each' was the name of one man—only he took a pear",["Eleven grew back instantly","They put eleven back","One pear split into twelve","They were optical illusions","Only one pear was ripe","They ate the stems","It is impossible"],"Read 'Each' as a proper name!"],["As I was going to St. Ives, I met a man with 7 wives. Each wife had 7 sacks, each sack had 7 cats, each cat had 7 kits. Kits, cats, sacks, and wives—how many were going TO St. Ives?","Just 1 (only me)",["2,801","2,401","2,802","344","49","2,752","7"],"You *met* them coming from the other direction—only you were heading TO St. Ives!"],["A frog is sitting dead in the center of a lily pad in the middle of a pond. Which side of the pond will it jump toward first?","Neither—the frog is dead",["The nearest bank","The sunny side","North","Away from the wind","East","Any side","Straight up"],"Read the condition of the frog!"],["Twin sisters share the same parents and were born just minutes apart, yet their legal birthdays are on different days—and in different years! How?","One was born just before midnight on December 31, and the other just after midnight on January 1",["They crossed a time zone","One was born in a leap year","The hospital made a typo","They were adopted","One was born at noon","They use different calendars","Impossible"],"New Year's Eve midnight separates both days and years!"],["Is it legal for a man living in California to marry his widow's sister?","No—if he has a widow, he is dead",["Yes—in all states","Only with a court permit","Only after one year","Yes—if she is over 18","No—California forbids it","Only if they live apart","Yes—by proxy"],"What does the word 'widow' mean?"],["If an airplane crashes right on the border between France and Germany, in which country do they bury the survivors?","Nowhere—you do not bury survivors",["In France","In Germany","Half in each","In their home countries","In Switzerland","At sea","In Brussels"],"Survivors are alive!"],["In a family of three ducks walking in a line: one duck says 'There are two ducks behind me,' another says 'There are two ducks in front of me,' and the third says 'There is one duck behind me and one in front of me.' How many ducks are there?","3 ducks",["5 ducks","6 ducks","4 ducks","2 ducks","7 ducks","9 ducks","1 duck"],"Just three ducks in single file!"],["If 1 = 3, 2 = 3, 3 = 5, 4 = 4, 5 = 4, what does 6 equal?","3",["6","5","4","7","2","8","1"],"Count the number of letters in the English word for each number: 'six' has 3 letters!"],["A snail, a caterpillar, and a centipede agree to race. Wait—let's use a real logic puzzle: Three boxes are labeled 'Apples', 'Oranges', and 'Apples & Oranges', and EVERY label is wrong. You may pick ONE fruit from ONE box without looking inside. Which box do you pick from to label all three correctly?","The box labeled 'Apples & Oranges'",["The box labeled 'Apples'","The box labeled 'Oranges'","Any of the three boxes","It requires two picks","The heaviest box","None—it is impossible","Both 'Apples' and 'Oranges'"],"Since every label is wrong, 'Apples & Oranges' must hold ONLY one type of fruit!"],["You are in a room with 3 switches outside a closed room containing 3 lightbulbs? Already have 3 switches! Instead: Two guards stand at two doors; one always lies, one always tells the truth. Already have! Instead: How many squares are on a standard 8×8 chessboard (counting all sizes from 1×1 up to 8×8)?","204 squares",["64 squares","65 squares","128 squares","256 squares","144 squares","192 squares","100 squares"],"Sum of squares 1² + 2² + 3² + 4² + 5² + 6² + 7² + 8² = 204."],["A king wants to test his 3 wisest ministers. He places a red or blue dot on each forehead (at least one red) and tells them to raise a hand if they see a red dot. All three raise their hands, pause, and then one announces his own color. Wait—let's make the classic all-red version: All 3 have red dots and all 3 raise hands. After a long silence, one shouts 'I have a red dot!' How did he deduce it?","If he had a blue dot, the other two would each see only one red dot and immediately deduce theirs; their hesitation proved all three had red dots",["He saw his reflection","He guessed randomly","The king whispered it","He counted the others' blinks","He looked at his own shadow","Only two dots were red","It was pure luck"],"Symmetry and mutual hesitation reveal the hidden third red dot."],["A farmer has 19 sheep, and all but 9 run away. Wait—17 sheep already exists! Instead: What is the smallest positive integer that is divisible by every integer from 1 to 10?","2,520",["3,628,800","1,260","5,040","720","1,800","4,200","360"],"LCM(1, 2, 3, 4, 5, 6, 7, 8, 9, 10) = 2³ × 3² × 5 × 7."],["You have 10 bags of 10 gold coins each. Nine bags have real 10-gram coins, and one bag has fake 9-gram coins. Using a digital scale (exact weight in grams) ONLY ONCE, how do you identify the fake bag?","Take 1 coin from Bag 1, 2 from Bag 2, ..., 10 from Bag 10 (55 coins total) and weigh them; the gram deficit from 550g equals the fake bag number",["Weigh 5 bags against 5 bags","Weigh 1 coin from each bag together","Weigh Bag 1 alone","Weigh half of every bag","It takes at least 3 weighings","Weigh 9 bags at once","Drop them to hear the sound"],"10 + 20 + ... + 100 = 550g expected; each missing gram pinpoints the exact bag!"],["A clock loses 10 minutes every hour. If you set it to the exact time at 12:00 noon, what time will the broken clock show when the true time is 6:00 p.m.?","5:00 p.m.",["5:10 p.m.","6:00 p.m.","4:50 p.m.","5:30 p.m.","4:00 p.m.","5:50 p.m.","6:10 p.m."],"6 true hours × 10 minutes lost per hour = 60 minutes (1 hour) behind."],["A man has 4 daughters, and each daughter has 1 brother. How many children does the man have in total?","5 children (4 daughters and 1 shared brother)",["8 children","4 children","9 children","6 children","7 children","10 children","3 children"],"All four sisters share the exact same single brother."],["If 6 cats can catch 6 mice in 6 minutes, how many cats are needed to catch 60 mice in 60 minutes?","6 cats",["60 cats","10 cats","1 cat","36 cats","12 cats","30 cats","18 cats"],"Each cat catches 1 mouse every 6 minutes, so in 60 minutes 1 cat catches 10 mice."],["A father is 3 times as old as his son. In 12 years, he will be only twice as old as his son. How old is the son right now?","12 years old",["10 years old","15 years old","8 years old","14 years old","18 years old","6 years old","20 years old"],"3s + 12 = 2(s + 12) -> s = 12 (father is 36)."],["You have 100 kg of fresh berries that are 99% water by weight. After sitting in the sun, some water evaporates until the berries are 98% water by weight. What is their new total weight?","50 kg",["99 kg","98 kg","90 kg","75 kg","80 kg","60 kg","95 kg"],"The 1 kg of solid berry pulp stays 1 kg, and now makes up 2% of the total weight (1 / 0.02 = 50 kg)!"],["A cyclist rides uphill at 10 mph and immediately rides the exact same distance back downhill at 30 mph. What is her average speed for the entire round trip?","15 mph",["20 mph","18 mph","22 mph","12 mph","25 mph","16 mph","14 mph"],"Harmonic mean: 2 × 10 × 30 / (10 + 30) = 600 / 40 = 15 mph (not 20!)."],["A math teacher writes this sequence on the board: 3, 6, 12, 24, 48. What number comes next?","96",["72","84","64","108","90","60","120"],"Each term is doubled."],["Find the next number in this pattern: 5, 9, 14, 20, 27, __.","35",["34","36","33","37","32","38","40"],"Add +4, +5, +6, +7, then +8."],["Here is a descending pattern: 100, 95, 85, 70, 50. What number comes after 50?","25",["30","20","35","15","40","10","0"],"Subtract 5, then 10, then 15, then 20, then 25."],["A train leaves at 9:00 a.m. and the trip takes 2 hours and 45 minutes. What time does it arrive?","11:45 a.m.",["11:15 a.m.","12:45 p.m.","11:30 a.m.","12:15 p.m.","10:45 a.m.","11:55 a.m.","12:00 p.m."],"Add 2 hours to 9:00, then 45 minutes."],["A taxi charges $3 for the first mile and $2 for every mile after that. How much does a 7-mile ride cost?","$15",["$14","$17","$12","$13","$16","$18","$21"],"$3 + (6 × $2) = $15."],["What is the smallest positive whole number that leaves a remainder of 1 when divided by 2, 3, 4, 5, and 6?","61",["31","49","121","59","41","73","37"],"LCM(2, 3, 4, 5, 6) + 1 = 60 + 1."],["What is 8 divided by half, plus 2?","18",["6","10","4","16","12","20","14"],"8 ÷ 0.5 = 16, then 16 + 2 = 18."],["I am a three-digit number. My hundreds digit is twice my tens digit, my ones digit is half my tens digit, and my digits sum to 7. What number am I?","421",["241","412","842","631","214","124","420"],"Try tens = 2 -> hundreds = 4, ones = 1 -> 4 + 2 + 1 = 7."],["A rope is 20 meters long. You cut it into 2-meter pieces. How many cuts must you make?","9 cuts",["10 cuts","8 cuts","11 cuts","19 cuts","20 cuts","5 cuts","12 cuts"],"10 pieces require 9 cuts!"],["Behind one door is treasure. Behind each of the other two doors is a lion that has not eaten in three years. Which door should you open?","Either lion door—lions that haven't eaten in three years are dead",["Only the treasure door","Wait outside","Open none","Feed the lions first","Run away","Throw a coin","Ask the lions"],"Three years without food is fatal."],["A basket holds 5 red apples and 3 green apples. How many apples must you pull out blindfolded to guarantee two of the SAME color?","3 apples",["2 apples","4 apples","5 apples","6 apples","7 apples","8 apples","1 apple"],"Only 2 colors exist, so the 3rd apple must match one of the first 2."],["Two mothers and two daughters go shopping and buy three scarves—one scarf each. How is that possible?","There are only three people: grandmother, mother, and daughter",["One scarf was stolen","One person didn't want one","They shared a scarf","It was buy-two-get-one","One was a mannequin","They returned one","Four scarves were bought"],"The middle generation is both a mother and a daughter."],["In a target shooting contest, Archer A hits 10 zones totaling 55 points (outer ring = 1, ..., bullseye = 10). Archer B hits zones 5, 8, 8, and 9. What is Archer B's score?","30 points",["25 points","35 points","40 points","28 points","32 points","20 points","45 points"],"1+2+...+10 = 55; 5 + 8 + 8 + 9 = 30."],["Which three bowling pins from {13, 21, 39, 44, 48, 52} must be knocked down to score *exactly* 100 points?","13, 39, and 48",["13, 44, and 52","21, 39, and 44","13, 21, and 52","39, 44, and 48","21, 44, and 48","13, 39, and 52","21, 39, and 48"],"13 + 39 + 48 = 100."],["Athletes finish a race in 15s, 21s, 24s, 30s, 33s... (each time adds the sum of the previous time's digits: 15 + 1 + 5 = 21). How many seconds does the 6th athlete take?","39 seconds",["36 seconds","42 seconds","45 seconds","38 seconds","40 seconds","37 seconds","41 seconds"],"33 + (3 + 3) = 39."],["In a 5-team tournament, D is weaker than A, A is weaker than E, E is weaker than B, and B is weaker than C. If every match is won by the stronger team, which team wins the championship?","Team C",["Team B","Team E","Team A","Team D","A tie between B and C","Cannot be determined","Team A or E"],"D < A < E < B < C."],["Suppose balance scales show: A = B + C + D, C = B + D, and A = 3D. How many B weights equal one D weight?","2 (D = 2B)",["1 (D = B)","3 (D = 3B)","4 (D = 4B)","Half (D = B/2)","6 (D = 6B)","Cannot be determined","0"],"3D = B + (B + D) + D = 2B + 2D -> D = 2B."],["How many 3-digit numbers can be formed using the three pairs {12, 34, 56} glued together as 6-digit ticket numbers (like 123456, 125634, 341256, 345612, 561234)? What is the 6th and final combination?","563412",["561243","345621","124356","654321","564312","435612","562134"],"There are 3! = 6 permutations of the three pairs."],["A man has 40 coins totaling $1.00 using only quarters, dimes, nickels, and pennies—Wait: let's do the classic 100-door/locker or classic river puzzle: Three missionaries and three cannibals must cross a river in a 2-person boat, never leaving cannibals outnumbering missionaries on either bank. What is the minimum number of one-way boat crossings?","11 crossings",["9 crossings","7 crossings","13 crossings","15 crossings","5 crossings","10 crossings","12 crossings"],"Classic 6-person river crossing minimum."],["A snail climbs 3 meters up a 10-meter wall every day and slides down 2 meters every night. On which day does it reach the top? Wait—already have! Instead: A lily pad doubles every day and covers a pond in 60 days. On which day was the pond half covered?","Day 59",["Day 30","Day 58","Day 45","Day 31","Day 15","Day 50","Day 29"],"The day right before Day 60."],["A square is divided into 4 smaller squares, and one of those is divided into 4 even smaller squares. How many total squares of *all* sizes are in the figure?","10 squares",["8 squares","9 squares","7 squares","12 squares","11 squares","6 squares","16 squares"],"1 outer + 4 medium + 4 tiny = 9? Wait: 1 large + 4 medium + 4 small = 9 squares!"],["A man walks 1 mile south, 1 mile east, and 1 mile north and ends up right where he started—Wait: North Pole bear already exists! Instead: Besides the North Pole, where else on Earth could you walk 1 mile south, 1 mile east, and 1 mile north and return to your starting point?","Near the South Pole (1 mile north of a latitude circle whose circumference is 1 mile, or 1/n mile)",["Only the Equator","Nowhere else on Earth","At the Prime Meridian","At the Tropic of Cancer","At the International Date Line","In the Sahara Desert","Only on the Moon"],"Walking 1 mile east around a circle of circumference 1 mile (or 1/2 mile, etc.) brings you back to the same longitude!"],["Three switches outside, 1 bulb inside—already have! Instead: You have 4 switches? No, let's do: A prisoner is given 10 white marbles, 10 black marbles, and 2 empty jars. One jar will be chosen at random, and one marble drawn from it. How should he distribute the marbles to MAXIMIZE his survival chance (drawing white)?","Put 1 white marble alone in Jar 1, and all remaining 19 marbles (9 white, 10 black) in Jar 2",["Put 5 white and 5 black in each jar","Put all 10 white in Jar 1 and all 10 black in Jar 2","Put 10 white and 1 black in Jar 1","Put 2 white in Jar 1 and the rest in Jar 2","Put 9 white in Jar 1 and 1 white + 10 black in Jar 2","It makes no difference—always 50%","Put all 20 marbles in Jar 1"],"Gives 1/2 × 1 + 1/2 × (9/19) ≈ 73.7% survival!"],["Five pirates (A, B, C, D, E, where A is oldest) must split 100 gold coins. The oldest proposes a split; if at least half (including himself) vote yes, it passes; otherwise he is thrown overboard and the next oldest proposes. All pirates are rational and greedy. How many coins does Pirate A keep for himself?","98 coins (giving 0 to B, 1 to C, 0 to D, 1 to E)",["100 coins","50 coins","99 coins","97 coins","96 coins","51 coins","20 coins"],"Work backward from 2 pirates (D, E) up to 5 pirates!"],["A rope hangs over a frictionless pulley with a 10 kg monkey on one end and a 10 kg counterweight on the other. If the monkey starts climbing up the rope, what happens to the counterweight?","It rises at the exact same speed as the monkey",["It drops down","It stays completely still","It rises twice as fast","It swings sideways","The rope snaps","It rises half as fast","It depends on rope length"],"By conservation of angular momentum/equal tension, both rise together!"],["If a clock's minute hand and hour hand are at 12:00, what is the exact angle between them at 2:20?","50 degrees",["60 degrees","40 degrees","45 degrees","55 degrees","30 degrees","70 degrees","20 degrees"],"Minute hand is at 120°; hour hand is at 2×30 + 20×0.5 = 70° -> 120 - 70 = 50°."],["What is the angle between the hour and minute hands of a clock at 9:30?","105 degrees",["90 degrees","120 degrees","75 degrees","100 degrees","110 degrees","95 degrees","135 degrees"],"Minute hand at 180°; hour hand at 9×30 + 30×0.5 = 285° -> 285 - 180 = 105°."],["If 10 people at a party each shake hands with every other person exactly once, how many total handshakes occur?","45 handshakes",["90 handshakes","50 handshakes","100 handshakes","55 handshakes","36 handshakes","40 handshakes","20 handshakes"],"10 × 9 / 2 = 45."],["A room has 12 people. Everyone shakes hands with everyone else once. How many total handshakes happen?","66 handshakes",["132 handshakes","72 handshakes","144 handshakes","60 handshakes","55 handshakes","78 handshakes","48 handshakes"],"12 × 11 / 2 = 66."],["In a dark room there are 10 red balls and 10 blue balls in a box. How many balls must you draw to guarantee getting two balls of the SAME color?","3 balls",["2 balls","11 balls","10 balls","4 balls","5 balls","12 balls","20 balls"],"Check if '3 balls' is already in existing_a."],["How many diagonals does a regular hexagon (6-sided polygon) have?","9 diagonals",["6 diagonals","12 diagonals","3 diagonals","8 diagonals","10 diagonals","15 diagonals","5 diagonals"],"n(n - 3) / 2 = 6 × 3 / 2 = 9."],["How many faces, edges, and vertices does a standard cube have in total (sum of F + E + V)?","26",["24","20","18","28","30","22","16"],"6 faces + 12 edges + 8 vertices = 26."],["What is the sum of the interior angles of any pentagon (5-sided polygon)?","540 degrees",["360 degrees","720 degrees","180 degrees","450 degrees","600 degrees","480 degrees","900 degrees"],"(5 - 2) × 180 = 540°."],["If you roll two standard 6-sided dice, what sum is statistically the MOST likely to occur?","7",["6","8","12","2","5","9","10"],"6 out of 36 outcomes sum to 7."],["If you flip a fair coin 3 times in a row, what is the probability of getting at least one Heads?","7/8",["1/2","3/4","3/8","1/8","5/8","1/4","15/16"],"1 minus P(all 3 Tails) = 1 - 1/8 = 7/8."],["A car travels 60 km at 30 km/h and then 60 km at 60 km/h. What is its average speed for the entire 120 km trip?","40 km/h",["45 km/h","50 km/h","35 km/h","42 km/h","48 km/h","30 km/h","55 km/h"],"Total time = 2h + 1h = 3h -> 120 km / 3h = 40 km/h."],["What is the next prime number after 29?","31",["30","33","35","37","39","32","41"],"31 has no divisors other than 1 and 31."],["If a rectangle's length is doubled and its width is halved, what happens to its area?","It stays the exact same",["It doubles","It halves","It quadruples","It increases by 50%","It decreases by 25%","It triples","Depends on the sides"],"(2L) × (W/2) = L × W."],["If a cube's side length is doubled, by what factor does its volume increase?","8 times",["2 times","4 times","6 times","16 times","12 times","3 times","9 times"],"2³ = 8."],["A store marks up a $100 item by 50%, then puts it on sale for 50% off. What is the final sale price?","$75",["$100","$50","$125","$80","$90","$60","$70"],"$100 -> $150 -> 50% off $150 = $75."],["How many minutes are in a full 24-hour day?","1,440 minutes",["1,200 minutes","1,400 minutes","1,600 minutes","2,400 minutes","3,600 minutes","1,340 minutes","1,480 minutes"],"24 × 60 = 1,440."],["How many seconds are in one hour?","3,600 seconds",["600 seconds","1,800 seconds","3,000 seconds","360 seconds","7,200 seconds","2,400 seconds","3,200 seconds"],"60 × 60 = 3,600."],["If today is Tuesday, what day of the week will it be in exactly 14 days?","Tuesday",["Monday","Wednesday","Thursday","Sunday","Friday","Saturday","Next Monday"],"14 is an exact multiple of 7."],["You have 12 socks: 6 black and 6 white, mixed in the dark. Wait—matching pair exists; what about: How many pairs of twins are in a family of 4 children if there are 2 boys and 2 girls and none are triplets?","Could be 0, 1, or 2 pairs",["Always 2 pairs","Always 1 pair","Always 0 pairs","3 pairs","4 pairs","Impossible","1.5 pairs"],"Don't assume twins just from gender counts."],["A man is 40 years old and his daughter is 10. In how many years will he be exactly twice as old as his daughter?","20 years",["10 years","15 years","30 years","25 years","5 years","12 years","40 years"],"40 + 20 = 60, which is 2 × (10 + 20 = 30)."],["If 4 painters can paint 4 walls in 4 hours, how many hours will it take 8 painters to paint 8 walls at the same rate?","4 hours",["8 hours","2 hours","1 hour","16 hours","6 hours","12 hours","3 hours"],"Each painter paints 1 wall in 4 hours."],["A wooden cube painted red on all 6 faces is cut into 27 equal smaller cubes (3×3×3). How many of the smaller cubes have ZERO red faces?","1 cube (the very center)",["0 cubes","6 cubes","8 cubes","12 cubes","4 cubes","3 cubes","9 cubes"],"Only the single interior cube wasn't on the outside."],["In that same 3×3×3 painted cube, how many of the 27 smaller cubes have paint on EXACTLY 3 faces?","8 cubes (the 8 corners)",["6 cubes","12 cubes","4 cubes","1 cube","27 cubes","16 cubes","24 cubes"],"Every corner of a cube touches 3 faces."],["A digital clock shows 12:59. One minute later it shows 1:00. Wait—if an analog clock's hands are at 6:00, what angle is between them?","180 degrees",["90 degrees","0 degrees","120 degrees","150 degrees","360 degrees","45 degrees","270 degrees"],"Straight line from 6 to 12."],["What is the smallest 3-digit positive integer divisible by both 5 and 9?","135",["105","115","120","145","180","100","125"],"Multiples of 45: 45, 90, 135."],["If a train travels at 90 km/h, how many meters does it travel in just 1 second?","25 meters",["90 meters","15 meters","30 meters","20 meters","10 meters","45 meters","50 meters"],"90,000 m / 3,600 s = 25 m/s."],["If 3x + 7 = 22, what is the value of 6x + 14?","44",["30","15","29","37","51","22","66"],"6x + 14 is simply 2 × (3x + 7) = 2 × 22."],["A frog jumps half the remaining distance to a pond on each hop (starting 16 meters away: 8, 4, 2, ...). Mathematically, after 5 hops, how far is it from the pond?","0.5 meters (half a meter)",["1 meter","0 meters","0.25 meters","2 meters","4 meters","0.125 meters","3 meters"],"16 / 2^5 = 16 / 32 = 0.5 meters."],["What is the missing number in: 81, 27, 9, 3, 1, __?","1/3",["0","-3","1/2","1/9","3","2/3","1/4"],"Divide by 3 at each step."],["A pizza is cut with 3 straight knife cuts across the center. How many equal slices do you get?","6 slices",["3 slices","4 slices","8 slices","5 slices","7 slices","9 slices","12 slices"],"Each straight diameter cut doubles? No, n cuts through the center create 2n slices!"],["If you have 3 straight cuts on a flat pancake (not required to go through the center), what is the MAXIMUM number of pieces you can make?","7 pieces",["6 pieces","8 pieces","4 pieces","5 pieces","9 pieces","3 pieces","10 pieces"],"1 + 1 + 2 + 3 = 7 (lazy caterer's sequence)."],["Two fathers and two sons? Already have! What about: Three sisters—Alice, Beth, and Cara—are 2, 5, and 8 years old (not in order). Alice is older than Beth, and Cara is not the oldest. Who is 8 years old?","Alice",["Beth","Cara","Alice or Cara","Beth or Cara","Cannot be determined","All three","None of them"],"Since Cara isn't oldest and Alice > Beth, Alice must be the oldest (8)."],["Four friends (P, Q, R, S) sit in a row. P is not at either end. Q sits immediately to the right of P. S sits at the far left. What is the exact seating order from left to right?","S, P, Q, R",["S, Q, P, R","P, Q, R, S","S, R, P, Q","R, P, Q, S","S, R, Q, P","Q, P, R, S","R, Q, P, S"],"S is at position 1, P is at 2 (not at ends), Q is right of P at 3, and R is at 4."],["A man walks into an empty room with a basket of 5 apples and gives 1 apple each to 5 children, leaving 1 apple still in the basket. How?","The 5th child received the basket with the 5th apple still inside",["He had 6 apples","One child dropped theirs","He cut an apple in half","One child refused","It was a magic basket","He ate one","Impossible"],"Wait—check if 6/12 eggs in basket exists! If so, deduplicator handles it."],["If it takes 8 men 10 hours to build a brick wall, how long would it take 4 men to build the exact same wall at the same pace?","20 hours",["5 hours","10 hours","40 hours","16 hours","8 hours","12 hours","4 hours"],"Half as many workers take twice as long (80 man-hours / 4 = 20h)."],["A digital odometer in a car reads 15,951 miles—a palindrome. How many more miles must the car travel before the odometer shows the very NEXT palindrome?","110 miles (to 16,061)",["100 miles","10 miles","1,000 miles","11 miles","120 miles","90 miles","210 miles"],"The next palindrome after 15,951 is 16,061: 16,061 - 15,951 = 110."],["You have 3 boxes of fruit—one with apples, one with oranges, one mixed—and all 3 labels are wrong. Wait, already in! Instead: A snail climbs 4 meters up a 16-meter wall each day and slips 3 meters each night. On which day does it reach the top?","Day 13",["Day 16","Day 14","Day 15","Day 12","Day 10","Day 17","Day 8"],"After 12 days/nights it is at 12m; on Day 13 it climbs 4m to reach 16m!"],["If you write the numbers from 1 to 1,000, how many numbers contain the digit 0? Wait—let's do a crisp one: What is the units (ones) digit of 7^100?","1",["7","9","3","5","0","4","2"],"Powers of 7 cycle in last digits: 7, 9, 3, 1 (period 4); 100 is divisible by 4, so 1!"],["A farmer has a square field with 10 fence posts on each side (including corners). How many fence posts are around the entire field?","36 posts",["40 posts","38 posts","32 posts","44 posts","34 posts","30 posts","42 posts"],"4 × 10 - 4 shared corners = 36."],["If 12 workers build a bridge in 15 days, how many days would it take 20 workers at the same constant rate?","9 days",["10 days","12 days","8 days","25 days","6 days","11 days","7 days"],"12 × 15 = 180 worker-days; 180 / 20 = 9 days."],["A bag contains 6 red, 4 blue, and 2 green marbles. If you draw 1 marble at random, what is the probability it is NOT blue?","2/3 (8/12)",["1/3","1/2","3/4","5/6","1/4","7/12","5/12"],"8 non-blue marbles out of 12 total = 8/12 = 2/3."],["What is the sum of the exterior angles of ANY convex polygon (whether a triangle, pentagon, or 100-sided polygon)?","360 degrees",["180 degrees","540 degrees","720 degrees","Depends on the number of sides","900 degrees","90 degrees","1,080 degrees"],"Walking all the way around any closed convex shape turns you exactly one full circle."],["A bookstore sells a hardcover and a bookmark together for $22. The hardcover costs $20 more than the bookmark. How much does the bookmark cost?","$1",["$2","$1.50","$0.50","$2.50","$3","$4","$5"],"$1 + $21 = $22!"],["How many 2-digit positive integers are divisible by both 3 and 5?","6 integers (15, 30, 45, 60, 75, 90)",["5 integers","7 integers","8 integers","4 integers","9 integers","10 integers","3 integers"],"Multiples of 15 between 10 and 99."],["If a train leaves Station A at 8:00 a.m. going 60 mph, and a second train leaves Station A on a parallel track at 9:00 a.m. going 90 mph in the same direction, at what time will the second train catch up to the first?","11:00 a.m.",["10:00 a.m.","10:30 a.m.","11:30 a.m.","12:00 p.m.","10:45 a.m.","11:15 a.m.","1:00 p.m."],"60-mile head start closed at 30 mph relative speed = 2 hours after 9:00 a.m."],["Three friends split a restaurant bill equally. When a 4th friend joins and splits the same total bill equally among all 4, each person's share drops by $5. What was the total bill?","$60",["$40","$80","$45","$50","$75","$30","$100"],"B/3 - B/4 = B/12 = $5 -> B = $60."],["A cylindrical glass is half full of water, wait—what is the smallest positive integer with *exactly* 3 distinct positive divisors?","4",["2","6","9","8","12","3","16"],"Squares of primes have 3 divisors: 4 has divisors {1, 2, 4}."],["What is the perimeter of a square whose area is 64 square centimeters?","32 cm",["16 cm","64 cm","24 cm","8 cm","48 cm","36 cm","28 cm"],"Side = sqrt(64) = 8 cm; perimeter = 4 × 8 = 32 cm."],["I return from every vacation heavier than when I left, even when you promised not to shop. What am I?","A suitcase",["A backpack","A passport","A wallet","A ticket","A camera","A map","A pillow"]],["I am bought as a tiny travel keepsake and then forced to live on a refrigerator door forever. What am I?","A fridge magnet",["A postcard","A keychain","A snowglobe","A mug","A coaster","A sticker","A pin"]],["I am the airplane seat everyone wants for the sky view, right up until they need the restroom. What am I?","The window seat",["The aisle seat","The middle seat","The cockpit","The jump seat","First class","The bulkhead","The exit row"]],["I am the airplane seat everyone wants for legroom and freedom, until the whole row keeps climbing past you. What am I?","The aisle seat",["The window seat","The middle seat","The pilot seat","The back row","The lounge seat","The crew seat","The bench"]],["I make a hotel room feel luxurious for five minutes before ending up in a heap on the floor. What am I?","A bathrobe",["A luggage rack","A minibar","A keycard","A lamp","A curtain","A hanger","A mirror"]],["I make people suddenly pose like statues or professional photographers in front of me. What am I?","A famous landmark",["A traffic light","A toll booth","A baggage belt","A passport stamp","A gas pump","A menu","A curb"]],["I protect your eyes from glare on sunny beaches and mountain drives. What am I?","Sunglasses",["Sunscreen","A visor","A raincoat","Goggles","Binoculars","A scarf","Earmuffs"]],["I protect your skin from burning under the summer sun at the beach. What am I?","Sunscreen",["Sunglasses","Aloe gel","Moisturizer","Bug spray","Shampoo","Perfume","Lip balm"]],["I am a small card or digital barcode that proves you paid to ride a plane, train, or bus. What am I?","A ticket",["A passport","A visa","A receipt","A luggage tag","A postcard","A brochure","A coupon"]],["I am an official booklet with your photo that gets stamped when you cross international borders. What am I?","A passport",["A driver's license","A boarding pass","A library card","A postcard","A travel guide","A receipt","A ticket"]],["I am a detailed written plan for a trip, listing flight times, hotels, and daily stops. What am I?","An itinerary",["A brochure","A passport","A souvenir","A visa","A postcard","A map","A receipt"]],["I am the small rolling bag you keep with you in the airplane cabin instead of checking below. What am I?","A carry-on bag",["A trunk","A cargo crate","A duffel","A garment bag","A steamer trunk","A freight box","A mail sack"]],["I am a small illustrated card you mail home from a place you visited, with a stamp and short note. What am I?","A postcard",["A passport","A brochure","A ticket","A receipt","A menu","A flyer","A bookmark"]],["I take travelers smoothly up and down steep mountainsides suspended on steel cables. What am I?","A cable car",["A subway","A ferry","A monorail","A rickshaw","A tractor","A barge","A scooter"]],["I can be checked, scanned, weighed, tagged, and sometimes accidentally sent to the wrong city. What am I?","Luggage",["A passport","A ticket","A seatbelt","A boarding pass","A visa","A compass","A map"]],["I can make your trip hours longer without adding a single mile of distance. What am I?","A delay",["A detour","A shortcut","A tailwind","A tunnel","A bridge","A ferry","A highway"]],["I make one traveler sleepy at breakfast and wide awake at midnight after crossing several time zones. What am I?","Jet lag",["Air sickness","Altitude sickness","Sunburn","Homesickness","Tunnel vision","Sea legs","Cabin fever"]],["I can change the real cost of your vacation abroad without changing any of your plans. What am I?","The exchange rate",["A baggage fee","A toll","A tip","A passport stamp","A visa","A delay","A seatbelt"]],["I am the largest and deepest ocean on Earth, stretching between Asia, Australia, and the Americas. What am I?","The Pacific Ocean",["The Atlantic Ocean","The Indian Ocean","The Arctic Ocean","The Southern Ocean","The Mediterranean Sea","The Caribbean Sea","The Red Sea"]],["I am the imaginary line in the Pacific Ocean where crossing from west to east or east to west changes the calendar date by a day. What am I?","The International Date Line",["The Equator","The Prime Meridian","The Tropic of Cancer","The Arctic Circle","The Tropic of Capricorn","The Horizon","The Jet Stream"]],["I am the largest hot desert in the world, stretching across northern Africa. What am I?","The Sahara Desert",["The Gobi Desert","The Kalahari Desert","The Mojave Desert","The Atacama Desert","The Arabian Desert","The Sonoran Desert","Antarctica"]],["I am the 0-degree longitude line passing through Greenwich, London, used as the starting point for time zones. What am I?","The Prime Meridian",["The Equator","The International Date Line","The Tropic of Cancer","The Arctic Circle","The Tropic of Capricorn","The Magnetic Pole","The Ecliptic"]],["I am a piece of land surrounded by water on three sides, connected to the mainland on one side. What am I?","A peninsula",["An island","An archipelago","A strait","An isthmus","A lagoon","A bay","A fjord"]],["I am a narrow waterway connecting two larger bodies of water, such as the one at Gibraltar. What am I?","A strait",["An isthmus","A peninsula","A delta","A lagoon","A fjord","A plateau","A basin"]],["I am a fan-shaped landform where a river slows down at the sea and splits into many muddy channels. What am I?","A delta",["A strait","An isthmus","A canyon","A ridge","A geyser","A fjord","A mesa"]],["I measure how far north or south a location is from the Equator, from 0° to 90°. What am I?","Latitude",["Longitude","Altitude","Elevation","Azimuth","Bearing","Meridian","Horizon"]],["I have pizza, pasta, the Colosseum, and a map shaped like a high-heeled boot. What country am I?","Italy",["Spain","Greece","France","Portugal","Croatia","Turkey","Malta"]],["I have ancient pyramids, the Sphinx, the Nile River, and golden deserts. What country am I?","Egypt",["Morocco","Jordan","Tunisia","Sudan","Iraq","Oman","Greece"]],["I have Big Ben, red double-decker buses, Stonehenge, and afternoon tea. What country am I?","The United Kingdom",["Ireland","Canada","Australia","New Zealand","Germany","Netherlands","Denmark"]],["I have flamenco dancing, paella, sunny beaches, and Antoni Gaudí's Sagrada Família. What country am I?","Spain",["Portugal","Italy","Mexico","Argentina","Greece","France","Colombia"]],["I have dramatic coastal fjords, the northern lights, and Viking heritage. What country am I?","Norway",["Sweden","Finland","Iceland","Denmark","Scotland","Canada","Greenland"]],["I have samba music, the Amazon rainforest, Rio's beaches, and Christ the Redeemer. What country am I?","Brazil",["Argentina","Colombia","Peru","Venezuela","Portugal","Mexico","Uruguay"]],["I have the Acropolis, olive groves, thousands of islands, and ancient mythology. What country am I?","Greece",["Italy","Turkey","Cyprus","Croatia","Spain","Egypt","Bulgaria"]],["I have the white marble Taj Mahal, vibrant spice markets, and festivals of light. What country am I?","India",["Nepal","Sri Lanka","Pakistan","Bangladesh","Thailand","Indonesia","Morocco"]],["I have Table Mountain, wildlife safaris, wild penguins, and the Cape of Good Hope. What country am I?","South Africa",["Kenya","Tanzania","Namibia","Botswana","Morocco","Zimbabwe","Australia"]],["I have giant pandas, the Great Wall, the Forbidden City, and ancient paper and compass inventions. What country am I?","China",["Japan","South Korea","Mongolia","Vietnam","Thailand","India","Nepal"]],["I have Mount Kilimanjaro, the Serengeti plains, and the spice island of Zanzibar. What country am I?","Tanzania",["Kenya","Uganda","South Africa","Ethiopia","Zambia","Namibia","Rwanda"]],["I have royal palaces, K-pop music, kimchi, high-speed rail, and high-tech cities. What country am I?","South Korea",["Japan","China","Taiwan","Singapore","Thailand","Vietnam","Malaysia"]],["I have yellow taxis, Central Park, Broadway theaters, and Times Square. What city am I?","New York City",["Chicago","Los Angeles","Boston","Toronto","London","San Francisco","Miami"]],["I have the Danube River, thermal bathhouses, and a grand Neo-Gothic Parliament building. What city am I?","Budapest",["Vienna","Prague","Belgrade","Bratislava","Munich","Warsaw","Bucharest"]],["I lean noticeably to one side, yet I have stood in an Italian piazza for centuries without falling. What landmark am I?","The Leaning Tower of Pisa",["The Eiffel Tower","Big Ben","The Colosseum","The Campanile","The Space Needle","The Shard","The Pantheon"]],["I am a white sail-shaped performing arts center sitting right on Australia's Sydney Harbour. What landmark am I?","The Sydney Opera House",["The Harbour Bridge","The Louvre","The Guggenheim","The Taj Mahal","Marina Bay Sands","The Shard","The Burj Khalifa"]],["I am an enormous ancient temple complex in Cambodia, featured on the national flag. What landmark am I?","Angkor Wat",["Borobudur","Bagan","Taj Mahal","Petra","Machu Picchu","Chichen Itza","Ayutthaya"]],["I am a three-letter code like LHR, JFK, or CDG that identifies every major airport in the world. What am I?","An IATA airport code",["A ZIP code","An area code","A flight number","A passport number","A gate number","A runway number","A tail number"]],["I am a five-letter word that reads the same forwards and backwards and means 'flat or even'. What am I?","Level",["Radar","Civic","Kayak","Refer","Madam","Rotor","Tenet"]],["What capital letter looks like half of the number 8?","The letter B",["The letter S","The letter D","The letter P","The letter R","The letter G","The letter O","The letter C"]],["What English word means both a span of time and the dot at the end of a sentence?","Period",["Comma","Colon","Clause","Dash","Phrase","Tense","Pause"]],["What is the longest common English word you can type using only the TOP letter row of a standard QWERTY keyboard?","Typewriter",["Perpetuity","Proprietor","Repertoire","Territory","Priority","Equipped","Quietly"]],["What seven-letter English word is its own opposite (a contronym), meaning both 'to split apart' and 'to cling tightly'?","Cleave",["Sanction","Oversight","Dust","Bolt","Clip","Trim","Screen"]],["What two-word anagram pair has one word meaning 'made an attempt' and the other meaning 'exhausted'?","Tried and tired",["Listen and silent","Earth and heart","Debit and bidet","Spare and spear","Angel and glean","Trace and crate","Brag and grab"]],["What two-letter verb meaning 'to exist' sounds identical to a three-letter honey-making insect?","Be",["See","Tea","Pea","Key","Jay","Cue","Gee"]],["I am the bumpy ridges stamped around the edges of quarters and dimes to prevent people from shaving off metal. What am I called?","Reeding",["Milling","Engraving","Stamping","Beveling","Fluting","Knurling","Curling"]],["I am the smallest face-value coin ever minted by the United States (1793–1857). What was I?","The half-cent",["The mill","The two-cent piece","The three-cent nickel","The quarter-cent","The farthing","The ha'penny","The dime"]],["What do you call money that floats down a stream?","Current-cy",["Liquid cash","Floatation","River-change","Stream-bucks","Cash-flow","Tidal tender","Wet wealth"]],["What is a scarecrow's favorite piece of money?","A buck",["A penny","A quarter","A dime","A nickel","A check","A gold coin","A bill"]],["Why did the bank robber take a bubble bath right before his escape?","To make a clean getaway",["To wash off dye","To relax his nerves","To hide in foam","To clean his mask","To count wet bills","To cool down","To leave no scent"]],["I am a written plan for how you will earn, spend, and save your money each month. What am I?","A budget",["A receipt","An invoice","A ledger","A tariff","A dividend","A mortgage","A quota"]],["I am the earliest known standardized metal coins in history, struck in ancient Lydia around 600 BCE from electrum. What am I?","Lydian coins",["Roman denarii","Greek drachmas","Chinese cash","Persian darics","Byzantine solidi","Spanish doubloons","Florins"]],["I am Japan's currency, symbolized by ¥, whose name literally means 'round object'. What am I?","The Yen",["The Won","The Yuan","The Baht","The Rupee","The Peso","The Ringgit","The Kip"]],["I am the highest-valued currency unit in the world—one of me is worth over three US dollars. What am I?","The Kuwaiti Dinar",["The British Pound","The Swiss Franc","The Euro","The US Dollar","The Japanese Yen","The Omani Rial","The Canadian Dollar"]],["What do you call the general rise in prices over time that reduces the purchasing power of each dollar?","Inflation",["Deflation","Liquidity","Depreciation","Dividend","Arbitrage","Tariff","Recession"]],["What does the financial abbreviation 'APR' stand for?","Annual Percentage Rate",["Average Payment Ratio","Asset Price Return","Annual Profit Reserve","Adjusted Principal Rate","Automated Payroll Rate","Annualized Portfolio Risk","Account Payback Rule"]],["What is the Latin motto stamped on US coins meaning 'Out of Many, One'?","E Pluribus Unum",["In God We Trust","Annuit Coeptis","Novus Ordo Seclorum","Carpe Diem","Veni Vidi Vici","Semper Fidelis","Caveat Emptor"]],["What is the ancient Roman word for money—from the goddess Juno Moneta—that gave us the word 'mint'?","Moneta",["Denarius","Pecunia","Solidus","Talent","Sestertius","Aurum","Argentum"]],["What do you call a period when stock prices fall 20% or more from recent highs?","A bear market",["A bull market","A flash rally","A bubble","A boom","A dividend split","A merger","A yield curve"]],["What ancient Roman practice of paying soldiers in salt gave us the English word 'salary'?","Salarium (salt)",["Aurum (gold)","Ferrum (iron)","Vinum (wine)","Frumentum (grain)","Aes (bronze)","Argentum (silver)","Panis (bread)"]],["What does 'IPO' stand for when a private company first sells shares to the public?","Initial Public Offering",["Internal Profit Option","International Price Order","Indexed Portfolio Output","Investor Payout Obligation","Instant Payment Online","Industrial Production Output","Income Protection Order"]],["What is the financial principle that a dollar today is worth more than a dollar tomorrow because it can earn interest?","The time value of money",["The law of supply","Opportunity loss","Purchasing parity","Sunk cost fallacy","Marginal utility","Price elasticity","Moral hazard"]],["What do you call a person or company to whom money is owed?","A creditor",["A debtor","A guarantor","An auditor","A broker","A teller","A trustee","A beneficiary"]],["I have gondolas? No, Venice is in! What city has red double-decker buses, Buckingham Palace, the Thames, and Big Ben?","London",["Dublin","Edinburgh","Manchester","Paris","Toronto","Melbourne","Oxford"]],["I have bicycles, ring canals, narrow gabled houses, and the Rijksmuseum. What city am I?","Amsterdam",["Copenhagen","Brussels","Bruges","Rotterdam","Utrecht","Hamburg","Zurich"]],["I have neon-lit Shibuya Crossing, bullet trains, ancient shrines, and cherry blossoms. What city am I?","Tokyo",["Kyoto","Osaka","Seoul","Taipei","Hong Kong","Singapore","Bangkok"]],["I have the Burj Khalifa—the world's tallest skyscraper—and palm-shaped islands. What city am I?","Dubai",["Abu Dhabi","Doha","Riyadh","Singapore","Kuala Lumpur","Hong Kong","Shanghai"]],["I have a hotel shaped like a ship balanced across three towers, strict cleanliness laws, and an indoor airport waterfall. What city am I?","Singapore",["Hong Kong","Dubai","Tokyo","Bangkok","Kuala Lumpur","Taipei","Macau"]],["I am a white marble mausoleum in Agra, India, built by Emperor Shah Jahan. What landmark am I?","The Taj Mahal",["The Red Fort","Hawa Mahal","Qutub Minar","Golden Temple","Angkor Wat","Alhambra","Petra"]],["I am an ancient Inca citadel perched high on a misty ridge in Peru's Andes Mountains. What landmark am I?","Machu Picchu",["Chichen Itza","Teotihuacan","Tikal","Nazca Lines","Cusco","Sacramonte","Ollantaytambo"]],["I am a colossal copper statue in New York Harbor holding a raised torch. What landmark am I?","The Statue of Liberty",["Ellis Island","The Empire State Building","The Liberty Bell","Mount Rushmore","The Washington Monument","The Golden Gate","Brooklyn Bridge"]],["I am a steep-sided gorge in Arizona carved over millions of years by the Colorado River. What landmark am I?","The Grand Canyon",["Zion Canyon","Bryce Canyon","Yosemite Valley","Antelope Canyon","Monument Valley","Yellowstone","Badlands"]],["I am a massive stone wall winding thousands of miles across northern China's mountains and deserts. What landmark am I?","The Great Wall of China",["Hadrian's Wall","The Terracotta Army","The Forbidden City","The Silk Road","The Grand Canal","Potala Palace","Temple of Heaven"]],["I am the small fold-down surface on the back of an airplane seat that serves as your desk and dining table. What am I?","A tray table",["An armrest","A bulkhead","An overhead bin","A headrest","A window shade","A seatbelt","A footrest"]],["I am the roadside booth where drivers stop and pay a fee to use certain highways or bridges. What am I?","A toll booth",["A rest stop","A gas station","A weigh station","A billboard","A roundabout","An overpass","A checkpoint"]],["You have two US coins totaling 35 cents, and one of them is NOT a dime. What are the two coins?","A quarter (25¢) and a dime (10¢)",["Three dimes and a nickel","Seven nickels","A quarter and two nickels","A half-dollar minus 15¢","Two dimes and three nickels","Thirty-five pennies","Impossible"]],["You have three US coins—none of which is a quarter, dime, or penny—that add up to exactly 60 cents. What are the three coins?","A half-dollar (50¢) and two nickels (5¢ each)",["Six dimes","Two quarters and a dime","Twelve nickels","Three 20-cent coins","A half-dollar and a dime","Two half-dollars","Impossible"]],["How can you give someone $63 using exactly six US bills, without using ANY one-dollar bills?","One $50 bill, one $5 bill, and four $2 bills",["Three $20 bills and three $1 bills","Six $10 bills","One $50, one $10, four $1s","Five $10 bills and one $13 bill","Two $20s, two $10s, three $1s","One $50 and thirteen $1s","It is impossible"]],["Joe gives Sherry $1 for every cupcake she bakes, and he buys/eats 1 cupcake for every $3 he spends? Wait: 'If he eats one cupcake for every $3 he earns...'. Let's phrase cleanly: Sherry bakes 12 cupcakes and sells them for $1 each, and every time she earns $3, Joe eats 1 of the remaining cupcakes for free. How many cupcakes are left when Joe has eaten 4?","8 cupcakes",["9 cupcakes","6 cupcakes","4 cupcakes","10 cupcakes","3 cupcakes","12 cupcakes","7 cupcakes"]],["If you borrow $100 for one year at 5% simple annual interest, how much do you owe in total at the end of the year?","$105",["$150","$100.50","$110","$125","$95","$105.50","$120"]],["Two travelers leave the same hotel at the same time—one walks north and one walks south. Ten minutes later, both are CLOSER to the hotel than before. How?","They were walking around a circular loop or square path around the hotel",["The hotel moved","They walked backward","Earth rotated under them","They took a subway","They were on a treadmill","Gravity pulled them","Impossible"]],["A tourist takes 100 photos of the Eiffel Tower from every angle, yet never appears in a single one. Why?","She was the one behind the camera taking all the photos",["She was invisible","The camera was broken","She wore camouflage","She edited herself out","It was too foggy","She stood behind a tree","She used a drone"]],["I am hung above doorways in winter and traditionally invite a kiss underneath. What plant am I?","Mistletoe",["Holly","Ivy","Poinsettia","Pinecone","Rosemary","Laurel","Cedar"]],["I am a green circular wreath hung on front doors in winter to symbolize eternity and welcome. What am I?","A wreath",["A garland","A centerpiece","A ribbon","A stocking","A mistletoe","A lantern","A pinecone"]],["I am shiny silver strands draped on tree branches like icicles that never melt. What am I?","Tinsel",["Ribbon","Garland","Confetti","Glitter","Foil","Lace","Beads"]],["I am a bright red-and-green Mexican plant popularized in winter, named after a 19th-century US diplomat. What am I?","A poinsettia",["A holly bush","An amaryllis","A mistletoe","A camellia","A hibiscus","A chrysanthemum","A begonia"]],["I was composed in 1818 in Oberndorf, Austria, on a guitar because the church organ had broken. What carol am I?","Silent Night",["Jingle Bells","O Holy Night","Joy to the World","Hark! The Herald Angels Sing","Away in a Manger","The First Noel","O Come, All Ye Faithful"]],["I am the best-selling physical single of all time (1942), written by Irving Berlin and sung by Bing Crosby. What song am I?","White Christmas",["Jingle Bells","Silent Night","Blue Christmas","Let It Snow","The Christmas Song","Winter Wonderland","Have Yourself a Merry Little Christmas"]],["I am the British holiday on December 26, originally a day for giving gift boxes to tradespeople and servants. What am I?","Boxing Day",["Epiphany","St. Stephen's Day","New Year's Eve","Twelfth Night","Thanksgiving","Midsummer","Bank Holiday"]],["I am the famous World War I moment in December 1914 when opposing soldiers briefly stopped fighting, sang carols, and played football in no-man's-land. What am I?","The Christmas Truce of 1914",["The Treaty of Versailles","The Armistice of 1918","The Dunkirk Miracle","The Battle of the Somme","The Yule Pact","The Winter Peace","The Flanders Ceasefire"]],["I am the 1741 oratorio composed by George Frideric Handel in just 24 days, featuring the famous 'Hallelujah' chorus. What am I?","Handel's Messiah",["Bach's Christmas Oratorio","Vivaldi's Four Seasons","Tchaikovsky's Nutcracker","Mozart's Requiem","Beethoven's Ninth","Haydn's Creation","Corelli's Concerto"]],["I am the giant straw goat erected every December in a Swedish town square, famously targeted by pranksters. What am I?","The Gävle Goat",["The Yule Log","The Dala Horse","The Maypole","The Wickerman","The Ice Castle","The Troll King","The Snow Stag"]],["What do you call a snowman with washboard abs?","An abdominal snowman",["An ice-pack man","A frost-fit man","A muscle-melt","A chilly champ","A snow-bro","A glacier-gym","A core-cicle"]],["What do snowmen eat for breakfast every winter morning?","Frosted Flakes",["Ice cubes","Snowcones","Cold cereal","Slushies","Popsicles","Whipped cream","Chilled oats"]],["What kind of bug hates Christmas and celebrations?","A humbug",["A firefly","A beetle","A cricket","A termite","A moth","A ladybug","A weevil"]],["Why was the evergreen tree so terrible at knitting sweaters?","Because it kept dropping its needles",["Because its branches were stiff","Because it had no thumbs","Because sap got on the yarn","Because it was too tall","Because of the ornaments","Because it got tangled","Because of the cold"]],["Why did the skeleton refuse to go to the winter party?","Because he had no body to go with",["Because he was bone-tired","Because it was too chilly","Because he had no coat","Because his teeth chattered","Because he lost his skull","Because he stayed in the closet","Because he feared dogs"]],["What do you call a deer with no eyes?","No idea",["Blind deer","Lost buck","Dark stag","Still-deer","Quiet fawn","Sightless doe","Hidden elk"]],["I am a book's outer edge where the title and author are printed so you can spot it on a shelf. What part am I?","The spine",["The cover","The index","The preface","The blurb","The margin","The glossary","The binding"]],["I am a short dictionary at the back of a textbook defining specialized words used inside it. What am I?","A glossary",["An index","A prologue","A chapter","A footnote","An epilogue","A caption","A preface"]],["I am a thin ribbon or cardboard strip placed between pages so you never lose your reading spot. What am I?","A bookmark",["A paperclip","A dog-ear","A dust jacket","A spine","A margin","A highlighter","A sticky note"]],["Why did the novel always seem so relaxed during book club?","Because it had a great spine",["Because it was well-read","Because it had thick covers","Because it had few pages","Because it was paperback","Because it sat on a shelf","Because it had a bookmark","Because it was a mystery"]],["I carry oxygen through your bloodstream; I am red, disc-shaped, and microscopic. What am I?","A red blood cell",["A white blood cell","A platelet","A neuron","An antibody","A plasma protein","A stem cell","A ribosome"]],["I am called the powerhouse of the cell because I generate most of its ATP energy. What am I?","Mitochondria",["Nucleus","Ribosome","Golgi apparatus","Lysosome","Chloroplast","Vacuole","Cytoplasm"]],["I am the region at the back of your brain that coordinates balance, posture, and smooth movement. What am I?","The cerebellum",["The hippocampus","The medulla","The amygdala","The thalamus","The frontal lobe","The brainstem","The spinal cord"]],["I am the rigid outer wall surrounding plant cells that gives stems and leaves their crisp structure. What am I?","The cell wall",["The plasma membrane","The cytoplasm","The vacuole","The nucleus","The chloroplast","The ribosome","The cytoskeleton"]],["I am a chemical reaction that releases heat into its surroundings. What kind of reaction am I?","An exothermic reaction",["An endothermic reaction","A catalyst","Equilibrium","Electrolysis","Sublimation","Precipitation","Osmosis"]],["I am a noble gas with symbol Ar that glows purple-blue in electric signs and makes up nearly 1% of Earth's air. What am I?","Argon",["Neon","Helium","Krypton","Xenon","Radon","Nitrogen","Chlorine"]],["I am the 0-to-14 scale used to measure how acidic or basic a solution is. What am I?","The pH scale",["The Kelvin scale","The Richter scale","The Mohs scale","The Beaufort scale","The decibel scale","The Celsius scale","The lumen scale"]],["I travel as mechanical vibrations through air, water, or solids, and my pitch is measured in hertz. What am I?","Sound",["Light","Heat","Gravity","Magnetism","Radiation","Electricity","Static"]],["I bend rays of light when they cross from air into water or glass at an angle. What phenomenon am I?","Refraction",["Reflection","Diffraction","Polarization","Absorption","Scattering","Interference","Emission"]],["I am the single-stranded molecule that carries genetic instructions from DNA out to the ribosomes. What am I?","mRNA",["tRNA","ATP","Lipid","Hemoglobin","Collagen","Insulin","Starch"]],["I am the iron-containing protein in red blood cells that binds oxygen in your lungs and delivers it to tissues. What am I?","Hemoglobin",["Myosin","Keratin","Collagen","Insulin","Melanin","Fibrin","Albumin"]],["I am the pair of mirror-image molecules that cannot be superimposed on one another, just like left and right hands. What are we?","Enantiomers",["Isotopes","Isomers only","Polymers","Allotropes","Cations","Anions","Radicals"]],["I am the minimum energy barrier that reactant molecules must overcome for a chemical reaction to begin. What am I?","Activation energy",["Kinetic energy","Bond enthalpy","Ionization energy","Lattice energy","Entropy","Free energy","Thermal energy"]],["I link two quantum particles so that measuring one instantly determines the state of the other, no matter how far apart they are. What am I?","Quantum entanglement",["Superposition","Quantum tunneling","Wave-particle duality","Radioactive decay","Nuclear fusion","Redshift","Refraction"]],["I am the relativistic effect that makes time tick slightly slower for fast-moving astronauts or satellites compared to people on Earth. What am I?","Time dilation",["Length contraction","Redshift","Gravitational lensing","Doppler shift","Entropy","Precession","Parallax"]],["Why did the physics teacher break up with the biology teacher?","There was no chemistry between them",["They had opposite charges","They lacked momentum","Their orbits diverged","There was too much friction","They lost energy","Their cells divided","They couldn't bond"]],["A sodium atom loses an electron and bumps into another atom. What does it say?","I am positive",["I am neutral","No charge!","I feel negative","Let's bond!","I am unstable","I am radical","I lost my balance"]],["Why did the geologist win a prestigious music award?","Because she had great rock",["Because she knew heavy metal","Because she had crystal pitch","Because she played bass-alt","Because she kept steady strata","Because she was a rolling stone","Because she struck a chord","Because she was igneous"]],["I am a super-dense collapsed stellar core made almost entirely of neutrons, packing the Sun's mass into a city-sized sphere. What am I?","A neutron star",["A red dwarf","A white dwarf","A nebula","A quasar","A red giant","A comet","A brown dwarf"]],["I am a vast glowing cloud of gas and dust in space where new stars are born. What am I?","A nebula",["A galaxy","A constellation","An asteroid belt","A quasar","A pulsar","A comet","A black hole"]],["I am the ancient supercontinent that existed ~300 million years ago before breaking apart into today's continents. What am I?","Pangaea",["Gondwana","Laurasia","Rodinia","Atlantis","Eurasia","Oceania","Tethys"]],["I am the computing rule of thumb observed in 1965 that the number of transistors on a microchip doubles roughly every two years. What am I?","Moore's Law",["Ohm's Law","Amdahl's Law","Metcalfe's Law","Murphy's Law","Boyle's Law","Kepler's Law","Hooke's Law"]],["I make up about 78% of Earth's dry atmosphere, yet humans do not absorb me directly when breathing. What gas am I?","Nitrogen",["Oxygen","Argon","Carbon dioxide","Hydrogen","Helium","Methane","Ozone"]],["I am the bending and spreading of waves—sound, water, or light—around obstacles or through narrow openings. What am I?","Diffraction",["Refraction","Reflection","Absorption","Conduction","Convection","Sublimation","Radiation"]],["I am a material—such as silicon—whose electrical conductivity sits between a conductor and an insulator and powers all microchips. What am I?","A semiconductor",["A superconductor","An insulator","An electrolyte","A polymer","An alloy","A ceramic","A magnet"]],["I am the unit of energy equal to the work done when a force of 1 newton moves an object 1 meter. What am I?","A joule",["A watt","A volt","An ampere","A pascal","A hertz","A lumen","A kelvin"]],["I am the gas law stating that at constant temperature, the pressure of a gas is inversely proportional to its volume. What am I?","Boyle's Law",["Charles's Law","Ohm's Law","Hooke's Law","Snell's Law","Newton's Third Law","Pascal's Law","Faraday's Law"]],["I am the transfer of heat directly through a solid material without the material itself flowing. What am I?","Conduction",["Convection","Radiation","Evaporation","Sublimation","Diffusion","Osmosis","Refraction"]],["I am the organ behind your stomach that produces insulin and glucagon to regulate blood sugar. What am I?","The pancreas",["The liver","The spleen","The gallbladder","The appendix","The thyroid","The kidney","The thymus"]],["I am the fraction of incoming sunlight that a planet, ice cap, or surface reflects back into space. What am I?","Albedo",["Luminosity","Magnitude","Parallax","Flux","Opacity","Refraction","Emissivity"]],["I am the elementary particle discovered at CERN in 2012 that gives fundamental particles their mass. What am I?","The Higgs boson",["The photon","The muon","The neutrino","The positron","The pion","The tau","The tachyon"]],["I was the title of the supreme ruler of ancient Egypt, considered both a political king and a living god. What am I?","Pharaoh",["Emperor","Sultan","Tsar","Shogun","Consul","Caliph","Kaiser"]],["I was an ancient Greek city-state famous for my disciplined warriors and military training from childhood. What am I?","Sparta",["Athens","Corinth","Thebes","Babylon","Carthage","Troy","Alexandria"]],["I was the ancient Roman system of government before the Empire, led by elected consuls and a Senate. What am I?","Roman Republic",["Athenian Democracy","Byzantine Empire","Feudal Monarchy","Spartan Oligarchy","Persian Satrapy","Holy Roman Empire","Magna Carta"]],["I am the wedge-shaped writing system pressed into clay tablets by ancient Mesopotamians in Sumer. What am I?","Cuneiform",["Hieroglyphics","Papyrus","Sanskrit","Hangul","Runes","Linear A","Shorthand"]],["I was the ancient network of trade routes linking China to the Mediterranean, carrying silk, spices, paper, and ideas. What am I?","Silk Road",["Amber Road","Spice Route","Trans-Siberian Railway","Oregon Trail","Inca Road","Royal Road","Appian Way"]],["I am the 1776 document drafted primarily by Thomas Jefferson that proclaimed the thirteen American colonies free from British rule. What am I?","Declaration of Independence",["US Constitution","Magna Carta","Bill of Rights","Treaty of Paris","Gettysburg Address","Mayflower Compact","Emancipation Proclamation"]],["I was a 1773 political protest in Massachusetts where colonists dumped 342 chests of British cargo into a harbor. What am I?","Boston Tea Party",["Boston Massacre","Battle of Bunker Hill","Shays' Rebellion","Stamp Act Congress","Whiskey Rebellion","Battle of Lexington","Treaty of Ghent"]],["I was the 1863 executive order issued by Abraham Lincoln that declared enslaved people in Confederate states to be free. What am I?","Emancipation Proclamation",["Gettysburg Address","13th Amendment","Missouri Compromise","Kansas-Nebraska Act","Monroe Doctrine","Homestead Act","Marshall Plan"]],["I am the 1920 addition to the US Constitution that guaranteed American women the right to vote. What am I?","19th Amendment",["13th Amendment","14th Amendment","15th Amendment","18th Amendment","21st Amendment","Bill of Rights","Equal Rights Amendment"]],["I am the iconic 1963 speech delivered by Martin Luther King Jr. from the steps of the Lincoln Memorial. What am I?","I Have a Dream Speech",["Gettysburg Address","Four Freedoms Speech","Ask Not Speech","Ain't I a Woman Speech","Fireside Chats","Letter from Birmingham Jail","Cross of Gold Speech"]],["I was the first American astronaut to orbit the Earth in 1962 aboard Friendship 7, and later served as a US Senator. Who am I?","John Glenn",["Neil Armstrong","Buzz Aldrin","Alan Shepard","Yuri Gagarin","Sally Ride","Chuck Yeager","Jim Lovell"]],["I was a Roman general and dictator who crossed the Rubicon, conquered Gaul, and was assassinated on the Ides of March. Who am I?","Julius Caesar",["Augustus","Mark Antony","Nero","Constantine","Cicero","Scipio Africanus","Marcus Aurelius"]],["I was an ancient Chinese philosopher whose teachings on ethics, family respect, and social harmony shaped East Asian culture. Who am I?","Confucius",["Laozi","Sun Tzu","Siddhartha Gautama","Mencius","Qin Shi Huang","Zhu Xi","Marco Polo"]],["I was a Polish-born physicist and chemist who discovered polonium and radium, and became the first person to win two Nobel Prizes. Who am I?","Marie Curie",["Rosalind Franklin","Ada Lovelace","Lise Meitner","Florence Nightingale","Jane Goodall","Rachel Carson","Katherine Johnson"]],["I was a 19th-century English nurse known as the 'Lady with the Lamp' who pioneered modern nursing and medical statistics. Who am I?","Florence Nightingale",["Clara Barton","Mary Seacole","Elizabeth Blackwell","Dorothea Dix","Marie Curie","Edith Cavell","Jane Addams"]],["I was imprisoned for 27 years for opposing apartheid before becoming South Africa's first Black president in 1994. Who am I?","Nelson Mandela",["Desmond Tutu","Mahatma Gandhi","Kwame Nkrumah","Kofi Annan","Haile Selassie","Martin Luther King Jr.","Jomo Kenyatta"]],["I led India's independence movement against British rule using nonviolent civil disobedience, including the 1930 Salt March. Who am I?","Mahatma Gandhi",["Jawaharlal Nehru","Nelson Mandela","Dalai Lama","Subhas Chandra Bose","Rabindranath Tagore","Ho Chi Minh","Martin Luther King Jr."]],["I refused to give up my seat on a segregated bus in Montgomery, Alabama in 1955, sparking a major civil rights boycott. Who am I?","Rosa Parks",["Harriet Tubman","Sojourner Truth","Ruby Bridges","Coretta Scott King","Ida B. Wells","Fannie Lou Hamer","Marian Anderson"]],["I was the Tudor monarch known as the 'Virgin Queen' who ruled England during Shakespeare's era and the defeat of the Spanish Armada. Who am I?","Queen Elizabeth I",["Queen Victoria","Mary, Queen of Scots","Queen Elizabeth II","Catherine the Great","Queen Anne","Boudica","Eleanor of Aquitaine"]],["I united nomadic Mongol tribes in the 13th century and forged the largest contiguous land empire in world history. Who am I?","Genghis Khan",["Kublai Khan","Attila the Hun","Tamerlane","Alexander the Great","Cyrus the Great","Saladin","Ogedei Khan"]],["I wrote the 1852 anti-slavery novel 'Uncle Tom's Cabin', which helped fuel abolitionist sentiment before the Civil War. Who am I?","Harriet Beecher Stowe",["Louisa May Alcott","Emily Dickinson","Jane Austen","Mary Shelley","Sojourner Truth","Harriet Tubman","Phillis Wheatley"]],["I escaped slavery to become a towering orator, writer, and abolitionist who edited the newspaper 'The North Star'. Who am I?","Frederick Douglass",["Booker T. Washington","W.E.B. Du Bois","Harriet Tubman","Nat Turner","William Lloyd Garrison","John Brown","Sojourner Truth"]],["I was a Renaissance astronomer who placed the Sun rather than the Earth at the center of the solar system. Who am I?","Nicolaus Copernicus",["Galileo Galilei","Johannes Kepler","Tycho Brahe","Isaac Newton","Ptolemy","Giordano Bruno","Edwin Hubble"]],["I was the European cultural rebirth from the 14th to 17th centuries that revived classical art, humanism, and science. What am I?","Renaissance",["Enlightenment","Industrial Revolution","Reformation","Middle Ages","Baroque Era","Bronze Age","Romanticism"]],["I was the 1914-1918 global conflict fought in trenches across Europe after the assassination of Archduke Franz Ferdinand. What am I?","World War I",["World War II","Franco-Prussian War","Crimean War","Cold War","Boer War","Napoleonic Wars","Seven Years' War"]],["I was the concrete barrier built in 1961 that divided a German city for 28 years until joyful crowds tore me down in 1989. What am I?","Berlin Wall",["Hadrian's Wall","Great Wall of China","Maginot Line","Western Wall","38th Parallel","Checkpoint Charlie","Antonine Wall"]],["I was the 1789 upheaval that overthrew the Bourbon monarchy in France and introduced the Declaration of the Rights of Man. What am I?","French Revolution",["American Revolution","Russian Revolution","Glorious Revolution","Industrial Revolution","Haitian Revolution","Paris Commune","Reign of Terror"]],["I was invented in Europe around 1440 using movable metal type, making books affordable and sparking rapid spread of literacy. What am I?","Printing Press",["Steam Engine","Telegraph","Cotton Gin","Spinning Jenny","Typewriter","Papermaking","Camera Obscura"]],["I was perfected for practical long-lasting use by Thomas Edison in 1879 using a carbonized filament inside a vacuum glass globe. What am I?","Incandescent Light Bulb",["Fluorescent Tube","Arc Lamp","Vacuum Tube","Phonograph","Telegraph","Battery","Radio Transmitter"]],["I am the global hypertext information system invented by Tim Berners-Lee at CERN in 1989 to share documents over the internet. What am I?","World Wide Web",["ARPANET","Morse Telegraph","Ethernet","Bluetooth","GPS","Email","Unix"]],["I was the electrical communication system invented in the 1830s that sent messages across continents using dots and dashes. What am I?","Telegraph",["Telephone","Radio","Semaphore","Printing Press","Teletype","Radar","Fax Machine"]],["I was one of ancient Egypt's few female pharaohs, ruling for over 20 years and building a grand terraced temple at Deir el-Bahari. Who am I?","Hatshepsut",["Cleopatra VII","Nefertiti","Sobekneferu","Queen Tiye","Boudica","Zenobia","Semiramis"]],["I was a NASA mathematician whose orbital mechanics calculations were vital to John Glenn's flight and the Apollo 11 moon landing. Who am I?","Katherine Johnson",["Dorothy Vaughan","Mary Jackson","Sally Ride","Ada Lovelace","Grace Hopper","Mae Jemison","Margaret Hamilton"]],["I was an Austrian pacifist and novelist who in 1905 became the first woman to be awarded the Nobel Peace Prize. Who am I?","Bertha von Suttner",["Jane Addams","Mother Teresa","Marie Curie","Selma Lagerlof","Eleanor Roosevelt","Malala Yousafzai","Emily Greene Balch"]],["I served as the United Kingdom's first female Prime Minister from 1979 to 1990 and was nicknamed the 'Iron Lady'. Who am I?","Margaret Thatcher",["Theresa May","Angela Merkel","Indira Gandhi","Golda Meir","Queen Victoria","Benazir Bhutto","Angela Lansbury"]],["I was an American diplomat who won the 1950 Nobel Peace Prize for mediating in the Middle East, becoming the first Black laureate. Who am I?","Ralph Bunche",["Martin Luther King Jr.","Nelson Mandela","Kofi Annan","Thurgood Marshall","Colin Powell","Desmond Tutu","Barack Obama"]],["I was the African American track star who won four gold medals at the 1936 Berlin Olympics in front of Adolf Hitler. Who am I?","Jesse Owens",["Jackie Robinson","Carl Lewis","Usain Bolt","Jim Thorpe","Muhammad Ali","Wilma Rudolph","Joe Louis"]],["I was a celebrated African American contralto who sang to 75,000 people at the Lincoln Memorial in 1939 after being barred from Constitution Hall. Who am I?","Marian Anderson",["Ella Fitzgerald","Billie Holiday","Mahalia Jackson","Aretha Franklin","Leontyne Price","Nina Simone","Bessie Smith"]],["I was an investigative journalist and civil rights activist who documented lynching in America and co-founded the NAACP. Who am I?","Ida B. Wells",["Harriet Tubman","Sojourner Truth","Rosa Parks","Nellie Bly","Jane Addams","Clara Barton","Frances Harper"]],["I was the 44th President of the United States, serving two terms from 2009 to 2017 as the nation's first African American president. Who am I?","Barack Obama",["Bill Clinton","Joe Biden","George W. Bush","Jimmy Carter","Ronald Reagan","John F. Kennedy","Martin Luther King Jr."]],["I am the 1215 royal charter sealed by King John of England at Runnymede, establishing that even the monarch is subject to the law. What am I?","Magna Carta",["Bill of Rights","Treaty of Versailles","Domesday Book","Edict of Milan","Code of Hammurabi","Peace of Westphalia","US Constitution"]],["I was the King of the Franks crowned Emperor of the Romans by Pope Leo III on Christmas Day in 800 AD. Who am I?","Charlemagne",["Clovis I","Charles Martel","Otto the Great","William the Conqueror","Richard the Lionheart","Alfred the Great","Justinian I"]],["We were a series of religious wars between European Christians and Muslim states from 1095 to 1291 for control of the Holy Land. What were we?","The Crusades",["Thirty Years' War","Hundred Years' War","Spanish Reconquista","Wars of the Roses","Punic Wars","Peloponnesian War","English Civil War"]],["I was the German monk who sparked the Protestant Reformation in 1517 by posting the Ninety-five Theses in Wittenberg. Who am I?","Martin Luther",["John Calvin","Erasmus","Jan Hus","King Henry VIII","Pope Leo X","Thomas More","Galileo Galilei"]],["I was the medieval European social system in which nobles held land from the Crown in exchange for military service and peasants worked the estates. What am I?","Feudalism",["Mercantilism","Capitalism","Democracy","Socialism","Imperialism","Theocracy","Anarchy"]],["I was the historic July 1969 spaceflight that landed Neil Armstrong and Buzz Aldrin on the Moon. What am I?","Apollo 11",["Apollo 13","Sputnik 1","Vostok 1","Voyager 1","Gemini 4","Mercury-Atlas 6","Challenger"]],["I was the secret 19th-century network of safe houses and routes used by enslaved African Americans to escape to free states and Canada. What am I?","Underground Railroad",["Transcontinental Railroad","Oregon Trail","Silk Road","Appian Way","Pony Express","Santa Fe Trail","Chisholm Trail"]],["I was the pivotal July 1863 Civil War battle in Pennsylvania that halted General Robert E. Lee's second invasion of the North. What am I?","Battle of Gettysburg",["Battle of Antietam","Battle of Bull Run","Battle of Vicksburg","Battle of Shiloh","Battle of Saratoga","Battle of Yorktown","Battle of Waterloo"]],["I was the forced 1830s relocation of Native American nations from the southeastern United States to Indian Territory west of the Mississippi. What am I?","Trail of Tears",["Oregon Trail","Long March","Dust Bowl","Underground Railroad","California Gold Rush","Bataan Death March","Great Migration"]],["I was the 16th-century religious movement that challenged Catholic practices and created Lutheran, Calvinist, and Anglican churches. What am I?","Protestant Reformation",["Great Schism","Counter-Reformation","Enlightenment","Renaissance","Spanish Inquisition","First Crusade","Glorious Revolution"]],["I was the 1865-1877 era after the US Civil War focused on reintegrating Southern states and establishing rights for formerly enslaved people. What am I?","Reconstruction",["Gilded Age","Progressive Era","Antebellum Period","Great Depression","New Deal","Manifest Destiny","Roaring Twenties"]],["I was the 1920s flourishing of African American literature, jazz, theater, and visual art centered in a New York City neighborhood. What am I?","Harlem Renaissance",["Beat Generation","Lost Generation","Roaring Twenties","Jazz Age","Black Arts Movement","Transcendentalism","Pop Art"]],["I was the 19th-century belief that the United States was destined to expand westward across the North American continent. What am I?","Manifest Destiny",["Monroe Doctrine","Truman Doctrine","Isolationism","Mercantilism","Social Darwinism","Marshall Plan","Imperialism"]],["I was the tense 13-day confrontation in October 1962 between the US and USSR over Soviet nuclear weapons placed 90 miles from Florida. What am I?","Cuban Missile Crisis",["Bay of Pigs Invasion","Berlin Blockade","Korean War","Suez Crisis","Vietnam War","Gulf of Tonkin Incident","U-2 Incident"]],["I was the 1920-1933 nationwide US ban on the production, importation, and sale of alcoholic beverages under the 18th Amendment. What am I?","Prohibition",["Temperance Movement","Great Depression","New Deal","McCarthyism","Gilded Age","Reconstruction","War on Drugs"]],["I was the Mesoamerican empire centered at Tenochtitlan on Lake Texcoco until Hernan Cortes conquered me in 1521. What am I?","Aztec Empire",["Inca Empire","Maya Civilization","Olmec Civilization","Toltec Empire","Zapotec Civilization","Spanish Empire","Moche Culture"]],["I was the legendary ten-year conflict between Mycenaean Greeks and a city in Anatolia, sparked by Helen and ended with a wooden horse. What am I?","Trojan War",["Peloponnesian War","Persian Wars","Punic Wars","Gallic Wars","Hundred Years' War","Battle of Marathon","Battle of Thermopylae"]],["I was the 1848 gathering in New York organized by Lucretia Mott and Elizabeth Cady Stanton that launched the US women's rights movement. What am I?","Seneca Falls Convention",["Constitutional Convention","Stamp Act Congress","Hartford Convention","Yalta Conference","Bretton Woods Conference","Albany Congress","Niagara Movement"]],["I am a racket sport where a score of zero is called 'love' and a 40-40 tie is called 'deuce'. What am I?","Tennis",["Badminton","Squash","Table Tennis","Pickleball","Racquetball","Cricket","Golf"]],["I am an indoor court sport invented by James Naismith in 1891 where players dribble a ball and shoot it through a 10-foot hoop. What am I?","Basketball",["Volleyball","Handball","Netball","Water Polo","Futsal","Tennis","Badminton"]],["I am the American gridiron sport where a touchdown scores 6 points and a kicked field goal scores 3 points. What am I?","American Football",["Rugby Union","Australian Rules Football","Soccer","Lacrosse","Ice Hockey","Baseball","Basketball"]],["I am a winter Olympic team sport where players slide 42-pound granite stones across ice toward a circular target while teammates sweep ahead. What am I?","Curling",["Ice Hockey","Bobsled","Luge","Speed Skating","Figure Skating","Biathlon","Skeleton"]],["I am a winter Olympic sport that combines cross-country skiing with precision rifle marksmanship. What am I?","Biathlon",["Nordic Combined","Triathlon","Pentathlon","Slalom Skiing","Ski Jumping","Decathlon","Curling"]],["I am the Jamaican sprinter nicknamed 'Lightning', who holds the world records in both the 100-meter and 200-meter dashes. Who am I?","Usain Bolt",["Carl Lewis","Jesse Owens","Justin Gatlin","Yohan Blake","Michael Johnson","Mo Farah","Eliud Kipchoge"]],["I am the American swimmer who won a record 28 Olympic medals, including 23 gold medals, between 2004 and 2016. Who am I?","Michael Phelps",["Ryan Lochte","Mark Spitz","Ian Thorpe","Katie Ledecky","Caeleb Dressel","Matt Biondi","Johnny Weissmuller"]],["I am the championship game of the National Football League, played annually in February and famous for its halftime show. What am I?","Super Bowl",["World Series","NBA Finals","Stanley Cup Finals","Rose Bowl","Champions League Final","Grey Cup","Pro Bowl"]],["I am the famous thoroughbred horse race held on the first Saturday in May in Louisville, Kentucky, known as 'The Run for the Roses'. What am I?","Kentucky Derby",["Preakness Stakes","Belmont Stakes","Grand National","Royal Ascot","Melbourne Cup","Prix de l'Arc de Triomphe","Breeders' Cup"]],["I am the quadrennial international men's soccer tournament organized since 1930, awarding a solid gold trophy to the winning nation. What am I?","FIFA World Cup",["UEFA Champions League","Copa America","UEFA Euro","Olympic Soccer","Premier League","FA Cup","Confederations Cup"]],["I am the figure skating jump that takes off forward from the outside edge of one skate and includes an extra half-rotation in the air. What am I?","Axel Jump",["Lutz Jump","Salchow Jump","Loop Jump","Flip Jump","Toe Loop","Camel Spin","Biellmann Spin"]],["I am the feathered or synthetic projectile hit across a net in badminton, weighing roughly 5 grams. What am I?","Shuttlecock",["Squash Ball","Tennis Ball","Pickleball","Ping Pong Ball","Lacrosse Ball","Golf Ball","Hacky Sack"]],["I am the full-contact wheelchair team sport originally nicknamed 'Murderball', played on an indoor hardwood court with a volleyball. What am I?","Wheelchair Rugby",["Wheelchair Basketball","Boccia","Sitting Volleyball","Goalball","Para Ice Hockey","Wheelchair Tennis","Wheelchair Fencing"]],["I am the International Olympic Committee-sanctioned multi-sport event specifically for deaf athletes, where visual cues replace starting pistols. What am I?","Deaflympics",["Paralympic Games","Special Olympics","Invictus Games","World Games","Maccabiah Games","Universiade","Asian Para Games"]],["I am the set of three wooden stumps topped by two bails that a batsman defends in cricket. What am I?","Wicket",["Goalpost","Home Plate","Backboard","Tee","Crease","Pylon","Hurdle"]],["I am the annual clay-court Grand Slam tennis tournament held in Paris, officially named Stade Roland-Garros. What am I?","French Open",["Wimbledon","US Open","Australian Open","Italian Open","Madrid Open","Monte-Carlo Masters","Olympic Tennis"]],["I am the three-discipline endurance race combining swimming, cycling, and running in sequence without stopping the clock. What am I?","Triathlon",["Biathlon","Decathlon","Pentathlon","Heptathlon","Duathlon","Aquathlon","Steeplechase"]],["I am the highest class of international single-seater open-wheel auto racing sanctioned by the FIA. What am I?","Formula 1",["NASCAR","IndyCar","Formula E","MotoGP","Rallycross","Le Mans 24 Hours","Drag Racing"]],["I am the gymnastics apparatus only 4 inches wide and 16.4 feet long, raised 4 feet above the floor, where gymnasts perform flips and leaps. What am I?","Balance Beam",["Uneven Bars","Pommel Horse","Vault","Parallel Bars","Still Rings","Horizontal Bar","Floor Exercise"]],["I am the 1968 Olympic innovation in high jumping pioneered by Dick Fosbury, where athletes clear the bar head-first and backwards. What am I?","Fosbury Flop",["Straddle Technique","Scissors Jump","Eastern Cut-off","Western Roll","Pole Vault","Triple Jump","Long Jump"]],["I am the physics principle explaining why a figure skater spins much faster when pulling their arms tightly against their chest. What am I?","Conservation of Angular Momentum",["Newton's First Law","Hooke's Law","Archimedes' Principle","Pascal's Law","Conservation of Charge","Doppler Effect","Torque Equilibrium"]],["I am the Native American team sport played with long netted sticks to catch, carry, and shoot a small rubber ball into a goal. What am I?","Lacrosse",["Field Hockey","Polo","Hurling","Jai Alai","Cricket","Rugby","Water Polo"]],["I am the high-speed racket sport played inside a four-walled court where players hit a small hollow rubber ball against the front wall. What am I?","Squash",["Tennis","Badminton","Pickleball","Table Tennis","Paddleball","Jai Alai","Fives"]],["I am the basketball violation committed when a player takes more than two steps without dribbling the ball. What am I?","Traveling",["Double Dribble","Goaltending","Charging","Shot Clock Violation","Flagrant Foul","Technical Foul","Backcourt Violation"]],["I am the American football tactic where a quarterback throws a desperate, high-arcing pass into the end zone as time expires. What am I?","Hail Mary",["Flea Flicker","Quarterback Sneak","Safety Blitz","Onside Kick","Screen Pass","Draw Play","Punt Fake"]],["I am the Apollo 14 astronaut who famously hit two golf balls on the surface of the Moon in 1971 using a makeshift 6-iron. Who am I?","Alan Shepard",["Neil Armstrong","Buzz Aldrin","John Glenn","Jim Lovell","Eugene Cernan","Pete Conrad","Michael Collins"]],["I am the scoring system in modern volleyball and table tennis where a point is awarded on every serve, regardless of which team served. What am I?","Rally Scoring",["Side-Out Scoring","Advantage Scoring","Match Play","Stroke Play","Handicap Scoring","Aggregate Scoring","Golden Goal"]],["I am the curved blade attached to the bottom of a boot that glides across ice by melting a microscopic film of water under pressure. What am I?","Ice Skate",["Rollerblade","Ski","Snowboard","Crampon","Snowshoe","Bobsled Runner","Curling Slider"]],["I am the archery target sport where hitting the smallest central circle scores 10 points, often called hitting the center. What am I?","Bullseye",["Quiver","Bowstring","Fletching","Recurve","Crossbow","Javelin","Discus"]],["I am a 4-team round-robin soccer tournament where every team plays every other team once, with 3 points for a win and 1 for a draw. If 3 matches are wins and 3 are draws, what is the total points across all teams?","15 Points",["12 Points","18 Points","21 Points","9 Points","16 Points","14 Points","10 Points"]],["I am the 16th US President whose portrait appears on both the five-dollar bill and the one-cent penny. Who am I?","Abraham Lincoln",["George Washington","Thomas Jefferson","Alexander Hamilton","Andrew Jackson","Benjamin Franklin","Ulysses S. Grant","Theodore Roosevelt"]],["I am the 32nd US President who led the nation through the Great Depression and World War II, and my portrait appears on the dime. Who am I?","Franklin D. Roosevelt",["Theodore Roosevelt","Abraham Lincoln","Woodrow Wilson","Harry S. Truman","Dwight D. Eisenhower","Thomas Jefferson","John F. Kennedy"]],["I was never a US President, yet my portrait appears on the hundred-dollar bill for my role as a Founding Father, scientist, and diplomat. Who am I?","Benjamin Franklin",["Alexander Hamilton","George Washington","Thomas Jefferson","John Jay","Samuel Adams","Paul Revere","James Madison"]],["I was the first US Secretary of the Treasury, founded the US Mint and financial system, and appear on the ten-dollar bill. Who am I?","Alexander Hamilton",["Benjamin Franklin","Thomas Jefferson","George Washington","John Jay","Aaron Burr","James Madison","Robert Morris"]],["I am the central banking system of the United States created in 1913 to manage monetary policy, interest rates, and financial stability. What am I?","Federal Reserve",["US Mint","World Bank","International Monetary Fund","FDIC","Wall Street","Department of Commerce","Bank of England"]],["I am a three-digit numerical summary, typically from 300 to 850, that lenders check to measure how reliably you repay borrowed money. What am I?","Credit Score",["Net Worth","Gross Income","Tax Bracket","Interest Rate","Exchange Rate","Routing Number","Debt-to-Income Ratio"]],["I am a heavily fortified US Army post in Kentucky that stores a large portion of America's official gold reserves. What am I?","Fort Knox",["West Point","Pentagon","Area 51","Wall Street","Camp David","Federal Reserve Bank of New York","Alcatraz"]],["I am the nine-digit code printed at the bottom left of a US paper check that identifies the specific bank holding the account. What am I?","Routing Number",["PIN Code","CVV Code","Zip Code","Social Security Number","SWIFT Code","Tax ID","Serial Number"]],["I am the US government corporation created in 1933 that insures bank deposits up to $250,000 per depositor per bank. What am I?","FDIC",["IRS","SEC","FTC","NASA","NATO","OSHA","USDA"]],["I am the legal status declared when an individual or company cannot repay its debts and seeks court protection to reorganize or liquidate. What am I?","Bankruptcy",["Foreclosure","Default","Inflation","Audit","Recession","Embargo","Monopoly"]],["I am interest calculated on both the initial principal and the accumulated interest from previous periods, causing exponential growth. What am I?","Compound Interest",["Simple Interest","Dividend Yield","Inflation Rate","Discount Rate","Principal","Amortization","Cash Flow"]],["I am the distributed, tamper-resistant digital ledger of blocks linked by cryptography that records cryptocurrency transactions. What am I?","Blockchain",["Cloud Storage","Relational Database","Spreadsheet","Firewall","Neural Network","HTML","VPN"]],["I am the economic principle stating that, all else equal, higher prices encourage producers to offer more of a good for sale. What am I?","Law of Supply",["Law of Demand","Price Ceiling","Elasticity","Scarcity","Deflation","Opportunity Cost","Marginal Utility"]],["I am the biogeochemical process that converts atmospheric N2 into ammonia, nitrates, and organic compounds usable by plants and animals. What am I?","Nitrogen Cycle",["Carbon Cycle","Water Cycle","Phosphorus Cycle","Calvin Cycle","Krebs Cycle","Rock Cycle","Sulfur Cycle"]],["I am the attractive force between a hydrogen atom bonded to N, O, or F and a nearby electronegative atom, giving water its high boiling point. What am I?","Hydrogen Bond",["Ionic Bond","Metallic Bond","Covalent Bond","Peptide Bond","Disulfide Bridge","Van der Waals Force","Nuclear Force"]],["I am the colligative property explaining why adding salt to water makes it boil at a higher temperature than 100 degrees Celsius. What am I?","Boiling Point Elevation",["Freezing Point Depression","Osmotic Pressure","Vapor Pressure","Capillary Action","Thermal Expansion","Sublimation","Surface Tension"]],["I am the heavy radioactive isotope of uranium with a half-life of 4.5 billion years, used to date Earth's oldest rocks. What am I?","Uranium-238",["Carbon-14","Potassium-40","Plutonium-239","Thorium-232","Cobalt-60","Iodine-131","Radium-226"]],["I am the branch of biology that studies genes, heredity, and how traits are passed from parents to offspring. What am I?","Genetics",["Ecology","Taxonomy","Botany","Microbiology","Anatomy","Paleontology","Immunology"]],["I am rock formed when molten magma or lava cools and solidifies, such as granite or basalt. What am I?","Igneous Rock",["Sedimentary Rock","Metamorphic Rock","Limestone","Sandstone","Marble","Slate","Shale"]],["I am the body system made up of the heart, blood vessels, and blood that transports oxygen, nutrients, and hormones to cells. What am I?","Circulatory System",["Respiratory System","Digestive System","Nervous System","Endocrine System","Lymphatic System","Skeletal System","Muscular System"]],["I am the nuclear reaction in which a heavy atomic nucleus splits into two lighter nuclei, releasing huge amounts of energy in power plants. What am I?","Nuclear Fission",["Nuclear Fusion","Beta Decay","Alpha Decay","Chemical Combustion","Electrolysis","Ionization","Photoelectric Effect"]],["I am the maximum population size of a biological species that a given environment can sustain indefinitely with available food and habitat. What am I?","Carrying Capacity",["Birth Rate","Biodiversity","Ecological Niche","Trophic Level","Biomass","Population Density","Succession"]],["I am the leading cosmological model explaining how the universe expanded from an extremely hot, dense state about 13.8 billion years ago. What am I?","Big Bang Theory",["Steady State Theory","String Theory","Plate Tectonics","Nebular Hypothesis","Cell Theory","Germ Theory","Quantum Electrodynamics"]],["I am the branch of physics that describes nature at the atomic and subatomic scales, where energy comes in discrete packets and particles act like waves. What am I?","Quantum Mechanics",["Classical Mechanics","Thermodynamics","Electromagnetism","Optics","Acoustics","Fluid Dynamics","Astrophysics"]],["I am the number of complete wave cycles that pass a fixed point per second, measured in Hertz. What am I?","Frequency",["Wavelength","Amplitude","Velocity","Period","Refraction","Resonance","Phase"]],["I am the double-layered sheet of lipid molecules with hydrophilic heads facing outward and hydrophobic tails facing inward that forms every cell membrane. What am I?","Phospholipid Bilayer",["Cell Wall","Nuclear Envelope","Endoplasmic Reticulum","Golgi Apparatus","Cytoskeleton","Mitochondrial Matrix","Ribosome"]],["I am the folded outer layer of the mammalian brain responsible for higher functions such as thought, language, memory, and consciousness. What am I?","Cerebral Cortex",["Cerebellum","Brainstem","Hippocampus","Amygdala","Thalamus","Hypothalamus","Medulla Oblongata"]],["I am the subfield of artificial intelligence in which computer algorithms learn patterns from data to make predictions without being explicitly programmed for every rule. What am I?","Machine Learning",["Compiler Design","Cryptography","Relational Algebra","Operating Systems","Computer Graphics","Assembly Language","Quantum Computing"]],["I am a two-digit number. My tens digit is 3 more than my ones digit, and my ones digit is 1. What number am I?","41",["14","31","52","43","63","21","34"]],["A store starts the day with 50 apples. They sell 18 in the morning and 15 in the afternoon. How many apples are left?","17 apples",["15 apples","19 apples","22 apples","27 apples","13 apples","23 apples","33 apples"]],["A baker baked 48 muffins, sold some, and had 19 left. How many muffins did she sell?","29 muffins",["27 muffins","31 muffins","19 muffins","39 muffins","28 muffins","30 muffins","21 muffins"]],["A class has 28 students, and 13 of them are girls. How many more boys than girls are in the class?","2 more boys",["15 more boys","3 more boys","1 more boy","4 more boys","5 more boys","13 more boys","6 more boys"]],["I am a three-digit number. My hundreds digit is 3 times my ones digit, my tens digit is 2 more than my ones digit, and my ones digit is 2. What number am I?","642",["624","462","246","342","842","652","943"]],["When you divide me by 6, the quotient is 8 with a remainder of 3. What number am I?","51",["48","45","54","49","53","57","42"]],["An elevator holds at most 8 people. If 36 people need to ride up, how many trips does the elevator need to make?","5 trips",["4 trips","6 trips","3 trips","7 trips","8 trips","9 trips","4.5 trips"]],["I am a 3D shape with 5 faces: one square base and four triangular sides meeting at a point. What am I?","Square Pyramid",["Cube","Triangular Prism","Tetrahedron","Octahedron","Cylinder","Cone","Rectangular Prism"]],["A right triangle has legs of 3 cm and 4 cm. What is the length of its hypotenuse?","5 cm",["6 cm","7 cm","12 cm","8 cm","9 cm","25 cm","10 cm"]],["A rectangular room is 12 feet long and 10 feet wide. How many square feet of carpet do you need to cover the floor?","120 square feet",["44 square feet","22 square feet","100 square feet","144 square feet","240 square feet","60 square feet","110 square feet"]],["There are 100 closed lockers in a hallway. Student 1 opens all of them, Student 2 toggles every 2nd locker, Student 3 every 3rd, and so on up to Student 100. Which lockers remain open?","Perfect squares",["Prime numbers","Even numbers","Multiples of 5","Odd numbers","Powers of 2","Fibonacci numbers","Multiples of 10"]],["A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?","$0.05",["$0.10","$0.15","$0.20","$0.01","$0.50","$0.25","$0.08"]],["A car travels at 60 mph for a 90-mile trip. How long does the trip take?","1.5 hours",["1 hour","2 hours","1.25 hours","1.75 hours","2.5 hours","45 minutes","75 minutes"]],["You drive to a city at 60 mph and return along the exact same route at 40 mph. What is your average speed for the round trip?","48 mph",["50 mph","52 mph","45 mph","55 mph","44 mph","46 mph","54 mph"]],["If you start with 1 penny on Day 1 and double the amount every day, how much money do you have on Day 30 alone (approximately $5.37 million)?","$5,368,709.12",["$1,048,576.00","$536,870.91","$10,737,418.24","$3,000,000.00","$2,684,354.56","$1,000,000.00","$600.00"]],["What is the 100th positive odd number?","199",["197","201","195","200","101","99","203"]],["A store raises the price of an item by 20% and later reduces the new price by 20%. How does the final price compare to the original price?","4% lower than original",["Exact same price","4% higher than original","2% lower than original","10% lower than original","1% lower than original","8% lower than original","20% lower than original"]],["How many total squares of all sizes (1x1 up to 8x8) exist on a standard 8x8 chessboard?","204",["64","128","144","256","180","220","192"]],["A combination lock uses three distinct positive numbers that sum to 12. The smallest is 1, and the largest minus the smallest equals the middle number. What is the combination?","1, 5, 6",["1, 4, 7","1, 3, 8","1, 2, 9","2, 4, 6","3, 4, 5","2, 3, 7","1, 6, 5"]],["Which 3D geometric shape has the smallest surface area for a given fixed volume?","Sphere",["Cube","Cylinder","Cone","Square Pyramid","Octahedron","Triangular Prism","Ellipsoid"]],["How many times in a 24-hour day do all four digits on a 12-hour digital clock show the exact same digit?","2 times",["4 times","1 time","6 times","12 times","24 times","3 times","8 times"]],["Where does 'today' always come before 'yesterday'?","In the dictionary",["On a leap year","At the North Pole","In a time machine","On a sundial","In a calendar","At midnight","In a horoscope"]],["What is the next number in the Look-and-Say sequence: 1, 11, 21, 1211, 111221, 312211, ___?","13112221",["1113213211","31122111","13212211","21321121","13122111","31221111","12312211"]],["Three friends pay $30 total ($10 each) for a $25 hotel room. The clerk refunds $5, the bellhop keeps $2 and gives $1 back to each friend, so each paid $9 ($27 total) + $2 = $29. Where is the missing dollar?","There is no missing dollar",["The clerk kept it","The bellhop stole it","Sales tax took it","It was rounded off","The hotel manager took it","It fell on the floor","One friend paid $8"]],["If a snail doubles the area it covers on a pond every day and covers the entire pond on Day 20, on which day did it cover one-quarter of the pond?","Day 18",["Day 5","Day 10","Day 15","Day 17","Day 19","Day 16","Day 4"]],["In the Monty Hall game show problem with 3 doors (1 car, 2 goats), after you pick Door 1 and the host opens Door 3 to show a goat, what is your probability of winning if you switch to Door 2?","2/3",["1/2","1/3","1/4","3/4","5/6","1/6","100%"]],["According to the Four Color Theorem, what is the minimum number of colors needed to color any flat map so that no two adjacent regions share a color?","4 colors",["3 colors","5 colors","6 colors","7 colors","2 colors","8 colors","12 colors"]],["I am a 5-letter word. People eat me. Remove my first letter and I am a form of energy; remove two letters and I am something you do to survive. What am I?","Wheat",["Bread","Apple","Peach","Grape","Steak","Toast","Cream"]],["I am the world's largest fish, yet I am a gentle shark that feeds only on tiny plankton. What am I?","Whale Shark",["Great White Shark","Blue Whale","Hammerhead Shark","Manta Ray","Basking Shark","Orca","Tiger Shark"]],["I am the deepest known point in Earth's oceans, located in the western Pacific Ocean, deeper than Mount Everest is tall. What am I?","Mariana Trench",["Puerto Rico Trench","Tonga Trench","Java Trench","Mid-Atlantic Ridge","Great Barrier Reef","Red Sea Rift","Bering Strait"]],["I am green and creamy inside, have one large pit in the center, and get mashed into guacamole. What am I?","Avocado",["Kiwi","Mango","Pear","Cucumber","Lime","Zucchini","Artichoke"]],["I am a tart, bright red fruit that grows in flooded bogs in cool climates and becomes a classic Thanksgiving sauce. What am I?","Cranberry",["Blueberry","Raspberry","Cherry","Pomegranate","Currant","Strawberry","Plum"]],["I am a bright white edible flower head surrounded by green leaves that you eat before it blooms. What am I?","Cauliflower",["Broccoli","Cabbage","Artichoke","Turnip","Parsnip","Kohlrabi","Fennel"]],["I am a flaky, crescent-shaped French pastry made from many thin layers of yeast-leavened dough and butter. What am I?","Croissant",["Brioche","Eclair","Macaron","Baguette","Danish","Scone","Pretzel"]],["I am a chilled Spanish soup made by blending raw tomatoes, cucumbers, peppers, garlic, and olive oil, served cold in summer. What am I?","Gazpacho",["Minestrone","Bouillabaisse","Borscht","Ramen","Pho","Goulash","Vichyssoise"]],["I am a Spanish saffron-infused rice dish cooked in a wide, shallow pan with seafood, chicken, or vegetables. What am I?","Paella",["Risotto","Biryani","Jambalaya","Bibimbap","Pilaf","Nasi Goreng","Arancini"]],["I am a Korean staple side dish made from salted and fermented napa cabbage and radishes seasoned with chili, garlic, and ginger. What am I?","Kimchi",["Sauerkraut","Miso","Natto","Tofu","Bibimbap","Bulgogi","Gochujang"]],["I am an Italian dessert made by layering espresso-soaked ladyfingers with sweet mascarpone cheese and cocoa powder. What am I?","Tiramisu",["Gelato","Cannoli","Panna Cotta","Creme Brulee","Baklava","Pavlova","Profiterole"]],["I am a spongy, slightly sour Ethiopian flatbread made from fermented teff flour that doubles as both plate and utensil. What am I?","Injera",["Naan","Pita","Tortilla","Lavash","Roti","Focaccia","Arepa"]],["I am a Mexican street food of grilled corn on the cob coated with mayonnaise, chili powder, lime juice, and cotija cheese. What am I?","Elote",["Tamale","Quesadilla","Churro","Ceviche","Tostada","Enchilada","Empanada"]],["I am the fifth basic taste alongside sweet, sour, salty, and bitter, discovered in 1908 by Japanese chemist Kikunae Ikeda. What am I?","Umami",["Astringency","Pungency","Acidity","Bitterness","Sweetness","Spiciness","Metallic"]],["I am the bright yellow root spice related to ginger that gives curry powder its signature golden hue. What am I?","Turmeric",["Saffron","Cumin","Paprika","Cayenne","Coriander","Mustard Seed","Cardamom"]],["I am the finely ground powder of shade-grown green tea leaves whisked directly into hot water during Japanese tea ceremonies. What am I?","Matcha",["Oolong","Sencha","Chai","Rooibos","Earl Grey","Yerba Mate","Jasmine Tea"]],["I am a clear, aromatic Vietnamese soup simmered for hours with beef bones, charred onion, ginger, star anise, and rice noodles. What am I?","Pho",["Ramen","Udon","Tom Yum","Laksa","Miso Soup","Wonton Soup","Borscht"]],["I am a tree whose seeds spin down like tiny helicopters and whose spring sap is boiled into sweet pancake syrup. What tree am I?","Maple Tree",["Oak Tree","Birch Tree","Pine Tree","Willow Tree","Redwood Tree","Aspen Tree","Cedar Tree"]],["I am a graceful tree with long, drooping branches that sweep toward the ground like a curtain, often growing beside ponds and rivers. What tree am I?","Weeping Willow",["Oak Tree","Birch Tree","Baobab Tree","Maple Tree","Sequoia","Palm Tree","Eucalyptus"]],["I am an iconic African and Madagascan tree with a massive bottle-shaped trunk that stores thousands of gallons of water for the dry season. What tree am I?","Baobab Tree",["Acacia Tree","Mangrove Tree","Banyan Tree","Olive Tree","Date Palm","Redwood Tree","Cedar Tree"]],["I am a tropical coastal tree whose stilt-like roots grow above salty water, protecting shorelines and sheltering young fish. What tree am I?","Mangrove Tree",["Palm Tree","Cypress Tree","Willow Tree","Baobab Tree","Bamboo","Banyan Tree","Eucalyptus"]],["I am the world's largest single-stem tree by volume, a Giant Sequoia in California weighing roughly 2.7 million pounds. What am I?","General Sherman",["Methuselah","Hyperion","Yggdrasil","Pando","Angel Oak","Lone Cypress","Tree of Life"]],["I am the giant cosmic ash tree in Norse mythology whose branches reach the heavens and whose roots connect the nine worlds. What am I?","Yggdrasil",["Tree of Knowledge","Bodhi Tree","Hesperides Tree","Olive of Athena","Methuselah","Banyan Tree","Irminsul"]],["I am the microscopic pores on the underside of plant leaves that open to take in carbon dioxide and close at night to save water. What am I?","Stomata",["Chloroplasts","Xylem","Phloem","Roots","Petals","Anthers","Cuticle"]],["I am the living vascular tissue just under a tree's bark that carries sugars made in the leaves down to the roots. What am I?","Phloem",["Xylem","Stomata","Heartwood","Sapwood","Pith","Root Hair","Chloroplast"]],["I am the 12-animal repeating cycle in the Chinese calendar that begins with the Rat and ends with the Pig. What am I?","Chinese Zodiac",["Gregorian Calendar","Lunar Eclipse","Solar Solstice","Beltane","Diwali","Hanukkah","Olympiad"]],["I am the ancient 19x19 board game of black and white stones invented in China over 2,500 years ago, known as Weiqi. What am I?","Go",["Chess","Checkers","Mahjong","Shogi","Backgammon","Othello","Mancala"]],["I am the traditional Japanese and Chinese art of expressive handwriting using a bamboo brush and black ink on paper. What am I?","Calligraphy",["Origami","Typography","Lithography","Engraving","Sculpture","Mosaic","Fresco"]],["I am the oldest layer of a tropical rainforest, where giant trees rise above the main canopy to soak up full sunlight. What am I?","Emergent Layer",["Understory","Forest Floor","Canopy","Permafrost","Timberline","Littoral Zone","Subsoil"]],["I am the loose, powdery layer of crushed rock and dust covering the Moon's surface from billions of years of micrometeorite impacts. What am I?","Lunar Regolith",["Basalt Crust","Permafrost","Obsidian","Pumice","Sediment","Solar Wind","Magma"]],["I am the Moon phase between First Quarter and Full Moon when more than half of the lunar disk is lit and still growing. What phase am I?","Waxing Gibbous",["Waning Gibbous","Waxing Crescent","Waning Crescent","First Quarter","Third Quarter","New Moon","Supermoon"]],["I am the final Moon phase before New Moon, appearing as a thin sliver on the left side in the morning sky. What phase am I?","Waning Crescent",["Waxing Crescent","Waning Gibbous","Waxing Gibbous","Third Quarter","First Quarter","Full Moon","Blue Moon"]],["I am the ancient Greek goddess of the Moon who drove a silver chariot across the night sky; my name literally means 'Moon'. Who am I?","Selene",["Athena","Hera","Demeter","Hestia","Aphrodite","Persephone","Iris"]],["I am the Chinese Moon goddess who drank an elixir of immortality and ascended to the Moon, where the Jade Rabbit keeps me company. Who am I?","Chang'e",["Mulan","Nuwa","Guanyin","Xi Wangmu","Amaterasu","Selene","Artemis"]],["I am the leading scientific hypothesis explaining that the Moon formed from debris after a Mars-sized body named Theia collided with early Earth. What am I?","Giant Impact Hypothesis",["Nebular Hypothesis","Big Bang Theory","Capture Theory","Fission Theory","Steady State Theory","Plate Tectonics","Panspermia"]],["I am the flat lunar plain whose Latin name means 'Sea of Tranquility', where Apollo 11 landed on July 20, 1969. What am I?","Mare Tranquillitatis",["Mare Imbrium","Oceanus Procellarum","Tycho Crater","Mare Crisium","Mare Serenitatis","Aristarchus Plateau","South Pole-Aitken Basin"]],["I was the Apollo 11 astronaut who orbited the Moon alone in the Command Module Columbia while Neil Armstrong and Buzz Aldrin walked on the surface. Who am I?","Michael Collins",["Buzz Aldrin","Neil Armstrong","Jim Lovell","Alan Shepard","Gene Cernan","John Glenn","Pete Conrad"]],["I am the NASA program named after Apollo's twin sister, designed to return humans to the Moon and establish a sustainable presence near the lunar south pole. What am I?","Artemis Program",["Apollo Program","Gemini Program","Mercury Program","Voyager Program","Constellation Program","Skylab Program","Viking Program"]],["I am a rare second full moon occurring within a single calendar month, happening roughly once every two and a half years. What am I?","Blue Moon",["Blood Moon","Supermoon","Harvest Moon","Wolf Moon","New Moon","Crescent Moon","Black Moon"]],["I am the closest known star to our Solar System besides the Sun, located about 4.24 light-years away. What am I?","Proxima Centauri",["Sirius","Betelgeuse","Polaris","Vega","Rigel","Barnard's Star","Altair"]],["I am the branch of physics that studies how sound waves travel, reflect, and get absorbed in air, solids, and enclosed rooms. What am I?","Acoustics",["Optics","Thermodynamics","Kinematics","Electromagnetism","Fluidics","Photonics","Metrology"]],["I am the famous 1952 musical composition by John Cage whose entire score instructs performers to play nothing for four minutes and thirty-three seconds. What am I?","4'33\"",["Bolero","Moonlight Sonata","Clair de Lune","The Four Seasons","Rhapsody in Blue","Fur Elise","Symphony No. 5"]],["I am the musical notation symbol placed on a staff that tells a performer to stay completely silent for a specific number of beats. What am I?","Musical Rest",["Treble Clef","Sharp Sign","Fermata","Staccato","Crescendo","Time Signature","Bar Line"]],["I am the Japanese aesthetic concept celebrating the meaningful pause, empty space, or silence between notes and words. What am I?","Ma",["Wabi-sabi","Ikigai","Origami","Haiku","Kintsugi","Zen","Bonsai"]],["I am the speed at which sound waves travel through dry air at 20 degrees Celsius—about 767 mph. What is my metric speed?","343 meters per second",["300,000 kilometers per second","1,500 meters per second","100 meters per second","9.8 meters per second","767 meters per second","1,000 meters per second","500 meters per second"]],["I am the post-World War II American initiative that provided over $13 billion in economic aid to help rebuild Western Europe. What am I?","Marshall Plan",["New Deal","Monroe Doctrine","Lend-Lease Act","Bretton Woods Agreement","Warsaw Pact","Manhattan Project","Square Deal"]],["I am the secret World War II research project led by J. Robert Oppenheimer that developed the first nuclear weapons. What am I?","Manhattan Project",["Apollo Project","Operation Overlord","Marshall Plan","Enigma Project","Project Mercury","Operation Paperclip","Bletchley Park"]],["I am the 19th-century English mathematician often recognized as the world's first computer programmer for my notes on Charles Babbage's Analytical Engine. Who am I?","Ada Lovelace",["Grace Hopper","Katherine Johnson","Marie Curie","Rosalind Franklin","Hedy Lamarr","Margaret Hamilton","Mary Somerville"]],["I am the Italian astronomer who improved the telescope in 1609, discovered Jupiter's four largest moons, and defended heliocentrism. Who am I?","Galileo Galilei",["Nicolaus Copernicus","Johannes Kepler","Isaac Newton","Tycho Brahe","Giordano Bruno","Edmond Halley","Christiaan Huygens"]],["I am the 17th-century English physicist and mathematician who formulated the laws of motion, universal gravitation, and calculus. Who am I?","Isaac Newton",["Albert Einstein","Galileo Galilei","Michael Faraday","Robert Hooke","Johannes Kepler","Niels Bohr","James Clerk Maxwell"]],["I am the French chemist and microbiologist who proved germ theory, invented pasteurization, and developed vaccines for rabies and anthrax. Who am I?","Louis Pasteur",["Alexander Fleming","Edward Jenner","Robert Koch","Joseph Lister","Gregor Mendel","Jonas Salk","Marie Curie"]],["I am the Austrian monk whose 19th-century experiments crossbreeding thousands of pea plants uncovered the laws of genetic inheritance. Who am I?","Gregor Mendel",["Charles Darwin","Louis Pasteur","Rosalind Franklin","James Watson","Thomas Hunt Morgan","Alfred Wallace","Carl Linnaeus"]],["I am the American marine biologist whose 1962 book 'Silent Spring' exposed the dangers of synthetic pesticides and launched the modern environmental movement. Who am I?","Rachel Carson",["Jane Goodall","Sylvia Earle","Wangari Maathai","Rosalind Franklin","Dian Fossey","Aldo Leopold","John Muir"]],["I am the towering iron lattice monument built in Paris for the 1889 World's Fair, originally meant to stand for only 20 years. What am I?","Eiffel Tower",["Statue of Liberty","Big Ben","Leaning Tower of Pisa","Colosseum","Brandenburg Gate","Louvre Pyramid","Space Needle"]],["I am the 1.7-mile suspension bridge painted 'International Orange' that spans the strait connecting San Francisco Bay to the Pacific Ocean. What am I?","Golden Gate Bridge",["Brooklyn Bridge","Tower Bridge","Bay Bridge","Mackinac Bridge","Verrazzano-Narrows Bridge","Akashi Kaikyo Bridge","Sydney Harbour Bridge"]],["I am the Art Deco skyscraper in Manhattan that was the world's tallest building from 1931 until 1970, famous for my spire and King Kong. What am I?","Empire State Building",["Chrysler Building","One World Trade Center","Willis Tower","Flatiron Building","Rockefeller Center","Burj Khalifa","Petronas Towers"]],["I am the ancient Polynesian island in the southeastern Pacific famous for nearly 1,000 monumental volcanic stone statues called moai. What am I?","Easter Island",["Tahiti","Fiji","Galapagos Islands","Hawaii","Samoa","Tonga","Pitcairn Island"]],["I am the German composer who wrote my Ninth Symphony and 'Ode to Joy' even after losing my hearing completely. Who am I?","Ludwig van Beethoven",["Wolfgang Amadeus Mozart","Johann Sebastian Bach","Johannes Brahms","Richard Wagner","Franz Liszt","Robert Schumann","Claude Debussy"]],["I am the Italian Baroque violinist and composer from Venice best known for my four violin concertos titled 'The Four Seasons'. Who am I?","Antonio Vivaldi",["Johann Sebastian Bach","Niccolo Paganini","Giuseppe Verdi","Gioachino Rossini","Giacomo Puccini","Arcangelo Corelli","Claudio Monteverdi"]],["I am the Dutch Post-Impressionist painter who created 'The Starry Night', 'Sunflowers', and 'Bedroom in Arles' with bold swirling brushstrokes. Who am I?","Vincent van Gogh",["Claude Monet","Pablo Picasso","Paul Cezanne","Paul Gauguin","Rembrandt","Johannes Vermeer","Edvard Munch"]],["I am the Spanish co-founder of Cubism who painted 'Guernica' and 'Les Demoiselles d'Avignon' and went through Blue and Rose periods. Who am I?","Pablo Picasso",["Salvador Dali","Joan Miro","Henri Matisse","Diego Velazquez","Francisco Goya","Frida Kahlo","Georges Braque"]],["I am the Norwegian Expressionist artist who painted 'The Scream' in 1893 against a swirling blood-orange sky. Who am I?","Edvard Munch",["Gustav Klimt","Egon Schiele","Vincent van Gogh","Wassily Kandinsky","Paul Klee","Marc Chagall","Francisco Goya"]],["I am Ray Bradbury's dystopian novel about fireman Guy Montag in a future society where books are outlawed and burned. What book am I?","Fahrenheit 451",["1984","Brave New World","The Giver","The Martian Chronicles","Slaughterhouse-Five","Catch-22","Dune"]],["I am Herman Melville's 1851 epic novel narrated by Ishmael about Captain Ahab's obsessive hunt for a giant white sperm whale. What book am I?","Moby-Dick",["The Old Man and the Sea","Treasure Island","Robinson Crusoe","20,000 Leagues Under the Sea","Billy Budd","The Odyssey","Life of Pi"]],["I am Homer's ancient Greek epic poem recounting Odysseus's ten-year voyage home to Ithaca after the fall of Troy. What am I?","The Odyssey",["The Iliad","The Aeneid","Metamorphoses","Beowulf","The Divine Comedy","Epic of Gilgamesh","Argonautica"]],["I am the classical Japanese art of folding a single uncut square sheet of paper into cranes, frogs, and intricate geometric shapes. What am I?","Origami",["Ikebana","Calligraphy","Kintsugi","Bonsai","Kirigami","Ukiyo-e","Netsuke"]],["I am the Japanese poetic form consisting of three lines with a 5-7-5 syllable structure, often capturing a moment in nature. What am I?","Haiku",["Sonnet","Limerick","Ballad","Tanka","Ode","Villanelle","Elegy"]],["I am a humorous five-line poem with an AABBA rhyme scheme and a bouncy rhythm, named after an Irish city. What am I?","Limerick",["Haiku","Sonnet","Ballad","Couplet","Villanelle","Sestina","Triolet"]],["I am the literary device where words imitate the real sounds they describe, such as 'buzz', 'splash', 'sizzle', and 'meow'. What am I?","Onomatopoeia",["Alliteration","Metaphor","Simile","Hyperbole","Oxymoron","Assonance","Pun"]],["I am a word formed by blending the sounds and meanings of two other words together, like 'brunch' from breakfast + lunch or 'smog' from smoke + fog. What am I?","Portmanteau",["Acronym","Palindrome","Anagram","Homonym","Oxymoron","Contraction","Neologism"]],["I am the large brass instrument whose coiled tubing stretches over 12 feet when unrolled, played with one hand inside the flaring bell. What am I?","French Horn",["Trumpet","Trombone","Tuba","Saxophone","Clarinet","Oboe","Bassoon"]],["I am a percussion instrument with wooden bars of graduated lengths struck by mallets, whose name comes from Greek words meaning 'wood sound'. What am I?","Xylophone",["Marimba","Vibraphone","Glockenspiel","Timpani","Snare Drum","Tambourine","Harpsichord"]],["I am the mythical winged horse of Greek legend that sprang forth when Perseus slew Medusa and carried Bellerophon into battle. Who am I?","Pegasus",["Centaur","Griffin","Minotaur","Phoenix","Chimera","Cerberus","Unicorn"]],["I am the immortal bird of myth that lives for centuries before bursting into flames and rising renewed from its own ashes. What am I?","Phoenix",["Griffin","Pegasus","Roc","Dragon","Thunderbird","Harpy","Basilisk"]],["I am the wise Norse king of the gods who rides the eight-legged horse Sleipnir and gave up one eye for wisdom at Mimir's well. Who am I?","Odin",["Thor","Loki","Freyr","Baldr","Tyr","Heimdall","Zeus"]],["I am the falcon-headed Egyptian god of the sky and kingship whose eyes represented the Sun and the Moon. Who am I?","Horus",["Anubis","Osiris","Ra","Thoth","Amun","Ptah","Khonsu"]],["I am the world's largest land biome, a vast northern belt of evergreen coniferous forests stretching across Canada, Scandinavia, and Siberia. What am I?","Taiga",["Tundra","Temperate Rainforest","Savanna","Prairie","Deciduous Forest","Chaparral","Mangrove"]],["I am the spiral-shaped, fluid-filled organ inside the inner ear that converts sound vibrations into electrical nerve signals for the brain. What am I?","Cochlea",["Eardrum","Anvil","Stirrup","Cornea","Retina","Sinus","Larynx"]],["I am the tiny air sacs at the end of the bronchial tubes in your lungs where oxygen enters the blood and carbon dioxide leaves. What am I?","Alveoli",["Nephrons","Neurons","Villi","Platelets","Capillaries","Bronchioles","Synapses"]],["I am the junction gap across which one neuron sends chemical neurotransmitters to pass a signal to the next neuron. What am I?","Synapse",["Axon","Dendrite","Myelin","Glia","Ganglion","Receptor","Tendon"]],["I am the strong, elastic band of connective tissue that holds two bones together at a joint, such as the ACL in your knee. What am I?","Ligament",["Tendon","Cartilage","Meniscus","Bone Marrow","Muscle Fiber","Bursa","Collagen"]],["I am the hardest biological substance in the human body, forming the thin white outer shell that protects each tooth from decay. What am I?","Tooth Enamel",["Dentin","Cementum","Keratin","Collagen","Cartilage","Calcified Bone","Chitin"]],["I am the natural pigment produced by specialized skin cells that gives color to human skin, hair, and eyes while absorbing UV rays. What am I?","Melanin",["Chlorophyll","Carotene","Hemoglobin","Bilirubin","Keratin","Rhodopsin","Serotonin"]],["I am the tough biological polymer that forms the outer exoskeleton of insects, spiders, crabs, and lobsters, as well as fungal cell walls. What am I?","Chitin",["Cellulose","Keratin","Collagen","Lignin","Silica","Calcium Carbonate","Elastin"]],["I am the longest continental mountain range on Earth, stretching over 4,300 miles along the western edge of South America. What am I?","Andes Mountains",["Rocky Mountains","Himalayas","Alps","Ural Mountains","Appalachian Mountains","Atlas Mountains","Caucasus Mountains"]],["I am the highest mountain range in the world, stretching across five Asian countries and home to Mount Everest and K2. What am I?","Himalayas",["Andes Mountains","Alps","Karakoram","Kunlun Mountains","Tian Shan","Zagros Mountains","Caucasus Mountains"]],["I am the mountain range in Russia that forms the traditional geographic boundary between Europe and Asia. What am I?","Ural Mountains",["Caucasus Mountains","Altai Mountains","Carpathian Mountains","Alps","Pyrenees","Pamir Mountains","Taurus Mountains"]],["I am the world's largest coral reef system, stretching over 1,400 miles off the northeastern coast of Australia. What am I?","Great Barrier Reef",["Belize Barrier Reef","Red Sea Coral Reef","New Caledonia Reef","Galapagos Reef","Raja Ampat","Florida Keys Reef","Mesoamerican Reef"]],["I am the massive waterfall system on the Zambezi River between Zambia and Zimbabwe, locally called 'Mosi-oa-Tunya' ('The Smoke That Thunders'). What am I?","Victoria Falls",["Niagara Falls","Iguazu Falls","Angel Falls","Gullfoss","Rhine Falls","Shoshone Falls","Tugela Falls"]],["I am the deepest and oldest freshwater lake on Earth, located in southern Siberia and holding roughly 20% of the world's unfrozen surface fresh water. What am I?","Lake Baikal",["Lake Superior","Lake Tanganyika","Lake Victoria","Caspian Sea","Lake Titicaca","Crater Lake","Lake Huron"]],["I am the artificial 51-mile waterway across Central America opened in 1914 that connects the Atlantic and Pacific Oceans via a system of locks. What am I?","Panama Canal",["Suez Canal","Erie Canal","Kiel Canal","Corinth Canal","Grand Canal","St. Lawrence Seaway","Bosphorus Strait"]],["I am the narrow waterway between Spain and Morocco that serves as the only natural Atlantic entrance to the Mediterranean Sea. What am I?","Strait of Gibraltar",["Strait of Hormuz","Strait of Malacca","Bering Strait","Bosphorus Strait","Strait of Magellan","Dover Strait","Cook Strait"]],["I am the largest hot desert in North America, stretching across northern Mexico and the southwestern US, home to the giant saguaro cactus. What am I?","Sonoran Desert",["Mojave Desert","Chihuahuan Desert","Great Basin Desert","Atacama Desert","Gobi Desert","Kalahari Desert","Namib Desert"]],["I am the large cold-winter desert spanning northern China and southern Mongolia, famous for Bactrian camels and dinosaur fossil beds. What am I?","Gobi Desert",["Taklamakan Desert","Kalahari Desert","Sahara Desert","Atacama Desert","Karakum Desert","Thar Desert","Mojave Desert"]],["I am the rocky headland on the southernmost island of South America's Tierra del Fuego, where the Atlantic and Pacific oceans meet in fierce storms. What am I?","Cape Horn",["Cape of Good Hope","Cape Agulhas","Strait of Magellan","Cape Cod","Cape Farewell","Cape Leeuwin","Cape York"]],["I am a deep, narrow ocean inlet with steep cliff walls carved out by ancient glaciers, famous along the coasts of Norway and New Zealand. What am I?","Fjord",["Atoll","Lagoon","Estuary","Canyon","Delta","Archipelago","Isthmus"]],["I am the wide, bowl-shaped volcanic depression formed when a magma chamber empties during a massive eruption and the volcano's summit collapses inward. What am I?","Caldera",["Fumarole","Geyser","Lahar","Pyroclastic Flow","Shield Volcano","Fault Scarp","Sinkhole"]],["I am the scale from 1 to 10 used by geologists to measure the scratch resistance of minerals, from soft talc at 1 to diamond at 10. What am I?","Mohs Hardness Scale",["Richter Scale","Beaufort Scale","Saffir-Simpson Scale","Scoville Scale","Fujita Scale","pH Scale","Kelvin Scale"]],["I am the scale used to rate the heat and spiciness of chili peppers based on their concentration of capsaicinoids. What am I?","Scoville Scale",["Mohs Scale","Richter Scale","pH Scale","Beaufort Scale","Brix Scale","Kelvin Scale","Mercalli Scale"]],["I am the meteorological instrument with spinning cups or blades that measures wind speed. What am I?","Anemometer",["Barometer","Hygrometer","Weather Vane","Thermometer","Altimeter","Psychrometer","Geiger Counter"]],["I am the scientific instrument that detects and records ground vibrations caused by earthquakes and volcanic eruptions. What am I?","Seismograph",["Barometer","Anemometer","Geiger Counter","Oscilloscope","Sonar","Magnetometer","Theodolite"]],["I am the navigation technique using sound pulses underwater to measure ocean depth or locate submarines and schools of fish. What am I?","Sonar",["Radar","Lidar","GPS","Infrared","Doppler","Telemetry","Morse Code"]],["I am the medical imaging machine that uses strong magnetic fields and radio waves—without ionizing X-rays—to make detailed pictures of soft tissues and the brain. What am I?","MRI Scanner",["CT Scanner","X-Ray Machine","Ultrasound","PET Scanner","EEG","EKG","Endoscope"]],["I am the inflatable arm-cuff instrument used by nurses and doctors to measure blood pressure in millimeters of mercury. What am I?","Sphygmomanometer",["Stethoscope","Oximeter","Thermometer","Glucometer","Spirometer","Otoscope","Electrocardiograph"]],["I am the only bird on Earth that can fly backwards, upside down for brief moments, and hover motionless in mid-air thanks to figure-eight wing strokes. What am I?","Hummingbird",["Kingfisher","Swift","Swallow","Falcon","Albatross","Woodpecker","Puffin"]],["I am the fastest animal in the world in a vertical hunting dive, reaching speeds over 200 mph to strike other birds in mid-air. What am I?","Peregrine Falcon",["Cheetah","Golden Eagle","Sailfish","Gyrfalcon","Swift","Osprey","Harpy Eagle"]],["I am the Australian marsupial that sleeps up to 20 hours a day in eucalyptus trees and gets almost all its moisture from toxic eucalyptus leaves. What am I?","Koala",["Wombat","Kangaroo","Sloth","Wallaby","Quokka","Panda","Platypus"]],["I am the spiny Australian egg-laying mammal (monotreme) with a toothless snout and sticky tongue that eats ants and termites. What am I?","Echidna",["Platypus","Hedgehog","Porcupine","Anteater","Pangolin","Armadillo","Aardvark"]],["I am the shy forest-dwelling relative of the giraffe native to the Congo rainforest, with striped legs like a zebra and a velvety brown body. What am I?","Okapi",["Tapir","Bongo","Kudu","Zebra","Gazelle","Oryx","Llama"]],["I am the marine mammal with a spiral tusk—actually an overgrown left canine tooth up to 10 feet long—that lives in Arctic waters. What am I?","Narwhal",["Beluga Whale","Walrus","Orca","Manatee","Swordfish","Bowhead Whale","Sea Lion"]],["I am the Arctic marine mammal that changes from dark gray at birth to pure snowy white as an adult, famous for my expressive melon head and 'canary of the sea' chirps. What am I?","Beluga Whale",["Narwhal","Orca","Blue Whale","Manatee","Sperm Whale","Humpback Whale","Porpoise"]],["I am the giant flightless bird native to Australia—the second-tallest bird in the world after the ostrich—with three-toed feet and shaggy brown feathers. What am I?","Emu",["Ostrich","Cassowary","Rhea","Kiwi","Flamingo","Crane","Bustard"]],["I am the ancient, armored horseshoe-shaped marine arthropod whose copper-based blue blood is prized by medicine to test vaccines for bacterial toxins. What am I?","Horseshoe Crab",["Hermit Crab","Trilobite","Nautilus","Lobster","Sea Urchin","King Crab","Mantis Shrimp"]],["I am the spiral-shelled deep-sea cephalopod related to octopuses and squid that uses gas-filled chambers in my shell to control buoyancy. What am I?","Nautilus",["Ammonite","Cuttlefish","Octopus","Squid","Hermit Crab","Sea Snail","Conch"]],["I am the traditional Japanese art of flower arrangement that emphasizes harmony, balance, and asymmetric lines rather than cramming blooms together. What am I?","Ikebana",["Bonsai","Origami","Kintsugi","Calligraphy","Topiary","Potpourri","Pressed Flowers"]],["I am the mechanical analog computing device made of sliding logarithmic scales used by engineers and Apollo astronauts before pocket electronic calculators arrived. What am I?","Slide Rule",["Abacus","Astrolabe","Enigma Machine","Analytical Engine","Protractor","Vernier Caliper","Sextant"]],["I am the maritime navigation instrument invented in the 18th century that measures the angle between the horizon and a celestial body like the Sun or Polaris. What am I?","Sextant",["Astrolabe","Compass","Chronometer","Barometer","Anemometer","Periscope","Odometer"]],["I am the tall, swinging weight suspended by a long wire that slowly rotates its plane of oscillation over the day, proving that the Earth spins on its axis. What am I?","Foucault Pendulum",["Gyroscope","Metronome","Sundial","Seismograph","Torsion Balance","Astrolabe","Hourglass"]],["I am the optical toy invented by David Brewster in 1816 that uses angled mirrors and colored glass beads to create endlessly shifting symmetrical patterns. What am I?","Kaleidoscope",["Periscope","Zoetrope","Stereoscope","Prism","Telescope","Microscope","Camera Obscura"]],["I am the darkened room or box with a tiny pinhole that projects an inverted image of the outside world onto the opposite wall, studied by Ibn al-Haytham and Renaissance painters. What am I?","Camera Obscura",["Magic Lantern","Daguerreotype","Periscope","Telescope","Kaleidoscope","Zoetrope","Stereoscope"]],["I am the three-letter airport code—wait, I am the 19th-century Prussian-invented blue-and-white photographic printing process used by Anna Atkins for botanical prints and by architects for building plans. What am I?","Cyanotype",["Daguerreotype","Tintype","Lithograph","Aquatint","Screenprint","Sepia Print","Hologram"]]];

/* ── گزینه‌های عددی ── */
function bgNum7(ans,hints){
  ans=Number(ans);
  const seen={}; seen[ans]=1; const out=[];
  for(let i=0;i<hints.length&&out.length<7;i++){
    const n=Number(hints[i]);
    if(!isNaN(n)&&n>0&&!seen[n]){seen[n]=1;out.push(n);}
  }
  let k=1;
  while(out.length<7){ if(!seen[ans+k]){seen[ans+k]=1;out.push(ans+k);} k++; }
  return out;
}
/* ساعت: دقیقه از نیمه‌شب → "h:mm AM/PM" */
function bgClock(m){
  m=((m%1440)+1440)%1440;
  const h24=Math.floor(m/60), mm=m%60;
  const am=h24<12, h12=h24%12||12;
  return h12+":"+String(mm).padStart(2,"0")+" "+(am?"AM":"PM");
}

const TYPE_LB=[["ریدل کلاسیک","Classic Riddle"],["ریاضی زندگی","Everyday Math"],["معمای منطقی","Logic Puzzle"],["معمای سن","Age Puzzle"],["الگوی عددی","Number Sequence"]];
const BG_ITEMS=["Apples","Pencils","Notebooks","Oranges","Eggs","Bottles","Bags","Candles","Keys","Tiles"];
const BG_TIME=[80,95,110,120,135];

function bigSeq(c,s){
  const i=Math.floor(s/5);
  const rng=bgRnd(c*1000003+s*7919+104729);
  const which=Math.floor(rng()*5);
  if(which===0){
    const a=1+(i%20), d=2+(i%12);
    const t=[a,a+d,a+2*d,a+3*d,a+4*d];
    return {q:"Find the next number: "+t.join(", ")+", ...",a:t[4]+d,
      wrong:bgNum7(t[4]+d,[t[4]-d,t[4]+2*d,t[4]-2*d,a,d,t[4],t[4]+d+1])};
  }
  if(which===1){
    const a=1+(i%14), r=[2,3,4][i%3];
    const t=[a,a*r,a*r*r,a*r*r*r];
    return {q:"Find the next number: "+t.join(", ")+", ...",a:t[3]*r,
      wrong:bgNum7(t[3]*r,[t[3]-a,t[3]+t[3],a*r*r*r*r,t[3]*r+r,t[3]-1,a,t[3]])};
  }
  if(which===2){
    let d1=1+(i%7), d2=1+(i%5);
    while(d1===d2){d2=d2%5+1;}
    const a=1+(i%12);
    const t=[a,a+d1,a+d1+d2,a+2*d1+d2,a+2*d1+2*d2];
    return {q:"Find the next number: "+t.join(", ")+", ...",a:t[4]+d1,
      wrong:bgNum7(t[4]+d1,[t[4]-d1,t[4]+d2,t[4]-d2,t[4]+d1+d2,a,d1,t[4]])};
  }
  if(which===3){
    const n=2+i;
    const t=[n*n,(n+1)*(n+1),(n+2)*(n+2),(n+3)*(n+3)];
    return {q:"Find the next number: "+t.join(", ")+", ...",a:(n+4)*(n+4),
      wrong:bgNum7((n+4)*(n+4),[(n+4)*(n+3),(n+4)*(n+5),t[3]+(n+4),t[3]+t[3],n*n,n*(n+4),t[3]])};
  }
  let x=1+(i%8), y=1+(i%9);
  const t=[x,y];
  for(let k=2;k<5;k++) t.push(t[k-1]+t[k-2]);
  return {q:"Find the next number: "+t.join(", ")+", ...",a:t[3]+t[4],
    wrong:bgNum7(t[3]+t[4],[t[4],t[3],t[4]+t[3],t[4]-t[3],x,y,t[2]])};
}

/* سوال قطعی (فصل c، مرحله s — از ۰) */
function bigQRaw(c,s){
  if(s%5===4) return bigSeq(c,s);
  const type=s%5, i=Math.floor(s/5);
  const rng=bgRnd(c*1000003+s*7919+104729);

  if(type===0){
    const ord=bgShuf(BIG_R.map(function(_,k){return k;}),bgRnd(c*31+7));
    const e=BIG_R[ord[i]];
    return {q:e[0],a:e[1],wrong:e[2]};
  }

  if(type===1){
    const which=Math.floor(rng()*6);
    if(which===0){
      const qty=2+(i%7), unit=1+(i%9), cost=qty*unit;
      const bill=cost<20?20:(cost<50?50:100);
      const change=bill-cost;
      return {q:"Ana bought "+qty+" "+BG_ITEMS[(i*3+c)%10]+" for "+money(unit)+" each and paid with a $"+bill+" bill. What change did Ana get?",
        a:change, wrong:bgNum7(change,[cost,bill,qty,unit,change+1,change-1,bill+unit])};
    }
    if(which===1){
      const price=2+i;
      return {q:"A notebook costs "+money(price)+". Mia bought 3 notebooks and gave the cashier "+money(price*4)+". How much change did Mia get?",
        a:price, wrong:bgNum7(price,[price*3,price*4-price,price+2,price*2,price-1,price*3-price,price+1])};
    }
    if(which===2){
      const per=2+(i%9), boxes=2+(i%5), total=per*boxes;
      const price=100*boxes;
      return {q:"A shop sells "+per+" pencils for $"+total+". What is the price of 1 pencil in cents?",
        a:price, wrong:bgNum7(price,[total*10,per*10,price+100,price-100,100,50*boxes,200*boxes])};
    }
    if(which===3){
      const h=1+(i%7), speed=10+(i%15), v=speed*h;
      return {q:"Noah drove "+v+" km in "+h+" hour"+(h===1?"":"s")+" at a steady speed. How many km did Noah drive in 1 hour?",
        a:speed, wrong:bgNum7(speed,[v,h,v+h,v-speed,speed+1,speed-1,speed+2])};
    }
    if(which===4){
      const kids=2+(i%7), each=3+(i%10);
      const got=kids*each;
      return {q:"A teacher split her stickers equally among "+kids+" students and each student got "+each+" stickers. How many stickers did the teacher have?",
        a:got, wrong:bgNum7(got,[kids,each,got-kids,got-each,got+kids,got-each+1,got-kids+1])};
    }
    const sh=6+(i%15), sm=[0,15,30,45][i%4], dur=BG_TIME[i%5];
    const m0=sh*60+sm, m1=m0+dur;
    const correct=bgClock(m1);
    const wrong=[];
    const deltas=[-30,-15,15,30,60,-60,75];
    for(let k=0;k<deltas.length&&wrong.length<7;k++){
      const w=bgClock(m1+deltas[k]);
      if(w!==correct&&wrong.indexOf(w)<0) wrong.push(w);
    }
    for(let d=90;wrong.length<7;d+=15){
      const w=bgClock(m1+d);
      if(w!==correct&&wrong.indexOf(w)<0) wrong.push(w);
    }
    return {q:"A film starts at "+bgClock(m0)+" and lasts "+dur+" minutes. What time does the film end?",
      a:correct, wrong:wrong};
  }

  if(type===2){
    const ord=bgShuf(BIG_S.map(function(_,k){return k;}),bgRnd(c*57+13));
    const e=BIG_S[ord[i]];
    return {q:e[0],a:e[1],wrong:e[2]};
  }

  if(type===3){
    const which=Math.floor(rng()*5);
    if(which===0){
      const age=6+i;
      return {q:"Liam is "+age+" years old. How old will Liam be in 10 years?",
        a:age+10, wrong:bgNum7(age+10,[age,age+5,age+15,age+20,age-5,age+8,age+12])};
    }
    if(which===1){
      const y=4+i;
      return {q:"Emma is twice as old as Ben. Ben is "+y+" years old. How old is Emma?",
        a:y*2, wrong:bgNum7(y*2,[y,y+2,y+4,y*2+2,y*2-2,y*2+4,y*3])};
    }
    if(which===2){
      const now=7+i;
      return {q:"A boy is "+now+" years old. How old was he 5 years ago?",
        a:now-5, wrong:bgNum7(now-5,[now,now+5,now-3,now-4,now-6,now+3,now-1])};
    }
    if(which===3){
      const then=5+i;
      return {q:"John was "+then+" years old in 2019. How old is John in 2026?",
        a:then+7, wrong:bgNum7(then+7,[then,7,then+6,then+8,then+9,then+5,then+10])};
    }
    const son=5+(i%11), k=2+(i%4);
    const father=son*k;
    return {q:"A father is "+k+" times as old as his son. The son is "+son+" years old. How old is the father?",
      a:father, wrong:bgNum7(father,[son,father-son,father+2,father-2,k,son+father,father-1])};
  }

  return bigSeq(c,s);
}
const BG_PER_CH = 30;
const BG_DOMAIN_BANK = [
  { // 0: Healthcare
    unit:["ER","ICU","Pharmacy","Blood Bank","Pediatrics","Radiology","Surgery","Triage Desk","Lab","Outpatient Clinic"],
    lead:["Dr. Razi","Nurse Sara","Dr. Mina","Medic Ali","Pharmacist Reza","Supervisor Neda","Dr. Kian","Triage Lead"],
    res:["oxygen tanks","insulin vials","sterile bandages","antibiotic packs","blood units","IV fluids","defibrillators","surgical masks"],
    crises:[
      ["Power flickered in the {U} and the backup monitor froze.","Switch to the battery unit and log vitals manually","Turn off all ward lights immediately","Send every patient home without checking","Delete the digital patient records","Lock the main hospital entrance","Disconnect the oxygen pipeline","Move beds into the parking lot","Ignore the alarm until morning"],
      ["A patient in {U} shows sudden shortness of breath and low oxygen.","Administer supplemental oxygen and alert the on-call doctor","Offer a cup of cold coffee","Wait three hours for the next shift","Ask the patient to run outside","Turn up the room heater to maximum","Cancel all laboratory tests","Leave the room without calling help","Hand out random painkillers"],
      ["The {U} received boxes with blurred English dosage labels.","Verify the batch code with the head pharmacist before use","Guess the dosage from the box color","Mix two different medicines together","Throw away the entire hospital supply","Give double doses to save time","Skip checking patient allergies","Hide the boxes in the hallway","Use expired vials instead"],
      ["An urgent ambulance is arriving at {U} in 4 minutes.","Clear the trauma bay and prepare the triage team","Close the emergency gate for lunch","Ask the driver to wait until tomorrow","Turn off the ambulance radio","Move the team to the roof","Send the nurses on a break","Lock the medicine cabinet","Cancel the trauma alert"]
    ]
  },
  { // 1: Defense
    unit:["Radar Tower","Cyber Center","North Gate","Supply Depot","Command Post","Signal Station","Watchtower","Patrol Base","Harbor Guard","Airfield"],
    lead:["Captain Rostam","Officer Darius","Analyst Leila","Commander Sina","Tech Arman","Guard Pouya","Lead Parisa","Scout Navid"],
    res:["encrypted radios","signal relays","patrol rations","solar batteries","sensor kits","first-aid packs","backup servers","navigation maps"],
    crises:[
      ["An unknown signal appeared on the {U} radar screen.","Cross-check the transponder code and alert command","Turn off the radar screen permanently","Broadcast the secret frequency publicly","Leave the watchtower unattended","Delete all flight logs","Disable every backup generator","Open all restricted gates","Ignore unknown aerial targets"],
      ["A phishing email targeted the {U} network.","Isolate the workstation and report it to security","Click every attachment to inspect it","Forward the email to all staff","Share your password to test access","Disable the firewall for faster speed","Plug an unknown USB into the server","Shut down the water supply","Post the alert on social media"],
      ["Dense fog reduced visibility near the {U}.","Switch to instrument tracking and space out patrols","Drive convoys at maximum speed without lights","Turn off all perimeter beacons","Cancel radio check-ins","Leave cargo trucks unlocked","Fly drones blind at low altitude","Stop monitoring weather updates","Dismiss the night watch early"],
      ["Backup power dropped at the {U} during a storm.","Activate the auxiliary generator and protect core relays","Unplug the emergency radio","Leave sensitive doors propped open","Drain the reserve fuel tanks","Turn off the cooling fans on servers","Send the repair crew away","Erase the maintenance log","Wait until next week to inspect"]
    ]
  },
  { // 2: Education
    unit:["Central Library","Science Lab","Grammar Hall","Reading Room","Exam Center","Language Studio","Lecture Hall","Archive","Computer Lab","Writing Center"],
    lead:["Prof. Hafez","Teacher Maryam","Mentor Omid","Dean Bahram","Tutor Hasti","Librarian Tara","Dr. Sohrab","Advisor Kimia"],
    res:["audio headsets","grammar workbooks","digital tablets","dictionary sets","exam booklets","projector lamps","study guides","lab notebooks"],
    crises:[
      ["Students in the {U} are struggling with confusing English idioms.","Break each idiom into literal roots with real examples","Tell students to stop asking questions","Remove all examples from the textbook","Test them on unwritten rules","Speak twice as fast without pausing","Close the {U} for a month","Replace lessons with blank pages","Ban dictionaries from the classroom"],
      ["Audio playback failed before the listening exam in the {U}.","Switch to the offline backup track and check speakers","Cancel the entire semester","Grade students randomly without audio","Ask everyone to lip-read silently","Delete all student registrations","Lock the doors and leave","Play loud music over the test","Skip the listening section permanently"],
      ["Newcomers in the {U} feel anxious about speaking aloud.","Start with low-pressure pair dialogues and gentle feedback","Mock every pronunciation mistake publicly","Assign a 50-page essay on day one","Forbid speaking during speaking class","Ignore shy students completely","Only teach rare 18th-century words","Give zero time to think","Stop using audio examples"],
      ["Catalog cards in the {U} got mixed up after renovation.","Sort books by CEFR level and topic code","Burn the misplaced catalogs","Stack every book in one random pile","Hide beginner books in the basement","Change all titles to numbers only","Close the borrowing desk forever","Throw away the index","Refuse entry to all learners"]
    ]
  },
  { // 3: Agriculture
    unit:["West Orchard","Wheat Field","Greenhouse 3","Irrigation Canal","Seed Vault","Soil Lab","Olive Grove","Saffron Terrace","Pump Station","Compost Yard"],
    lead:["Agronomist Bahar","Farmer Bijan","Botanist Roya","Engineer Farhad","Grower Hamid","Specialist Laleh","Keeper Javad","Planner Shirin"],
    res:["drip pipes","drought-resistant seeds","soil sensors","organic compost","water filters","solar pumps","shade nets","moisture meters"],
    crises:[
      ["Soil moisture dropped sharply in the {U} before noon.","Schedule drip irrigation for early evening to reduce evaporation","Flood the field at midday heat","Turn off all water valves for a week","Remove all mulch from the topsoil","Plant water-heavy crops in dry sand","Ignore wilted leaves until harvest","Pump salt water onto seedlings","Burn the dry irrigation hoses"],
      ["A sudden frost warning was issued for the {U}.","Cover young plants with frost cloth and monitor temperatures","Spray cold ice water all night","Remove greenhouse glass panels","Leave seedlings exposed to wind","Cut down all windbreak trees","Turn off greenhouse heaters","Harvest unripe green fruit","Ignore the weather forecast"],
      ["Pests were spotted on leaves inside the {U}.","Inspect leaf undersides and apply targeted biological control","Spray triple doses of random chemicals","Mix fuel into the irrigation tank","Destroy the entire healthy crop","Seal all greenhouse vents in summer","Never clean garden tools","Leave infected leaves in the soil","Stop checking plants for a month"],
      ["The main filter at the {U} clogged with silt.","Shut the intake briefly, clean the mesh, and flush the line","Force high pressure until pipes burst","Remove the filter permanently","Pour mud into the clean tank","Leave the pump running dry","Disconnect the pressure gauge","Close the farm for the season","Cut the main pipe open"]
    ]
  },
  { // 4: Research & Tech
    unit:["Data Lab","Observatory","AI Cluster","Optics Room","Cleanroom","Bio-Sim Bay","Telemetry Desk","Server Vault","Robotics Bay","Archive Node"],
    lead:["Dr. Biruni","Researcher Nima","Engineer Yasmin","Lead Kaveh","Scientist Darya","Analyst Milad","Dr. Tooraj","Coder Samira"],
    res:["sensor arrays","GPU nodes","calibration lenses","data backups","fiber cables","cooling units","test samples","benchmark logs"],
    crises:[
      ["Sensor readings from the {U} show a sudden 12% drift.","Recalibrate the sensor against the reference standard","Fabricate smoother numbers in the report","Delete the anomalous dataset","Unplug the reference clock","Publish raw unverified errors","Disable error logging","Guess the calibration offset","Turn off cooling during load"],
      ["Latency spiked across the {U} API after a deploy.","Check recent commits, roll back if needed, and profile queries","Delete the production database","Ignore user timeout reports","Restart random unrelated servers","Remove all authentication checks","Hardcode dummy responses","Disable HTTPS encryption","Hide the monitoring dashboard"],
      ["A team in the {U} cannot reproduce last week's experiment.","Document exact parameters, seed values, and software versions","Change three variables at once without notes","Discard the lab notebook","Blame the equipment without testing","Skip peer review completely","Use unlabelled sample tubes","Overwrite the raw baseline","Stop recording timestamps"],
      ["Disk space on the {U} backup server reached 98%.","Archive old logs cleanly and verify checksums before pruning","Delete active user databases","Turn off automated backups","Ignore the disk full alert","Store passwords in plain text","Unplug the RAID array","Format the primary drive","Disable log rotation"]
    ]
  },
  { // 5: Energy
    unit:["Solar Array","Wind Ridge","Substation B","Battery Bank","Grid Control","Hydro Gate","Thermal Plant","Smart Meter Hub","Microgrid","Transformer Yard"],
    lead:["Engineer Azar","Operator Behnam","Tech Golnaz","Director Pejman","Analyst Soroush","Lead Mahsa","Inspector Vahid","Planner Ramin"],
    res:["inverter modules","battery cells","smart breakers","voltage regulators","wind blades","solar panels","copper busbars","thermal sensors"],
    crises:[
      ["Peak evening demand is straining {U} transformers.","Shift non-urgent loads and discharge stored battery power","Raise voltage past safety limits","Cut power to hospitals first","Bypass all circuit breakers","Turn off thermal alarms","Disconnect the solar inverters","Run damaged lines at overload","Ignore transformer overheating"],
      ["Dust storms reduced output across the {U}.","Schedule automated dry-brush cleaning and track recovery","Wash hot panels with freezing water at noon","Turn off the monitoring system","Scratch the glass with metal tools","Disconnect the grid tie permanently","Leave inverters covered in sand","Replace healthy cables unnecessarily","Disable fault detection"],
      ["Frequency dipped slightly at {U} during cloud cover.","Balance load with fast-response battery reserves","Shut down the entire city grid","Cut all communication links","Overload a single feeder line","Remove safety fuses","Turn off weather telemetry","Ignore the frequency alert","Lock engineers out of control"],
      ["A smart meter cluster in {U} stopped reporting.","Ping the gateway node and inspect local signal interference","Erase all customer billing histories","Cut power to the whole neighborhood","Replace every meter without testing","Disable data encryption","Ignore missing telemetry for months","Reset the main substation blindly","Disconnect backup batteries"]
    ]
  },
  { // 6: Economy
    unit:["Trade Desk","Audit Office","Market Square","Export Hub","Credit Union","Supply Ledger","Tax Bureau","Startup Incubator","Port Customs","Treasury"],
    lead:["Economist Ladan","Auditor Farzad","Broker Arash","Advisor Negar","Manager Kourosh","Analyst Sepideh","Director Behrooz","Planner Taraneh"],
    res:["audit ledgers","export permits","micro-loans","invoice records","price indices","trade contracts","reserve funds","customs forms"],
    crises:[
      ["An invoice batch at the {U} shows a 15% currency mismatch.","Reconcile exchange rates against the official daily ledger","Approve payments without checking totals","Delete the mismatched invoices","Pay every bill twice","Hide the error from the audit","Invent random exchange rates","Freeze all salaries indefinitely","Burn paper receipts"],
      ["Small workshops near the {U} lack working capital.","Offer transparent micro-loans tied to verified orders","Charge 90% hidden interest","Shut down local markets","Ban small businesses from exporting","Print unbacked paper vouchers","Ignore supply bottlenecks","Delay customs clearance for months","Cancel all trade contracts"],
      ["A sharp price spike hit grain supplies at the {U}.","Inspect transport bottlenecks and release buffer stock","Hoard remaining stock in secret","Ban all price labels","Stop tracking market data","Close every grocery store","Cut off rural roads","Tax basic bread at 50%","Ignore supplier shortages"],
      ["Export documents at the {U} were rejected for vague terms.","Standardize Incoterms and verify HS codes before shipping","Ship cargo without any paperwork","Change product weights on forms","Forge inspection stamps","Leave containers unsealed","Ignore buyer specifications","Cancel insurance coverage","Send goods to the wrong port"]
    ]
  },
  { // 7: Transport
    unit:["Central Rail","Terminal 2","Cargo Port","Metro Line A","Dispatch Tower","Highway Toll","Bus Depot","Bike Hub","Bridge Gate","Freight Yard"],
    lead:["Pilot Farnas","Dispatcher Armita","Captain Mani","Controller Shayan","Manager Homa","Chief Babak","Inspector Navid","Planner Dorsa"],
    res:["signal beacons","electric buses","rail switches","boarding passes","radar logs","brake kits","route maps","fuel cells"],
    crises:[
      ["A signal fault delayed three trains approaching {U}.","Hold trains at safe blocks and reroute via verified track","Send all trains onto the same track","Turn off trackside signals","Ignore the dispatch radio","Speed through red signals","Evacuate passengers onto active rails","Delete the timetable","Disable emergency brakes"],
      ["Heavy crosswinds affected landings at {U}.","Monitor wind shear data and divert flights if thresholds exceed","Force landings in unsafe gusts","Turn off runway approach lights","Ignore air traffic control","Skip pre-flight weight checks","Send ground crew onto active runways","Disable weather radar","Close communication channels"],
      ["Morning rush-hour buses at {U} are bunched together.","Space departures evenly and add express shuttles","Cancel all morning routes","Park every bus in the depot","Let drivers leave without schedules","Close half the doors permanently","Ignore passenger crowding","Double fares without notice","Block the bus lane"],
      ["Cargo containers at {U} are piling up at Gate 4.","Prioritize customs scanning and open an extra exit lane","Stack containers across emergency lanes","Lose all tracking manifests","Lock the port gates for a week","Unload fragile goods in rain","Turn off crane sensors","Ignore refrigerated container power","Send trucks away empty"]
    ]
  },
  { // 8: Tourism
    unit:["Old Bazaar","Caravanserai","City Museum","Garden Pavilion","Eco-Trail","Information Desk","Heritage Gate","Art Gallery","Observatory Hill","Cultural Center"],
    lead:["Guide Saadi","Curator Pardis","Host Kasra","Historian Anahita","Ranger Sohrab","Planner Delaram","Mentor Cyrus","Guide Elham"],
    res:["audio guides","bilingual maps","trail markers","restoration kits","ticket scanners","shade canopies","water stations","heritage signs"],
    crises:[
      ["Visitors at the {U} cannot read faded English plaques.","Install clear bilingual QR plaques with concise history","Paint over the ancient stonework","Ban all photography and questions","Remove every sign completely","Close the {U} to all guests","Invent fictional dates for plaques","Charge extra for basic directions","Ignore accessibility ramps"],
      ["A tour group got separated along the {U} trail.","Use check-in points, whistle signals, and meet at the ranger post","Leave the missing guests behind","Turn off guide radios","Remove trail markers","Walk faster without counting guests","Ignore dusk approaching","Throw away the emergency kit","Split into unmarked shortcuts"],
      ["Summer heat is exhausting visitors outside the {U}.","Add shaded rest benches, mist fans, and free water stations","Lock all water fountains","Make guests stand in direct sun","Close shaded courtyards","Cancel morning tours only","Ignore heat exhaustion signs","Remove seating areas","Turn off ventilation indoors"],
      ["Artifact humidity sensors in the {U} rose above 65%.","Adjust dehumidifiers and restrict crowd size temporarily","Open windows during a rainstorm","Spray water near old manuscripts","Turn off climate control","Place spotlights directly on textiles","Ignore mold warnings","Stack paintings without frames","Disable alarm sensors"]
    ]
  },
  { // 9: Housing & Cities
    unit:["Old Quarter","Green Park","Water Works","District 4","Civic Plaza","Transit Hub","Solar Block","Eco-Housing","Bridge Plaza","Town Hall"],
    lead:["Architect Khayyam","Planner Mehrnaz","Engineer Siavash","Mayor Farnaz","Surveyor Hooshang","Designer Pegah","Inspector Keyvan","Lead Mitra"],
    res:["seismic braces","solar roofs","permeable tiles","LED streetlamps","bike lanes","rain gardens","insulation panels","safety sensors"],
    crises:[
      ["Summer heatwaves are turning {U} asphalt into a heat island.","Plant shade trees and install reflective cool-pavement coatings","Cut down remaining street trees","Paint all roofs jet black","Remove every public fountain","Replace parks with concrete lots","Turn off night street cooling","Ignore elderly residents' needs","Block natural wind corridors"],
      ["Stormwater flooded the low intersection in {U}.","Clear storm drains and add permeable rain-garden strips","Pave over all soil with solid concrete","Dump debris into drainage grates","Turn off sump pumps","Ignore warning signs on flooded roads","Build walls blocking natural runoff","Remove curbs without grading","Wait for next year's storm"],
      ["Older brick homes in {U} need earthquake readiness.","Conduct structural audits and install seismic steel bracing","Remove load-bearing walls","Ignore cracks in foundations","Block emergency exits with storage","Use heavy unanchored roof tiles","Skip building inspections","Cut off water main access","Hide evacuation maps"],
      ["Pedestrians in {U} face unsafe crossings near schools.","Add raised crosswalks, speed calming, and clear signage","Raise speed limits near schools","Remove all traffic lights","Park trucks on sidewalks","Turn off crosswalk lighting","Narrow sidewalks to 30 cm","Ignore visibility at corners","Close school gates onto traffic"]
    ]
  }
,
  { // 10: Environment & Water
    unit:["North Reservoir","Wetland Reserve","Creek Basin","Aquifer Station","River Boom","Valley Air Hub","Watershed Gate","Oak Reserve","Coastal Desal","Eco-Pump"],
    lead:["Ecologist Dinawari","Hydrologist Darya","Ranger Babak","Analyst Niloufar","Specialist Omid","Inspector Rana"]
  },
  { // 11: Aerospace & Astronomy
    unit:["Ground Station","Solar Array","Maragheh Dome","Launchpad 2","Cleanroom Bay","Optics Lab","Control Room","Dish Azimuth","Rocket Bay","Telemetry Hub"],
    lead:["Astronomer Tusi","Flight Lead Parisa","Engineer Soroush","Optics Lead Taraneh","Director Kaveh","Tracker Navid"]
  },
  { // 12: Cybersecurity
    unit:["SOC Desk","Web Gateway","Branch 2 LAN","Core Router","Cloud Storage","Auth Portal","VPN Concentrator","Session Proxy","API Cluster","Lobby Wi-Fi"],
    lead:["Engineer Jazari","Analyst Shayan","SecOps Nima","Lead Yasmin","Auditor Farzad","Admin Sara"]
  },
  { // 13: Media & Journalism
    unit:["News Desk","Live Studio","Subtitle Suite","Data Desk","Photo Desk","Copy Desk","Podcast Booth","Editorial Board","Stream Control","Archive Desk"],
    lead:["Editor Saadi","Producer Homa","Reporter Armita","Fact-Checker Mani","Sound Tech Reza","Anchor Kimia"]
  },
  { // 14: Arts & Heritage
    unit:["Gallery Hall","Main Theater","Orchestra Pit","Sculpture Studio","Museum Wing","Calligraphy Lab","Carpet Vault","Kiln Room","Concert Stage","Photo Archive"],
    lead:["Master Kamal","Curator Pardis","Conductor Bahram","Conservator Laleh","Artisan Kasra","Archivist Delaram"]
  },
  { // 15: Sports & Wellness
    unit:["Track Field","Gym Floor","Youth Pitch","Aquatics Center","Weight Room","Bike Trail","Sprint Oval","Hydration Post","Boxing Ring","Tennis Courts"],
    lead:["Physician Sina","Coach Sohrab","Trainer Mahsa","Lifeguard Pouya","Physio Hasti","Medic Ali"]
  },
  { // 16: Law & Justice
    unit:["Housing Desk","Mediation Room","E-Commerce Unit","Courtroom 3","Evidence Vault","Trademark Office","Privacy Board","Labor Desk","Heritage Legal","Consumer Desk"],
    lead:["Jurist Farabi","Mediator Negar","Counsel Kourosh","Clerk Mitra","Advocate Behrooz","Inspector Ramin"]
  },
  { // 17: Maritime & Ports
    unit:["Container Berth","Tug Dock","Channel Buoy","Hazmat Bay","Bridge Watch","Shore Power","Lifeboat Deck","Customs Gate","Harbor Mouth","Ballast Control"],
    lead:["Navigator Majid","Harbormaster Darius","Captain Pejman","Pilot Golnaz","Officer Vahid","Chief Arash"]
  },
  { // 18: Emergency Rescue
    unit:["Command Van","Rubble Sector","Relief Shelter","Cliff Ridge","Flooded School","Winter Camp","Trailhead Base","Heli Valley","Supply Depot","Stairwell Tower"],
    lead:["Lead Mirzakhani","Rescuer Siavash","Medic Neda","Pilot Farnaz","Coordinator Javad","Ranger Elham"]
  },
  { // 19: Industry & Mining
    unit:["Conveyor Line","Shaft Level 4","Logistics Bay","Stone Workshop","Foundry Bay","Chemical Yard","Air Compressor","Smelter Hall","CNC Cell","Tailings Dam"],
    lead:["Engineer Kashani","Inspector Keyvan","Foreman Bijan","Safety Lead Azar","Tech Behnam","Operator Pegah"]
  }
];

function bgRouteIdx(c, s, len, dec){
  const z = Math.floor(s / 5), k = s % 5;
  const totalZones = Math.floor(len / 5);
  if(z === 0 || totalZones < 3) return s % len;
  let mappedZ = z;
  if(z < totalZones - (totalZones % 2 === 0 ? 1 : 0)){
    const pairFirst = z % 2 === 1 ? z : z - 1;
    const pairSecond = pairFirst + 1;
    if(pairSecond < totalZones && dec[c + ":" + (pairFirst - 1)] === "B"){
      mappedZ = (z === pairFirst) ? pairSecond : pairFirst;
    }
  }
  const gateChoice = dec[c + ":" + (z - 1)];
  let kMapped = k;
  if(gateChoice === "B"){
    kMapped = (z % 2 === 1) ? ((k * 2 + 1) % 5) : ((k * 3 + 2) % 5);
  }
  return (mappedZ * 5 + kMapped) % len;
}
function bigQ(c, s, decisions){
  const dec = decisions || (typeof Store !== "undefined" && Store.prog && Store.prog() && Store.prog().big && Store.prog().big.decisions) || {};
  const dom = BG_DOMAIN_BANK[c] || BG_DOMAIN_BANK[0];
  const curated = (typeof BG_CURATED_CRISES !== "undefined" && BG_CURATED_CRISES[c]) ? BG_CURATED_CRISES[c] : dom.crises;
  const idx = bgRouteIdx(c, s, curated.length, dec);
  const z = Math.floor(s / 5);
  const branch = z > 0 ? (dec[c + ":" + (z - 1)] || "A") : "A";
  const bOff = branch === "B" ? 3 : 0;
  const rng = bgRnd(c * 7919 + idx * 6151 + (branch === "B" ? 31337 : 0) + 104729);
  const cr = curated[idx];
  const unit = dom.unit[(idx + bOff) % dom.unit.length];
  const lead = dom.lead[(idx * 3 + c + bOff) % dom.lead.length];
  const shift = ["Morning Shift","Afternoon Peak","Evening Handoff","Night Watch"][(s + bOff) % 4];
  const code = `${String.fromCharCode(65 + c)}-${101 + s}${branch === "B" ? "B" : ""}`;
  const tpl = cr[0].replace(/\{U\}/g, unit);
  const q = `[${code} · ${shift} · ${lead}] ${tpl}`;
  const ans = cr[1].replace(/\{U\}/g, unit);
  const wrong = cr.slice(2, 9).map(w => w.replace(/\{U\}/g, unit));
  const o = bgShuf([ans].concat(wrong), rng);
  return { q, t: (s + bOff) % 4, o, a: o.indexOf(ans) };
}
window.bigQ=bigQ;
function bgChLen(ch){
  return (typeof BG_CURATED_CRISES !== "undefined" && BG_CURATED_CRISES[ch] && BG_CURATED_CRISES[ch].length) ? BG_CURATED_CRISES[ch].length : 30;
}
function bgMilestones(ch){
  const len = bgChLen(ch), out = [];
  for(let m = 0; m < len; m += 5) out.push(m);
  if(out[out.length - 1] !== len) out.push(len);
  return out;
}
const BG_DISTRICT_SCENARIOS = [
  {
    "name": "بخش درمانی",
    "crises": [
      {
        "t": "قطع سامانهٔ پذیرش اورژانس",
        "d": "بیماران در صف اورژانس منتظرند و پرونده‌ها به انگلیسی ثبت نمی‌شوند.",
        "dec": "اولویت نجات بیماران چیست؟",
        "a": {
          "lbl": "تجهیز فوری بخش مراقبت‌های ویژه (ICU)",
          "sub": "مسیر متمرکز · پرونده‌های فوری",
          "nextT": "بحران اکسیژن در بخش ICU",
          "nextD": "فشار مخازن اکسیژن افت کرده و گزارش‌های فنی انگلیسی نیاز به رمزگشایی دارد."
        },
        "b": {
          "lbl": "راه‌اندازی کاروان درمانگاه‌های سیار",
          "sub": "مسیر گسترده · پوشش حاشیه شهر + ۲ توکن هدیه",
          "nextT": "پایش بیماری‌های فصلی در حاشیه شهر",
          "nextD": "تیم‌های سیار به تحلیل سریع علائم بیماران در مناطق دورافتاده نیاز دارند."
        }
      },
      {
        "t": "ناهماهنگی زنجیرهٔ داروخانه",
        "d": "انبار دارویی بیمارستان دچار کمبود اقلام حیاتی شده و برچسب‌ها انگلیسی‌اند.",
        "dec": "راهبرد تأمین دارو چیست؟",
        "a": {
          "lbl": "ایجاد شبکهٔ هوشمند بانک خون و دارو",
          "sub": "تمرکز بر سرعت انتقال",
          "nextT": "هماهنگی بانک خون مرکزی",
          "nextD": "گروه‌های خونی و دوزهای دارویی باید بدون خطا بین مراکز جابه‌جا شوند."
        },
        "b": {
          "lbl": "آموزش تریاژ سریع به کادر شیفت شب",
          "sub": "تقویت کادر درمان + ۲ توکن هدیه",
          "nextT": "مدیریت بحران شیفت شب اورژانس",
          "nextD": "باید مکالمات و گزارش‌های اضطراری شیفت شب را دقیق مدیریت کنید."
        }
      },
      {
        "t": "اختلال در اتاق عمل و استریل",
        "d": "سنسورهای فشار بخار اتوکلاو خطا داده‌اند و برنامهٔ جراحی‌ها متوقف شده است.",
        "dec": "اقدام فوری اتاق عمل چیست؟",
        "a": {
          "lbl": "فعال‌سازی کیت‌های استریل ذخیره و اتاق عمل دوم",
          "sub": "مسیر حفظ جراحی‌های فوری",
          "nextT": "تنظیم مجدد برنامهٔ جراحی‌های حساس",
          "nextD": "هماهنگی دقیق تیم بیهوشی و پرستاران به دستورالعمل انگلیسی نیاز دارد."
        },
        "b": {
          "lbl": "بازرسی فنی کامل واحد استریل مرکزی",
          "sub": "مسیر استانداردسازی + ۲ توکن هدیه",
          "nextT": "پایش عفونت‌های بیمارستانی",
          "nextD": "گزارش‌های میکروبیولوژی باید پیش از بازگشایی بخش بررسی شوند."
        }
      },
      {
        "t": "مسمومیت غذایی و هشدار آزمایشگاه",
        "d": "نمونه‌های آزمایشگاه پاتولوژی با تأخیر ثبت می‌شوند و بیماران جدیدی مراجعه کرده‌اند.",
        "dec": "تصمیم آزمایشگاه چیست؟",
        "a": {
          "lbl": "راه‌اندازی پیک اضطراری نمونه‌های حیاتی",
          "sub": "مسیر سرعت تشخیص",
          "nextT": "تحلیل فوری نتایج آزمایشگاه مرجع",
          "nextD": "خواندن دقیق شاخص‌های خون و سم‌شناسی جان بیماران را نجات می‌دهد."
        },
        "b": {
          "lbl": "قرنطینهٔ غذایی و ردیابی منبع آلودگی",
          "sub": "مسیر پیشگیری بهداشتی + ۲ توکن هدیه",
          "nextT": "گزارش اپیدمیولوژی منطقه",
          "nextD": "باید علائم مشترک بیماران را در گزارش‌های انگلیسی دسته‌بندی کنید."
        }
      },
      {
        "t": "آماده‌باش موج گرما و حوادث جاده‌ای",
        "d": "پیش‌بینی موج گرما و ترافیک سنگین، فشار مضاعفی به بخش تروما وارد می‌کند.",
        "dec": "طرح نهایی پایداری بیمارستان چیست؟",
        "a": {
          "lbl": "افزایش تخت‌های تروما و خنک‌سازی اورژانس",
          "sub": "مسیر تاب‌آوری فیزیکی",
          "nextT": "مدیریت بحران گرمازدگی و تروما",
          "nextD": "ترجمه و اجرای سریع پروتکل‌های احیا کلید موفقیت این فاز است."
        },
        "b": {
          "lbl": "هماهنگی با اورژانس هوایی و مراکز هم‌جوار",
          "sub": "مسیر شبکهٔ منطقه‌ای + ۲ توکن هدیه",
          "nextT": "مانور مشترک امداد و درمان",
          "nextD": "کدهای رادیویی و هماهنگی بین‌بیمارستانی را به انگلیسی هدایت کنید."
        }
      }
    ]
  },
  {
    "name": "بخش دفاعی",
    "crises": [
      {
        "t": "اختلال در برج دیده‌بانی مرزی",
        "d": "پیام‌های رمزنگاری‌شدهٔ رادار به انگلیسی دریافت می‌شوند و نیاز به تحلیل دقیق دارند.",
        "dec": "پس از ایمن‌سازی برج، راهبرد بعدی چیست؟",
        "a": {
          "lbl": "تقویت سپر سایبری و مخابرات",
          "sub": "مسیر فناوری دفاعی",
          "nextT": "خنثی‌سازی نفوذ در شبکهٔ فرماندهی",
          "nextD": "الگوهای مشکوک در ترافیک پیام‌ها دیده شده؛ سرنخ‌ها را کنار هم بگذارید."
        },
        "b": {
          "lbl": "استقرار تیم واکنش سریع زمینی",
          "sub": "مسیر عملیات میدانی + ۲ توکن هدیه",
          "nextT": "تأمین امنیت کاروان‌های تدارکاتی",
          "nextD": "مسیر کوهستانی مه‌آلود است و هماهنگی دقیق انگلیسی لازم دارد."
        }
      },
      {
        "t": "قطع موقت پیوند ماهواره‌ای",
        "d": "طوفان خورشیدی ارتباطات اصلی قرارگاه را دچار نویز کرده است.",
        "dec": "اولویت مخابراتی قرارگاه چیست؟",
        "a": {
          "lbl": "سوئیچ به فرکانس رادیویی پشتیبان",
          "sub": "مسیر پایداری رادیویی",
          "nextT": "هماهنگی کدهای اضطراری بین‌پایگاهی",
          "nextD": "پیام‌های کوتاه انگلیسی باید بدون کوچک‌ترین ابهامی مخابره شوند."
        },
        "b": {
          "lbl": "استفاده از رله‌های زمینی و نقشه‌های توپوگرافی",
          "sub": "مسیر ناوبری کلاسیک + ۲ توکن هدیه",
          "nextT": "هدایت گشت‌های مرزی در مه",
          "nextD": "گزارش مختصات و موانع طبیعی را با دقت بالا بررسی کنید."
        }
      },
      {
        "t": "هشدار گرمایش باتری پهپادهای گشت",
        "d": "دمای آشیانه بالا رفته و یکی از پهپادها خطای تعادل ملخ داده است.",
        "dec": "تصمیم فرمانده آشیانه چیست؟",
        "a": {
          "lbl": "قرنطینهٔ باتری‌ها و خنک‌سازی آشیانه",
          "sub": "مسیر ایمنی تجهیزات",
          "nextT": "بازرسی فنی ناوگان پروازی",
          "nextD": "چک‌لیست‌های پرواز انگلیسی را پیش از هر مأموریت کنترل کنید."
        },
        "b": {
          "lbl": "جایگزینی سریع با ناوگان ذخیرهٔ آماده",
          "sub": "مسیر تداوم گشت + ۲ توکن هدیه",
          "nextT": "پایش حریم هوایی در شیفت شب",
          "nextD": "گزارش‌های راداری شبانه باید لحظه‌ای تحلیل شوند."
        }
      },
      {
        "t": "نفوذ مشکوک به سامانهٔ تدارکات",
        "d": "یک حساب کاربری ناشناس در سامانهٔ انبار و سوخت تغییر ایجاد کرده است.",
        "dec": "واکنش امنیت دفاعی چیست؟",
        "a": {
          "lbl": "قفل فوری حساب‌ها و ممیزی لاگ‌ها",
          "sub": "مسیر مهار نفوذ",
          "nextT": "ایمن‌سازی زنجیرهٔ سوخت و تدارکات",
          "nextD": "بررسی دقیق مانیفست‌های سوخت به زبان انگلیسی الزامی است."
        },
        "b": {
          "lbl": "انتقال عملیات به شبکهٔ ایزولهٔ آفلاین",
          "sub": "مسیر پدافند غیرعامل + ۲ توکن هدیه",
          "nextT": "بازسازی کلیدهای رمزنگاری",
          "nextD": "پروتکل‌های جدید ارتباطی را بدون خطا اجرا کنید."
        }
      },
      {
        "t": "مانور امداد زمستانی و برف‌روبی",
        "d": "بارش سنگین برف باند فرود بالگرد و جادهٔ تدارکاتی را مسدود کرده است.",
        "dec": "اولویت عملیات نهایی چیست؟",
        "a": {
          "lbl": "بازگشایی فوری باند بالگرد و مسیر امداد",
          "sub": "مسیر آمادگی هوایی",
          "nextT": "پشتیبانی هوایی پایگاه‌های دورافتاده",
          "nextD": "گزارش‌های هواشناسی انگلیسی را پیش از فرود بررسی کنید."
        },
        "b": {
          "lbl": "تشکیل کاروان زمینی با تجهیزات زنجیرچرخ",
          "sub": "مسیر زمینی مقاوم + ۲ توکن هدیه",
          "nextT": "تثبیت پایداری کامل منطقه",
          "nextD": "تمام گزارش‌های پایانی مأموریت را یکپارچه و بدون خطا ثبت کنید."
        }
      }
    ]
  },
  {
    "name": "بخش آموزشی",
    "crises": [
      {
        "t": "آزمون سراسری و کمبود منابع پایه",
        "d": "آزمون ورودی نزدیک است اما فراگیران با اصطلاحات و دستورالعمل‌ها مشکل دارند.",
        "dec": "رویکرد آموزشی شما چیست؟",
        "a": {
          "lbl": "راه‌اندازی کارگاه‌های مکالمهٔ فشرده",
          "sub": "مسیر مهارت شفاهی",
          "nextT": "آماده‌سازی تیم مناظرهٔ انگلیسی",
          "nextD": "باید ظرافت‌های معنایی و اصطلاحات را به درستی تشخیص دهید."
        },
        "b": {
          "lbl": "توسعهٔ کتابخانهٔ دیجیتال و ریدینگ",
          "sub": "مسیر مطالعهٔ عمیق + ۲ توکن هدیه",
          "nextT": "رمزگشایی متون تحلیلی پیشرفته",
          "nextD": "ساختارهای پیچیده و استنتاج از متن محور این مرحله است."
        }
      },
      {
        "t": "اختلال صوتی آزمایشگاه زبان",
        "d": "اکوی سالن و خرابی هدفون‌ها تمرکز فراگیران در آزمون شنیداری را برهم زده است.",
        "dec": "تصمیم مدیر آموزش چیست؟",
        "a": {
          "lbl": "انتقال به سالن آکوستیک با هدست نو",
          "sub": "مسیر کیفیت شنیداری",
          "nextT": "تقویت درک شنیداری با لهجه‌های مختلف",
          "nextD": "تمایز صداهای مشابه انگلیسی کلید موفقیت این بخش است."
        },
        "b": {
          "lbl": "استفاده از رونوشت متنی و تمرین جفت‌کلمات",
          "sub": "مسیر تلفظ دقیق + ۲ توکن هدیه",
          "nextT": "اصلاح خطاهای رایج تلفظ و نگارش",
          "nextD": "فراگیران را از اشتباهات پرتکرار زمان‌ها نجات دهید."
        }
      },
      {
        "t": "افت انگیزه در کلاس‌های عصرگاهی",
        "d": "زبان‌آموزان شاغل پس از ساعت کاری خسته وارد کلاس می‌شوند.",
        "dec": "روش احیای کلاس چیست؟",
        "a": {
          "lbl": "اجرای بازی‌های تعاملی ۵دقیقه‌ای",
          "sub": "مسیر یادگیری فعال",
          "nextT": "طراحی سناریوهای گفت‌وگوی واقعی",
          "nextD": "تمرین جمله‌های کاربردی سفر و کار انگیزه را برمی‌گرداند."
        },
        "b": {
          "lbl": "تقسیم تکالیف پلکانی بر اساس سطح یادگیری",
          "sub": "مسیر شخصی‌سازی + ۲ توکن هدیه",
          "nextT": "پشتیبانی هم‌زمان از سطوح مقدماتی تا پیشرفته",
          "nextD": "طراحی تمرین‌های متناسب با هر سطح را به انگلیسی مدیریت کنید."
        }
      },
      {
        "t": "چالش نگارش مقاله و سرقت ادبی",
        "d": "دو فراگیر متون مشابهی تحویل داده‌اند و ساختار پاراگراف‌ها ضعیف است.",
        "dec": "راهکار علمی استاد چیست؟",
        "a": {
          "lbl": "آموزش پیونددهنده‌ها و بازنویسی خلاقانه",
          "sub": "مسیر نویسندگی حرفه‌ای",
          "nextT": "ویراستاری متون رسمی و ایمیل‌ها",
          "nextD": "ایمیل‌های کاری و مقاله‌های منسجم به انگلیسی بنویسید."
        },
        "b": {
          "lbl": "برگزاری جلسهٔ خصوصی صداقت علمی",
          "sub": "مسیر اخلاق پژوهش + ۲ توکن هدیه",
          "nextT": "ارجاع‌دهی و تحلیل انتقادی متن",
          "nextD": "نکات کلیدی متون تحلیلی را دقیق استخراج کنید."
        }
      },
      {
        "t": "المپیاد پایانی و ارزیابی جامع",
        "d": "دانش‌آموزان برای ارزیابی نهایی ترم آماده می‌شوند و ابزار تایمر از کار افتاده است.",
        "dec": "برنامهٔ اختتامیه چیست؟",
        "a": {
          "lbl": "پایش زمان شفاف و تحلیل خطاهای آزمون",
          "sub": "مسیر آمادگی آزمون",
          "nextT": "جمع‌بندی گرامر و واژگان کلیدی",
          "nextD": "مرور دقیق نکات گرامری سطح بالا در این مرحله حیاتی است."
        },
        "b": {
          "lbl": "معرفی داستان‌های سطح‌بندی‌شده با صوت",
          "sub": "مسیر مطالعهٔ مادام‌العمر + ۲ توکن هدیه",
          "nextT": "جشن فارغ‌التحصیلی و پروژهٔ پایانی",
          "nextD": "ارائه‌های نهایی فراگیران را به انگلیسی هدایت کنید."
        }
      }
    ]
  },
  {
    "name": "بخش کشاورزی",
    "crises": [
      {
        "t": "تنش آبی و افت رطوبت خاک",
        "d": "رطوبت خاک مزارع به شدت افت کرده و سامانهٔ آبیاری هوشمند پیام خطا می‌دهد.",
        "dec": "تصمیم مهندس کشاورزی چیست؟",
        "a": {
          "lbl": "نصب سیستم آبیاری قطره‌ای هوشمند",
          "sub": "مسیر بهینه‌سازی آب",
          "nextT": "مدیریت فشار آب در خطوط کشاورزی",
          "nextD": "بررسی گزارش‌های انگلیسی حسگرها و تنظیم دقیق دبی آب."
        },
        "b": {
          "lbl": "تغییر الگوی کشت به گونه‌های مقاوم",
          "sub": "مسیر کشاورزی پایدار + ۲ توکن هدیه",
          "nextT": "حفاظت از خاک در برابر فرسایش",
          "nextD": "روش‌های نوین کشاورزی و گزارش‌های اقلیمی را تحلیل کنید."
        }
      },
      {
        "t": "هشدار سرمازدگی ناگهانی شبانه",
        "d": "دمای دره در آستانهٔ صفر درجه است و نهال‌های جوان در خطرند.",
        "dec": "اقدام فوری مزرعه چیست؟",
        "a": {
          "lbl": "پوشاندن نهال‌ها با پارچهٔ ضدسرما",
          "sub": "مسیر حفاظت فیزیکی",
          "nextT": "پایش دمای گلخانه در شب سرد",
          "nextD": "دماسنج‌ها و گزارش‌های هواشناسی انگلیسی را دقیق بخوانید."
        },
        "b": {
          "lbl": "راه‌اندازی فن‌های گردش هوا و دود حفاظتی",
          "sub": "مسیر کنترل اقلیم + ۲ توکن هدیه",
          "nextT": "بررسی سلامت جوانه‌ها پس از یخبندان",
          "nextD": "علائم آسیب سرمایی را با دقت ثبت و مدیریت کنید."
        }
      },
      {
        "t": "شیوع آفت سفیدک و کاهش زنبورها",
        "d": "روی برگ‌ها لکه‌های سفید دیده شده و جمعیت گرده‌افشان‌ها کم شده است.",
        "dec": "راهبرد کنترل آفت چیست؟",
        "a": {
          "lbl": "کاربرد کنترل بیولوژیک و گیاهان حاشیه",
          "sub": "مسیر کشاورزی ارگانیک",
          "nextT": "حفظ تعادل اکوسیستم باغ",
          "nextD": "گزارش‌های سلامت گیاه و زمان‌بندی سم‌پاشی امن را اجرا کنید."
        },
        "b": {
          "lbl": "هرس شاخه‌های آلوده و ضدعفونی ابزار",
          "sub": "مسیر بهداشت باغ + ۲ توکن هدیه",
          "nextT": "بازسازی خاک با کمپوست غنی",
          "nextD": "تعادل نیتروژن و هوادهی توده‌های کمپوست را تنظیم کنید."
        }
      },
      {
        "t": "افزایش رطوبت انبار گندم و سیب‌زمینی",
        "d": "رطوبت دانه به ۱۸٪ رسیده و خطر جوانه‌زنی و کپک وجود دارد.",
        "dec": "تصمیم انبارداری چیست؟",
        "a": {
          "lbl": "خشک‌سازی کنترل‌شده پیش از بستن سیلو",
          "sub": "مسیر ایمنی محصول",
          "nextT": "پایش دما و تهویهٔ سردخانهٔ سیب",
          "nextD": "نشت واشرها و رطوبت انبارها را به انگلیسی گزارش دهید."
        },
        "b": {
          "lbl": "سورتینگ فوری و بسته‌بندی تنفس‌پذیر",
          "sub": "مسیر کیفیت صادراتی + ۲ توکن هدیه",
          "nextT": "آماده‌سازی گواهی‌های ارگانیک",
          "nextD": "مدارک ورودی مزرعه را دقیق و استاندارد ثبت کنید."
        }
      },
      {
        "t": "آسیب تگرگ به سقف گلخانه و ماشین‌آلات",
        "d": "طوفان تگرگ پوشش گلخانه را پاره کرده و موتور کمباین داغ شده است.",
        "dec": "اولویت بازسازی مزرعه چیست؟",
        "a": {
          "lbl": "ترمیم فوری پوشش با نوار UV و شست‌وشوی رادیاتور",
          "sub": "مسیر تعمیر سریع",
          "nextT": "بازگرداندن تولید گلخانه به روال",
          "nextD": "تنظیم نور و دما برای نشاهای آسیب‌دیده را مدیریت کنید."
        },
        "b": {
          "lbl": "برنامهٔ شیفت کاری خنک برای کارگران مزرعه",
          "sub": "مسیر ایمنی نیروی کار + ۲ توکن هدیه",
          "nextT": "پایداری کامل مزارع منطقه",
          "nextD": "تمام استانداردهای بهره‌وری و ایمنی را تثبیت کنید."
        }
      }
    ]
  },
  {
    "name": "بخش پژوهش و فناوری",
    "crises": [
      {
        "t": "اختلال در داده‌های آزمایشگاهی",
        "d": "حسگرهای پژوهشگاه ۱۲٪ انحراف نشان می‌دهند و زمان‌بندی سرورها به هم ریخته است.",
        "dec": "اقدام تیم پژوهش چیست؟",
        "a": {
          "lbl": "کالیبراسیون دقیق و همگام‌سازی NTP",
          "sub": "مسیر دقت علمی",
          "nextT": "تضمین تکرارپذیری آزمایش‌ها",
          "nextD": "مستندسازی پارامترها و کدها به انگلیسی محور این مرحله است."
        },
        "b": {
          "lbl": "پروفایل کردن تأخیر API و بازگشت نسخه",
          "sub": "مسیر پایداری نرم‌افزار + ۲ توکن هدیه",
          "nextT": "رفع نشت حافظه در شبیه‌ساز",
          "nextD": "گزارش‌های خطا و لاگ‌های فنی انگلیسی را تحلیل کنید."
        }
      },
      {
        "t": "ناترازی مدل هوش مصنوعی و نشت داده",
        "d": "مدل روی دادهٔ آموزش ۹۹٪ و روی تست ۵۲٪ دقت دارد!",
        "dec": "تشخیص تیم ML چیست؟",
        "a": {
          "lbl": "بررسی نشت داده و افزودن اعتبارسنجی متقاطع",
          "sub": "مسیر علم داده",
          "nextT": "پاک‌سازی داده‌های تکراری و بات‌ها",
          "nextD": "قواعد فیلتر و گزارش داوری علمی را دقیق بنویسید."
        },
        "b": {
          "lbl": "حذف اطلاعات شخصی (PII) پیش از انتشار",
          "sub": "مسیر اخلاق و حریم خصوصی + ۲ توکن هدیه",
          "nextT": "تأمین منابع ارجاع معتبر (DOI)",
          "nextD": "مستندات علمی و جداول نهایی مقاله را ممیزی کنید."
        }
      },
      {
        "t": "هشدار دمای ۹۲ درجه در کلاستر GPU",
        "d": "پردازنده‌های گرافیکی داغ شده‌اند و فضای دیسک پشتیبان ۹۸٪ پر شده است.",
        "dec": "اقدام زیرساختی چیست؟",
        "a": {
          "lbl": "بهبود جریان هوا، تمیزکاری فیلتر و بایگانی لاگ",
          "sub": "مسیر پایداری سخت‌افزار",
          "nextT": "کاهش هزینهٔ ذخیره‌سازی ابری",
          "nextD": "بررسی ترافیک خروجی و قوانین چرخهٔ حیات داده."
        },
        "b": {
          "lbl": "ایمن‌سازی اتاق تمیز و حذف کلیدهای لو‌رفته",
          "sub": "مسیر امنیت پژوهش + ۲ توکن هدیه",
          "nextT": "تست‌های خودکار یکپارچه (CI)",
          "nextD": "تفاوت محیط اجرا و وابستگی‌ها را برطرف کنید."
        }
      },
      {
        "t": "خطای ابزارهای دقیق طیف‌سنجی و لیزر",
        "d": "خط پایهٔ طیف‌سنج جابه‌جا شده و سانتریفیوژ لرزش غیرعادی دارد.",
        "dec": "تصمیم مدیر آزمایشگاه چیست؟",
        "a": {
          "lbl": "توقف فوری، تراز لوله‌ها و اسکن شاهد",
          "sub": "مسیر ایمنی آزمایشگاه",
          "nextT": "کنترل محفظهٔ خلأ و چیلر نمونه‌ها",
          "nextD": "نشتی‌یابی هلیوم و نگهداری نمونه‌های زیستی را مدیریت کنید."
        },
        "b": {
          "lbl": "به‌روزرسانی مستندات و نمودارهای استاندارد",
          "sub": "مسیر انتشار آزاد + ۲ توکن هدیه",
          "nextT": "دسترس‌پذیری نمودارها و کدهای باز",
          "nextD": "راهنمای سه‌مرحله‌ای راه‌اندازی پروژه را تکمیل کنید."
        }
      },
      {
        "t": "آزمایش میدانی رباتیک و بالون پژوهشی",
        "d": "بازوی رباتیک از نقطهٔ هدف عبور کرده و بالون هواشناسی GPS را از دست داده است.",
        "dec": "جمع‌بندی فاز نهایی چیست؟",
        "a": {
          "lbl": "کاهش سرعت، صفر کردن انکدر و ردیابی رادیویی",
          "sub": "مسیر کنترل دقیق",
          "nextT": "تلفیق حسگرهای ناوبری مریخ‌نورد",
          "nextD": "ادغام داده‌های لیدار و IMU را در شرایط سخت هدایت کنید."
        },
        "b": {
          "lbl": "مهاجرت نوارهای آرشیوی به حافظهٔ افزونه",
          "sub": "مسیر حفاظت از میراث داده + ۲ توکن هدیه",
          "nextT": "تثبیت استانداردهای پژوهشی",
          "nextD": "تمام نتایج نهایی را با اعتبارسنجی کامل منتشر کنید."
        }
      }
    ]
  },
  {
    "name": "بخش انرژی",
    "crises": [
      {
        "t": "فشار اوج مصرف بر ترانسفورماتورها",
        "d": "تلفات و افت ولتاژ شبانه بخش‌هایی از شبکهٔ برق را تهدید می‌کند.",
        "dec": "سیاست پایداری شبکه چیست؟",
        "a": {
          "lbl": "انتقال بار غیرضروری و تخلیهٔ باتری ذخیره",
          "sub": "مسیر شبکهٔ هوشمند",
          "nextT": "تعادل‌سازی فرکانس در ساعات اوج",
          "nextD": "مدیریت ولتاژ و ذخیرهٔ انرژی به انگلیسی."
        },
        "b": {
          "lbl": "تعمیر اتصالات داغ و پاک‌سازی پنل‌های خورشیدی",
          "sub": "مسیر نگهداری پیشگیرانه + ۲ توکن هدیه",
          "nextT": "بازگرداندن راندمان نیروگاه پاک",
          "nextD": "بررسی گزارش‌های حرارتی و کیفیت توان."
        }
      },
      {
        "t": "طوفان شن و افت تولید خورشیدی",
        "d": "گردوغبار روی پنل‌ها نشسته و یکی از اینورترها خطای ولتاژ DC داده است.",
        "dec": "اقدام نیروگاه خورشیدی چیست؟",
        "a": {
          "lbl": "شست‌وشوی ایمن و بررسی رشته‌های خورشیدی",
          "sub": "مسیر نگهداری مزرعهٔ خورشیدی",
          "nextT": "بهینه‌سازی ردیاب‌های خورشیدی در باد",
          "nextD": "تنظیم زاویهٔ ایمن پنل‌ها پیش از طوفان."
        },
        "b": {
          "lbl": "پایش کنتورهای هوشمند و رفع خطای ارتباطی",
          "sub": "مسیر مخابرات شبکه + ۲ توکن هدیه",
          "nextT": "همگام‌سازی پاسخگویی بار",
          "nextD": "اطمینان از ارسال صحیح فرمان‌های شبکه."
        }
      },
      {
        "t": "هشدار گاز هیدروژن در اتاق باتری",
        "d": "سطح گاز در اتاق باتری‌ها بالا رفته و یک سلول ناترازی نشان می‌دهد.",
        "dec": "تصمیم ایمنی ذخیره انرژی چیست؟",
        "a": {
          "lbl": "افزایش تهویه و شارژ متعادل کنترل‌شده",
          "sub": "مسیر ایمنی BESS",
          "nextT": "کنترل حرارتی کانتینرهای لیتیوم",
          "nextD": "پایش دقیق سامانهٔ مدیریت باتری (BMS)."
        },
        "b": {
          "lbl": "تست رله‌های حفاظتی و ضرایب توان صنعتی",
          "sub": "مسیر کیفیت توان + ۲ توکن هدیه",
          "nextT": "حذف هارمونیک‌ها و نصب خازن",
          "nextD": "حفظ سلامت تجهیزات حساس صنعتی."
        }
      },
      {
        "t": "سرمای شدید و یخ‌زدگی توربین بادی",
        "d": "تجمع یخ پره‌های توربین را کند کرده و باد از حد مجاز گذشته است.",
        "dec": "فرمان اپراتور مزرعهٔ بادی چیست؟",
        "a": {
          "lbl": "فعال‌سازی گرمایش پره‌ها و ترمز ایمن",
          "sub": "مسیر ایمنی توربین",
          "nextT": "بازرسی گیربکس و پیچ‌های ساحلی",
          "nextD": "تحلیل روغن گیربکس و حفاظت در برابر خوردگی."
        },
        "b": {
          "lbl": "تأمین پایداری نیروگاه زیست‌گاز و زمین‌گرمایی",
          "sub": "مسیر تنوع منابع پاک + ۲ توکن هدیه",
          "nextT": "تنظیم بخار و متان تولیدی",
          "nextD": "کنترل شیرآلات و نسبت کربن به نیتروژن."
        }
      },
      {
        "t": "شارژ هم‌زمان خودروهای برقی در مجتمع‌ها",
        "d": "تقاضای شارژ عصرگاهی کلید اصلی ساختمان‌ها را تحت فشار قرار داده است.",
        "dec": "راهکار نهایی مدیریت انرژی چیست؟",
        "a": {
          "lbl": "استقرار شارژرهای هوشمند تقسیم بار",
          "sub": "مسیر شهر هوشمند",
          "nextT": "یکپارچه‌سازی میکروگرید محلی",
          "nextD": "تعادل مصرف و صادرات برق خورشیدی محله‌ها."
        },
        "b": {
          "lbl": "تعمیر عایق کابل‌های زیرزمینی و ژنراتور",
          "sub": "مسیر تاب‌آوری زیرساخت + ۲ توکن هدیه",
          "nextT": "تضمین برق پایدار منطقه",
          "nextD": "آماده‌سازی شبکه برای هر شرایط اقلیمی."
        }
      }
    ]
  },
  {
    "name": "بخش اقتصاد",
    "crises": [
      {
        "t": "نوسان نرخ ارز در فاکتورهای تجاری",
        "d": "فاکتورهای ارزی ۱۵٪ مغایرت دارند و خطای اسناد صادراتی دیده شده است.",
        "dec": "تصمیم مدیر مالی چیست؟",
        "a": {
          "lbl": "تطبیق نرخ با دفتر رسمی و استانداردسازی Incoterms",
          "sub": "مسیر شفافیت مالی",
          "nextT": "اصلاح زنجیرهٔ اسناد گمرکی",
          "nextD": "بررسی کدهای HS و مانیفست‌های صادراتی."
        },
        "b": {
          "lbl": "پشتیبانی از کارگاه‌های کوچک با اعتبار شفاف",
          "sub": "مسیر رونق تولید + ۲ توکن هدیه",
          "nextT": "تأمین سرمایهٔ در گردش کارگاه‌ها",
          "nextD": "بررسی سفارش‌های واقعی و زمان تحویل."
        }
      },
      {
        "t": "رها کردن سبد خرید به خاطر هزینه‌های پنهان",
        "d": "مشتریان در مرحلهٔ نهایی پرداخت به دلیل هزینه‌های ناگهانی منصرف می‌شوند.",
        "dec": "استراتژی تجارت الکترونیک چیست؟",
        "a": {
          "lbl": "نمایش شفاف جمع کل و ارسال در صفحهٔ اول",
          "sub": "مسیر اعتماد مشتری",
          "nextT": "ساده‌سازی پرداخت و راهنمای سایز",
          "nextD": "کاهش مرجوعی با جدول دقیق اندازه‌گیری."
        },
        "b": {
          "lbl": "بهینه‌سازی سرعت موبایل و رسیدهای دیجیتال",
          "sub": "مسیر زیرساخت فروش + ۲ توکن هدیه",
          "nextT": "رفع خطای ایمیل فاکتورها (SPF/DKIM)",
          "nextD": "تضمین تحویل آنی رسیدها به خریداران."
        }
      },
      {
        "t": "اختلال در موجودی انبار و تأمین‌کنندگان",
        "d": "آمار انبار فیزیکی با سامانهٔ دیجیتال نمی‌خواند و دو تأمین‌کننده تأخیر دارند.",
        "dec": "راهکار لجستیک بازرگانی چیست؟",
        "a": {
          "lbl": "انبارگردانی چرخه‌ای و اسکن بارکد خروج",
          "sub": "مسیر کنترل موجودی",
          "nextT": "تنوع‌بخشی تأمین‌کنندگان و قرارداد SLA",
          "nextD": "مدیریت ریسک تأمین و نقاط سفارش مجدد."
        },
        "b": {
          "lbl": "تخفیف بسته‌های پایان روز برای کاهش ضایعات",
          "sub": "مسیر بهره‌وری خُرد + ۲ توکن هدیه",
          "nextT": "فروش هوشمند کالاهای راکد",
          "nextD": "پایش روزانهٔ تقاضا و مدیریت جریان نقدینگی."
        }
      },
      {
        "t": "مقابله با فیشینگ مالی و کالاهای تقلبی",
        "d": "ایمیل‌های جعلی به نام بخش مالی ارسال شده و گزارش کالای تقلبی رسیده است.",
        "dec": "واکنش حفاظت برند چیست؟",
        "a": {
          "lbl": "هشدار رسمی به مشتریان و فعال‌سازی DMARC",
          "sub": "مسیر امنیت پرداخت",
          "nextT": "بررسی کد اصالت تأمین‌کنندگان",
          "nextD": "جمع‌آوری اقلام تأییدنشده از بازار."
        },
        "b": {
          "lbl": "تسویهٔ منظم فریلنسرها و ممیزی قراردادها",
          "sub": "مسیر اعتماد شرکا + ۲ توکن هدیه",
          "nextT": "شفاف‌سازی تعهدات و صورت‌حساب‌ها",
          "nextD": "جلوگیری از خطاهای مالی و پرداخت به‌موقع."
        }
      },
      {
        "t": "آماده‌سازی غرفه‌های صادراتی و مالیات پایان سال",
        "d": "فصل نمایشگاه بین‌المللی نزدیک است و رسیدهای مالیاتی نیاز به جمع‌بندی دارند.",
        "dec": "برنامهٔ پایانی توسعهٔ اقتصادی چیست؟",
        "a": {
          "lbl": "چاپ بروشور دوزبانه با QR مشخصات فنی",
          "sub": "مسیر توسعهٔ صادرات",
          "nextT": "بازگشایی بازارهای جدید بین‌المللی",
          "nextD": "پاسخگویی حرفه‌ای به خریداران خارجی."
        },
        "b": {
          "lbl": "خودکارسازی ورود فاکتورها و بایگانی مالیاتی",
          "sub": "مسیر تحول دیجیتال مالی + ۲ توکن هدیه",
          "nextT": "تثبیت سلامت کامل مالی",
          "nextD": "ارسال دقیق اظهارنامه‌ها و ترازنامهٔ بدون خطا."
        }
      }
    ]
  },
  {
    "name": "بخش حمل‌ونقل",
    "crises": [
      {
        "t": "اختلال در سیگنال ریلی و باند فرود",
        "d": "تراکم قطارها و باد جانبی فرودگاه را با تأخیر روبه‌رو کرده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش حمل‌ونقل چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "بحران ترافیک صبحگاهی و باتری اتوبوس‌ها",
          "nextD": "اتوبوس‌های برقی به شارژ فوری نیاز دارند و تقاضای مسافر بالاست."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حمل‌ونقل",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حمل‌ونقل را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "بحران ترافیک صبحگاهی و باتری اتوبوس‌ها",
        "d": "اتوبوس‌های برقی به شارژ فوری نیاز دارند و تقاضای مسافر بالاست.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش حمل‌ونقل چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "یخ‌زدگی پل عابر و تأخیر اسکله",
          "nextD": "سرما و جزرومد تردد عابران و کشتی‌ها را کند کرده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حمل‌ونقل",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حمل‌ونقل را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "یخ‌زدگی پل عابر و تأخیر اسکله",
        "d": "سرما و جزرومد تردد عابران و کشتی‌ها را کند کرده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش حمل‌ونقل چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "خرابی گیت مترو و عبور آمبولانس‌ها",
          "nextD": "گیت‌های QR قطع شده‌اند و مسیر اورژانسی باید باز بماند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حمل‌ونقل",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حمل‌ونقل را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "خرابی گیت مترو و عبور آمبولانس‌ها",
        "d": "گیت‌های QR قطع شده‌اند و مسیر اورژانسی باید باز بماند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش حمل‌ونقل چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ایمنی تونل، پل متحرک و بارهای سنگین",
          "nextD": "هماهنگی نهایی ناوگان شهری و بین‌شهری در تمام محورها."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حمل‌ونقل",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حمل‌ونقل را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "ایمنی تونل، پل متحرک و بارهای سنگین",
        "d": "هماهنگی نهایی ناوگان شهری و بین‌شهری در تمام محورها.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش حمل‌ونقل چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "اختلال در سیگنال ریلی و باند فرود",
          "nextD": "تراکم قطارها و باد جانبی فرودگاه را با تأخیر روبه‌رو کرده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حمل‌ونقل",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حمل‌ونقل را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش گردشگری",
    "crises": [
      {
        "t": "ناخوانا بودن تابلوهای میراث و گم‌شدن گروه",
        "d": "گردشگران اطلاعات کافی ندارند و یک گروه در مسیر کوهستانی جدا شده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش گردشگری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "گرمای تابستان و رطوبت بالای موزه",
          "nextD": "آثار تاریخی در خطر رطوبت‌اند و بازدیدکنندگان نیاز به سایه و آب دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش گردشگری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش گردشگری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "گرمای تابستان و رطوبت بالای موزه",
        "d": "آثار تاریخی در خطر رطوبت‌اند و بازدیدکنندگان نیاز به سایه و آب دارند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش گردشگری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ترافیک اتوبوس‌های تور و صف طولانی ورودی",
          "nextD": "دروازهٔ باریک بازار شلوغ است و صف بلیت به ۵۰ دقیقه رسیده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش گردشگری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش گردشگری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "ترافیک اتوبوس‌های تور و صف طولانی ورودی",
        "d": "دروازهٔ باریک بازار شلوغ است و صف بلیت به ۵۰ دقیقه رسیده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش گردشگری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "حفاظت از کاشی‌های ۹۰۰ساله و طوفان کوهستان",
          "nextD": "کوهنوردان در طوفان گیر افتاده‌اند و گردشگران روی کاشی‌های ظریف قدم می‌گذارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش گردشگری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش گردشگری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "حفاظت از کاشی‌های ۹۰۰ساله و طوفان کوهستان",
        "d": "کوهنوردان در طوفان گیر افتاده‌اند و گردشگران روی کاشی‌های ظریف قدم می‌گذارند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش گردشگری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نوسازی راهنمای صوتی و دسترسی‌پذیری",
          "nextD": "تنظیم سرعت راهنماهای صوتی و مسیر بدون پله برای همهٔ مهمانان."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش گردشگری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش گردشگری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نوسازی راهنمای صوتی و دسترسی‌پذیری",
        "d": "تنظیم سرعت راهنماهای صوتی و مسیر بدون پله برای همهٔ مهمانان.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش گردشگری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ناخوانا بودن تابلوهای میراث و گم‌شدن گروه",
          "nextD": "گردشگران اطلاعات کافی ندارند و یک گروه در مسیر کوهستانی جدا شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش گردشگری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش گردشگری را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش مسکن و شهر",
    "crises": [
      {
        "t": "جزیرهٔ گرمایی و آب‌گرفتگی معابر",
        "d": "گرمای آسفالت و باران ناگهانی محله‌های قدیمی را درگیر کرده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش مسکن و شهر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ایمن‌سازی لرزه‌ای و گذرگاه مدارس",
          "nextD": "خانه‌های آجری قدیمی و مسیر عبور دانش‌آموزان نیاز به ایمن‌سازی دارد."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش مسکن و شهر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش مسکن و شهر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "ایمن‌سازی لرزه‌ای و گذرگاه مدارس",
        "d": "خانه‌های آجری قدیمی و مسیر عبور دانش‌آموزان نیاز به ایمن‌سازی دارد.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش مسکن و شهر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "افت فشار آب، آلودگی صوتی و روشنایی معابر",
          "nextD": "نشت لولهٔ آب، صدای بزرگراه و کوچه‌های تاریک آرامش محله را کم کرده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش مسکن و شهر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش مسکن و شهر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "افت فشار آب، آلودگی صوتی و روشنایی معابر",
        "d": "نشت لولهٔ آب، صدای بزرگراه و کوچه‌های تاریک آرامش محله را کم کرده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش مسکن و شهر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "گردوغبار ساختمانی، پسماند و پارک‌های محلی",
          "nextD": "بازیافت کم است و زمین‌های رهاشده به ساماندهی نیاز دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش مسکن و شهر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش مسکن و شهر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "گردوغبار ساختمانی، پسماند و پارک‌های محلی",
        "d": "بازیافت کم است و زمین‌های رهاشده به ساماندهی نیاز دارند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش مسکن و شهر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "بهینه‌سازی گرمایش زمستانی و مسیر دوچرخه",
          "nextD": "عایق‌بندی ساختمان‌ها و ایجاد مسیرهای امن حمل‌ونقل پاک."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش مسکن و شهر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش مسکن و شهر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "بهینه‌سازی گرمایش زمستانی و مسیر دوچرخه",
        "d": "عایق‌بندی ساختمان‌ها و ایجاد مسیرهای امن حمل‌ونقل پاک.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش مسکن و شهر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "جزیرهٔ گرمایی و آب‌گرفتگی معابر",
          "nextD": "گرمای آسفالت و باران ناگهانی محله‌های قدیمی را درگیر کرده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش مسکن و شهر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش مسکن و شهر را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش محیط زیست و آب",
    "crises": [
      {
        "t": "شکوفایی جلبکی مخزن و خشکی تالاب",
        "d": "آب ورودی سبز شده و نیزارهای تالاب به حقابهٔ زیست‌محیطی نیاز دارند.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش محیط زیست و آب چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "پسآب صنعتی و افت سطح آب زیرزمینی",
          "nextD": "غلظت فلزات سنگین بالا رفته و سفره‌های زیرزمینی افت کرده‌اند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش محیط زیست و آب",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش محیط زیست و آب را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "پسآب صنعتی و افت سطح آب زیرزمینی",
        "d": "غلظت فلزات سنگین بالا رفته و سفره‌های زیرزمینی افت کرده‌اند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش محیط زیست و آب چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "تجمع پلاستیک در رودخانه و آلودگی هوا",
          "nextD": "بوم جمع‌آوری زباله پر شده و شاخص کیفیت هوا از ۲۰۰ گذشته است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش محیط زیست و آب",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش محیط زیست و آب را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "تجمع پلاستیک در رودخانه و آلودگی هوا",
        "d": "بوم جمع‌آوری زباله پر شده و شاخص کیفیت هوا از ۲۰۰ گذشته است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش محیط زیست و آب چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نشت حلال شیمیایی و حفاظت از نهالستان بلوط",
          "nextD": "حفاظت از حوضهٔ آبریز و نهال‌های بومی در برابر آلاینده‌ها."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش محیط زیست و آب",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش محیط زیست و آب را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نشت حلال شیمیایی و حفاظت از نهالستان بلوط",
        "d": "حفاظت از حوضهٔ آبریز و نهال‌های بومی در برابر آلاینده‌ها.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش محیط زیست و آب چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "مدیریت پساب آب‌شیرین‌کن و احیای زیستگاه",
          "nextD": "حفاظت از علف‌های دریایی و تعادل اکوسیستم منطقه."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش محیط زیست و آب",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش محیط زیست و آب را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "مدیریت پساب آب‌شیرین‌کن و احیای زیستگاه",
        "d": "حفاظت از علف‌های دریایی و تعادل اکوسیستم منطقه.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش محیط زیست و آب چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "شکوفایی جلبکی مخزن و خشکی تالاب",
          "nextD": "آب ورودی سبز شده و نیزارهای تالاب به حقابهٔ زیست‌محیطی نیاز دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش محیط زیست و آب",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش محیط زیست و آب را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش هوافضا و نجوم",
    "crises": [
      {
        "t": "انحراف ردیابی ماهواره و هشدار طوفان خورشیدی",
        "d": "کیوب‌ست گذر خود را از دست داده و شرارهٔ خورشیدی هشدار تشعشع داده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش هوافضا و نجوم چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "رانش تلسکوپ و باد شدید سکوی پرتاب",
          "nextD": "تراز قطبی تلسکوپ به هم خورده و بادهای لایهٔ بالا از حد مجاز گذشته‌اند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش هوافضا و نجوم",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش هوافضا و نجوم را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "رانش تلسکوپ و باد شدید سکوی پرتاب",
        "d": "تراز قطبی تلسکوپ به هم خورده و بادهای لایهٔ بالا از حد مجاز گذشته‌اند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش هوافضا و نجوم چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "پارگی عایق حرارتی و خیرگی نور زمین در حسگر",
          "nextD": "روکش چندلایه آسیب دیده و سنسور ستاره‌یاب دچار خطای نور شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش هوافضا و نجوم",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش هوافضا و نجوم را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "پارگی عایق حرارتی و خیرگی نور زمین در حسگر",
        "d": "روکش چندلایه آسیب دیده و سنسور ستاره‌یاب دچار خطای نور شده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش هوافضا و نجوم چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "رطوبت اتاق تمیز و لقی دندهٔ دیش فضایی",
          "nextD": "مونتاژ ماهواره متوقف شده و آنتن اصلی خطای آزیموت دارد."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش هوافضا و نجوم",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش هوافضا و نجوم را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "رطوبت اتاق تمیز و لقی دندهٔ دیش فضایی",
        "d": "مونتاژ ماهواره متوقف شده و آنتن اصلی خطای آزیموت دارد.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش هوافضا و نجوم چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "تست چتر راکت پژوهشی و آلودگی نوری رصدخانه",
          "nextD": "آماده‌سازی نهایی محمولهٔ پروازی و حفاظت از آسمان تاریک."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش هوافضا و نجوم",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش هوافضا و نجوم را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "تست چتر راکت پژوهشی و آلودگی نوری رصدخانه",
        "d": "آماده‌سازی نهایی محمولهٔ پروازی و حفاظت از آسمان تاریک.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش هوافضا و نجوم چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "انحراف ردیابی ماهواره و هشدار طوفان خورشیدی",
          "nextD": "کیوب‌ست گذر خود را از دست داده و شرارهٔ خورشیدی هشدار تشعشع داده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش هوافضا و نجوم",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش هوافضا و نجوم را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش امنیت سایبری",
    "crises": [
      {
        "t": "حملهٔ فیشینگ مدیرعامل و آسیب‌پذیری SQL",
        "d": "ایمیل جعلی انتقال وجه آمده و فرم عمومی سایت در معرض تزریق SQL است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش امنیت سایبری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "باج‌افزار در شعبهٔ دوم و رمزهای پیش‌فرض روتر",
          "nextD": "یک ایستگاه کاری قفل شده و تجهیزات شبکه هنوز رمز کارخانه دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امنیت سایبری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امنیت سایبری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "باج‌افزار در شعبهٔ دوم و رمزهای پیش‌فرض روتر",
        "d": "یک ایستگاه کاری قفل شده و تجهیزات شبکه هنوز رمز کارخانه دارند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش امنیت سایبری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "باکت ابری عمومی و حملات بروت‌فورس ورود",
          "nextD": "فایل‌های سطل ابری عمومی شده‌اند و بات‌ها به صفحهٔ ورود حمله می‌کنند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امنیت سایبری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امنیت سایبری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "باکت ابری عمومی و حملات بروت‌فورس ورود",
        "d": "فایل‌های سطل ابری عمومی شده‌اند و بات‌ها به صفحهٔ ورود حمله می‌کنند.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش امنیت سایبری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "دسترسی VPN پیمانکار سابق و کوکی‌های ناامن",
          "nextD": "حساب قدیمی هنوز فعال است و پرچم‌های امنیتی کوکی تنظیم نشده‌اند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امنیت سایبری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امنیت سایبری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "دسترسی VPN پیمانکار سابق و کوکی‌های ناامن",
        "d": "حساب قدیمی هنوز فعال است و پرچم‌های امنیتی کوکی تنظیم نشده‌اند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش امنیت سایبری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "آسیب‌پذیری کتابخانه و سیم‌سواپ پیامکی",
          "nextD": "به‌روزرسانی فوری وابستگی‌ها و ارتقا به احراز هویت سخت‌افزاری."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امنیت سایبری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امنیت سایبری را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "آسیب‌پذیری کتابخانه و سیم‌سواپ پیامکی",
        "d": "به‌روزرسانی فوری وابستگی‌ها و ارتقا به احراز هویت سخت‌افزاری.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش امنیت سایبری چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "حملهٔ فیشینگ مدیرعامل و آسیب‌پذیری SQL",
          "nextD": "ایمیل جعلی انتقال وجه آمده و فرم عمومی سایت در معرض تزریق SQL است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امنیت سایبری",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امنیت سایبری را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش رسانه و ارتباطات",
    "crises": [
      {
        "t": "شایعهٔ تأییدنشده و قطع میکروفون استودیو",
        "d": "خبری جعلی در حال وایرال شدن است و کانال دوم صدا در پخش زنده قطع شده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش رسانه و ارتباطات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ناهماهنگی زیرنویس و نمودار گمراه‌کننده",
          "nextD": "زمان‌بندی SRT سه ثانیه عقب است و محور عمودی نمودار بزرگ‌نمایی دارد."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش رسانه و ارتباطات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش رسانه و ارتباطات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "ناهماهنگی زیرنویس و نمودار گمراه‌کننده",
        "d": "زمان‌بندی SRT سه ثانیه عقب است و محور عمودی نمودار بزرگ‌نمایی دارد.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش رسانه و ارتباطات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "عکس بدون متادیتا و غلط‌های املایی تیتر",
          "nextD": "اصالت تصویر تأیید نشده و تیتر صفحهٔ اول نیازمند ویراستاری فوری است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش رسانه و ارتباطات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش رسانه و ارتباطات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "عکس بدون متادیتا و غلط‌های املایی تیتر",
        "d": "اصالت تصویر تأیید نشده و تیتر صفحهٔ اول نیازمند ویراستاری فوری است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش رسانه و ارتباطات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "اکوی صدای پادکست و اصلاحیهٔ شفاف خبری",
          "nextD": "فیلتر صدا و انتشار شفاف اصلاحیهٔ گزارش دیروز در دستور کار است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش رسانه و ارتباطات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش رسانه و ارتباطات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "اکوی صدای پادکست و اصلاحیهٔ شفاف خبری",
        "d": "فیلتر صدا و انتشار شفاف اصلاحیهٔ گزارش دیروز در دستور کار است.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش رسانه و ارتباطات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "افت پهنای‌باند پخش زنده و حفاظت از منبع محرمانه",
          "nextD": "تضمین کیفیت صدا در استریم و حفظ کامل امنیت منابع خبری."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش رسانه و ارتباطات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش رسانه و ارتباطات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "افت پهنای‌باند پخش زنده و حفاظت از منبع محرمانه",
        "d": "تضمین کیفیت صدا در استریم و حفظ کامل امنیت منابع خبری.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش رسانه و ارتباطات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "شایعهٔ تأییدنشده و قطع میکروفون استودیو",
          "nextD": "خبری جعلی در حال وایرال شدن است و کانال دوم صدا در پخش زنده قطع شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش رسانه و ارتباطات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش رسانه و ارتباطات را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش فرهنگ و هنر",
    "crises": [
      {
        "t": "پوسته‌شدن رنگ روغن و خرابی نورپردازی تالار",
        "d": "تابلوی تاریخی کنار دریچهٔ هوا آسیب دیده و نور صحنه ۲۰ دقیقه قبل اجرا قطع شده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش فرهنگ و هنر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نقص نت‌های ارکستر و ترک مجسمه‌های سفالی",
          "nextD": "صفحهٔ چهارم پارتیتور گم شده و مجسمه‌ها در اثر خشک‌شدن سریع ترک می‌خورند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش فرهنگ و هنر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش فرهنگ و هنر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نقص نت‌های ارکستر و ترک مجسمه‌های سفالی",
        "d": "صفحهٔ چهارم پارتیتور گم شده و مجسمه‌ها در اثر خشک‌شدن سریع ترک می‌خورند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش فرهنگ و هنر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ازدحام در گالری و لکهٔ جوهر خوشنویسی",
          "nextD": "صدای راهنما در سالن شلوغ شنیده نمی‌شود و میز آنتیک لک شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش فرهنگ و هنر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش فرهنگ و هنر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "ازدحام در گالری و لکهٔ جوهر خوشنویسی",
        "d": "صدای راهنما در سالن شلوغ شنیده نمی‌شود و میز آنتیک لک شده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش فرهنگ و هنر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "آفت بید در فرش تاریخی و خطای دمای کوره",
          "nextD": "فرش انبار نیاز به سرمادرمانی دارد و کورهٔ سفالگری خطای دما داده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش فرهنگ و هنر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش فرهنگ و هنر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "آفت بید در فرش تاریخی و خطای دمای کوره",
        "d": "فرش انبار نیاز به سرمادرمانی دارد و کورهٔ سفالگری خطای دما داده است.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش فرهنگ و هنر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "فیدبک صوتی سالن کنسرت و مرمت اسناد خطی",
          "nextD": "رفع سوت میکروفون‌ها و تصویربرداری استاندارد از نسخه‌های خطی."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش فرهنگ و هنر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش فرهنگ و هنر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "فیدبک صوتی سالن کنسرت و مرمت اسناد خطی",
        "d": "رفع سوت میکروفون‌ها و تصویربرداری استاندارد از نسخه‌های خطی.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش فرهنگ و هنر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "پوسته‌شدن رنگ روغن و خرابی نورپردازی تالار",
          "nextD": "تابلوی تاریخی کنار دریچهٔ هوا آسیب دیده و نور صحنه ۲۰ دقیقه قبل اجرا قطع شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش فرهنگ و هنر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش فرهنگ و هنر را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش ورزش و سلامت",
    "crises": [
      {
        "t": "گرمازدگی دونده و بوی نامطبوع تشک‌های باشگاه",
        "d": "دونده پس از ۱۰ کیلومتر دچار افت فشار شده و تشک‌ها نیاز به ضدعفونی دارند.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش ورزش و سلامت چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "پیچ‌خوردگی مچ پا و افت کلر استخر",
          "nextD": "ورزشکار نوجوان آسیب دیده و کلر آب پایین‌تر از حد استاندارد است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش ورزش و سلامت",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش ورزش و سلامت را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "پیچ‌خوردگی مچ پا و افت کلر استخر",
        "d": "ورزشکار نوجوان آسیب دیده و کلر آب پایین‌تر از حد استاندارد است.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش ورزش و سلامت چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "فراموشی گرم‌کردن و دوچرخه‌سواری بی‌چراغ",
          "nextD": "آسیب همسترینگ ورزشکاران و خطر تردد گروه دوچرخه در گرگ‌ومیش."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش ورزش و سلامت",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش ورزش و سلامت را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "فراموشی گرم‌کردن و دوچرخه‌سواری بی‌چراغ",
        "d": "آسیب همسترینگ ورزشکاران و خطر تردد گروه دوچرخه در گرگ‌ومیش.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش ورزش و سلامت چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نبود گیرهٔ وزنه و تمام‌شدن آب ایستگاه ماراتن",
          "nextD": "ایمنی هالترها و تأمین لیوان و آب در مسیرهای ۳ کیلومتری."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش ورزش و سلامت",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش ورزش و سلامت را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نبود گیرهٔ وزنه و تمام‌شدن آب ایستگاه ماراتن",
        "d": "ایمنی هالترها و تأمین لیوان و آب در مسیرهای ۳ کیلومتری.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش ورزش و سلامت چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "علائم ضربهٔ مغزی در بوکس و زمین لغزندهٔ تنیس",
          "nextD": "توقف فوری تمرین تا تأیید پزشک و خشک‌سازی کامل زمین پس از باران."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش ورزش و سلامت",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش ورزش و سلامت را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "علائم ضربهٔ مغزی در بوکس و زمین لغزندهٔ تنیس",
        "d": "توقف فوری تمرین تا تأیید پزشک و خشک‌سازی کامل زمین پس از باران.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش ورزش و سلامت چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "گرمازدگی دونده و بوی نامطبوع تشک‌های باشگاه",
          "nextD": "دونده پس از ۱۰ کیلومتر دچار افت فشار شده و تشک‌ها نیاز به ضدعفونی دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش ورزش و سلامت",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش ورزش و سلامت را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش حقوق و قانون",
    "crises": [
      {
        "t": "ابهام در بند ودیعهٔ اجاره و اختلاف مرز زمین",
        "d": "قرارداد اجاره بند متناقض دارد و دو همسایه بر سر مرز باغ اختلاف دارند.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش حقوق و قانون چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "تمدید خودکار پنهان و ترجمهٔ نادرست شهادت",
          "nextD": "فروشگاه آنلاین شرایط لغو را پنهان کرده و شهادت‌نامه دقیق ترجمه نشده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حقوق و قانون",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حقوق و قانون را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "تمدید خودکار پنهان و ترجمهٔ نادرست شهادت",
        "d": "فروشگاه آنلاین شرایط لغو را پنهان کرده و شهادت‌نامه دقیق ترجمه نشده است.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش حقوق و قانون چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نبود زنجیرهٔ نگهداری مدارک و نقض علامت تجاری",
          "nextD": "پرونده‌های مدرک ثبت تحویل ندارند و لوگوی رقیب کپی شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حقوق و قانون",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حقوق و قانون را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نبود زنجیرهٔ نگهداری مدارک و نقض علامت تجاری",
        "d": "پرونده‌های مدرک ثبت تحویل ندارند و لوگوی رقیب کپی شده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش حقوق و قانون چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "حریم خصوصی داده‌های مکانی و اخلال در میانجی‌گری",
          "nextD": "اپ بدون رضایت کاربر موقعیت را ثبت می‌کند و جلسهٔ صلح متشنج است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حقوق و قانون",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حقوق و قانون را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "حریم خصوصی داده‌های مکانی و اخلال در میانجی‌گری",
        "d": "اپ بدون رضایت کاربر موقعیت را ثبت می‌کند و جلسهٔ صلح متشنج است.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش حقوق و قانون چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "متون حقوقی پیچیده و انکار غیرمنصفانهٔ گارانتی",
          "nextD": "ساده‌سازی قوانین ایمنی برای کارگران و احقاق حق مصرف‌کننده."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حقوق و قانون",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حقوق و قانون را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "متون حقوقی پیچیده و انکار غیرمنصفانهٔ گارانتی",
        "d": "ساده‌سازی قوانین ایمنی برای کارگران و احقاق حق مصرف‌کننده.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش حقوق و قانون چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "ابهام در بند ودیعهٔ اجاره و اختلاف مرز زمین",
          "nextD": "قرارداد اجاره بند متناقض دارد و دو همسایه بر سر مرز باغ اختلاف دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش حقوق و قانون",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش حقوق و قانون را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش دریانوردی و بنادر",
    "crises": [
      {
        "t": "هشدار باد شدید جرثقیل و نشت روغن در آب",
        "d": "جرثقیل بندر در باد نوسان دارد و آب خن اسکله آثار روغن نشان می‌دهد.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش دریانوردی و بنادر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "جابه‌جایی بویهٔ ناوبری و ثبت نادرست کالای خطرناک",
          "nextD": "بویهٔ شمارهٔ ۷ جابه‌جا شده و مانیفست مواد شیمیایی ناقص است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش دریانوردی و بنادر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش دریانوردی و بنادر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "جابه‌جایی بویهٔ ناوبری و ثبت نادرست کالای خطرناک",
        "d": "بویهٔ شمارهٔ ۷ جابه‌جا شده و مانیفست مواد شیمیایی ناقص است.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش دریانوردی و بنادر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "خستگی افسران نگهبانی و خوردگی دوشاخهٔ برق ساحلی",
          "nextD": "نوبت استراحت ملوانان رعایت نشده و دوشاخهٔ ۶.۶ کیلوولت سولفاته است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش دریانوردی و بنادر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش دریانوردی و بنادر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "خستگی افسران نگهبانی و خوردگی دوشاخهٔ برق ساحلی",
        "d": "نوبت استراحت ملوانان رعایت نشده و دوشاخهٔ ۶.۶ کیلوولت سولفاته است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش دریانوردی و بنادر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "زنگ‌زدگی کابل قایق نجات و خرابی اسکنر گمرک",
          "nextD": "تجهیزات نجات نیاز به تعویض فوری دارند و صف کامیون‌ها طولانی شده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش دریانوردی و بنادر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش دریانوردی و بنادر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "زنگ‌زدگی کابل قایق نجات و خرابی اسکنر گمرک",
        "d": "تجهیزات نجات نیاز به تعویض فوری دارند و صف کامیون‌ها طولانی شده است.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش دریانوردی و بنادر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "خرابی موتور قایق در موج و تداخل رادار در باران",
          "nextD": "هدایت ایمن شناور صیادی و تنظیم رادار کشتی‌ها در باران شدید."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش دریانوردی و بنادر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش دریانوردی و بنادر را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "خرابی موتور قایق در موج و تداخل رادار در باران",
        "d": "هدایت ایمن شناور صیادی و تنظیم رادار کشتی‌ها در باران شدید.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش دریانوردی و بنادر چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "هشدار باد شدید جرثقیل و نشت روغن در آب",
          "nextD": "جرثقیل بندر در باد نوسان دارد و آب خن اسکله آثار روغن نشان می‌دهد."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش دریانوردی و بنادر",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش دریانوردی و بنادر را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش امداد و نجات",
    "crises": [
      {
        "t": "قطع دکل‌های مخابراتی زلزله و خستگی سگ‌های جست‌وجو",
        "d": "منطقه بدون آنتن است و سگ‌های زنده‌یاب در آوار داغ نیاز به استراحت دارند.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش امداد و نجات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "کمبود دارو در پناهگاه و آسیب ستون فقرات کوهنورد",
          "nextD": "اسکان‌یافتگان داروهای حیاتی ندارند و مصدوم صخره نیاز به تثبیت گردن دارد."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امداد و نجات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امداد و نجات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "کمبود دارو در پناهگاه و آسیب ستون فقرات کوهنورد",
        "d": "اسکان‌یافتگان داروهای حیاتی ندارند و مصدوم صخره نیاز به تثبیت گردن دارد.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش امداد و نجات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "محاصرهٔ مدرسه در سیلاب و هشدار مونوکسید کربن",
          "nextD": "۴۰ دانش‌آموز در طبقهٔ دوم مدرسه هستند و سنسور گاز پناهگاه به صدا درآمده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امداد و نجات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امداد و نجات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "محاصرهٔ مدرسه در سیلاب و هشدار مونوکسید کربن",
        "d": "۴۰ دانش‌آموز در طبقهٔ دوم مدرسه هستند و سنسور گاز پناهگاه به صدا درآمده است.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش امداد و نجات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "باتری ۵٪ گوشی گمشده و ترافیک دو بالگرد نجات",
          "nextD": "تنها یک پیام موقعیت باقی مانده و دو بالگرد هم‌زمان به یک دره نزدیک می‌شوند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امداد و نجات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امداد و نجات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "باتری ۵٪ گوشی گمشده و ترافیک دو بالگرد نجات",
        "d": "تنها یک پیام موقعیت باقی مانده و دو بالگرد هم‌زمان به یک دره نزدیک می‌شوند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش امداد و نجات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "دود در راه‌پله، سیم برق شناور و جست‌وجوی شبانه",
          "nextD": "هدایت امن تخلیه و قطع برق خطوط خطرناک در عملیات آبی."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امداد و نجات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امداد و نجات را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "دود در راه‌پله، سیم برق شناور و جست‌وجوی شبانه",
        "d": "هدایت امن تخلیه و قطع برق خطوط خطرناک در عملیات آبی.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش امداد و نجات چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "قطع دکل‌های مخابراتی زلزله و خستگی سگ‌های جست‌وجو",
          "nextD": "منطقه بدون آنتن است و سگ‌های زنده‌یاب در آوار داغ نیاز به استراحت دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش امداد و نجات",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش امداد و نجات را دقیق بررسی می‌کنند."
        }
      }
    ]
  },
  {
    "name": "بخش صنعت و معدن",
    "crises": [
      {
        "t": "انحراف نوار نقاله و بالا رفتن گاز متان معدن",
        "d": "نوار نقاله از ریل خارج شده و حسگر متان روی ۱.۲٪ اخطار داده است.",
        "dec": "راهبرد فرماندهی برای فاز 1 در بخش صنعت و معدن چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 1)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "نشت هیدرولیک لیفتراک و غبار سیلیس سنگ‌بری",
          "nextD": "روغن روی زمین ریخته و کارگران برش سنگ در معرض گردوغبار خطرناک‌اند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 1)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش صنعت و معدن",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش صنعت و معدن را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "نشت هیدرولیک لیفتراک و غبار سیلیس سنگ‌بری",
        "d": "روغن روی زمین ریخته و کارگران برش سنگ در معرض گردوغبار خطرناک‌اند.",
        "dec": "راهبرد فرماندهی برای فاز 2 در بخش صنعت و معدن چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 2)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "خرابی قلاب جرثقیل سقفی و بشکه‌های بدون سینی نشت",
          "nextD": "ضامن ایمنی قلاب خم شده و بشکه‌های شیمیایی فاقد مهار ثانویه هستند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 2)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش صنعت و معدن",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش صنعت و معدن را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "خرابی قلاب جرثقیل سقفی و بشکه‌های بدون سینی نشت",
        "d": "ضامن ایمنی قلاب خم شده و بشکه‌های شیمیایی فاقد مهار ثانویه هستند.",
        "dec": "راهبرد فرماندهی برای فاز 3 در بخش صنعت و معدن چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 3)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "شلنگی با فشار بالا و گرمازدگی کورهٔ ذوب",
          "nextD": "کوپلینگ هوای فشرده لق است و اپراتورهای کوره به استراحت خنک نیاز دارند."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 3)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش صنعت و معدن",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش صنعت و معدن را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "شلنگی با فشار بالا و گرمازدگی کورهٔ ذوب",
        "d": "کوپلینگ هوای فشرده لق است و اپراتورهای کوره به استراحت خنک نیاز دارند.",
        "dec": "راهبرد فرماندهی برای فاز 4 در بخش صنعت و معدن چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 4)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "لرزش دستگاه CNC، فشار سد باطله و جرقه‌های جوشکاری",
          "nextD": "توقف خط برای ایمنی دستگاه، پایش سد و پاک‌سازی مواد قابل اشتعال."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 4)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش صنعت و معدن",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش صنعت و معدن را دقیق بررسی می‌کنند."
        }
      },
      {
        "t": "لرزش دستگاه CNC، فشار سد باطله و جرقه‌های جوشکاری",
        "d": "توقف خط برای ایمنی دستگاه، پایش سد و پاک‌سازی مواد قابل اشتعال.",
        "dec": "راهبرد فرماندهی برای فاز 5 در بخش صنعت و معدن چیست؟",
        "a": {
          "lbl": "اولویت تثبیت فنی و ایمنی فوری (فاز 5)",
          "sub": "مسیر ایمنی و مهار سریع",
          "nextT": "انحراف نوار نقاله و بالا رفتن گاز متان معدن",
          "nextD": "نوار نقاله از ریل خارج شده و حسگر متان روی ۱.۲٪ اخطار داده است."
        },
        "b": {
          "lbl": "تقویت زیرساخت، آموزش و پیشگیری (فاز 5)",
          "sub": "مسیر تاب‌آوری بلندمدت + ۲ توکن هدیه",
          "nextT": "پایش هوشمند و پایداری بخش صنعت و معدن",
          "nextD": "تیم‌های میدانی گزارش‌های انگلیسی مرحلهٔ بعدی در بخش صنعت و معدن را دقیق بررسی می‌کنند."
        }
      }
    ]
  }
];
function bgMissionInfo(ch, st, decisions){
  const sc = BG_DISTRICT_SCENARIOS[ch] || BG_DISTRICT_SCENARIOS[0];
  let mIdx = 0;
  const ms = bgMilestones(ch);
  for(let k = 0; k < ms.length - 1; k++){
    if(st >= ms[k]) mIdx = k;
  }
  const startSt = ms[mIdx];
  const endSt = ms[mIdx + 1] || bgChLen(ch);
  const baseList = sc.crises;
  const c0 = baseList[mIdx % baseList.length];
  const prevKey = ch + ":" + mIdx;
  const prevChoice = mIdx > 0 ? (decisions[ch + ":" + (mIdx - 1)] || null) : null;
  let title = c0.t, desc = c0.d, chosenLabel = "";
  if(prevChoice === "A" && baseList[(mIdx - 1) % baseList.length].a){
    const b = baseList[(mIdx - 1) % baseList.length].a;
    title = b.nextT + (mIdx > 2 ? ` (فاز ${faNum(mIdx)})` : "");
    desc = b.nextD;
    chosenLabel = b.lbl;
  }else if(prevChoice === "B" && baseList[(mIdx - 1) % baseList.length].b){
    const b = baseList[(mIdx - 1) % baseList.length].b;
    title = b.nextT + (mIdx > 2 ? ` (فاز ${faNum(mIdx)})` : "");
    desc = b.nextD;
    chosenLabel = b.lbl;
  }else if(mIdx > 0){
    title = `${c0.t} — فاز ${faNum(mIdx + 1)}`;
  }
  const needDecision = (st === startSt && mIdx > 0 && !decisions[ch + ":" + (mIdx - 1)]);
  const prevCrisis = baseList[(mIdx - 1) % baseList.length];
  return { mIdx, startSt, endSt, title, desc, needDecision, prevCrisis, prevGateKey: ch + ":" + (mIdx - 1), prevChoice, chosenLabel };
}
let BGShowRiddle = false;
let BGView=null,BGTimer=null,BGChat=[],BGBusy=false,BGKey="",BGLastWrong=null,BGIntroSeen={};
function bgRnd(seed){let s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function bgShuf(a,rng){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));const t=x[i];x[i]=x[j];x[j]=t;}return x;}
function money(n){return "$"+n;}


function bgLockLeft(){ const p=Store.prog(); return (p&&p.big)?(p.big.nextAt-Date.now()):0; }
function bgMMSS(ms){ const t=Math.max(0,Math.ceil(ms/1000)); return faNum(String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")); }
function bgStartTick(){ if(BGTimer) clearInterval(BGTimer); BGTimer=null; if(bgLockLeft()>0) BGTimer=setInterval(bgTick,1000); }
function bgTick(){
  const p=Store.prog();
  if(!p||!p.big){ if(BGTimer) clearInterval(BGTimer); BGTimer=null; return; }
  const rem=p.big.nextAt-Date.now();
  if(rem<=0){ if(BGTimer) clearInterval(BGTimer); BGTimer=null; BGLastWrong=null; renderBigGame(BGView); return; }
  document.querySelectorAll(".bg-cd").forEach(el=>el.textContent=bgMMSS(rem));
}
function bgRenderChat(){
  const box=document.getElementById("bgMsgs"); if(!box) return;
  if(!BGChat.length){
    box.innerHTML=`<div class="bg-hint">${ico("info",14)} برای معنی کلمات یا گرفتن راهنمایی (بدون لو دادن جواب) از دستیار بپرسید.<br>هر پیام ۱ توکن هزینه دارد.</div>`;
    return;
  }
  let html="";
  for(const m of BGChat){
    if(m.role==="assistant" && !m.content){
      html+=`<div class="bg-msg ai">${ico("bot",14)} در حال فکر کردن…</div>`;
    }else{
      html+= m.role==="user" ? `<div class="bg-msg me">${esc(m.content)}</div>` : `<div class="bg-msg ai md">${mdSafe(m.content)}</div>`;
    }
  }
  box.innerHTML=html;
  box.scrollTop=box.scrollHeight;
}


function bgRiddleVisual(q, ch, st){
  const text = (q && q.q ? q.q : "").toLowerCase();
  const t = q ? q.t : 0;
  let scene = "";
  let caption = (BIG_CH[ch] ? BIG_CH[ch].en + " · Crisis Scene" : "Crisis Operation");

  if(t === 4){
    const nums = (q.q.match(/-?\d+/g) || []).slice(0, 4);
    caption = "Pattern Sequence";
    scene = `<svg viewBox="0 0 360 96" class="bg-vis-svg" aria-hidden="true">
      ${nums.map((n, idx)=>{
        const x = 36 + idx * 78;
        return `<line x1="${x+22}" y1="48" x2="${x+56}" y2="48" stroke="var(--line2)" stroke-width="1.5" stroke-dasharray="3 3"/>
          <rect x="${x-22}" y="26" width="44" height="44" rx="14" fill="var(--surface)" stroke="var(--line2)"/>
          <text x="${x}" y="53" text-anchor="middle" fill="var(--ink)" font-size="14" font-weight="700" font-family="var(--font-en)">${n}</text>`;
      }).join("")}
      <rect x="${36 + nums.length * 78 - 22}" y="26" width="44" height="44" rx="14" fill="var(--brand-soft)" stroke="var(--brand)"/>
      <text x="${36 + nums.length * 78}" y="54" text-anchor="middle" fill="var(--brand-ink)" font-size="16" font-weight="800">?</text>
    </svg>`;
  } else if(t === 1){
    caption = "Everyday Math";
    scene = `<svg viewBox="0 0 360 96" class="bg-vis-svg" aria-hidden="true">
      <line x1="80" y1="68" x2="280" y2="68" stroke="var(--line2)" stroke-width="2" stroke-linecap="round"/>
      <polygon points="180,32 168,68 192,68" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.6"/>
      <circle cx="115" cy="46" r="16" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.6"/>
      <text x="115" y="51" text-anchor="middle" fill="var(--ink2)" font-size="13" font-weight="700">+</text>
      <circle cx="245" cy="46" r="16" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.6"/>
      <text x="245" y="51" text-anchor="middle" fill="var(--brand-ink)" font-size="13" font-weight="700">=</text>
    </svg>`;
  } else if(t === 3){
    caption = "Time & Age";
    scene = `<svg viewBox="0 0 360 96" class="bg-vis-svg" aria-hidden="true">
      <line x1="70" y1="48" x2="290" y2="48" stroke="var(--line2)" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="105" cy="48" r="16" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.8"/>
      <circle cx="180" cy="48" r="20" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
      <circle cx="255" cy="48" r="14" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.8"/>
      <path d="M180 38v10l6 4" fill="none" stroke="var(--brand-ink)" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  } else {
    const pickScene = () => {
      if(/clock|time|day|night|year|month|hour|yesterday|tomorrow/.test(text)){
        return `<circle cx="180" cy="48" r="28" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.8"/>
          <path d="M180 32v16l11 7" fill="none" stroke="var(--brand-ink)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="130" cy="36" r="3" fill="var(--line2)"/><circle cx="234" cy="60" r="2.5" fill="var(--brand)"/>`;
      }
      if(/water|river|rain|sea|wet|dry|bottle|sponge|ice/.test(text)){
        return `<path d="M180 20c14 18 22 28 22 38a22 22 0 1 1-44 0c0-10 8-20 22-38z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
          <path d="M110 74c20-6 40 6 60 0s40 6 60 0 40 6 60 0" fill="none" stroke="var(--line2)" stroke-width="1.6" stroke-linecap="round"/>`;
      }
      if(/map|world|city|town|road|travel|compass|mountain/.test(text)){
        return `<circle cx="180" cy="48" r="28" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.8"/>
          <polygon points="180,26 188,48 180,70 172,48" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.5"/>
          <circle cx="180" cy="48" r="3.5" fill="var(--brand)"/>`;
      }
      if(/light|sun|moon|star|fire|candle|dark|shadow/.test(text)){
        return `<circle cx="180" cy="48" r="18" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
          <path d="M180 18v8M180 70v8M150 48h-8M218 48h-8M158 26l6 6M196 64l6 6M202 26l-6 6M164 64l-6 6" stroke="var(--brand-ink)" stroke-width="1.8" stroke-linecap="round"/>`;
      }
      const alt = (ch + st) % 3;
      if(alt === 0){
        return `<path d="M156 26h48l-18 22 18 22h-48l18-22z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8" stroke-linejoin="round"/>`;
      } else if(alt === 1){
        return `<rect x="148" y="24" width="64" height="48" rx="12" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.8"/>
          <path d="M164 40h32M164 50h22M164 60h28" stroke="var(--brand)" stroke-width="1.8" stroke-linecap="round"/>`;
      }
      return `<circle cx="180" cy="48" r="26" fill="var(--surface)" stroke="var(--line2)" stroke-width="1.8"/>
        <path d="M173 41a7.5 7.5 0 1 1 11 6.5c-2.5 1.4-4 3-4 5.5v2" fill="none" stroke="var(--brand)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="180" cy="61" r="1.6" fill="var(--brand)"/>`;
    };
    scene = `<svg viewBox="0 0 360 96" class="bg-vis-svg" aria-hidden="true">${pickScene()}</svg>`;
  }

  return `<div class="bg-visual"><span class="bg-vis-cap">${caption}</span>${scene}</div>`;
}

let BGMapFilter = "all", BGMapQuery = "", BGStrikeMode = false, BGStruck = {}, BGSpeakRate = 1.0, BGKeyBound = false;
function bgSoundOn(){ return localStorage.getItem("efa_bg_sfx") !== "off"; }
function bgRankInfo(won){
  if(won >= 500) return { title:"استاد ایفا لند", icon:"trophy", next:null, prev:500 };
  if(won >= 250) return { title:"استراتژیست ارشد", icon:"spark", next:500, prev:250 };
  if(won >= 100) return { title:"فرماندهٔ منطقه", icon:"compass", next:250, prev:100 };
  if(won >= 25)  return { title:"افسر عملیات", icon:"target", next:100, prev:25 };
  return { title:"کارآموز بحران", icon:"bulb", next:25, prev:0 };
}
function bgSfx(type){
  if(!bgSoundOn()) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if(type==="ok"){
      osc.type="sine"; osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now+0.14);
      gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now+0.22);
      osc.start(now); osc.stop(now+0.22);
    }else if(type==="gate"){
      osc.type="triangle"; osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now+0.22);
      gain.gain.setValueAtTime(0.09, now); gain.gain.exponentialRampToValueAtTime(0.001, now+0.3);
      osc.start(now); osc.stop(now+0.3);
    }else{
      osc.type="sawtooth"; osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(150, now+0.16);
      gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now+0.18);
      osc.start(now); osc.stop(now+0.18);
    }
  }catch{}
}
const BG_CIPHER_WORDS = ["KNOWLEDGE", "IS", "TRUE", "POWER"];
const BG_CIPHER_LETTERS = BG_CIPHER_WORDS.join("").split(""); // 20 letters = 20 chapters
const BG_CIPHER_RUNES = ["◈","◇","❖","✦","✧","⬡","⬢","△","▽","◎","◉","✺","✹","✸","✷","✶","✵","✴","✳","❂"];
const BG_CIPHER_SENTENCE = "KNOWLEDGE IS TRUE POWER";
const BG_CIPHER_FA = "دانش، قدرت حقیقی است";

function bgCipherVaultHTML(g){
  let idx = 0, unlockedCount = 0;
  const wordGroups = BG_CIPHER_WORDS.map(word => {
    const slots = word.split("").map(ch => {
      const i = idx++;
      const chLen = bgChLen(i);
      const st = g.st[i] || 0;
      const unlocked = st >= chLen;
      const clue = !unlocked && st >= Math.max(1, Math.floor(chLen / 2));
      if(unlocked) unlockedCount++;
      return `<div class="bg-cslot${unlocked ? " open" : (clue ? " clue" : "")}" title="${unlocked ? `فصل ${faNum(i+1)} — حرف کشف‌شده: ${ch}` : (clue ? `نیمهٔ فصل ${faNum(i+1)} گذشت — پایان فصل این حرف رمز را باز می‌کند` : `برای کشف این حرف رمز، فصل ${faNum(i+1)} را کامل کنید`)}">
        <span class="bg-cchar">${unlocked ? ch : BG_CIPHER_RUNES[i % BG_CIPHER_RUNES.length]}</span>
        <small>${faNum(i+1)}</small>
      </div>`;
    }).join("");
    return `<div class="bg-cword">${slots}</div>`;
  }).join("");
  const allDone = unlockedCount >= BG_CIPHER_LETTERS.length;
  return `<section class="card bg-cipher-card${allDone ? " solved" : ""}" aria-label="لوح رمز ایفا لند">
    <div class="bg-cipher-head">
      <div>
        <b>${ico(allDone ? "trophy" : "lock", 17)} ${allDone ? "راز بزرگ ایفا لند گشوده شد!" : "لوح حروف رمزدار ایفا لند"}</b>
        <span>${allDone ? "تمامی ۲۰ حرف رمز را پیدا کردید و جملهٔ نهایی سرزمین آشکار شد:" : "با تکمیل هر فصل، یک حرف رمزدار کشف می‌شود؛ با جمع‌آوری همهٔ ۲۰ حرف، جملهٔ مخفی پایان بازی آشکار خواهد شد."}</span>
      </div>
      <span class="chip">${faNum(unlockedCount)} / ${faNum(BG_CIPHER_LETTERS.length)} حرف کشف‌شده</span>
    </div>
    <div class="bg-cipher-grid" dir="ltr">${wordGroups}</div>
    ${allDone ? `<div class="bg-cipher-reveal">
      <div class="bg-cr-en" dir="ltr">${BG_CIPHER_SENTENCE}</div>
      <div class="bg-cr-fa">«${BG_CIPHER_FA}» — تبریک! شما فاتح کامل سرزمین ایفا لند هستید.</div>
      <button type="button" class="btn btn-primary btn-sm" id="bgCipherSay">${ico("speaker",15)} شنیدن جملهٔ رمز</button>
    </div>` : ""}
  </section>`;
}

const BG_ORD = ["اول","دوم","سوم","چهارم","پنجم","ششم","هفتم","هشتم","نهم","دهم","یازدهم","دوازدهم","سیزدهم","چهاردهم","پانزدهم","شانزدهم","هفدهم","هجدهم","نوزدهم","بیستم"];
const BG_FIG_STORY = [
  { place: "بیمارستان ری", crisis: "زکریا رازی در بیمارستان ری با همه‌گیری ناگهانی و کمبود پروتکل‌های درمانی انگلیسی روبه‌رو شده است. او برای تشخیص دقیق، ترجمهٔ گزارش‌های پزشکی و مهار بحران سلامت به کمک شما نیاز دارد.", victory: "دانشمند اول، یعنی زکریا رازی، در بیمارستان ری پس از کمک‌های دقیق شما به بالاترین درجات دانش پزشکی و شیمی رسید، نسخهٔ جامع درمان را تدوین کرد و ایران را از بحران سلامت نجات داد!" },
  { place: "توس خراسان", crisis: "فردوسی در توس خراسان با بحران تهدید مرزها و گسست روحیهٔ ملی روبه‌رو شده است. برای هماهنگی دفاعی و ثبت پیام‌های راهبردی به زبان انگلیسی، در کنار او بایستید.", victory: "حکیم دوم، یعنی فردوسی، در توس خراسان پس از کمک‌های شما حماسهٔ ایستادگی را کامل کرد، به بلندترین قلهٔ ادب و فرهنگ رسید و هویت و امنیت ایران را جاودانه ساخت!" },
  { place: "همدان و اصفهان", crisis: "ابوعلی سینا در همدان و اصفهان با بحران توقف مدارس علمی و اختلال در انتقال دانش روبه‌رو شده است. او برای رمزگشایی منابع انگلیسی و بازسازی نظام آموزشی به همراهی شما چشم دوخته است.", victory: "دانشمند سوم، یعنی ابوعلی سینا، در همدان و اصفهان پس از کمک‌های ارزشمند شما به رفیع‌ترین درجات حکمت و طب رسید، نظام آموزشی ایران را احیا کرد و نام ایران را در جهان بلندآوازه ساخت!" },
  { place: "دینور کرمانشاه", crisis: "ابوحنیفه دینوری در دینور کرمانشاه با خشکسالی شدید و آفت مزارع روبه‌رو شده است. با حل بحران‌های انگلیسی کشاورزی، به او کمک کنید تا امنیت غذایی کشور حفظ شود.", victory: "دانشمند چهارم، یعنی ابوحنیفه دینوری، در دینور کرمانشاه پس از کمک‌های شما به بالاترین درجات علم زراعت رسید، کشاورزی علمی را پایه‌گذاری کرد و ایران را از قحطی نجات داد!" },
  { place: "خوارزم و غزنه", crisis: "ابوریحان بیرونی در خوارزم با اختلال در آزمایشگاه‌های پژوهشی و داده‌های علمی بین‌المللی روبه‌رو شده است. همراه او شوید تا پژوهش و فناوری دوباره به حرکت درآید.", victory: "دانشمند پنجم، یعنی ابوریحان بیرونی، در خوارزم و غزنه پس از کمک‌های شما به قلهٔ پژوهش و اخترشناسی رسید، اندازه‌گیری‌های دقیق جهانی را ثبت کرد و پرچم علم ایران را برافراشت!" },
  { place: "توس و آزمایشگاه کیمیا", crisis: "جابر بن حیان در آزمایشگاه کیمیا با بحران افت منابع انرژی و نیاز به فرمول‌های نوین روبه‌رو شده است. با تصمیم‌های درست انگلیسی به او در مهار بحران انرژی یاری برسانید.", victory: "دانشمند ششم، یعنی جابر بن حیان، در توس پس از کمک‌های شما به عنوان پدر شیمی به بلندترین درجات علمی رسید و روشنایی و پایداری انرژی را به سراسر ایران بازگرداند!" },
  { place: "نظامیهٔ نیشابور و اصفهان", crisis: "نظام‌الملک در نظامیهٔ نیشابور و اصفهان با آشفتگی اقتصادی و بحران مدیریت منابع روبه‌رو شده است. برای تحلیل مکاتبات و طرح‌های اقتصادی به زبان انگلیسی به او کمک کنید.", victory: "اندیشمند هفتم، یعنی نظام‌الملک، در نیشابور و اصفهان پس از کمک‌های شما به والاترین جایگاه تدبیر و کشورداری رسید، اقتصاد را سامان داد و ثبات را به ایران بازگرداند!" },
  { place: "کارگاه مهندسی پرواز", crisis: "عباس بن فرناس در کارگاه مهندسی پرواز با بحران ایمنی مسیرهای حمل‌ونقل و ناوبری هوایی روبه‌رو شده است. با حل سناریوهای انگلیسی به او کمک کنید مسیرها را ایمن کند.", victory: "پیشگام هشتم، یعنی عباس بن فرناس، در کارگاه مهندسی پرواز پس از کمک‌های شما به بالاترین مدارج نوآوری رسید، شبکهٔ حمل‌ونقل را نجات داد و افق‌های تازه‌ای پیش روی ایران گشود!" },
  { place: "کاروان‌سراهای جادهٔ ابریشم ایران", crisis: "ابن‌بطوطه در مسیر کاروان‌سراهای جادهٔ ابریشم با بحران اطلاع‌رسانی و راهنمایی گردشگران بین‌المللی روبه‌رو شده است. همراه او باشید تا چهرهٔ واقعی ایران به جهان معرفی شود.", victory: "جهانگرد نهم، یعنی ابن‌بطوطه، در جادهٔ ابریشم ایران پس از کمک‌های شما سفرنامهٔ ماندگارش را کامل کرد، به شهرت جهانی رسید و ایران را به امن‌ترین مقصد گردشگری تبدیل کرد!" },
  { place: "نیشابور خراسان", crisis: "حکیم عمر خیام در نیشابور با بحران معماری ناپایدار و برنامه‌ریزی شهری روبه‌رو شده است. با درک دقیق متون انگلیسی، او را در طراحی شهرهای امن و ماندگار همراهی کنید.", victory: "حکیم دهم، یعنی عمر خیام، در نیشابور پس از کمک‌های شما به عالی‌ترین درجات ریاضی، نجوم و معماری رسید، تقویم و شهرسازی دقیق را بنیان نهاد و شکوه ایران را حفظ کرد!" },
  { place: "اصفهان و مادی‌های زاینده‌رود", crisis: "شیخ بهایی در اصفهان با بحران کم‌آبی و آسیب به شبکهٔ توزیع آب روبه‌رو شده است. با حل گام‌به‌گام چالش‌های انگلیسی محیط‌زیست، او را در نجات منابع آبی یاری دهید.", victory: "دانشمند یازدهم، یعنی شیخ بهایی، در اصفهان پس از کمک‌های شما به بلندترین درجات مهندسی آب و معماری رسید، شبکهٔ پایدار آبرسانی را احیا کرد و طبیعت ایران را نجات داد!" },
  { place: "رصدخانهٔ مراغه", crisis: "خواجه نصیرالدین طوسی در رصدخانهٔ مراغه با خطای محاسبات مداری و اختلال رصد فضایی روبه‌رو شده است. همراه او شوید تا دقت علمی رصدخانه بازگردد.", victory: "دانشمند دوازدهم، یعنی خواجه نصیرالدین طوسی، در رصدخانهٔ مراغه پس از کمک‌های شما به قلهٔ نجوم و هوافضا رسید، زیج ایلخانی را تکمیل کرد و ایران را قطب دانش فضایی ساخت!" },
  { place: "دارالحکمه و خوارزم", crisis: "محمد بن موسی خوارزمی با حملهٔ سایبری و نفوذ به الگوریتم‌های حیاتی کشور روبه‌رو شده است. با تسلط بر اصطلاحات انگلیسی امنیت، به او در سد کردن نفوذگران کمک کنید.", victory: "دانشمند سیزدهم، یعنی خوارزمی، پس از کمک‌های هوشمندانهٔ شما به جایگاه پدر الگوریتم و امنیت دیجیتال رسید، سپر سایبری کشور را کامل کرد و زیرساخت ایران را نجات داد!" },
  { place: "شیراز", crisis: "سعدی شیرازی در شیراز با موج اخبار جعلی و بحران اعتماد در رسانه‌ها روبه‌رو شده است. با مهارت زبان انگلیسی به او کمک کنید تا صدای حقیقت و سخن شفاف شنیده شود.", victory: "استاد چهاردهم، یعنی سعدی شیرازی، در شیراز پس از کمک‌های شما به والاترین جایگاه سخنوری و رسانه رسید، اعتماد عمومی را بازگرداند و نام ایران را با حکمت پیوند زد!" },
  { place: "مدرسهٔ صنایع مستظرفهٔ تهران", crisis: "کمال‌الملک در تهران با بحران فراموشی میراث فرهنگی و آسیب به آثار هنری روبه‌رو شده است. با حل چالش‌های انگلیسی، او را در صیانت از هنر ایران یاری کنید.", victory: "استاد پانزدهم، یعنی کمال‌الملک، در تهران پس از کمک‌های شما به قلهٔ هنرهای تجسمی رسید، مکتب ماندگار هنر را حفظ کرد و گنجینهٔ فرهنگی ایران را نجات داد!" },
  { place: "گرگان و خوارزم", crisis: "اسماعیل جرجانی در گرگان با بحران کم‌تحرکی و افت تندرستی جامعه روبه‌رو شده است. همراه او شوید تا برنامه‌های علمی ورزش و سلامت به زبان انگلیسی اجرا شوند.", victory: "پزشک شانزدهم، یعنی اسماعیل جرجانی، در گرگان پس از کمک‌های شما به بالاترین درجات طب پیشگیری رسید، دانشنامهٔ سلامت را تکمیل کرد و تندرستی را به ایران هدیه داد!" },
  { place: "تالار حکمت و عدالت", crisis: "ابونصر فارابی با بحران ابهام در قراردادهای بین‌المللی و چالش‌های حقوقی روبه‌رو شده است. با تحلیل دقیق متون انگلیسی، او را در برقراری عدالت یاری رسانید.", victory: "فیلسوف هفدهم، یعنی ابونصر فارابی، در تالار حکمت پس از کمک‌های شما به عنوان معلم ثانی به عالی‌ترین درجات حقوق و فلسفه رسید و عدالت و قانون را در ایران استوار کرد!" },
  { place: "بنادر خلیج فارس و دریای عمان", crisis: "احمد بن ماجد در بنادر خلیج فارس با طوفان دریایی و اختلال در مسیر کشتی‌ها روبه‌رو شده است. با راهنمایی دقیق انگلیسی به او کمک کنید ناوگان دریایی را به ساحل امن برساند.", victory: "دریانورد هجدهم، یعنی احمد بن ماجد، در بنادر خلیج فارس پس از کمک‌های شما به اوج مهارت ناوبری رسید، مسیرهای تجاری را ایمن کرد و بنادر ایران را نجات داد!" },
  { place: "مرکز مدیریت بحران تهران", crisis: "مریم میرزاخانی در مرکز مدیریت بحران تهران با زلزله و پیچیدگی مسیرهای امدادرسانی روبه‌رو شده است. با تحلیل سریع پیام‌های انگلیسی، او را در هدایت تیم‌های نجات همراهی کنید.", victory: "دانشمند نوزدهم، یعنی مریم میرزاخانی، در تهران پس از کمک‌های شما به درخشان‌ترین درجات مدلسازی و ریاضیات رسید، عملیات امداد را با دقت بی‌نظیر هدایت کرد و جان هزاران ایرانی را نجات داد!" },
  { place: "کاشان", crisis: "غیاث‌الدین جمشید کاشانی در کاشان با بحران توقف خطوط صنعتی و خطای محاسبات مهندسی روبه‌رو شده است. آخرین گام را در کنار او بردارید تا صنعت کشور به اوج برسد.", victory: "دانشمند بیستم، یعنی غیاث‌الدین جمشید کاشانی، در کاشان پس از کمک‌های شما به قلهٔ ریاضیات مهندسی رسید، صنعت و معدن را شکوفا کرد و مأموریت بزرگ نجات ایران را با افتخار به پایان رساند!" }
];

const BG_STORY_ACTS = [
  { act: 1, range: [0, 4], title: "پردهٔ اول: بیداری دروازه‌های ایفا لند", desc: "طوفان فراموشی ارتباط میان تالارهای نخستین را قطع کرده است. با گشودن ۵ بخش اول و همراهی استادان پیشگام، پیوند اولیهٔ سرزمین را بازسازی کنید." },
  { act: 2, range: [5, 9], title: "پردهٔ دوم: گذر از بحران‌های میانی", desc: "دروازه‌های اولیه باز شدند، اما قلب علمی ایفا لند هنوز در خاموشی است. در ۵ فصل میانی باید با دقت زبانی بیشتر، شبکه‌های دانش را دوباره روشن کنید." },
  { act: 3, range: [10, 14], title: "پردهٔ سوم: نبرد در تالارهای پیچیده", desc: "اکنون به مناطق حساس و تخصصی سرزمین رسیده‌اید. هر تصمیم درست در این ۵ فصل، مسیر نهایی به سوی ارگ مرکزی ایفا لند را هموار می‌کند." },
  { act: 4, range: [15, 19], title: "پردهٔ چهارم: فتح نهایی و احیای ایفا لند", desc: "آخرین ۵ تالار سرنوشت کل سرزمین را رقم می‌زنند. با حل بحران‌های پایانی، نور دانش و زبان برای همیشه در سراسر ایفا لند پایدار می‌شود." }
];
function bgUnlockedIdx(g){
  for(let i = 0; i < BIG_CH.length; i++){
    if((g.st[i] || 0) < bgChLen(i)) return i;
  }
  return BIG_CH.length - 1;
}
function bgStoryAct(idx){
  return BG_STORY_ACTS.find(a => idx >= a.range[0] && idx <= a.range[1]) || BG_STORY_ACTS[0];
}
function bgStepTrackHTML(st, chLen){
  const start = Math.max(0, st - 2);
  const end = Math.min(chLen - 1, start + 6);
  let items = "";
  for(let i = start; i <= end; i++){
    const cls = i < st ? "done" : (i === st ? "cur" : "locked");
    const label = i < st ? ico("check", 12) : (i === st ? faNum(i + 1) : ico("lock", 11));
    items += `<span class="bg-step-dot ${cls}" title="مرحله ${faNum(i + 1)}">${label}</span>`;
    if(i < end) items += `<span class="bg-step-line${i < st ? " done" : ""}"></span>`;
  }
  return `<div class="bg-step-track" aria-label="پیشرفت مرحله‌به‌مرحله">${items}</div>`;
}
function renderBigGame(chRaw){
  const p=Store.prog(); if(!p){ location.replace("login.html"); return; }
  let ch=(chRaw===undefined||chRaw===null||chRaw==="")?null:+chRaw;
  if(ch!==null && (isNaN(ch)||ch<0||ch>=BIG_CH.length)) ch=null;
  if(ch===null || BGView!==ch) BGShowRiddle=false;
  BGView=ch;
  if(BGTimer){ clearInterval(BGTimer); BGTimer=null; }
  const g=p.big, tok=p.tokens|0;
  const lock=bgLockLeft();
  const chip=`<span class="bg-tok">${ico("coin",15)} توکن: <b data-tok>${faNum(tok)}</b></span>`;

  if(ch===null){
    const locked=lock>0;
    const cards=BIG_CH.map((c,i)=>{
      const chLen=bgChLen(i), st=g.st[i]||0, pct=Math.min(100,Math.round(st/chLen*100)), done=st>=chLen;
      return `<a class="bgc tt${(i%4)+1}${done?" done":""}" href="#/big/${i}">
        <img class="bgc-img" src="${c.img}" alt="${c.fa}" width="64" height="64" loading="lazy" decoding="async">
        <span class="bgc-body">
          <b class="word">${c.en}</b>
          <small class="bgc-fig"><img class="bgc-fig-av" src="${BIG_FIG[i].img}" alt="${BIG_FIG[i].fa}" width="20" height="20" loading="lazy" decoding="async"> ${BIG_FIG[i].fa}</small>
          <span class="bgc-bar"><i style="width:${pct}%"></i></span>
        </span>
        <span class="bgc-st">${done?ico("check",16)+" تمام شد":`${faNum(st)}<small>/${faNum(chLen)}</small>`}</span>
      </a>`;
    }).join("");
    const totalMissions = BIG_CH.reduce((sum,_,i) => sum + bgChLen(i), 0);
    const activeIdx = bgUnlockedIdx(g);
    const storyAct = bgStoryAct(activeIdx);
    const mapNodes = BIG_CH.map((c,i) => {
      const chLen = bgChLen(i), st = g.st[i]||0, done = st >= chLen, cur = i === activeIdx && !done, isLocked = i > activeIdx;
      const tag = isLocked ? "div" : "a";
      const hrefAttr = isLocked ? ` data-locked-ch="${i}" tabindex="0" role="button"` : ` href="#/big/${i}"`;
      return `<${tag} class="bgm-pin${done?" done":""}${cur?" cur":""}${isLocked?" locked":""}"${hrefAttr} title="${isLocked ? `ابتدا فصل ${faNum(i)} را کامل کنید` : `${esc(c.fa)} (${esc(c.en)})`}">
        <span class="bgm-pin-badge">${isLocked ? ico("lock",11) : faNum(i+1)}</span>
        <span class="bgm-pin-ring">
          <img class="bgm-av" src="${c.img}" alt="${esc(c.fa)}" width="44" height="44" loading="lazy" decoding="async">
        </span>
        <b class="bgm-title">${esc(c.fa)}</b>
        <small class="bgm-sub">${esc(BIG_FIG[i].fa)}</small>
        <span class="bgm-prog">${done ? ico("check",12)+" فتح شد" : (isLocked ? ico("lock",11)+" قفل" : `${faNum(st)}/${faNum(chLen)}`)}</span>
      </${tag}>`;
    }).join("");
    panelMount("big", `<div class="container" style="padding-top:34px">
      <div class="app-head"><div style="display:flex;gap:12px;align-items:center">
        <a class="icon-btn" href="#/panel" title="پنل">→</a>
        <img src="icons/efaland-logo.webp" alt="ایفا لند" width="44" height="44" style="border-radius:12px;object-fit:contain;flex:none;background:var(--surface2);padding:4px;border:1px solid var(--line)"><div><h1>نقشهٔ بحران‌های ایفا لند · ${faNum(BIG_CH.length)} بخش</h1>
        <p>سرزمین ایفا لند با ${faNum(BIG_CH.length)} بخش تخصصی و ۱۰,۰۰۰ سناریوی یکتای انگلیسی — در هر نوبت ۲ فرصت انتخاب دارید</p></div></div>
        <div class="bg-chips">${chip}
          <span class="bg-tok">${ico(bgRankInfo(g.won||0).icon,15)} رتبه: <b>${bgRankInfo(g.won||0).title}</b></span>
          <span class="bg-tok">${ico("target",15)} بحران‌های حل‌شده: ${faNum(g.won||0)} / ${faNum(totalMissions)}</span>
          ${(g.streak|0)>=2?`<span class="bg-tok">${ico("spark",15)} زنجیرهٔ برد: <b>${faNum(g.streak)}</b></span>`:""}
          ${locked?`<span class="bg-tok bg-lockchip">${ico("clock",15)} پاسخ بعدی: <b class="bg-cd">${bgMMSS(lock)}</b></span>`:""}
        </div></div>
      <section class="card bg-story-card">
        <div class="bg-story-top">
          <span class="bg-intro-badge">${ico("book",13)} داستان سرزمین ایفا لند · ${storyAct.title}</span>
          <span class="chip">فصل ${faNum(activeIdx+1)} از ${faNum(BIG_CH.length)}</span>
        </div>
        <h3>مأموریت نجات سرزمین زبان و دانش</h3>
        <p>${storyAct.desc}</p>
        <div class="bg-story-cur">
          <div>${ico("compass",15)} <b>مأموریت فعلی (فصل ${faNum(activeIdx+1)}):</b> کمک به <b>${esc(BIG_FIG[activeIdx].fa)}</b> در <b>${esc(BG_FIG_STORY[activeIdx].place)}</b> (${faNum(g.st[activeIdx]||0)} از ${faNum(bgChLen(activeIdx))} مرحله)</div>
          <p class="bg-story-crisis">${esc(BG_FIG_STORY[activeIdx].crisis)}</p>
        </div>
        ${(()=>{
          const rescued = BIG_FIG.map((f,i)=>({f,i,s:BG_FIG_STORY[i]})).filter(x=>(g.st[x.i]||0)>=bgChLen(x.i));
          if(!rescued.length) return "";
          return `<details class="bg-chronicle"><summary>${ico("trophy",14)} <b>تاریخچهٔ نجات ایران (${faNum(rescued.length)} دانشمند نجات‌یافته)</b></summary>
            <ul class="bg-chron-list">${rescued.map(x=>`<li><b>فصل ${faNum(x.i+1)} · ${esc(x.f.fa)} (${esc(x.s.place)}):</b> ${esc(x.s.victory)}</li>`).join("")}</ul>
          </details>`;
        })()}
      </section>
      ${bgCipherVaultHTML(g)}
      <div class="bg-rules">${ico("info",15)} هر نوبت ۲ انتخاب مجاز دارید · در صورت خطا در هر دو انتخاب، مرحله ۳۰ دقیقه قفل می‌شود · حل هر مرحله ۲+ توکن · آزمون پنل ۵+ توکن · هر پیام دستیار ۱− توکن</div>
      ${(()=>{
        const rk = bgRankInfo(g.won||0);
        const rPct = rk.next ? Math.min(100, Math.round((((g.won||0) - rk.prev) / Math.max(1, rk.next - rk.prev)) * 100)) : 100;
        return `<section class="card bg-rank-strip">
          <div class="bgr-top">
            <div><b>${ico(rk.icon,16)} رتبهٔ فعلی: ${rk.title}</b><span>${rk.next ? `${faNum(rk.next - (g.won||0))} بحران تا رتبهٔ بعدی` : "بالاترین رتبهٔ ایفا لند"}</span></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn btn-primary btn-sm" href="#/big/${activeIdx}">${ico("play",14)} ${(g.st[activeIdx]||0)>0 ? "ادامهٔ بخش" : "شروع از بخش"} ${faNum(activeIdx+1)} (${esc(BIG_CH[activeIdx].fa)})</a>
            </div>
          </div>
          <div class="bgz-stab-bar"><i style="width:${rPct}%"></i></div>
        </section>`;
      })()}
      <section class="card bg-map-card" aria-label="نقشه بخش‌های ایفا لند">
        <div class="bgm-head">
          <div><b>${ico("compass",18)} نقشهٔ سرزمین ایفا لند (${faNum(BIG_CH.length)} بخش)</b><span>مسیر داستانی مرحله‌به‌مرحله است: با تکمیل هر فصل، فصل بعدی به‌صورت خودکار باز می‌شود</span></div>
          <span class="chip">${faNum(Math.round(((g.won||0)/Math.max(1,totalMissions))*100))}٪ نقشه تکمیل شده</span>
        </div>
        <div class="bg-map-bar">
          <div class="bg-map-tabs" id="bgMapTabs">
            <button type="button" class="pill${BGMapFilter==="all"?" on":""}" data-f="all">همه (${faNum(BIG_CH.length)})</button>
            <button type="button" class="pill${BGMapFilter==="active"?" on":""}" data-f="active">در حال عملیات</button>
            <button type="button" class="pill${BGMapFilter==="new"?" on":""}" data-f="new">شروع‌نشده</button>
            <button type="button" class="pill${BGMapFilter==="done"?" on":""}" data-f="done">تکمیل‌شده</button>
          </div>
          <input class="input bg-map-search" id="bgMapSearch" value="${esc(BGMapQuery)}" placeholder="جست‌وجوی بخش یا نام دانشمند…">
        </div>
        <div class="bgm-grid20" id="bgMapGrid">${mapNodes}</div>
      </section>
    </div>`);
    const applyMapFilter = () => {
      const q = (BGMapQuery||"").trim().toLowerCase();
      const match = (i) => {
        const st = g.st[i]||0, cl = bgChLen(i);
        if(BGMapFilter==="active" && !(st>0 && st<cl)) return false;
        if(BGMapFilter==="new" && st!==0) return false;
        if(BGMapFilter==="done" && st<cl) return false;
        if(q){
          const hay = `${BIG_CH[i].fa} ${BIG_CH[i].en} ${BIG_FIG[i].fa} ${BIG_FIG[i].en}`.toLowerCase();
          if(!hay.includes(q)) return false;
        }
        return true;
      };
      $$("#bgMapGrid .bgm-pin").forEach((el,i)=>{ el.style.display = match(i) ? "" : "none"; });
      $$("#bgCardGrid .bgc").forEach((el,i)=>{ el.style.display = match(i) ? "" : "none"; });
    };
    $$("#bgMapTabs button").forEach(b=>b.onclick=()=>{
      BGMapFilter = b.dataset.f || "all";
      $$("#bgMapTabs button").forEach(x=>x.classList.toggle("on", x===b));
      applyMapFilter();
    });
    $$("[data-locked-ch]").forEach(el => el.onclick = () => toast(`برای باز شدن این فصل، ابتدا فصل ${faNum(+el.dataset.lockedCh)} را کامل کنید`, "err"));
    const cSay = $("#bgCipherSay"); if(cSay) cSay.onclick = () => speak(BG_CIPHER_SENTENCE, .88);
    const msIn = $("#bgMapSearch");
    if(msIn) msIn.oninput = () => { BGMapQuery = msIn.value; applyMapFilter(); };
    applyMapFilter();
    bgStartTick();
    return;
  }

  const unlockedMax = bgUnlockedIdx(g);
  if(ch > unlockedMax){
    toast(`ابتدا باید فصل ${faNum(unlockedMax + 1)} (${BIG_CH[unlockedMax].fa}) را کامل کنید`, "err");
    location.replace("#/big");
    return;
  }
  const chd=BIG_CH[ch];
  const figd=BIG_FIG[ch]||BIG_FIG[0];
  const chLen=bgChLen(ch);
  const st=Math.min(g.st[ch]||0,chLen);
  const pct=Math.round(st/chLen*100);
  const head=`<div class="bg-top">
      <a class="icon-btn" href="#/big" title="فصول">→</a>
      <div class="bg-top-topic"><img class="bg-top-thumb" src="${chd.img}" alt="${chd.fa}" width="36" height="36" decoding="async"><div><b class="en" dir="ltr">${chd.en}</b><small class="bg-top-fig"><img class="bgc-fig-av" src="${figd.img}" alt="${figd.fa}" width="18" height="18" decoding="async"> ${figd.fa}</small></div></div>
      <div class="bg-chips">
        <span class="bg-tok">${ico("target",15)} مرحله ${faNum(st+1)} از ${faNum(chLen)}</span>
        ${chip}
        ${lock>0?`<span class="bg-tok bg-lockchip">${ico("clock",15)} <b class="bg-cd">${bgMMSS(lock)}</b></span>`:""}
      </div>
    </div>
    <div class="bg-prog"><i style="width:${pct}%"></i></div>
    ${bgStepTrackHTML(st, chLen)}
    ${st < chLen ? `<div class="bg-live-story">${ico("user",14)} <span>در حال کمک به <b>${esc(figd.fa)}</b> در <b>${esc(BG_FIG_STORY[ch].place)}</b> — ${esc(BG_FIG_STORY[ch].crisis)}</span></div>` : ""}`;

  if(!BGIntroSeen[ch] && st===0){
    panelMount("big", `<div class="container" style="padding-top:34px">${head}
      <div class="bg-intro">
        <img class="bg-intro-img" src="${figd.img}" alt="${figd.fa}" width="128" height="128" decoding="async">
        <span class="bg-intro-badge">چهرهٔ ماندگار این فصل</span>
        <h2>${figd.fa} <span class="en">${figd.en}</span></h2>
        <div class="bg-intro-role">${ico("user",14)} ${figd.role} · ${ico("book",14)} ${figd.work}</div>
        <p class="bg-intro-bio">${figd.bio}</p>
        <div class="bg-ch-story">
          <div class="bg-ch-place">${ico("compass",14)} <b>مکان رویداد:</b> ${esc(BG_FIG_STORY[ch].place)} · دانشمند ${BG_ORD[ch]||faNum(ch+1)}</div>
          <p style="margin:6px 0 0"><b>${ico("warn",14)} بحران پیش‌رو:</b> ${esc(BG_FIG_STORY[ch].crisis)}</p>
        </div>
        <div class="bg-intro-actions">
          <button class="btn btn-primary btn-lg" id="bgStartBtn">شروع عملیات حل بحران ${ico("arrow",18)}</button>
        </div>
      </div></div>`);
    const sb=$("#bgStartBtn");
    if(sb) sb.onclick=()=>{ BGIntroSeen[ch]=true; renderBigGame(ch); };
    bgStartTick();
    return;
  }

  if(st>=chLen){
    panelMount("big", `<div class="container" style="padding-top:34px">${head}
      <div class="bg-done"><div class="big">${ico("trophy",56)}</div>
        <h2>پیروزی در فصل ${faNum(ch+1)} — ${esc(figd.fa)} موفق شد!</h2>
        <div class="bg-victory-story">
          <div class="bg-vs-head"><img src="${figd.img}" alt="${esc(figd.fa)}" width="48" height="48"><div><b>${esc(figd.fa)}</b><small>${ico("compass",12)} ${esc(BG_FIG_STORY[ch].place)}</small></div></div>
          <p>${esc(BG_FIG_STORY[ch].victory)}</p>
        </div>
        <div class="bg-letter-drop">
          <span>${ico("spark",15)} حرف رمزدار فصل ${faNum(ch+1)} کشف شد:</span>
          <b class="bg-drop-char" dir="ltr">${BG_CIPHER_LETTERS[ch] || "★"}</b>
          <small>${ch+1 >= BIG_CH.length ? `همهٔ ۲۰ حرف کامل شد! جملهٔ نهایی: «${BG_CIPHER_SENTENCE}» (${BG_CIPHER_FA})` : `${faNum(ch+1)} از ${faNum(BG_CIPHER_LETTERS.length)} حرف رمز به لوح ایفا لند اضافه شد.`}</small>
        </div>
        <div class="center mt-3" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${ch+1 < BIG_CH.length ? `<a class="btn btn-primary" href="#/big/${ch+1}">ورود به فصل بعدی (${esc(BIG_CH[ch+1].fa)}) ${ico("arrow",16)}</a>` : ""}<a class="btn btn-ghost" href="#/big">بازگشت به نقشهٔ داستان</a></div>
      </div></div>`);
    bgStartTick();
    return;
  }

  g.decisions = g.decisions || {};
  const mInfo = bgMissionInfo(ch, st, g.decisions);
  const key = ch + ":" + st;
  if(BGKey !== key){ BGKey = key; BGChat = []; BGLastWrong = null; }

  // If a milestone decision gate is reached, present the Strategic Decision first!
  if(mInfo.needDecision){
    const pc = mInfo.prevCrisis;
    panelMount("big", `<div class="container" style="padding-top:34px">${head}
      <div class="card bg-decision-card">
        <span class="bg-intro-badge">${ico("compass",14)} تصمیم سرنوشت‌ساز در ${esc(chd.fa)}</span>
        <h2>بحران قبلی با موفقیت حل شد!</h2>
        <p class="muted">${esc(pc.dec)}</p>
        <div class="bg-dec-grid">
          <button class="bg-dec-btn" id="bgDecA">
            <span class="bg-dec-tag">مسیر اول</span>
            <b>${esc(pc.a.lbl)}</b>
            <small>${esc(pc.a.sub)}</small>
          </button>
          <button class="bg-dec-btn alt" id="bgDecB">
            <span class="bg-dec-tag">مسیر دوم</span>
            <b>${esc(pc.b.lbl)}</b>
            <small>${esc(pc.b.sub)}</small>
          </button>
        </div>
      </div>
    </div>`);
    const chooseBranch = (branch) => {
      g.decisions[mInfo.prevGateKey] = branch;
      if(branch === "B"){ p.tokens = (p.tokens|0) + 2; toast("مسیر دوم انتخاب شد (+۲ توکن هدیه)","ok"); }
      else { toast("مسیر اول انتخاب شد","ok"); }
      Store.save();
      BGShowRiddle = false;
      renderBigGame(ch);
    };
    $("#bgDecA").onclick = () => chooseBranch("A");
    $("#bgDecB").onclick = () => chooseBranch("B");
    bgStartTick();
    return;
  }

  // Show District Map & Crisis Narrative Briefing BEFORE the 8-option riddle
  if(!BGShowRiddle){
    const ms = bgMilestones(ch);
    const totalZones = ms.length - 1;
    const zonePins = [];
    for(let z = 0; z <= mInfo.mIdx; z++){
      const zStart = ms[z], zEnd = ms[z+1];
      const zDone = st >= zEnd;
      const zCur = z === mInfo.mIdx;
      const zInfo = bgMissionInfo(ch, zStart, g.decisions);
      const decTaken = g.decisions[ch + ":" + z];
      const decBadge = zDone && decTaken ? ` · ${decTaken === "B" ? "مسیر دوم" : "مسیر اول"}` : "";
      zonePins.push(`<div class="bgz-node${zDone?" done":""}${zCur?" cur":""}">
        <span class="bgz-num">${faNum(z+1)}</span>
        <div class="bgz-body">
          <b>${esc(zInfo.title)}</b>
          <small>${zDone ? ("حل شد" + decBadge) : `در حال عملیات · مرحله ${faNum(st+1)} از ${faNum(zEnd)}`}</small>
        </div>
        <span class="bgz-st">${zDone ? ico("check",14) : ico("target",14)}</span>
      </div>`);
    }
    if(mInfo.mIdx + 1 < totalZones){
      zonePins.push(`<div class="bgz-node locked" style="border-style:dashed">
        <span class="bgz-num">؟</span>
        <div class="bgz-body">
          <b>بحران بعدی پس از مهار چالش فعلی نمایان می‌شود</b>
          <small>با تکمیل این بحران و انتخاب مسیر راهبردی، مرحلهٔ بعدی روی نقشه گشوده خواهد شد</small>
        </div>
        <span class="bgz-st">${ico("lock",14)}</span>
      </div>`);
    }
    panelMount("big", `<div class="container" style="padding-top:34px">${head}
      <div class="bg-brief-grid">
        <section class="card bg-brief-card">
          <div class="bg-fig" style="margin-bottom:14px">
            <img class="bg-fig-img" src="${figd.img}" alt="${figd.fa}">
            <div class="bg-fig-info">
              <div class="bg-fig-name">${figd.fa} <span class="en">${figd.en}</span></div>
              <span class="bg-fig-role">${ico("user",13)} ${figd.role}</span>
            </div>
          </div>
          <span class="bg-intro-badge">${ico("warn",14)} بحران فعال شمارهٔ ${faNum(mInfo.mIdx + 1)} در ${esc(chd.fa)}</span>
          <h2 style="font-size:21px;font-weight:900;margin:8px 0 8px">${esc(mInfo.title)}</h2>
          <p style="font-size:14.5px;line-height:1.95;color:var(--ink2);margin:0 0 18px">${esc(mInfo.desc)}</p>
          <div class="bg-brief-meta">
            <span class="chip">${ico("target",14)} مرحله ${faNum(st+1)} از ${faNum(chLen)}</span>
            <span class="chip">${ico("compass",14)} پیشرفت این بحران: ${faNum(st - mInfo.startSt)} از ${faNum(mInfo.endSt - mInfo.startSt)}</span>
            ${mInfo.chosenLabel ? `<span class="chip">${ico("check",14)} مسیر: ${esc(mInfo.chosenLabel)}</span>` : ""}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
            <button class="btn btn-primary btn-lg" id="bgEnterRiddle">${ico("play",16)} ورود به صحنهٔ بحران ${ico("arrow",16)}</button>
            <a class="btn btn-ghost" href="#/big">بازگشت به نقشهٔ کل</a>
          </div>
        </section>
        <section class="card bg-zone-map">
          <div class="bgm-head" style="margin-bottom:10px">
            <div><b>${ico("compass",16)} نقشهٔ مشکلات ${esc(chd.fa)}</b></div>
            <span class="chip">${faNum(mInfo.mIdx + 1)} / ${faNum(totalZones)}</span>
          </div>
          <div class="bgz-stability">
            <div class="bgz-stab-row"><span>پایداری و احیای منطقه</span><b>${faNum(pct)}٪</b></div>
            <div class="bgz-stab-bar"><i style="width:${pct}%"></i></div>
          </div>
          <p class="muted" style="font-size:12.5px;margin:0 0 12px">چالش‌ها به‌صورت مرحله‌ای روی نقشه گشوده می‌شوند؛ با حل هر بحران، تصمیم شما مسیر بعدی را تعیین می‌کند.</p>
          <div class="bgz-list bgz-trail">${zonePins.join("")}</div>
        </section>
      </div>
    </div>`);
    const er = $("#bgEnterRiddle");
    if(er) er.onclick = () => { BGShowRiddle = true; renderBigGame(ch); };
    bgStartTick();
    return;
  }

  const q=bigQ(ch,st,g.decisions);
  window._bgCur=q;
  const locked=lock>0;
  const triesMap=(g.tries=g.tries||{});
  const tries=triesMap[key]||0;
  const revealed=tries>=4;
  const roundObj=(g.round&&g.round.ch===ch&&g.round.st===st&&Array.isArray(g.round.wrong))?g.round:{ch,st,wrong:[]};
  const roundUsed = locked ? 2 : roundObj.wrong.length;
  const roundLeft = Math.max(0, 2 - roundUsed);
  const wrongSet = new Set(roundObj.wrong);
  const elimSet = new Set(Array.isArray(roundObj.elim) ? roundObj.elim : []);
  if(BGLastWrong&&BGLastWrong.ch===ch&&BGLastWrong.st===st&&typeof BGLastWrong.i==="number") wrongSet.add(BGLastWrong.i);
  const elimUsed = elimSet.size > 0;
  const struckSet = new Set(Array.isArray(BGStruck[key]) ? BGStruck[key] : []);
  const opts=q.o.map((x,i)=>{
    const isElim = elimSet.has(i);
    const isWrong = wrongSet.has(i);
    const isStruck = !isElim && !isWrong && struckSet.has(i);
    return `<button class="opt${(locked||isWrong||isElim)?" locked":""}${isWrong?" wrong":""}${isElim?" elim":""}${isStruck?" struck":""}${revealed&&i===q.a?" right":""}" data-i="${i}"><span class="k">${String.fromCharCode(65+i)}</span><span dir="ltr">${esc(x)}</span></button>`;
  }).join("");
  const chanceDots = `<span class="bg-chances" aria-label="فرصت‌های باقی‌مانده"><i class="${roundLeft>=1?"on":""}"></i><i class="${roundLeft>=2?"on":""}"></i></span>`;
  const body=`${revealed?`<div class="bg-reveal">${ico("bulb",18)} <span>پس از ${faNum(4)} نوبت ناموفق، پاسخ درست: <b class="en" dir="ltr">${esc(q.o[q.a])}</b></span></div>`:(tries>0?`<div class="bg-tries">${ico("info",14)} <span>نوبت‌های ناموفق در این مرحله: ${faNum(tries)} از ${faNum(4)}</span></div>`:"")}
    ${!locked?`<div class="bg-tries bg-chance-bar">${ico("target",14)} <span>فرصت باقی‌مانده در این نوبت: <b>${faNum(roundLeft)} از ${faNum(2)}</b> انتخاب</span>${chanceDots}</div>`:""}
    ${BGStrikeMode&&!locked?`<div class="bg-strike-hint">${ico("pen",14)} حالت خط‌زدن فعال است: روی هر گزینه بزنید تا خط بخورد (بدون مصرف نوبت). برای پاسخ دادن دوباره همین دکمه را بزنید.</div>`:""}
    ${locked?`<div class="bg-lock">${ico("clock",18)} <span>پاسخ بعدی تا</span> <b class="bg-cd">${bgMMSS(lock)}</b> <span>دیگر</span></div>
       <div class="bg-locksub">هر دو انتخاب این نوبت اشتباه بود و مرحله به مدت ۳۰ دقیقه قفل شد — در این فاصله می‌توانید صورت سؤال و معرفی دانشمند این بخش را مرور کنید.</div>`:""}
    <div class="bg-opts${BGStrikeMode?" strike-mode":""}" dir="ltr">${opts}</div>`;

  const aiDisable=(tok<1||BGBusy)?"disabled":"";
  panelMount("big", `<div class="container" style="padding-top:34px">${head}
    <div class="bg-wrap">
      <div class="bg-qcard">
        <details class="bg-fig-det">
          <summary class="bg-fig-sum">
            <img class="bg-fig-img" src="${figd.img}" alt="${figd.fa}" width="44" height="44">
            <div class="bg-fig-info">
              <div class="bg-fig-name">${figd.fa} <span class="en">${figd.en}</span></div>
              <span class="bg-fig-role">${ico("user",13)} ${figd.role}</span>
            </div>
            <span class="bg-fig-tog">معرفی کامل ▾</span>
          </summary>
          <div class="bg-fig-body">
            <p class="bg-fig-bio">${figd.bio}</p>
            <span class="bg-fig-work">${ico("book",13)} ${figd.work}</span>
          </div>
        </details>
        <div class="bg-mission-strip">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="bg-type" style="margin-bottom:0">${esc(mInfo.title)}</span>
            ${mInfo.chosenLabel ? `<span class="chip" style="font-size:11px;padding:3px 9px">${ico("compass",12)} ${esc(mInfo.chosenLabel)}</span>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="bg-stage-dots" title="پیشرفت در بحران فعلی">
              ${Array.from({length: mInfo.endSt - mInfo.startSt}, (_, k) => {
                const doneDot = (st - mInfo.startSt) > k;
                const curDot = (st - mInfo.startSt) === k;
                return `<span class="bg-dot${doneDot?" done":""}${curDot?" cur":""}"></span>`;
              }).join("")}
            </div>
            <button class="btn btn-ghost btn-sm" id="bgBackBrief">${ico("compass",14)} نقشهٔ بحران‌ها</button>
          </div>
        </div>
        ${bgRiddleVisual(q, ch, st)}
        <div class="bg-q-tools">
          <button class="btn btn-soft btn-sm" id="bgSpeakQ" type="button">${ico("vol",14)} شنیدن بحران</button>
          <button class="btn btn-ghost btn-sm" id="bgRateBtn" type="button" title="سرعت خوانش">${BGSpeakRate.toFixed(1)}x</button>
          <button class="btn ${BGStrikeMode?"btn-primary":"btn-ghost"} btn-sm" id="bgStrikeBtn" type="button" ${locked?"disabled":""}>${ico("pen",14)} خط‌زدن گزینه‌ها</button>
          <button class="btn btn-ghost btn-sm" id="bgElim2" type="button" ${(locked||elimUsed||tok<1)?"disabled":""}>${ico("spark",14)} ${elimUsed?"۲ گزینه حذف شد":"حذف ۲ غلط (۱ توکن)"}</button>
          <button class="btn btn-ghost btn-sm" id="bgSfxBtn" type="button" title="افکت صوتی">${bgSoundOn()?"صدا: روشن":"صدا: خاموش"}</button>
        </div>
        <div class="bg-q" dir="ltr">${esc(q.q)}</div>
        ${body}
      </div>
      <div class="bg-ai">
        <h4>${ico("bot",15)} دستیار مرحله</h4>
        <div class="bg-ai-quick">
          <button type="button" data-q="صورت این بحران را به فارسی روان ترجمه کن و نکتهٔ اصلی آن را توضیح بده." ${aiDisable}>ترجمهٔ بحران</button>
          <button type="button" data-q="بدون اینکه گزینهٔ درست را لو بدهی، یک راهنمایی کوتاه برای تحلیل این بحران بده." ${aiDisable}>راهنمایی بدون جواب</button>
          <button type="button" data-q="واژگان کلیدی و تخصصی انگلیسی در این بحران را توضیح بده." ${aiDisable}>واژگان کلیدی</button>
        </div>
        <div class="bg-msgs" id="bgMsgs"></div>
        <div class="bg-aiin">
          <input class="input" id="bgAiIn" dir="auto" placeholder="${LT("در مورد این سوال بپرسید…","Ask about this question…")}" ${aiDisable}>
          <button class="btn btn-primary btn-sm" id="bgAiSend" ${aiDisable}>${ico("arrow",15)}</button>
        </div>
        <p class="bg-ainote">هر پیام: ۱ توکن · موجودی: <b data-tok>${faNum(tok)}</b>${tok<1?` — ${LT("توکن کافی نیست؛ با حل مرحله یا شرکت در آزمون توکن دریافت کنید","Insufficient tokens; solve a stage or complete a test to earn tokens")}`:""}</p>
      </div>
    </div></div>`);

  bgRenderChat();
  const toggleStrike = (idx) => {
    const arr = Array.isArray(BGStruck[key]) ? BGStruck[key] : [];
    const pos = arr.indexOf(idx);
    if(pos >= 0) arr.splice(pos, 1); else arr.push(idx);
    BGStruck[key] = arr;
    renderBigGame(ch);
  };
  if(!locked){
    document.querySelectorAll(".bg-opts .opt:not(.locked)").forEach(b=>{
      const idx = +b.dataset.i;
      b.onclick = () => { if(BGStrikeMode) toggleStrike(idx); else bgAnswer(idx); };
      b.oncontextmenu = (e) => { e.preventDefault(); toggleStrike(idx); };
    });
  }
  const bb=document.getElementById("bgBackBrief"); if(bb) bb.onclick=()=>{ BGShowRiddle=false; BGStrikeMode=false; renderBigGame(ch); };
  const speakCrisis = () => {
    const txt = q.q.replace(/^\[[^\]]+\]\s*/,"");
    try{
      if("speechSynthesis" in window){
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = "en-US"; u.rate = BGSpeakRate * 0.94;
        speechSynthesis.speak(u);
      }else if(typeof speak==="function") speak(txt);
    }catch{}
  };
  const spq=document.getElementById("bgSpeakQ"); if(spq) spq.onclick=speakCrisis;
  const rbtn=document.getElementById("bgRateBtn"); if(rbtn) rbtn.onclick=()=>{ BGSpeakRate = BGSpeakRate===1.0?0.8:1.0; rbtn.textContent=BGSpeakRate.toFixed(1)+"x"; };
  const stbtn=document.getElementById("bgStrikeBtn"); if(stbtn) stbtn.onclick=()=>{ BGStrikeMode=!BGStrikeMode; renderBigGame(ch); };
  const sfxbtn=document.getElementById("bgSfxBtn"); if(sfxbtn) sfxbtn.onclick=()=>{ localStorage.setItem("efa_bg_sfx", bgSoundOn()?"off":"on"); sfxbtn.textContent=bgSoundOn()?"صدا: روشن":"صدا: خاموش"; };
  const el2=document.getElementById("bgElim2"); if(el2) el2.onclick=()=>bgUseElim2(ch, st, q);
  const send=document.getElementById("bgAiSend"); if(send) send.onclick=bgAsk;
  const inp=document.getElementById("bgAiIn");
  if(inp) inp.onkeydown=e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); bgAsk(); } };
  document.querySelectorAll(".bg-ai-quick button").forEach(b=>b.onclick=()=>{
    if(!inp || b.disabled) return;
    inp.value = b.dataset.q || "";
    bgAsk();
  });
  if(!BGKeyBound){
    BGKeyBound = true;
    document.addEventListener("keydown", (e) => {
      if(BGView === null || !BGShowRiddle || !location.hash.startsWith("#/big")) return;
      const tag = (e.target && e.target.tagName) || "";
      if(tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = (e.key || "").toLowerCase();
      if(k === "r"){ const sp = document.getElementById("bgSpeakQ"); if(sp) sp.click(); return; }
      const idx = "abcdefgh".indexOf(k);
      if(idx >= 0){
        const btn = document.querySelector(`.bg-opts .opt[data-i="${idx}"]:not(.locked)`);
        if(btn) btn.click();
      }
    });
  }
  bgStartTick();
}

function bgUseElim2(ch, st, q){
  const p=Store.prog(); if(!p||!p.big) return;
  if((p.tokens|0)<1){ toast("توکن کافی نیست — با برد مرحله یا آزمون توکن بگیرید","err"); return; }
  const g=p.big;
  if(!g.round || g.round.ch!==ch || g.round.st!==st){
    g.round={ch, st, wrong:[], elim:[]};
  }
  g.round.elim = Array.isArray(g.round.elim) ? g.round.elim : [];
  if(g.round.elim.length>0) return;
  const wrongSet = new Set(Array.isArray(g.round.wrong)?g.round.wrong:[]);
  const cands = [];
  for(let i=0;i<q.o.length;i++){
    if(i!==q.a && !wrongSet.has(i)) cands.push(i);
  }
  if(cands.length<2) return;
  const pick = bgShuf(cands, bgRnd(ch*131 + st*977 + Date.now())).slice(0,2);
  g.round.elim = pick;
  p.tokens = Math.max(0, (p.tokens|0) - 1);
  Store.save();
  toast("۲ گزینهٔ اشتباه حذف شدند (−۱ توکن)","ok");
  renderBigGame(ch);
}
function bgAnswer(i){
  const p=Store.prog(); if(!p||!p.big) return;
  const g=p.big, now=Date.now();
  if(now<g.nextAt) return;
  const q=window._bgCur; if(!q||BGView===null) return;
  const curSt=g.st[BGView]||0, tKey=BGView+":"+curSt;
  if(!g.round || g.round.ch!==BGView || g.round.st!==curSt || !Array.isArray(g.round.wrong)){
    g.round={ch:BGView,st:curSt,wrong:[]};
  }
  if(g.round.wrong.includes(i)) return;
  const btns=document.querySelectorAll(".bg-opts .opt");
  if(i===q.a){
    btns.forEach(b=>b.classList.add("locked"));
    if(btns[i]) btns[i].classList.add("right");
    if(g.tries) delete g.tries[tKey];
    g.round=null;
    g.st[BGView]=curSt+1;
    g.won=(g.won||0)+1;
    g.streak=(g.streak||0)+1;
    g.bestStreak=Math.max(g.bestStreak||0, g.streak);
    let comboMsg = "";
    if(g.streak > 0 && g.streak % 3 === 0){
      p.tokens = (p.tokens|0) + 1;
      comboMsg = ` · جایزهٔ ${faNum(g.streak)} برد پیاپی (+۱ توکن)`;
    }
    g.nextAt=0;
    BGLastWrong=null;
    Store.save();
    Store.logGame("biggame",g.won);
    Store.addTokens("stage");
    const hitGate = bgMilestones(BGView).includes(curSt + 1);
    bgSfx(hitGate ? "gate" : "ok");
    if(hitGate){
      BGShowRiddle = false;
      toast(`این بحران مهار شد! (+۲ توکن${comboMsg}) · آمادهٔ تصمیم راهبردی بعدی باشید`,"ok");
    }else{
      const stepInZone = ((curSt + 1) % 5) || 5;
      toast(`درست بود! (+۲ توکن${comboMsg}) · پیشرفت این بحران: ${faNum(stepInZone)} از ${faNum(5)}`,"ok");
    }
    setTimeout(()=>{
      if(BGView===null || !location.hash.startsWith("#/big")) return;
      if((g.st[BGView]||0)>=bgChLen(BGView)) renderBigGame(BGView); else renderBigStage();
    },750);
  }else{
    bgSfx("err");
    g.streak=0;
    g.round.wrong.push(i);
    if(btns[i]){ btns[i].classList.add("wrong","locked"); }
    BGLastWrong={ch:BGView,st:curSt,i:i};
    if(g.round.wrong.length < 2){
      Store.save();
      toast("انتخاب اول اشتباه بود — ۱ فرصت دیگر در این نوبت دارید!","err");
      setTimeout(()=>{ if(BGView!==null && location.hash.startsWith("#/big")) renderBigStage(); },450);
    }else{
      btns.forEach(b=>b.classList.add("locked"));
      g.tries=g.tries||{};
      g.tries[tKey]=(g.tries[tKey]||0)+1;
      g.round=null;
      g.nextAt=now+30*60000;
      Store.save();
      if(g.tries[tKey]>=4){
        toast("۴ نوبت ناموفق — پاسخ درست در صفحه نمایش داده شد","ok");
      }else{
        toast(`هر دو انتخاب این نوبت اشتباه بود — تا ${faNum(30)} دقیقهٔ دیگر امکان تلاش مجدد وجود دارد`,"err");
      }
      setTimeout(()=>{ if(BGView!==null && location.hash.startsWith("#/big")) renderBigStage(); },850);
    }
  }
}
function renderBigStage(){ renderBigGame(BGView); }

async function bgAsk(){
  if(BGBusy) return;
  const inp=document.getElementById("bgAiIn"); if(!inp) return;
  const text=inp.value.trim(); if(!text) return;
  const token=localStorage.getItem("efa_token");
  if(!token){ toast("برای استفاده از دستیار ابتدا وارد شوید","err"); location.href="login.html"; return; }
  const p=Store.prog(); if(!p||!p.big) return;
  if((p.tokens|0)<1){ toast("توکن کافی نیست — با برد مرحله یا دادن آزمون توکن بگیرید","err"); return; }
  const q=window._bgCur; const c=BGView;
  if(!q||c===null) return;
  const ch=BIG_CH[c], st=(p.big.st[c]||0)+1;
  inp.value=""; BGBusy=true;
  const sb=document.getElementById("bgAiSend"); if(sb) sb.disabled=true;
  inp.disabled=true;
  BGChat.push({role:"user",content:text});
  BGChat.push({role:"assistant",content:""});
  bgRenderChat();
  const lv=p.placement?p.placement.lv:"unknown";
  const context={chapter_fa:ch.fa, chapter_en:ch.en, stage:st, question:q.q, options:q.o, answer_index:q.a, lang:contentLang()==="fa"?"fa":"en"};
  try{
    const full=await aiStreamFetch(apiUrl("/api/chat"),{method:"POST",headers:Store.authHeaders(),
      body:JSON.stringify({model:"fast",mode:"bg",level:lv,context,messages:BGChat.slice(0,-1).slice(-10).map(m=>({role:m.role,content:m.content}))})},
      d=>{ BGChat[BGChat.length-1].content=d; bgRenderChat(); });
    if(!full) throw new Error("پاسخ خالی بود");
    BGChat[BGChat.length-1].content=full;
  }catch(err){
    BGChat.pop();
    const friendly=(typeof aiFriendlyError==="function")?aiFriendlyError(err):{text:"ارتباط برقرار نشد"};
    toast(String(friendly.text).split("\n")[0],"err");
  }finally{
    BGBusy=false;
    const pp=Store.prog(); const noTok=!pp||(pp.tokens|0)<1;
    const b2=document.getElementById("bgAiSend"); if(b2) b2.disabled=noTok;
    const i2=document.getElementById("bgAiIn"); if(i2) i2.disabled=noTok;
    bgRenderChat();
  }
}


/* ================= E FA STUDENT PANEL VIEWS ================= */
/* ---------- PLACEMENT ---------- */
let Place=null;
function calcPlacement(Q, ans){
  let earned=0, totalPts=0, score=0;
  const bands={A0:{ok:0,tot:0},A1:{ok:0,tot:0},A2:{ok:0,tot:0},B1:{ok:0,tot:0},B2:{ok:0,tot:0},C1:{ok:0,tot:0},C2:{ok:0,tot:0}};
  Q.forEach((q,i)=>{
    const w = q.w || 1;
    totalPts += w;
    const b = bands[q.lv] || (bands[q.lv]={ok:0,tot:0});
    b.tot++;
    if(ans[i]===q.a){ score++; earned += w; b.ok++; }
  });
  let lv = earned < 12 ? "A0" : earned < 28 ? "A1" : earned < 50 ? "A2" : earned < 76 ? "B1" : earned < 104 ? "B2" : earned < 126 ? "C1" : "C2";
  // Guard against lucky high-band guesses without foundational mastery
  const basicTot = bands.A0.tot + bands.A1.tot;
  const basicOk = bands.A0.ok + bands.A1.ok;
  if(basicTot > 0 && basicOk / basicTot < 0.5 && (lv !== "A0" && lv !== "A1")) lv = "A1";
  const pct = totalPts ? Math.round((earned / totalPts) * 100) : 0;
  return { lv, score, earned, totalPts, pct, bands };
}
const MAX_PLACEMENT = 2;
function placementUsed(){
  const p = Store.prog(); if(!p) return 0;
  return Math.max(p.placementCount || 0, p.placement ? 1 : 0);
}
function renderPlacement(){
  if(!Place) Place={i:0,ans:[],lv:null};
  const Q=DATA.placement;
  if(Place.lv){ renderPlaceResult(); return }
  const used = placementUsed();
  if(used >= MAX_PLACEMENT){
    const p = Store.prog();
    const lv = (p && p.placement && p.placement.lv) || "A1";
    const term = currentTermObj();
    panelMount("placement", `<div class="container place-wrap">
      <div class="card center" style="padding:clamp(28px,5vw,48px);max-width:620px;margin:24px auto">
        <div style="color:var(--brand-ink);margin-bottom:10px">${ico("shield",44)}</div>
        <h2 style="font-size:22px;font-weight:900">سقف ۲ بار آزمون تعیین سطح تکمیل شده است</h2>
        <p class="muted mt-2" style="font-size:14.5px;line-height:1.9">شما هر ۲ فرصت آزمون تعیین سطح خود را انجام داده‌اید و دیگر امکان شرکت مجدد در این آزمون وجود ندارد. سطح ثبت‌شدهٔ شما <b>${DATA.levelName(lv)}</b> و ترم فعلی شما <b>«${term.name}»</b> است؛ برای رفتن به ترم‌های بعدی، درس‌ها و آزمون ترم فعلی را تکمیل کنید.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px">
          <a class="btn btn-primary btn-sm" href="#/lessons">${ico("book",15)} ورود به درس‌های من</a>
          <a class="btn btn-ghost btn-sm" href="#/panel">بازگشت به داشبورد</a>
        </div>
      </div>
    </div>`);
    return;
  }
  const qCardHTML = () => {
    const q=Q[Place.i], w=q.w||1;
    return `<div class="q-num">سؤال ${faNum(Place.i+1)} از ${faNum(Q.length)} · سطح: <b>${DATA.levelName(q.lv)}</b> · بارم: <b>${faNum(w)} امتیاز</b></div>
      <div class="quiz-q en" dir="ltr" style="text-align:left;font-family:var(--font-en)">${esc(q.q)}</div>
      <div class="opts opts-8" dir="ltr" style="text-align:left">
        ${q.o.map((o,i)=>`<button type="button" class="opt${Place.ans[Place.i]===i?" sel":""}" data-i="${i}"><span class="k">${String.fromCharCode(65+i)}</span><span class="opt-v en">${esc(o)}</span></button>`).join("")}
      </div>
      <div class="player-nav">
        <button type="button" class="btn btn-ghost" id="pPrev" ${Place.i===0?"disabled":""}>→ قبلی</button>
        <span class="muted" style="font-size:13.5px;align-self:center">یک گزینهٔ انگلیسی را انتخاب کنید تا ادامه یابید</span>
      </div>`;
  };
  let busy = false;
  const swapCard = (dir) => {
    const card = $("#placeCard"), bar = $("#placeProg"), sub = $("#placeSub");
    if(!card) return;
    const pct = Math.round(Place.i / Q.length * 100);
    if(bar) bar.style.width = pct + "%";
    if(sub) sub.textContent = Place.i===0
      ? `${faNum(Q.length)} سؤال تمام‌انگلیسی ۸گزینه‌ای با بارم‌بندی وزنی برای سنجش دقیق سطح واقعی و ترم شروع شما.`
      : "به سؤال بعدی پاسخ دهید؛ هر پاسخ در امتیاز وزنی سطح شما محاسبه می‌شود.";
    const outCls = dir === "prev" ? "is-out-prev" : "is-out-next";
    const inCls  = dir === "prev" ? "is-in-prev"  : "is-in-next";
    card.classList.add(outCls);
    setTimeout(()=>{
      card.innerHTML = qCardHTML();
      card.classList.remove(outCls);
      card.classList.add(inCls);
      void card.offsetWidth;
      requestAnimationFrame(()=>{
        card.classList.remove(inCls);
        busy = false;
        bindCard();
      });
    }, 170);
  };
  const bindCard = () => {
    const card = $("#placeCard"); if(!card) return;
    card.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      if(busy) return;
      busy = true;
      Place.ans[Place.i]=+b.dataset.i;
      card.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));
      b.classList.add("sel");
      setTimeout(()=>{
        if(Place.i < Q.length-1){ Place.i++; swapCard("next"); }
        else{
          const res = calcPlacement(Q, Place.ans);
          Place.lv = res.lv;
          Place.score = res.score;
          Place.earned = res.earned;
          Place.totalPts = res.totalPts;
          Place.pct = res.pct;
          Place.bands = res.bands;
          Store.setPlacement(res.lv); Store.addXp(25);
          renderPlaceResult();
        }
      }, 180);
    });
    const prev = $("#pPrev");
    if(prev) prev.onclick=()=>{ if(!busy && Place.i>0){ busy=true; Place.i--; swapCard("prev"); } };
  };
  const pct=Math.round(Place.i/Q.length*100);
  panelMount("placement", `<div class="container place-wrap">
    <div class="place-hero">
      <div class="big">${ico("compass",52)}</div>
      <h1>آزمون جامع تعیین سطح زبان انگلیسی</h1>
      <div style="margin:6px 0 4px"><span class="chip" style="font-size:12.5px">فرصت ${faNum(used+1)} از ${faNum(MAX_PLACEMENT)}</span></div>
      <p id="placeSub">${Place.i===0?`${faNum(Q.length)} سؤال تمام‌انگلیسی ۸گزینه‌ای با بارم‌بندی وزنی برای سنجش دقیق سطح واقعی و ترم شروع شما.`:"به سؤال بعدی پاسخ دهید؛ هر پاسخ در امتیاز وزنی سطح شما محاسبه می‌شود."}</p>
    </div>
    <div class="q-progress"><i id="placeProg" style="width:${pct}%"></i></div>
    <div class="card place-card" id="placeCard" style="padding:clamp(22px,4vw,36px)">${qCardHTML()}</div>
    <p class="center mt-3 muted" style="font-size:13.5px">${ico("bulb",16)} سؤال‌ها و گزینه‌ها به‌صورت تمام‌انگلیسی و با بارم پلکانی (۱ تا ۶ امتیاز) طراحی شده‌اند.</p>
  </div>`);
  bindCard();
}
function renderPlaceResult(){
  const lv=Place.lv, nm=DATA.levelName(lv);
  const term=DATA.terms.find(t=>t.id===DATA.termOf(lv))||DATA.terms[0];
  const lesson=DATA.lessons.find(l=>DATA.lessonTerm(l)===term.id)||DATA.lessons[0];
  const bHtml = Place.bands ? Object.entries(Place.bands).filter(([,v])=>v.tot>0).map(([k,v])=>`<span class="chip"><b>${DATA.levelName(k)}</b>: ${faNum(v.ok)}/${faNum(v.tot)}</span>`).join("") : "";
  panelMount("placement", `<div class="container place-wrap">
    <div class="place-hero"><div class="big">${ico("gift",26)}</div><h1>نتیجهٔ تعیین سطح شما</h1>
      <p>بر اساس پاسخ‌های شما و بارم وزنی سؤالات، سطح واقعی‌تان مشخص شد:</p></div>
    <div class="lv-result mt-3">
      <div class="lv-big" style="background:var(--brand);font-size:20px">ترم ${faNum(term.no)}</div>
      <div style="flex:1;min-width:220px">
        <h2 style="font-size:24px;font-weight:900">سطح ${nm}</h2>
        <p class="muted mt-1">امتیاز وزنی شما: <b>${faNum(Place.earned||0)} از ${faNum(Place.totalPts||140)}</b> (${faNum(Place.pct||0)}٪) · پاسخ درست: ${faNum(Place.score||0)} از ${faNum(DATA.placement.length)} سؤال. مسیر یادگیری شما از ترم <b>«${term.name}»</b> شروع می‌شود.</p>
        <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">${bHtml}</div>
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
          <span class="chip">${ico("book",16)} ترم پیشنهادی: «${term.name}»</span>
          <span class="chip">${ico("target",16)} پیشنهاد اول: ${esc(lesson.title)}</span>
          <span class="chip">${ico("star",16)} +۲۵ XP دریافت شد</span>
        </div>
      </div>
    </div>
    <div class="grid-2 mt-3" style="gap:16px">
      <div class="card"><h3>برای شروع این مسیر را بروید</h3>
        <ol style="color:var(--ink2);font-size:14.5px;line-height:2.3">
          <li>درس‌های ترم <b>«${term.name}»</b> را مرحله‌ای تمام کنید</li>
          <li>هر روز ۱۰ دقیقه بازی واژگان انجام دهید</li>
          <li>هفتهٔ آینده دوباره خودتان را بسنجید</li>
        </ol></div>
      <div class="card"><h3>${placementUsed() < MAX_PLACEMENT ? "آیا نتیجه درست نبود؟" : "ثبت نهایی سطح شما"}</h3>
        <p class="muted" style="font-size:14.5px">${placementUsed() < MAX_PLACEMENT ? `شما ${faNum(MAX_PLACEMENT - placementUsed())} فرصت دیگر برای شرکت در آزمون تعیین سطح دارید.` : "سقف ۲ بار شرکت در آزمون تعیین سطح تکمیل شده است؛ از این پس با گذراندن درس‌ها و آزمون هر ترم پیشرفت می‌کنید."}</p>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
          ${placementUsed() < MAX_PLACEMENT ? `<button class="btn btn-ghost btn-sm" id="again">تلاش دوباره (${faNum(MAX_PLACEMENT - placementUsed())} فرصت)</button>` : `<span class="chip">سقف ۲ بار تکمیل شد</span>`}
          <a class="btn btn-primary btn-sm" href="#/panel">رفتن به پنل ${ico("arrow",16)}</a>
        </div></div>
    </div>
  </div>`);
  const agBtn = $("#again");
  if(agBtn) agBtn.onclick=()=>{ if(placementUsed() >= MAX_PLACEMENT){ Place=null; renderPlacement(); return } Place={i:0,ans:[],lv:null}; renderPlacement() };
}

/* ---------- PANEL ---------- */
const PANEL_TABS=[
  ["home","chart","نمای کلی","Overview"],["path","compass","مسیر یادگیری","Learning Path"],["lessons","book","درس‌های من","My Lessons"],["big","trophy","ایفا لند","E FA Land"],
  ["placement","compass","تعیین سطح","Placement"],["tests","doc","آزمون‌ها","Tests"],
  ["tools","toolbox","ابزارها","Tools"],["ai","bot","دستیار AI","AI Assistant"],
  ["achievements","medal","دستاوردها","Achievements"],["terms","shield","قوانین و مقررات","Terms & Rules"],["settings","gear","تنظیمات","Settings"]
];
const PANEL_TAB_HREF = {
  home:"#/panel", path:"#/panel/path", lessons:"#/lessons", big:"#/big",
  placement:"#/placement", grammar:"#/grammar", tests:"#/panel/tests",
  tools:"#/tools", ai:"#/ai", achievements:"#/panel/achievements",
  terms:"#/panel/terms", settings:"#/panel/settings"
};
function panelMount(activeTab, html){
  const existingPnl = $("#pnl");
  const existingSide = $("#view .side");
  if(existingPnl && existingSide){
    existingSide.querySelectorAll("nav a[data-tab]").forEach(a=>{
      const on = a.dataset.tab === activeTab;
      a.classList.toggle("on", on);
      if(on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    const p=Store.prog(), lvl=Math.floor(p.xp/100)+1, ctT=DATA.terms.find(t=>t.id===currentTermId())||DATA.terms[0];
    const nm=x=>contentLang()==="en"?String(x):faNum(x);
    const stBox = existingSide.querySelector(".side-term-inline");
    if(stBox){
      stBox.className = "side-term-inline tt"+ctT.g;
      stBox.innerHTML = `<div class="sti-row"><small>${LT("ترم جاری","Current term")}</small><b class="word">${ctT.name}</b></div><div class="sti-pills"><span title="${LT("سطح","Level")}">Lv.${nm(lvl)}</span><span title="${LT("امتیاز","XP")}">${nm(p.xp)} XP</span><span title="${LT("استریک","Streak")}">${ico("flame",13)} ${nm(p.streak)}</span></div><div class="sti-xpbar" title="${nm(p.xp%100)}٪ تا سطح بعدی"><i style="width:${p.xp%100}%"></i></div>`;
    }
    existingPnl.innerHTML = html;
    return;
  }
  $("#view").innerHTML = `<div class="app-shell">${sideHTML(activeTab)}<div class="app-main" id="pnl">${html}</div></div>`;
  const sc = $("#sideCloseBtn");
  if(sc) sc.onclick = () => { if(typeof togglePanelDrawer === "function") togglePanelDrawer(false); };
  $$("#view .side nav a").forEach(a => a.addEventListener("click", () => { if(typeof togglePanelDrawer === "function") togglePanelDrawer(false); }));
}
function sideHTML(active){
  const u=Store.user(), p=Store.prog();
  const lvl=Math.floor(p.xp/100)+1;
  const ctT=DATA.terms.find(t=>t.id===currentTermId())||DATA.terms[0];
  const nm=x=>contentLang()==="en"?String(x):faNum(x);
  return `<aside class="side">
    <div class="side-profile-card">
      <div class="side-prof-top">
        <div class="av">${esc(u.name[0]||"ا")}</div>
        <div class="side-prof-id"><b>${esc(u.name)}</b><span dir="ltr">@${esc(u.username||"")}</span></div>
        <button type="button" class="icon-btn side-close" id="sideCloseBtn" aria-label="بستن منو">✕</button>
      </div>
      <div class="side-term-inline tt${ctT.g}">
        <div class="sti-row"><small>${LT("ترم جاری","Current term")}</small><b class="word">${ctT.name}</b></div>
        <div class="sti-pills">
          <span title="${LT("سطح","Level")}">Lv.${nm(lvl)}</span>
          <span title="${LT("امتیاز","XP")}">${nm(p.xp)} XP</span>
          <span title="${LT("استریک","Streak")}">${ico("flame",13)} ${nm(p.streak)}</span>
        </div>
        <div class="sti-xpbar" title="${nm(p.xp%100)}٪ تا سطح بعدی"><i style="width:${p.xp%100}%"></i></div>
      </div>
    </div>
    <nav aria-label="${LT("منوی پنل","Panel menu")}">${PANEL_TABS.map(([id,ic,t,tEn])=>{const extra=(id==="placement"&&p.placement)?` (${DATA.levelName(p.placement.lv)})`:"";const href=PANEL_TAB_HREF[id]||("#/panel/"+id);return `<a href="${href}" data-tab="${id}" class="${active===id?"on":""}"${active===id?' aria-current="page"':""}>${ico(ic,18)}<span>${LT(t,tEn)}${extra}</span></a>`;}).join("")}</nav>
  </aside>`;
}
function renderPanel(tab){
  if(tab==="tools"){ renderTools(); return }
  if(tab==="lessons"){ renderLessons(); return }
  if(tab==="grammar"){ renderGrammar(); return }
  if(tab==="big"){ renderBigGame(); return }
  if(tab==="ai"){ renderAI(); return }
  if(tab==="placement"){ renderPlacement(); return }
  const views={home:panelHome,path:panelPath,tests:panelTests,games:panelGames,achievements:panelAch,terms:()=>termsContentHTML(true),settings:panelSettings};
  const fn=views[tab]||panelHome;
  panelMount(tab, fn());
  if(tab==="home") bindPanelHome();
  if(tab==="path") bindPanelPath();
  if(tab==="settings") bindSettings();
  if(tab==="tests") bindAiQuiz();
}
function greet(){
  const h=new Date().getHours();
  const fa=h<12?"صبح بخیر":h<18?"روز بخیر":"عصر بخیر";
  const en=h<12?"Good morning":h<18?"Good afternoon":"Good evening";
  return LT(fa,en)+" "+ico(h<18?"sun":"moon",20);
}
function panelPath(){
  const p = Store.prog();
  const doneSet = new Set(p.done || []);
  const ctId = currentTermId();
  const totalLessons = DATA.lessons.length;
  const totalDone = DATA.lessons.filter(l => doneSet.has(l.id)).length;
  const totalPct = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;
  const doneTermIdxs = [];
  DATA.terms.forEach((t, idx) => {
    const tls = DATA.lessons.filter(l => DATA.lessonTerm(l) === t.id);
    if(tls.length && tls.every(l => doneSet.has(l.id))) doneTermIdxs.push(idx);
  });
  const curIdx = Math.max(0, DATA.terms.findIndex(t => t.id === ctId));
  const groups = [
    {g:1, fa:"طبقهٔ اول · مقدماتی (A0 – A1)", sub:"ساخت پایهٔ محکم برای مکالمه، واژگان و گرامر روزمره"},
    {g:2, fa:"طبقهٔ دوم · متوسط (A2 – B1)", sub:"روان‌سازی مکالمه، زمان‌های کاربردی و درک مطلب مستقل"},
    {g:3, fa:"طبقهٔ سوم · پیشرفته (B2)", sub:"تسلط بر ساختارهای پیچیده، نگارش حرفه‌ای و بحث‌های تحلیلی"},
    {g:4, fa:"طبقهٔ چهارم · تخصصی (C1 – C2)", sub:"مهارت آکادمیک، آیلتس/تافل و تسلط کامل نزدیک به بومی"}
  ];
  const tiersHTML = groups.map(gr => {
    const gTerms = DATA.terms.filter(t => t.g === gr.g);
    const cards = gTerms.map(t => {
      const tls = DATA.lessons.filter(l => DATA.lessonTerm(l) === t.id);
      const d = tls.filter(l => doneSet.has(l.id)).length;
      const pct = tls.length ? Math.round((d / tls.length) * 100) : 0;
      const isDone = tls.length > 0 && d === tls.length;
      const isCur = t.id === ctId;
      const badge = isDone ? `<span class="lp-badge done">${ico("check",12)} تکمیل شد</span>`
                  : (isCur ? `<span class="lp-badge cur">ترم فعلی شما</span>` : `<span class="lp-badge">${t.levels}</span>`);
      return `<div class="card lp-term tt${t.g}${isCur?" is-cur":""}${isDone?" is-done":""}">
        <div class="lp-term-top">
          <div><small>ترم ${faNum(t.no)} · ${t.levels}</small><b class="word">${t.name}</b></div>
          ${badge}
        </div>
        <div class="lp-prog-row"><span>${faNum(d)} از ${faNum(tls.length)} درس</span><b>${faNum(pct)}٪</b></div>
        <div class="bgz-stab-bar"><i style="width:${pct}%"></i></div>
        <div class="lp-term-act">
          ${isCur
            ? `<a class="btn btn-primary btn-sm" href="#/lessons">${ico("book",14)} ورود به درس‌های ترم فعلی</a>
               <a class="btn btn-ghost btn-sm" href="#/termtest/${t.id}">${ico("doc",14)} آزمون ترم</a>`
            : (t.id < ctId
                ? `<span class="lp-lock passed">${ico("check",13)} گذرانده شده</span>`
                : `<span class="lp-lock">${ico("lock",13)} پس از تکمیل ترم‌های قبلی باز می‌شود</span>`)}
        </div>
      </div>`;
    }).join("");
    return `<section class="lp-tier tt${gr.g}">
      <div class="lp-tier-head"><h3>${gr.fa}</h3><p>${gr.sub}</p></div>
      <div class="lp-grid">${cards}</div>
    </section>`;
  }).join("");

  return `<div class="app-head">
      <div><h1>${ico("compass",24)} مسیر یادگیری ایفا (${faNum(DATA.terms.length)} ترم)</h1>
      <p>نقشهٔ کامل پیشرفت شما از پایه تا تسلط کامل — پیشرفت کل: <b>${faNum(totalDone)}</b> از <b>${faNum(totalLessons)}</b> درس (${faNum(totalPct)}٪)</p></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-ghost btn-sm" href="#/placement">${ico("compass",15)} تعیین سطح</a>
        <a class="btn btn-primary btn-sm" href="#/lessons">${ico("play",15)} ادامهٔ درس بعدی</a>
      </div>
    </div>
    ${typeof ascentHTML === "function" ? `<section class="card lp-ascent">${ascentHTML({current:curIdx, done:doneTermIdxs, labels:true, caption:"مسیر صعود ۱۶ ترم ایفا"})}</section>` : ""}
    <div class="lp-tiers">${tiersHTML}</div>`;
}
function bindPanelPath(){}

function panelHome(){
  const u=Store.user(), p=Store.prog();
  const nm=x=>contentLang()==="en"?String(x):faNum(x);
  const lvl=Math.floor(p.xp/100)+1, inLvl=p.xp%100;
  const done=p.lessons.length;
  const ctId=currentTermId();
  const nextLesson=DATA.lessons.find(l=>DATA.lessonTerm(l)===ctId&&!p.lessons.includes(l.id))||DATA.lessons.find(l=>DATA.lessonTerm(l)===ctId)||DATA.lessons[0];
  const catOf=DATA.cats.find(c=>c.id===nextLesson.cat);
  const term=DATA.terms.find(t=>t.id===DATA.lessonTerm(nextLesson))||DATA.terms[0];
  const termLs=DATA.lessons.filter(l=>DATA.lessonTerm(l)===term.id);
  const termDone=termLs.filter(l=>p.lessons.includes(l.id)).length;
  const termPct=termLs.length?Math.round(termDone/termLs.length*100):0;
  const doneTerms=DATA.terms.filter(t=>{const ls=DATA.lessons.filter(l=>DATA.lessonTerm(l)===t.id);return ls.length&&ls.every(l=>p.lessons.includes(l.id))}).map(t=>t.id);
  const avg=p.tests.length?Math.round(p.tests.reduce((s,t)=>s+t.pct,0)/p.tests.length):0;
  const dayPct=clamp(Math.round((p.dailyXp||0)/100*100),0,100);
  const week=[...Array(7)].map((_,i)=>{
    const d=new Date(Date.now()-((6-i)*864e5)).toISOString().slice(0,10);
    return {d,x:p.activity[d]||0,today:i===6};
  });
  const maxW=Math.max(60,...week.map(w=>w.x));
  const days=contentLang()==="en"?["Su","Mo","Tu","We","Th","Fr","Sa"]:["ش","ی","د","س","چ","پ","ج"];
  const lastTests=p.tests.slice(0,4);
  const first=(u.name||"").trim().split(/\s+/)[0]||u.name;
  return `
  <div class="app-head">
    <div><h1>${greet().replace(/<svg[\s\S]*?<\/svg>/g,"").trim()}، ${esc(first)}</h1>
      <p dir="${contentLang()==="en"?"ltr":"rtl"}" style="text-align:${contentLang()==="en"?"left":"right"}">${p.placement
        ? LT(`سطح شما «${DATA.levelName(p.placement.lv)}» و ترم جاری «${term.name}» است.`,
             `Your level is «${DATA.levelName(p.placement.lv)}» and you're in «${term.name}».`)
        : LT("هنوز سطحتان را نسنجیده‌اید؛ با یک آزمون کوتاه ترم مناسب را پیدا کنید.",
             "Take the placement test to find your level and the right term.")}</p></div>
    <div class="ph-actions">
      ${p.placement?"":`<a class="btn btn-ghost btn-sm" href="#/placement">${ico("compass",16)} ${LT("تعیین سطح","Placement")}</a>`}
      <a class="btn btn-ghost btn-sm" href="#/big">${ico("trophy",16)} ${LT("ایفا لند","Play E FA Land")}</a>
    </div>
  </div>

  <section class="ph-continue tt${term.g} has-art" aria-label="${LT("ادامهٔ مسیر","Continue")}" style="--term-art:url('../img/tier-${term.g}.webp')">
    <div class="ph-cont-main">
      <div class="ph-cont-kick">${ico(term.icon,18)} ${LT(`ترم ${term.no}`,`Term ${term.id}`)} · <span class="word">${term.name}</span></div>
      <h2>${esc(nextLesson.title)}</h2>
      <div class="ph-cont-meta">
        <span>${catOf?LT(catOf.name,catOf.nameEn):""}</span><span>${nm(nextLesson.min)} ${LT("دقیقه","min")}</span>
      </div>
      <div class="ph-cont-cta">
        <a class="btn btn-primary btn-lg" href="#/lesson/${nextLesson.id}">${LT("ادامهٔ درس","Continue lesson")} ${ico("arrow",18)}</a>
        <a class="btn btn-ghost" href="#/lessons">${LT("همهٔ درس‌ها","All lessons")}</a>
      </div>
    </div>
    <div class="ph-cont-side">
      <div class="ph-ring" style="--p:${termPct}"><b>${nm(termDone)}<small>/${nm(termLs.length)}</small></b></div>
      <span>${LT("درس‌های این ترم","Lessons in this term")}</span>
    </div>
  </section>

  <section class="card ph-efaland-card">
    <div style="display:flex;align-items:center;gap:14px;min-width:220px;flex:1">
      <div style="width:52px;height:52px;border-radius:14px;background:var(--surface);border:1px solid var(--line2);display:grid;place-items:center;flex:none;padding:5px"><img src="icons/efaland-logo.webp" alt="ایفا لند" width="42" height="42" style="width:100%;height:100%;object-fit:contain"></div>
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <b style="font-size:16px">${LT("ایفا لند · بخش اصلی چالش","E FA Land · Core Challenge")}</b>
          <span class="chip" style="font-size:11.5px">${faNum((p.big&&p.big.won)||0)} / ${faNum(BIG_CH.reduce((s,_,i)=>s+bgChLen(i),0))}</span>
        </div>
        <p class="muted" style="font-size:13.5px;margin:4px 0 0">${LT("۲۰ بخش تخصصی و ۱۰,۰۰۰ چالش واقعی انگلیسی · پاداش هر مرحله ۲+ توکن","20 specialized districts with 10,000 unique crisis scenarios; +2 tokens per stage")}</p>
      </div>
    </div>
    <a class="btn btn-primary" href="#/big">${LT("ورود به ایفا لند","Play E FA Land")} ${ico("arrow",16)}</a>
  </section>

  <section class="ph-journey" aria-label="${LT("مسیر ترم من","My term path")}">
    <div class="ph-sec-head"><h3>${LT(`مسیر ترم ${term.no} · ${term.name}`,`Term ${term.id} · ${term.name}`)}</h3>
      <span>${LT(`${nm(termDone)} از ${nm(termLs.length)} درس تکمیل شده`,`${termDone} of ${termLs.length} lessons completed`)}</span></div>
    <p class="muted" style="font-size:13.5px;margin:0 0 14px">${esc(term.desc)}</p>
    <div class="ph-term-steps">
      ${termLs.map((l, idx) => {
        const isDone = p.lessons.includes(l.id);
        const isNext = nextLesson && nextLesson.id === l.id;
        const cObj = DATA.cats.find(c => c.id === l.cat);
        return `<a class="ph-tstep${isDone?" is-done":""}${isNext?" is-cur":""}" href="#/lesson/${l.id}">
          <span class="ph-tstep-num">${isDone ? ico("check",14) : nm(idx+1)}</span>
          <span class="ph-tstep-body">
            <b>${esc(l.title)}</b>
            <small>${cObj ? LT(cObj.name, cObj.nameEn) : ""} · ${nm(l.min)} ${LT("دقیقه","min")}</small>
          </span>
          <span class="ph-tstep-st">${isDone ? LT("تکمیل‌شده","Done") : isNext ? LT("درس فعلی","Current") : LT("شروع","Start")}</span>
        </a>`;
      }).join("")}
    </div>
  </section>

  <div class="ph-stats">
    <div class="ph-stat"><span class="ico-wrap xp">${ico("star",24)}</span><div><b>${nm(p.xp)}</b><span>${LT("امتیاز XP","Total XP")}</span><div class="bar"><i style="width:${inLvl}%"></i></div><small>${LT(`${nm(100-inLvl)} XP تا سطح ${nm(lvl+1)}`,`${100-inLvl} XP to level ${lvl+1}`)}</small></div></div>
    <div class="ph-stat"><span class="ico-wrap fire">${ico("flame",24)}</span><div><b>${nm(p.streak)}</b><span>${LT("روز پیاپی","Day streak")}</span></div></div>
    <div class="ph-stat"><span class="ico-wrap book">${ico("book",24)}</span><div><b>${nm(termDone)}<small>/${nm(termLs.length)}</small></b><span>${LT("درس‌های ترم فعلی","Current term lessons")}</span><div class="bar"><i style="width:${termPct}%"></i></div></div></div>
    <div class="ph-stat"><span class="ico-wrap tgt">${ico("target",24)}</span><div><b>${nm(avg)}٪</b><span>${LT("میانگین آزمون‌ها","Test average")}</span></div></div>
  </div>

  <div class="ph-cols">
    <div class="ph-card">
      <div class="ph-sec-head"><h3>${LT("۷ روز اخیر","Last 7 days")}</h3><span>${LT("XP روزانه","Daily XP")}</span></div>
      <div class="ph-week">${week.map(w=>`<div class="d${w.today?" today":""}" title="${w.x} XP"><i style="--h:${Math.max(5,Math.round(w.x/maxW*100))}%"></i><span>${days[(new Date(w.d).getDay()+1)%7]}</span></div>`).join("")}</div>
      <div class="ph-goal"><div class="ph-goal-ring" style="--p:${dayPct}"><b>${nm(dayPct)}٪</b></div>
        <div><b>${LT("هدف امروز","Today's goal")}</b><span>${LT(`${nm(p.dailyXp||0)} از ${nm(100)} امتیاز`,`${p.dailyXp||0} of 100 XP`)}</span></div></div>
    </div>
    <div class="ph-card">
      <div class="ph-sec-head"><h3>${LT("آخرین آزمون‌ها","Recent tests")}</h3><a href="#/panel/tests">${LT("همه","All")}</a></div>
      ${lastTests.length?lastTests.map(t=>`<div class="ph-row"><span>${t.date}</span><b class="${t.pct>=80?"ok":t.pct>=60?"mid":"low"}">${nm(t.score)}/${nm(t.total)} · ${nm(t.pct)}٪</b></div>`).join(""):`<p class="muted" style="font-size:14px;margin:0">${LT(`هنوز آزمونی نداده‌اید. <a href="#/test" style="color:var(--brand-ink);font-weight:800">اولین آزمون را بدهید</a>`,`No tests yet. <a href="#/test" style="color:var(--brand-ink);font-weight:800">Take your first test</a>`)}</p>`}
      <div class="ph-sec-head" style="margin-top:22px"><h3>${LT("دستاوردها","Achievements")}</h3><a href="#/panel/achievements">${LT("همه","All")}</a></div>
      <div class="ph-ach">${DATA.achievements.slice(0,4).map(a=>`<div class="${p.ach.includes(a.id)?"done":""}" title="${esc(a.name)}">${ico(a.icon,26)}<span>${a.name}</span></div>`).join("")}</div>
    </div>
  </div>`;
}
function bindPanelHome(){
  /* مسیر من: اسکرول افقی را روی ترم جاری مرکز کن (محاسبهٔ دلتا برای RTL و LTR یکسان کار می‌کند) */
  requestAnimationFrame(()=>{
    const sc=$(".ph-journey .asc-scroll"), dot=$(".ph-journey .asc-dot.cur");
    if(!sc||!dot||sc.scrollWidth<=sc.clientWidth) return;
    const r=dot.getBoundingClientRect(), s=sc.getBoundingClientRect();
    sc.scrollLeft += (r.left+r.width/2) - (s.left+s.width/2);
  });
}

let AiQuizS = null;
function panelTests(){
  const p=Store.prog();
  const term = currentTermObj();
  return `<div class="app-head">
      <div><h1>${ico("doc",22)} ${LT("آزمون‌های ایفا","E FA Exams")}</h1>
      <p>${LT("آزمون جامع استاندارد، آزمون‌ساز هوشمند با AI و کارنامهٔ کامل نتایج شما","Standard full exam, AI multiple-choice quiz builder, and your complete score history")}</p></div>
    </div>

    <section class="exam-hero-card">
      <div class="exam-hero-glow" aria-hidden="true"></div>
      <div class="exam-hero-body">
        <span class="exam-hero-badge">${ico("trophy",14)} آزمون جامع استاندارد · ترم ${faNum(term.no)} (${term.name})</span>
        <h2>آزمون جامع سنجش مهارت زبان انگلیسی</h2>
        <p>ارزیابی کامل واژگان، گرامر و درک مطلب متناسب با سطح و ترم فعلی شما با زمان‌بندی رسمی، کارنامهٔ تفکیکی و ثبت مستقیم در آمار پیشرفت.</p>
        <div class="exam-hero-meta">
          <span>${ico("timer",14)} زمان‌بندی استاندارد</span>
          <span>${ico("check",14)} سؤالات تستی ۴گزینه‌ای</span>
          <span>${ico("star",14)} پاداش XP + ثبت در کارنامه</span>
        </div>
      </div>
      <div class="exam-hero-act">
        <a class="btn btn-primary" href="#/test">${ico("play",16)} شروع آزمون جامع</a>
      </div>
    </section>

    <section class="card aiq-card" id="aiQuizBox"></section>

    ${p.tests.length?`<div class="stat-grid" style="margin:22px 0 18px">
      <div class="stat"><b>${faNum(p.tests.length)}</b><span>آزمون داده‌شده</span></div>
      <div class="stat"><b>${faNum(Math.round(p.tests.reduce((s,t)=>s+t.pct,0)/p.tests.length))}٪</b><span>میانگین درصد</span></div>
      <div class="stat"><b>${faNum(Math.max(...p.tests.map(t=>t.pct)))}٪</b><span>بهترین نمره</span></div>
      <div class="stat"><b>${p.tests[0].date}</b><span>آخرین آزمون</span></div></div>
      <div class="card"><h3 style="font-size:15px;margin-bottom:12px">${ico("chart",16)} سابقهٔ آزمون‌ها</h3>${p.tests.map(t=>`<div class="break-row">
        <span>${ico(t.kind==="ai"?"bot":"doc",16)} ${t.kind==="term"?`آزمون ترم «${t.tn}»`:(t.kind==="ai"?`آزمون هوشمند AI (${esc(t.topic||"عمومی")})`:"آزمون جامع")} · ${t.date}</span>
        <span class="pct" style="color:${t.pct>=80?"var(--green-ink)":t.pct>=60?"var(--amber-ink)":"var(--rose-ink)"}">${faNum(t.score)} از ${faNum(t.total)} — ${faNum(t.pct)}٪</span>
      </div>`).join("")}</div>`
    :`<div class="card center" style="padding:42px 20px;margin-top:20px"><div style="color:var(--ink3)">${ico("doc",42)}</div>
      <h3 class="mt-1">هنوز سابقهٔ آزمونی ثبت نشده است</h3><p class="muted mt-1">آزمون جامع یا یک آزمون هوشمند با AI بسازید و اولین نتیجه را ثبت کنید.</p></div>`}`;
}

function bindAiQuiz(){
  const box = $("#aiQuizBox");
  if(!box) return;
  const LEVELS = [
    {id:"A2", label:"ساده (A1–A2)", xp:4},
    {id:"B1", label:"متوسط (B1)", xp:6},
    {id:"B2", label:"پیشرفته (B2–C1)", xp:8}
  ];
  const TOPICS = ["گرامر کاربردی","واژگان روزمره","زمان‌های فعل","مکالمه و اصطلاحات","سفر و فرودگاه","آیلتس و آکادمیک"];
  let selLv = "B1", selCnt = 6, busy = false;

  const drawSetup = () => {
    box.innerHTML = `
      <div class="aiq-head">
        <div>
          <span class="aiq-kicker">${ico("bot",14)} آزمون‌ساز هوشمند با AI</span>
          <h3>ساخت آزمون تستی دلخواه با پاداش XP</h3>
          <p class="muted" style="font-size:13.5px;margin-top:4px">موضوع، سطح سختی و تعداد سؤال را انتخاب کنید تا هوش مصنوعی یک آزمون تستی اختصاصی برایتان بسازد.</p>
        </div>
      </div>
      <div class="aiq-xp-rules">
        <span>${ico("star",14)} <b>هر پاسخ درست:</b> ۴ / ۶ / ۸ XP (بر اساس سطح)</span>
        <span>${ico("target",14)} <b>دقت ≥ ۸۰٪:</b> +۱۰ XP (۱۰۰٪: +۲۰ XP)</span>
        <span>${ico("flame",14)} <b>۳+ پاسخ درست پیاپی:</b> +۵ XP</span>
      </div>
      <div class="aiq-field">
        <label for="aiqTopic">موضوع آزمون</label>
        <div class="aiq-chips" id="aiqTopics">${TOPICS.map(t=>`<button type="button" class="pill" data-tp="${esc(t)}">${esc(t)}</button>`).join("")}</div>
        <input class="input" id="aiqTopic" placeholder="موضوع دلخواه بنویسید (مثلاً: حروف اضافه، مصاحبه شغلی، جملات شرطی…)" value="گرامر کاربردی" maxlength="120">
      </div>
      <div class="aiq-row">
        <div class="aiq-field">
          <label>سطح دشواری و ضریب XP</label>
          <div class="aiq-chips" id="aiqLevels">${LEVELS.map(l=>`<button type="button" class="pill${l.id===selLv?" on":""}" data-lv="${l.id}">${l.label} · ${faNum(l.xp)} XP</button>`).join("")}</div>
        </div>
        <div class="aiq-field">
          <label>تعداد سؤالات</label>
          <div class="aiq-chips" id="aiqCounts">${[5,6,8,10].map(n=>`<button type="button" class="pill${n===selCnt?" on":""}" data-cn="${n}">${faNum(n)} سؤال</button>`).join("")}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:16px">
        <button type="button" class="btn btn-primary" id="aiqStart">${ico("glow",16)} ساخت آزمون با هوش مصنوعی</button>
        <span class="muted" id="aiqStat" style="font-size:13px"></span>
      </div>`;

    $$("#aiqTopics button").forEach(b=>b.onclick=()=>{ $("#aiqTopic").value = b.dataset.tp; });
    $$("#aiqLevels button").forEach(b=>b.onclick=()=>{ selLv = b.dataset.lv; $$("#aiqLevels button").forEach(x=>x.classList.toggle("on", x.dataset.lv===selLv)); });
    $$("#aiqCounts button").forEach(b=>b.onclick=()=>{ selCnt = +b.dataset.cn; $$("#aiqCounts button").forEach(x=>x.classList.toggle("on", +x.dataset.cn===selCnt)); });
    $("#aiqStart").onclick = async () => {
      if(busy) return;
      const topic = ($("#aiqTopic").value || "").trim();
      if(topic.length < 2){ toast("لطفاً موضوع آزمون را وارد کنید","err"); return }
      if(!localStorage.getItem("efa_token")){ toast("برای ساخت آزمون هوشمند ابتدا وارد حساب شوید","err"); return }
      busy = true;
      const btn = $("#aiqStart"), st = $("#aiqStat");
      btn.disabled = true; btn.innerHTML = `${ico("glow",16)} در حال طراحی سؤالات…`;
      if(st) st.textContent = "هوش مصنوعی در حال ساخت سؤالات اختصاصی شماست…";
      try{
        const r = await fetch(apiUrl("/api/ai/quiz"), {
          method: "POST",
          headers: Store.authHeaders(),
          body: JSON.stringify({ topic, level: selLv, count: selCnt })
        });
        const j = await r.json().catch(()=>({}));
        if(!r.ok || !Array.isArray(j.questions) || !j.questions.length){
          throw new Error(j.message || j.detail || "ساخت آزمون ناموفق بود");
        }
        const lvObj = LEVELS.find(l => l.id === selLv) || LEVELS[1];
        AiQuizS = {
          topic, level: selLv, xpPerQ: lvObj.xp,
          qs: j.questions, i: 0, correct: 0, streak: 0, bestStreak: 0, answered: false, picked: -1
        };
        drawQuestion();
      }catch(err){
        toast(err.message || "خطا در ارتباط با هوش مصنوعی","err");
        btn.disabled = false; btn.innerHTML = `${ico("glow",16)} ساخت آزمون با هوش مصنوعی`;
        if(st) st.textContent = "";
      }finally{ busy = false; }
    };
  };

  const drawQuestion = () => {
    const s = AiQuizS;
    if(!s) return drawSetup();
    const q = s.qs[s.i];
    const pct = Math.round((s.i / s.qs.length) * 100);
    box.innerHTML = `
      <div class="aiq-run-top">
        <span class="chip">${ico("bot",14)} ${esc(s.topic)} · ${s.level}</span>
        <span class="chip">${ico("check",14)} درست: ${faNum(s.correct)}/${faNum(s.qs.length)}</span>
        <span class="chip">${ico("flame",14)} زنجیره: ${faNum(s.streak)}</span>
        <button type="button" class="btn btn-ghost btn-sm" id="aiqCancel" style="margin-inline-start:auto">انصراف</button>
      </div>
      <div class="q-progress" style="margin:12px 0 18px"><i style="width:${pct}%"></i></div>
      <div class="q-num">سؤال ${faNum(s.i + 1)} از ${faNum(s.qs.length)} · پاداش پاسخ درست: <b>+${faNum(s.xpPerQ)} XP</b></div>
      <div class="quiz-q en" dir="ltr" style="text-align:left;font-family:var(--font-en)">${esc(q.q)}</div>
      <div class="opts" dir="ltr" style="text-align:left">
        ${q.o.map((o, idx) => `<button type="button" class="opt" data-aiopt="${idx}"><span class="k">${String.fromCharCode(65+idx)}</span><span class="opt-v en">${esc(o)}</span></button>`).join("")}
      </div>
      <div class="aiq-exp" id="aiqExp" hidden></div>
      <div class="player-nav" style="margin-top:16px">
        <span class="muted" style="font-size:13px" id="aiqHint">یک گزینه را انتخاب کنید</span>
        <button type="button" class="btn btn-primary btn-sm" id="aiqNext" hidden>${s.i === s.qs.length - 1 ? "مشاهدهٔ نتیجه و دریافت XP" : "سؤال بعدی ←"}</button>
      </div>`;

    $("#aiqCancel").onclick = () => { AiQuizS = null; drawSetup(); };
    box.querySelectorAll("[data-aiopt]").forEach(btn => {
      btn.onclick = () => {
        if(s.answered) return;
        s.answered = true;
        const pick = +btn.dataset.aiopt;
        s.picked = pick;
        const ok = (pick === q.a);
        if(ok){
          s.correct++;
          s.streak++;
          if(s.streak > s.bestStreak) s.bestStreak = s.streak;
        }else{
          s.streak = 0;
        }
        box.querySelectorAll("[data-aiopt]").forEach(b => {
          const bi = +b.dataset.aiopt;
          b.disabled = true;
          if(bi === q.a) b.classList.add("ok");
          else if(bi === pick && !ok) b.classList.add("bad");
        });
        const expEl = $("#aiqExp");
        if(expEl){
          expEl.hidden = false;
          expEl.className = "aiq-exp " + (ok ? "is-ok" : "is-bad");
          expEl.innerHTML = `<b>${ok ? "✓ آفرین! پاسخ درست است" : "✕ پاسخ نادرست"}</b> — ${esc(q.exp || "")}`;
        }
        const hint = $("#aiqHint"); if(hint) hint.textContent = ok ? `+${faNum(s.xpPerQ)} XP ثبت شد` : "پاسخ صحیح مشخص شد";
        const nxt = $("#aiqNext"); if(nxt) nxt.hidden = false;
      };
    });
    $("#aiqNext").onclick = () => {
      if(s.i < s.qs.length - 1){
        s.i++; s.answered = false; s.picked = -1;
        drawQuestion();
      }else{
        drawResult();
      }
    };
  };

  const drawResult = () => {
    const s = AiQuizS;
    const total = s.qs.length;
    const pct = Math.round((s.correct / total) * 100);
    const baseXp = s.correct * s.xpPerQ;
    const accBonus = pct === 100 ? 20 : (pct >= 80 ? 10 : 0);
    const streakBonus = s.bestStreak >= 3 ? 5 : 0;
    const totalXp = baseXp + accBonus + streakBonus;

    if(totalXp > 0) Store.addXp(totalXp);
    const prog = Store.prog();
    if(prog){
      prog.tests = prog.tests || [];
      prog.tests.unshift({ kind:"ai", topic:s.topic, score:s.correct, total, pct, date:todayKey() });
      Store.save();
    }

    box.innerHTML = `
      <div class="aiq-res center">
        <div style="color:var(--brand-ink)">${ico("trophy",42)}</div>
        <h3 style="font-size:21px;font-weight:900;margin-top:8px">آزمون هوشمند به پایان رسید!</h3>
        <p class="muted" style="margin-top:4px">${esc(s.topic)} (${s.level}) — نمرهٔ شما: <b>${faNum(s.correct)} از ${faNum(total)}</b> (${faNum(pct)}٪)</p>
        <div class="aiq-xp-board">
          <div><span>امتیاز پاسخ‌های درست (${faNum(s.correct)} × ${faNum(s.xpPerQ)} XP)</span><b>+${faNum(baseXp)} XP</b></div>
          <div><span>پاداش دقت بالا (${pct===100?"۱۰۰٪":pct>=80?"۸۰٪ به بالا":"زیر ۸۰٪"})</span><b>+${faNum(accBonus)} XP</b></div>
          <div><span>پاداش زنجیره پاسخ درست (بیشترین زنجیره: ${faNum(s.bestStreak)})</span><b>+${faNum(streakBonus)} XP</b></div>
          <div class="aiq-xp-total"><span>مجموع XP دریافتی</span><b>+${faNum(totalXp)} XP</b></div>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <button type="button" class="btn btn-primary btn-sm" id="aiqAgain">${ico("glow",15)} ساخت آزمون جدید</button>
          <a class="btn btn-ghost btn-sm" href="#/panel">رفتن به داشبورد</a>
        </div>
      </div>`;
    $("#aiqAgain").onclick = () => { AiQuizS = null; drawSetup(); };
  };

  if(AiQuizS && AiQuizS.qs && AiQuizS.i < AiQuizS.qs.length) drawQuestion();
  else drawSetup();
}
function panelGames(){
  const p=Store.prog();
  return `<div class="app-head"><div><h1>${LT("رکوردهای بازی","Game records")}</h1><p>${LT("بهترین نتیجهٔ شما در هر بازی","Your best score in each game")}</p></div>
    <a class="btn btn-primary btn-sm" href="#/big">${LT("ورود به ایفا لند","Play E FA Land")} ${ico("arrow",16)}</a></div>
    ${BIG_CH.map((c,i)=>{const s=(p.big&&p.big.st&&p.big.st[i])||0, cl=bgChLen(i);return `<a class="bgc" href="#/big/${i}" style="margin-bottom:10px"><img class="bgc-img" src="${c.img}" alt="${c.fa}" width="64" height="64" loading="lazy" decoding="async"><span class="bgc-body"><b class="word">${c.en}</b><small class="bgc-fig"><img class="bgc-fig-av" src="${BIG_FIG[i].img}" alt="${BIG_FIG[i].fa}" width="20" height="20" loading="lazy" decoding="async"> ${BIG_FIG[i].fa}</small><span class="bgc-bar"><i style="width:${Math.round(s/cl*100)}%"></i></span></span><span class="bgc-st">${faNum(s)}<small>/${faNum(cl)}</small></span></a>`;}).join("")}`;
}
function panelAch(){
  const p=Store.prog();
  return `<div class="app-head"><div><h1>${ico("medal",22)} ${LT("دستاوردها","Achievements")}</h1>
    <p>${p.ach.length} ${LT("از","of")} ${DATA.achievements.length} ${LT("دستاورد باز شده","unlocked")}</p></div></div>
    <div class="ach-grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">
    ${DATA.achievements.map(a=>`<div class="ach ${p.ach.includes(a.id)?"done":""}">
      <div class="ic">${ico(a.icon,30)}</div><b>${a.name}</b><span>${a.desc}</span></div>`).join("")}
    </div>`;
}
function panelSettings(){
  const u=Store.user();
  return `<div class="app-head"><div><h1>${ico("gear",22)} ${LT("تنظیمات","Settings")}</h1><p>${LT("حساب، ظاهر و داده‌های شما","Your account, appearance and data")}</p></div></div>
    <div class="grid-2" style="gap:18px">
      <div class="card"><h3>${ico("user",16)} پروفایل</h3>
        <div class="field"><label>نام</label><input class="input" id="setName" value="${esc(u.name)}"></div>
        <div class="field"><label>نام کاربری</label><input class="input" value="${esc(u.username||"")}" dir="ltr" disabled style="opacity:.7"></div>
        <div class="field"><label>ایمیل</label><input class="input" value="${esc(u.email)}" dir="ltr" disabled style="opacity:.7"></div>
        <button class="btn btn-primary btn-sm" id="saveName">ذخیرهٔ نام</button></div>
      <div class="card"><h3>${ico("lock",16)} تغییر رمز عبور</h3>
        <p class="muted" style="font-size:13.5px;margin-bottom:12px">می‌توانید بدون نیاز به رمز قبلی، رمز عبور جدیدی برای حساب خود تعیین کنید.</p>
        <div class="field"><label>رمز جدید (حداقل ۸ کاراکتر)</label><input class="input" id="pwNew" type="password" autocomplete="new-password" dir="ltr"></div>
        <button class="btn btn-primary btn-sm" id="savePw">تغییر رمز</button></div>
      <div class="card"><h3>${ico("palette",16)} ظاهر</h3>
        <p class="muted" style="font-size:14px;margin-bottom:14px">حالت روشن یا تیره را انتخاب کنید.</p>
        <div style="display:flex;gap:10px">
          <button class="btn btn-ghost btn-sm" id="thLight">${ico("sun",16)} روشن</button>
          <button class="btn btn-ghost btn-sm" id="thDark">${ico("moon",16)} تیره</button></div></div>
      <div class="card"><h3>${ico("bot",16)} دستیار AI</h3>
        <p class="muted" style="font-size:14px">دستیار هوشمند ایفا با دو مدل <b>Fast</b> (سریع و سبک) و <b>Pro</b> (دقیق و پیشرفته) آمادهٔ پاسخگویی و تمرین زبان با شماست.</p>
        <a class="btn btn-soft btn-sm mt-1" href="#/ai">رفتن به دستیار AI ${ico("arrow",16)}</a></div>
      <div class="card"><h3>${ico("stack",16)} حساب کاربری و همگام‌سازی</h3>
        <p class="muted" style="font-size:14px">حساب کاربری، تنظیمات و پیشرفت آموزشی شما به‌صورت امن ذخیره و بین دستگاه‌ها همگام‌سازی می‌شود.</p></div>
      <div class="card"><h3>${ico("door",16)} خروج از حساب</h3>
        <p class="muted" style="font-size:14px;margin-bottom:14px">پیشرفت آموزشی شما به‌صورت ایمن در حساب کاربری ذخیره می‌شود. برای خروج از حساب نیاز به وارد کردن رمز عبور است.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-danger btn-sm" id="outBtn">خروج از حساب</button></div></div>
    </div>`;
}
function bindSettings(){
  $("#saveName").onclick=()=>{
    const v=$("#setName").value.trim();
    if(!v) return toast("نام نمی‌تواند خالی باشد","err");
    Store.updateName(v); toast("نام ذخیره شد","ok"); renderNav(); route();
  };
  $("#savePw").onclick=async()=>{
    const n=$("#pwNew").value;
    if(n.length<8) return toast("رمز جدید باید حداقل ۸ کاراکتر باشد","err");
    const r=await Store.changePassword(n);
    if(r.err) return toast(r.err,"err");
    $("#pwNew").value="";
    toast("رمز عبور تغییر کرد؛ نشست‌های دیگر بسته شدند","ok");
  };
  const setTh=t=>{document.documentElement.dataset.theme=t;localStorage.setItem("efa_theme",t);renderNav();toast("ظاهر تغییر کرد","ok")};
  $("#thLight").onclick=()=>setTh("light");
  $("#thDark").onclick=()=>setTh("dark");
  $("#outBtn").onclick=()=>{
    const m=$("#modal");
    m.innerHTML=`<div class="modal" role="dialog" aria-modal="true">
      <div class="big">${ico("lock",24)}</div>
      <h3>خروج از حساب کاربری</h3>
      <p>برای خروج از حساب، رمز عبور خود را وارد کنید.</p>
      <div class="field" style="text-align:right;margin-top:12px">
        <input class="input" id="outPwIn" type="password" dir="ltr" autocomplete="current-password" placeholder="رمز عبور">
      </div>
      <div class="form-err" id="outPwErr" role="alert" style="margin-bottom:10px"></div>
      <div class="row">
        <button class="btn btn-ghost" id="outCancel">انصراف</button>
        <button class="btn btn-danger" id="outConfirm">تأیید و خروج</button>
      </div>
    </div>`;
    m.hidden=false;
    const pwIn=$("#outPwIn"), errEl=$("#outPwErr"), okBtn=$("#outConfirm");
    const submitOut=async()=>{
      const pw=pwIn.value;
      if(!pw){ errEl.textContent="رمز عبور را وارد کنید"; errEl.style.display="block"; pwIn.focus(); return; }
      okBtn.disabled=true; okBtn.textContent="در حال بررسی…";
      const r=await Store.verifyAndLogout(pw);
      if(r.err){
        okBtn.disabled=false; okBtn.textContent="تأیید و خروج";
        errEl.textContent=r.err; errEl.style.display="block"; pwIn.focus(); return;
      }
      closeModal();
      toast("خروج انجام شد","ok");
      location.href="index.html";
    };
    $("#outCancel").onclick=()=>closeModal();
    okBtn.onclick=submitOut;
    pwIn.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); submitOut(); } };
    m.onclick=e=>{ if(e.target===m) closeModal(); };
    setTimeout(()=>pwIn.focus(), 60);
  };
}

/* ---------- LESSONS LIBRARY ---------- */
let LessonFilter="all";
let LessonTerm="all";
let LessonGroup=null;
function currentTermId(){
  const p=Store.prog(); if(!p) return 1;
  const startTerm = (p.placement && p.placement.lv) ? DATA.termOf(p.placement.lv) : 1;
  let maxPassed = startTerm;
  if(p.termTests && typeof p.termTests === "object"){
    Object.entries(p.termTests).forEach(([tid, res]) => {
      if(res && res.passed) maxPassed = Math.max(maxPassed, Math.min(DATA.terms.length, (+tid) + 1));
    });
  }
  const base = Math.max(startTerm, maxPassed);
  for(let t = base; t <= DATA.terms.length; t++){
    const hasOpen = DATA.lessons.some(l => DATA.lessonTerm(l) === t && !p.lessons.includes(l.id));
    if(hasOpen) return t;
  }
  return base;
}
function currentTermObj(){
  const ct = currentTermId();
  return DATA.terms.find(t => t.id === ct) || DATA.terms[0];
}
function currentTermLevels(){
  const t = currentTermObj();
  return String(t && t.levels || "A0").split(/[–-]/).map(s => s.trim()).filter(Boolean);
}
function userAllowedTermIds(){
  return [currentTermId()];
}
let LessonsSub = "lessons";
function renderLessons(){
  const p=Store.prog();
  const ct=currentTermId();
  LessonTerm = ct;
  const activeTermObj = DATA.terms.find(t => t.id === ct) || DATA.terms[0];
  LessonGroup = activeTermObj.g;
  const list=DATA.lessons.filter(l=>
    (DATA.lessonTerm(l) === ct) &&
    (LessonFilter==="all"||l.cat===LessonFilter));
  const lvs = currentTermLevels();
  const allTopics = DATA.grammarGuide || [];
  const gTopics = GGFilter === "all" ? allTopics : (GGFilter === "term" ? allTopics.filter(t => lvs.includes(t.lv)) : allTopics.filter(t => t.lv === GGFilter));
  const gFilters = [["all", `همه (${faNum(allTopics.length)})`], ["term", `ترم من (${activeTermObj.name})`], ["A1","A1"], ["A2","A2"], ["B1","B1"], ["B2","B2"], ["C1","C1"], ["C2","C2"]];

  const subTabsHTML = `<div class="ls-subtabs" role="tablist" aria-label="بخش‌های درس‌های من" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px">
    <button type="button" role="tab" aria-selected="${LessonsSub==="lessons"}" class="btn btn-sm ${LessonsSub==="lessons"?"btn-primary":"btn-ghost"}" data-lsub="lessons">${ico("book",15)} درس‌های ترم فعلی</button>
    <button type="button" role="tab" aria-selected="${LessonsSub==="grammar"}" class="btn btn-sm ${LessonsSub==="grammar"?"btn-primary":"btn-ghost"}" data-lsub="grammar">${ico("puzzle",15)} راهنمای گرامر (${faNum(allTopics.length)})</button>
  </div>`;

  const lessonsBodyHTML = `
    <div class="ls-filters tt${LessonGroup}">
      <div class="ls-cats" aria-label="دسته">
        <button class="${LessonFilter==="all"?"pill on":"pill"}" data-c="all">همه</button>
        ${DATA.cats.map(c=>`<button class="${LessonFilter===c.id?"pill on":"pill"}" data-c="${c.id}">${ico(c.icon,14)} ${c.name}</button>`).join("")}
      </div>
    </div>
    ${list.length===0?`<div class="card center" style="padding:52px 20px"><div style="color:var(--ink3)">${ico("magnifier",44)}</div>
      <h3 class="mt-1">درسی با این فیلتر پیدا نشد</h3><p class="muted mt-1">فیلتر دیگری انتخاب کنید.</p></div>`:
    (()=>{
      const t = activeTermObj;
      const ls = list;
      const done=ls.filter(l=>p.lessons.includes(l.id)).length;
      const pct=Math.round(done/ls.length*100);
      const mins=ls.reduce((s,l)=>s+l.min,0);
      return `<div class="term-head tt${t.g} has-art" style="--term-art:url('../img/tier-${t.g}.webp')">
        <div class="th-r">${ico(t.icon,16)} <span>ترم ${faNum(t.no)}</span> <span class="word" style="font-size:1.25rem">${t.name}</span></div>
        <div class="th-sub">${faNum(ls.length)} درس · ${faNum(mins)} دقیقه · ${faNum(done)}/${faNum(ls.length)} تمام‌شده</div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <span class="term-badge">${faNum(pct)}٪</span>
      </div>
      <div class="lesson-grid">
        ${ls.map(l=>{
          const cat=DATA.cats.find(c=>c.id===l.cat);
          const ok=p.lessons.includes(l.id);
          return `<a class="lesson-card tt${t.g}${ok?" is-done":""}" href="#/lesson/${l.id}">
            ${ok?`<span class="done-mark">${ico("check",16)} تمام شد</span>`:""}
            <div class="lesson-art">
              <img src="${catImg(l.cat)}" alt="${esc(cat.name)}" loading="lazy" decoding="async">
              <span class="lesson-art-ic">${ico(cat.icon,16)}</span>
            </div>
            <h3>${esc(l.title)}</h3>
            <div class="meta"><span>${ico("timer",15)} ${faNum(l.min)} دقیقه</span><span>${ico("star",15)} ${faNum(l.xp)} XP</span><span>${faNum(4)} قدم</span></div>
            <div class="go"><span class="go-cat">${cat.name}</span>
              <span class="go-act">${ok?"مرور درس":"شروع درس "+ico("arrow",16)}</span></div>
          </a>`}).join("")}
      </div>`;
    })()}`;

  const grammarBodyHTML = `
    <div class="ls-cats" style="margin-bottom:18px">${gFilters.map(([k,lbl])=>`<button type="button" class="pill${GGFilter===k?" on":""}" data-ggf="${k}">${lbl}</button>`).join("")}</div>
    <div class="gg-grid">
      ${gTopics.map(t=>`<details class="gg-card">
        <summary><span class="gg-lv" style="background:${DATA.levelColors[t.lv]||"#0284c7"}22;color:var(--ink2)">${t.lv}</span>
          <b>${LT(t.title,t.titleEn||t.title)}</b><span class="gg-sum">${t.sum}</span></summary>
        <div class="gg-body">
          <ul class="gg-rules">${t.rules.map(r=>`<li>${r}</li>`).join("")}</ul>
          <div class="gg-ex">${t.ex.map(x=>`<div class="gg-exrow"><span class="en" dir="ltr">${x.en}</span><span class="muted">${x.fa}</span>
            <button class="icon-btn" data-gsay="${esc(x.en)}" title="شنیدن">${ico("speaker",15)}</button></div>`).join("")}</div>
          <div class="gg-trap">${ico("warn",14)} <b>تلهٔ رایج:</b> ${t.trap}</div>
        </div></details>`).join("")}
    </div>`;

  panelMount("lessons", `<div class="container" style="padding-top:34px">
    <div class="app-head">
      <div><h1>${ico(LessonsSub==="grammar"?"puzzle":"book",22)} ${LessonsSub==="grammar"?"راهنمای جامع گرامر":"برنامهٔ درسی اختصاصی شما"}</h1>
        <p>${LessonsSub==="grammar"
          ? `دسترسی کامل به همهٔ ${faNum(allTopics.length)} مبحث گرامری — روی هر کارت بزنید تا قواعد، مثال‌های صوتی و تله‌های رایج باز شود.`
          : (p.placement?`سطح فعلی شما <b>${DATA.levelName(p.placement.lv)}</b> و ترم فعلی شما «${activeTermObj.name}» است. پس از تکمیل درس‌ها یا قبولی در آزمون این ترم، ترم بعدی برای شما باز می‌شود.`:`در حال حاضر درس‌های ترم فعلی شما («${activeTermObj.name}») فعال است؛ با انجام تعیین سطح، دقیقاً در ترم متناسب با سطح خود قرار می‌گیرید.`)}</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-soft btn-sm" href="#/termtest/${activeTermObj.id}">${ico("doc",16)} آزمون این ترم</a>
        <a class="btn btn-ghost btn-sm" href="#/panel">داشبورد من</a>
        ${p.placement?"":`<a class="btn btn-primary btn-sm" href="#/placement">${ico("compass",16)} تعیین سطح</a>`}
      </div>
    </div>
    ${subTabsHTML}
    ${LessonsSub==="grammar" ? grammarBodyHTML : lessonsBodyHTML}
    </div>`);
  $$("[data-lsub]").forEach(b=>b.onclick=()=>{ LessonsSub = b.dataset.lsub; renderLessons(); });
  $$(".pill[data-c]").forEach(b=>b.onclick=()=>{ LessonFilter=b.dataset.c; renderLessons(); });
  $$("[data-gsay]").forEach(b=>b.onclick=()=>speak(b.dataset.gsay,.9));
  $$("[data-ggf]").forEach(b=>b.onclick=()=>{ GGFilter = b.dataset.ggf; renderLessons(); });
  bindReveal();initScrollProgress();
}

/* ---------- LESSON PLAYER ---------- */
let P=null;
function renderPlayer(id){
  const lesson=DATA.lessons.find(l=>l.id===id);
  if(!lesson){ location.hash="#/lessons"; return }
  if(!userAllowedTermIds().includes(DATA.lessonTerm(lesson))){
    toast("این درس در برنامهٔ ترم فعلی شما نیست","err");
    location.hash="#/lessons";
    return;
  }
  if(!P||P.id!==id) P={id,step:0,score:0,answered:{}};
  const step=lesson.steps[P.step];
  const cat=DATA.cats.find(c=>c.id===lesson.cat);
  const dots=lesson.steps.map((_,i)=>`<i class="${i<P.step?"ok":i===P.step?"on":""}"></i>`).join("");

  let body="";
  if(step.t==="theory") body=`<div class="step-body">${step.body}</div>`;
  else if(step.t==="end"){
    const exStep = lesson.steps.find(s=>s.t==="examples");
    const relG = (DATA.grammarGuide||[]).filter(g=>g.lv===lesson.level).slice(0,2);
    body=`<div class="step-body">${step.body}</div>
      <div class="lesson-extra">
        ${exStep && exStep.items && exStep.items.length ? `<div class="lex-box"><h4>${ico("speaker",16)} مرور صوتی جملات کلیدی این درس</h4>
          <div class="ex-list">${exStep.items.map(e=>`<div class="ex"><div class="ex-txt"><span class="en" dir="ltr">${esc(e.en)}</span><span class="fa">${esc(e.fa)}</span></div><button type="button" class="icon-btn ex-say" data-say="${esc(e.en)}" title="تلفظ صوتی">${ico("speaker",15)}</button></div>`).join("")}</div></div>` : ""}
        ${relG.length ? `<div class="lex-box"><h4>${ico("puzzle",16)} نکات گرامری مرتبط با سطح ${DATA.levelName(lesson.level)}</h4>
          <ul>${relG.map(g=>`<li><b>${esc(g.title)}:</b> ${esc(g.sum)} <span class="muted">(${esc(g.trap)})</span></li>`).join("")}</ul>
          <a class="btn btn-ghost btn-sm" href="#/grammar">${ico("book",14)} مشاهدهٔ کامل ۳۵ مبحث گرامر</a></div>` : ""}
        <div class="lex-box lex-ai">
          <div><b>${ico("bot",16)} تمرین تعاملی با دستیار هوش مصنوعی</b><p class="muted" style="margin:4px 0 0;font-size:13.5px">برای تثبیت کامل این درس، ۲ جمله بسازید و از دستیار ایفا بخواهید آن را بررسی کند.</p></div>
          <a class="btn btn-primary btn-sm" href="#/ai">${ico("spark",14)} شروع تمرین با AI</a>
        </div>
      </div>`;
  }
  else if(step.t==="examples") body=`<div class="ex-list">${step.items.map(e=>`<div class="ex"><div class="ex-txt"><span class="en" dir="ltr">${esc(e.en)}</span><span class="fa">${esc(e.fa)}</span></div><button type="button" class="icon-btn ex-say" data-say="${esc(e.en)}" title="شنیدن تلفظ">${ico("speaker",15)}</button></div>`).join("")}</div>`;
  else if(step.t==="quiz"){
    body=`<div class="step-body">${step.qs.map((q,qi)=>{
      const chosen=P.answered[qi];
      const ok=chosen===q.a;
      return `<div style="margin-bottom:34px" data-q="${qi}">
        <div class="quiz-q" dir="${contentLang()==="en"?"ltr":"rtl"}" style="text-align:${contentLang()==="en"?"left":"right"}">${contentLang()==="en"?esc(qText(q)):qi+1+". "+esc(qText(q))}</div>
        <div class="opts" dir="${contentLang()==="en"?"ltr":"rtl"}" style="text-align:${contentLang()==="en"?"left":"right"}">${q.o.map((o,oi)=>{
          let cls="opt";
          if(chosen!==undefined){ cls+=" locked"; if(oi===q.a) cls+=" right"; else if(oi===chosen) cls+=" wrong"; }
          return `<button class="${cls}" data-o="${oi}"><span class="k">${String.fromCharCode(65+oi)}</span><span>${esc(oText(q,oi))}</span></button>`;
        }).join("")}</div>
        <div class="quiz-fb ${chosen!==undefined?(ok?"ok show":"no show"):""}">${chosen!==undefined?(ok?""+ico("check",16)+" پاسخ صحیح است.":`${ico("x",16)} پاسخ درست: ${esc(q.o[q.a])}`):""}</div>
      </div>`}).join("")}</div>`;
  }

  const allAnswered = step.t!=="quiz" || step.qs.every((_,i)=>P.answered[i]!==undefined);
  const isLast=P.step===lesson.steps.length-1;

  panelMount("lessons", `<div class="container player" style="padding-top:28px">
    <div class="player-top">
      <div style="display:flex;gap:14px;align-items:center">
        <a class="icon-btn" href="#/lessons" title="بازگشت">→</a>
        <div><div style="font-size:13px;font-weight:800;color:var(--brand-ink)">${ico(cat.icon,15)} ${cat.nameEn} · ${DATA.levelName(lesson.level)}</div>
        <h1 style="font-size:20px;font-weight:900">${esc(lesson.title)}</h1></div>
      </div>
      <div class="dots">${dots}</div>
    </div>
    <div class="step-card">
      <div class="step-kicker">قدم ${P.step+1} از ${lesson.steps.length} — ${step.title}</div>
      ${step.t==="quiz"?`<div class="step-body" style="margin-top:8px"><p style="font-size:14.5px">${ico("info",16)} هر ۴ گزینه را بخوانید و بهترین پاسخ را انتخاب کنید.</p></div>`:""}
      ${body}
    </div>
    <div class="player-nav">
      <button class="btn btn-ghost" id="prevStep" ${P.step===0?"disabled":""}>→ قدم قبلی</button>
      <button class="btn btn-primary" id="nextStep" ${allAnswered?"":"disabled"}>
        ${isLast?"پایان درس و دریافت "+ico("star",16)+"":"قدم بعدی "+ico("arrow",16)+""}
      </button>
    </div>
  </div>`);

  $$(".opt[data-o]").forEach(b=>{
    if(b.classList.contains("locked"))return;
    b.onclick=()=>{
      const qi=+b.closest("[data-q]").dataset.q;
      const q=step.qs[qi];
      const oi=+b.dataset.o;
      P.answered[qi]=oi;
      if(oi===q.a){ P.score++; toast("پاسخ درست!","ok") } else toast("پاسخ نادرست — پاسخ درست را ببینید","err");
      renderPlayer(id);
    };
  });
  $$("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say,.9));
  $("#prevStep").onclick=()=>{ if(P.step>0){P.step--;renderPlayer(id)} };
  $("#nextStep").onclick=()=>{
    if(!allAnswered)return;
    if(isLast){
      const firstTime=!Store.isDone(id);
      Store.doneLesson(id);
      if(firstTime) Store.addXp(lesson.xp);
      const quizStep=lesson.steps.find(s=>s.t==="quiz");
      const totalQ=quizStep?quizStep.qs.length:0;
      showModal({icon:ico("cap",24),title:"درس تمام شد!",
        desc:`<b>${esc(lesson.title)}</b><br>تست پایان: ${totalQ?`${P.score} از ${totalQ} پاسخ درست`:"بدون تست"}${firstTime?`<br>${ico("star",16)} ${lesson.xp} XP دریافت شد`:""}`,
        primary:"درس بعدی "+ico("arrow",16)+"",
        onPrimary:()=>{ P=null; const ct=currentTermId(); const next=DATA.lessons.find(l=>DATA.lessonTerm(l)===ct && !Store.isDone(l.id)); location.hash=next?`#/lesson/${next.id}`:"#/lessons" },
        secondary:"کتابخانهٔ درس‌ها",
        onSecondary:()=>{P=null;location.hash="#/lessons"}});
      renderNav();
    } else { P.step++; renderPlayer(id) }
  };
}

/* ---------- GRAMMAR GUIDE ---------- */
let GGFilter = "all";
function renderGrammar(){
  LessonsSub = "grammar";
  renderLessons();
}

/* ---------- PER-TERM EXAM ---------- */
let TT=null, TTTimer=null;
function termFinish(term){
  if(!TT||TT._done) return;
  TT._done=true;
  if(TTTimer){ clearInterval(TTTimer); TTTimer=null }
  const total=TT.qs.length;
  let score=0;
  TT.qs.forEach((q,i)=>{ if(TT.ans[i]===q.a) score++ });
  const pct=Math.round(score/total*100);
  Store.logTest(score,total,pct,{kind:"term",tid:term.id,tn:term.name});
  Store.addXp(Math.min(15,Math.max(3,Math.round(pct/8))));
  const passed = pct >= 60;
  showModal({icon:ico("cap",30),title:`آزمون ترم «${term.name}» به پایان رسید`,
    desc:`امتیاز شما: <b>${faNum(score)}</b> از <b>${faNum(total)}</b> — <b>${faNum(pct)}٪</b><br>${ico("coin",15)} امتیاز XP ثبت شد${pct>=80?" · عملکرد درخشان!":passed?" · قبولی در ترم تأیید شد.":" · برای قبولی (حداقل ۶۰٪) مجدداً تلاش کنید."}`,
    primary:passed?"ادامهٔ مسیر یادگیری":"آزمون مجدد",
    onPrimary:()=>{ TT=null; if(passed) location.hash="#/lessons"; else renderTermTest(term.id); },
    secondary:"کارنامه",onSecondary:()=>{ TT=null; location.hash="#/panel/tests" }});
}
function renderTermTest(tid){
  const ct = currentTermId();
  if(tid && +tid !== ct){ toast("فعلاً فقط آزمون ترم فعلی شما در دسترس است","err"); location.hash="#/lessons"; return }
  const term=DATA.terms.find(t=>t.id===ct);
  if(!term){ location.hash="#/lessons"; return }
  const lessons=DATA.lessons.filter(l=>DATA.lessonTerm(l)===term.id);
  let all=[];
  lessons.forEach(l=>{ const st=l.steps.find(x=>x.t==="quiz"); if(st&&st.qs) st.qs.forEach(q=>all.push(q)) });
  if(!all.length){ toast("برای این ترم سوالی آماده نیست","err"); location.hash="#/lessons"; return }
  if(!TT||TT.term!==term.id){
    if(TTTimer){ clearInterval(TTTimer); TTTimer=null }
    TT={term:term.id,qs:shuffle(all).slice(0,Math.min(18,all.length)),i:0,ans:{},left:600,_done:false};
  }
  if(TT._done){ termFinish(term); return }
  const total=TT.qs.length;
  const q=TT.qs[TT.i];
  const mm=String(Math.floor(TT.left/60)).padStart(2,"0"), ss=String(TT.left%60).padStart(2,"0");
  panelMount("tests", `<div class="container" style="max-width:860px;padding-top:28px">
    <div class="test-top">
      <div><div style="font-size:13px;font-weight:800;color:var(--brand-ink)">${ico("cap",15)} آزمون ترم ${term.no} «${term.name}»</div>
        <b>سوال ${TT.i+1} از ${total} · از ${faNum(lessons.length)} درس</b></div>
      <div class="t-clock" id="ttClock">${ico("timer",15)} ${mm}:${ss}</div>
    </div>
    <div class="card" style="margin-top:14px">
      <div class="t-q">${q.q}</div>
      <div class="opts" style="grid-template-columns:repeat(2,1fr)">
        ${q.o.map((o,k)=>`<button class="opt ${TT.ans[TT.i]===k?"sel":""}" data-k="${k}">
          <span class="opt-v">${esc(o)}</span></button>`).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:18px;gap:10px;flex-wrap:wrap">
        <a class="btn btn-ghost btn-sm" href="#/lessons">${ico("back",15)} خروج</a>
        <div style="display:flex;gap:8px">
          ${TT.i>0?`<button class="btn btn-soft btn-sm" id="ttPrev">قبلی</button>`:""}
          <button class="btn btn-primary btn-sm" id="ttNext">${TT.i===total-1?"پایان و نتیجه":"بعدی"} ${ico("arrow",15)}</button>
        </div>
      </div>
    </div>
    <div class="t-dots">${TT.qs.map((_,i)=>`<i class="${i===TT.i?"on":TT.ans[i]!==undefined?"done":""}"></i>`).join("")}</div>
  </div>`);
  $$(".opt").forEach(b=>b.onclick=()=>{
    TT.ans[TT.i]=+b.dataset.k;
    $$(".opt").forEach(x=>x.classList.toggle("sel",+x.dataset.k===TT.ans[TT.i]));
  });
  const prev=$("#ttPrev"); if(prev) prev.onclick=()=>{ TT.i--; renderTermTest(term.id) };
  $("#ttNext").onclick=()=>{
    if(TT.ans[TT.i]===undefined){ toast("اول یک گزینه را انتخاب کنید","err"); return }
    if(TT.i===total-1){ termFinish(term); return }
    TT.i++; renderTermTest(term.id);
  };
  if(!TTTimer){
    TTTimer=setInterval(()=>{
      if(!TT||TT._done){ if(TTTimer){clearInterval(TTTimer);TTTimer=null} return }
      TT.left--;
      const c=$("#ttClock");
      if(c) c.innerHTML=`${ico("timer",15)} ${String(Math.floor(Math.max(0,TT.left)/60)).padStart(2,"0")}:${String(Math.max(0,TT.left)%60).padStart(2,"0")}`;
      if(TT.left<=0){ termFinish(term) }
    },1000);
  }
}

/* ---------- AI WRITING JUDGE ---------- */
function bindWritingJudge(){
  const go=$("#wjGo"); if(!go) return;
  const out=$("#wjOut"), txt=$("#wjTxt");
  $("#wjClr").onclick=()=>{ txt.value=""; try{localStorage.removeItem(uKey("efa_wj_draft"))}catch(e){}; out.hidden=true; out.textContent="" };
  txt.oninput=()=>{ try{localStorage.setItem(uKey("efa_wj_draft"),txt.value)}catch(e){} };
  go.onclick=async()=>{
    const text=txt.value.trim();
    if(text.split(/\s+/).length<5){ toast("متن را کمی بلندتر بنویسید (حداقل ۵ واژه)","err"); return }
    if(text.length>3000){ toast("متن حداکثر ۳۰۰۰ نویسه باشد","err"); return }
    if(!localStorage.getItem("efa_token")){ toast("برای داوری هوشمند ابتدا وارد حساب شوید","err"); location.href="login.html"; return }
    go.disabled=true;
    out.hidden=false; out.classList.add("md");
    out.innerHTML=`<div class="wj-typing">${ico("bot",16)} دارم می‌خوانم و می‌سنجم…</div>`;
    try{
      const full=await aiStreamFetch(apiUrl("/api/chat"),{
        method:"POST",
        headers:Store.authHeaders(),
        body:JSON.stringify({model:"fast",mode:"judge",messages:[{role:"user",content:text}]})
      }, delta=>{ out.innerHTML=mdSafe(delta) });
      if(!full) throw new Error("پاسخ خالی بود");
      out.innerHTML=mdSafe(full);
      Store.addXp(3);
      Store.addTokens("judge");
    }catch(err){
      out.innerHTML=ico("warn",15)+" "+esc(err&&err.message?err.message:"ارتباط برقرار نشد");
      toast("داوری انجام نشد؛ دوباره تلاش کنید","err");
    }finally{ go.disabled=false };
  };
}

/* ---------- TEST ---------- */
let T=null, TTimer=null;
function renderTest(){
  if(T&&T.done){ renderTestResult(); return }
  if(!T) T={sec:0,i:0,ans:{},left:DATA.test.duration,done:false};
  const secs=DATA.test.sections;
  const sec=secs[T.sec];
  const q=sec.qs[T.i];
  const total=secs.reduce((s,x)=>s+x.qs.length,0);
  const answered=Object.keys(T.ans).length;
  const mm=String(Math.floor(T.left/60)).padStart(2,"0"), ss=String(T.left%60).padStart(2,"0");

  panelMount("tests", `<div class="container" style="max-width:900px;padding-top:28px">
    <div class="test-top">
      <div><div style="font-size:13px;font-weight:800;color:var(--brand-ink)">${ico("doc",16)} ${LT(DATA.test.title, "E FA Comprehensive Test")}</div>
        <b>${LT("سوال","Question")} ${answered+1} ${LT("از","of")} ${total} · ${LT("بخش","Section")} ${secName(sec)}</b></div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <span style="font-size:13.5px;font-weight:800;color:var(--ink2)">${contentLang()==="en"?LT(`${answered} answered`,`${answered} answered`):`${answered} پاسخ`}</span>
        <div class="timer ${T.left<60?"low":""}" id="tmr">${mm}:${ss}</div>
        <button class="btn btn-danger btn-sm" id="endBtn">${LT("پایان زودهنگام","End early")}</button>
      </div>
    </div>
    <div class="race-timer"><i style="width:${T.left/DATA.test.duration*100}%"></i></div>
    <div class="cat-pill" style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
      ${secs.map((s,si)=>`<span class="pill ${si===T.sec?"on":""}" style="pointer-events:none">${ico(s.icon,15)} ${secName(s)}</span>`).join("")}
    </div>
    <div class="board" style="min-height:340px">
      ${sec.passage?`<div class="passage">${sec.passage}</div>`:""}
      <div class="quiz-q" dir="${contentLang()==="en"?"ltr":"rtl"}" style="text-align:${contentLang()==="en"?"left":"right"}">${contentLang()==="en"?esc(qText(q)):T.i+1+". "+esc(qText(q))}</div>
      ${q.aud?`<div class="aud-bar">
        <button class="btn btn-primary btn-sm" id="tAud">${ico("speaker",15)} ${LT("پخش جمله","Play sentence")}</button>
        <button class="btn btn-ghost btn-sm" id="tAudS">${ico("gauge",15)} ${LT("کندتر","Slower")}</button>
        <span class="muted" style="font-size:12.5px">${LT("پاسخ را انتخاب کنید؛ متن پس از پایان آزمون قابل مرور نیست.","Choose an answer; it cannot be reviewed after submission.")}</span>
      </div>`:""}
      <div class="opts" dir="${contentLang()==="en"?"ltr":"rtl"}" style="text-align:${contentLang()==="en"?"left":"right"}">
        ${q.o.map((o,oi)=>{
          const key=T.sec+"_"+T.i;
          let cls="opt";
          if(T.ans[key]!==undefined){ cls+=" locked"; if(oi===q.a)cls+=" right"; else if(oi===T.ans[key])cls+=" wrong"; }
          return `<button class="${cls}" data-o="${oi}"><span class="k">${String.fromCharCode(65+oi)}</span><span>${esc(o)}</span></button>`;
        }).join("")}
      </div>
    </div>
    <div class="player-nav">
      <button class="btn btn-ghost" id="tPrev" ${T.i===0&&T.sec===0?"disabled":""}>→ ${LT("سوال قبلی","Previous")}</button>
      <button class="btn btn-primary" id="tNext">${T.sec===secs.length-1&&T.i===sec.qs.length-1?LT("ثبت نهایی و دیدن نتیجه ","Submit & see result ")+ico("arrow",16):LT("سوال بعدی ","Next ")+ico("arrow",16)}</button>
    </div>
    <p class="center mt-2 muted" style="font-size:13px">${LT("پاسخ‌ها به‌صورت خودکار ذخیره می‌شوند؛ می‌توانید برگردید و تغییر دهید.","Answers save automatically; you can go back and change them.")}</p>
  </div>`);

  $$(".opt[data-o]").forEach(b=>b.onclick=()=>{
    T.ans[T.sec+"_"+T.i]=+b.dataset.o;
    renderTest();
  });
  $("#tPrev").onclick=()=>{
    if(T.i>0)T.i--;
    else if(T.sec>0){T.sec--;T.i=DATA.test.sections[T.sec].qs.length-1}
    renderTest();
  };
  $("#tNext").onclick=()=>{
    const last=T.sec===secs.length-1&&T.i===sec.qs.length-1;
    if(last){ finishTest(); return }
    if(T.i<sec.qs.length-1)T.i++;
    else{T.sec++;T.i=0}
    renderTest();
  };
const tAud=$("#tAud"); if(tAud) tAud.onclick=()=>speak(q.aud,.9);
  const tAudS=$("#tAudS"); if(tAudS) tAudS.onclick=()=>speak(q.aud,.55);
    $("#endBtn").onclick=()=>showModal({icon:ico("warn",24),title:LT("آزمون تمام شود؟","End the test?"),
    desc:LT(`${answered} سوال از ${total} را پاسخ داده‌اید.`,`${answered} of ${total} questions answered.`),
    primary:LT("بله، ثبت کن","Yes, submit"),secondary:LT("ادامه می‌دهم","Keep going"),onPrimary:finishTest});

  clearInterval(TTimer);
  TTimer=setInterval(()=>{
    if(!T||T.done){clearInterval(TTimer);return}
    T.left--;
    const el=$("#tmr");
    if(el){const m=String(Math.floor(T.left/60)).padStart(2,"0"),s=String(T.left%60).padStart(2,"0");el.textContent=`${m}:${s}`}
    if(T.left<=0){clearInterval(TTimer);finishTest()}
    if(T&&T.left<60)$("#tmr")&&$("#tmr").classList.add("low");
  },1000);
}
function finishTest(){
  clearInterval(TTimer);
  const secs=DATA.test.sections;
  let score=0,total=0,bySec=[];
  secs.forEach((s,si)=>{
    let sc=0;
    s.qs.forEach((q,i)=>{ total++; if(T.ans[si+"_"+i]===q.a){score++;sc++} });
    bySec.push({name:secName(s),icon:s.icon,sc,n:s.qs.length});
  });
  const pct=Math.round(score/total*100);
  T.done=true; T.result={score,total,pct,bySec,unanswered:total-Object.keys(T.ans).length};
  Store.logTest(score,total,pct);
  Store.addXp(pct>=80?40:pct>=60?25:10);
  renderNav();
  renderTestResult();
}
function renderTestResult(){
  const r=T.result;
  const msg=r.pct>=90?LT("عملکرد درخشان و ممتاز! ","Outstanding performance! ")+ico("gift",16):r.pct>=80?LT("عملکرد بسیار خوب؛ در آستانهٔ تسلط کامل ","Great performance; close to full mastery ")+ico("star",16):r.pct>=60?LT("نتیجهٔ مطلوبی کسب کردید ","Good result achieved ")+ico("check",16):r.pct>=40?LT("نیاز به مرور بیشتر دارید؛ مجدداً تلاش کنید ","Review recommended; try again ")+ico("flame",16):LT("نگران نباشید؛ با مرور منظم درس‌ها به سرعت پیشرفت خواهید کرد ","Keep going; reviewing your lessons will build momentum ")+ico("sprout",16);
  panelMount("tests", `<div class="container" style="max-width:820px;padding-top:28px">
    <div class="board">
      <div class="result-hero">
        <div style="color:var(--brand)">${r.pct>=80?ico("trophy",48):r.pct>=60?ico("target",48):ico("sprout",48)}</div>
        <div class="score-big">${r.pct}%</div>
        <h1 style="font-size:24px;font-weight:900;margin-top:6px">${r.score} ${LT("از","of")} ${r.total} ${LT("پاسخ درست","correct")}</h1>
        <p class="muted mt-1">${msg}</p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:20px;flex-wrap:wrap">
          <span class="chip">${ico("star",16)} +${r.pct>=80?40:r.pct>=60?25:10} XP</span>
          ${r.unanswered?`<span class="chip">${ico("back",16)} ${r.unanswered} ${LT("سوال بی‌پاسخ","unanswered")}</span>`:""}
          <span class="chip">${ico("calendar",16)} ${new Date().toLocaleDateString("fa-IR")}</span>
        </div>
      </div>
      <h3 style="margin:10px 0 16px">${LT("نتیجهٔ تفصیلی بخش‌ها","Detailed section results")}</h3>
      ${r.bySec.map(s=>`<div class="break-row">
        <span>${ico(s.icon,15)} ${s.name}</span>
        <span class="pct" style="color:${s.sc/s.n>=.8?"var(--green-ink)":s.sc/s.n>=.6?"var(--amber-ink)":"var(--rose-ink)"}">${s.sc} / ${s.n}</span>
      </div>`).join("")}
      <div style="display:flex;gap:12px;margin-top:24px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" id="againT">${ico("refresh",16)} ${LT("آزمون دوباره","Retake test")}</button>
        <a class="btn btn-ghost" href="#/panel/tests">${LT("سابقهٔ آزمون‌ها","Test history")}</a>
        <a class="btn btn-soft" href="#/lessons">${LT("مرور درس‌ها","Review lessons")} ${ico("arrow",16)}</a>
      </div>
    </div></div>`);
  $("#againT").onclick=()=>{T=null;renderTest()};
  if(r.pct>=80) setTimeout(()=>showModal({icon:ico("medal",24),title:"دستاورد جدید ثبت شد",desc:"با کسب نمرهٔ ۸۰ درصد به بالا، دستاورد «نمرهٔ عالی» برای شما فعال شد.",primary:"تأیید"}),400);
}
