/* ================= E FA LAYOUT & ROUTER ================= */
/* ---------- nav & footer ---------- */
const PAGE = document.body.dataset.page || "landing";
const LAND_LINKS=[
  ["sec","features","امکانات"],["sec","terms","ترم‌ها"],
  ["sec","games-sec","ایفا لند"],["sec","ai-sec","دستیار AI"],
  ["route","#/about","درباره ما"]
];

function scrollToSec(id){
  const el=document.getElementById(id);
  if(el){ el.scrollIntoView({behavior:"smooth"}); return }
  sessionStorage.setItem("efa_anchor",id);
  if(location.hash!=="#/") location.hash="#/";
  else route();
}

function renderNav(){
  const u=Store.user();
  const dark=document.documentElement.dataset.theme==="dark";
  let links="",actions="";
  if(PAGE==="landing"){
    links=LAND_LINKS.map(([t,a,l])=>t==="sec"
      ? `<a href="#${a}" data-sec="${a}">${l}</a>`
      : `<a href="${a}">${l}</a>`).join("");
    actions = u
      ? `<a class="btn btn-ghost btn-sm" href="panel.html">${ico("chart",16)} پنل دانش‌آموز</a>`
      : `<a class="btn btn-ghost btn-sm" href="login.html">ورود</a><a class="btn btn-primary btn-sm" href="login.html#/signup">شروع رایگان</a>`;
  }else if(PAGE==="auth"){
    links="";
    actions=`<a class="btn btn-ghost btn-sm" href="index.html">${ico("arrow",16)} بازگشت به سایت</a>`;
  }else{
    const curRoot = (location.hash.slice(1).split("/").filter(Boolean)[0]) || "panel";
    const isOn = (r) => (r==="panel" && (curRoot==="panel"||curRoot==="")) || (r==="lessons" && (curRoot==="lessons"||curRoot==="lesson"||curRoot==="grammar"||curRoot==="termtest")) || (r==="big" && (curRoot==="big"||curRoot==="games"||curRoot==="game")) || curRoot===r;
    links=`<a href="#/panel" class="${isOn("panel")?"on":""}">داشبورد</a><a href="#/lessons" class="${isOn("lessons")?"on":""}">درس‌های من</a><a href="#/big" class="${isOn("big")?"on":""}">${ico("trophy",15)} ایفا لند</a><a href="#/tools" class="${isOn("tools")?"on":""}">ابزارها و دیکشنری</a><a href="#/ai" class="${isOn("ai")?"on":""}">دستیار AI</a>`;
    actions=`<button type="button" class="cmd-trigger" id="cmdBtn" title="جست‌وجوی سریع (Ctrl+K)" aria-label="جست‌وجوی سریع">${ico("magnifier",15)}<span class="cmd-tr-lbl">جست‌وجوی سریع</span><kbd class="cmd-kbd">⌘K</kbd></button>`;
  }
  const brandHref = PAGE==="landing" ? "#/" : (PAGE==="panel" ? "#/panel" : "index.html");
  const themeBtn=`<button class="icon-btn" id="themeBtn" title="تم روشن/تیره">${dark?ico("sun",18):ico("moon",18)}</button>`;
  const avatar = u ? `<div style="position:relative">
      <button class="avatar" id="avBtn" aria-label="حساب کاربری">${esc(u.name.trim()[0]||"ا")}</button>
      <div class="avatar-menu" id="avMenu" hidden>
        <a href="panel.html">${ico("chart",16)} پنل دانش‌آموز</a>
        <a href="panel.html#/placement">${ico("compass",16)} تعیین سطح${u.progress&&u.progress.placement?` (${DATA.levelName(u.progress.placement.lv)})`:""}</a>
        <a href="panel.html#/lessons">${ico("book",16)} درس‌های ترم من</a>
      </div></div>` : "";
  const burger = links ? `<button class="icon-btn burger" id="burgerBtn" aria-label="منو">${ico("menu",16)}</button>` : "";
  $("#nav").innerHTML=`<div class="nav" id="navbar"><div class="container nav-inner">
    <a class="brand" href="${brandHref}">${brandHTML()}</a>
    <nav class="nav-links" id="navLinks">${links}</nav>
    <div class="nav-actions">${themeBtn}${actions}${PAGE==="auth"?"":avatar}${burger}</div>
  </div>
  ${links?`<div class="nav-mobile" id="navMobile">${links}${PAGE==="panel"?"":(u?`<a href="panel.html">${ico("chart",16)} پنل دانش‌آموز</a>`:`<a href="login.html">ورود / ثبت‌نام</a>`)}</div>`:""}
  </div>`;

  const cb=$("#cmdBtn"); if(cb) cb.onclick=openCmdPalette;
  const tb=$("#themeBtn");
  if(tb) tb.onclick=()=>{
    const cur=document.documentElement.dataset.theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=cur; localStorage.setItem("efa_theme",cur); renderNav();
  };
  const bb=$("#burgerBtn");
  if(bb) bb.onclick=()=>$("#navMobile").classList.toggle("open");
  $$("#navMobile a").forEach(a=>{
    a.onclick=e=>{
      $("#navMobile").classList.remove("open");
      if(a.dataset.sec){ e.preventDefault(); scrollToSec(a.dataset.sec) }
    }
  });
  $$("#navLinks a[data-sec]").forEach(a=>a.onclick=e=>{e.preventDefault();scrollToSec(a.dataset.sec)});
  const av=$("#avBtn");
  if(av){
    av.onclick=e=>{e.stopPropagation();const m=$("#avMenu");m.hidden=!m.hidden};
  }
}

function renderFooter(){
  const L=h=>Store.authed()?"panel.html"+h:"login.html";
  $("#footer").innerHTML=`<footer class="ft"><div class="container">
    <div class="ft-grid">
      <div>
        <a class="brand" href="index.html" style="margin-bottom:12px">${brandHTML()}</a>
        <p style="max-width:320px">ایفا (E FA)؛ پلتفرم جامع آموزش زبان انگلیسی از سطح پایه تا تسلط کامل با ${faNum(DATA.terms.length)} ترم تخصصی، ${faNum(DATA.lessons.length)} درس ساختاریافته، دنیای تعاملی ایفا لند (۲۰ بخش و ۱۰,۰۰۰ سناریوی یکتای حل بحران)، ۶ ابزار تمرین، دیکشنری جامع با تلفظ IPA، ۳۵ مبحث گرامر، آزمون‌های استاندارد و دستیار هوش مصنوعی.</p>
      </div>
      <div><h5>یادگیری</h5>
        <a href="${L("#/lessons")}">درس‌نامه‌ها</a><br>
        <a href="${L("#/placement")}">تعیین سطح</a><br>
        <a href="${L("#/big")}">ایفا لند</a><br>
        <a href="${L("#/test")}">آزمون جامع</a></div>
      <div><h5>ایفا</h5>
        <a href="#/about">درباره ما</a><br>
        <a href="#/" data-sec="terms" data-scroll="terms">ترم‌های ایفا</a><br>
        <a href="${L("#/ai")}">دستیار AI</a><br>
        <a href="panel.html">پنل دانش‌آموز</a></div>
    </div>
    <div class="ft-mark" aria-hidden="true"><span>E FA</span></div>
    <div class="ft-bottom">
      <span>© ${new Date().getFullYear()} ایفا — تمام حقوق محفوظ است.</span>
    </div>
  </div></footer>`;
}

/* ---------- router ---------- */
const PAGE_TITLES={
  "":"ایفا | E FA — پلتفرم جامع و هوشمند آموزش زبان انگلیسی",
  about:"درباره ایفا | E FA",
  login:"ورود — ایفا", signup:"ثبت‌نام — ایفا",
  panel:"پنل دانش‌آموز — ایفا", lessons:"درس‌های ترم من — ایفا",
  lesson:"درس — ایفا", games:"ایفا لند — ایفا", game:"ایفا لند — ایفا", big:"ایفا لند — ایفا",
  test:"آزمون — ایفا", ai:"دستیار AI — ایفا", placement:"تعیین سطح — ایفا",
  grammar:"راهنمای جامع گرامر — ایفا", termtest:"آزمون ترم — ایفا"
};
function requireAuth(){
  if(Store.authed()) return true;
  toast("برای دسترسی به پنل کاربری، ابتدا وارد حساب خود شوید یا ثبت‌نام کنید.","err");
  location.href="login.html#/signup";
  return false;
}
function pendingAnchorScroll(){
  const anc=sessionStorage.getItem("efa_anchor");
  if(!anc) return;
  sessionStorage.removeItem("efa_anchor");
  const el=document.getElementById(anc);
  if(el) setTimeout(()=>el.scrollIntoView({behavior:"smooth"}),90);
}
function route(){
  pulseRouteBar();
  let hash=location.hash||"";
  // نرمال‌سازی: login.html#/signup → #/signup (لینک‌های قدیمی/CTAها)
  if(PAGE==="auth"&&(hash==="#signup"||hash==="#login")){
    hash="#/"+hash.slice(1); // #signup → #/signup
    history.replaceState(null,"",location.pathname+location.search+hash);
  }
  // لنگرهای داخل صفحه (#terms و...) → اسکرول طبیعی مرورگر
  if(hash && !hash.startsWith("#/")){
    if(!$("#view").children.length){
      // بارگذاری مستقیم با لنگر: اول محتوا را بساز، بعد اسکرول کن
      sessionStorage.setItem("efa_anchor",hash.slice(1));
      location.replace(location.pathname+location.search);
      return;
    }
    $("#navMobile")&&$("#navMobile").classList.remove("open");
    return;
  }
  const raw=hash.slice(1);
  const parts=raw.split("/").filter(Boolean);
  const root=parts[0]||"";
  window.scrollTo({top:0,behavior:"instant"});
  $("#navMobile")&&$("#navMobile").classList.remove("open");
  document.title=PAGE_TITLES[root]||PAGE_TITLES[""];

  if(PAGE==="landing"){
    if(Store.authed()){
      location.replace("panel.html");
      return;
    }
    if(root && root!=="about"){
      const quiet=(root==="login"||root==="signup");
      if(!Store.authed()&&!quiet) toast("برای ورود به این بخش، ابتدا وارد حساب خود شوید","err");
      location.replace((Store.authed()?"panel.html":"login.html")+hash);
      return;
    }
    document.body.classList.remove("app-page");
    const f=$("#footer"); if(f)f.style.display="";
    try{ root==="about"?renderAbout():renderHome() }catch(err){console.error(err);toast("خطایی در نمایش صفحه رخ داد","err")}
    renderNav();
    pendingAnchorScroll();
    return;
  }

  if(PAGE==="auth"){
    document.body.classList.add("app-page");
    const f=$("#footer"); if(f)f.style.display="none";
    if(Store.authed()){ location.replace("panel.html"); return }
    if(root && root!=="login" && root!=="signup") sessionStorage.setItem("efa_next",hash);
    else if(!root) sessionStorage.removeItem("efa_next");
    try{ root==="signup"?renderAuth("signup"):renderAuth("login") }catch(err){console.error(err)}
    renderNav();
    return;
  }

  // panel page
  if(!requireAuth()) return;
  if(root==="about"){ location.replace("#/panel"); return }
  document.body.classList.add("app-page");
  const f=$("#footer"); if(f)f.style.display="none";
  if(root!=="test" && typeof TTimer!=="undefined" && TTimer){ clearInterval(TTimer); TTimer=null; }
  if(root!=="termtest" && typeof TTTimer!=="undefined" && TTTimer){ clearInterval(TTTimer); TTTimer=null; }
  if(root!=="big" && typeof BGTimer!=="undefined" && BGTimer){ clearInterval(BGTimer); BGTimer=null; }
  try{
    switch(root){
      case "": case "panel": renderPanel(parts[1]||"home"); break;
      case "lessons": renderLessons(); break;
      case "lesson": renderPlayer(parts[1]); break;
      case "games":
      case "game": renderBigGame(); break;
      case "big": renderBigGame(parts[1]); break;
      case "test": renderTest(); break;
      case "grammar": renderGrammar(); break;
      case "termtest": renderTermTest(parts[1]); break;
      case "ai": renderAI(); break;
      case "tools": renderTools(); break;
      case "placement": renderPlacement(); break;
      case "login": case "signup": location.replace("login.html"); break;
      default: renderPanel("home");
    }
  }catch(err){ console.error(err); toast("خطایی در نمایش صفحه رخ داد","err"); }
  renderNav();
  renderMobDock(root);
}


/* ---------- reveal & init ---------- */
function initScrollProgress(){
  const b=$("#scrollProgress");
  if(b) b.remove();
}
function bindReveal(){
  const els=$$(".reveal");
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
}

function init(){
  const th=localStorage.getItem("efa_theme")||"dark";
  document.documentElement.dataset.theme=th;
  Store.load();
  Store.checkAch&&Store.checkAch();
  if(PAGE==="landing") renderFooter();
  else { const f=$("#footer"); if(f) f.innerHTML=""; }
  window.addEventListener("hashchange",route);
  route();
  // nav scroll effect
  window.addEventListener("scroll",()=>{const n=$("#navbar");if(n)n.classList.toggle("scrolled",window.scrollY>8)},{passive:true});
  // close avatar menu on outside click
  document.addEventListener("click",e=>{const m=$("#avMenu");if(m&&!m.hidden&&!m.contains(e.target))m.hidden=true});
  // هشدار هنگام خروج از صفحه در حین آزمون
  window.addEventListener("beforeunload",e=>{
    if(typeof T!=="undefined" && T && !T.done && T.left>0){ e.preventDefault(); e.returnValue=""; }
  });
}
document.addEventListener("DOMContentLoaded",init);

/* ---------- V37 Flagship Specular Card Spotlight (Desktop pointer) ---------- */
(function(){
  if(window.matchMedia && window.matchMedia("(hover: none)").matches) return;
  const SEL = ".card, .bento-card, .as-term, .gcard, .bgc, .bgm-pin, .as-feat-i, .ph-stat, .au-card, .playground, .ph-continue, .bg-qcard";
  let lastEl = null;
  document.addEventListener("pointermove", (e) => {
    const el = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if(lastEl && lastEl !== el) lastEl.style.removeProperty("--mx");
    lastEl = el;
    if(!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
    el.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
  }, {passive: true});
})();

/* ---------- V39 Global Command Palette (Desktop Ctrl/Cmd+K & Mobile Button) ---------- */
function openCmdPalette(){
  if(PAGE !== "panel") return;
  const m = $("#modal"); if(!m) return;
  const items = [
    {t:"داشبورد", s:"نمای کلی پیشرفت و درس بعدی", h:"#/panel", ic:"chart"},
    {t:"درس‌های من", s:"درس‌نامه‌ها و محتوای ترم فعلی شما", h:"#/lessons", ic:"book"},
    {t:"ایفا لند", s:"نقشهٔ ۲۰ بخشی و ۱۰,۰۰۰ بحران یکتای انگلیسی", h:"#/big", ic:"trophy"},
    {t:"آزمون تعیین سطح", s:"۴۰ سؤال تمام‌انگلیسی ۸گزینه‌ای", h:"#/placement", ic:"compass"},
    {t:"آزمون جامع", s:"سنجش واژگان، گرامر و درک مطلب", h:"#/test", ic:"doc"},
    {t:"راهنمای گرامر ترم من", s:"مباحث گرامری اختصاصی ترم فعلی شما", h:"#/grammar", ic:"puzzle"},
    {t:"ابزارها و دیکشنری", s:"دیکشنری IPA، فلش‌کارت، تلفظ و تایمر", h:"#/tools", ic:"toolbox"},
    {t:"دستیار هوش مصنوعی", s:"مکالمه، گرامر و تصحیح نگارش", h:"#/ai", ic:"bot"},
    {t:"تنظیمات حساب", s:"پروفایل، تغییر رمز عبور، تم و خروج", h:"#/panel/settings", ic:"gear"},
    {t:"تغییر حالت تاریک / روشن", s:"جابه‌جایی سریع ظاهر سایت", act:"theme", ic:"moon"}
  ];
  if(typeof BIG_CH !== "undefined" && Array.isArray(BIG_CH)){
    BIG_CH.forEach((c, i) => {
      const fig = (typeof BIG_FIG !== "undefined" && BIG_FIG[i]) ? BIG_FIG[i].fa : "";
      items.push({t:`ایفا لند · ${c.fa}`, s:`${c.en}${fig ? " — " + fig : ""}`, h:`#/big/${i}`, ic:c.ic||"compass"});
    });
  }
  m.innerHTML = `<div class="modal cmd-modal" role="dialog" aria-modal="true" aria-label="جست‌وجوی سریع">
    <div class="cmd-head">
      ${ico("magnifier",16)}
      <input class="cmd-in" id="cmdIn" placeholder="جست‌وجوی بخش، ابزار، یا مناطق ایفا لند…" autocomplete="off" spellcheck="false">
      <kbd class="cmd-kbd">ESC</kbd>
    </div>
    <div class="cmd-list" id="cmdList"></div>
  </div>`;
  m.hidden = false;
  let sel = 0, filtered = items.slice(0, 12);
  const listEl = $("#cmdList"), inEl = $("#cmdIn");
  const runItem = (it) => {
    closeModal();
    if(!it) return;
    if(it.act === "theme"){
      const cur = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = cur;
      localStorage.setItem("efa_theme", cur);
      renderNav();
      return;
    }
    if(it.h) location.hash = it.h;
  };
  const draw = () => {
    const q = (inEl.value || "").trim().toLowerCase();
    filtered = q ? items.filter(x => (x.t + " " + x.s).toLowerCase().includes(q)).slice(0, 14) : items.slice(0, 10);
    if(sel >= filtered.length) sel = 0;
    listEl.innerHTML = filtered.length ? filtered.map((x, idx) =>
      `<button type="button" class="cmd-item${idx===sel?" on":""}" data-idx="${idx}">
        <span class="cmd-ic">${ico(x.ic,15)}</span>
        <span class="cmd-txt"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>
        <span class="cmd-go">↵</span>
      </button>`
    ).join("") : `<div class="cmd-empty">نتیجه‌ای یافت نشد</div>`;
    listEl.querySelectorAll(".cmd-item").forEach(b => {
      b.onclick = () => runItem(filtered[+b.dataset.idx]);
      b.onmouseenter = () => { sel = +b.dataset.idx; listEl.querySelectorAll(".cmd-item").forEach((n,j)=>n.classList.toggle("on",j===sel)); };
    });
  };
  inEl.oninput = () => { sel = 0; draw(); };
  inEl.onkeydown = (e) => {
    if(e.key === "ArrowDown"){ e.preventDefault(); sel = (sel + 1) % Math.max(1, filtered.length); draw(); }
    else if(e.key === "ArrowUp"){ e.preventDefault(); sel = (sel - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length); draw(); }
    else if(e.key === "Enter"){ e.preventDefault(); runItem(filtered[sel]); }
  };
  m.onclick = (e) => { if(e.target === m) closeModal(); };
  draw();
  setTimeout(() => inEl.focus(), 40);
}
document.addEventListener("keydown", (e) => {
  if(PAGE === "panel" && (e.metaKey || e.ctrlKey) && (e.key || "").toLowerCase() === "k"){
    e.preventDefault();
    const m = $("#modal");
    if(m && !m.hidden && m.querySelector(".cmd-modal")) closeModal();
    else openCmdPalette();
  }
});

/* ---------- V40 Top Hairline Route Progress Bar (Desktop & Mobile) ---------- */
let _efaBarTm = null;
function pulseRouteBar(){
  let bar = document.getElementById("efaRouteBar");
  if(!bar){
    bar = document.createElement("div");
    bar.id = "efaRouteBar";
    document.body.appendChild(bar);
  }
  clearTimeout(_efaBarTm);
  bar.classList.remove("done");
  bar.style.width = "0%";
  bar.style.opacity = "1";
  requestAnimationFrame(() => {
    bar.style.width = "72%";
    _efaBarTm = setTimeout(() => {
      bar.style.width = "100%";
      _efaBarTm = setTimeout(() => { bar.style.opacity = "0"; }, 180);
    }, 140);
  });
}
