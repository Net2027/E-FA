/* آدرس بک‌اند: روی net2027.github.io به‌طور خودکار به سرور Railway متصل می‌شود */
window.EFA_API_BASE = (location.hostname === "net2027.github.io")
  ? "https://e-fa-backend-production.up.railway.app"
  : "";
