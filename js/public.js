/* ================= E FA PUBLIC VIEWS (HOME, ABOUT, AUTH) ================= */
/* ---------- HOME ---------- */
const FEATURES=[
 {i:""+ico("compass",22)+"",img:"img/exam-banner.webp",t:"تعیین سطح دقیق ۴۰ سؤالی",d:`آزمون تمام‌انگلیسی ۴۰ سؤالی و ۸گزینه‌ای با بارم‌بندی وزنی ۱۴۰ امتیازی برای سنجش دقیق سطح واقعی شما و انتخاب ترم متناسب.`},
 {i:""+ico("book",22)+"",img:"img/cat-reading.webp",t:"درس‌نامه‌های ساختاریافته",d:"هر درس در چهار گام هدفمند طراحی شده است: آموزش شفاف، مثال‌های کاربردی، تمرین تعاملی و جمع‌بندی نهایی."},
 {i:""+ico("trophy",22)+"",img:"img/efaland-banner.webp",t:"ایفا لند · ۲۰ بخش و ۱۰,۰۰۰ بحران",d:"نقشه‌ای ۲۰ بخشی با ۱۰,۰۰۰ سناریوی یکتای حل بحران به انگلیسی؛ با پیشروی مرحله‌ای و مسیرهای انشعابی مبتنی بر تصمیم‌های شما."},
 {i:""+ico("toolbox",22)+"",img:"img/tools-banner.webp",t:"۶ ابزار تخصصی تمرین",d:"فلش‌کارت، استودیو تلفظ، دیکشنری، دفتر واژگان، زمان‌سنج مطالعه و اصطلاح روز؛ یکپارچه و آمادهٔ تمرین روزانه."},
 {i:""+ico("doc",22)+"",img:"img/cat-writing.webp",t:"آزمون‌های استاندارد و تحلیلی",d:"ارزیابی جامع واژگان، گرامر و درک مطلب همراه با زمان‌سنج، کارنامهٔ تفکیک‌شده و ثبت سوابق پیشرفت."},
 {i:""+ico("bot",22)+"",img:"img/ai-companion.webp",t:"دستیار هوش مصنوعی",d:"مکالمهٔ آزاد، تشریح قواعد گرامر، ویرایش نوشتار و آموزش واژگان در بستر جمله با همراهی دستیار هوشمند."},
  {i:""+ico("magnifier",22)+"",img:"img/cat-vocab.webp",t:"دیکشنری جامع با تلفظ خوانا و صوتی",d:"بیش از ۱,۳۹۰ واژهٔ پرکاربرد همراه با تلفظ خوانای فارسی و صوتی، مثال‌های واقعی، جست‌وجوی سریع و دسته‌بندی سطح‌بندی‌شده از پایه تا پیشرفته."},
  {i:""+ico("puzzle",22)+"",img:"img/cat-grammar.webp",t:"۳۵ مبحث گرامر و آزمون پایان ترم",d:"آموزش گام‌به‌گام گرامر از پایه تا سطح پیشرفته همراه با آزمون اختصاصی هر ترم برای سنجش تسلط واقعی."}
];
const TIER_COPY={
  1:"مفاهیم پایه و ساخت جمله‌های دقیق از نخستین گام",
  2:"مکالمهٔ روان و ارتباط مؤثر در موقعیت‌های روزمره، سفر و کار",
  3:"تحلیل متون تخصصی، نگارش منسجم و گفت‌وگوی پیشرفته",
  4:"تسلط کامل بر ظرایف زبان و آمادگی آزمون‌های بین‌المللی"
};
function renderHome(){
  const authed=Store.authed();
  const lessonsByTerm=t=>DATA.lessons.filter(l=>DATA.lessonTerm(l)===t.id);
  const nTerms=faNum(DATA.terms.length), nLessons=faNum(DATA.lessons.length);
  const feat=FEATURES.map(f=>`<div class="as-feat-i"><div class="as-feat-media"><img src="${f.img}" alt="${esc(f.t)}" loading="lazy" decoding="async"></div><div class="as-feat-body"><span class="as-feat-ic">${f.i}</span><h3>${f.t}</h3><p>${f.d}</p></div></div>`).join("");
  const tiers=DATA.termGroups.map(g=>{
    const key=TIER_KEYS[g.id], ts=DATA.terms.filter(t=>t.g===g.id);
    const tiles=ts.map((t,k)=>{
      const ls=lessonsByTerm(t), mins=ls.reduce((s,l)=>s+l.min,0);
      return `<a class="as-term" style="--k:${k}" href="${authed?"panel.html#/lessons":"login.html#/signup"}">
        <div class="as-term-top"><span>ترم ${t.no}</span></div>
        <span class="word">${t.name}</span>
        <p>${t.desc}</p>
        <div class="as-term-foot"><span>${faNum(ls.length)} درس</span><span>حدود ${faNum(mins)} دقیقه</span></div>
      </a>`}).join("");
    return `<div class="as-tier ${key}" id="tier-${g.id}">
      <div class="as-tier-head"><span class="as-tier-ic">${ico(g.icon,22)}</span>
        <div style="flex:1;min-width:200px"><h3>${g.fa}<span class="en as-tier-en">${g.en}</span></h3><p>${TIER_COPY[g.id]}</p></div>
        <div class="as-tier-art"><img src="img/tier-${g.id}.webp" alt="${esc(g.fa)}" loading="lazy" decoding="async"></div>
        </div>
      <div class="as-tier-row">${tiles}</div></div>`}).join("");
  const steps=[
    ["ساخت حساب و تعیین سطح",`با ${faNum(DATA.placement.length)} سؤال تمام‌انگلیسی ۸گزینه‌ای و بارم وزنی دقیق، سطح واقعی و ترم شروع شما به‌دقت ارزیابی می‌شود.`],
    ["آموزش منسجم در ۱۶ ترم","درس‌نامه‌ها، قواعد گرامر و واژگان کاربردی را با تلفظ استاندارد و ابزارهای تمرین تثبیت کنید."],
    ["پایش و رفع اشکال با هوش مصنوعی","با دستیار هوشمند، مهارت مکالمه و نگارش خود را در موقعیت‌های واقعی تقویت کنید."],
    ["مهارت‌سنجی در ایفا لند","در نقشهٔ ۲۰ بخشی ایفا لند، بحران‌های زبانی و تحلیلی را مدیریت کنید و با تصمیم‌های راهبردی مسیر مأموریت را هدایت نمایید."]
  ].map(([t,d],i)=>`<div class="as-step"><div class="as-step-n">${faNum(i+1)}</div><h4>${t}</h4><p>${d}</p></div>`).join("");
  const gt=[
    ["icons/figures/0.webp","icons/hikmat/0.webp","زکریا رازی · بخش درمانی","۵۰۰ بحران یکتای انگلیسی در حوزهٔ سلامت و درمان؛ با روایت مرحله‌ای، نقشهٔ پیشروی و انتخاب مسیرهای انشعابی."],
    ["icons/figures/1.webp","icons/hikmat/1.webp","فردوسی · بخش دفاعی","چالش‌های تحلیلی و زبانی ۸گزینه‌ای به زبان انگلیسی، در کنار بزرگداشت حماسه‌سرای نامدار ایران."],
    ["icons/figures/2.webp","icons/hikmat/2.webp","ابوعلی سینا · بخش آموزشی","سناریوهای تخصصی آموزش و پژوهش به انگلیسی همراه با روایت منسجم و مدیریت مرحله‌به‌مرحلهٔ چالش‌ها."],
    ["icons/figures/4.webp","icons/hikmat/4.webp","ابوریحان بیرونی · پژوهش و فناوری","بحران‌های علمی و پژوهشی به زبان انگلیسی برای سنجش دقت واژگانی، استدلال منطقی و درک مطلب تخصصی."],
    ["icons/figures/7.webp","icons/hikmat/7.webp","عباس بن فرناس · حمل‌ونقل","عملیات‌های میدانی هوانوردی و ترابری به انگلیسی؛ در هر نوبت ۲ فرصت انتخاب دارید و حل هر مرحله ۲+ توکن پاداش می‌دهد."],
    ["icons/figures/9.webp","icons/hikmat/9.webp","حکیم عمر خیام · مسکن و شهر","چالش‌های برنامه‌ریزی شهری و معماری به انگلیسی در کنار ریاضی‌دان، منجم و اندیشمند برجستهٔ ایرانی."]
  ].map(([fig,top,t,d])=>`<div class="gcard" data-href="${authed?"panel.html#/big":"login.html#/signup"}"><div class="gcard-media"><img class="gcard-img" src="${fig}" alt="${t}" width="72" height="72" loading="lazy" decoding="async"><img class="gcard-topic" src="${top}" alt="" width="30" height="30" loading="lazy" decoding="async"></div><h3>${t}</h3><p>${d}</p></div>`).join("");

  $("#view").innerHTML=`
  <section class="as-hero">
    <div class="container">
      <div class="hero-center">
        <div class="hero-eyebrow"><i class="hero-dot" aria-hidden="true"></i><span>پلتفرم ساختاریافتهٔ آموزش زبان انگلیسی · از پایه تا تسلط کامل</span></div>
        <h1 class="as-h1">انگلیسی را اصولی بیاموزید؛<br><span class="h1-accent">در چالش‌های واقعی به کار بگیرید</span></h1>
        <p class="as-lead">۱۶ ترم استاندارد، درس‌نامه‌های گام‌به‌گام، دستیار هوش مصنوعی و دنیای ۲۰ بخشی <b>ایفا لند</b> با ۱۰,۰۰۰ سناریوی واقعی انگلیسی — یکپارچه در یک تجربهٔ مدرن و رایگان.</p>
        <div class="as-cta">
          <a class="btn btn-primary btn-lg" href="${authed?"panel.html":"login.html#/signup"}">${authed?"ورود به پنل یادگیری":"شروع رایگان یادگیری"} ${ico("arrow",18)}</a>
          <a class="btn btn-ghost btn-lg" href="${authed?"panel.html#/placement":"login.html#/signup"}">ارزیابی سطح من</a>
        </div>
        <div class="hero-metrics" aria-label="آمار کلیدی ایفا">
          <div><b>${nTerms}</b><span>ترم ساختاریافته</span></div>
          <div><b>${nLessons}</b><span>درس تعاملی</span></div>
          <div><b>۱۰,۰۰۰</b><span>سناریوی ایفا لند</span></div>
          <div><b>۱۰۰٪</b><span>رایگان و هوشمند</span></div>
        </div>
      </div>
      <div class="efa-hero-window">
        <div class="win-body">
          <img src="img/hero-showcase.webp" alt="ایفا — پلتفرم آموزش ساختاریافته زبان انگلیسی" fetchpriority="high" decoding="async">
        </div>
      </div>
      <div class="as-ascent">
        <div class="as-ascent-cap"><b>مسیر ۱۶ ترم ایفا: از Beginning تا Galaxy</b><span>${nTerms} ترم، ${nLessons} درس استاندارد و ۱۰,۰۰۰ بحران یکتا در ۲۰ بخش ایفا لند</span></div>
        ${ascentHTML({done:DATA.terms.map(t=>t.id),href:t=>authed?"panel.html#/lessons":"login.html#/signup"})}
      </div>
    </div>
  </section>

  <section class="as-sec" id="features"><div class="container">
    <div class="as-head"><h2>تمام ابزارهای یادگیری، یکپارچه در یک بستر</h2>
      <p>آزمون تعیین سطح، درس‌نامه‌ها، دنیای تعاملی ایفا لند، ابزارهای تمرین و دستیار هوش مصنوعی در یک مسیر منسجم گرد هم آمده‌اند.</p></div>
    <div class="bento-grid">
      <div class="bento-card">
        <div class="bento-head"><h3>رادار تسلط و استریک</h3></div>
        <p class="muted" style="font-size:13.5px;margin:0">پایش پیشرفت روزانه در شنیداری، مکالمه و گرامر.</p>
        <div class="rings-row">
          <div class="s-ring" style="--v:84;--c:#0284c7"><svg viewBox="0 0 72 72"><circle class="bg-c" cx="36" cy="36" r="30"/><circle class="fg-c" cx="36" cy="36" r="30"/></svg><div class="val">${faNum(84)}٪</div><span>شنیداری</span></div>
          <div class="s-ring" style="--v:76;--c:#10b981"><svg viewBox="0 0 72 72"><circle class="bg-c" cx="36" cy="36" r="30"/><circle class="fg-c" cx="36" cy="36" r="30"/></svg><div class="val">${faNum(76)}٪</div><span>مکالمه</span></div>
          <div class="s-ring" style="--v:91;--c:#0d9488"><svg viewBox="0 0 72 72"><circle class="bg-c" cx="36" cy="36" r="30"/><circle class="fg-c" cx="36" cy="36" r="30"/></svg><div class="val">${faNum(91)}٪</div><span>گرامر</span></div>
        </div>
      </div>
      <div class="bento-card">
        <div class="bento-head"><h3>شبیه‌ساز مکالمهٔ AI</h3></div>
        <div class="bento-pills" id="rpPills">
          <button class="bento-pill on" data-rp="coffee">سفارش قهوه</button>
          <button class="bento-pill" data-rp="interview">مصاحبهٔ شغلی</button>
          <button class="bento-pill" data-rp="airport">فرودگاه</button>
        </div>
        <div class="rp-box" id="rpBox">
          <div class="rp-line ai"><b>AI Barista:</b> Hi! What can I get started for you today?</div>
          <div class="rp-line me"><b>You:</b> Could I grab an iced oat latte, please?</div>
        </div>
      </div>
      <div class="bento-card">
        <div class="bento-head"><h3>فلش‌کارت ۳بعدی</h3><span class="muted" style="font-size:12.5px">برای چرخاندن بزنید</span></div>
        <div class="fc3d-wrap" id="fc3dWrap" title="برای چرخش کلیک کنید">
          <div class="fc3d" id="fc3d">
            <div class="fc3d-face"><span class="fc3d-word">Serendipity</span><span class="mono-ipa" dir="rtl" style="font-family:var(--font-fa);letter-spacing:0">تلفظ: سِرِن‌دیپیتی</span></div>
            <div class="fc3d-face fc3d-back"><b style="font-size:17px;color:var(--ink)">اتفاق خوشایند و غیرمنتظره</b><span class="muted" style="font-size:12.5px">پیدا کردن چیزی ارزشمند به‌صورت تصادفی</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="as-feat">${feat}</div>
  </div></section>

  <section class="as-sec" id="terms"><div class="container">
    <div class="as-head"><h2>${faNum(DATA.termGroups.length)} سطح کلان، ${nTerms} ترم آموزشی؛ از پایه تا تسلط کامل</h2>
      <p>هر ترم یک گام مشخص در مسیر پیشرفت شماست. آزمون تعیین سطح نقطهٔ آغاز دقیق شما را مشخص می‌کند تا بدون تکرار مطالب آشنا پیش بروید.</p></div>
    ${tiers}
  </div></section>

  <section class="as-sec as-sec-steps"><div class="container">
    <div class="as-head"><h2>آغاز مسیر در ۴ گام</h2></div>
    <div class="as-steps">${steps}</div>
  </div></section>

  <section class="as-sec" id="games-sec"><div class="container">
    <div class="as-head"><h2>ایفا لند؛ آزمون عملی زبان در سناریوهای واقعی</h2>
      <p>۲۰ بخش تخصصی روی نقشه (درمانی، دفاعی، امنیت سایبری، هوافضا، محیط زیست، رسانه، حقوق و…) با ۱۰,۰۰۰ بحران یکتای انگلیسی. پیش از هر چالش ۸گزینه‌ای، روایت بحران و نقشهٔ منطقه نمایش داده می‌شود؛ مشکلات به‌ترتیب گشوده می‌شوند و در پایان هر مرحله با تصمیم راهبردی، مسیر بعدی را برمی‌گزینید. در هر نوبت ۲ فرصت انتخاب دارید و در صورت خطا در هر دو انتخاب، مرحله ۳۰ دقیقه قفل می‌شود.</p></div>
    <div class="efa-sec-banner">
      <img src="img/efaland-banner.webp" alt="دنیای ۲۰ بخشی ایفا لند" loading="lazy" decoding="async">
    </div>
    <div class="as-gtiles">${gt}</div>
    <div class="mt-3"><a class="btn btn-primary" href="${authed?"panel.html#/big":"login.html#/signup"}">ورود به ایفا لند ${ico("arrow",16)}</a></div>
  </div></section>

  <section class="as-sec" id="ai-sec"><div class="container as-ai">
    <div>
      <h2 style="font-size:clamp(1.65rem,3vw,2.35rem);font-weight:900;margin:0 0 14px">دستیار هوشمند زبان؛ همراه دقیق شما در تمام ساعات</h2>
      <p class="muted" style="margin:0;line-height:2">بنویسید، تحلیل فوری دریافت کنید و علت دقیق هر نکتهٔ دستوری را بیاموزید. دستیار هوش مصنوعی ایفا با سه مدل تخصصی (سریع، پیشرفته و پشتیبان)، پاسخ‌گوی تمرین‌های مکالمه، گرامر و نگارش شماست.</p>
      <ul class="as-ai-list">
        <li>${ico("chat",18)}<span>مکالمهٔ آزاد انگلیسی با تصحیح فوری</span></li>
        <li>${ico("puzzle",18)}<span>توضیح هر گرامر با مثال‌های ساده</span></li>
        <li>${ico("pen",18)}<span>تصحیح نوشته‌ها و ایمیل‌های شما</span></li>
        <li>${ico("book",18)}<span>یادگیری لغت در جمله، نه در لیست</span></li>
      </ul>
      <a class="btn btn-primary" href="${authed?"panel.html#/ai":"login.html#/signup"}">گفتگو با دستیار ${ico("arrow",16)}</a>
    </div>
    <div class="as-ai-visual-col">
      <div class="as-chat" aria-label="نمونه گفتگو با دستیار ایفا">
      <div class="as-chat-top"><span class="dot"></span>دستیار ایفا · مکالمهٔ آزاد</div>
      <div class="as-msg me">Yesterday I go to the cinema with my friend.</div>
      <div class="as-msg ai">یک اصلاح کوچک: <span class="as-fix bad en">go</span> ← <span class="as-fix good en">went</span><br>چون ماجرا مربوط به دیروز است، باید از گذشتهٔ ساده استفاده کنید.<br><span class="en"><b>Yesterday I went to the cinema with my friend.</b></span></div>
      <div class="as-msg ai">خیلی خوب! حالا بگویید فیلم چطور بود؟ <span class="en">How was the movie?</span></div>
      </div>
    </div>
  </div></section>

  <section class="as-sec as-sec-final"><div class="container">
    <div class="as-final has-cta-art">
      <h2>گام بعدی تسلط بر زبان انگلیسی را امروز بردارید</h2>
      <p>تعیین سطح، تمام ۱۶ ترم، درس‌نامه‌ها و دنیای تعاملی ایفا لند رایگان در دسترس شماست. مسیر خود را آغاز کنید.</p>
      <div class="as-final-cta">
        <a class="btn btn-cta-white btn-lg" href="${authed?"panel.html":"login.html#/signup"}">ساخت حساب رایگان ${ico("arrow",17)}</a>
        <a class="btn btn-cta-glass btn-lg" href="${authed?"panel.html":"login.html"}">ورود به حساب</a>
      </div>
    </div>
  </div></section>`;
  initScrollProgress();bindHomePlayground();
}


function bindHomePlayground(){
  const wave = $("#pgWave"), playBtn = $("#pgPlayBtn"), timeEl = $("#pgTime"), rateBtn = $("#pgRateBtn");
  const gNotes = {
    modal: "<b>Could I …?</b> ساختار مودبانه برای درخواست در کافه و موقعیت‌های روزمره",
    verb: "<b>grab</b> فعل محاوره‌ای و طبیعی به معنی «گرفتن / سفارش دادن سریع»",
    noun: "<b>oat latte</b> ترکیب اسمی رایج (شیر جو دوسر + لاته) در منوهای کافه"
  };
  let pgRate = 1.0;
  if(rateBtn){
    rateBtn.onclick = () => {
      pgRate = pgRate === 1.0 ? 0.8 : 1.0;
      rateBtn.textContent = pgRate.toFixed(1) + "x";
    };
  }
  if(playBtn && wave){
    const bars = Array.from(wave.querySelectorAll("span"));
    const phrase = "Could I grab an oat latte, please?";
    let playing = false, rafId = 0, tm = null, startMs = 0, boundaryRatio = 0, syllablePulse = 0;

    const resetWave = () => {
      bars.forEach(b => {
        b.classList.remove("lit", "head");
        b.style.height = (b.dataset.base || 40) + "%";
      });
      if(timeEl) timeEl.textContent = "0:00 / 0:03";
    };

    const stopAnim = () => {
      playing = false;
      cancelAnimationFrame(rafId);
      clearTimeout(tm);
      wave.classList.remove("playing");
      playBtn.classList.remove("playing");
      playBtn.innerHTML = ico("play", 18);
      resetWave();
    };

    const tickWave = () => {
      if(!playing) return;
      const totalMs = Math.round(2850 / pgRate);
      const elapsed = performance.now() - startMs;
      const timeRatio = Math.min(1, elapsed / totalMs);
      const prog = Math.max(timeRatio, boundaryRatio * 0.92);
      const activeIdx = Math.min(bars.length - 1, Math.floor(prog * bars.length));
      syllablePulse *= 0.86;
      const sec = Math.min(3, Math.floor(elapsed / 1000));
      if(timeEl) timeEl.textContent = `0:0${sec} / 0:03`;

      bars.forEach((b, i) => {
        const base = +(b.dataset.base || 40);
        if(i <= activeIdx){
          b.classList.add("lit");
          b.classList.toggle("head", i === activeIdx);
          const dist = Math.abs(i - activeIdx);
          const osc = dist <= 3 ? (0.72 + 0.42 * Math.abs(Math.sin(elapsed * 0.018 + i * 0.7)) + syllablePulse * 0.25) : 1;
          b.style.height = Math.min(100, Math.max(14, Math.round(base * osc))) + "%";
        }else{
          b.classList.remove("lit", "head");
          b.style.height = base + "%";
        }
      });

      $$(".g-hl").forEach(el => {
        const [a, b] = (el.dataset.range || "0,1").split(",").map(Number);
        const on = prog >= a && prog <= b;
        el.classList.toggle("active", on);
        if(on){
          const ins = $("#pgInsight");
          if(ins && gNotes[el.dataset.g]) ins.innerHTML = ico("bulb",16) + " <span>" + gNotes[el.dataset.g] + "</span>";
        }
      });

      if(timeRatio < 1){
        rafId = requestAnimationFrame(tickWave);
      }else{
        stopAnim();
      }
    };

    resetWave();
    playBtn.onclick = () => {
      if(playing){
        stopAnim();
        try{ if("speechSynthesis" in window) speechSynthesis.cancel(); }catch(e){}
        return;
      }
      playing = true;
      boundaryRatio = 0;
      syllablePulse = 1;
      startMs = performance.now();
      resetWave();
      wave.classList.add("playing");
      playBtn.classList.add("playing");
      playBtn.innerHTML = ico("pause", 18);
      clearTimeout(tm);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tickWave);

      try{
        if("speechSynthesis" in window){
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(phrase);
          const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
          const best = voices.find(v => /google us english|aria|jenny|samantha/i.test(v.name||"")) || voices.find(v => /^en[-_]us/i.test(v.lang||""));
          if(best) u.voice = best;
          u.lang = (best && best.lang) || "en-US";
          u.rate = pgRate * 0.94;
          u.onboundary = (ev) => {
            if(typeof ev.charIndex === "number"){
              boundaryRatio = Math.min(1, ev.charIndex / phrase.length);
              syllablePulse = 1.15;
            }
          };
          u.onend = stopAnim;
          setTimeout(() => { try{ if(playing) speechSynthesis.speak(u); }catch(e){} }, 30);
        }
      }catch(e){}
      tm = setTimeout(stopAnim, Math.round(3300 / pgRate));
    };
  }


  $$(".g-hl").forEach(el => el.onclick = () => {
    $$(".g-hl").forEach(x => x.classList.remove("active"));
    el.classList.add("active");
    const ins = $("#pgInsight");
    if(ins) ins.innerHTML = ico("bulb",16) + " <span>" + gNotes[el.dataset.g] + "</span>";
  });

  const vNotes = {
    fluent: "<b>fluent</b> — روان و مسلط در صحبت کردن",
    grab: "<b>grab</b> — گرفتن یا سفارش دادن سریع (محاوره‌ای)",
    nuance: "<b>nuance</b> — ظرافت و تفاوت معنایی دقیق"
  };
  $$("#pgVocabs .vocab-chip").forEach(ch => ch.onclick = () => {
    $$("#pgVocabs .vocab-chip").forEach(x => x.classList.remove("on"));
    ch.classList.add("on");
    const vd = $("#pgVdef");
    if(vd) vd.innerHTML = `<span>${vNotes[ch.dataset.v]}</span><span class="mono-ipa" style="color:var(--mint)">+15 XP</span>`;
  });

  const rpData = {
    coffee: [
      "<b>AI Barista:</b> Hi! What can I get started for you today?",
      "<b>You:</b> Could I grab an iced oat latte, please?"
    ],
    interview: [
      "<b>AI Recruiter:</b> Tell me about a challenge you solved recently.",
      "<b>You:</b> I redesigned our API layer and cut latency by 40%."
    ],
    airport: [
      "<b>AI Agent:</b> May I see your passport and boarding pass?",
      "<b>You:</b> Sure, here they are. Is the flight on time?"
    ]
  };
  $$("#rpPills .bento-pill").forEach(p => p.onclick = () => {
    $$("#rpPills .bento-pill").forEach(x => x.classList.remove("on"));
    p.classList.add("on");
    const box = $("#rpBox");
    const d = rpData[p.dataset.rp];
    if(box && d) box.innerHTML = `<div class="rp-line ai">${d[0]}</div><div class="rp-line me">${d[1]}</div>`;
  });

  const fc = $("#fc3dWrap"), card = $("#fc3d");
  if(fc && card) fc.onclick = () => card.classList.toggle("flipped");
}

/* ---------- ABOUT ---------- */
function renderAbout(){
  const authed = Store.authed();
  const nDict = (DATA.dictionary && DATA.dictionary.length) ? DATA.dictionary.length : 1390;
  const pillars = [
    ["compass", "تعیین سطح دقیق ۴۰ سؤالی", "آزمون تمام‌انگلیسی ۸گزینه‌ای با بارم‌بندی وزنی ۱۴۰ امتیازی برای تشخیص دقیق سطح واقعی و ترم متناسب با شما."],
    ["target", "آموزش ساختاریافته و مرحله‌ای", "۱۶ ترم و ۸۲ درس مرحله‌ای از سطح پایه تا تسلط کامل، بدون پراکندگی و تکرار مطالب آشنا."],
    ["trophy", "دنیای تعاملی ایفا لند", "۲۰ بخش تخصصی در کنار ۲۰ چهرهٔ ماندگار علمی و ادبی با ۱۰,۰۰۰ بحران یکتای انگلیسی و مسیرهای انشعابی."],
    ["bot", "دستیار هوش مصنوعی و داور نوشتار", "همراهی لحظه‌ای برای مکالمه، تشریح قواعد گرامر، ویرایش متن و راهنمایی هوشمند مراحل ایفا لند."],
    ["book", "طراحی اختصاصی برای فارسی‌زبانان", "توضیح‌های شفاف به فارسی روان در کنار مثال‌ها و تلفظ خوانای فارسی و صوتی برای یادگیری عمیق و بی‌واسطه."],
    ["chart", "پیشرفت قابل اندازه‌گیری", "ثبت دقیق XP، پیوستگی روزانه، کارنامهٔ تفکیک‌شدهٔ آزمون‌ها، رتبه‌بندی و همگام‌سازی امن در همهٔ دستگاه‌ها."]
  ];
  const milestones = [
    ["01", "شکل‌گیری ایدهٔ ایفا", "پاسخ به نیاز زبان‌آموزان فارسی‌زبان برای داشتن یک بستر جامع، استاندارد و بدون سردرگمی."],
    ["02", "تدوین ۱۶ ترم و منابع جامع", `ساختاردهی ${faNum(DATA.lessons.length)} درس مرحله‌ای، ۳۵ مبحث گرامر، ۶ ابزار تمرین و دیکشنری ${faNum(nDict)}+ واژه‌ای با تلفظ خوانای فارسی و صوتی.`],
    ["03", "تولد نقشهٔ بحران‌های ایفا لند", "طراحی ۲۰ بخش تخصصی با ۱۰,۰۰۰ سناریوی یکتای انگلیسی، روایت پلکانی و تصمیم‌های راهبردی."],
    ["04", "یکپارچه‌سازی هوش مصنوعی", "افزودن دستیار مکالمه، داور تصحیح نگارش و پلتفرم سریع و یکدست روی موبایل و دسکتاپ."]
  ];
  $("#view").innerHTML=`
  <div class="container ab-page">
    <section class="ab-hero">
      <span class="ab-eyebrow">درباره ایفا · E FA</span>
      <h1>پیوند آموزش ساختاریافتهٔ زبان انگلیسی و حل بحران در «ایفا لند»</h1>
      <p>ایفا (E FA) با این باور ساخته شده است که یادگیری زبان باید هدفمند، کاربردی و سنجش‌پذیر باشد. تمام ۱۶ ترم آموزشی، ابزارهای تمرین، دستیار هوش مصنوعی و دنیای ۲۰ بخشی <b>ایفا لند</b> در یک بستر منسجم کنار هم قرار گرفته‌اند تا یادگیری را به تسلط عملی تبدیل کنند.</p>
      <div class="ab-cta">
        <a class="btn btn-primary btn-lg" href="${authed?"panel.html":"login.html#/signup"}">${authed?"ورود به پنل یادگیری":"شروع رایگان یادگیری"} ${ico("arrow",18)}</a>
        <a class="btn btn-ghost btn-lg" href="${authed?"panel.html#/big":"login.html#/signup"}">${ico("trophy",17)} آشنایی با ایفا لند</a>
      </div>
    </section>

    <div class="efa-sec-banner ab-banner">
      <img src="img/about-banner.webp" alt="استودیوی طراحی و آموزش ایفا" loading="lazy" decoding="async">
    </div>

    <section class="card ab-brand-strip">
      <div class="ab-brand-id">
        <div class="ab-brand-mark">${logoSVG(54)}</div>
        <div>
          <div class="ab-brand-en">E FA</div>
          <div class="ab-brand-fa">انگلیسی برای همه · English For All</div>
        </div>
      </div>
      <div class="ab-metrics">
        <div class="ab-m"><b>${faNum(DATA.terms.length)}</b><span>ترم آموزشی</span></div>
        <div class="ab-m"><b>${faNum(DATA.lessons.length)}</b><span>درس ساختاریافته</span></div>
        <div class="ab-m"><b>${faNum(10000)}</b><span>بحران یکتای ایفا لند</span></div>
        <div class="ab-m"><b>+${faNum(nDict)}</b><span>واژه با تلفظ فارسی و صوتی</span></div>
      </div>
    </section>

    <section class="ab-sec">
      <div class="ab-head">
        <span class="ab-eyebrow">سازندگان ایفا</span>
        <h2>تیم مهندسی و طراحی تجربهٔ یادگیری</h2>
        <p>ایفا حاصل ترکیب مهندسی نرم‌افزار مدرن، طراحی تعاملی و تدوین علمی محتوای زبان است.</p>
      </div>
      <div class="dev-grid">
        <article class="card dev-card ab-dev">
          <div class="ab-dev-top">
            <div class="ab-dev-av">ی</div>
            <div>
              <h3>سید یونس رضوی</h3>
              <span class="ab-dev-role">سازندهٔ سایت، معمار سامانه و مهندس نرم‌افزار</span>
            </div>
            <span class="ab-dev-badge en">Lead Architect</span>
          </div>
          <p class="dev-bio">سازندهٔ کامل وب‌سایت و اپلیکیشن ایفا؛ از معماری هستهٔ نرم‌افزاری، طراحی سیستم رابط کاربری مینیمال و موتور نقشهٔ انشعابی ایفا لند تا پیاده‌سازی دستیار هوش مصنوعی، داور نوشتار و تجربهٔ یکپارچهٔ PWA روی موبایل و دسکتاپ.</p>
          <ul class="dev-highlights">
            <li>${ico("check",14)} ساخت کامل وب‌سایت، پنل کاربری و سامانهٔ همگام‌سازی اختصاصی هر زبان‌آموز</li>
            <li>${ico("check",14)} پیاده‌سازی موتور نقشهٔ ۲۰ بخشی ایفا لند، تصمیم‌های انشعابی و کنترل هوشمند نوبت‌ها</li>
            <li>${ico("check",14)} یکپارچه‌سازی دستیار مکالمه AI، داور تصحیح نگارش و استودیوی تلفظ انگلیسی</li>
          </ul>
          <div class="dev-tags"><span>سازندهٔ سایت</span><span>معماری سامانه</span><span>هوش مصنوعی</span><span>طراحی UI</span></div>
        </article>
        <article class="card dev-card ab-dev">
          <div class="ab-dev-top">
            <div class="ab-dev-av">ا</div>
            <div>
              <h3>امیر علی نوکاریزی</h3>
              <span class="ab-dev-role">طراح محتوا و ایده‌های آموزشی</span>
            </div>
            <span class="ab-dev-badge en">Content Designer</span>
          </div>
          <p class="dev-bio">طراح ایده‌های اصلی ایفا و معمار محتوای علمی؛ خالق ایدهٔ دنیای ۲۰ بخشی ایفا لند با ۱۰,۰۰۰ بحران یکتای انگلیسی، طراح ساختار ۱۶ ترم آموزشی (از پایه تا تسلط کامل) و بارم‌بندی علمی آزمون تعیین سطح ۴۰ سؤالی.</p>
          <ul class="dev-highlights">
            <li>${ico("check",14)} ایده‌پردازی نقشهٔ مرحله‌ای ۲۰ بخشی و طراحی ۱۰,۰۰۰ سناریوی یکتای حل بحران به انگلیسی</li>
            <li>${ico("check",14)} طراحی محتوای آزمون تعیین سطح ۴۰ سؤالی ۸گزینه‌ای با بارم وزنی ۱۴۰ امتیازی</li>
            <li>${ico("check",14)} تدوین و کنترل کیفیت علمی ۸۲ درس، ۳۵ مبحث گرامر و دیکشنری ۱,۳۹۰+ واژه‌ای</li>
          </ul>
          <div class="dev-tags"><span>طراح محتوا</span><span>ایده‌پردازی ایفا لند</span><span>ساختار ۱۶ ترم</span><span>کیفیت علمی</span></div>
        </article>
      </div>
    </section>

    <section class="ab-sec">
      <div class="ab-head">
        <span class="ab-eyebrow">اصول بنیادی</span>
        <h2>چرا ایفا متفاوت است؟</h2>
      </div>
      <div class="ab-pillars">
        ${pillars.map(([ic,t,d])=>`<div class="card ab-pillar">
          <span class="ab-p-ic">${ico(ic,18)}</span>
          <h3>${t}</h3>
          <p>${d}</p>
        </div>`).join("")}
      </div>
    </section>

    <section class="ab-sec">
      <div class="ab-head">
        <span class="ab-eyebrow">مسیر شکل‌گیری</span>
        <h2>از یک ایده تا پلتفرمی یکپارچه</h2>
      </div>
      <div class="ab-road">
        ${milestones.map(([num,t,d])=>`<div class="card ab-step">
          <span class="ab-step-n en">${num}</span>
          <h4>${t}</h4>
          <p>${d}</p>
        </div>`).join("")}
      </div>
    </section>

    <section class="ab-sec" style="padding-bottom:24px">
      <div class="cta-box has-cta-art">
        <h2>مسیر حرفه‌ای یادگیری زبان را از امروز آغاز کنید</h2>
        <p>نخستین درس خود را تکمیل کنید، سطح واقعی‌تان را بسنجید و وارد چالش‌های ایفا لند شوید.</p>
        <a class="btn btn-primary btn-lg" href="${authed?"panel.html":"login.html#/signup"}">${authed?"ورود به پنل یادگیری":"ایجاد حساب رایگان"} ${ico("arrow",17)}</a>
      </div>
    </section>
  </div>`;
  bindReveal();initScrollProgress();
}

/* ---------- AUTH ---------- */
function renderAuth(mode){
  const isUp=mode==="signup";
  if(isUp) sessionStorage.removeItem("efa_next");
  const takeNext=()=>{
    const n=sessionStorage.getItem("efa_next");
    sessionStorage.removeItem("efa_next");
    return (n&&n.startsWith("#/"))?n:"";
  };
  const ladder=[...DATA.termGroups].reverse().map((g,i,arr)=>{
    const key=TIER_KEYS[g.id], n=DATA.terms.filter(t=>t.g===g.id).length;
    return `<li class="${key}${i===arr.length-1?" start":""}"><span class="au-dot"></span>
      <div><b>${g.fa}</b><small class="en">${g.en}</small></div>
      <span class="au-n">${faNum(n)} ترم</span>${i===arr.length-1?`<em>شروع از اینجا</em>`:""}</li>`}).join("");
  $("#view").innerHTML=`<div class="au-wrap">
    <div class="au-main"><div class="au-card">
      <h1>${isUp?"ساخت حساب رایگان":"ورود به ایفا"}</h1>
      <p class="au-sub">${isUp?"پس از ثبت‌نام، مستقیم وارد پنل یادگیری می‌شوید و می‌توانید سطح خود را بسنجید.":"خوش آمدید؛ مسیر یادگیری خود را از همان نقطهٔ پیشین ادامه دهید."}</p>
      <div class="au-tabs" role="tablist">
        <a href="#/login" role="tab" aria-selected="${!isUp}" class="${!isUp?"on":""}">ورود</a>
        <a href="#/signup" role="tab" aria-selected="${isUp}" class="${isUp?"on":""}">ثبت‌نام</a>
      </div>
      <div class="form-err" id="authErr" role="alert"></div>
      <form id="authForm" novalidate>
        ${isUp?`<div class="field"><label for="fName">نام و نام خانوادگی</label>
          <input class="input" id="fName" placeholder="مثلاً سارا محمدی" maxlength="80" autocomplete="name" required></div>`:""}
        <div class="field"><label for="fUser">نام کاربری</label>
          <input class="input" id="fUser" placeholder="${isUp?"مثلاً sara_m":"نام کاربری شما"}" dir="ltr" maxlength="24" autocapitalize="none" spellcheck="false" autocomplete="username" required>
          ${isUp?`<div class="au-hint" id="userHint">۳ تا ۲۴ نویسه: حروف انگلیسی، عدد، _ و .</div>`:""}</div>
        ${isUp?`<div class="field"><label for="fEmail">ایمیل</label>
          <input class="input" id="fEmail" type="email" placeholder="you@example.com" dir="ltr" autocomplete="email" required></div>`:""}
        <div class="field"><label for="fPass">رمز عبور</label>
          <div class="pw-wrap"><input class="input" id="fPass" type="password" placeholder="${isUp?"حداقل ۸ کاراکتر":"رمز عبور"}" dir="ltr" autocomplete="${isUp?"new-password":"current-password"}" required>
            <button type="button" class="pw-toggle" id="pwToggle" aria-label="نمایش رمز عبور" aria-pressed="false">${ico("eye",18)}</button></div>
          ${isUp?`<div class="au-hint" id="passHint">حداقل ۸ کاراکتر</div>`:""}</div>
        <button class="btn btn-primary btn-lg" id="authSubmit" type="submit" style="width:100%;margin-top:6px">${isUp?"ساخت حساب و شروع":"ورود"}</button>
      </form>
      <p class="au-switch">${isUp?`حساب دارید؟ <a href="#/login">وارد شوید</a>`:`هنوز حساب ندارید؟ <a href="#/signup">ثبت‌نام رایگان</a>`}</p>
    </div></div>
    <aside class="au-side" aria-label="مسیر ایفا">
      <div class="au-sky">
        <a class="au-brand" href="index.html">${logoSVG(40,true)}<b>ایفا</b></a>
        <h2>پیشرفت پیوسته، گام‌به‌گام</h2>
        <p>از سطح پایه (Beginning) تا تسلط کامل (Galaxy) در ۱۶ ترم ساختاریافته. آزمون تعیین سطح، نقطهٔ شروع دقیق شما را مشخص می‌کند.</p>
        <ol class="au-ladder">${ladder}</ol>
        <div class="au-art"><img src="img/login-ambient.webp" alt="مسیر پیشرفت گام‌به‌گام ایفا" loading="lazy" decoding="async"></div>
      </div>
    </aside>
  </div>`;
  // راهنمای زندهٔ ورودی‌ها + نمایش/پنهان کردن رمز
  const pw=$("#fPass"), tg=$("#pwToggle");
  tg.onclick=()=>{ const show=pw.type==="password"; pw.type=show?"text":"password"; tg.setAttribute("aria-pressed",String(show)); tg.setAttribute("aria-label",show?"پنهان کردن رمز عبور":"نمایش رمز عبور"); tg.classList.toggle("on",show) };
  if(isUp){
    const uh=$("#userHint"), ph=$("#passHint"), fu=$("#fUser");
    const mark=(el,ok,okTxt,badTxt,val)=>{ el.className="au-hint "+(!val?"":ok?"ok":"bad"); el.textContent=!val?okTxt.base:ok?okTxt.ok:badTxt };
    fu.oninput=()=>{ const v=fu.value.trim().toLowerCase(); mark(uh,USERNAME_RE.test(v),{base:"۳ تا ۲۴ نویسه: حروف انگلیسی، عدد، _ و .",ok:"نام کاربری معتبر است"},USERNAME_MSG,v) };
    pw.oninput=()=>{ mark(ph,pw.value.length>=8,{base:"حداقل ۸ کاراکتر",ok:"رمز عبور مناسب است"},"رمز عبور باید حداقل ۸ کاراکتر باشد",pw.value) };
  }
  $("#authForm").onsubmit=async e=>{
    e.preventDefault();
    const btn=$("#authSubmit");
    const username=$("#fUser").value, pass=$("#fPass").value;
    btn.disabled=true; const old=btn.textContent; btn.textContent="در حال بررسی…";
    const r = isUp
      ? await Store.register($("#fName").value,username,$("#fEmail").value,pass)
      : await Store.login(username,pass);
    if(r.err){
      btn.disabled=false; btn.textContent=old;
      const el=$("#authErr"); el.textContent=r.err; el.style.display="block"; return;
    }
    toast(isUp?"حساب شما ساخته شد — خوش آمدید!":"خوش آمدید!","ok");
    location.href = isUp ? "panel.html#/placement" : "panel.html"+takeNext();
  };
  setTimeout(()=>{const el=$(isUp?"#fName":"#fUser"); if(el)el.focus()},80);
}


/* ---------- قوانین و مقررات (صفحه معرفی) ---------- */
function renderTerms(){
  $("#view").innerHTML = termsContentHTML(false);
}

/* ---------- ویجت پشتیبانی هوشمند صفحهٔ معرفی ---------- */
function initLandingSupport(){
  if(PAGE !== "landing" || document.getElementById("efaSupWrap")) return;
  const wrap = document.createElement("div");
  wrap.id = "efaSupWrap";
  wrap.className = "sup-wrap";
  wrap.innerHTML = `
    <div class="sup-box" id="supBox" aria-hidden="true" role="dialog" aria-label="پشتیبانی ایفا">
      <div class="sup-head">
        <div style="display:flex;align-items:center;gap:10px">
          <img src="icons/logo-theme.webp" alt="ایفا" width="28" height="28" style="object-fit:contain">
          <div><b>پشتیبانی و راهنمای ایفا</b><small>پاسخ‌گویی سریع دربارهٔ امکانات سایت</small></div>
        </div>
        <button type="button" class="icon-btn sup-close" id="supClose" aria-label="بستن">✕</button>
      </div>
      <div class="sup-msgs" id="supMsgs">
        <div class="sup-msg bot">سلام! من پشتیبان ایفا هستم. هر سؤالی دربارهٔ دوره‌ها، ایفا لند، ثبت‌نام یا امکانات سایت دارید بپرسید یا یکی از گزینه‌های زیر را بزنید.</div>
      </div>
      <div class="sup-chips" id="supChips">
        <button type="button" data-sq="ایفا چه امکاناتی دارد؟">امکانات ایفا چیست؟</button>
        <button type="button" data-sq="آیا استفاده از ایفا رایگان است؟">آیا رایگان است؟</button>
        <button type="button" data-sq="ایفا لند چیست و چطور کار می‌کند؟">ایفا لند چیست؟</button>
        <button type="button" data-sq="چطور ثبت‌نام و تعیین سطح کنم؟">راهنمای شروع و ثبت‌نام</button>
      </div>
      <form class="sup-form" id="supForm">
        <input class="input sup-in" id="supIn" placeholder="سؤال خود را دربارهٔ ایفا بنویسید…" autocomplete="off" maxlength="500">
        <button type="submit" class="btn btn-primary btn-sm" id="supSend">ارسال</button>
      </form>
    </div>
    <button type="button" class="sup-fab" id="supFab" aria-label="پشتیبانی ایفا" title="پشتیبانی ایفا">
      <span class="sup-fab-ic sup-fab-open">${ico("chat",20)}</span>
      <span class="sup-fab-ic sup-fab-x" aria-hidden="true">✕</span>
      <i class="sup-fab-dot" aria-hidden="true"></i>
    </button>
  `;
  document.body.appendChild(wrap);

  const box = $("#supBox"), fab = $("#supFab"), closeBtn = $("#supClose"), msgs = $("#supMsgs"), form = $("#supForm"), inp = $("#supIn");
  let busy = false;
  const addMsg = (role, text) => {
    const d = document.createElement("div");
    d.className = "sup-msg " + role;
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  };
  const ask = async (text) => {
    const q = (text || "").trim();
    if(!q || busy) return;
    busy = true;
    addMsg("user", q);
    const waitEl = addMsg("bot", "در حال پاسخ‌گویی…");
    try{
      const r = await fetch(apiUrl("/api/public/support"), {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ message: q })
      });
      const j = await r.json().catch(()=>({}));
      if(r.ok && j.reply) waitEl.textContent = j.reply;
      else waitEl.textContent = (j && (j.message || j.detail)) || "پشتیبانی هوشمند در حال حاضر پاسخ نداد؛ لطفاً کمی بعد دوباره تلاش کنید.";
    }catch(_){
      waitEl.textContent = "ارتباط با سرور پشتیبانی برقرار نشد؛ لطفاً اتصال اینترنت خود را بررسی کنید.";
    }finally{
      msgs.scrollTop = msgs.scrollHeight;
      busy = false;
    }
  };
  const setOpen = (open) => {
    box.classList.toggle("is-open", open);
    fab.classList.toggle("is-open", open);
    box.setAttribute("aria-hidden", open ? "false" : "true");
    if(open) setTimeout(()=>inp.focus(), 140);
  };
  fab.onclick = () => setOpen(!box.classList.contains("is-open"));
  closeBtn.onclick = () => setOpen(false);
  form.onsubmit = (e) => { e.preventDefault(); const v = inp.value; inp.value = ""; ask(v); };
  $$("#supChips button").forEach(b => b.onclick = () => ask(b.dataset.sq));
}
