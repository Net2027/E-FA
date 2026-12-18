/* ================= E FA LAYOUT & ROUTER ================= */
/* ---------- nav & footer ---------- */
const PAGE = document.body.dataset.page || "landing";
const LAND_LINKS=[
  ["sec","features","امکانات"],["sec","terms","ترم‌ها"],
  ["sec","games-sec","ایفا لند"],["sec","ai-sec","دستیار AI"],
  ["route","#/about","درباره ما"],["route","#/terms","قوانین و مقررات"]
];

function scrollToSec(id){
  const el=document.getElementById(id);
  if(el){ el.scrollIntoView({behavior:"smooth"}); return }
  sessionStorage.setItem("efa_anchor",id);
  if(location.hash!=="#/") location.hash="#/";
  else route();
}

function renderNav(force){
  const navEl=$("#nav");
  if(PAGE==="panel" && !force && navEl && navEl.dataset.mounted==="1") return;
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
    links="";
    actions=`<button type="button" class="cmd-trigger" id="cmdBtn" title="جست‌وجوی سریع (Ctrl+K)" aria-label="جست‌وجوی سریع">${ico("magnifier",15)}<span class="cmd-tr-lbl">جست‌وجوی سریع</span><kbd class="cmd-kbd">⌘K</kbd></button>`;
  }
  const brandHref = PAGE==="landing" ? "#/" : (PAGE==="panel" ? "#/panel" : "index.html");
  const themeBtn=`<button class="icon-btn" id="themeBtn" title="تم روشن/تیره">${dark?ico("sun",18):ico("moon",18)}</button>`;
  const avatar = "";
  const burger = links ? `<button class="icon-btn burger" id="burgerBtn" aria-label="منو">${ico("menu",16)}</button>` : "";
  $("#nav").innerHTML=`<div class="nav" id="navbar"><div class="container nav-inner">
    ${PAGE==="panel"?`<button type="button" class="icon-btn panel-menu-btn" id="panelMenuBtn" aria-label="باز کردن منوی پنل" aria-expanded="false">${ico("menu",18)}</button>`:""}<a class="brand" href="${brandHref}">${brandHTML()}</a>
    <nav class="nav-links" id="navLinks">${links}</nav>
    <div class="nav-actions">${themeBtn}${actions}${PAGE==="auth"?"":avatar}${burger}</div>
  </div>
  ${links?`<div class="nav-mobile" id="navMobile">${links}${PAGE==="panel"?"":(u?`<a href="panel.html">${ico("chart",16)} پنل دانش‌آموز</a>`:`<a href="login.html">ورود / ثبت‌نام</a>`)}</div>`:""}
  </div>`;

  const cb=$("#cmdBtn"); if(cb) cb.onclick=openCmdPalette;
  const pm=$("#panelMenuBtn"); if(pm) pm.onclick=()=>togglePanelDrawer();
  const tb=$("#themeBtn");
  if(tb) tb.onclick=()=>{
    const cur=document.documentElement.dataset.theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=cur; localStorage.setItem("efa_theme",cur); renderNav(true);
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
  if(navEl) navEl.dataset.mounted="1";

}

function renderFooter(){
  const f = $("#footer");
  if(!f) return;
  const isPanel = PAGE === "panel";
  const L = h => isPanel ? h : (Store.authed() ? "panel.html" + h : "login.html");
  const brandLink = isPanel ? "#/panel" : "index.html";
  const col2 = isPanel ? `
        <a href="#/grammar">راهنمای گرامر</a>
        <a href="#/tools">ابزارها و دیکشنری</a>
        <a href="#/ai">دستیار AI</a>
        <a href="#/panel/terms">قوانین و مقررات</a>
        <a href="#/panel/settings">تنظیمات حساب</a>` : `
        <a href="#/about">درباره ما</a>
        <a href="#/terms">قوانین و مقررات</a>
        <a href="#terms" data-sec="terms" data-scroll="terms">ترم‌های ایفا</a>
        <a href="${L("#/ai")}">دستیار AI</a>
        <a href="panel.html">پنل دانش‌آموز</a>`;
  f.innerHTML=`<footer class="ft"><div class="container">
    <div class="ft-grid">
      <div class="ft-brand-col">
        <a class="brand" href="${brandLink}" style="margin-bottom:14px">${brandHTML()}</a>
        <p class="ft-desc">پلتفرم ساختاریافته و رایگان آموزش زبان انگلیسی؛ ${faNum(DATA.terms.length)} ترم، ${faNum(DATA.lessons.length)} درس، دنیای ۲۰ بخشی ایفا لند و دستیار هوش مصنوعی در یک تجربهٔ مدرن.</p>
      </div>
      <div><h5>یادگیری</h5>
        <div class="ft-links">
          <a href="${L("#/panel/path")}">مسیر یادگیری</a>
          <a href="${L("#/lessons")}">درس‌نامه‌ها</a>
          <a href="${L("#/placement")}">تعیین سطح</a>
          <a href="${L("#/big")}">ایفا لند</a>
          <a href="${L("#/test")}">آزمون جامع</a>
        </div>
      </div>
      <div><h5>${isPanel ? "دسترسی سریع" : "ایفا"}</h5>
        <div class="ft-links">${col2}</div>
      </div>
    </div>
    <div class="ft-mark" aria-hidden="true"><span>E FA</span></div>
    <div class="ft-bottom">
      <span>© ${new Date().getFullYear()} ایفا — تمام حقوق محفوظ است.</span>
    </div>
  </div></footer>`;
  $$("#footer a[data-sec]").forEach(a => {
    a.onclick = e => { e.preventDefault(); scrollToSec(a.dataset.sec); };
  });
}

/* ---------- router ---------- */
const PAGE_TITLES={
  "":"ایفا | E FA — پلتفرم جامع و هوشمند آموزش زبان انگلیسی",
  about:"درباره ایفا | E FA", terms:"قوانین و مقررات — ایفا",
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

function togglePanelDrawer(force){
  if(PAGE !== "panel") return;
  const open = (typeof force === "boolean") ? force : !document.body.classList.contains("drawer-open");
  document.body.classList.toggle("drawer-open", open);
  const btn = $("#panelMenuBtn");
  if(btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  let bd = $("#sideBackdrop");
  if(!bd){
    bd = document.createElement("div");
    bd.id = "sideBackdrop";
    bd.className = "side-backdrop";
    bd.onclick = () => togglePanelDrawer(false);
    document.body.appendChild(bd);
  }
}

function route(){
  if(PAGE!=="panel") pulseRouteBar();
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
  if(PAGE==="panel") togglePanelDrawer(false);
    return;
  }
  const raw=hash.slice(1);
  const parts=raw.split("/").filter(Boolean);
  const root=parts[0]||"";
  if(PAGE !== "panel"){ if(window.scrollY > 12) window.scrollTo({top:0,behavior:"instant"}); } else if(window.scrollY > 180){ window.scrollTo({top:0,behavior:"smooth"}); }
  $("#navMobile")&&$("#navMobile").classList.remove("open");
  document.title=PAGE_TITLES[root]||PAGE_TITLES[""];

  if(PAGE==="landing"){
    if(Store.authed()){
      location.replace("panel.html");
      return;
    }
    if(root && root!=="about" && root!=="terms"){
      const quiet=(root==="login"||root==="signup");
      if(!Store.authed()&&!quiet) toast("برای ورود به این بخش، ابتدا وارد حساب خود شوید","err");
      location.replace((Store.authed()?"panel.html":"login.html")+hash);
      return;
    }
    document.body.classList.remove("app-page");
    const f=$("#footer"); if(f)f.style.display="";
    try{ root==="about"?renderAbout():(root==="terms"?renderTerms():renderHome()) }catch(err){console.error(err);toast("خطایی در نمایش صفحه رخ داد","err")}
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
  const f=$("#footer"); if(f){ f.style.display=""; if(!f.children.length) renderFooter(); }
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
      case "terms": renderPanel("terms"); break;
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
  if(PAGE==="landing" || PAGE==="panel") renderFooter();
  if(PAGE==="landing" && typeof initLandingSupport==="function") initLandingSupport();
  else { const f=$("#footer"); if(f) f.innerHTML=""; }
  window.addEventListener("hashchange",route);
  route();
  // nav scroll effect
  window.addEventListener("scroll",()=>{const n=$("#navbar");if(n)n.classList.toggle("scrolled",window.scrollY>8)},{passive:true});
  // هشدار هنگام خروج از صفحه در حین آزمون
  window.addEventListener("beforeunload",e=>{
    if(typeof T!=="undefined" && T && !T.done && T.left>0){ e.preventDefault(); e.returnValue=""; }
  });
}
document.addEventListener("DOMContentLoaded",init);

/* ---------- V37 Flagship Specular Card Spotlight (Desktop pointer) ---------- */
/* Pointer spotlight intentionally removed for clean matte surfaces */

/* ---------- V39 Global Command Palette (Desktop Ctrl/Cmd+K & Mobile Button) ---------- */
function openCmdPalette(){
  if(PAGE !== "panel") return;
  const m = $("#modal"); if(!m) return;
  const items = [
    {t:"داشبورد", s:"نمای کلی پیشرفت و درس بعدی", h:"#/panel", ic:"chart"},
    {t:"مسیر یادگیری", s:"نقشهٔ کامل ۱۶ ترم و پیشرفت درسی", h:"#/panel/path", ic:"compass"},
    {t:"درس‌های من", s:"درس‌نامه‌ها و محتوای ترم فعلی شما", h:"#/lessons", ic:"book"},
    {t:"ایفا لند", s:"نقشهٔ ۲۰ بخشی و ۱۰,۰۰۰ بحران یکتای انگلیسی", h:"#/big", ic:"trophy"},
    {t:"آزمون تعیین سطح", s:"۴۰ سؤال تمام‌انگلیسی ۸گزینه‌ای", h:"#/placement", ic:"compass"},
    {t:"آزمون جامع", s:"سنجش واژگان، گرامر و درک مطلب", h:"#/test", ic:"doc"},
    {t:"راهنمای گرامر ترم من", s:"مباحث گرامری اختصاصی ترم فعلی شما", h:"#/grammar", ic:"puzzle"},
    {t:"ابزارها و دیکشنری", s:"دیکشنری صوتی، فلش‌کارت، تلفظ و تایمر", h:"#/tools", ic:"toolbox"},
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
      <button type="button" class="cmd-kbd cmd-close" id="cmdClose" aria-label="بستن جست‌وجو" title="بستن (ESC)">✕</button>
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
      renderNav(true);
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
    else if(e.key === "Escape"){ e.preventDefault(); closeModal(); }
  };
  const cBtn = $("#cmdClose"); if(cBtn) cBtn.onclick = (e) => { e.stopPropagation(); closeModal(); };
  m.onclick = (e) => { if(e.target === m) closeModal(); };
  draw();
  setTimeout(() => inEl.focus(), 40);
}
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    if(document.body.classList.contains("drawer-open")){ e.preventDefault(); togglePanelDrawer(false); return; }
    const m = $("#modal");
    if(m && !m.hidden){ e.preventDefault(); closeModal(); return; }
  }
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
