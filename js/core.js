
/* ================= E FA ICONS — آیکون‌های دست‌ساز (تمام SVG، بدون اموجی سیستمی) =================
   استفاده: ico("sprout", 20)  →  رشتهٔ SVG که داخل template literal می‌نشیند. */
const ICONS = {
/* — ترم‌ها — */
sprout:'<path d="M12 21V11"/><path d="M12 12C12 8 9.2 5.8 5 5.8 5 9.8 7.8 12 12 12Z"/><path d="M12 11.2C12 7.8 14.6 5.6 18.6 5.6 18.6 9 16 11.2 12 11.2Z"/>',
wave:'<path d="M2 8c2.5-3 5.5-3 8 0s5.5 3 8 0"/><path d="M2 13c2.5-3 5.5-3 8 0s5.5 3 8 0"/><path d="M2 18c2.5-3 5.5-3 8 0s5.5 3 8 0"/>',
blossom:'<circle cx="12" cy="6" r="3"/><circle cx="18" cy="12" r="3"/><circle cx="12" cy="18" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>',
mountain:'<path d="M3 19 9.5 7.5 13.5 13.5 15.5 10.5 21 19Z"/><path d="M8 11.4 9.9 13l1.5-1.2"/>',
glow:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9Z" fill="currentColor" stroke="none"/><path d="M19 3.5V6M17.7 4.7h2.6"/>',
star:'<path d="M12 3.4l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.7l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8Z" fill="currentColor" stroke="none"/>',
galaxy:'<ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-32 12 12)"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><circle cx="19" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="5" cy="18.5" r="1" fill="currentColor" stroke="none"/>',
moon:'<path d="M20 14.6A8.6 8.6 0 0 1 9.4 4 8.6 8.6 0 1 0 20 14.6Z" fill="currentColor" stroke="none"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.3 5.2-5.2 2.3 2.3-5.2Z" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="#fff" stroke="none"/>',
rocket:'<path d="M12 2.5c2.7 1.9 4.2 5.2 4.2 8.7l2.3 3-2.9.6c-1 1.9-2.3 3.3-3.6 4.2-1.3-.9-2.6-2.3-3.6-4.2l-2.9-.6 2.3-3C7.8 7.7 9.3 4.4 12 2.5Z"/><circle cx="12" cy="9.6" r="1.7"/><path d="M9.7 19.6c.5 1.2 1.2 2.1 2.3 2.9 1.1-.8 1.8-1.7 2.3-2.9"/>',
/* — دسته‌ها — */
puzzle:'<path d="M4 5.2A1.2 1.2 0 0 1 5.2 4H9a1.9 1.9 0 1 1 3.8 0h4A1.2 1.2 0 0 1 18 5.2V9a1.9 1.9 0 1 1 0 3.8v4A1.2 1.2 0 0 1 16.8 18H13a1.9 1.9 0 1 0-3.8 0H5.2A1.2 1.2 0 0 1 4 16.8V13a1.9 1.9 0 1 1 0-3.8Z"/>',
book:'<path d="M12 6.6C10.6 5.2 8.2 4.6 4.2 5.1v13c4-.5 6.4.1 7.8 1.5 1.4-1.4 3.8-2 7.8-1.5v-13c-4-.5-6.4.1-7.8 1.5Z"/><path d="M12 6.6v13"/>',
chat:'<path d="M4.5 6.2A2.2 2.2 0 0 1 6.7 4h10.6a2.2 2.2 0 0 1 2.2 2.2v7.6a2.2 2.2 0 0 1-2.2 2.2H10l-4.3 3.4v-3.4h-1.2Z"/><circle cx="8.6" cy="10" r="1.05" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1.05" fill="currentColor" stroke="none"/><circle cx="15.4" cy="10" r="1.05" fill="currentColor" stroke="none"/>',
headphones:'<path d="M4.5 14v-2.2a7.5 7.5 0 0 1 15 0V14"/><rect x="3.4" y="13.2" width="4.2" height="6.4" rx="2.1"/><rect x="16.4" y="13.2" width="4.2" height="6.4" rx="2.1"/>',
pen:'<path d="M4 20l1.1-4.2L16.6 4.4a2.1 2.1 0 0 1 3 3L8.2 18.9 4 20Z"/><path d="M14.6 6.4l3 3"/>',
mask:'<path d="M5 7.2h14V10c0 5-3.4 8.8-7 8.8S5 15 5 10Z"/><circle cx="9.4" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="11" r="1.1" fill="currentColor" stroke="none"/><path d="M9.6 14.6c1.5 1.4 3.3 1.4 4.8 0"/>',
/* — بازی‌ها — */
joystick:'<path d="M12 9.4V6.6"/><circle cx="12" cy="4.8" r="2" fill="currentColor" stroke="none"/><path d="M6 20.5c0-3.9 2.7-6.6 6-6.6s6 2.7 6 6.6Z"/><path d="M6.5 20.5h11"/>',
medal:'<circle cx="12" cy="14.8" r="5.2"/><path d="M8.6 3.2 11 8.6M15.4 3.2 13 8.6"/><path d="m12 12.4 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3Z" fill="currentColor" stroke="none"/>',
target:'<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="5.4"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
flame:'<path d="M12 21.2c-3.6 0-6.2-2.4-6.2-5.7 0-4.1 3.1-5.6 3.1-9.2 0-1.6.9-3.1 3.1-4.7 0 2.6 1 3.7 2 4.7 1.6 1.6 4.2 3.6 4.2 9.2 0 3.3-2.6 5.7-6.2 5.7Z"/><path d="M12 21.2c-1.7 0-3-1.2-3-2.9 0-2 1.6-2.8 1.6-4.8 0-1 .5-1.9 1.4-2.8 0 1.4 1 2.1 1.7 2.8 1 .9 2.3 2.1 2.3 4.8 0 1.7-1.3 2.9-3 2.9Z"/>',
gem:'<path d="M7.2 4h9.6l3.2 5.2L12 20.6 4 9.2Z"/><path d="M4 9.2h16M9.6 4 7.2 9.2 12 20.6l4.8-11.4L14.4 4"/>',
bot:'<rect x="4" y="8.4" width="16" height="11" rx="3"/><path d="M12 8.4V5.6"/><circle cx="12" cy="4" r="1.6" fill="currentColor" stroke="none"/><circle cx="9" cy="13.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="13.4" r="1.3" fill="currentColor" stroke="none"/><path d="M9.6 16.6h4.8"/><path d="M4 13H2.2M19.8 13H22"/>',
doc:'<path d="M7 3.5h6.6L19 8.9V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M13.4 3.5v5.5H19"/><path d="M8.8 13h6.4M8.8 16.4h4.4"/>',
chart:'<path d="M4 4v16h16"/><path d="M8 20v-4.6" stroke-width="2.6"/><path d="M12.4 20v-8" stroke-width="2.6"/><path d="M16.8 20V8.4" stroke-width="2.6"/>',
trophy:'<path d="M7.5 4h9v3.9a4.5 4.5 0 0 1-9 0Z"/><path d="M7.5 6H5.2c0 2.5 1.2 4 3.3 4.4M16.5 6h2.3c0 2.5-1.2 4-3.3 4.4"/><path d="M12 12.4v3.8M8.8 20h6.4M10 16.4h4"/>',
toolbox:'<path d="M3.6 9.6h16.8V19A1.5 1.5 0 0 1 18.9 20.5H5.1A1.5 1.5 0 0 1 3.6 19Z"/><path d="M9 9.6V7.2A1.6 1.6 0 0 1 10.6 5.6h2.8A1.6 1.6 0 0 1 15 7.2v2.4"/><path d="M12 9.6v10.9"/><path d="M10.4 12.8h3.2v2.6h-3.2Z"/>',
lightning:'<path d="M13.2 2.5 5.6 13.6h5.2L10.4 21.5l7.6-11.1h-5.2Z" fill="currentColor" stroke="none"/>',
letters:'<path d="M4 7.5h3.2L17 17.5h3"/><path d="M17 14.5l3 3-3 3"/><path d="M4 17h3.2l2.6-2.6"/><path d="M17 4.5l3 3-3 3"/>',
grid:'<rect x="3.6" y="3.6" width="7.4" height="7.4" rx="2"/><rect x="13" y="3.6" width="7.4" height="7.4" rx="2"/><rect x="3.6" y="13" width="7.4" height="7.4" rx="2"/><rect x="13" y="13" width="7.4" height="7.4" rx="2" fill="currentColor" stroke="none"/>',
bricks:'<rect x="3.2" y="4.4" width="5.8" height="5" rx="1.2"/><rect x="9.9" y="4.4" width="5.8" height="5" rx="1.2"/><rect x="16.6" y="4.4" width="4.2" height="5" rx="1.2"/><rect x="6.6" y="10.8" width="5.8" height="5" rx="1.2"/><rect x="13.3" y="10.8" width="7.5" height="5" rx="1.2"/><rect x="3.2" y="17.2" width="7.5" height="4.4" rx="1.2"/><rect x="11.6" y="17.2" width="5.8" height="4.4" rx="1.2"/>',
magnifier:'<circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.4 15.4 21 21"/>',
keyboard:'<rect x="2.6" y="6.6" width="18.8" height="11" rx="2.4"/><path d="M6.4 10.2h.1M9.6 10.2h.1M12.8 10.2h.1M16 10.2h.1M6.4 13.4h.1M17.6 10.2h.1M8 14.6h8" stroke-width="2.1"/><circle cx="11.2" cy="13.4" r=".9" fill="currentColor" stroke="none"/>',
hash:'<path d="M9.4 4 7.7 20M16.4 4l-1.7 16M4.6 9h15.2M3.6 15h15.2"/>',
arrows:'<path d="M4 8.4h13.2l-3.2-3.2"/><path d="M20 15.6H6.8l3.2 3.2"/>',
face:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="10.2" r="1.2" fill="currentColor" stroke="none"/><path d="M8.4 14.2c1.9 2.6 5.3 2.6 7.2 0"/>',
fall:'<path d="M12 2.8v6.4M9.4 7l2.6 2.6L14.6 7"/><rect x="5.4" y="12.4" width="13.2" height="4.6" rx="2.2"/><path d="M8.4 20.6 12 23.2l3.6-2.6" transform="translate(0 -2.2)"/>',
hammer:'<rect x="7.8" y="3.6" width="8.4" height="4.8" rx="1.6"/><path d="M12 8.4v12"/><path d="M4.8 6.4 3.4 5M19.2 6.4 20.6 5"/><path d="M9.6 21h4.8"/>',
balloon:'<path d="M12 2.8c3.6 0 6.2 3 6.2 6.6 0 3.9-2.7 6.9-6.2 6.9s-6.2-3-6.2-6.9c0-3.6 2.6-6.6 6.2-6.6Z"/><path d="M11 16.5h2l-.5 1.7h-1Z"/><path d="M12 18.4c0 1.8-2 2.2-2 3.8"/>',
snake:'<path d="M3.4 17.6c2.6 0 2.6-3.4 5.2-3.4s2.6 3.4 5.2 3.4 2.6-3.4 5.2-3.4c1.2 0 2 .7 2.6 1.6"/><circle cx="21.2" cy="14.8" r="1.6" fill="currentColor" stroke="none"/><circle cx="21.6" cy="14.4" r=".5" fill="#fff" stroke="none"/><path d="M3.4 17.6c0-3.8 3-6.4 6.6-6.4"/>',
/* — ابزارها — */
stack:'<rect x="3.4" y="7.4" width="13.6" height="13.2" rx="2.2"/><path d="M7 4.6h11.4A2.2 2.2 0 0 1 20.6 6.8V16"/><path d="M6.6 11.4h7M6.6 14.8h7"/>',
speaker:'<path d="M4 9.4h3.2l4.6-3.6v12.4l-4.6-3.6H4Z"/><path d="M14.6 9.6c1.1.9 1.7 1.9 1.7 2.6 0 .7-.6 1.7-1.7 2.6"/><path d="M17.2 7.4c1.9 1.5 2.9 3.3 2.9 4.8 0 1.5-1 3.3-2.9 4.8"/>',
search:'<circle cx="10.6" cy="10.6" r="6.4"/><path d="M15.4 15.4 21 21"/><path d="M8 10.6h5.2M10.6 8v5.2"/>',
note:'<rect x="5" y="3.6" width="14" height="17" rx="2"/><path d="M8.4 3.6v16.8"/><circle cx="8.4" cy="7.4" r="1" fill="currentColor" stroke="none"/><circle cx="8.4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="8.4" cy="16.6" r="1" fill="currentColor" stroke="none"/><path d="M11.6 8h4.8M11.6 12h4.8M11.6 16h3.4"/>',
timer:'<circle cx="12" cy="13.4" r="7.6"/><path d="M12 9.6v3.8l2.6 1.6"/><path d="M10 3.4h4"/><path d="M18.6 6.6 20.2 5"/>',
bulb:'<path d="M12 3.2a6 6 0 0 1 3.5 10.8c-.6.5-1 1.2-1 2.2H9.5c0-1-.4-1.7-1-2.2A6 6 0 0 1 12 3.2Z"/><path d="M10 19h4M10.8 21.2h2.4"/><path d="M12 1v1.2M4.6 5.2l.9.9M19.4 5.2l-.9.9M2.4 12H3.6M20.4 12h1.2"/>',
/* — رابط کاربری — */
clock:'<circle cx="12" cy="12" r="8.8"/><path d="M12 6.8V12l3.6 2.2"/>',
x:'<path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6"/>',
check:'<path d="M4.8 12.6 9.6 17.4 19.2 6.9"/>',
refresh:'<path d="M19.8 12a7.8 7.8 0 1 1-2.3-5.5"/><path d="M19.8 4.4v4.4h-4.4"/>',
play:'<path d="M8 5.4 18.6 12 8 18.6Z" fill="currentColor" stroke="none"/>',
pause:'<rect x="6.8" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/><rect x="13.6" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/>',
back:'<path d="M19.4 12H4.6"/><path d="M10.6 6 4.6 12l6 6"/>',
arrow:'<path d="M4.6 12h14.8"/><path d="M13.4 6l6 6-6 6"/>',
plus:'<path d="M12 5.2v13.6M5.2 12h13.6"/>',
trash:'<path d="M4 7h16"/><path d="M9.2 7V4.8h5.6V7"/><path d="m6.6 7 1 13.2h8.8L17.4 7"/><path d="M10 10.6v6.2M14 10.6v6.2"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0"/><path d="M12 17.8v3M9 20.8h6"/>',
globe:'<circle cx="12" cy="12" r="8.8"/><path d="M12 3.2c-2.8 2.6-2.8 15 0 17.6M12 3.2c2.8 2.6 2.8 15 0 17.6"/><path d="M3.4 12h17.2"/>',
calendar:'<rect x="3.6" y="5.2" width="16.8" height="15.2" rx="2.2"/><path d="M3.6 9.8h16.8M8.2 3v4M15.8 3v4"/><circle cx="8.4" cy="14" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.6" cy="14" r="1.1" fill="currentColor" stroke="none"/>',
gift:'<rect x="3.6" y="9.4" width="16.8" height="4.2" rx="1"/><path d="M5.2 13.6v6.2a1.4 1.4 0 0 0 1.4 1.4h10.8a1.4 1.4 0 0 0 1.4-1.4v-6.2"/><path d="M12 9.4v11.8"/><path d="M12 9.4c-1.9-3.7-4.4-4.2-4.4-2.6 0 1.4 2.2 2.6 4.4 2.6 2.2 0 4.4-1.2 4.4-2.6 0-1.6-2.5-1.1-4.4 2.6Z"/>',
warn:'<path d="M12 3.6 21.4 20H2.6Z"/><path d="M12 9.8v4.4"/><circle cx="12" cy="17.05" r="1.1" fill="currentColor" stroke="none"/>',
lock:'<rect x="5" y="10.6" width="14" height="9.8" rx="2.4"/><path d="M8.4 10.6V8.2a3.6 3.6 0 0 1 7.2 0v2.4"/><circle cx="12" cy="15.4" r="1.3" fill="currentColor" stroke="none"/>',
info:'<circle cx="12" cy="12" r="8.8"/><path d="M12 11v5.4"/><circle cx="12" cy="7.8" r="1.15" fill="currentColor" stroke="none"/>',
heart:'<path d="M12 20.2S4.4 15.4 4.4 10A4.2 4.2 0 0 1 12 7.2 4.2 4.2 0 0 1 19.6 10c0 5.4-7.6 10.2-7.6 10.2Z"/>',
shield:'<path d="M12 3.2 19.8 6v6.2c0 4.9-4 7.5-7.8 8.8-3.8-1.3-7.8-3.9-7.8-8.8V6Z"/><path d="m8.8 12.2 2.4 2.4 4.2-4.6"/>',
key:'<circle cx="8" cy="8" r="4.6"/><path d="m11.4 11.4 8.4 8.4"/><path d="m16.6 16.6 2.2-2.2M14.4 14.4l2.2-2.2"/>',
sun:'<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/>',
user:'<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.4c1.4-4 4.2-6 7.4-6s6 2 7.4 6"/>',
logout:'<path d="M14 4.6H6.6A1.6 1.6 0 0 0 5 6.2v11.6a1.6 1.6 0 0 0 1.6 1.6H14"/><path d="M10.4 12h9.4"/><path d="m17 9 3 3-3 3"/>',
gauge:'<path d="M4.4 17.4a8.6 8.6 0 1 1 15.2 0"/><path d="M12 13.6 16 9.2"/><circle cx="12" cy="14.4" r="1.3" fill="currentColor" stroke="none"/>',
quote:'<path d="M5.2 14.6c0-3 1.8-5.5 4.6-6.4l.8 1.7c-1.7.7-2.5 1.7-2.7 3.1h2.5v3.4H5.2Z" fill="currentColor" stroke="none"/><path d="M13.6 14.6c0-3 1.8-5.5 4.6-6.4l.8 1.7c-1.7.7-2.5 1.7-2.7 3.1H19v3.4h-5.4Z" fill="currentColor" stroke="none"/>',
cap:'<path d="M2.8 9.6 12 5.2l9.2 4.4L12 14Z"/><path d="M6.8 11.6V16c0 1.6 2.4 3 5.2 3s5.2-1.4 5.2-3v-4.4"/><path d="M19.6 10.6v5.2"/><circle cx="19.6" cy="16.8" r="1.2" fill="currentColor" stroke="none"/>',
pin:'<path d="M12 21.2s-6.6-6.2-6.6-11.1a6.6 6.6 0 0 1 13.2 0C18.6 15 12 21.2 12 21.2Z"/><circle cx="12" cy="10" r="2.4"/>',
eye:'<path d="M2.6 12S6.2 5.6 12 5.6 21.4 12 21.4 12 17.8 18.4 12 18.4 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.8"/>',
crown:'<path d="M4.2 17.6 3 7.4l5 4L12 5l4 6.4 5-4-1.2 10.2Z"/><path d="M4.8 20.4h14.4"/>',
coin:'<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="6"/><path d="M12 8.8l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z" fill="currentColor" stroke="none"/>',
flask:'<path d="M9.2 3.4h5.6M10.2 3.4v5.2L5.6 17a2 2 0 0 0 1.8 3h9.2a2 2 0 0 0 1.8-3l-4.6-8.4V3.4"/><path d="M7.8 14.4h8.4"/><circle cx="11" cy="17.4" r=".9" fill="currentColor" stroke="none"/><circle cx="14.2" cy="18.8" r=".7" fill="currentColor" stroke="none"/>',
gate:'<path d="M4 20.4V8.6C4 5.5 7.6 3.4 12 3.4s8 2.1 8 5.2v11.8"/><path d="M4 12.6h16M12 3.4v17"/><path d="M4 20.4h16"/>',
  home:"<path d='M4 11 12 4l8 7'/><path d='M6 10v9h12v-9'/><path d='M10 19v-5h4v5'/>",
  door:"<rect x='6' y='3' width='12' height='18' rx='1.5'/><circle cx='14.6' cy='12' r='1' fill='currentColor' stroke='none'/>",
  gear:"<circle cx='12' cy='12' r='3.2'/><path d='M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1'/>",
  palette:"<path d='M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7z'/><circle cx='7.5' cy='11' r='1.1' fill='currentColor' stroke='none'/><circle cx='10.5' cy='7.5' r='1.1' fill='currentColor' stroke='none'/><circle cx='15' cy='7.5' r='1.1' fill='currentColor' stroke='none'/>",
  plane:"<path d='M10.5 3.5 13 3l1 6.5 6.5 2v2l-6.5.7L13 21l-2 .5-.5-6-6.5-1.7v-2L10.5 9z'/>",
  menu:"<path d='M4 7h16M4 12h16M4 17h16'/>",
  cards:"<rect x='3.5' y='6' width='10' height='14' rx='2'/><path d='M8 4h9.5a2 2 0 0 1 2 2V16'/><path d='M6.5 10.5h4M6.5 13.5h4M6.5 16.5h2'/>",
  shuffle:"<path d='M3 7h3.5c5 0 6 10 11 10H21'/><path d='M18 14l3 3-3 3'/><path d='M3 17h3.5c2.2 0 3.6-1.9 4.8-4'/><path d='M14 7h4'/><path d='M18 4l3 3-3 3'/>"
,
  rain:"<path d='M7.5 15.5a4 4 0 1 1 .7-7.95A5 5 0 0 1 17 8.5a3.5 3.5 0 0 1 .6 7z'/><path d='M8.5 18.5 7.5 21M12 18.5 11 21M15.5 18.5 14.5 21'/>",
  angry:"<circle cx='12' cy='12' r='9'/><path d='M7.6 9.6 10.6 11M16.4 9.6 13.4 11'/><path d='M8 16.8c1.1-1.5 2.4-2.2 4-2.2s2.9.7 4 2.2'/>",
  pizza:"<path d='M12 3.5 20.7 18.8a1 1 0 0 1-.9 1.5H4.2a1 1 0 0 1-.9-1.5z'/><path d='M6.5 14.5h11'/><circle cx='12' cy='9.5' r='1' fill='currentColor' stroke='none'/><circle cx='9.5' cy='17' r='1' fill='currentColor' stroke='none'/><circle cx='14.5' cy='17' r='1' fill='currentColor' stroke='none'/>",
  cat:"<path d='M5.5 10.5 5 5l4.6 2.8M18.5 10.5 19 5l-4.6 2.8'/><path d='M12 20a7 7 0 1 0 0-14 7 7 0 0 0 0 14z'/><path d='M9.5 12.5h.01M14.5 12.5h.01' stroke-width='2.4'/><path d='M12 14.5v1M4 13.5h3M17 13.5h3M4.5 16h2.5M17 16h2.5'/>",
  run:"<circle cx='14.5' cy='4.5' r='2'/><path d='M13 8.5 9.5 11.5l2.5 3-1.5 5.5M13 8.5l3.5 2 1.5 4M9.5 11.5 5.5 12.5'/>",
  snow:"<path d='M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6'/><path d='M12 5.5 9.8 3.8M12 5.5l2.2-1.7M12 18.5l-2.2 1.7M12 18.5l2.2 1.7M5.9 8.7 5.5 6M5.9 8.7 3.4 9.6M18.1 15.3l.4 2.7M18.1 15.3l2.5.9M5.9 15.3 3.4 14.4M5.9 15.3l-.4 2.7M18.1 8.7l2.5-.9M18.1 8.7l-.4-2.7'/>",
  tree:"<path d='M12 3 6.5 11H9L5 17h14l-4-6h2.5z'/><path d='M12 17v4'/>",
  bag:"<path d='M6 8h12l-1.1 12.2a1 1 0 0 1-1 .8H8.1a1 1 0 0 1-1-.8z'/><path d='M9 8V6.5a3 3 0 0 1 6 0V8'/>",
  duo:"<circle cx='9' cy='8.5' r='3.2'/><circle cx='16.5' cy='9.5' r='2.6'/><path d='M3 19.5a6 6 0 0 1 12 0M15 19.5a5 5 0 0 1 6.3-4.8'/>",
  food:"<circle cx='12' cy='12' r='7'/><circle cx='12' cy='12' r='3.2'/><path d='M4 4v4.5a1.8 1.8 0 0 0 1.8 1.8M20 4c-1.6 1-2.4 2.8-2.4 5s.8 3.4 2.4 3.4V20'/>",
  case:"<rect x='3.5' y='7.5' width='17' height='12.5' rx='2'/><path d='M9 7.5V6.2A2.2 2.2 0 0 1 11.2 4h1.6A2.2 2.2 0 0 1 15 6.2v1.3M3.5 13.5h17'/>",
  mail:"<rect x='3.5' y='5.5' width='17' height='13' rx='2'/><path d='m4.5 7.5 7.5 6 7.5-6'/>",
  music:"<path d='M9 17.5V6l10-2v11.5'/><circle cx='6.5' cy='17.5' r='2.5'/><circle cx='16.5' cy='15.5' r='2.5'/>",
  scale:"<path d='M12 4.5v15M7.5 19.5h9M12 6.5 5 8.5M12 6.5l7 2'/><path d='M2.5 14a3.5 3.5 0 0 0 5 0zM16.5 14a3.5 3.5 0 0 0 5 0z'/><circle cx='12' cy='4.5' r='1.2' fill='currentColor' stroke='none'/>",
  link:"<path d='M10 14a4.2 4.2 0 0 0 6 0l3-3a4.24 4.24 0 1 0-6-6l-1.5 1.5'/><path d='M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.24 4.24 0 1 0 6 6l1.5-1.5'/>"

};

function ico(name, size=20, cls=""){
  const body = ICONS[name] || ICONS.info;
  return `<svg class="ico${cls ? " "+cls : ""}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.22em;flex:none">${body}</svg>`;
}


/* ================= E FA DATA ================= */

const DATA = {};

/* ---------- تعیین سطح ---------- */
DATA.placement = [
  {
    "lv": "A0",
    "w": 1,
    "q": "Hello! My name ___ Sara.",
    "o": [
      "am",
      "are",
      "is",
      "be",
      "were",
      "being",
      "has",
      "do"
    ],
    "a": 2
  },
  {
    "lv": "A0",
    "w": 1,
    "q": "I ___ a student at this school.",
    "o": [
      "is",
      "are",
      "am",
      "be",
      "was been",
      "does",
      "has",
      "were"
    ],
    "a": 2
  },
  {
    "lv": "A1",
    "w": 1,
    "q": "She has ___ umbrella in her bag.",
    "o": [
      "a",
      "an",
      "the",
      "two",
      "some",
      "any",
      "many",
      "few"
    ],
    "a": 1
  },
  {
    "lv": "A1",
    "w": 1,
    "q": "___ do you live? — In Tehran.",
    "o": [
      "What",
      "Who",
      "When",
      "Where",
      "Why",
      "Which",
      "Whose",
      "How many"
    ],
    "a": 3
  },
  {
    "lv": "A1",
    "w": 1,
    "q": "They ___ football every Friday afternoon.",
    "o": [
      "plays",
      "playing",
      "to play",
      "played",
      "play",
      "is playing",
      "was play",
      "has played"
    ],
    "a": 4
  },
  {
    "lv": "A1",
    "w": 1,
    "q": "There ___ three books on the desk.",
    "o": [
      "is",
      "am",
      "be",
      "are",
      "was",
      "has",
      "have",
      "does"
    ],
    "a": 3
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "He usually ___ to work by bus, but today he walked.",
    "o": [
      "go",
      "going",
      "gone",
      "goes",
      "is go",
      "went",
      "will goes",
      "to go"
    ],
    "a": 3
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "We ___ a great movie at the cinema last night.",
    "o": [
      "see",
      "sees",
      "seeing",
      "seen",
      "saw",
      "have saw",
      "are seeing",
      "will see"
    ],
    "a": 4
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "I have lived in this city ___ 2019.",
    "o": [
      "for",
      "from",
      "at",
      "during",
      "by",
      "since",
      "until",
      "ago"
    ],
    "a": 5
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "If it rains tomorrow, we ___ at home and read.",
    "o": [
      "stayed",
      "staying",
      "would stay",
      "will stay",
      "are stayed",
      "had stayed",
      "stays",
      "have stay"
    ],
    "a": 3
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "This suitcase is ___ than the one I bought last year.",
    "o": [
      "heavy",
      "heaviest",
      "more heavy",
      "most heavy",
      "as heavy",
      "heavier",
      "too heavy",
      "heavyer"
    ],
    "a": 5
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "Excuse me, how ___ sugar do we need for the cake?",
    "o": [
      "many",
      "few",
      "several",
      "much",
      "a lot",
      "number",
      "lot",
      "plenty"
    ],
    "a": 3
  },
  {
    "lv": "A2",
    "w": 2,
    "q": "You ___ wear a seatbelt when driving; it is the law.",
    "o": [
      "can't",
      "might",
      "must",
      "needn't",
      "wouldn't",
      "could",
      "shouldn't",
      "used to"
    ],
    "a": 2
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "The novel ___ by a young author in 2021.",
    "o": [
      "wrote",
      "was written",
      "is writing",
      "has wrote",
      "writes",
      "will write",
      "had write",
      "was wrote"
    ],
    "a": 1
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "I wish I ___ more free time to practice speaking English.",
    "o": [
      "have",
      "will have",
      "am having",
      "had",
      "would have had",
      "has",
      "having",
      "to have"
    ],
    "a": 3
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "Despite ___ very hard for months, he failed the final exam.",
    "o": [
      "work",
      "worked",
      "works",
      "to work",
      "working",
      "was working",
      "had worked",
      "be working"
    ],
    "a": 4
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "By the time we arrived at the station, the train ___.",
    "o": [
      "already leaves",
      "has already left",
      "was already leave",
      "had already left",
      "already left",
      "would leave",
      "is leaving",
      "will have left"
    ],
    "a": 3
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "She asked me where ___ the previous summer.",
    "o": [
      "did I go",
      "have I gone",
      "I had gone",
      "was I going",
      "I go",
      "will I go",
      "had I gone",
      "do I go"
    ],
    "a": 2
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "We are really looking forward ___ you at the conference next week.",
    "o": [
      "to see",
      "seeing",
      "see",
      "to seeing",
      "saw",
      "have seen",
      "for seeing",
      "at seeing"
    ],
    "a": 3
  },
  {
    "lv": "B1",
    "w": 3,
    "q": "I used to ___ in a small village before moving to the capital.",
    "o": [
      "living",
      "lived",
      "lives",
      "live",
      "was living",
      "be live",
      "have live",
      "to live"
    ],
    "a": 3
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "Not only ___ late for the briefing, but he also forgot the slides.",
    "o": [
      "he was",
      "was he",
      "he were",
      "did he",
      "had he",
      "he had",
      "were he",
      "is he"
    ],
    "a": 1
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "The bridge, ___ was built over a century ago, still carries heavy traffic.",
    "o": [
      "that",
      "what",
      "who",
      "whom",
      "whose",
      "which",
      "where",
      "when"
    ],
    "a": 5
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "You had better ___ the manager before making any changes to the schedule.",
    "o": [
      "to consult",
      "consulting",
      "consulted",
      "consult",
      "have consulted",
      "to be consulted",
      "consults",
      "be consult"
    ],
    "a": 3
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "I'd rather you ___ anyone about our expansion plans until Friday.",
    "o": [
      "don't tell",
      "won't tell",
      "haven't told",
      "didn't tell",
      "not telling",
      "wouldn't tell",
      "aren't telling",
      "not to tell"
    ],
    "a": 3
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "The flight was delayed ___ dense fog covering the entire runway.",
    "o": [
      "because",
      "although",
      "despite of",
      "in spite",
      "owing to",
      "whereas",
      "even though",
      "unless"
    ],
    "a": 4
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "She must ___ all night; look how exhausted she seems this morning.",
    "o": [
      "work",
      "be worked",
      "have been working",
      "worked",
      "to work",
      "have work",
      "working",
      "been working"
    ],
    "a": 2
  },
  {
    "lv": "B2",
    "w": 4,
    "q": "We need to ___ a realistic solution before the client deadline arrives.",
    "o": [
      "come up with",
      "put up with",
      "look down on",
      "run out of",
      "get away with",
      "catch up on",
      "make up for",
      "fall back on"
    ],
    "a": 0
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "Had we known the full extent of the crisis, we ___ differently.",
    "o": [
      "would act",
      "will act",
      "acted",
      "had acted",
      "would have acted",
      "were acting",
      "have acted",
      "act"
    ],
    "a": 4
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "The experimental findings are broadly consistent ___ earlier clinical studies.",
    "o": [
      "to",
      "of",
      "from",
      "with",
      "against",
      "upon",
      "into",
      "about"
    ],
    "a": 3
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "Scarcely ___ the office when the emergency alarm went off.",
    "o": [
      "she had left",
      "had she left",
      "did she left",
      "she left",
      "was she leaving",
      "has she left",
      "she has left",
      "left she"
    ],
    "a": 1
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "The committee's proposal was rejected on the ___ that it lacked funding.",
    "o": [
      "reasons",
      "causes",
      "grounds",
      "motives",
      "purposes",
      "factors",
      "claims",
      "origins"
    ],
    "a": 2
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "___ the weather forecast, the mountaineering team set off at dawn.",
    "o": [
      "Irrespective",
      "Notwithstanding",
      "Regardless",
      "Albeit",
      "Contrary",
      "Even so",
      "Whereas",
      "Nevertheless"
    ],
    "a": 1
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "It is imperative that every applicant ___ all supporting documents by Friday.",
    "o": [
      "submits",
      "submitted",
      "will submit",
      "submit",
      "is submitting",
      "has submitted",
      "would submit",
      "to submit"
    ],
    "a": 3
  },
  {
    "lv": "C1",
    "w": 5,
    "q": "Her nuanced argument ___ a lively debate among the panel members.",
    "o": [
      "sparked",
      "extinguished",
      "concealed",
      "deferred",
      "averted",
      "withheld",
      "refrained",
      "subsided"
    ],
    "a": 0
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "Little ___ that a single line of code would reshape the entire industry.",
    "o": [
      "anyone knew",
      "did anyone know",
      "knows anyone",
      "did anyone knew",
      "had anyone knew",
      "was anyone know",
      "anyone had known",
      "does anyone knew"
    ],
    "a": 1
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "Not until the audit was published ___ of the systemic flaw in the model.",
    "o": [
      "they became aware",
      "were they aware",
      "did they become aware",
      "aware they became",
      "had they aware",
      "they had become aware",
      "became they aware",
      "they were being aware"
    ],
    "a": 2
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "The new policy, ___ to take effect in March, has drawn sharp scrutiny from economists.",
    "o": [
      "due",
      "owing",
      "bound",
      "set",
      "likely",
      "apt",
      "liable",
      "prone"
    ],
    "a": 3
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "Were the board ___ the merger, several regional offices would be consolidated.",
    "o": [
      "approving",
      "approved",
      "to approve",
      "have approved",
      "approve",
      "being approved",
      "to be approved",
      "would approve"
    ],
    "a": 2
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "Far from ___ the dispute, the spokesperson's remarks only exacerbated tensions.",
    "o": [
      "allay",
      "allayed",
      "to allay",
      "allaying",
      "having allay",
      "be allaying",
      "been allayed",
      "to have allayed"
    ],
    "a": 3
  },
  {
    "lv": "C2",
    "w": 6,
    "q": "The diplomat's ___ phrasing allowed both sides to claim victory without losing face.",
    "o": [
      "ambiguous",
      "equivocal",
      "tactless",
      "blunt",
      "dogmatic",
      "belligerent",
      "strident",
      "pedantic"
    ],
    "a": 1
  }
];

DATA.levelNames = {
  A0:"صفر تا شروع", A1:"مبتدی", A2:"پایین‌متوسط", B1:"متوسط", B2:"فوق‌متوسط", C1:"پیشرفته", C2:"فراپیشرفته"
};
DATA.levelNamesEn = {
  A0:"Absolute beginner", A1:"Beginner", A2:"Elementary", B1:"Intermediate", B2:"Upper-intermediate", C1:"Advanced", C2:"Proficient"
};
DATA.levelName = function(lv){
  return contentLang()==="en" ? (DATA.levelNamesEn[lv]||lv) : (DATA.levelNames[lv]||lv);
};
DATA.levelColors = { A0:"#10b981", A1:"#22c55e", A2:"#a3e635", B1:"#fbbf24", B2:"#fb923c", C1:"#f43f5e", C2:"#a855f7" };

/* ---------- ترم‌های اختصاصی ایفا ---------- */
DATA.terms = [
  { id:1, name:"Beginning", no:"یک",    icon:"sprout",   g:1, levels:"A0–A1", desc:"نخستین گام: سلام، معرفی و پرکاربردترین جمله‌های روزمرهٔ انگلیسی." },
  { id:2, name:"Seed",      no:"دو",    icon:"tree",     g:1, levels:"A1",     desc:"واژه‌ها و جمله‌های پایه برای شروع مطمئن؛ اولین گفت‌وگوهای روزمره." },
  { id:3, name:"Flow",      no:"سه",    icon:"wave",     g:1, levels:"A1–A2", desc:"زندگی روزمره، خرید، سفر و رستوران؛ جمله‌ها روان و روان‌تر می‌شوند." },
  { id:4, name:"Dawn",      no:"چهار",  icon:"sun",      g:1, levels:"A2",     desc:"روایت روزمره، قرارها و توصیف محیط با جمله‌های ساده و کامل." },
  { id:5, name:"Bloom",     no:"پنج",   icon:"blossom",  g:2, levels:"B1",     desc:"گذشته، شرطی، اصطلاحات و نگارش؛ از ترجمه به تفکر انگلیسی می‌رسید." },
  { id:6, name:"Trail",     no:"شش",    icon:"pin",      g:2, levels:"B1",     desc:"گفت‌وگوی طولانی‌تر، بیان نظر و روایت تجربه‌ها با اطمینان بیشتر." },
  { id:7, name:"Peak",      no:"هفت",   icon:"mountain", g:2, levels:"B2",     desc:"ساختارهای پیشرفته، بحث مودبانه و واژگان آکادمیک برای تسلط." },
  { id:8, name:"Ridge",     no:"هشت",   icon:"gem",      g:2, levels:"B2",     desc:"بحث و استدلال مودبانه، درک نکات ظریف و واژگان تخصصی‌تر." },
  { id:9, name:"Glow",      no:"نه",    icon:"glow",     g:3, levels:"C1",     desc:"نگارش استدلالی، واژگان تحلیلی و درک سخنرانی آکادمیک؛ مثل دانشجوی بین‌المللی." },
  { id:10,name:"Star",      no:"ده",    icon:"star",     g:3, levels:"C1",     desc:"مکالمهٔ کاری، مذاکره، رزومه و ارائه؛ آمادگی کامل برای بازار کار بین‌المللی." },
  { id:11,name:"Aurora",    no:"یازده", icon:"palette",  g:3, levels:"C1",     desc:"درک سخنرانی‌های سریع، بازنویسی حرفه‌ای و سبک نوشتاری شخصی." },
  { id:12,name:"Nova",      no:"دوازده",icon:"flame",    g:3, levels:"C1",     desc:"تحلیل متون پیچیده، ارائهٔ سازمان‌یافته و تسلط بر لحن‌های رسمی." },
  { id:13,name:"Sky",       no:"سیزده", icon:"galaxy",   g:4, levels:"C2",     desc:"لحن‌های ظریف، کنایه و بحث موشکافانه؛ طبیعی حرف بزنید و موشکافی کنید." },
  { id:14,name:"Moonlight", no:"چهارده",icon:"moon",     g:4, levels:"C2",     desc:"طنز، ادبیات و تحلیل فرهنگی؛ از فراتر از کلمات بخوانید و بنویسید." },
  { id:15,name:"Horizon",   no:"پانزده",icon:"compass",  g:4, levels:"C2",     desc:"آمادگی آزمون‌های بین‌المللی آیلتس و تافل؛ تکنیک‌های نمرهٔ بالا." },
  { id:16,name:"Galaxy",    no:"شانزده",icon:"rocket",   g:4, levels:"C2",     desc:"حرفه‌ای‌گری نهایی: ایمیل سازمانی، تلفظ حرفه‌ای و پروژه‌های واقعی." }
];
DATA.termOf = function(lv){ return lv==="A0"?1 : lv==="A1"?1 : lv==="A2"?3 : lv==="B1"?5 : lv==="B2"?7 : lv==="C1"?9 : lv==="C2"?13 : 1 };
DATA.termGroups = [
  { id:1, fa:"مقدماتی",   en:"Beginner",     icon:"sprout" },
  { id:2, fa:"متوسط",     en:"Intermediate", icon:"wave" },
  { id:3, fa:"پیشرفته",   en:"Advanced",     icon:"mountain" },
  { id:4, fa:"تخصصی",     en:"Proficiency",  icon:"rocket" }
];
DATA.groupOfTerm = function(tid){ const t=DATA.terms.find(function(x){return x.id===+tid}); return t&&t.g?t.g:1; };
DATA.lessonTerm = function(l){ return l.term || DATA.termOf(l.level) };
function faNum(n){ return String(n).replace(/[0-9]/g, d=>"۰۱۲۳۴۵۶۷۸۹"[d]) }
function ipaToFa(ipa){
  if(!ipa) return "";
  const raw = String(ipa).replace(/[\/ˈˌ.]/g, "").trim();
  if(!raw) return "";
  const SEQ = [
    ["tʃ","چ","چ"],["dʒ","ج","ج"],["ŋɡ","نگ","نگ"],
    ["eɪ","اِی","ِی"],["aɪ","آی","ای"],["ɔɪ","اوی","وی"],["aʊ","آو","او"],
    ["oʊ","او","و"],["əʊ","او","و"],["iː","ای","ی"],["uː","او","و"],
    ["ɑː","آ","ا"],["ɔː","او","و"],["ɜː","اِ","ِ"],["ɪə","ایِ","یِ"],["eə","اِ","ِ"],["ʊə","اوِ","وِ"]
  ];
  const S = {
    "æ":["اَ","َ"],"ɑ":["آ","ا"],"a":["آ","ا"],"ʌ":["آ","ا"],"ɔ":["او","و"],"o":["او","و"],
    "e":["اِ","ِ"],"ə":["اِ","ِ"],"ɜ":["اِ","ِ"],"ɪ":["ای","ی"],"i":["ای","ی"],"ʊ":["او","و"],"u":["او","و"],
    "p":["پ","پ"],"b":["ب","ب"],"t":["ت","ت"],"d":["د","د"],"k":["ک","ک"],"ɡ":["گ","گ"],"g":["گ","گ"],
    "f":["ف","ف"],"v":["و","و"],"θ":["ث","ث"],"ð":["ذ","ذ"],"s":["س","س"],"z":["ز","ز"],
    "ʃ":["ش","ش"],"ʒ":["ژ","ژ"],"h":["ه","ه"],"m":["م","م"],"n":["ن","ن"],"ŋ":["نگ","نگ"],
    "l":["ل","ل"],"r":["ر","ر"],"j":["ی","ی"],"w":["و","و"]
  };
  const V = new Set(["æ","ɑ","a","ʌ","ɔ","o","e","ə","ɜ","ɪ","i","ʊ","u"]);
  return raw.split(/\s+/).map(w=>{
    let out="", i=0;
    while(i<w.length){
      const st=(i===0);
      let hit=false;
      for(const [k,ini,med] of SEQ){
        if(w.startsWith(k,i)){ out+=st?ini:med; i+=k.length; hit=true; break; }
      }
      if(hit) continue;
      const ch=w[i];
      if(ch==="ː"){ i++; continue; }
      const e=S[ch];
      if(e){
        if(ch==="ə" && i===w.length-1) out+="ا";
        else if(ch==="l" && i===w.length-1 && i>0 && !V.has(w[i-1]) && w[i-1]!=="ː" && w[i-1]!=="r") out+="ِل";
        else out+=st?e[0]:e[1];
      }
      i++;
    }
    return out.replace(/[َِ]{2,}/g, m=>m[0]).replace(/[َِ]$/g, "");
  }).join(" ");
}

/* ---------- دسته‌بندی درس‌ها ---------- */
DATA.cats = [
  { id:"grammar",  name:"گرامر", nameEn:"Grammar",     icon:"puzzle", desc:"از فعل‌های ساده تا جملات پیچیده، قدم‌به‌قدم" },
  { id:"vocab",    name:"واژگان", nameEn:"Vocabulary",     icon:"book", desc:"کلمات کاربردی با تمرین‌های تکرار فاصله‌دار" },
  { id:"speaking", name:"مکالمه", nameEn:"Speaking",     icon:"chat", desc:"گفت‌وگوی واقعی در موقعیت‌های روزمره" },
  { id:"listening",name:"شنیداری", nameEn:"Listening",    icon:"headphones", desc:"تقویت گوش با گفت‌وگو و اخبار ساده" },
  { id:"writing",  name:"نوشتن", nameEn:"Writing",      icon:"pen", desc:"ایمیل، پاراگراف و نگارش حرفه‌ای" },
  { id:"idioms",   name:"اصطلاحات", nameEn:"Idioms",   icon:"mask", desc:"عبارات طبیعی که بومی‌ها استفاده می‌کنند" },
  { id:"pron",     name:"تلفظ", nameEn:"Pronunciation",       icon:"speaker", desc:"حروف، صداها، استرس و ریتم گفتار انگلیسی" }
];

/* ---------- درس‌نامه‌ها ---------- */
function L(id, cat, level, title, min, xp, theory, examples, quiz, summary, term){
  return { id, cat, level, title, min, xp, term,
    steps:[
      { t:"theory",  title:"توضیح درس", body:theory },
      { t:"examples",title:"مثال‌ها",   items:examples },
      { t:"quiz",    title:"تمرین",     qs:quiz },
      { t:"end",     title:"جمع‌بندی",  body:summary }
    ]};
}

DATA.lessons = [
L("g1","grammar","A1","زمان حال ساده (Present Simple)",12,30,
`<p>زمان <b class="en">Present Simple</b> برای کارهایی استفاده می‌شود که <b>همیشه</b>، <b>معمولاً</b> یا <b>در برنامهٔ مشخص</b> انجام می‌شوند.</p>
<h4>شکل مثبت</h4><p class="en-box">I / You / We / They + verb &nbsp;|&nbsp; He / She / It + verb<b>s</b></p>
<h4>نشانه‌ها</h4><p><span class="chip en">always</span> <span class="chip en">usually</span> <span class="chip en">every day</span> <span class="chip en">often</span> <span class="chip en">never</span></p>
<h4>قواعد اضافه شدن <i>s</i></h4>
<ul><li>معمولاً: <span class="en">play → plays</span></li><li>به <span class="en">ss, sh, ch, x, o</span> می‌آید: <span class="en">watch → watches</span></li><li>حرفِ <span class="en">y</span> بعد از حرف بی‌صدا: <span class="en">study → studies</span></li></ul>`,
[{en:"She works at a hospital.",fa:"او در بیمارستان کار می‌کند."},
 {en:"We don't drink coffee at night.",fa:"ما شب‌ها قهوه نمی‌نوشیم."},
 {en:"Does he play the guitar?",fa:"آیا او گیتار می‌نوازد؟"}],
[{q:"My sister ___ English every evening.",o:["study","studies","studying","study's"],a:1},
 {q:"They ___ TV on weekdays.",o:["doesn't watch","not watch","don't watch","aren't watch"],a:2},
 {q:"___ you like ice cream?",o:["Do","Does","Is","Are"],a:0}],
`<p>حال ساده برای <b>عادت‌ها و واقعیت‌ها</b> است. با فاعل‌های <span class="en">he/she/it</span> به فعل <b>s</b> می‌گیرد و در منفی و سوال از <span class="en">do/does</span> کمک می‌گیریم. ${ico("check",18)}</p>`),

L("g2","grammar","A2","حال استمراری (Present Continuous)",13,35,
`<p>برای کارهایی که <b>الان، همین لحظه</b> یا <b>در این دورهٔ زمانی</b> در جریان است استفاده می‌شود.</p>
<h4>شکل</h4><p class="en-box">Subject + am / is / are + verb<b>ing</b></p>
<h4>نشانه‌ها</h4><p><span class="chip en">now</span> <span class="chip en">at the moment</span> <span class="chip en">look!</span> <span class="chip en">Listen!</span> <span class="chip en">today</span></p>
<h4>حالت‌های استثنا</h4><p>بعضی فعل‌ها حالت استمراری ندارند: <span class="en">know, like, want, need, believe</span>.</p>`,
[{en:"I'm studying for my exam right now.",fa:"الان دارم برای امتحانم درس می‌خونم."},
 {en:"It's raining heavily outside.",fa:"بیرون شدیداً بارون می‌باره."},
 {en:"Are they waiting for us?",fa:"آیا اون‌ها منتظر ما هستن؟"}],
[{q:"Look! The baby ___ .",o:["cries","is crying","cry","cried"],a:1},
 {q:"I ___ what you mean.",o:["understanding","am understanding","understand","understands"],a:2},
 {q:"We ___ dinner at the moment.",o:["are having","is having","have","has"],a:0}],
`<p>حال استمراری = <b>الان اتفاق می‌افتد</b>. فعل با <span class="en">am/is/are + ing</span> و افعال حسی معمولاً حالت ساده دارند. ${ico("target",18)}</p>`),

L("g3","grammar","B1","حال کامل در برابر گذشته ساده",18,45,
`<p><b class="en">Present Perfect</b> تجربه یا نتیجهٔ گذشته را به <b>حال</b> وصل می‌کند؛ <b class="en">Past Simple</b> رویدادی تمام‌شده با <b>زمان مشخص</b> را می‌گوید.</p>
<h4>شکل</h4><p class="en-box">have / has + past participle &nbsp;vs&nbsp; verb<b>ed / irregular</b> + زمان گذشته</p>
<h4>کلید تشخیص</h4>
<ul><li><span class="en">I have visited Paris.</span> → تا امروز تجربه‌ام هست (زمان مشخص نیست)</li><li><span class="en">I visited Paris in 2019.</span> → در ۲۰۱۹، تمام شد</li><li><span class="en">ever / never / already / just / yet</span> → معمولاً حال کامل</li><li><span class="en">yesterday / last week / ago</span> → گذشته ساده</li></ul>`,
[{en:"She has finished her homework already.",fa:"او قبلاً تکالیفش را تمام کرده (الان نتیجه مهم است)."},
 {en:"They went to Italy last summer.",fa:"تابستان گذشته به ایتالیا رفتند (تمام شد)."},
 {en:"Have you ever eaten sushi?",fa:"تا به حال سوشی خوردی؟"}],
[{q:"I ___ him three years ago.",o:["have met","met","meet","was meeting"],a:1},
 {q:"___ you ever ___ to Japan?",o:["Did / go","Have / been","Has / gone","Do / go"],a:1},
 {q:"He is not here; he ___ to the shop.",o:["has gone","went yesterday","gone","has been going"],a:0}],
`<p>زمان مشخص گذشته ← <b>گذشته ساده</b>. نتیجه/تجربهٔ نامشخص تا حال ← <b>حال کامل</b>. ${ico("timer",18)}</p>`),

L("g4","grammar","B1","شرطی نوع دوم (Second Conditional)",15,40,
`<p>برای <b>فرض‌های غیر واقعی در حال</b> و نتیجهٔ نامحتملش استفاده می‌شود.</p>
<h4>شکل</h4><p class="en-box">If + past simple, would + base verb</p>
<p>حتی با فاعل سوم شخص هم فعل شرطی <b>ساده</b> می‌ماند: <span class="en">If I were you…</span></p>
<h4>کاربردها</h4><ul><li>توصیه: <span class="en">If I were you, I'd take the job.</span></li><li>آیندهٔ نامحتمل: <span class="en">If she studied more, she'd pass.</span></li></ul>`,
[{en:"If I won the lottery, I would travel the world.",fa:"اگر بخت‌آزمایی را ببرم، دنیا را سفر می‌کنم (ولی بعید است)."},
 {en:"What would you do if you were rich?",fa:"اگر ثروتمند بودی چه می‌کردی؟"},
 {en:"If it rained, we would stay home.",fa:"اگر باران می‌بارد، خانه می‌ماندیم."}],
[{q:"If I ___ you, I would apologize.",o:["am","was","were","be"],a:2},
 {q:"She would travel more if she ___ time.",o:["has","have","had","will have"],a:2},
 {q:"If it ___ tomorrow, we will cancel the picnic.",o:["rains","rained","would rain","has rained"],a:0}],
`<p>شرطی نوع دوم = <b>حال/آیندهٔ فرضی و غیر واقعی</b>. ترکیب کلیدی: <span class="en">If + past, would + verb</span>. ${ico("glow",18)}</p>`),

L("v1","vocab","A1","۲۰ کلمهٔ ضروری برای شروع",10,25,
`<p>این کلمات پرتکرارترین واژه‌های مکالمات روزمره‌اند. هر کدام را در یک جملهٔ خودتان به‌کار ببرید.</p>
<h4>دسته‌ها</h4>
<ul><li><b>افراد:</b> <span class="en">family, friend, neighbor, teacher</span></li><li><b>مکان‌ها:</b> <span class="en">home, school, market, station</span></li><li><b>چیزها:</b> <span class="en">phone, water, money, key</span></li><li><b>افعال پایه:</b> <span class="en">go, come, eat, drink, want, need</span></li></ul>
<h4>نکتهٔ طلایی</h4><p>کلمه را <b>تنها</b> حفظ نکنید؛ همیشه آن را در یک عبارت کوتاه یاد بگیرید.</p>`,
[{en:"I need some water.",fa:"به آب نیاز دارم."},
 {en:"My friend lives near the station.",fa:"دوستم نزدیک ایستگاه زندگی می‌کند."},
 {en:"Do you have the key?",fa:"کلید را داری؟"}],
[{q:"I want to ___ my family.",o:["see","look","watch","see at"],a:0},
 {q:"How much ___ do you need?",o:["money","monies","moneys","the money"],a:0},
 {q:"Let's ___ to the market.",o:["going","go","to going","gone"],a:1}],
`<p>۲۰ کلمهٔ پایه را با <b>جمله‌سازی</b> تثبیت کنید؛ تکرار روزانهٔ ۵ دقیقه‌ای معجزه می‌کند. ${ico("key",18)}</p>`),

L("v2","vocab","A2","کلمات کاربردی خرید و بازار",12,30,
`<p>برای خرید در فروشگاه یا بازار به این واژه‌ها نیاز دارید:</p>
<h4>عبارت‌های کلیدی</h4>
<ul><li><span class="en">How much is it?</span> → چند است؟</li><li><span class="en">Can I try this on?</span> → می‌تونم این رو پرو کنم؟</li><li><span class="en">Do you have a bigger size?</span> → سایز بزرگ‌تر دارید؟</li><li><span class="en">It's too expensive. / Can you give a discount?</span></li><li><span class="en">I'm just looking, thanks.</span> → فقط دارم نگاه می‌کنم.</li></ul>
<h4>واژه‌ها</h4><p><span class="chip en">receipt</span> <span class="chip en">refund</span> <span class="chip en">sale</span> <span class="chip en">cash / card</span> <span class="chip en">change</span></p>`,
[{en:"Excuse me, how much is this jacket?",fa:"ببخشید، این کت چنده؟"},
 {en:"I'd like to pay by card.",fa:"می‌خوام با کارت پرداخت کنم."},
 {en:"This shirt is on sale today.",fa:"این پیراهن امروز حراجیه."}],
[{q:"The total is $45. Here is your ___.",o:["sale","receipt","discount","size"],a:1},
 {q:"___! The shoes are only $20.",o:["Refund","Sale","Receipt","Cash"],a:1},
 {q:"Can I ___ this dress on?",o:["try","wear","put","take"],a:0}],
`<p>در خرید مودبانه از <span class="en">I'd like…</span> و <span class="en">Could you…?</span> استفاده کنید. ${ico("bag",18)}</p>`),

L("v3","vocab","B1","فعل‌های عبارتی پرکاربرد (Phrasal Verbs)",18,45,
`<p>فعل + حرف اضافه = معنای جدید. پرتکرارترین‌ها:</p>
<ul>
<li><b class="en">look for</b> → دنبال چیزی گشتن &nbsp;• <b class="en">look after</b> → نگهداری کردن</li>
<li><b class="en">give up</b> → دست کشیدن &nbsp;• <b class="en">give back</b> → پس دادن</li>
<li><b class="en">run out of</b> → تمام شدن &nbsp;• <b class="en">put off</b> → به تعویق انداختن</li>
<li><b class="en">get along with</b> → خوب کنار آمدن &nbsp;• <b class="en">turn down</b> → رد کردن (پیشنهاد)</li>
</ul>`,
[{en:"I'm looking for a new job.",fa:"دنبال شغل جدیدی می‌گردم."},
 {en:"Don't put off your homework.",fa:"تکالیفت رو عقب ننداز."},
 {en:"She turned down the offer.",fa:"پیشنهاد رو رد کرد."}],
[{q:"My car broke down and I ran ___ petrol.",o:["out","out of","into","up"],a:1},
 {q:"Please look ___ my cat while I'm away.",o:["at","for","after","up"],a:2},
 {q:"He gave ___ learning the piano.",o:["in","up","on","off"],a:1}],
`<p>فعل‌های عبارتی را <b>به‌صورت عبارت</b> حفظ کنید نه ترجمهٔ لفظی. ${ico("puzzle",18)}</p>`),

L("s1","speaking","A1","سلام و معرفی مثل بومی‌ها",10,25,
`<p>یک معرفی خوب ۳ بخش دارد: <b>سلام</b>، <b>نام و شغل</b>، <b>جملهٔ ارتباطی</b>.</p>
<h4>الگوی معرفی</h4>
<p class="en-box">Hi, I'm ___ . I'm from ___ . I work as a ___ . Nice to meet you!</p>
<h4>نکات طبیعی</h4>
<ul><li>رسمی: <span class="en">How do you do?</span> | دوستانه: <span class="en">Hey, what's up?</span></li><li>برای ادامهٔ مکالمه بپرسید: <span class="en">How about you?</span></li></ul>`,
[{en:"Hi, I'm Sara. I'm from Tehran and I'm a designer. Nice to meet you!",fa:"سلام، من سارا هستم. از تهرانم و طراحم. خوشبختم!"},
 {en:"Nice to meet you too! How long have you lived here?",fa:"منم خوشبختم! چند وقته اینجا زندگی می‌کنی؟"}],
[{q:"— Hi, I'm Alex. — ___",o:["How do you do tomorrow","Nice to meet you","See you later","You're welcome"],a:1},
 {q:"«من از ایرانم» یعنی:",o:["I from Iran","I'm from Iran","I am Iran","Me Iran"],a:1},
 {q:"برای پرسش «شما چطورید؟» در جلسه:",o:["What's up?","How do you do?","You okay?","Sup?"],a:1}],
`<p>با لبخند و ریتم طبیعی صحبت کنید؛ کامل بودن جمله مهم‌تر از لهجهٔ بی‌نقص است. ${ico("duo",18)}</p>`),

L("s2","speaking","A2","در رستوران و سفارش غذا",14,35,
`<p>سناریوی کامل رستوران:</p>
<h4>ورود و سفارش</h4>
<ul><li><span class="en">A table for two, please.</span> → میز برای دو نفر</li>
<li><span class="en">Could I see the menu?</span></li>
<li><span class="en">What do you recommend?</span> → چی پیشنهاد می‌دی؟</li>
<li><span class="en">I'll have the grilled chicken, please.</span></li>
<li><span class="en">Can I get the check, please?</span> → حساب لطفاً</li></ul>
<p>${ico("warn",18)} به‌جای <span class="en">Give me…</span> همیشه از <span class="en">I'll have… / Could I have…?</span> استفاده کنید.</p>`,
[{en:"Waiter: Are you ready to order?  You: Yes, I'll have the pasta.",fa:"گارسون: آماده‌اید سفارش بدید؟ شما: بله، پاستا می‌خوام."},
 {en:"Is this dish spicy?",fa:"این غذا تند است؟"},
 {en:"Could we have some water first?",fa:"می‌شود اول آب بیاورید؟"}],
[{q:"I'd ___ the steak, please.",o:["have","take it","eat","want it"],a:0},
 {q:"برای درخواست مودبانه غذا:",o:["Give me food","I'll have the salmon","Food now","I want food"],a:1},
 {q:"___ is the bill?",o:["How many","How much","What price","How old"],a:1}],
`<p>در رستوران با <span class="en">I'd like / I'll have / Could I…</span> سفارش دهید؛ همیشه مودبانه و طبیعی است. ${ico("food",18)}</p>`),

L("s3","speaking","B1","مصاحبهٔ کاری — پاسخ به سوال‌های رایج",20,50,
`<p>ساختار پاسخ حرفه‌ای: <b>پاسخ کوتاه</b> + <b>مثال</b> + <b>نتیجه</b> (Formula: Answer → Example → Result).</p>
<h4>سوال‌های طلایی</h4>
<ul><li><span class="en">Tell me about yourself.</span></li>
<li><span class="en">What are your strengths and weaknesses?</span></li>
<li><span class="en">Why should we hire you?</span></li>
<li><span class="en">Where do you see yourself in five years?</span></li></ul>
<h4>عبارت‌های کمکی</h4>
<p><span class="chip en">I'd say my strongest skill is…</span> <span class="chip en">What I learned from that experience was…</span></p>`,
[{en:"My greatest strength is problem-solving. For example, in my last job I reduced errors by 30%.",fa:"بزرگترین نقطه‌قوتم حل مسئله است. مثلاً در شغل قبلیم خطاها را ۳۰٪ کم کردم."},
 {en:"I'm a quick learner and I work well in a team.",fa:"سریع یاد می‌گیرم و خوب تیمی کار می‌کنم."}],
[{q:"بهترین شروع پاسخ «درباره خودت بگو»:",o:["I don't know","Well, I'd start with my background in…","My age is…","Nothing special"],a:1},
 {q:"کدام پاسخ برای ضعف حرفه‌ای مناسب است؟",o:["I have no weaknesses","I sometimes focus too much on details, but I'm working on it","I'm lazy","I hate deadlines"],a:1},
 {q:"«من سریع یاد می‌گیرم» یعنی:",o:["I learn quickly","I learn quick","I am learning fast now","I study fast always"],a:0}],
`<p>در مصاحبه کوتاه، مشخص و مثال‌دار جواب دهید؛ آرامش و راستگویی بهترین استراتژی است. ${ico("case",18)}</p>`),

L("l1","listening","A2","درک گفت‌وگوهای روزمره",15,35,
`<p>گوش دادن فعال ۳ مرحله دارد:</p>
<ol><li><b>گوش اول:</b> فقط کلیت و موضوع را بگیرید.</li>
<li><b>گوش دوم:</b> کلمات کلیدی (اسم‌ها، اعداد، زمان) را شکار کنید.</li>
<li><b>گوش سوم:</b> با متن چک کنید و عبارت‌های جدید یاد بگیرید.</li></ol>
<h4>کلماتی که در گفت‌وگو «جذب» می‌شوند</h4>
<p><span class="en">gonna → going to</span> • <span class="en">wanna → want to</span> • <span class="en">did you → dja</span></p>
<h4>تمرین پیشنهادی</h4><p>روزی ۱۰ دقیقه پادکست کوتاه + تکرار جملات با صدای بلند.</p>`,
[{en:"— Wanna grab a coffee?  — Sure, let's meet at five.",fa:"— میای قهوه بخوریم؟ — حتماً، ساعت ۵ ببینیمش."},
 {en:"I gotta go now; I'll call you later.",fa:"باید برم؛ بعداً زنگ می‌زنم."}],
[{q:"«dja» معمولاً یعنی:",o:["do you","did you","don't you","are you"],a:1},
 {q:"«gonna» کوتاه‌شدهٔ کدام است؟",o:["going to","got to","gone to","go on"],a:0},
 {q:"بهترین ترتیب گوش دادن:",o:["متن بعد گوش","گوش کلیت، جزئیات، بعد متن","فقط متن","فقط یک بار گوش"],a:1}],
`<p>گوش دادن روزانه و منظم حتی ۱۰ دقیقه، از یک‌باره ۲ ساعت مؤثرتر است. ${ico("headphones",18)}</p>`),

L("l2","listening","B1","گوش دادن به اخبار ساده",18,45,
`<p>اخبار انگلیسی با این الگوها شروع می‌شوند:</p>
<ul><li><b>عنوان:</b> <span class="en">City opens new metro line</span></li>
<li><b>لید خبر:</b> <span class="en">Officials announced on Monday that…</span></li>
<li><b>نقل‌قول:</b> <span class="en">According to the report…</span> / <span class="en">Experts say…</span></li></ul>
<h4>واژگان خبری</h4>
<p><span class="chip en">announce</span> <span class="chip en">confirm</span> <span class="chip en">due to</span> <span class="chip en">rise / fall</span> <span class="chip en">in charge of</span> <span class="chip en">statement</span></p>
<h4>منابع پیشنهادی</h4><p>بخش‌های <i>slow news</i> رادیو‌های BBC و VOA برای سطح B1 عالی‌اند.</p>`,
[{en:"The government announced a new plan to reduce pollution.",fa:"دولت طرح جدیدی برای کاهش آلودگی اعلام کرد."},
 {en:"Prices are expected to rise due to higher demand.",fa:"پیش‌بینی می‌شود قیمت‌ها به دلیل تقاضای بیشتر افزایش یابد."}],
[{q:"«According to the report» یعنی:",o:["بر اساس گزارش","خبر فوری","طبق برنامه","گزارشگر"],a:0},
 {q:"کدام کلمه نشان‌دهندهٔ افزایش است؟",o:["fall","rise","drop","cut"],a:1},
 {q:"لید خبر معمولاً چه می‌گوید؟",o:["نظر نویسنده","خلاصهٔ اصلی خبر","متن کامل","تاریخچه روزنامه"],a:1}],
`<p>با اخبار کوتاه، هم گوش تقویت می‌شود هم دایرهٔ واژگان. هر روز یک خبر کوتاه. ${ico("doc",18)}</p>`),

L("w1","writing","A2","نوشتن ایمیل رسمی و غیررسمی",16,40,
`<p>فرق اصلی در <b>سلام، لحن و خداحافظی</b> است.</p>
<h4>ایمیل رسمی</h4>
<p class="en-box">Dear Mr. Smith,<br>I am writing to inquire about…<br>I look forward to hearing from you.<br>Yours sincerely,</p>
<h4>ایمیل دوستانه</h4>
<p class="en-box">Hey John,<br>Just wanted to ask if you're free on Friday.<br>Thanks! / Cheers,</p>
<h4>ساختار کلی</h4><ol><li>هدف را در جملهٔ اول بگویید</li><li>جزئیات را کوتاه و منظم بنویسید</li><li>در پایان اقدام بعدی را مشخص کنید</li></ol>`,
[{en:"I am writing to apply for the position of marketing assistant.",fa:"درخواست می‌دهم برای موقعیت دستیار بازاریابی."},
 {en:"Thanks for your quick reply.",fa:"ممنون از پاسخ سریعتان."}],
[{q:"شروع رسمی ایمیل:",o:["Hey!","Dear Sir or Madam,","Yo,","What's up?"],a:1},
 {p:null,q:"پایان ایمیل رسمی:",o:["Later!","Yours sincerely,","See ya","Hugs"],a:1},
 {q:"بهترین جملهٔ اول برای درخواست:",o:["I have a question","I am writing to ask about the course schedule","Hello again","So, about that"],a:1}],
`<p>ایمیل خوب = <b>روشن، کوتاه، با ساختار</b>. موضوع را در اول مشخص کنید. ${ico("mail",18)}</p>`),

L("w2","writing","B1","نوشتن پاراگراف آکادمیک",18,45,
`<p>یک پاراگراف قوی ۴ بخش دارد:</p>
<ol><li><b>Topic Sentence</b> → جملهٔ موضوع</li>
<li><b>Support</b> → توضیح و دلیل</li>
<li><b>Evidence</b> → مثال یا آمار</li>
<li><b>Concluding Sentence</b> → جمع‌بندی و اتصال به بعدی</li></ol>
<h4>کلمات اتصال</h4>
<p><span class="chip en">Furthermore</span> <span class="chip en">However</span> <span class="chip en">For instance</span> <span class="chip en">In conclusion</span> <span class="chip en">As a result</span></p>`,
[{en:"Regular exercise has many benefits. For instance, it improves sleep quality and reduces stress.",fa:"ورزش منظم فواید زیادی دارد؛ مثلاً کیفیت خواب را بهتر و استرس را کم می‌کند."},
 {en:"In conclusion, learning a language requires patience and practice.",fa:"در نتیجه، یادگیری زبان به صبر و تمرین نیاز دارد."}],
[{q:"کدام جمله معمولاً topic sentence است؟",o:["In conclusion, ...","Technology has transformed education in recent decades.","For example, ...","However, some people disagree."],a:1},
 {q:"کلمهٔ اتصال برای مثال:",o:["However","For instance","Therefore","Instead"],a:1},
 {q:"پاراگراف خوب معمولاً چند موضوع اصلی دارد؟",o:["یک","سه","پنج","هرچقدر بیشتر بهتر"],a:0}],
`<p>پاراگراف = <b>یک ایده + شواهد + جمع‌بندی</b>. از کلمات اتصال برای روانی استفاده کنید. ${ico("doc",18)}</p>`),

L("i1","idioms","A2","۱۰ اصطلاح پرکاربرد روزمره",12,30,
`<p>اصطلاح‌ها را با <b>موقعیت</b> یاد بگیرید نه با ترجمهٔ لفظی:</p>
<ul>
<li><b class="en">It's a piece of cake.</b> → کار خیلی آسانی است</li>
<li><b class="en">Break the ice.</b> → یخ مکالمه را بشکن</li>
<li><b class="en">Hit the books.</b> → شروع به درس خواندن کن</li>
<li><b class="en">Under the weather.</b> → حالش خوب نیست / بیمار</li>
<li><b class="en">Once in a blue moon.</b> → خیلی به‌ندرت</li>
<li><b class="en">Cost an arm and a leg.</b> → خیلی گران</li>
<li><b class="en">Let the cat out of the bag.</b> → رازی را فاش کرد</li>
</ul>`,
[{en:"Don't worry, the test was a piece of cake.",fa:"نگران نباش، امتحان خیلی آسون بود."},
 {en:"I haven't seen him in ages — he visits once in a blue moon.",fa:"خیلی وقته ندیدمش — خیلی کم میاد."}],
[{q:"«a piece of cake» یعنی:",o:["یک تکه کیک","کار آسان","خیلی شیرین","غیرمنتظره"],a:1},
 {q:"برای شکستن یخ مکالمه:",o:["break the ice","hit the books","spill the beans","let it slide"],a:0},
 {q:"«under the weather» یعنی:",o:["زیر هوا","حال خوبی ندارد","خیلی خوش","در سفر"],a:1}],
`<p>اصطلاح‌ها را در مکالمه واقعی به‌کار ببرید تا ماندگار شوند. ${ico("mask",18)}</p>`),

L("i2","idioms","B1","عباراتی که بومی‌ها مدام می‌گویند",16,40,
`<p>این عبارات مکالمه را طبیعی و روان می‌کنند:</p>
<ul>
<li><b class="en">I'm on the fence about it.</b> → مردد هستم</li>
<li><b class="en">It's not a big deal.</b> → اهمیتی ندارد</li>
<li><b class="en">Let's play it by ear.</b> → ببینیم پیش می‌رود</li>
<li><b class="en">That rings a bell.</b> → یادم می‌آید / آشناست</li>
<li><b class="en">I'll take a rain check.</b> → برای بعداً قبول می‌کنم</li>
<li><b class="en">It slips my mind.</b> → از یادم رفت</li>
<li><b class="en">Go the extra mile.</b> → بیشتر از وظیفه تلاش کردن</li>
</ul>`,
[{en:"I'm still on the fence about moving abroad.",fa:"هنوز دربارهٔ مهاجرت مردد هستم."},
 {en:"No worries, it's not a big deal.",fa:"مشکلی نیست، اهمیتی ندارد."}],
[{q:"«That rings a bell» یعنی:",o:["زنگ می‌زند","آشنا به نظر می‌رسد","خوابم می‌آید","سرم صدا می‌دهد"],a:1},
 {q:"«play it by ear» یعنی:",o:["موسیقی نواختن","بدون برنامهٔ دقیق پیش رفت","گوش دادن","آرام صحبت کردن"],a:1},
 {q:"«go the extra mile» یعنی:",o:["مسیر اضافی رفتن","بیشتر از انتظار تلاش کردن","فرار کردن","زود رسیدن"],a:1}],
`<p>استفادهٔ درست از این عبارات، مکالمه را یک سطح بالاتر می‌برد. ${ico("chat",18)}</p>`),

L("g5","grammar","B2","قاعدهٔ وارونه‌سازی (Inversion)",16,45,
`<p>وقتی جمله با قید منفی یا محدودکننده شروع می‌شود، فعل کمکی <b>قبل از فاعل</b> می‌آید.</p>
<h4>قیدهای رایج</h4>
<p><span class="chip en">never</span> <span class="chip en">rarely</span> <span class="chip en">seldom</span> <span class="chip en">hardly…when</span> <span class="chip en">no sooner…than</span> <span class="chip en">not only</span> <span class="chip en">under no circumstances</span></p>
<h4>شکل کلی</h4><p class="en-box">Adv + auxiliary + subject + …</p>`,
[{en:"Never have I seen such a beautiful sunset.",fa:"هرگز غروبی به این زیبایی ندیده‌ام."},
 {en:"No sooner had we sat down than the phone rang.",fa:"به‌محض اینکه نشستیم، تلفن زنگ زد."},
 {en:"Not only did he arrive late, but he also forgot the meeting.",fa:"نه‌تنها دیر آمد، بلکه جلسه را هم فراموش کرد."}],
[{q:"Rarely ___ such a dedicated student.",o:["I have seen","have I seen","I saw","did I saw"],a:1},
 {q:"No sooner ___ the door than it started raining.",o:["we had closed","had we closed","we closed","did we close"],a:1},
 {q:"Not only ___ to help, but she also brought supplies.",o:["she offered","did she offer","she did offer","offered she"],a:1}],
`<p>با شروع جمله از قید منفی/محدودکننده، ترتیب <b>قید ← فعل کمکی ← فاعل</b> را رعایت کنید؛ این ساختار در نگارش رسمی و آزمون‌ها بسیار پرتکرار است. ${ico("refresh",18)}</p>`),

L("v4","vocab","B2","واژگان آکادمیک و دانشگاهی",16,45,
`<p>برای مقاله، ارائهٔ دانشگاهی و آزمون‌های بین‌المللی به این واژه‌ها نیاز دارید:</p>
<h4>واژه‌های کلیدی</h4>
<p><span class="chip en">hypothesis</span> <span class="chip en">methodology</span> <span class="chip en">findings</span> <span class="chip en">significant</span> <span class="chip en">correlation</span> <span class="chip en">peer review</span> <span class="chip en">empirical</span> <span class="chip en">citation</span> <span class="chip en">abstract</span> <span class="chip en">literature review</span></p>
<h4>ترکیب‌های طلایی</h4>
<ul><li><span class="en">conduct research</span> → انجام پژوهش</li><li><span class="en">draw a conclusion</span> → نتیجه‌گیری کردن</li><li><span class="en">significantly increase</span> → افزایش معنادار</li></ul>`,
[{en:"Our findings suggest a strong correlation between sleep and memory.",fa:"یافته‌های ما همبستگی قوی بین خواب و حافظه نشان می‌دهد."},
 {en:"The methodology of the study is described in Chapter 3.",fa:"روش‌شناسی پژوهش در فصل ۳ توصیف شده است."}],
[{q:"کدام ترکیب درست است؟",o:["make a research","conduct research","do researches","build research"],a:1},
 {q:"«نتیجه‌گیری کردن» یعنی:",o:["draw a conclusion","draw a line","take a conclusion","make conclusion"],a:0},
 {q:"کدام واژه یعنی «فرضیه»؟",o:["hypothesis","thesis","synthesis","analysis"],a:0}],
`<p>واژگان آکادمیک را با <b>ترکیب (collocation)</b> یاد بگیرید، نه تک‌کلمه؛ در نگارش دانشگاهی و آزمون‌ها کلیدی‌اند. ${ico("cap",18)}</p>`),

L("s4","speaking","B2","نظر دادن و بحث مودبانه",15,40,
`<p>در بحث و گفتگو، <b>لحن</b> مهم‌تر از محتواست. الگوی طلایی: <b>تأیید کوتاه ← پل ارتباطی ← نظر خودت</b>.</p>
<h4>عبارت‌های کلیدی</h4>
<ul><li><span class="en">I see your point, however…</span> → منظورت را می‌فهمم، اما…</li>
<li><span class="en">That's a fair point. From my perspective…</span></li>
<li><span class="en">I'm afraid I disagree — let me explain why.</span></li>
<li><span class="en">I tend to think that…</span> → فکر می‌کنم (ملایم)</li></ul>`,
[{en:"I understand your concern; however, I believe the benefits outweigh the risks.",fa:"نگرانی‌ات را درک می‌کنم؛ با این حال فکر می‌کنم فواید بیشتر از خطرهاست."},
 {en:"That's a fair point. From my perspective, remote work also saves commuting time.",fa:"حرف درستی است. از دیدگاه من، کار از راه دور در رفت‌وآمد هم صرفه‌جویی می‌کند."}],
[{q:"مودبانه‌ترین شروع اعتراض:",o:["I totally disagree, no","I see your point, however…","You are wrong","Whatever you say"],a:1},
 {q:"«از دیدگاه من» یعنی:",o:["From my perspective","From the sky","By my view","On my mind"],a:0},
 {q:"کدام جمله مودبانه‌ترین رد است؟",o:["That's nonsense","I'm afraid I see it differently","You're wrong","No way"],a:1}],
`<p>با <b>I see your point</b> شروع کن، بعد نظرت را بگو — بحث هرگز شخصی نمی‌شود. ${ico("chat",18)}</p>`)
];


/* ---------- درس‌های ترم‌های تکمیلی (۱۶ ترم) ---------- */
DATA.lessons = DATA.lessons.concat([

/* — ترم ۱ Beginning — */
L("v5","vocab","A1","اعداد، زمان و روزها",10,25,
`<p>اعداد و زمان ستون هر مکالمه‌اند: خرید، قرار، ساعت و تاریخ.</p>
<h4>اعداد ۱ تا ۲۰ و ده‌تا ده‌تا</h4><p class="en-box">one, two…twenty · thirty, forty, fifty, sixty…</p>
<h4>خواندن ساعت</h4><ul><li><span class="en">It's half past three.</span> → ساعت سه و نیم</li><li><span class="en">It's a quarter to five.</span> → ربع به پنج</li><li><span class="en">It's ten past seven.</span> → ده به هفت</li></ul>
<h4>روزها و ماه‌ها</h4><p><span class="chip en">Monday…Sunday</span> <span class="chip en">in January</span> <span class="chip en">on Monday morning</span></p>
<p>${ico("warn",18)} حرف اضافهٔ زمان: <span class="en">at 7 o'clock · on Monday · in April</span>.</p>`,
[{en:"The meeting starts at half past nine.",fa:"جلسه ساعت نه و نیم شروع می‌شود."},
 {en:"My birthday is on Friday, in May.",fa:"تولد من جمعه است، در ماه می."},
 {en:"I need twenty apples, please.",fa:"لطفاً بیست سیب لازم دارم."}],
[{q:"«ربع به پنج» یعنی:",o:["a quarter past five","a quarter to five","five o'clock","half past five"],a:1},
 {q:"«It's ten past seven» یعنی:",o:["ساعت شش و ده","ساعت هفت و ده","ساعت ده هفت","ساعت هفت و نیم"],a:1},
 {q:"درست‌ترین گزینه:",o:["in Monday","at Monday","on Monday","by Monday"],a:2}],
`<p>اعداد را با <b>قیمت و ساعت</b> تمرین کنید؛ روزی ۵ عدد بگویید تا روان شود. ${ico("hash",18)}</p>`),

L("s5","speaking","A1","خانواده و معرفی دیگران",11,28,
`<p>برای معرفی خانواده از <b>possessive 's</b> و عبارت <span class="en">This is my…</span> استفاده می‌کنیم.</p>
<h4>واژه‌های خانواده</h4><p><span class="chip en">parents</span> <span class="chip en">brother / sister</span> <span class="chip en">grandmother</span> <span class="chip en">uncle / aunt</span> <span class="chip en">cousin</span> <span class="chip en">husband / wife</span></p>
<h4>الگوهای طلایی</h4><ul><li><span class="en">This is my sister, Sara.</span> → این خواهرم سارا است.</li><li><span class="en">He is my father's friend.</span> → دوست پدرم است.</li><li><span class="en">How many brothers and sisters do you have?</span></li></ul>`,
[{en:"This is my brother; he works as an engineer.",fa:"این برادرم است؛ مهندس است."},
 {en:"My mother's name is Zahra.",fa:"نام مادرم زهراست."},
 {en:"I have two cousins in Mashhad.",fa:"دو پسرعمو/دخترعمو در مشهد دارم."}],
[{q:"«این دوست پدرمه» یعنی:",o:["This is my father friend","This is my father's friend","This father's my friend","This friend of father"],a:1},
 {q:"cousin یعنی:",o:["برادرزاده/خواهرزاده (عموزاده)","شوهر خواهر","داماد","نوه"],a:0},
 {q:"برای پرسش تعداد خواهر و برادر:",o:["How many family you have?","How many brothers and sisters do you have?","What much brother?","How much siblings?"],a:1}],
`<p>یک درخت خانوادهٔ خودتان را در ذهن انگلیسی نقاشی کنید و به هر نفر یک جمله بگویید. ${ico("home",18)}</p>`),

/* — ترم ۳ Flow — */
L("g6","grammar","A2","آینده: will در برابر be going to",13,35,
`<p>هر دو آینده را می‌گویند، اما <b>نیت</b> فرق دارد.</p>
<h4>تفاوت کلیدی</h4><ul><li><b>will</b> → تصمیم لحظه‌ای، پیش‌بینی، وعده: <span class="en">I'll help you!</span></li><li><b>be going to</b> → برنامهٔ از قبل، قصد مشخص: <span class="en">I'm going to study medicine.</span></li><li><b>پیش‌بینی با شواهد الان:</b> <span class="en">Look at those clouds — it's going to rain.</span></li></ul>
<h4>شکل</h4><p class="en-box">Subject + will + base &nbsp;|&nbsp; Subject + am/is/are + going to + base</p>`,
[{en:"Don't worry, I will call the doctor.",fa:"نگران نباش، دکتر را خبر می‌دهم (همین الان تصمیم گرفتم)."},
 {en:"We are going to visit our grandmother next week.",fa:"هفتهٔ آینده قرار است مادربزرگمان را ببینیم (از قبل برنامه است)."},
 {en:"Hurry up! The bus is going to leave.",fa:"دیر شد! اتوبوس دارد می‌رود (نشانه‌اش را می‌بینم)."}],
[{q:"The phone is ringing. I ___ it.",o:["will answer","am going to answer","answered","answer"],a:0},
 {q:"Look at the sky! It ___ .",o:["will rain","is going to rain","rains","would rain"],a:1},
 {q:"«از قبل برنامه‌ریزی کردم» با کدام ساختار؟",o:["will","be going to","would","have to"],a:1}],
`<p>تصمیم آنی ← <span class="en">will</span>؛ برنامهٔ قبلی ← <span class="en">be going to</span>. در مکالمهٔ واقعی این تفکیک را حفظ کنید. ${ico("target",18)}</p>`),

L("v6","vocab","A2","خانه، وسایل و مکان‌ها",11,28,
`<p>واژگان خانه را با <b>مکان‌یابی</b> یاد بگیرید: هر وسیله کجاست؟</p>
<h4>اتاق‌ها</h4><p><span class="chip en">kitchen</span> <span class="chip en">bathroom</span> <span class="chip en">bedroom</span> <span class="chip en">living room</span> <span class="chip en">balcony</span> <span class="chip en">hallway</span></p>
<h4>وسایل</h4><p><span class="chip en">fridge</span> <span class="chip en">oven</span> <span class="chip en">vacuum cleaner</span> <span class="chip en">towel</span> <span class="chip en">shelf</span> <span class="chip en">blanket</span></p>
<h4>جاری/مکانی</h4><p><span class="en">The keys are on the shelf.</span> · <span class="en">in the drawer</span> · <span class="en">under the table</span> · <span class="en">next to the window</span></p>`,
[{en:"Could you put the plates in the dishwasher?",fa:"می‌شه بشقاب‌ها را بگذاری داخل ماشین ظرفشویی؟"},
 {en:"The spare blanket is under the bed.",fa:"پتوی اضافی زیر تخت است."},
 {en:"We need a new shelf for the living room.",fa:"برای اتاق نشیمن یک قفسهٔ جدیم لازم داریم."}],
[{q:"غذا را در ___ می‌پزیم.",o:["bathroom","kitchen","balcony","hallway"],a:1},
 {q:"«زیر میز» یعنی:",o:["on the table","under the table","next to the table","in the table"],a:1},
 {q:"وسیلهٔ تمیزکاری کف:",o:["vacuum cleaner","towel","shelf","oven"],a:0}],
`<p>امشب به انگلیسی لوازم یک اتاق را نام ببرید؛ ۱۵ کلمه در ۵ دقیقه. ${ico("home",18)}</p>`),

/* — ترم ۵ Bloom — */
L("g7","grammar","B1","فعل مجهول (Passive Voice)",15,40,
`<p>وقتی <b>عمل مهم‌تر از عامل</b> است یا عامل را نمی‌دانیم، مجهول می‌سازیم.</p>
<h4>شکل در هر زمان</h4><p class="en-box">be + past participle &nbsp;→&nbsp; The letters <b>were written</b> yesterday.<br>Reporters <b>are being interviewed</b> now. &nbsp;|&nbsp; The bridge <b>has been repaired</b>.</p>
<h4>نشانه‌ها</h4><p><span class="chip en">by experts</span> <span class="chip en">is believed to…</span> <span class="chip en">was discovered in…</span></p>
<h4>نکته</h4><p>فعل دوم همیشه <b>ماضی (III)</b> است: <span class="en">done, written, made, seen</span>.</p>`,
[{en:"This bridge was built in 1920.",fa:"این پل در ۱۹۲۰ ساخته شد."},
 {en:"The results will be announced tomorrow.",fa:"نتایج فردا اعلام خواهد شد."},
 {en:"English is spoken in many countries.",fa:"انگلیسی در بسیاری از کشورها صحبت می‌شود."}],
[{q:"The cake ___ by my grandmother every week.",o:["makes","is made","is making","made"],a:1},
 {q:"This book ___ in 1818.",o:["was written","wrote","has written","is writing"],a:0},
 {q:"کدام مجهول درست است؟",o:["The car repaired yesterday.","The car was repaired yesterday.","The car is repaired yesterday.","The car has repair yesterday."],a:1}],
`<p>مجهول = <b>be + سوم</b>. با زمان‌هایی که بلدید ترکیبش کنید تا جا بیفتد. ${ico("toolbox",18)}</p>`),

L("v7","vocab","B1","محیط زیست و زندگی شهری",13,35,
`<p>واژگان گفتگوی امروزی دربارهٔ شهر، آلودگی و انرژی:</p>
<h4>کلیدواژه‌ها</h4><p><span class="chip en">pollution</span> <span class="chip en">recycle</span> <span class="chip en">renewable energy</span> <span class="chip en">traffic congestion</span> <span class="chip en">public transport</span> <span class="chip en">carbon footprint</span> <span class="chip en">green space</span> <span class="chip en">waste reduction</span></p>
<h4>ترکیب‌های طلایی</h4><ul><li><span class="en">cut down on plastic</span> → مصرف پلاستیک را کم کن</li><li><span class="en">switch to solar power</span> → به انرژی خورشیدی رو بیاور</li><li><span class="en">ease traffic congestion</span> → ترافیک را کاهش ده</li></ul>`,
[{en:"Our city needs more green spaces and better public transport.",fa:"شهر ما به فضای سبز بیشتر و حمل‌ونقل عمومی بهتر نیاز دارد."},
 {en:"Recycling reduces the amount of waste in landfills.",fa:"بازیافت حجم زباله در محل‌های دفن را کم می‌کند."},
 {en:"Walking to work shrinks your carbon footprint.",fa:"پیاده‌روی تا محل کار ردپای کربن تو را کم می‌کند."}],
[{q:"«ترافیک» در عبارت «کاهش ترافیک»:",o:["traffic congestion","carbon footprint","green space","renewable"],a:0},
 {q:"«انرژی تجدیدپذیر» یعنی:",o:["renewable energy","traffic energy","urban energy","waste energy"],a:0},
 {q:"کدام عبارت یعنی «مصرف پلاستیک را کم کن»؟",o:["cut down on plastic","cut up plastic","cut off plastic","cut out plastic"]  ,a:0}],
`<p>یک پاراگراف ۳ جمله‌ای دربارهٔ شهرتان و آلودگی‌اش بنویسید. ${ico("sprout",18)}</p>`),

/* — ترم ۷ Peak — */
L("g8","grammar","B2","شرطی سوم و مختلط (3rd & Mixed)",16,45,
`<p>شرطی سوم دربارهٔ <b>گذشتهٔ غیرقابل تغییر</b> و حسرت/نتیجهٔ آن است.</p>
<h4>شکل</h4><p class="en-box">If + past perfect, would have + past participle<br>If I had studied, I would have passed.</p>
<h4>شرطی مختلط</h4><p>یک نیمی از حال/گذشته: <span class="en">If I were braver, I would have spoken up.</span> (ولی الان هم همین‌طورم)</p>
<h4>جایگزین‌های رایج</h4><p><span class="en">Had I known… · I wish I had… · If only she had…</span></p>`,
[{en:"If we had left earlier, we would not have missed the flight.",fa:"اگر زودتر رفته بودیم، پرواز را از دست نمی‌دادیم."},
 {en:"I wish I had accepted that offer.",a:null,fa:"کاش آن پیشنهاد را قبول کرده بودم."},
 {en:"Had she known, she would have acted differently.",fa:"اگر می‌دانست، جور دیگری عمل می‌کرد."}],
[{q:"If I ___ harder, I would have got a better score.",o:["studied","had studied","have studied","study"],a:1},
 {q:"«کاش حرفم را زده بودم» یعنی:",o:["I wish I said it","I wish I had said it","I wish I say it","I wish I have said it"],a:1},
 {q:"کدام جمله شرطی مختلط است؟",o:["If I had known, I would have come.","If I were you, I would take it.","If it rains, we will stay.","If I were richer, I would have helped them then."],a:3}],
`<p>سه حسرت واقعی از گذشته‌تان را با <span class="en">I wish I had…</span> بنویسید. ${ico("timer",18)}</p>`),

L("w3","writing","B2","نامهٔ رسمی و شکایت مؤدبانه",16,42,
`<p>شکایت مؤدبانه = <b>شرح واقعیت ← درخواست مشخص ← مهلت منطقی</b>.</p>
<h4>ساختار نامه</h4><p class="en-box">Dear Sir or Madam,<br>I am writing to complain about…<br>As you can imagine, this has caused…<br>I would appreciate it if you could…<br>I look forward to your reply within seven days.<br>Yours faithfully,</p>
<h4>عبارت‌های کلیدی</h4><p><span class="chip en">I am extremely disappointed that…</span> <span class="chip en">take immediate action</span> <span class="chip en">a full refund</span> <span class="chip en">otherwise I will be forced to…</span></p>`,
[{en:"I am writing to complain about the delayed delivery of my order.",fa:"درخواست دارم دربارهٔ تأخیر در ارسال سفارشم شکایت کنم."},
 {en:"I would appreciate it if you could replace the damaged item.",fa:"خواهش می‌کنم کالای آسیب‌دیده را تعویض کنید."},
 {en:"I look forward to hearing from you within seven days.",fa:"ظرف هفت روز پاسخ شما را انتظار دارم."}],
[{q:"شروع مناسب شکایت:",o:["Hey, your stuff is broken.","I am writing to complain about…","You broke it!","What's wrong with you people"],a:1},
 {q:"«مودبانه‌ترین درخواست»:",o:["Give me a refund now.","I would appreciate it if you could refund me.","Refund or else.","I want money back."],a:1},
 {q:"پایان نامهٔ رسمی بدون نام گیرنده:",o:["Yours faithfully,","Besties,","Later,"," Regards buddy,"],a:0}],
`<p>یک شکایت واقعی (پیک، اینترنت، رستوران) را ۸ جمله‌ای بنویسید. ${ico("mail",18)}</p>`),

L("s6","speaking","B2","ارائه و سخنرانی (Presentation)",15,40,
`<p>ارائهٔ خوب = <b>ساختار شفاف + گذارهای روان</b>.</p>
<h4>اسکلت ارائه</h4><ol><li>Opening: <span class="en">Thank you all for coming. Today I'd like to talk about…</span></li><li>Signposting: <span class="en">First of all… / Moving on to… / Finally…</span></li><li>Transition: <span class="en">That brings me to my next point.</span></li><li>Closing: <span class="en">To sum up… / I'd be happy to answer any questions.</span></li></ol>
<h4>عبارت‌های گذر</h4><p><span class="chip en">As you can see from this chart…</span> <span class="chip en">Let me illustrate with an example.</span></p>`,
[{en:"Let me illustrate with a short example from our last campaign.",fa:"اجازه دهید با یک مثال کوتاه از کمپین آخرمان نشان دهم."},
 {en:"That brings me to my next point: customer feedback.",fa:"این مرا می‌رساند به نکتهٔ بعدی: بازخورد مشتری."},
 {en:"To sum up, expanding online will cut costs by 20%.",fa:"جمع‌بندی اینکه، گسترش آنلاین هزینه‌ها را ۲۰٪ کم می‌کند."}],
[{q:"بهترین گذار برای ادامهٔ ارائه:",o:["Anyway, yeah…","Moving on to the next slide…","So whatever…","Next thing I guess"],a:1},
 {q:"«همان‌طور که از نمودار می‌بینید»:",o:["As you can see from this chart…","Like you see chart…","Chart shows you…","You see, chart"],a:0},
 {q:"پایان ارائه با دعوت به پرسش:",o:["I'm done. Bye.","I'd be happy to answer any questions.","That's it I guess.","Go ask someone else."],a:1}],
`<p>یک ارائهٔ ۲ دقیقه‌ای دربارهٔ شهرتان ضبط کنید و با ساختار بالا پخش کنید. ${ico("mic",18)}</p>`),

/* — ترم ۹ Glow (C1) — */
L("x1","writing","C1","مقالهٔ نقادانه و استدلال قوی",20,55,
`<p>مقالهٔ نقادانه فقط نظر نیست؛ <b>ادعا + شواهد + استدلال</b> است.</p>
<h4>ساختار پیشرفته</h4><ol><li><b>Hook و context</b> در مقدمه</li><li><b>Thesis statement</b> صریح و قابل بحث</li><li>هر پاراگراف: ادعا ← شواهد ← <b>تحلیل شواهد</b> (نه فقط ذکر)</li><li>پرداختن به <b>counterargument</b> و رد آن</li><li>نتیجه‌گیری بدون تکرار عینی</li></ol>
<h4>زبان تقویت استدلال</h4><p><span class="chip en">the evidence suggests that…</span> <span class="chip en">a compelling argument</span> <span class="chip en">overlooked</span> <span class="chip en">it is questionable whether…</span> <span class="chip en">on balance</span></p>`,
[{en:"While remote work boosts productivity, its long-term effects on mentorship remain largely overlooked.",fa:"اگرچه کار از راه دور بهره‌وری را بالا می‌برد، اثرات بلندمدتش بر راهنمایی جوانان اغلب نادیده گرفته می‌شود."},
 {en:"Critics may argue that exams are obsolete; however, the data tells a different story.",fa:"منتقدان ممکن است بگویند امتحان‌ها منسوخ شده‌اند؛ اما داستان دیگری می‌گویند."}],
[{q:"کدام جمله یک thesis statement واقعی است؟",o:["Exams are a thing.","Standardized testing, despite its flaws, remains a reliable predictor of academic readiness.","I think tests are okay.","Everyone has an opinion about tests."],a:1},
 {q:"بهترین رفتار با counterargument:",o:["حذف کردنش","رد با شواهد و لحن مودبانه","توهین به منتقد","نادیده گرفتن"],a:1},
 {q:"کدام عبارت استدلال را تقویت می‌کند؟",o:["kind of","maybe I guess","the evidence suggests that…","stuff"],a:2}],
`<p>یک thesis دربارهٔ «آیا امتحان حذف شود؟» بنویسید و ۳ دلیل بچینید. ${ico("cap",18)}</p>`),

L("x2","vocab","C1","واژگان تحلیلی و انتقادی",18,50,
`<p>این واژه‌ها در مقاله، بحث و آزمون‌ها به شما وزن می‌دهند:</p>
<h4>گروه‌های کلیدی</h4>
<ul><li><b>تقویت:</b> <span class="en">substantially · compelling · pervasive · compelling</span></li><li><b>محدودیت:</b> <span class="en">albeit · notwithstanding · albeit limited</span></li><li><b>انتقاد:</b> <span class="en">flawed · unfounded · misleading · oversimplify</span></li><li><b>تردید:</b> <span class="en">questionable · speculative · unconvincing</span></li></ul>
<h4>فرمول به‌کارگیری</h4><p>هر واژه را در <b>یک جملهٔ خودتان</b> بیاورید؛ حفظ لیست بی‌فایده است: <span class="en">The report oversimplifies a complex issue.</span></p>`,
[{en:"The claim that social media is purely harmful is arguably unfounded.",fa:"ادعا که شبکه‌های اجتماعی صرفاً مضرند بی‌پایه می‌نماید."},
 {en:"His theory is compelling, albeit not fully proven.",fa:"نظریهٔ او قانع‌کننده است، هرچند هنوز کاملاً اثبات‌نشده."}],
[{q:"«با اینکه» / «علی‌رغم» رسمی:",o:["although","albeit","because","whereas"],a:1},
 {q:"کدام واژه یعنی «گمراه‌کننده»؟",o:["compelling","misleading","pervasive","substantial"],a:1},
 {q:"کدام در تحلیل منفی به کار نمی‌رود؟",o:["flawed","unfounded","groundbreaking","oversimplify"],a:2}],
`<p>پنج واژهٔ این درس را در یک پاراگراف نقادانه به کار ببرید. ${ico("bulb",18)}</p>`),

L("x3","grammar","C1","جملات تأکیدی Cleft و آغاز جمله",16,48,
`<p>با <b>وارونه‌چینی و Cleft</b> روی بخشی از جمله پرژکتور می‌اندازید.</p>
<h4>انواع Cleft</h4><ul><li><b>It-cleft:</b> <span class="en">It was Sara who found the mistake.</span></li><li><b>Wh-cleft:</b> <span class="en">What we need is more time.</span></li><li><b>All/What ابتدای جمله:</b> <span class="en">All I want is a clear answer.</span></li></ul>
<h4>Fronting (ابتدای جمله آوردن)</h4><p><span class="en">This kind of behavior I will not tolerate.</span> · <span class="en">Never would I have imagined…</span></p>`,
[{en:"It is the process, not the outcome, that matters most.",fa:"این فرآیند است نه نتیجه که بیشتر اهمیت دارد."},
 {en:"What the team lacked was leadership, not talent.",fa:"آنچه تیم کم داشت رهبری بود، نه استعداد."}],
[{q:"«این تو بودی که اشتباه را دیدی»:",o:["You saw the mistake.","It was you who saw the mistake.","You were seeing…","Who saw, you did"],a:1},
 {q:"Wh-cleft کدام است؟",o:["It was late that we arrived","What we need is honesty","Never have I…","Not only…"],a:1},
 {q:"کدام fronting درست است؟",o:["This I don't accept never","This I will not accept.","Not accept I this will","Will not I accept this"],a:1}],
`<p>سه جملهٔ معمولی را با It-cleft بازنویسی کنید و تأکید را حس کنید. ${ico("glow",18)}</p>`),

L("x4","listening","C1","درک پادکست و سخنرانی آکادمیک",18,50,
`<p>در این سطح دیگر دنبال کلمه نیستید؛ دنبال <b>ساختار و نیت</b> گوینده می‌گردید.</p>
<h4>نشانه‌های ساختاری که باید بشنوید</h4><ul><li><span class="en">"To put it another way…"</span> → بازگویی = نکتهٔ کلیدی</li><li><span class="en">"The crucial point is…"</span> → هستهٔ بحث</li><li><span class="en">"This is where critics disagree."</span> → نقطهٔ اختلاف</li><li><span class="en">"To be fair…"</span> → می‌خواهد طرف مقابل را هم ببیند</li></ul>
<h4>روش ۳ گوش</h4><p><b>۱)</b> نقشهٔ ذهنی از موضوع · <b>۲)</b> شکار نقل‌قول و اعداد · <b>۳)</b> یادداشت ساختار (مقدمه/دعوا/نتیجه).</p>`,
[{en:"The speaker keeps returning to cost — clearly her main concern.",fa:"سخنران مدام به هزینه برمی‌گردد — واضح است دغدغهٔ اصلی‌اش همین است."},
 {en:"When she says \"to be fair\", she is about to acknowledge the other side.",fa:"وقتی می‌گوید «منصفانه بگویم»، می‌خواهد طرف مقابل را به رسمیت بشناسد."}],
[{q:"«The crucial point is…» یعنی:",o:["نکتهٔ حاشیه‌ای","نکتهٔ محوری","پایان بحث","شوخی"],a:1},
 {q:"بهترین کار برای پادکست آکادمیک:",o:["یک‌باره گوش دادن سریع","یادداشت ساختار + تکرار گوش دوم","ترجمهٔ همزمان ذهنی","فقط عنوان"],a:1},
 {q:"«This is where critics disagree» نشانهٔ…:",o:["اتفاق نظر","نقطهٔ اختلاف","پایان","تبلیغ"],a:1}],
`<p>یک پادکست ۱۰ دقیقه‌ای را دو گوش بدهید و ساختارش را یادداشت کنید. ${ico("headphones",18)}</p>`),

L("x5","idioms","C1","ثبات‌ها و ترکیب‌های آکادمیک",16,45,
`<p>بومی‌ها کلمات را تنها نمی‌شناسند؛ <b>در ثبات (collocation)</b> می‌شناسند:</p>
<ul><li><span class="en">conduct / carry out research</span> → انجام پژوهش</li><li><span class="en">reach a conclusion</span> → به نتیجه رسیدن</li><li><span class="en">raise a question</span> → طرح پرسش</li><li><span class="en">draw attention to</span> → توجه را جلب کردن</li><li><span class="en">pose a threat / risk</span> → تهدید ایجاد کردن</li><li><span class="en">implement a policy</span> → اجرای سیاست</li><li><span class="en">a significant proportion of</span> → بخش قابل توجهی از</li></ul>
<p>${ico("warn",18)} اشتباه رایج: ~~make a research~~ ✗ → <span class="en">conduct research</span> ✓</p>`,
[{en:"The study raises important questions about urban planning.",fa:"این پژوهش پرسش‌های مهمی دربارهٔ شهرسازی مطرح می‌کند."},
 {en:"A significant proportion of students prefer online resources.",fa:"بخش قابل توجهی از دانشجویان منابع آنلاین را ترجیح می‌دهند."}],
[{q:"درست‌ترین ترکیب:",o:["do a conclusion","reach a conclusion","take a conclusion","make conclusion"],a:1},
 {q:"«طرح پرسش»:",o:["ask a question (عمومی)","raise a question (رسمی)","put a question","open a question"],a:1},
 {q:"کدام غلط است؟",o:["implement a policy","pose a threat","conduct research","make research"],a:3}],
`<p>۷ ثبات این درس را در یک خلاصهٔ علمی ۵ جمله‌ای به کار ببرید. ${ico("book",18)}</p>`),

/* — ترم ۱۰ Star (C1) — */
L("y1","vocab","C1","مذاکره و کسب‌وکار بین‌المللی",17,48,
`<p>واژگان جلسه، قرارداد و مذاکره:</p>
<h4>کلیدواژه‌ها</h4><p><span class="chip en">proposal</span> <span class="chip en">terms and conditions</span> <span class="chip en">deadline</span> <span class="chip en">stakeholder</span> <span class="chip en">win-win</span> <span class="chip en">compromise</span> <span class="chip en">benchmark</span> <span class="chip en">due diligence</span> <span class="chip en">breakthrough</span></p>
<h4>جملات مذاکره‌ای</h4><ul><li><span class="en">Can we meet in the middle?</span></li><li><span class="en">That's beyond our budget right now.</span></li><li><span class="en">Let's put that on the table.</span></li></ul>`,
[{en:"Let's find a win-win solution that respects both deadlines.",fa:"بیایید راه‌حلی برد-برد پیدا کنیم که برای هر دو مهلت‌ها را محترم بدارد."},
 {en:"The stakeholders will review the proposal by Friday.",fa:"ذینفعان تا جمعه پیشنهاد را بررسی می‌کنند."}],
[{q:"«سازش» یعنی:",o:["compromise","benchmark","breakthrough","deadline"],a:0},
 {q:"«ذینفع»:",o:["stakeholder","shareholder? (سهام‌دار)","landholder","wayholder"],a:0},
 {q:"پاسخ مناسب به قیمت بالا:",o:["That's beyond our budget right now.","Nope.","Too much bye.","You crazy."],a:0}],
`<p>یک سناریوی قیمت‌زنی ۵ جمله‌ای با شریک تمرینی (یا جلوی آینه) بازی کنید. ${ico("duo",18)}</p>`),

L("y2","writing","C1","رزومه و نامهٔ پوششی",18,50,
`<p>رزومهٔ برنده = <b>نتیجه عددی</b>، نه فهرست وظایف.</p>
<h4>قانون CAR</h4><p class="en-box">Challenge ← Action ← Result<br><i>"Faced with falling sales (C), I redesigned the funnel (A), lifting conversions 27% in Q3 (R)."</i></p>
<h4>فعل‌های قدرت</h4><p><span class="chip en">spearheaded</span> <span class="chip en">streamlined</span> <span class="chip en">negotiated</span> <span class="chip en">delivered</span> <span class="chip en">optimized</span></p>
<h4>نامهٔ پوششی</h4><p>پاراگراف ۱: چرا این شرکت · پاراگراف ۲: شواهد شما · پاراگراف ۳: انگیزه و پایان.</p>`,
[{en:"Spearheaded a cross-team launch that cut delivery time by 40%.",fa:"رهبری راه‌اندازی بین‌تیمی که زمان تحویل را ۴۰٪ کم کرد."},
 {en:"I am drawn to your commitment to accessible design.",fa:"من مجذوب تعهد شما به طراحی در دسترس شده‌ام."}],
[{q:"کدام جملهٔ رزومه قوی است؟",o:["Responsible for sales.","Spearheaded a campaign that grew sales 30%.","Worked on marketing stuff.","Helped sometimes."],a:1},
 {q:"قانون CAR مخفف چیست؟",o:["Cost And Revenue","Challenge-Action-Result","Career And Resume","Client Action Report"],a:1},
 {q:"پاراگراف اول نامهٔ پوششی:",o:["داستان کودکی","چرا این شرکت","لیست مهارت‌ها","حقوق درخواستی"],a:1}],
`<p>سه دستاورد عددی از زندگی/درس‌تان را با فرمول CAR بنویسید. ${ico("case",18)}</p>`),

L("y3","speaking","C1","مذاکره و همکاری مؤدبانه",16,45,
`<p>حرفه‌ای‌ها نه می‌گویند بدون آنکه رابطه را بسوزانند:</p>
<h4>الگوهای نهٔ نرم</h4><ul><li><span class="en">I'm afraid that's not quite possible at this stage.</span></li><li><span class="en">I see where you're coming from; could we consider…?</span></li><li><span class="en">Let me come back to you on that.</span> → وقت خریدن</li></ul>
<h4>پیشنهاد جایگزین</h4><p><span class="en">What if we split the difference?</span> · <span class="en">How about we revisit this next quarter?</span></p>
<h4>تأیید و جمع‌بندی</h4><p><span class="en">So, if I understand correctly, we agree on…</span></p>`,
[{en:"I'm afraid that's not quite possible this month, but I can offer an extended timeline.",fa:"متأسفانه این ماه ممکن نیست، اما می‌توانم زمان بیشتری پیشنهاد دهم."},
 {en:"So, if I understand correctly, we agree on a 10% deposit.",fa:"پس اگر درست فهمیده باشم، روی ۱۰٪ ودیعه توافق کردیم."}],
[{q:"بهترین «نه»ی حرفه‌ای:",o:["No way.","I'm afraid that's not quite possible at this stage.","Impossible. Bye.","خیر مطلق."],a:1},
 {q:"«بگذارید بعداً جواب بدهم»:",o:["Let me come back to you on that.","Come back later maybe.","I don't answer.","Ask my boss bye."],a:0},
 {q:"جمع‌بندی توافق:",o:["So whatever we said…","So, if I understand correctly, we agree on…","I guess we kind of…","Deal I think maybe"],a:1}],
`<p>یک مذاکبهٔ سخت (حقوق، مهلت، تخفیف) را با این جملات تمرین کنید. ${ico("chat",18)}</p>`),

L("y4","grammar","C1","شرطی‌های پیشرفته و فرم مجازی",17,48,
`<p>فرم‌های شرطی فراتر از سه نوع اولیه:</p>
<h4>انواع کاربردی</h4><ul><li><b>شرطی نوع اول معکوس آینده:</b> <span class="en">Should you need help, call me.</span></li><li><b>Were to:</b> <span class="en">If the market were to collapse, we would adapt.</span> (فرض بسیار بعید)</li><li><b>Had/Should/Were حذف‌شده:</b> <span class="en">Had I known = If I had known</span></li><li><b>OrElse / but for:</b> <span class="en">But for your help, I would have failed.</span></li></ul>
<h4>مجازی پس اون فعل</h4><p><span class="en">I suggest he go now. · It is essential that she be informed.</span> (فعل ساده بدون to)</p>`,
[{en:"Should you require further details, please do not hesitate to contact us.",fa:"اگر به جزئیات بیشتری نیاز داشتید، در تماس با ما دریغ نکنید."},
 {en:"But for your timely warning, we would have missed the deadline.",fa:"اگر هشدار به‌موقع تو نبود، مهلت را از دست می‌دادیم."}],
[{q:"«اگر بازار فرو بپردازد (بعید)» رسمی‌ترین فرم:",o:["If the market falls","If the market were to fall","If the market will fall","When market falling"],a:1},
 {q:"«I suggest he ___ now» درست است:",o:["goes","to go","go","going"],a:2},
 {q:"معادل If I had known:",o:["Had I known","Knowing I had","I had known if","If had known I"],a:0}],
`<p>۵ جمله با Should you… و Were to و مجازی بنویسید؛ زبان رسمی‌تان آماده می‌شود. ${ico("crown",18)}</p>`),

L("y5","listening","C1","مصاحبهٔ کاری و وبینار",16,45,
`<p>در مصاحبه و وبینار باید <b>لحن، کنایه و اشاره‌ها</b> را بگیرید:</p>
<h4>عبارت‌هایی که پشت ظاهرشان معنی دیگری است</h4><ul><li><span class="en">"That's an interesting approach."</span> → ممکن است یعنی مخالفم!</li><li><span class="en">"We'll be in touch."</span> → پایان محترمانه، نه قول قطعی</li><li><span class="en">"Walk me through your reasoning."</span> → قدم‌به‌قدم توضیح بده</li></ul>
<h4>تمرین</h4><p>مصاحبه را <b>۲ بار</b> گوش کنید: بار اول برای لحن، بار دوم برای عبارت‌های دقیق و یادداشت‌برداری.</p>`,
[{en:"When the interviewer says \"walk me through it\", they want a step-by-step explanation.",fa:"وقتی مصاحبه‌کننده می‌گوید «قدم‌به‌قدم بگو»، توضیح مرحله‌به‌مرحله می‌خواهد."},
 {en:"\"We'll be in touch\" often ends an interview politely, not a promise.",fa:"«در تماس خواهیم بود» معمولاً پایان مؤدبانهٔ مصاحبه است، نه وعده."}],
[{q:"«Walk me through your reasoning» یعنی:",o:["سریع جواب بده","قدم‌به‌قدم توضیح بده","دوباره بخوان","بعداً بفرست"],a:1},
 {q:"«That's an interesting approach» ممکن است یعنی:",o:["موافقم","تردید/مخالفت مؤدبانه","شگفت‌زده مثبت قطعی","پایان"],a:1},
 {q:"بهترین تکنیک برای وبینار انگلیسی:",o:["یک‌بار سریع","دو گوش: لحن، بعد عبارت‌ها","فقط ترجمه","صرف‌نویسی ذهنی"],a:1}],
`<p>یک مصاحبهٔ واقعی یوتیوب را با زیرنویس انگلیسی تماشا و خلاصه کنید. ${ico("mic",18)}</p>`)
]);
DATA.lessons = DATA.lessons.concat([
L("n6","speaking","A1","در کلاس: دستورها و پرسش‌ها",14,38,
`<p>در کلاس زبان بیشترین جمله‌ها <b>دستوری</b> و <b>پرسشی</b> هستند؛ اگر این‌ها را سریع بفهمی، کلاس برایت می‌شود.</p>
<h4>دستورهای پرتکرار معلم</h4>
<ol><li><b>Open your book</b> — کتابت را باز کن</li><li><b>Repeat after me</b> — بعد از من تکرار کن</li><li><b>Work in pairs</b> — دوتایی کار کنید</li><li><b>Write it down</b> — یادداشت کن</li><li><b>Any questions?</b> — سؤالی هست؟</li></ol>
<h4>پرسش سریع</h4><p><span class="chip en">What does X mean?</span> <span class="chip en">How do you spell it?</span> <span class="chip en">Can you say that again?</span></p>`,
[{en:"Repeat after me: 'breakfast'.",fa:"بعد از من تکرار کن: «صبحانه»."},
 {en:"Excuse me, what does 'efficient' mean?",fa:"ببخشید، «efficient» یعنی چه؟"},
 {en:"Could you spell that for me, please?",fa:"لطفاً آن را برایم هجی کنید؟"}],
[{q:"معلم گفت: Work in pairs — منظور:",o:["به‌تنهایی بنویس","با یک نفر دیگه کار کن","بلند بخوان","استراحت کن"],a:1},
 {q:"برای پرسیدن معنی یک کلمه:",o:["What does it mean?","How much it cost?","Where is it?","Who is it?"],a:0},
 {q:"Any questions? یعنی:",o:["سؤال داری؟","بی‌سروصدا باش","متن را بنویس","کتاب را ببند"],a:0}],
`<p>در کلاس اول سراغ جمله‌های دستوری برو؛ با هر دستور یک بار بلند تکرار کن تا گوش‌ات به ریتم عادت کند. ${ico("check",18)}</p>`,1),

L("w4","writing","A2","پیامک و چت روزمره",14,40,
`<p>چت انگلیسی <b>کوتاه، شتاب‌زده و غیررسمی</b> است؛ قواعد نامهٔ رسمی اینجا شکسته می‌شوند.</p>
<h4>قواعد طلایی چت</h4>
<ol><li>جملهٔ کامل لازم نیست: <span class="en">Running late, start without me</span></li><li>مخفف‌ها: <span class="en">gonna · wanna · kinda · u</span></li><li>علامت‌ها: <span class="en">lol · btw · idk · on my way</span></li><li>شکلک ممنوع نیست ولی حرفه‌ای‌ها کم می‌گذارند</li></ol>
<h4>پاسخ‌های روزمره</h4><p><span class="chip en">Sounds good!</span> <span class="chip en">Let me check and get back to you.</span> <span class="chip en">Can we do tomorrow instead?</span></p>`,
[{en:"Hey, wanna grab coffee later?",fa:"هی، میای قهوه بخوریم بعداً؟"},
 {en:"On my way — be there in 10.",fa:"در راهم — ده دقیقه دیگه اونجام."},
 {en:"Sorry, something came up. Rain check?",fa:"متأسفم، یه کاری پیش اومد. بعداً؟"}],
[{q:"کدام گزینه مناسب چت است؟",o:["I am writing to inform you","Gonna be 5 min late","Please find attached","Yours faithfully"],a:1},
 {q:"btw در چت یعنی:",o:["به‌زودی","راستی، به‌قول","بهترین راه","بعداً می‌بینمت"],a:1},
 {q:"برای رد مؤدبانهٔ پیشنهاد دوست:",o:["No.","Can we do tomorrow instead?","Impossible.","That is incorrect."],a:1}],
`<p>در چت کوتاه بنویس؛ اگر جمله‌ات به «متأسفم، گرفتار شدم» رسید، پاسخ مؤدبانهٔ جایگزین بده نه «نه» خشک. ${ico("chat",18)}</p>`,2),

L("g15","grammar","B2","جایگاه قید در جمله",16,46,
`<p>قید جمله را <b>شکل می‌دهد</b>؛ جای قید، معنی را ظریف تغییر می‌دهد. رتبه‌بندی دقیق: <b>always → usually → often → sometimes → rarely → never</b>.</p>
<h4>قانون جایگاه</h4>
<ol><li>قید تک‌کلمه‌ای: معمولاً <b>بعد از فعل اصلی</b>، <b>قبل از be</b>، <b>بعد از اولین کمکی</b> — <span class="en">She often drinks tea. · He is always late. · I have never seen it.</span></li><li>قیدهای بلند (in the morning, at work): ابتدای یا انتهای جمله — <span class="en">We usually meet at the weekend.</span></li><li>قیدهای تأکیدی (already, just, yet): حال کامل نزدیک فعل — <span class="en">I've already finished.</span></li></ol>
<h4>تلهٔ رایج</h4><p><span class="en">I go always</span> ✗ → <span class="en">I always go</span> ✓</p>`,
[{en:"He rarely checks his email on weekends.",fa:"به‌ندرت آخر هفته ایمیلش را چک می‌کند."},
 {en:"The train has already left.",fa:"قطار قبلاً حرکت کرده."},
 {en:"We sometimes drive, but mostly we walk.",fa:"گاهی رانندگی می‌کنیم، ولی معمولاً پیاده می‌رویم."}],
[{q:"جای درست قید: She ___ speaks three languages.",o:["speaks three sometimes","sometimes speaks three","three speaks sometimes","speaks three languages sometimes"],a:1},
 {q:"«I have never been there» — قید کجاست؟",o:["ابتدای جمله","بین have و been","بعد از been","پایان جمله"],a:1},
 {q:"کدام درست است؟",o:["I am agree often with you.","I often agree with you.","I agree often I with you.","Often I am agree with you."],a:1}],
`<p>قید تک‌کلمه‌ای را مثل «سنجاق» ببین: به فعل چسبیده، نه اول جمله. برای تأکید، قید منفی را اول جمله بگذار: <span class="en">Never have I seen such a view.</span>`,4),

L("x6","writing","C1","خلاصهٔ اجرایی (Executive Summary)",18,54,
`<p>خلاصهٔ اجرایی برای مدیرانی است که <b>۳۰ ثانیه</b> وقت دارند؛ هدف: تصمیم، نه توضیح کامل.</p>
<h4>فرمول BLUF (Bottom Line Up Front)</h4>
<ol><li>خط اول: <b>نتیجه/پیشنهاد اصلی</b> — <span class="en">We recommend expanding the pilot.</span></li><li>سه نقطهٔ کلیدی با عدد: <span class="en">cost −18%, retention +12%, timeline Q3</span></li><li>ریسک + راه‌حل یک‌خطی</li><li>درخواست تصمیم: <span class="en">Approval needed by Friday.</span></li></ol>
<h4>زبان ویژه</h4><p><span class="chip en">key takeaway</span> <span class="chip en">on balance</span> <span class="chip en">the bottom line is…</span> <span class="chip en">subject to approval</span></p>`,
[{en:"Bottom line: the pilot reduced costs by 18% in six weeks.",fa:"خط پایین ماجرا: آزمایشی هزینه‌ها را در شش هفته ۱۸٪ کم کرد."},
 {en:"On balance, the benefits outweigh the risks.",fa:"در مجموع، فایده‌ها بر خطرها می‌چربند."},
 {en:"We need your approval by Friday to stay on schedule.",fa:"برای هم‌زمان ماندن، تأیید شما تا جمعه لازم است."}],
[{q:"بهترین خط اول خلاصهٔ اجرایی:",o:["پیشینهٔ شرکت","نتیجه و پیشنهاد اصلی","فهرست اسامی","تاریخچهٔ بازار"],a:1},
 {q:"BLUF یعنی:",o:["پایین را بالا بیاور","خط پایین را اول بگو","بلند فکر کن","خلاصهٔ بلند"],a:1},
 {q:"«subject to approval» یعنی:",o:["رد شده","مشروط به تأیید","در دست بررسی نهایی","قطعی شده"],a:1}],
`<p>خلاصهٔ اجرایی را <b>آخر</b> بنویس، بعد از متن کامل؛ هر جمله باید یا عدد داشته باشد یا تصمیم. حذف کن هرچه خواننده را کند کند.`,5),

L("x7","listening","C1","تحلیل سخنرانی خبری و تحلیلی",18,52,
`<p>در پادکست و خبر، سرعت بالاست و خبر در <b>بافت</b> پنهان می‌شود؛ به‌جای هر کلمه، به <b>اسکلت</b> گوش بده.</p>
<h4>اسکلت خبر</h4>
<ol><li><b>Lead</b>: چه شد؟ (who did what)</li><li><b>Context</b>: چرا مهم است؟</li><li><b>Quote</b>: چه کسی چه گفت؟</li><li><b>What next</b>: چه می‌شود؟</li></ol>
<h4>نشانه‌های مسیر</h4><p><span class="chip en">however</span> (چرخش) · <span class="chip en">according to</span> (منبع) · <span class="chip en">in the wake of</span> (پس از رویداد) · <span class="chip en">is expected to</span> (پیش‌بینی)</p>`,
[{en:"In the wake of the election, markets steadied.",fa:"در پس انتخابات، بازارها تثبیت شدند."},
 {en:"Officials are expected to announce a review.",fa:"انتظار می‌رود مقامات بازبینی اعلام کنند."},
 {en:"The policy, however, has drawn sharp criticism.",fa:"با این حال، این سیاست انتقادات تندی برانگیخته."}],
[{q:"اولین بخش خبر معمولاً:",o:["نظر شخصی خبرنگار","چه اتفاقی افتاده","تاریخچهٔ کامل","آیندهنگری"],a:1},
 {q:"«however» در خبر نشانهٔ:",o:["تأیید نهایی","چرخش و تضاد","منبع خبر","پایان گزارش"],a:1},
 {q:"بهترین تمرین روزانه:",o:["ترجمهٔ هر کلمه","یادداشت فقط سرخط‌ها","حفظ متن","نوشتن خلاصهٔ بلند"],a:1}],
`<p>یک خبر ۵ دقیقه‌ای را دو بار گوش بده: بار اول فقط سرخط‌ها را بنویس، بار دوم نقل‌قول‌ها را. بعد از یک هفته سرعت گوش‌ات جهش می‌کند. ${ico("headphones",18)}</p>`,5),

L("y6","speaking","C1","سخنرانی کلیدی: جلب مخاطب",18,54,
`<p>سخنرانی کلیدی (keynote) با اسلاید نیست؛ با <b>روایت</b> و <b>ریتم</b> جلو می‌رود.</p>
<h4>ساختار ۱۰ دقیقه‌ای</h4>
<ol><li><b>قلاب</b> در ۲۰ ثانیه: سؤال، آمار شوکه‌کننده یا داستان کوتاه</li><li>سه پیام (نه بیشتر) — هر پیام یک جملهٔ کلیدی قابل نقل</li><li>میان‌پل: <span class="en">But here's the interesting part…</span></li><li>پایان: بازگشت به قلاب + دعوت به اقدام</li></ol>
<h4>کنترل لحن</h4><p><span class="chip en">Let me take you back to…</span> <span class="chip en">Bear with me for a moment.</span> <span class="chip en">I'll leave you with this.</span></p>`,
[{en:"Let me take you back to the morning everything changed.",fa:"بگذارید شما را به صبحی ببرم که همه‌چیز عوض شد."},
 {en:"But here's the interesting part: the data tells a different story.",fa:"ولی نکتهٔ جالب اینجاست: داده‌ها روایت دیگری می‌گویند."},
 {en:"I'll leave you with this question: what would you do first?",fa:"با این سؤال شما را می‌گذارم: اول چه می‌کردید؟"}],
[{q:"قلاب خوب سخنرانی:",o:["سلام رسمی بلند","داستان/آمار شوکه‌کننده","عذرخواهی","معرفی رزومه"],a:1},
 {q:"تعداد پیام اصلی یک سخنرانی ۱۰ دقیقه‌ای:",o:["۷ تا","سه تا","یکی","حداقل ده"],a:1},
 {q:"«I'll leave you with this» نقشش:",o:["شروع بحث","پایان ماندگار","عذرخواهی","توضیح فنی"],a:1}],
`<p>سخنرانی را بلند تمرین کن و ضبط کن؛ جایی که نفس‌ات برید یا «um» زیاد شد، همان نقطهٔ بازنویسی است. هر ۲۰ ثانیه یک تغییر لحن بگذار.`,6),

L("y7","vocab","C1","واژگان مالی و اقتصاد روز",18,52,
`<p>خبر مالی با این کلمات می‌چرخد؛ دانستنشان یعنی فهم تیترها بدون دیکشنری.</p>
<h4>ستون‌ها</h4>
<ol><li><b>رشد/کاهش</b>: <span class="en">surge · dip · plateau · rebound · slide</span></li><li><b>سیاست پولی</b>: <span class="en">interest rate · inflation · stimulus · tightening</span></li><li><b>شرکت</b>: <span class="en">revenue · profit margin · merger · acquisition · IPO</span></li><li><b>ارز</b>: <span class="en">appreciate · depreciate · hold steady</span></li></ol>
<h4>جمله‌های خبری</h4><p><span class="chip en">Shares surged after the announcement.</span> <span class="chip en">Inflation held steady at 3%.</span></p>`,
[{en:"The currency appreciated against the dollar.",fa:"ارز در برابر دلار ارزش گرفت."},
 {en:"Interest rates are expected to stay unchanged.",fa:"انتظار می‌رود نرخ بهره ثابت بماند."},
 {en:"Revenue grew, but profit margins narrowed.",fa:"درآمد رشد کرد، اما حاشیه سود باریک شد."}],
[{q:"«plateau» در اقتصاد یعنی:",o:["جهش ناگهانی","ثبات پس از رشد","سقوط آزاد","ورشکستگی"],a:1},
 {q:"merger و acquisition مربوط به:",o:["حقوق مالیاتی","ادغام و تملک شرکت‌ها","نرخ بهره","بودجهٔ خانوار"],a:1},
 {q:"کدام کلمه یعنی «کند شدن رشد»؟",o:["surge","narrow","plateau","rebound"],a:2}],
`<p>هر روز یک تیتر مالی از رویترز یا بی‌بی‌سی بخوان و ۵ کلمهٔ تازه را با جملهٔ خودش ذخیره کن؛ بعد از دو هفته تیترها روان می‌شوند.`,6),

L("g15b","grammar","B2","حتی اگر / حتی با اینکه",15,44,
`<p>دو اتصال‌دهندهٔ که بین «شرط» و «واقعیت» پل می‌زنند؛ اشتباه‌گرفتن‌شان معنی را برعکس می‌کند.</p>
<h4>تفاوت کلیدی</h4>
<ol><li><b>even if</b> = فرض/احتمال (شرطی): <span class="en">Even if it rains, we'll go.</span> (شاید ببارد، می‌رویم)</li><li><b>even though</b> = واقعیت (گذشته/حال): <span class="en">Even though it rained, we went.</span> (بارید، رفتیم)</li><li><b>even when</b> = هر وقت/در بافت زمانی: <span class="en">He smiles even when he's tired.</span></li></ol>
<h4>ترکیب‌ها</h4><p><span class="chip en">even so</span> (با این حال) · <span class="chip en">even then</span> (با این وجود)</p>`,
[{en:"Even if I had more time, I wouldn't waste it.",fa:"حتی اگر وقت بیشتری داشتم، تلفش نمی‌کردم."},
 {en:"Even though the traffic was awful, we arrived on time.",fa:"با اینکه ترافیک وحشتناک بود، سر وقت رسیدیم."},
 {en:"She keeps practicing, even when she's exhausted.",fa:"حتی وقتی کاملاً خسته است، باز تمرین می‌کند."}],
[{q:"«even if» معمولاً با کدام حالت می‌آید؟",o:["واقعیت قطعی","فرض و احتمال","گذشتهٔ دور","سوال"],a:1},
 {q:"Even though it was late, they kept working — یعنی:",o:["دیر شد و کار را رها کردند","واقعاً دیر بود و کار کردند","شاید دیر شود","هرگز دیر نشد"],a:1},
 {q:"کدام درست است؟",o:["Even if he is here, I won't talk (fact known).","Even though he is here, I won't talk (fact known).","Even if he is here, I won't talk — always fact.","Even though, I won't talk."],a:1}],
`<p>تست سریع: اگر «درست است و اتفاق افتاده» → even though؛ اگر «احتمال/فرض» → even if. ${ico("target",18)}</p>`,4),

L("s8","speaking","B2","توافق و اختلاف مودبانه در جلسه",16,45,
`<p>اختلاف نظر در انگلیسی باید <b>نه-person</b> بماند؛ حمله به شخص = باخت بحث.</p>
<h4>لایه‌های مخالفت</h4>
<ol><li>نرم: <span class="en">I see your point, but…</span></li><li>میانه: <span class="en">I'm not entirely convinced that…</span></li><li>محکم: <span class="en">I have to disagree — the data suggests otherwise.</span></li></ol>
<h4>پل‌سازی</h4><p><span class="chip en">That's fair.</span> <span class="chip en">Let's meet halfway.</span> <span class="chip en">Can I push back on that gently?</span></p>`,
[{en:"I see your point, but have we considered the cost?",fa:"نکته‌ات را می‌فهمم، اما به هزینه فکر کرده‌ایم؟"},
 {en:"I'm not entirely convinced that the timeline is realistic.",fa:"مطمئن نیستم جدول زمانی واقع‌بینانه باشد."},
 {en:"Let's meet halfway on the delivery date.",fa:"بیایید روی تاریخ تحویل به میانه برسیم."}],
[{q:"بهترین شروع مخالفت:",o:["You're wrong.","I see your point, but…","This is stupid.","No way."],a:1},
 {q:"«Can I push back gently?» لحن:",o:["تهاجمی","مؤدبانهٔ محکم","منفعل","طنز"],a:1},
 {q:"پایان سازندهٔ اختلاف:",o:["قطع بحث","تعیین قاضی بیرونی","پیشنهاد میانه","تهدید"],a:2}],
`<p>قانون طلایی: اول جملهٔ طرف مقابل را بازگو کن (نمایش فهم)، بعد «اما» بیاور؛ نیمی از جلسه‌ها همین‌جا حل می‌شوند.`,4)
]);
DATA.lessons = DATA.lessons.concat([
L("z5","writing","C2","سبک آکادمیک: از ساده تا دقیق",19,55,
`<p>نوشتهٔ سطح بالا با «کلمات سخت» ساخته نمی‌شود؛ با <b>دقت، تراکم و اجتناب از اغراق</b> ساخته می‌شود.</p>
<h4>چهار اصل</h4>
<ol><li>ادعای بی‌قید ممنوع: <span class="en">obviously</span> → <span class="en">the evidence suggests</span></li><li>اسم‌سازی رسمی: <span class="en">we decided → our decision</span></li><li>وابستگی منطقی: <span class="en">therefore · hence · whereby</span></li><li>ویرایش قاتل: هر واژه‌ای که بار ندارد حذف</li></ol>
<h4>مقایسه</h4>
<p><span class="en">A lot of people think the plan is bad.</span> ✗<br>
<span class="en">Critics contend the plan is unsustainable.</span> ✓</p>`,
[{en:"The findings lend support to this hypothesis.",fa:"یافته‌ها به این فرضیه دامن می‌زند."},
 {en:"This interpretation is not without merit.",fa:"این برداشت بی‌بها نیست (ظرفیت دارد)."},
 {en:"Such behaviour is indicative of deeper issues.",fa:"چنین رفتاری نشانهٔ مسائل عمیق‌تر است."}],
[{q:"بهترین جایگزین «A lot of people think»:",o:["Many folks say","It is widely argued that","Lotsa people","Everyone knows"],a:1},
 {q:"«not without merit» یعنی:",o:["بی‌ارزش","کاملاً بی‌نقص","ظرفیت و ارزشی دارد","رد شده"],a:2},
 {q:"ویرایش قاتل یعنی:",o:["حذف بارِ‌بی‌واژه","افزودن مترادف","کوتاه کردن حروف","شمارش کلمات"],a:0}],
`<p>متن قبلی‌ات را بردار و واژه‌های پُرکننده (very, really, thing, stuff) را حذف کن؛ اگر جمله قوی‌تر شد، یعنی در مسیر درستی.`,7),

L("z6","listening","C2","انگلیسی جهانی: لهجه‌ها و واژگان",19,53,
`<p>انگلیسی دیگر مال هیچ کشوری نیست؛ هدف: <b>فهم لهجه‌های مختلف بدون از دست دادن محتوا</b>.</p>
<h4>نقشهٔ سریع</h4>
<ol><li><b>بریتانیایی</b>: <span class="en">queue · lift · fortnight · quite good (=خوب)</span></li><li><b>آمریکایی</b>: <span class="en">line · elevator · two weeks · pretty good</span></li><li><b>بین‌المللی</b>: <span class="en">deadline · feedback · stakeholder — مشترک همه</span></li></ol>
<h4>چیزی که واقعاً مهم است</h4>
<p>ریتم و <b>کشیده‌شدن واژه‌ها</b> بیشتر از تلفظ حروف یک‌واژه گمراه‌کننده است: <span class="en">toˌmáhto</span> در برابر <span class="en">ˈtweɪnti</span> را بشناس، بقیه را با تکرار.</p>`,
[{en:"We queued for half an hour to get into the lift.",fa:"نیم ساعت در صف ایستادیم تا آسانسور بگیریم."},
 {en:"The feedback was pretty good, all things considered.",fa:"بازخورد خوبی بود، با در نظر گرفتن همه‌چیز."},
 {en:"Could you say that once more, a bit slower?",fa:"لطفاً یک بار دیگه بگو، کمی آهسته‌تر؟"}],
[{q:"«queue» در بریتانیا یعنی:",o:["صف","بلیط","آسانسور","انتظار تلفنی"],a:0},
 {q:"بهترین راه فهم لهجهٔ ناآشنا:",o:["حفظ لهجه","تمرکز بر ریتم و تکرار","لغت‌نامهٔ لهجه","قطع گوش دادن"],a:1},
 {q:"کدام واژگان بین‌المللی‌ترند؟",o:["fortnight · lift","elevator · line","deadline · feedback","maths · holiday"],a:2}],
`<p>هر هفته ۱۵ دقیقه با یک لهجهٔ جدید (پادکست استرالیایی، سریال بریتانیایی، خبر هندی انگلیسی) کار کن؛ قرار نیست تقلید کنی، فقط باید گوش‌ات عادت کند. ${ico("globe",18)}</p>`,7),

L("m5","writing","C2","نقد ادبی مختصر: راوی و زاویه دید",19,55,
`<p>نقد ادبی یعنی گزارشِ <b>چگونگی اثر</b>، نه خلاصهٔ داستان.</p>
<h4>ابزار تحلیل</h4>
<ol><li><b>راوی</b>: اول‌شخص محدود؟ سوم‌شخص دانای کل؟ چندصدایی؟</li><li><b>لحن</b>: طنز تلخ، خنثی، پرخاشگر</li><li><b>نماد</b>: شیء تکرارشده چه باری حمل می‌کند؟</li><li><b>ساختار</b>: تکرار، شکستن زمان، پایان باز</li></ol>
<h4>جعبه‌ابزار جمله</h4>
<p><span class="chip en">The narrator's limited perspective forces…</span>
<span class="chip en">This recurring image underscores…</span>
<span class="chip en">The ambiguity of the ending invites…</span></p>`,
[{en:"The first-person narration traps the reader in the hero's delusion.",fa:"روایت اول‌شخص خواننده را در توهم قهرمان زندان می‌کند."},
 {en:"The recurring clock symbolizes the fear of lost time.",fa:"ساعت تکرارشونده نماد ترس از زمان ازدست‌رفته است."},
 {en:"The open ending invites the reader to complete the moral.",fa:"پایان باز خواننده را به تکمیل پیام اخلاقی فرامی‌خواند."}],
[{q:"نقد خوب اول:",o:["خلاصهٔ کامل داستان","تعیین خوب/بد بودن","تحلیل شگرد و تأثیر","زندگی‌نامهٔ نویسنده"],a:2},
 {q:"راوی محدود یعنی:",o:["همه‌چیز را می‌داند","فقط آنچه خودش دیده","بی‌طرف کامل","دیوانه"],a:1},
 {q:"نماد در نقد:",o:["قهرمان داستان","نمونه‌ای از نمادینه‌سازی مضمون","ژانر اثر","عنوان کتاب"],a:1}],
`<p>یک داستان کوتاه ایرانی یا انگلیسی بردار و فقط دربارهٔ «زاویه دید» یک پاراگراف بنویس؛ همین تمرین، ورود به نقد ادبی است.`,8),

L("m6","listening","C2","مستند و گزارش: درک روایت",18,52,
`<p>مستند با صدای راوی روایت می‌شود؛ مهارت کلیدی: <b>دنبال کردن خط سیر استدلال</b> نه تک‌تک واژه‌ها.</p>
<h4>چهار مرحلهٔ گوش‌دادن</h4>
<ol><li><b>گام اول (۲ دقیقه اول)</b>: لحن + موضوع + راوی کیست؟</li><li><b>نقاط عطف</b>: <span class="en">What happened next was unexpected…</span></li><li><b>شواهد</b>: اعداد، نقل‌قول، تاریخ</li><li><b>جمع‌بندی خودت</b>: یک جمله بعد از پایان</li></ol>
<h4>نشانه‌های روایی</h4><p><span class="chip en">fast forward to…</span> · <span class="chip en">little did he know…</span> · <span class="chip en">the turning point came when…</span></p>`,
[{en:"Fast forward two years, and the village had changed.",fa:"دو سال جلو برو، روستا عوض شده بود."},
 {en:"Little did she know the letter would change everything.",fa:"نمی‌دانست نامه همه‌چیز را عوض خواهد کرد."},
 {en:"The turning point came when the data was published.",fa:"نقطهٔ عطف زمانی رسید که داده‌ها منتشر شد."}],
[{q:"در دو دقیقهٔ اول مستند دنبال چه باشیم؟",o:["تک‌تک واژه‌ها","لحن و موضوع کلی","کلمات سخت","ترجمهٔ ذهنی"],a:1},
 {q:"«little did he know» ساختار:",o:["سوالی","وارونهٔ تأکیدی","مجهول","شرطی"],a:1},
 {q:"بهترین جمع‌بندی بعد از مستند:",o:["یک جملهٔ خودت","متن کامل انگلیسی","فهرست واژه‌ها","هیچ"],a:0}],
`<p>پس از هر قسمت، دوربین را خاموش کن و ۳۰ ثانیه بلند بگو: داستان چه بود، نتیجه چه شد؛ این تمرین هم شنیدن را هم صحبت کردن را می‌سازد.`,8),

L("e5","vocab","C2","آیلتس Reading: متن در بافت",19,54,
`<p>در ریدینگ آیلتس وقت کم است؛ رمز: <b>خواندن فعال با پیش‌بینی</b>، نه ترجمه.</p>
<h4>روش SQ3R سبک</h4>
<ol><li><b>Scan</b> تیتر و جملهٔ اول هر پاراگراف (۳۰ ثانیه)</li><li><b>Question</b>: سؤال را بخوان، کلیدواژه را مشخص کن</li><li><b>Read</b> فقط پاراگراف هدف</li><li><b>Verify</b>: گزینه باید با متن «هم‌معنی» باشد، نه تک‌واژه</li></ol>
<h4>تله‌ها</h4>
<p><span class="en">all/always/never</span> معمولاً نادرست‌اند · <span class="en">some/can/may</span> معمولاً درست — مگر متن برعکس بگوید.</p>`,
[{en:"The passage suggests that urban gardens can reduce heat.",fa:"متن می‌گوید باغ‌های شهری می‌توانند گرما را کم کنند."},
 {en:"The word 'plausible' here most nearly means believable.",fa:"واژهٔ «plausible» در اینجا یعنی باورپذیر."},
 {en:"Skimming means reading only for the main idea.",fa:"اسکیمینگ یعنی خواندن فقط برای ایدهٔ اصلی."}],
[{q:"بهترین ترتیب در ریدینگ آیلتس:",o:["ترجمهٔ هر خط","اسکن، سؤال، هدف، راستی‌آزمایی","حفظ متن","نوشتن خلاصه اول"],a:1},
 {q:"اگر متن some گفته و گزینه all:",o:["درست است","غلط است — اغراق","بستگی دارد","هم‌معنی است"],a:1},
 {q:"«هم‌معنی در بافت» یعنی:",o:["شباهت ظاهری کلمه","همان معنی در همان جمله","ترجمهٔ لغوی","کلمهٔ نادر"],a:1}],
`<p>سه متن تمرینی ریدینگ بگیر و فقط ۲۰ دقیقه وقت بگذار؛ بعد پاسخ‌ها را با «کجای متن» توجیه کن — توجیه مهم‌تر از خود پاسخ است.`,9),

L("e6","writing","C2","موضوعات پرتکرار Task 2",19,55,
`<p>نمرهٔ Writing با <b>ایدهٔ پخته</b> می‌آید؛ ایدهٔ پخته یعنی مثال مشخص + علت ریشه‌ای.</p>
<h4>شش خانوادهٔ موضوعی</h4>
<ol><li><b>آموزش</b>: تخصصی‌شدن، فناوری در کلاس، ارزش مدرک</li><li><b>کار</b>: دورکاری، تعادل زندگی، ربات‌ها</li><li><b>شهر/محیط</b>: حمل‌ونقل، زباله، سبزشدن</li><li><b>سلامت</b>: غذا، ورزش اجباری، سلامت روان</li><li><b>فرهنگ</b>: موزه رایگان، جهانی‌شدن، زبان‌ها</li><li><b>قانون/اخلاق</b>: حفظ حریم خصوصی، نظارت، مجازات</li></ol>
<h4>ژانر سؤال‌ها</h4>
<p><span class="en">Discuss both views · To what extent do you agree? · Causes + solutions · Advantages outweigh?</span></p>`,
[{en:"A balanced answer acknowledges the opposing view before rebutting it.",fa:"پاسخ متوازن دیدگاه مقابل را پیش از رد کردن به رسمیت می‌شناسد."},
 {en:"The main cause is economic; the root cause is inequality.",fa:"علت اصلی اقتصادی است؛ علت ریشه‌ای نابرابری."},
 {en:"For instance, a city like Copenhagen invested in cycling lanes.",fa:"مثلاً شهری مثل کپنهاگ در مسیر دوچرخه سرمایه‌گذاری کرد."}],
[{q:"پرداختن به هر دو دیدگاه در Discuss:",o:["الزامی است","فقط موافق","اختیاری اگر خواستی","ممنوع"],a:0},
 {q:"مثال خوب:",o:["کلی و انتزاعی","مشخص با نام مکان/عدد","داستان بلند شخصی","تکرار تعریف"],a:1},
 {q:"ریشهٔ مشکل معمولاً در کدام پاراگراف؟",o:["مقدمه","بدنهٔ دوم","نتیجه‌گیری","عنوان"],a:1}],
`<p>برای هر شش خانواده، یک «بانک ایده» دوستدنی بساز: هر موضوع ۲ علت + ۲ راه‌حل + ۱ مثال؛ روز امتحان فقط استخراج می‌کنی.`,9),

L("e7","writing","C2","Writing Task 1: نمودارها و روندها",18,53,
`<p>Task 1 = <b>گزارش بی‌طرف</b> با زبان روند؛ نظر شخصی ممنوع.</p>
<h4>ساختار چهارپاراگرافی</h4>
<ol><li><b>بازنویسی سؤال</b> (۱ جمله)</li><li><b>Overview</b>: ۲ روند اصلی/نقطهٔ برجسته (بدون عدد ریز)</li><li><b>پاراگراف ۱</b>: جزئیات گروه اول با عدد</li><li><b>پاراگراف ۲</b>: جزئیات گروه دوم + مقایسه</li></ol>
<h4>زبان روند</h4>
<p><span class="chip en">surged · peaked at · plummeted · leveled off · fluctuated around</span>
<span class="chip en">by contrast · a fivefold increase</span></p>`,
[{en:"Overall, car use rose steadily while rail use declined.",fa:"در مجموع، استفاده از خودرو پیوسته رفت و استفاده از قطار کاهش یافت."},
 {en:"Figures peaked at 80% in 2015 before leveling off.",fa:"ارقام در ۲۰۱۵ به اوج ۸۰٪ رسید و بعد ثابت شد."},
 {en:"By contrast, cycling accounted for only 4%.",fa:"در مقابل، دوچرخه‌سواری تنها ۴٪ را شامل می‌شد."}],
[{q:"Overview باید:",o:["پر از عدد باشد","دو روند اصلی بدون جزئیات ریز","نظر شخصی باشد","تکرار سؤال"],a:1},
 {q:"«peaked at» یعنی:",o:["حداقل شد","به اوج رسید","صفر شد","شروع شد"],a:1},
 {q:"نظر شخصی در Task 1:",o:["الزامی","اختیاری","ممنوع","فقط در پایان"],a:2}],
`<p>یک نمودار واقعی از خبر را بردار و فقط در ۵ دقیقه overview بنویس؛ اگر دو روند اصلی را در یک جمله گرفتی، نیمی از نمره را بسته‌ای.`,9),

L("p5","speaking","C2","جلسهٔ عددی و ارائهٔ بودجه",19,55,
`<p>در جلسهٔ مالی، زبان باید <b>دقیق و مشروط</b> باشد؛ اعداد بدون قید، دروغ‌اند.</p>
<h4>عبارت‌های کلیدی</h4>
<ol><li><b>پیش‌بینی</b>: <span class="en">We project a 7% uplift next quarter.</span></li><li><b>شرط</b>: <span class="en">Provided costs stay flat, we break even by June.</span></li><li><b>دامنه</b>: <span class="en">The estimate ranges between $2.1M and $2.4M.</span></li><li><b>ریسک</b>: <span class="en">The downside scenario assumes a 10% dip in demand.</span></li></ol>
<h4>واژه‌های اجباری</h4>
<p><span class="chip en">break even</span> · <span class="chip en">runway</span> · <span class="chip en">burn rate</span> · <span class="chip en">upside/downside</span></p>`,
[{en:"We project a 7% uplift, provided costs stay flat.",fa:"پیش‌بینی ۷٪ رشد داریم، مشروط بر ثابت ماندن هزینه‌ها."},
 {en:"The estimate ranges between 2.1 and 2.4 million.",fa:"برآورد بین ۲.۱ تا ۲.۴ میلیون در نوسان است."},
 {en:"Our runway is nine months at the current burn rate.",fa:"با نرخ فعلی سوختن، دو ماه/نه ماه دوام داریم."}],
[{q:"«break even» یعنی:",o:["سود خالص","به سرحد سود و زیان برابر رسید","ورشکستن","رشد انفجاری"],a:1},
 {q:"کدام قید اعداد را صادقانه می‌کند؟",o:["قطعاً همیشه","provided / roughly","احتمالاً هرگز","اصلاً"],a:1},
 {q:"runway در کسب‌وکار:",o:["مسیر فرود","مدت ماندگاری پول نقد","درآمد تکرارشونده","حاشیه سود"],a:1}],
`<p>هر عددی که در جلسه می‌گویی، یک قید کنارش بگذار (roughly / projected / subject to audit)؛ اعتمادسازی از دقت شروع می‌شود، نه قاطعیت کور.`,10),

L("p6","speaking","C2","شبکه‌سازی و Small Talk حرفه‌ای",18,53,
`<p>Networking با ارائهٔ رزومه شروع نمی‌شود؛ با <b>کنجکاوی صادقانه</b> شروع می‌شود.</p>
<h4>اسکلت مکالمهٔ سه‌دقیقه‌ای</h4>
<ol><li><b>باز کردن</b>: <span class="en">What brings you to the event?</span></li><li><b>کاوش</b>: <span class="en">What's the most interesting project you're working on?</span></li><li><b>پیوند</b>: <span class="en">That reminds me of…</span> + اشتراک واقعی</li><li><b>بستن محترمانه</b>: <span class="en">I'd love to continue this — may I add you on LinkedIn?</span></li></ol>
<h4>ممنوعیت‌ها</h4>
<p>سؤال مستقیم دربارهٔ حقوق/سن · قطع کردن صحبت · فروش زودهنگام.</p>`,
[{en:"What brings you to the event today?",fa:"چه چیزی شما را امروز به این رویداد آورد؟"},
 {en:"What's the most interesting project you're working on?",fa:"جالب‌ترین پروژه‌ای که روش کار می‌کنید چیه؟"},
 {en:"I'd love to continue this — may I add you on LinkedIn?",fa:"دوست دارم ادامه بدهیم — در لینکدین اضافه‌تان کنم؟"}],
[{q:"بهترین بازکنندهٔ مکالمه:",o:["شغلت چیه؟","چه چیزی شما را آورده؟","حقوقت چقدره؟","از کجایی؟"],a:1},
 {q:"پیوند یعنی:",o:["وصل کردن اینترنت","یافتن اشتراک واقعی","تعویض کارت","پایان صحبت"],a:1},
 {q:"بستن مکالمه:",o:["رفتن بی‌خداحافظی","دعوت به ادامهٔ ارتباط با اجازه","دادن تلفن اجباری","انتقاد مودبانه"],a:1}],
`<p>هدف شبکه‌سازی «فروش» نیست؛ هدف یک نفر جالب در هفته است. سه سؤال بالا را حفظ کن و یک جملهٔ اشتراک خودت را از قبل آماده داشته باش.`,10),

L("p7","grammar","C2","۱۵ اشتباه رایجِ پیشرفته‌ها",19,56,
`<p>وقتی سطح بالا می‌آید، اشتباه‌ها ظریف‌تر می‌شوند — دقیقاً همین‌ها نمره را می‌خورند.</p>
<h4>ده مورد اول (در درس) · پنج مورد در جمع‌بندی</h4>
<ol>
<li><span class="en">I am agree</span> ✗ → <span class="en">I agree</span></li>
<li><span class="en">discuss about</span> ✗ → <span class="en">discuss</span> (بدون about)</li>
<li><span class="en">in the morning of Monday</span> ✗ → <span class="en">on Monday morning</span></li>
<li><span class="en">explain me</span> ✗ → <span class="en">explain to me</span></li>
<li><span class="en">I look forward to hear</span> ✗ → <span class="en">to hearing</span></li>
<li><span class="en">more better</span> ✗ → <span class="en">better</span></li>
<li><span class="en">Although…, but…</span> ✗ → فقط یکی</li>
<li><span class="en">Since 3 years</span> ✗ → <span class="en">for 3 years</span></li>
<li><span class="en">I have visited him yesterday</span> ✗ → <span class="en">visited (past simple)</span></li>
<li><span class="en">the most easiest</span> ✗ → <span class="en">the easiest</span></li>
</ol>`,
[{en:"We discussed the budget for two hours.",fa:"دو ساعت دربارهٔ بودجه بحث کردیم (نه discuss about)."},
 {en:"I look forward to hearing from you.",fa:"مشتاق شنیدن از شما هستم (to + اسم)."},
 {en:"Although the data was limited, the conclusion held.",fa:"با اینکه داده محدود بود، نتیجه پابرجا ماند (بدون but)."}],
[{q:"کدام درست است؟",o:["I look forward to hear","I look forward to hearing","I look forward hear","I am look forward to hearing"],a:1},
 {q:"«explain» با:",o:["explain me","explain to me","explain for me","explain about me"],a:1},
 {q:"«Although…, but…» چرا غلط است؟",o:["معنی ندارد","هر دو یکی لازم دارند","فقط در مکالمه درست است","در گذشته غلط است"],a:1}],
`<p>این ۱۵ مورد را در دفتر خطاها بنویس؛ هر بار متنی نوشتی، دوباره مرورشان کن. پیشرفته‌ترین زبان‌آموزان کسی است که خطاهای خودش را می‌بیند. ${ico("warn",18)}</p>`,10)
]);
DATA.lessons.sort((a,b)=>DATA.lessonTerm(a)-DATA.lessonTerm(b));

/* ---------- آزمون آزمایشی ---------- */
DATA.test = {
  title:"آزمون جامع ایفا",
  duration:900,
  sections:[
    { name:"واژگان", nameEn:"Vocabulary", icon:"book", qs:[
      {q:"The opposite of 'expensive' is:",qFa:"متضادِ «expensive» (گران) چیست؟",o:["cheap","costly","pricey","valuable"],a:0},
      {q:"«Abbreviate» means:",qFa:"معنیِ «abbreviate» چیست؟",o:["to lengthen","to shorten in writing","to translate","to repeat"],a:1},
      {q:"Choose the correct word: She has a great ___ for languages.",qFa:"کلمهٔ درست را بگذارید: او برای زبان‌ها استعداد/توانایی خوبی دارد.",o:["ability","aptitude","skill set","talented"],a:1},
      {q:"If you are 'reluctant', you are:",qFa:"اگر کسی «reluctant» باشد، یعنی…",o:["eager","unwilling","confident","curious"],a:1},
      {q:"The meeting was ___ until next Monday.",qFa:"جلسه تا دوشنبهٔ آینده ___ شد.",o:["put off","put on","put up","put out"],a:0},
      {q:"'Meticulous' most nearly means:",qFa:"«meticulous» نزدیک‌ترین معنی را دارد:",o:["careless","very careful","extremely fast","half-hearted"],a:1},
      {q:"Choose the correct word: The evidence ___ this theory.",qFa:"کلمهٔ درست را بگذارید: شواهد این نظریه را تأیید/تقویت می‌کند.",o:["backs up","backs off","backs down","backs out"],a:0}
    ]},
    { name:"گرامر", nameEn:"Grammar", icon:"puzzle", qs:[
      {q:"If I had known, I ___ you.",qFa:"جمله را کامل کنید: «اگر (قبلاً) می‌دانستم، به تو ___ می‌گفتم.»",o:["would tell","will tell","would have told","told"],a:2},
      {q:"The report ___ by the team last night.",qFa:"جمله را کامل کنید: «گزارش دیشب توسط تیم ___ شد.»",o:["was submitted","submitted","has submit","is submitting"],a:0},
      {q:"Hardly ___ the door when the phone rang.",qFa:"جمله را کامل کنید: «به‌محض اینکه در را ___ بودم، تلفن زنگ خورد.»",o:["I had opened","had I opened","I opened","did I open"],a:1},
      {q:"He is one of the best engineers who ___ in this company.",qFa:"جمله را کامل کنید: «او یکی از بهترین مهندسانی است که در این شرکت ___ کرده‌اند.»",o:["has worked","have worked","works","is working"],a:1},
      {q:"She insisted ___ paying for the meal.",qFa:"کلمهٔ درست (حرف اضافه): «او بر پرداخت هزینهٔ غذا اصرار داشت.»",o:["on","for","at","to"],a:0},
      {q:"By next year, we ___ the new system.",qFa:"جمله را کامل کنید: «تا سال آینده، سیستم جدید را ___ کرده‌ایم.»",o:["will have installed","installed","are installing","have installed"],a:0},
      {q:"The proposal, ___ in detail, was rejected.",qFa:"جمله را کامل کنید: «پیشنهاد، ___ بود، رد شد.»",o:["though carefully drafted","despite carefully drafting","although careful drafted","even though draft"],a:0}
    ]},
    { name:"خواندن", nameEn:"Reading", icon:"eye", passage:`<div class="passage"><p><b>Remote Work Revolution</b></p><p>Since 2020, remote work has shifted from a rare perk to a mainstream option. Surveys show that employees value flexibility as much as salary, while companies report lower overhead costs. However, critics point out that young workers may miss out on mentorship and that the line between home and office can blur. Most experts agree that a hybrid model — a few days in the office, the rest at home — will remain popular for years to come.</p></div>`, qs:[
      {q:"According to the passage, remote work was once:",qFa:"طبق متن، کار از راه دور قبلاً چگونه بود؟",o:["a mainstream option","a rare perk","illegal","impossible"],a:1},
      {q:"Employees value flexibility:",qFa:"کارمندان انعطاف‌پذیری را چگونه ارزیابی می‌کنند؟",o:["less than salary","as much as salary","more than anything","not at all"],a:1},
      {q:"A criticism of remote work is that it may reduce:",qFa:"یک انتقاد از کار از راه دور این است که ممکن است چه چیزی را کاهش دهد؟",o:["overhead costs","mentorship for young workers","office days","expert opinion"],a:1},
      {q:"A 'hybrid model' means:",qFa:"«مدل ترکیبی» (hybrid) یعنی چه؟",o:["fully remote","fully office","part office, part home","a new company"],a:2},
      {q:"The passage suggests the hybrid model will:",qFa:"متن نشان می‌دهد مدل ترکیبی…",o:["disappear soon","continue for years","replace all offices","be banned"],a:1}
    ]},
    { name:"کاربرد و مکالمه", nameEn:"Usage & Conversation", icon:"chat", qs:[
      {q:"«می‌شود منو ببخشی؟» مناسب‌ترین:",qEn:"The most natural way to ask «Excuse me, could you…»:",o:["Do you forgive me now?","Excuse me, could you help?","You sorry me?","I want pardon."],a:1},
      {q:"در رستوران: «چی پیشنهاد می‌دی؟»",qEn:"At a restaurant, asking for a recommendation:",o:["What do you recommend?","What you suggest me eat?","Give me best food.","Which food is yours?"],a:0},
      {q:"«من بی‌میل نیستم ولی وقت ندارم» یعنی:",qEn:"«I'd love to, but I'm swamped» means:",o:["I'm dying for it","I'd love to, but I'm swamped","I don't care at all","I never wanted it"],a:1},
      {q:"برای خرید: «می‌شود قیمتش را کم کنید؟»",qEn:"At a shop, asking for a discount:",o:["Can you make it cheaper?","Give me less money price","Cheap now please","Money less, okay?"],a:0},
      {q:"پاسخ مؤدبانه به تعریف:",qEn:"A polite reply to a compliment:",o:["Whatever","It's kind of you to say so","I know right","Say more"],a:1},
      {q:"«چه خبر؟» بومی‌وار:",qEn:"The most natural way to say «چه خبر؟»:",o:["What is the information?","What's up?","How are the news?","What happening you?"],a:1},
      {q:"وقتی کسی عذرخواهی کرد:",qEn:"When someone apologizes to you:",o:["Never speak again","No problem at all","It is your fault always","Go away"],a:1},
      {q:"«دو ساعت دیگه می‌بینمت»:",qEn:"«See you in two hours» is:",o:["I see you in two hours later","See you in two hours","You two hours seeing","Meet after two hours ago"],a:1},
      {q:"در مصاحبه: «بزرگترین نقطهٔ قوتت چیه؟»",qEn:"In an interview: «Your biggest strength?» You ask:",o:["What is your biggest strength?","How strong are you?","What are you good to?","Your power is what?"],a:0},
      {q:"برای پایان تماس مؤدبانه:",qEn:"The polite way to end a phone call:",o:["Bye forever.","Thanks for your time — I'll follow up.","Hang up now.","Stop talking."],a:1},
      {q:"«کاش زودتر شروع کرده بودم»:",qEn:"«I wish I had started earlier» is:",o:["I wish I had started earlier.","I wish I start earlier.","I hope I started early.","If I start earlier."],a:0}
    ]},
  { name:"شنیداری", nameEn:"Listening", icon:"headphones", qs:[
      {aud:"The meeting starts at half past nine.",q:"ساعت شروع جلسه؟",qEn:"What time does the meeting start?",o:["۹ و نیم","۹ و ربع","۱۰ و نیم","۸:۳۰ فردا"],oEn:["Half past nine", "A quarter past nine", "Half past ten", "8:30 tomorrow"],a:0},
      {aud:"Turn left at the second corner.",q:"دستور چیست؟",qEn:"What are the directions?",o:["گردش به راست","گردش به چپ در دومین چهارراه","ایست","مستقیم برو"],oEn:["Turn right", "Turn left at the second corner", "Stop", "Go straight"],a:1},
      {aud:"She has been living here since 2019.",q:"از چه زمانی؟",qEn:"Since when?",o:["تا ۲۰۱۹","از ۲۰۱۹ تا الان","در ۲۰۱۹ فقط","قبل از ۲۰۱۹"],oEn:["Until 2019", "Since 2019", "Only in 2019", "Before 2019"],a:1},
      {aud:"I'd like two tickets to Istanbul, please.",q:"چه چیزی می‌خواهد؟",qEn:"What does the speaker want?",o:["دو بلیت به استانبول","دو قطار به تهران","یک بلیت به استانبول","دو هتل"],oEn:["Two tickets to Istanbul", "Two trains to Tehran", "One ticket to Istanbul", "Two hotels"],a:0},
      {aud:"It's going to rain, so take an umbrella.",q:"چه توصیه‌ای شد؟",qEn:"What advice was given?",o:["کلاه بردار","باریک بپوش","چتر بردار","عجله کن"],oEn:["Wear a hat", "Dress lightly", "Take an umbrella", "Hurry up"],a:2},
      {aud:"The library is on your right, next to the bank.",q:"کتابخانه کجاست؟",qEn:"Where is the library?",o:["سمت چپ، کنار بانک","روبه‌روی پارک","سمت راست، کنار بانک","پشت مدرسه"],oEn:["On the left, next to the bank", "Opposite the park", "On the right, next to the bank", "Behind the school"],a:2},
      {aud:"The workshop has been moved to room 304.",q:"کارگاه کجا برگزار می‌شود؟",qEn:"Where will the workshop be held?",o:["اتاق ۳۰۴","سالن ۴۰۳","طبقهٔ سوم رایگان","کنسل شده"],oEn:["Room 304", "Hall 403", "Third floor, free", "Cancelled"],a:0},
      {aud:"Please switch off your phones during the performance.",q:"چه دستوری داده شد؟",qEn:"What instruction was given?",o:["گوشی‌ها را روشن کنید","گوشی‌ها را خاموش کنید","عکس بگیرید","بلند صحبت کنید"],oEn:["Turn on your phones", "Turn off your phones", "Take photos", "Speak loudly"],a:1}
    ]}
  ]
};

/* ---------- کلمات بازی‌ها ---------- */
DATA.pairs = [
  {en:"water",fa:"آب"},{en:"school",fa:"مدرسه"},{en:"friend",fa:"دوست"},{en:"family",fa:"خانواده"},
  {en:"book",fa:"کتاب"},{en:"teacher",fa:"معلم"},{en:"morning",fa:"صبح"},{en:"money",fa:"پول"},
  {en:"house",fa:"خانه"},{en:"city",fa:"شهر"},{en:"food",fa:"غذا"},{en:"music",fa:"موسیقی"},
  {en:"computer",fa:"کامپیوتر"},{en:"garden",fa:"باغ"},{en:"window",fa:"پنجره"},{en:"journey",fa:"سفر"},
  {en:"happy",fa:"خوشحال"},{en:"strong",fa:"قوی"},{en:"fast",fa:"سریع"},{en:"beautiful",fa:"زیبا"},
  {en:"learn",fa:"یاد گرفتن"},{en:"speak",fa:"صحبت کردن"},{en:"read",fa:"خواندن"},{en:"write",fa:"نوشتن"}
];
DATA.hangmanWords = ["english","language","teacher","student","grammar","vocabulary","conversation","pronunciation","exercise","dictionary","homework","question","library","weekend","breakfast"];
DATA.scrambleWords = [
  {w:"planet",h:"سیاره"},{w:"garden",h:"باغ"},{w:"bridge",h:"پل"},{w:"silver",h:"نقره‌ای"},
  {w:"friend",h:"دوست"},{w:"orange",h:"پرتقال"},{w:"yellow",h:"زرد"},{w:"winter",h:"زمستان"},
  {w:"market",h:"بازار"},{w:"pocket",h:"جیب"},{w:"bright",h:"درخشان"},{w:"travel",h:"سفر"}
];
DATA.listenWords = [
  {en:"apple",fa:"سیب"},{en:"river",fa:"رودخانه"},{en:"doctor",fa:"پزشک"},{en:"yellow",fa:"زرد"},
  {en:"kitchen",fa:"آشپزخانه"},{en:"library",fa:"کتابخانه"},{en:"weather",fa:"آب‌وهوا"},
  {en:"question",fa:"سوال"},{en:"beautiful",fa:"زیبا"},{en:"country",fa:"کشور"}
];
DATA.raceQs = [
  {q:"'Ancient' most nearly means:",o:["modern","very old","broken","tiny"],a:1},
  {q:"Choose: She ___ to the gym every morning.",o:["go","goes","going","gone"],a:1},
  {q:"The plural of 'child' is:",o:["childs","childes","children","childrens"],a:2},
  {q:"'Beneath' is the opposite of:",o:["under","above","near","behind"],a:1},
  {q:"I look forward to ___ from you.",o:["hear","hearing","heard","be heard"],a:1},
  {q:"Which word is a verb?",o:["decision","decide","decisive","decidedly"],a:1},
  {q:"He spoke ___ slowly that everyone understood.",o:["so","such","very","too"],a:0},
  {q:"'Courage' is closest in meaning to:",o:["fear","bravery","kindness","luck"],a:1},
  {q:"They have been friends ___ ten years.",o:["since","from","for","during"],a:2},
  {q:"The opposite of 'increase' is:",o:["raise","grow","decrease","expand"],a:2},
  {q:"Which is correctly spelled?",o:["recieve","receive","receeve","riceive"],a:1},
  {q:"'Although' introduces:",o:["a reason","a contrast","a result","a time"],a:1}
];


/* ---------- درس‌های ترم‌های ۷ تا ۱۰ (C2) ---------- */
DATA.lessons = DATA.lessons.concat([

/* — ترم ۱۳ Sky — */
L("z1","vocab","C2","کنایه، متل و عبارات ادبی",16,48,
`<p>در این سطح از کلمه به <b>بافت و طنز</b> می‌رسید:</p>
<h4>کنایه‌های رایج</h4><ul><li><span class="en">"A brilliant plan," he said sarcastically.</span> → کنایه از تمسخر</li><li><span class="en">It costs a fortune.</span> → یعنی خیلی گران است نه ثروت!</li><li><span class="en">He's a bit of a character.</span> → آدم عجیبی است (ملایم)</li></ul>
<h4>متل‌ها</h4><p><span class="en">Beat around the bush</span> · <span class="en">A penny for your thoughts</span> · <span class="en">The ball is in your court</span> · <span class="en">Burn bridges</span></p>
<h4>نشانهٔ کنایه</h4><p>لحن، <span class="en">"yeah, right"</span> و کشیده‌گویی؛ هرگز فقط لفظ را ترجمه نکنید.</p>`,
[{en:"Yeah, right — like he's going to finish that report today.",fa:"آره بابا — انگار قراره امروز اون گزارش را تموم کنه! (کنایه)"},
 {en:"Stop beating around the bush and tell me what happened.",fa:"دور و برش را نپیچ، بگو چی شد."}],
[{q:"«توپ در زمین توست» یعنی:",o:["نوبت تصمیم توئه","تو بازیکنی","توپ را بگیر","زمین بازی توست"],a:0},
 {q:"«Yeah, right» معمولاً:",o:["تأیید جدی","کنایه و تردید","تعجب","پوزش"],a:1},
 {q:"«a penny for your thoughts» یعنی:",o:["یک پنی بده","داری به چی فکر می‌کنی؟","قیمت فکر","پول خرد"],a:1}],
`<p>یک موقعیت واقعی را با کنایهٔ انگلیسی برای دوستتان تعریف کنید. ${ico("mask",18)}</p>`),

L("z2","grammar","C2","ساختارهای نادر: التزامی و فرضی",17,50,
`<p>فرم‌هایی که در ادبیات، حقوق و گفتار رسمی می‌بینید:</p>
<h4>Subjunctive (التزامی)</h4><p class="en-box">I suggest he <b>go</b> now. · It is vital that she <b>be</b> present. · God <b>save</b> the King!</p>
<h4>بیان فرض بعید</h4><p><span class="en">Were it not for your help…</span> · <span class="en">Suffice it to say that…</span> · <span class="en">Come what may…</span></p>
<h4>نقل‌قول رسمی</h4><p><span class="en">He denied that he had taken the files.</span> (نقل‌قول با حفظ زمان)</p>`,
[{en:"The board insists that the report be submitted by Monday.",fa:"هیئت‌مدیره اصرار دارد که گزارش تا دوشنبه تسلیم شود."},
 {en:"Were it not for your support, the project would have failed.",fa:"اگر حمایت تو نبود، پروژه شکست می‌خورد."}],
[{q:"«لازم است او مطلع شود» رسمی:",o:["It is necessary that he is informed","It is necessary that he be informed","It is necessary that he was informed","He must informed"],a:1},
 {q:"معادل If it were not for:",o:["Were it not for","It were not for","Not were it for","If were it not"],a:0},
 {q:"در پیشنهاد رسمی فعل بعد از that:",o:["ساده بدون to (go)","مصدر با to (to go)","ing (going)","گذشته (went)"],a:0}],
`<p>سه جملهٔ التزامی با suggest/insist/essential بنویسید. ${ico("scale",18)}</p>`),

L("z3","speaking","C2","بحث پیشرفته و موضع‌گیری ظریف",16,48,
`<p>بالاترین مهارت: <b>مخالفت بدون جنگ</b> و <b>تأیید بدون چاپلوسی</b>.</p>
<h4>پل‌های ظریف</h4><ul><li><span class="en">I take your point, but have you considered…?</span></li><li><span class="en">That's one way of looking at it. Another is…</span></li><li><span class="en">I'm not entirely convinced that…</span></li><li><span class="en">With respect, the data suggests otherwise.</span></li></ul>
<h4>تخفیف و تقویت ادعا</h4><p><span class="en">arguably · to some extent · by and large · for the most part</span></p>`,
[{en:"That's one way of looking at it. Another is that costs actually rose.",fa:"این یک نگاه است؛ نگاه دیگر اینکه هزینه‌ها واقعاً بالا رفت."},
 {en:"With respect, the data suggests otherwise.",fa:"با احترام، داده‌ها خلاف این را نشان می‌دهند."}],
[{q:"«تا حدی» رسمی‌ترین معادل:",o:["kind of","to some extent","a bit","sorta"],a:1},
 {q:"بااحترام‌ترین مخالفت:",o:["You're wrong.","With respect, the data suggests otherwise.","No.","That's false."],a:1},
 {q:"«به طور کلی»:",o:["by and large","by the way","by far","by hand"],a:0}],
`<p>در آینه با لحن ملایم روی یک موضوع داغ موضع بگیرید. ${ico("chat",18)}</p>`),

L("z4","listening","C2","تحلیل ترانه و شعر معاصر",18,50,
`<p>ترانه پر از <b>استعاره، حذف و بازی زبانی</b> است — گوش تحلیلی می‌خواهد.</p>
<h4>چه بشنوید</h4><ul><li><b>تصویرسازی:</b> <span class="en">"a sea of faces"</span> → دریای چهره‌ها (استعاره)</li><li><b>حذف گرامری:</b> <span class="en">"Wish I knew then what I know now"</span></li><li><b>آهنگ واژه:</b> تکرار هجا و قافیه برای تأکید احساس</li></ul>
<h4>روش تحلیل</h4><p>۱) متن خام بخوان ۲) استعاره‌ها را خط بکش ۳) لحن را با صدا مقایسه کن ۴) یک بیت را جایگزین کن.</p>`,
[{en:"\"Walking on a thin line\" is a metaphor for living dangerously.",fa:"«روی خط نازک راه رفتن» استعارهٔ زندگی پرخطر است."},
 {en:"The lyric omits the subject — it makes the feeling universal.",fa:"در ترانه فاعل حذف شده — احساس را همگانی می‌کند."}],
[{q:"«a sea of faces»:",o:["استعاره","حرف نادرست","ترجمهٔ تحت‌اللفظی","ضرب‌المثل قدیمی"],a:0},
 {q:"چرا در ترانه فاعل حذف می‌شود؟",o:["اشتباه","برای همگانی شدن احساس","کوتاهی کلمات","قانون گرامر"],a:1},
 {q:"بهترین قدم اول تحلیل:",o:["حفظ آهنگ","خواندن متن خام و خط کشیدن استعاره‌ها","ترجمهٔ لفظی","ضبط صدا"],a:1}],
`<p>یک آهنگ انگلیسی را بدون موزیک تحلیل کنید: استعاره + لحن + پیام. ${ico("music",18)}</p>`),

/* — ترم ۱۴ Moonlight — */
L("m1","idioms","C2","طنز و کنایهٔ بریتانیایی",15,45,
`<p>طنز بریتانیایی با <b> understatement </b> (کم‌گویی) کار می‌کند:</p>
<ul><li><span class="en">"A bit of a setback."</span> → یعنی فاجعه بود! ${ico("face",18)}</li><li><span class="en">"Well, that's gone well."</span> → کنایه از شکست</li><li><span class="en">He's not exactly Sherlock Holmes.</span> → آدم زرنگی نیست</li><li><span class="en">About as useful as a chocolate teapot.</span> → بی‌فایده</li><li><span class="en">I've got a mountain to climb.</span> → کار سختی در پیش است</li></ul>
<h4>نکتهٔ درک</h4><p>اگر جملهٔ انگلیسی <b>خیلی ملایم</b> به نظر رسید، احتمالاً منظور <b>خیلی تند</b> است!</p>`,
[{en:"The meeting was a bit of a disaster, to put it mildly.",fa:"جلسه یکم فاجعه بود، انصافاً."},
 {en:"Well, that's gone well — he said as the screen froze.",fa:"خب، عالی پیش رفت — گفت وقتی صفحه یخ زد (کنایه)."}],
[{q:"« chocolate teapot» یعنی:",o:["شیرین","بی‌فایده","گران","شکلاتی"],a:1},
 {q:"کدام نشانهٔ کنایهٔ بریتانیایی است؟",o:["کم‌گویی ملایم از فاجعه","لغات تند","پرسش مستقیم","تعریف صریح"],a:0},
 {q:"«He's not exactly Sherlock Holmes» یعنی:",o:["کارآگاه است","زرنگ نیست","عاشق رمان","همیشه خوبه"],a:1}],
`<p>یک جملهٔ فارسی ملایمِ کنایه‌آمیز را انگلیسی کنید. ${ico("globe",18)}</p>`),

L("m2","vocab","C2","سینما، تئاتر و هنر",15,45,
`<p>واژگان نقد هنری و گفتگوی جدی دربارهٔ فیلم:</p>
<h4>کلیدواژه‌ها</h4><p><span class="chip en">plot</span> <span class="chip en">character arc</span> <span class="chip en">cinematography</span> <span class="chip en">soundtrack</span> <span class="chip en">screenplay</span> <span class="chip en">twist ending</span> <span class="chip en">typecast</span> <span class="chip en">acclaim</span> <span class="chip en">overrated</span></p>
<h4>جملات نقادانه</h4><p><span class="en">The film relies too heavily on its twist.</span> · <span class="en">A visually stunning but emotionally hollow piece.</span></p>`,
[{en:"The character arc from villain to hero felt believable.",fa:"مسیر شخصیت از ضدقهرمان به قهرمان باورپذیر بود."},
 {en:"Critics acclaimed it as the year's most original screenplay.",fa:"منتقدانش را به عنوان اریجینال‌ترین فیلم‌نامهٔ سال ستودند."}],
[{q:"«twist ending» یعنی:",o:["پایان غافلگیرکننده","پایان شاد","پایان طولانی","پایان واقعی"],a:0},
 {q:"کدام واژه یعنی «بیش از حد تحسین‌شده»؟",o:["acclaim","overrated","typecast","cinematography"],a:1},
 {q:"«شخصیت‌پردازی/قوصه» در فیلم:",o:["plot","soundtrack","screenplay credits?","set design"],a:0}],
`<p>آخرین فیلمی که دیدید را با ۴ واژهٔ این درس نقد کنید. ${ico("play",18)}</p>`),

L("m3","writing","C2","نوشتن خلاق: داستان کوتاه",20,55,
`<p>داستان کوتاه با <b>تصویر، نه توضیح</b> نفس می‌کشد.</p>
<h4>قواعد طلایی</h4><ol><li><b>Show, don't tell:</b> «دستش می‌لرزید» بهتر از «می‌ترسید»</li><li><b>شروع از وسط ماجرا:</b> <span class="en">The letter arrived on a Tuesday.</span></li><li><b>گفتار طبیعی:</b> هر شخصیت لهجهٔ ذهنی خودش را دارد</li><li><b>پایان باز اما هدفمند:</b> سؤال را رها کنید، نه خواننده را</li></ol>
<h4>ابزارها</h4><p><span class="chip en">a flicker of hope</span> <span class="chip en">her voice trailed off</span> <span class="chip en">the room fell silent</span> <span class="chip en">against all odds</span></p>`,
[{en:"The letter arrived on a Tuesday; by Friday, everything had changed.",fa:"نامه سه‌شنبه رسید؛ تا جمعه همه‌چیز عوض شده بود."},
 {en:"Her voice trailed off as she noticed the empty chair.",fa:"صدایش کم‌کم قطع شد وقتی صندلی خالی را دید."}],
[{q:"«Show, don't tell» یعنی:",o:["توضیح مستقیم احساس","نشان دادن با جزئیات","بلند خواندن","فهرست کردن"],a:1},
 {q:"بهترین شروع داستان کوتاه:",o:["مقدمهٔ ۳ پاراگرافی","از وسط ماجرا با یک جملهٔ معمولی","تعریف واژه‌ها","معرفی نویسنده"],a:1},
 {q:"کدام نشان‌دهنده است:",o:["می‌ترسید","دستش را مشت کرد و نگاهش به در خیره ماند","ترس داشت","نگران بود"],a:1}],
`<p>یک داستان ۱۵۰ کلمه‌ای از «نامه‌ای که سه‌شنبه رسید» بنویسید. ${ico("pen",18)}</p>`),

L("m4","listening","C2","تحلیل فیلم و گفتگوی سریال",17,48,
`<p>گفتار سریال‌ها پر از <b>هم‌پوشانی، کنایه و لحن موقعیتی</b> است:</p>
<h4>چالش‌ها</h4><ul><li><b>هم‌پوشانی حرف‌ها:</b> <span class="en">"Whaddya mean?" = What do you mean</span></li><li><b>لحن دوگانه:</b> جملهٔ مؤدبانه با خیره نگاه کردن = اعتراض</li><li><b>کنایهٔ سریع:</b> پاسخ‌های تیکی‌بومی: <span class="en">"Right…" / "Sure…" / "If you say so."</span></li></ul>
<h4>تمرین حرفه‌ای</h4><p>یک صحنه را <b>بدون زیرنویس</b> ببین، بعد با زیرنویس چک کن، بعد <b>جای شخصیت</b> دیالوگ را تکرار کن (shadowing).</p>`,
[{en:"\"If you say so\" often means \"I disagree but won't argue.\"",fa:"«اگر خودت می‌گویی» معمولاً یعنی «مخافتم ولی بحث نمی‌کنم»."},
 {en:"Shadowing — repeating right after the speaker — trains rhythm and linked sounds.",fa:"سایه‌روشی یعنی بلافاصله بعد از گوینده تکرار کن — ریتم و صداهای پیوسته را تمرین می‌دهد."}],
[{q:"«Right…» با لحن خاص می‌تواند یعنی:",o:["موافقت کامل","تردید/بی‌اعتمادی","تعجب","خوشحالی"],a:1},
 {q:"تمرین Shadowing یعنی:",o:["زیرنویس خواندن","تکرار فوری پشت گوینده","ترجمهٔ ذهنی","یادداشت‌برداری"],a:1},
 {q:"«Whaddya mean»:",o:["What did you mean?","What do you mean?","Where do you mean?","Why do you mean?"],a:1}],
`<p>۲ دقیقه از یک سریال را سایه‌روشی تکرار کنید. ${ico("mask",18)}</p>`),

/* — ترم ۱۵ Horizon — */
L("e1","writing","C2","آیلتس Task 2: نقشهٔ راه نمرهٔ ۷+",20,55,
`<p>مهم‌ترین بخش آیلتس نوشتار است؛ ۴۰ دقیقه، ۲۵۰+ کلمه.</p>
<h4>ساختار نمرهٔ بالا</h4><ol><li><b>Paraphrase سؤال</b> در جملهٔ اول (نه کپی)</li><li><b>Thesis دوطرفه</b> اگر discuss both views</li><li>هر پاراگراف: topic → support → example → link</li><li><b>Extended response:</b> ایده را تا نتیجهٔ سیاسی/اجتماعی بکشانید</li><li>پایان: جمع‌بندی + پیشنهاد بدون تکرار عینی</li></ol>
<h4>واژه‌های نمرهٔ بالا</h4><p><span class="chip en">this trend can be attributed to</span> <span class="chip en">a double-edged sword</span> <span class="chip en">pave the way for</span> <span class="chip en">mitigate</span></p>`,
[{en:"This trend can be attributed to rapid urbanization and rising incomes.",fa:"این روند را می‌توان به شهرنشینی سریع و درآمد رو به رشد نسبت داد."},
 {en:"Remote learning is a double-edged sword: flexible yet isolating.",fa:"یادگیری از راه دور شمشیر دولبه است: منعطف اما انزواطلبانه."}],
[{q:"بهترین شروع Task 2:",o:["کپی سؤال","پارافریز + thesis","داستان شخصی طولانی","تعریف لغت"],a:1},
 {q:"«دو لبه» یعنی:",o:["مثبت محض","هم فایده هم ضرر","دو قسمتی","تیز"],a:1},
 {q:"حداقل کلمات مقاله:",o:["۱۵۰","۲۵۰","۴۰۰","فرقی ندارد"],a:1}],
`<p>یک Task 2 واقعی: «آیا تکنولوژی ما را منزوی کرد؟» ۲۵۰ کلمه بنویسید. ${ico("pen",18)}</p>`),

L("e2","speaking","C2","آیلتس Speaking: بخش‌های ۱ تا ۳",18,50,
`<p>سه بخش، سه استراتژی:</p>
<h4>بخش ۱ — معرفتی (۴-۵ دقیقه)</h4><p>پاسخ ۲-۳ جمله + یک دلیل جزئی. نه «yes/no» خشک.</p>
<h4>بخش ۲ — کارت (۲ دقیقه سخنرانی)</h4><p class="en-box">PARS: Point → Animate/Example → Reason → Summarize<br>«Let me start with… · A good example is… · This matters because…»</p>
<h4>بخش ۳ — بحث عمیق</h4><p>ادعا ← دلیل ← مثال ← <b>concession</b>: <span class="en">"Admittedly, this isn't always the case."</span></p>
<h4>نکتهٔ نمره</h4><p><b>Fluency &gt; Perfect grammar</b>؛ اگر مکث لازم دارید: <span class="en">"That's an interesting question…"</span></p>`,
[{en:"Let me start with a personal example, then I'll explain why it matters.",fa:"اجازه اول با یک مثال شخصی شروع کنم، بعد توضیح می‌دهم چرا مهم است."},
 {en:"Admittedly, this isn't always the case in rural areas.",fa:"اعتراف می‌کنم همیشه این‌طور نیست، به‌ویژه در مناطق روستایی."}],
[{q:"بهترین پاسخ بخش ۱:",o:["Yes. / No.","۲-۳ جمله + دلیل","۲ دقیقه حرف زدن","سکوت"],a:1},
 {q:"PARS مخفف چیست؟",o:["Point-Example-Reason-Summarize","Practice And Repeat Speaking","Read And Write Study","Pause And Rest Smartly"],a:0},
 {q:"اگر کلمه را فراموش کردی:",o:["ساکت شو","با عبارت جایگزین توضیح بده","فارسی بگو","بعد امتحان بده"],a:1}],
`<p>کارت موضوعی را ۲ دقیقه با ساختار PARS پاسخ دهید (صدا ضبط کنید). ${ico("mic",18)}</p>`),

L("e3","vocab","C2","واژگان آزمون و تکنیک حذف گزینه‌ها",17,48,
`<p>در آزمون، واژهٔ مشکل را باید از بافت بخوانید:</p>
<h4>کلیدواژه‌های پرتکرار آزمون‌ها</h4><p><span class="chip en">concur</span> <span class="chip en">discrepancy</span> <span class="chip en">plausible</span> <span class="chip en">inherent</span> <span class="chip en">subsequent</span> <span class="chip en">constrain</span> <span class="chip en">prevalent</span> <span class="chip en">mitigate</span></p>
<h4>تکنیک حذف</h4><ol><li>گزینه‌های <b>شدید و مطلق</b> (always, never, all) معمولاً غلط‌اند</li><li>گزینهٔ <b>هم‌معنی نزدیک</b> به متن، نه دور</li><li>کلمهٔ ناآشنا را از <b>کناره‌ها</b> (however, because) حدس بزنید</li></ol>`,
[{en:"The two accounts show a clear discrepancy in reported figures.",fa:"دو گزارش اختلاف آشکاری در ارقام منتشرشده نشان می‌دهند."},
 {en:"Plausible doesn't mean proven — it means believable.",fa:"محتمل یعنی باورپذیر، نه اثبات‌شده."}],
[{q:"«هم‌نظر بودن»:",o:["concur","concern","convey","conceal"],a:0},
 {q:"کدام گزینه معمولاً در MCQ غلط است؟",o:["گزینهٔ میانه","گزینهٔ مطلق (always/never)","گزینهٔ هم‌معنی متن","گزینهٔ بافت‌دار"],a:1},
 {q:"«شیوع‌یافته»:",o:["prevalent","previous","preventive","present"],a:0}],
`<p>۸ واژه را در جملهٔ آزمونی به کار ببرید. ${ico("target",18)}</p>`),

L("e4","listening","C2","تکنیک‌های لیسنینگ آیلتس و تافل",18,50,
`<p>نمرهٔ لیسنینگ اینجاست که ساخته می‌شود:</p>
<h4>قبل از شنیدن</h4><p>از۳۰ ثانیهٔ آزاد استفاده کنید: کلمات کلیدی سؤال را خط بکشید (who/when/why).</p>
<h4>حین شنیدن</h4><ul><li><b>Paraphrase:</b> سؤال یک‌جور می‌گوید، متن جور دیگر ← دنبال معنی باشید نه کلمه</li><li><b>Signposts:</b> <span class="en">"firstly / in contrast / to sum up"</span> موقعیت پاسخ را لو می‌دهد</li><li><b>Numbers & spelling:</b> آمادهٔ نوشتن تاریخ/عدد باشید</li></ul>
<h4>بعد از پاسخ</h4><p>سوال بعدی را پیش‌خوانی کنید؛ اگر گیر کردید <b>رها کنید و جلو بروید</b>.</p>`,
[{en:"In contrast to the first study, the second found no significant effect.",fa:"برخلاف پژوهش نخست، پژوهش دوم هیچ اثر معناداری نیافت."},
 {en:"If you miss an answer, move on — one question is not worth the next three.",fa:"اگر یک جواب را از دست دادی، جلو برو — یک سؤال ارزش سه سؤال بعدی را ندارد."}],
[{q:"«In contrast to» نشانهٔ:",o:["ادامهٔ همان نکته","نقطهٔ مقابل","پایان","مثال"],a:1},
 {q:"اگر یک پاسخ را جا انداختید:",o:["همان را حدس بزنید و بمانید","رها کنید و جلو بروید","بازگشت به سؤال قبل","قطع آزمون"],a:1},
 {q:"بهترین استفاده از ۳۰ ثانیهٔ آزاد:",o:["خوابیدن","خط کشیدن کلمات کلیدی سؤال بعدی","مرور پاسخ‌ها","بازنویسی"],a:1}],
`<p>یک تست لیسنینگ نمونه را با این تکنیک‌ها انجام دهید. ${ico("target",18)}</p>`),

/* — ترم ۱۶ Galaxy — */
L("p1","writing","C2","ایمیل سازمانی سطح بالا",17,48,
`<p>ایمیل اجرایی = <b>هدف در جملهٔ اول، بقیهٔ درخواست‌ها شماره‌دار</b>.</p>
<h4>الگوی مدیران</h4><p class="en-box">Dear [Name],<br>I'm writing to flag three items ahead of Thursday's board:<br>1) Budget approval — we need your sign-off by Tuesday.<br>2) Hiring plan — HR has shortlisted two candidates.<br>I'd appreciate your guidance on priority.<br>Best regards,</p>
<h4>عبارت‌های فشرده</h4><p><span class="chip en">flag an issue</span> <span class="chip en">seek sign-off</span> <span class="chip en">ahead of</span> <span class="chip en">circle back</span> <span class="chip en">as a matter of priority</span></p>`,
[{en:"I'd like to flag a scheduling risk ahead of Thursday's review.",fa:"می‌خواهم پیش از بازبینی پنجشنبه یک خطر زمان‌بندی را اعلام کنم."},
 {en:"Could you circle back with your decision by noon tomorrow?",fa:"می‌شود تا فردا ظهر با تصمیم‌تان برگردید و اعلام کنید؟"}],
[{q:"بهترین جملهٔ اول ایمیل اجرایی:",o:["Hi there, hope you're well…","I'm writing to flag three items ahead of Thursday's board:","So, about stuff…","Quick question maybe when free?"],a:1},
 {q:"«seek sign-off» یعنی:",o:["امضای می‌خواهیم","امضا می‌دهیم","می‌رویم","توافق نهایی شد"],a:0},
 {q:"«circle back»:",o:["بازگشت به موضوع بعداً","حلقه زدن","تماس تصویری","پایان کار"],a:0}],
`<p>یک ایمیل ۳ بندی اجرایی برای پروژهٔ کلاسی بنویسید. ${ico("mail",18)}</p>`),

L("p2","speaking","C2","تلفظ حرفه‌ای: استرس کلمه و جمله",15,45,
`<p>لهجه نه، <b>ریتم و استرس</b> فهم را می‌سازد:</p>
<h4>استرس کلمه (vocab stress)</h4><p class="en-box">pho-TO- graphy · pre-SENT · con-TINue · RE-cord (اسم) vs re-CORD (فعل)</p>
<h4>استرس جمله برای معنا</h4><p>کلمهٔ <b>تازه/متضاد</b> استرس می‌گیرد:<br><span class="en">"I didn't STEAL it" ← (دیگری دزدید)</span> · <span class="en">"I didn't steal IT" ← (چیز دیگری)</span></p>
<h4>ریتم طبیعی</h4><p>کلمات عملیاتی (<span class="en">go, want, big</span>) بلند؛ حروف اضافه و کمکی (<span class="en">the, a, of, is</span>) کوتاه و سبک.</p>`,
[{en:"It's a PREsent, not a preSENT — the noun and verb stress differ.",fa:"اسم و فعلش فرق استرس دارند."},
 {en:"Stress the new information: \"I ordered COFFEE, not tea.\"",fa:"اطلاعات تازه را استرس بده: قهوه سفارش دادم، نه چای."}],
[{q:"« фотографی» درست کجای کلمه استرس می‌گیرد؟",o:["pho-TO-graphy","pho-to-GRAPH-y","PHO-to-graphy","pho-to-graph-Y"],a:0},
 {q:"استرس جمله معمولاً روی:",o:["حرف اضافه","کلمهٔ تازه/متضاد","کمکی is/the","آخر جمله"],a:1},
 {q:"RE-cord با استرس اول معمولاً:",o:["فعل است","اسم است","حرف اضافه است","خنده است"],a:1}],
`<p>یک جمله را با سه استرس مختلف بگویید و تغییر معنا را حس کنید. ${ico("speaker",18)}</p>`),

L("p3","grammar","C2","حذف و جمع‌بندی در گفتار سریع",15,45,
`<p>بومی‌ها جملات را <b>کوتاه</b> می‌کنند؛ فهمِ این حذف‌ها کلید گفتار واقعی است.</p>
<h4>انواع حذف</h4><ul><li><b>فعل کمکی:</b> <span class="en">"Ready?" — "Yes, I am (ready)."</span></li><li><b>مفعول:</b> <span class="en">"Do you play?" — "Yes, I do (play)."</span></li><li><b>جملهٔ شرطی:</b> <span class="en">"If necessary (it is necessary), we'll postpone."</span></li><li><b>کنار هم:</b> <span class="en">"Gonna / Wanna / Should've / Would've"</span></li></ul>
<h4>قانون</h4><p>حذف فقط وقتی <b>از بافت</b> واضح است. در نوشتار رسمی: ممنوع! ${ico("pen",18)}</p>`,
[{en:"\"Want to join us?\" — \"Can't, I'm afraid.\" (both sides elide)",fa:"«میای؟» — «متأسفانه نه» (هر دو طرف حذف دارند)"},
 {en:"If necessary, we can postpone the deadline.",fa:"در صورت لزوم، مهلت را می‌توانیم به تعویق بیندازیم."}],
[{q:"«Should've» مخفف:",o:["should have","should be","should did","should of fine spoken?"],a:0},
 {q:"کدام در نوشتار رسمی ممنوع است؟",o:["حذف کمکی در گفتار","جملهٔ مجهول","نقل‌قول","پاراگراف"],a:0},
 {q:"«Can't» در پاسخ کوتاه:",o:["حذف کامل دلیل/فعل قبلی است","کلمهٔ جدید است","غلط است","فقط شوخی است"],a:0}],
`<p>یک گفتگوی کوتاه را «بومی‌وار» حذف‌شده بنویسید و بعد نسخهٔ رسمی‌اش را. ${ico("lightning",18)}</p>`),

L("p4","idioms","C2","جمع‌بندی: ۲۰ عبارت نهایی بومی‌ها",16,48,
`<p>آخرین پازل مسیر ایفا — عباراتی که در فیلم، کار و دوستی مدام می‌شنوید:</p>
<ul><li><span class="en">It's a win-win.</span> · <span class="en">Long story short…</span> · <span class="en">I'm running late.</span></li><li><span class="en">Keep me posted.</span> · <span class="en">It slipped my mind.</span> · <span class="en">You've got a point.</span></li><li><span class="en">I wouldn't put it past him.</span> (بعید نمی‌دانم) · <span class="en">Over my dead body!</span></li><li><span class="en">That ship has sailed.</span> · <span class="en">Read the room.</span> · <span class="en">It is what it is.</span></li></ul>
<h4>مأموریت نهایی</h4><p>این‌ها را در <b>۳ مکالمهٔ واقعی</b> هفتهٔ آینده به کار ببرید تا مالکیت زبان کامل شود.</p>`,
[{en:"Long story short, we missed the flight but caught the next one.",fa:"خلاصه بگم، پرواز را از دست دادیم ولی بعدی را گرفتیم."},
 {en:"Keep me posted about the interview results.",fa:"از نتایج مصاحبه باخبرم کن."}],
[{q:"«That ship has sailed» یعنی:",o:["قایق رفت","دیگر فرصت از دست رفت","در سفریم","کشتی سواری"],a:1},
 {q:"«Keep me posted» یعنی:",o:["مرا به‌روز نگه دار","پست کن","بنویس","مخفی نگه دار"],a:0},
 {q:"«Read the room»:",o:["اتاق را بخوان","موقعیت را بسنج","کتاب بخوان","دیوار را نگاه کن"],a:1}],
`<p>تبریک! ${ico("cap",18)} مسیر ${faNum(DATA.terms.length)} ترمی ایفا را کامل کردید — حالا نوبت تمرین روزانه است.</p>`)
]);
DATA.lessons.sort((a,b)=>DATA.lessonTerm(a)-DATA.lessonTerm(b));
/* نگاشت ترم اختصاصی درس‌های ترم‌های ۵ تا ۱۰ */
const LESSON_TERMS = {};
["x1","x2","x3","x4","x5"].forEach(id=>LESSON_TERMS[id]=5);
["y1","y2","y3","y4","y5"].forEach(id=>LESSON_TERMS[id]=6);
["z1","z2","z3","z4"].forEach(id=>LESSON_TERMS[id]=7);
["m1","m2","m3","m4"].forEach(id=>LESSON_TERMS[id]=8);
["e1","e2","e3","e4"].forEach(id=>LESSON_TERMS[id]=9);
["p1","p2","p3","p4"].forEach(id=>LESSON_TERMS[id]=10);
DATA.lessons.forEach(l=>{ if(LESSON_TERMS[l.id]!=null) l.term=LESSON_TERMS[l.id] });


/* ---------- دادهٔ بازی‌های جدید ---------- */
DATA.wordleWords = ["apple","bread","cloud","dance","earth","flame","grape","horse","juice","knife","lemon","mango","night","ocean","pearl","queen","river","sheep","tiger","uncle","voice","wheat","youth","zebra"];
DATA.sentences = [
  {w:["I","usually","wake up","at","seven"],fa:"من معمولاً ساعت هفت بیدار می‌شوم."},
  {w:["She","is","looking for","a new job"],fa:"او دنبال شغل جدیدی می‌گردد."},
  {w:["We","have","never","been","to Japan"],fa:"ما هرگز به ژاپن نرفته‌ایم."},
  {w:["The results","will be","announced","tomorrow"],fa:"نتایج فردا اعلام خواهد شد."},
  {w:["If I","had known","I","would have called you"],fa:"اگر می‌دانستم بهت زنگ می‌زدم."},
  {w:["Could you","tell me","the way","to the station"],fa:"می‌شود راه ایستگاه را بهم بگی؟"},
  {w:["He","has been","working","here","for ten years"],fa:"او ده سال است اینجا کار می‌کند."},
  {w:["Don't","give up","on","your dreams"],fa:"روی آرزوهات دست نکش."},
  {w:["The meeting","has been","put off","until Monday"],fa:"جلسه تا دوشنبه به تعویق افتاده."},
  {w:["In conclusion","the benefits","outweigh","the risks"],fa:"در نتیجه، فواید بر خطرها می‌چربد."},
  {w:["Would you","mind","opening","the window"],fa:"می‌شود پنجره را باز کنی؟"},
  {w:["Practice","makes","perfect"],fa:"تمرین همه‌چیز را کامل می‌کند."},
  {w:["I","am looking forward","to","hearing from you"],fa:"مشتاقانه منتظر پاسخ شما هستم."},
  {w:["They","ran out of","milk","this morning"],fa:"آنها صبح شیرشان تمام شد."}
];
DATA.oddSets = [
  {ws:["apple","banana","orange","carrot"],odd:3,why:"carrot سبزیجات است"},
  {ws:["doctor","teacher","engineer","strawberry"],odd:3,why:"strawberry میوه است"},
  {ws:["run","jump","swim","table"],odd:3,why:"table اسم است"},
  {ws:["yesterday","tomorrow","always","next week"],odd:2,why:"always یعنی همیشه، نه زمان مشخص"},
  {ws:["proud","confident","arrogant","shy"],odd:2,why:"arrogant بار منفی دارد"},
  {ws:["kitchen","bedroom","bathroom","sofa"],odd:3,why:"sofa وسیله است، نه اتاق"},
  {ws:["rain","snow","sunny","wind"],odd:2,why:"sunny صفت است، بقیه اسم/فعل آب‌وهوا"},
  {ws:["cheap","expensive","costly","pricey"],odd:0,why:"cheap یعنی ارزان، بقیه گران‌اند"},
  {ws:["lion","tiger","elephant","rose"],odd:3,why:"rose گیاه است"},
  {ws:["quickly","slowly","beautiful","quietly"],odd:2,why:"beautiful صفت است، بقیه قید"},
  {ws:["train","bus","bicycle","bridge"],odd:3,why:"bridge محل عبور است، نه وسیلهٔ نقلیه"},
  {ws:["doctor","nurse","lawyer","cousin"],odd:3,why:"cousin نسبت خانوادگی است، بقیه شغل"}
];
DATA.synonyms = [
  {w:"happy",o:["joyful","sad","angry","tired"],a:0},
  {w:"big",o:["tiny","huge","narrow","hollow"],a:1},
  {w:"begin",o:["finish","start","stop","avoid"],a:1},
  {w:"difficult",o:["simple","easy","hard","smooth"],a:2},
  {w:"quick",o:["rapid","slow","late","gentle"],a:0},
  {w:"important",o:["trivial","minor","crucial","quiet"],a:2},
  {w:"buy",o:["sell","purchase","borrow","lend"],a:1},
  {w:"angry",o:["furious","calm","pleased","sleepy"],a:0},
  {w:"help",o:["assist","hinder","ignore","observe"],a:0},
  {w:"brave",o:["cowardly","timid","bold","weak"],a:2},
  {w:"choose",o:["refuse","select","reject","avoid"],a:1},
  {w:"smart",o:["clever","dull","naive","lazy"],a:0},
  {w:"aim",o:["mistake","goal","fear","pause"],a:1},
  {w:"funny",o:["serious","humorous","boring","strict"],a:1}
];
DATA.emojiWords = [
  {e:"sun",w:"sunny",o:["rainy","sunny","snowy","windy"],a:1},
  {e:"rain",w:"rainy",o:["rainy","dry","warm","foggy"],a:0},
  {e:"face",w:"happy",o:["angry","sad","happy","tired"],a:2},
  {e:"angry",w:"angry",o:["angry","calm","proud","shy"],a:0},
  {e:"plane",w:"travel",o:["cooking","reading","travel","sleeping"],a:2},
  {e:"pizza",w:"pizza",o:["salad","soup","juice","pizza"],a:3},
  {e:"cat",w:"cat",o:["bird","horse","fish","cat"],a:3},
  {e:"moon",w:"night",o:["night","morning","noon","afternoon"],a:0},
  {e:"book",w:"book",o:["pen","book","scissors","ruler"],a:1},
  {e:"clock",w:"clock",o:["lamp","chair","clock","mirror"],a:2},
  {e:"run",w:"run",o:["walk","jump","run","swim"],a:2},
  {e:"gift",w:"birthday",o:["wedding","birthday","graduation","holiday"],a:1},
  {e:"snow",w:"cold",o:["hot","warm","mild","cold"],a:3},
  {e:"headphones",w:"music",o:["music","silence","voice","noise"],a:0},
  {e:"tree",w:"tree",o:["flower","grass","tree","leaf"],a:2},
  {e:"key",w:"key",o:["lock","door","gate","key"],a:3}
];

/* ---------- دادهٔ ابزارها ---------- */
DATA.flashcards = [
  {en:"achieve",fa:"دست یافتن",ex:"She achieved her goal.",t:1},
  {en:"journey",fa:"سفر، راه",ex:"Life is a long journey.",t:1},
  {en:"neighbor",fa:"همسایه",ex:"Our neighbor is very kind.",t:1},
  {en:"borrow",fa:"قرض گرفتن",ex:"Can I borrow your pen?",t:1},
  {en:"crowd",fa:"جمعیت",ex:"A big crowd gathered.",t:1},
  {en:"brave",fa:"شجاع",ex:"The brave firefighter saved two children.",t:1},
  {en:"receipt",fa:"رسید",ex:"Keep the receipt for your refund.",t:2},
  {en:"appointment",fa:"قرار ملاقات",ex:"I have a dentist appointment at five.",t:2},
  {en:"recommend",fa:"توصیه کردن",ex:"I recommend this dish.",t:2},
  {en:"crowded",fa:"شلوغ",ex:"The bus was crowded this morning.",t:2},
  {en:"afford",fa:"تقبل کردن (هزینه)",ex:"I can't afford a new car.",t:2},
  {en:"delay",fa:"تأخیر",ex:"The flight was delayed by two hours.",t:2},
  {en:"improve",fa:"بهبود دادن",ex:"Practice will improve your writing.",t:3},
  {en:"opportunity",fa:"فرصت",ex:"This is a great opportunity to learn.",t:3},
  {en:"responsible",fa:"مسئول",ex:"She is responsible for the team.",t:3},
  {en:"environment",fa:"محیط زیست",ex:"We must protect the environment.",t:3},
  {en:"reduce",fa:"کاهش دادن",ex:"Reduce, reuse, recycle.",t:3},
  {en:"commitment",fa:"تعهد",ex:"Success requires commitment.",t:3},
  {en:"achieve",fa:"کامیابی",ex:"He achieved a high score.",t:4},
  {en:"significant",fa:"معنادار، قابل توجه",ex:"A significant change occurred.",t:4},
  {en:"analyze",fa:"تحلیل کردن",ex:"Analyze the data carefully.",t:4},
  {en:"outcome",fa:"نتیجه",ex:"The outcome exceeded expectations.",t:4},
  {en:"evidence",fa:"شواهد",ex:"The evidence supports the theory.",t:4},
  {en:"challenge",fa:"چالش",ex:"Learning grammar is a healthy challenge.",t:4},
  {en:"negotiate",fa:"مذاکره کردن",ex:"They negotiated a better price.",t:5},
  {en:"deadline",fa:"مهلت",ex:"The deadline is next Friday.",t:5},
  {en:"strategy",fa:"راهبرد",ex:"We need a new marketing strategy.",t:5},
  {en:"stakeholder",fa:"ذینفع",ex:"Every stakeholder was invited.",t:5},
  {en:"compromise",fa:"سازش",ex:"Both sides reached a compromise.",t:5},
  {en:"deliver",fa:"تحویل دادن",ex:"We deliver on time, every time.",t:5},
  {en:"flawless",fa:"بی‌نقص",ex:"Her performance was flawless.",t:6},
  {en:"persuade",fa:"متقاعد کردن",ex:"Persuade them with facts, not emotion.",t:6},
  {en:"reliable",fa:"قابل اعتماد",ex:"He is a reliable colleague.",t:6},
  {en:"streamline",fa:"ساده‌سازی فرایند",ex:"The new tool streamlined our workflow.",t:6},
  {en:"benchmark",fa:"سنگ‌بنا/معیار سنجش",ex:"Set a benchmark for quality.",t:6},
  {en:"ironic",fa:"کنایه‌آمیز/طعنه‌آمیز",ex:"It's ironic that the fire station burned.",t:7},
  {en:"understatement",fa:"کم‌گویی",ex:"Calling it a 'small issue' is an understatement.",t:7},
  {en:"resilient",fa:"مقاوم، تاب‌آور",ex:"Children are remarkably resilient.",t:7},
  {en:"nuance",fa:"تفاوت ظریف",ex:"Translation often loses nuance.",t:7},
  {en:"sarcasm",fa:"کنایهٔ تلخ",ex:"His sarcasm went unnoticed by the tourists.",t:7},
  {en:"twist",fa:"پیچش داستان",ex:"The movie has a shocking twist.",t:8},
  {en:"acclaim",fa:"ستایش منتقدان",ex:"The play received critical acclaim.",t:8},
  {en:"portray",fa:"به تصویر کشیدن",ex:"The film portrays daily life honestly.",t:8},
  {en:"vivid",fa:"زنده و روشن (توصیف)",ex:"She gave a vivid description of the market.",t:8},
  {en:"plausible",fa:"باورپذیر، محتمل",ex:"His explanation sounded plausible.",t:9},
  {en:"discrepancy",fa:"اختلاف/ناسازگاری",ex:"There is a discrepancy between the two reports.",t:9},
  {en:"prevalent",fa:"شیوع‌یافته",ex:"The practice is prevalent among teens.",t:9},
  {en:"mitigate",fa:"کاهش دادن (خطر)",ex:"Measures to mitigate the risk were taken.",t:9},
  {en:"sign-off",fa:"تأیید و امضا",ex:"We need your sign-off by Tuesday.",t:10},
  {en:"circle back",fa:"بعداً بازگشت به موضوع",ex:"Let me circle back with the numbers.",t:10},
  {en:"flag",fa:"به علامت گذاشتن/اعلام",ex:"I'd like to flag a potential delay.",t:10},
  {en:"headway",fa:"پیشرفت",ex:"The talks are making headway.",t:10}
];
DATA.dailyIdioms = [
  {en:"Burning the midnight oil",fa:"تا دیروقت کار کردن",ex:"He's burning the midnight oil before the exam."},
  {en:"Hit the ground running",fa:"از همان ابتدا شروع قوی",ex:"New interns hit the ground running here."},
  {en:"A blessing in disguise",fa:"خیری در پوشش شر",ex:"Losing that job was a blessing in disguise."},
  {en:"Back to the drawing board",fa:"بازگشت به مرحلهٔ طراحی",ex:"The prototype failed — back to the drawing board."},
  {en:"Worth its weight in gold",fa:"بسیار باارزش",ex:"Her advice proved worth its weight in gold."},
  {en:"The tip of the iceberg",fa:"نوک کوه یخ",ex:"These complaints are just the tip of the iceberg."},
  {en:"Cut to the chase",fa:"سر اصل مطلب رفتن",ex:"Let's cut to the chase: we need more time."},
  {en:"Think outside the box",fa:"خارج از چارچوب فکر کردن",ex:"The campaign succeeded because the team thought outside the box."},
  {en:"Wear many hats",fa:"چند نقش هم‌زمان داشتن",ex:"At startups you wear many hats."},
  {en:"A win-win situation",fa:"وضعیت برد-برد",ex:"The partnership turned into a win-win situation."},
  {en:"Put the cart before the horse",fa:"کار را وارونه انجام دادن",ex:"Don't put the cart before the horse — research first."},
  {en:"When in doubt, leave it out",fa:"در تردید، حذف کن",ex:"When in doubt, leave it out — especially in resumes."},
  {en:"Go the extra mile",fa:"فراتر از وظیفه تلاش کردن",ex:"She went the extra mile for every client."},
  {en:"Keep your eye on the ball",fa:"حواستان به هدف باشد",ex:"Exams week: keep your eye on the ball."},
  {en:"A storm in a teacup",fa:"هیاهوی بی‌دلیل",ex:"Their argument was a storm in a teacup."},
  {en:"Out of the frying pan into the fire",fa:"از چوپان به گرگ",ex:"Quitting without a plan? Out of the frying pan into the fire."},
  {en:"Time flies when you're having fun",fa:"خوش باشی زود می‌گذرد",ex:"We finished the game in two hours — time flies."},
  {en:"Better late than never",fa:"دیر بهتر از هرگز",ex:"You started learning at 40? Better late than never!"},
  {en:"Hit the nail on the head",fa:"دقیقاً به هدف زدن",ex:"That's exactly the issue — you hit the nail on the head."},
  {en:"Back to square one",fa:"برگشت به نقطهٔ صفر",ex:"The test failed, so we're back to square one."},
  {en:"A blessing in disguise",fa:"نیکبختی در لباس مصیبت",ex:"Losing that job was a blessing in disguise."},
  {en:"Burning bridges",fa:"پل‌ها را خراب کردن",ex:"Don't burn bridges — you may need them later."},
  {en:"The ball is in your court",fa:"توپ در زمین توست",ex:"I've sent the proposal; the ball is in your court."},
  {en:"Cut to the chase",fa:"سر اصل مطلب رفتن",ex:"Cut to the chase — what do you recommend?"}
];


/* ---------- درس‌های سطح صفر و گرامر تکمیلی ---------- */
DATA.lessons = DATA.lessons.concat([

/* — سطح صفر (A0) — ترم ۱ Beginning — */
L("a0a","pron","A0","الفبا و صداهای انگلیسی (از صفر)",12,30,
`<p>۲۶ حرف انگلیسی فقط ۵ صدا دارد که همه از همین‌ها ساخته می‌شوند.</p>
<h4>سه دستهٔ حروف</h4>
<ul><li><b>مصوت‌ها (Vowels):</b> <span class="en">a e i o u</span> → قلب هر کلمه‌اند</li>
<li><b>همصوت‌ها (Consonants):</b> بقیهٔ حروف: <span class="en">b c d f…</span></li>
<li><b>دوقلوهای سخت:</b> <span class="en">th / sh / ch / ph / wh</span></li></ul>
<h4>صداهای طلایی</h4>
<p><span class="chip en">cat /æ/</span> <span class="chip en">bed /e/</span> <span class="chip en">sit /ɪ/</span> <span class="chip en">hot /ɒ/</span> <span class="chip en">cup /ʌ/</span></p>
<h4>نکتهٔ حیاتی</h4><p><span class="en">th</span> را زیر زبان بگذار و باد بده: <span class="en">think / this</span>. <span class="en">ph</span> همان <span class="en">f</span> است: <span class="en">phone</span>.</p>`,
[{en:"She sells sea shells.",fa:"او صدف‌های دریایی می‌فروشد (تمرین s و sh)."},
 {en:"Three thin thieves.",fa:"سه دزد لاغر (تمرین th)."},
 {en:"My phone is fine.",fa:"گوشی‌ام سالم است (ph = f)."}],
[{q:"کدام حرف مصوت است؟",o:["r","u","s","t"],a:1},
 {q:"«ph» در phone چه صدایی دارد؟",o:["p","f","h","v"],a:1},
 {q:"کدام کلمه با /æ/ شروع می‌شود؟",o:["apple","egg","ice","orange"],a:0}],
`<p>روزی ۵ دقیقه بلند بخوان؛ صدای درست از همان روز اول، تلفظ شما را می‌سازد. ${ico("letters",18)}</p>`),

L("a0b","speaking","A0","نخستین جمله‌های ضروری",10,25,
`<p>بدون گرامر، فقط حفظ این ۱۲ جمله — از روز اول می‌توانید ارتباط بگیرید:</p>
<h4>سلام و مود</h4><p><span class="chip en">Hi! / Hello!</span> <span class="chip en">Good morning!</span> <span class="chip en">How are you? — Fine, thanks.</span></p>
<h4>لطفاً و ممنون</h4><p><span class="chip en">Please.</span> <span class="chip en">Thank you. — You're welcome.</span> <span class="chip en">Sorry. / Excuse me.</span></p>
<h4>نجات‌دهنده‌ها</h4><p><span class="chip en">I don't understand.</span> <span class="chip en">Can you repeat, please?</span> <span class="chip en">Yes / No.</span> <span class="chip en">A little English.</span></p>`,
[{en:"Excuse me, where is the station?",fa:"ببخشید، ایستگاه کجاست؟"},
 {en:"Sorry, I don't understand. Please repeat.",fa:"متأسفانه نمی‌فهمم. لطفاً دوباره بگویید."},
 {en:"Thank you so much!",fa:"خیلی ممنون!"}],
[{q:"وقتی چیزی را نفهمیدی چه بگویی؟",o:["I don't know you","I don't understand","No understand me","I not know"],a:1},
 {q:"برای جلب توجه مؤدبانه:",o:["Hey you!","Excuse me.","What?","Listen!"],a:1},
 {q:"پاسخ به «Thank you»:",o:["Yes","You're welcome","OK","No"],a:1}],
`<p>این ۱۲ جمله را امروز ۳ بار بلند تکرار کنید؛ فردا در موقعیت واقعی به کار ببرید. ${ico("chat",18)}</p>`),

L("a0c","grammar","A0","فعل بودن: am / is / are و معرفی خود",12,30,
`<p>اولین گرامر زندگی: فعل <b class="en">be</b> با سه لباس!</p>
<h4>نقشه</h4><p class="en-box">I <b>am</b> · He / She / It <b>is</b> · You / We / They <b>are</b></p>
<h4>جملهٔ معرفی</h4><p class="en-box">I am Sara. &nbsp;|&nbsp; You are a student. &nbsp;|&nbsp; She is my teacher.</p>
<h4>سوال و منفی</h4><p class="en-box">Are you Iranian? — Yes, I am. / No, I'm not.<br>She is not (isn't) tired.</p>
<p>${ico("warn",18)} فاعل و فعل باید جفت شوند: <span class="en">I is</span> ✗ → <span class="en">I am</span> ✓</p>`,
[{en:"My name is Ali; I am from Iran.",fa:"نامم علی است؛ از ایرانم."},
 {en:"Are you a teacher? — Yes, I am.",fa:"معلمی؟ — بله."},
 {en:"The book is on the table.",fa:"کتاب روی میز است."}],
[{q:"I ___ a student.",o:["is","am","are","be"],a:1},
 {q:"They ___ from Spain.",o:["is","am","are","be"],a:2},
 {q:"«او خسته نیست» یعنی:",o:["She not tired","She isn't tired","She not is tired","She doesn't tired"],a:1}],
`<p>۵ جمله دربارهٔ خانواده‌تان با am/is/are بنویسید. ${ico("pen",18)}</p>`),

/* — گرامر تا سطح عالی — */
L("g13","grammar","A2","used to / be used to / get used to",13,35,
`<p>سه ساختار شبیه‌هاید اما معنا فرق دارد:</p>
<h4>تفاوت‌ها</h4><ul>
<li><b>used to</b> → در گذشته بود ولی الان نیست: <span class="en">I used to smoke.</span></li>
<li><b>be used to</b> → به چیزی عادت دارم (فعلing): <span class="en">I'm used to waking up early.</span></li>
<li><b>get used to</b> → دارم عادت می‌کنم: <span class="en">I'm getting used to the noise.</span></li></ul>
<h4>منفی و سوال</h4><p class="en-box">I didn't use to like tea. &nbsp;|&nbsp; Did you use to live here?</p>`,
[{en:"I used to walk to school, but now I drive.",fa:"قبلاً پیاده به مدرسه می‌رفتم، الان رانندگی می‌کنم."},
 {en:"She is used to working nights.",fa:"او به کار شبانه عادت دارد."},
 {en:"It took weeks to get used to the new software.",fa:"هفته‌ها طول کشید تا به نرم‌افزار جدید عادت کنم."}],
[{q:"«قبلاً می‌رفتم (ولی الان نه)»:",o:["I'm used to go","I used to go","I use to went","I was used go"],a:1},
 {q:"«به شلوغی عادت دارم»:",o:["I get used to noise","I used to noise","I'm used to the noise","I am use noise"],a:2},
 {q:"در used to گذشته، فعل اصلی:",o:["مصدر با to","گذشته","ing","ساده بدون to"],a:0}],
`<p>سه جمله: یکی از عادت‌های قدیمی، یکی عادت فعلی، یکی در حال عادت شدن. ${ico("refresh",18)}</p>`),

L("g9","grammar","B1","گزارش گفتار (Reported Speech)",16,42,
`<p>حرف کسی را نقل‌قول می‌کنیم؛ زمان و ضمیر «عقب می‌کشد» (backshift).</p>
<h4>قانون طلایی</h4><p class="en-box">present → past &nbsp;|&nbsp; past → past perfect &nbsp;|&nbsp; will → would &nbsp;|&nbsp; am/is/are → was/were</p>
<h4>نقل‌قول مستقیم و غیرمستقیم</h4><p class="en-box">"I am tired," she said. → She said (that) <b>she was</b> tired.<br>"I will call you," he said. → He said he <b>would</b> call me.</p>
<h4>قیدهای زمان و مکان</h4><p><span class="en">now → then · today → that day · here → there · tomorrow → the next day</span></p>
<p>${ico("warn",18)} اگر هنوز واقعیت دارد می‌توان بدون جابه‌جایی هم گفت (گفتار نویسنده).</p>`,
[{en:"\"I'm busy,\" she said. → She said she was busy.",fa:"گفت پرمشغله است (زمان عقب کشیده شد)."},
 {en:"\"We met yesterday,\" they said. → They said they had met the day before.",fa:"گفتند روز قبل هم دیگر را دیده بودند."},
 {en:"\"I'll wait,\" he said. → He said he would wait.",fa:"گفت صبر می‌کند."}],
[{q:"«او گفت من می‌روم» (نقل‌قول درست):",o:["He said I go.","He said I will go.","He said he would go.","He says I went."],a:2},
 {q:"«فردا» در گزارش:",o:["tomorrow","yesterday","the next day","now"],a:2},
 {q:"«I am happy» → He said …",o:["he is happy","he was happy","he were happy","he happy"],a:1}],
`<p>۵ جملهٔ گفتاری دوستانه را به Reported تبدیل کنید. ${ico("speaker",18)}</p>`),

L("g11","grammar","B1","جملات وابستهٔ نسبی (Relative Clauses)",16,42,
`<p>به‌جای دو جملهٔ جدا، با <b>who / which / that</b> وصلشان کنیم:</p>
<h4>کاربردها</h4><ul>
<li><b>انسان:</b> <span class="en">The woman who called you is my boss.</span></li>
<li><b>چیز:</b> <span class="en">The book which/that I bought is great.</span></li>
<li><b>مالکیت:</b> <span class="en">The man whose car was stolen reported it.</span></li>
<li><b>مکان/زمان:</b> <span class="en">the day when… · the place where…</span></li></ul>
<h4>حذف مفعول</h4><p>در گفتار معمول حذف می‌شود: <span class="en">The guy (that) I met → The guy I met.</span></p>
<p>${ico("warn",18)} <span class="en">who</span> برای انسان، <span class="en">which</span> برای چیز، <span class="en">whose</span> برای مالکیت.</p>`,
[{en:"The restaurant where we had dinner was fantastic.",fa:"رستورانی که شام خوردیم فوق‌العاده بود."},
 {en:"She is the engineer who designed the bridge.",fa:"او مهندسی است که پل را طراحی کرد."},
 {en:"I lost the keys which were on the table.",fa:"کلیدهایی که روی میز بود را گم کردم."}],
[{q:"کلمهٔ نادرست:",o:["the man who called","the book that I read","the city which I love","the whose pen I took owner?"],a:3},
 {q:"«پسری که می‌شناسمش»:",o:["the boy which I know","the boy I know","the boy who know me","the boy me knowing"],a:1},
 {q:"برای مالکیت:",o:["who","which","whose","where"],a:2}],
`<p>سه جملهٔ جدا را با who/which/whose به یک جملهٔ پیوسته تبدیل کنید. ${ico("link",18)}</p>`),

L("g14","grammar","B1","آیندهٔ کامل و استمراری",14,40,
`<p>دو زمان آیندهٔ «غیرمعمول» که در آزمون‌ها می‌درخشند:</p>
<h4>Future Perfect — تا فلان زمان تمام شده</h4><p class="en-box">will have + past participle<br><i>By next week, I will have finished the course.</i></p>
<h4>Future Continuous — در فلان زمان در جریان</h4><p class="en-box">will be + verb<b>ing</b><br><i>This time tomorrow, I will be sitting on the beach.</i></p>
<h4>نشانه‌ها</h4><p><span class="en">by + time</span> → معمولاً کامل · <span class="en">at 8 p.m. tomorrow</span> → معمولاً استمراری</p>`,
[{en:"By 2030, scientists will have found new energy sources.",fa:"تا ۲۰۳۰ دانشمندان منابع انرژی جدیدی پیدا کرده‌اند."},
 {en:"Don't call at nine; I will be having dinner.",fa:"ساعت ۹ زنگ نزن؛ دارم شام می‌خورم."}],
[{q:"By noon, we ___ the report.",o:["will finish","will have finished","will be finishing","finished"],a:1},
 {q:"«فردا همین ساعت دارم پرواز می‌کنم»:",o:["will fly","will have flown","will be flying","fly"],a:2},
 {q:"نشانهٔ future perfect:",o:["right now","by + زمان","every day","last night"],a:1}],
`<p>از برنامهٔ فردا/هفتهٔ آینده ۳ جملهٔ will have و will be بنویسید. ${ico("plane",18)}</p>`),

L("g10","grammar","B2","قیدهای استنباطی (Modals of Deduction)",15,42,
`<p>با این قیدها <b>حدس می‌زنید</b> — قاطعیت از صفر تا صد:</p>
<h4>خط قاطعیت</h4><p class="en-box">مطمئن مثبت: <b>must be/have done</b> · مطمئن منفی: <b>can't be/can't have done</b><br>احتمال: <b>might / may / could</b> · احتمال گذشته: <b>might have + pp</b></p>
<h4>مثال</h4><ul><li><span class="en">She must be at work; her car is gone.</span> (قطعی مثبت)</li>
<li><span class="en">He can't have forgotten; he never forgets.</span> (قطعی منفی)</li>
<li><span class="en">They may have missed the train.</span> (شاید)</li></ul>
<h4>حال شکل‌ها</h4><p><span class="en">It must be raining. · You can't be serious. · It might have been a mistake.</span></p>`,
[{en:"Keys aren't here; they must be in the car.",fa:"کلیدها اینجا نیستند؛ حتماً در ماشین‌اند."},
 {en:"She can't have finished already — it was a huge task.",fa:"نباید تا الان تمام کرده باشد — کار عظیمی بود."},
 {en:"It could be a misunderstanding.",fa:"شاید سوءتفاهمی بیشتر نباشد."}],
[{q:"قطعی منفی («قطعاً نیست»):",o:["mustn't have been","can't have been","might not be maybe","shouldn't be"],a:1},
 {q:"«شاید فراموش کرده باشد»:",o:["must have forgotten","can't have forgotten","might have forgotten","has forgotten"],a:2},
 {q:"«حتماً باران می‌آید» (استنباط حال):",o:["must be raining","might rain last","can't rain now","should rain yesterday"],a:0}],
`<p>از وسایل اطرافت ۵ حدس با must / can't / might بنویسید. ${ico("magnifier",18)}</p>`),

L("g12","grammar","B2","حروف تعریف و تعیین عمیق (Articles)",16,44,
`<p><b class="en">a / the / Ø</b> تنها در ظاهر ساده‌اند — معنا را عوض می‌کنند:</p>
<h4>a / an</h4><p>یکی از جمع، اولین بار، شغل: <span class="en">She is a doctor. · I saw a dog.</span></p>
<h4>the</h4><p>مشخص/تکرار/منحصربه‌فرد/ترین: <span class="en">the sun · the book I told you about · the best student</span></p>
<h4>حذف (∅)</h4><ul><li>اسامی عام جمع: <span class="en">Cats are cute.</span></li>
<li>زبان‌ها و ملیت‌ها: <span class="en">She speaks Persian; they are Iranian.</span></li>
<li>وعده غذا، ورزش، زبان‌ها با the نمی‌گیرند: <span class="en">have lunch · play football · study English</span></li></ul>
<h4>اشتباه‌های قاتل</h4><p>~~in the morning every day~~ → <span class="en">every morning</span> ✓ · ~~go to the school~~ (برای یادگیری) → <span class="en">go to school</span> ✓</p>`,
[{en:"I play football every evening, but the football match was canceled.",fa:"هر عصر فوتبال بازی می‌کنم، ولی مسابقهٔ فوتبال لغو شد."},
 {en:"She speaks three languages: English, French and Persian.",fa:"سه زبان حرف می‌زند: انگلیسی، فرانسوی و فارسی."}],
[{q:"«عاشق سگ‌ها هستم»:",o:["I love a dogs","I love the dogs","I love dogs","I love dog's"],a:2},
 {q:"«هر صبح زود بیدار می‌شوم»:",o:["in the morning every day","every the morning","every morning","in every morning"],a:2},
 {q:"«کتابی که بهت گفتم»:",o:["a book I told","the book I told you about","book told","an book"],a:1}],
`<p>یک پاراگراف ۶ جمله‌ای بنویسید و برای هر اسم a/the/∅ را انتخاب کنید. ${ico("target",18)}</p>`)
]);
DATA.lessons.sort((a,b)=>DATA.lessonTerm(a)-DATA.lessonTerm(b));


/* ---------- کتابخانهٔ گرامر (صفر تا سطح عالی) ---------- */
DATA.grammarGuide = [
{lv:"A0",title:"فعل بودن am / is / are", titleEn:"The verb 'to be' (am / is / are)",sum:"ستون اولین جمله‌ها؛ فاعل تعیین می‌کند کدام بیاید.",
 rules:["I am · He/She/It is · You/We/They are","سوال: فعل اول — Are you ready? · Is she here?","منفی: isn't / aren't · I'm not"],
 ex:[{en:"I am a student.",fa:"من دانش‌آموزم."},{en:"They are not at home.",fa:"خانه نیستند."}],trap:"«I is» هرگز! فقط I am."},
{lv:"A0",title:"ضمیرها و مالکیت (I / my / me)", titleEn:"Pronouns & possessives (I / my / me)",sum:"کی هستم، مال کیست، به کی می‌گوییم.",
 rules:["I, you, he, she, it, we, they (فاعلی)","my/your/his/her/its/our/their (مالکیت)","me/you/him/her/us/them (مفعولی)"],
 ex:[{en:"This is my book; give it to me.",fa:"این کتاب من است؛ به من بده."},{en:"She helps her mother.",fa:"به مادرش کمک می‌کند."}],trap:"me و I را قاطی نکن: «me and Sara» ✗ → «Sara and I» ✓"},
{lv:"A1",title:"حال ساده و قاعدهٔ s", titleEn:"Present Simple & the -s rule",sum:"عادت‌ها و واقعیت‌ها؛ با he/she/it فعل s می‌گیرد.",
 rules:["I/You/We/They + verb · He/She/It + verb+s","منفی: don't/doesn't + ساده","سوال: Do/Does + فاعل + ساده","نشانه‌ها: always, usually, every day"],
 ex:[{en:"She works at night.",fa:"او شب‌ها کار می‌کند."},{en:"Do you like tea?",fa:"چای دوست داری؟"}],trap:"watch → watches · study → studies (y بعد از صدادار)"},
{lv:"A1",title:"سوال و منفی با do / does", titleEn:"Questions & negatives with do / does",sum:"برای پرسیدن و نفی در حال ساده به کمک کمکی نیاز داریم.",
 rules:["Do I/you/we/they + ساده","Does he/she/it + ساده (بدون s روی فعل)","پاسخ کوتاه: Yes, I do. / No, she doesn't."],
 ex:[{en:"Does it rain a lot here?",fa:"اینجا باران زیاد می‌بارد؟"},{en:"He doesn't watch TV.",fa:"تلویزیون نمی‌بیند."}],trap:"Does he plays? ✗ → Does he play? ✓"},
{lv:"A1",title:"حروف اضافهٔ زمان in / on / at", titleEn:"Time prepositions: in / on / at",sum:"ماه/سال ← in · روزها ← on · ساعت ← at.",
 rules:["in: months, years, morning/afternoon/evening (the morning)","on: days, dates — on Monday, on May 5th","at: clock times, night — at 7 o'clock, at night"],
 ex:[{en:"We meet on Friday at 6.",fa:"جمعه ساعت ۶ می‌بینیمش."},{en:"He was born in 2005.",fa:"در ۲۰۰۵ به دنیا آمد."}],trap:"at night ولی in the morning (با the)!"},
{lv:"A1",title:"there is / there are", titleEn:"there is / there are",sum:"وجود چیزی را اعلام می‌کنیم، بدون فاعل واقعی.",
 rules:["there is + مفرد/غیرقابل شمارش · there are + جمع","سوال: Is there…? / Are there…?","منفی: There isn't / There aren't"],
 ex:[{en:"There are three books on the desk.",fa:"روی میز سه کتاب است."},{en:"Is there a pharmacy near here?",fa:"نزدیک‌جا داروخانه هست؟"}],trap:"«It is a book» موجودیت نیست؛ there is برای «…وجود دارد» است."},
{lv:"A2",title:"گذشتهٔ ساده و نشانه‌هایش", titleEn:"Past Simple & its signals",sum:"رویداد تمام‌شده در زمان مشخص؛ اغلب فعل ed می‌گیرد.",
 rules:["فعل + ed (worked) · ایرادی‌ها: went, saw, had…","منفی: didn't + ساده","نشانه‌ها: yesterday, last week, ago, in 2019"],
 ex:[{en:"We visited Rome last year.",fa:"پارسال رم را دیدیم."},{en:"She didn't call me.",fa:"به من زنگ نزد."}],trap:"didn't went ✗ → didn't go ✓"},
{lv:"A2",title:"آینده: will در برابر be going to", titleEn:"Future: will vs be going to",sum:"تصمیم لحظه‌ای در برابر برنامهٔ قبلی.",
 rules:["will: تصمیم آنی، پیش‌بینی، وعده","be going to: قصد قبلی، پیش‌بینی با شواهد الان","شکل: will + base · am/is/are going to + base"],
 ex:[{en:"I'll help you!",fa:"کمکت می‌کنم (همین الان)!"},{en:"It's going to rain; look at the clouds.",fa:"دارد باران می‌آید؛ ابرها را ببین."}],trap:"I will to go ✗ → I will go ✓"},
{lv:"A2",title:" WANT + to و تصمیم‌ها", titleEn:"WANT + to & decisions",sum:"افعالی که بعدشان مصدر با to می‌نشیند.",
 rules:["want / need / hope / decide / plan / would like + to + verb","منفی: don't want to","سوال: Do you want to…?"],
 ex:[{en:"I want to learn English.",fa:"می‌خوام انگلیسی یاد بگیرم."},{en:"She plans to travel next year.",fa:"برای سال بعد سفر برنامه دارد."}],trap:"want that ✗ → want to ✓ · want شرطی: I'd like to…"},
{lv:"A2",title:"قیدها و ترتیب آن‌ها", titleEn:"Adverbs & their order",sum:"قید کجا در جمله می‌نشیند؟ مکان ← فرکانس ← زمان ← نحو.",
 rules:["ترتیب: Manner → Place → Time: «She quickly opened the door at home yesterday.»","فرکانس بعد از be و قبل از فعل اصلی: He is always late. / She often reads.","تبدیل صفت به قید: quick → quickly, easy → easily"],
 ex:[{en:"He always arrives early.",fa:"او همیشه زود می‌رسد."},{en:"We will meet there tomorrow.",fa:"فردا آنجا می‌بینیمش."}],trap:"close (صفت/فعل) ≠ closely (قید)؛ He runned fast ✗ → He ran fast ✓"},
{lv:"B1",title:"حال کامل Present Perfect", titleEn:"Present Perfect",sum:"تجربه و نتیجهٔ گذشته بدون زمان مشخص، وصل به حال.",
 rules:["have/has + III (worked, gone)","نشانه‌ها: ever, never, already, yet, just, since, for","مقایسه با گذشته: زمان مشخص (yesterday/in 2019) ← Past Simple"],
 ex:[{en:"I have never been to Japan.",fa:"هرگز به ژاپن نرفته‌ام."},{en:"She has just left.",fa:"تازه رفته."}],trap:"I have seen him yesterday ✗ → I saw him yesterday ✓"},
{lv:"B1",title:"شرطی نوع اول (First Conditional)", titleEn:"First Conditional",sum:"احتمال واقعی در آینده: اگر شد، می‌شود.",
 rules:["If + present simple, will + base","شکل‌های جایگزین: unless · when (قطعی‌تر)","کاربرد: پیش‌بینی، تهدید، وعده"],
 ex:[{en:"If it rains, we will stay home.",fa:"اگر باران بیاید، خانه می‌مانیم."},{en:"Unless you hurry, you'll miss the bus.",fa:"اگر عجله نکنی، اتوبوس را از دست می‌دهی."}],trap:"If it will rain ✗ → If it rains ✓ (شرطی با آینده نمی‌شود)"},
{lv:"B1",title:"شرطی نوع دوم (Second Conditional)", titleEn:"Second Conditional",sum:"فرض غیر واقعی در حال/آینده و نتیجهٔ نامحتمل.",
 rules:["If + past simple, would + base","If I were you… (were برای همه)","کاربرد: توصیه، تخیل، کم‌احتمال"],
 ex:[{en:"If I won the lottery, I would travel the world.",fa:"اگر بخت‌آزمایی را ببرم، دور دنیا سفر می‌کنم."},{en:"What would you do if you were rich?",fa:"اگر ثروتمند بودی چه می‌کردی؟"}],trap:"If I was you ✗ (در این فرم) → If I were you ✓"},
{lv:"B1",title:"فعل مجهول Passive", titleEn:"Passive Voice",sum:"وقتی عمل مهم‌تر از عامل است: be + III.",
 rules:["در هر زمان: be (تغییر زمان) + past participle","با عامل: The bridge was built by engineers.","خبری/علمی: is believed, is known, will be announced"],
 ex:[{en:"This song was written in 1985.",fa:"این آهنگ در ۱۹۸۵ نوشته شد."},{en:"Mistakes will be corrected.",fa:"اشتباهات اصلاح خواهند شد."}],trap:"The car repaired ✗ → The car was repaired ✓"},
{lv:"B1",title:"گزارش گفتار Reported Speech", titleEn:"Reported Speech",sum:"نقل‌قول: زمان و ضمیر و قیدها یک قدم عقب می‌کشند.",
 rules:["present → past · past → had + pp · will → would","now → then · today → that day · tomorrow → the next day","گوینده در گذشته + هنوز واقعیت دارد → می‌توان تغییر نداد"],
 ex:[{en:"\"I'm busy,\" she said. → She said she was busy.",fa:"گفت پرمشغله است."},{en:"\"I'll wait,\" he said. → He said he would wait.",fa:"گفت صبر می‌کند."}],trap:"He said me ✗ → He said (that)… / He told me… ✓"},
{lv:"B1",title:"جملات وابستهٔ نسبی", titleEn:"Relative Clauses",sum:"who / which / that / whose برای وصل کردن جمله‌ها.",
 rules:["انسان: who/that · چیز: which/that · مکان: where · زمان: when","مالکیت: whose","در گفتار مفعول می‌تواند حذف شود: the guy (that) I met"],
 ex:[{en:"The woman who called is my boss.",fa:"زنی که زنگ زد رئیسم است."},{en:"This is the house where I grew up.",fa:"این خانه‌ای است که در آن بزرگ شدم."}],trap:"who برای چیز و which برای انسان ممنوع."},
{lv:"B1",title:"وجوب و توصیه: must / have to / should", titleEn:"Obligation: must / have to / should",sum:"سه سطح اجبار و توصیه — با فرق‌های ظریف.",
 rules:["must: اجبار داخلی/قوانین فوری · have to: اجبار بیرونی","mustn't: ممنوعیت · don't have to: لازم نیست","should / shouldn't: توصیه"],
 ex:[{en:"You must wear a helmet; it's the law.",fa:"کلاه ایمنی الزامی است (قانون)."},{en:"You don't have to come early.",fa:"لازم نیست زود بیایی."}],trap:"mustn't ≠ don't have to — اولی «ممنوع»، دومی «لازم نیست»."},
{lv:"B2",title:"شرطی سوم و مختلط", titleEn:"Third & Mixed Conditionals",sum:"گذشتهٔ غیرقابل تغییر، حسرت و ترکیب حال/گذشته.",
 rules:["If + had + pp, would have + pp","I wish I had… / If only…","مختلط: شرط حال/گذشته + نتیجهٔ گذشته (If I were braver, I would have spoken.)"],
 ex:[{en:"If we had left earlier, we would have caught the train.",fa:"اگر زودتر رفته بودیم، قطار را می‌گرفتیم."},{en:"I wish I had studied medicine.",fa:"کاش پزشکی خوانده بودم."}],trap:"If I would have known ✗ → If I had known ✓"},
{lv:"B2",title:"قیدهای استنباطی Must / Can't / Might", titleEn:"Modal deduction: Must / Can't / Might",sum:"حدس قاطع تا احتمال: must مثبت، can't منفی.",
 rules:["must be/have: قطعی مثبت · can't be/have: قطعی منفی","might/may/could: احتمال · might have + pp: احتمال گذشته","حال: It must be raining. · گذشته: He can't have forgotten."],
 ex:[{en:"She must be at work; her car is gone.",fa:"حتماً سر کار است."},{en:"They might have missed the flight.",fa:"شاید پرواز را از دست داده باشند."}],trap:"mustn't have = «نباید کرده باشد» (توصیهٔ گذشته) ≠ «قطعاً نکرده» (can't have)."},
{lv:"B2",title:"حروف تعریف a / the / ∅", titleEn:"Articles: a / the / ∅",sum:"مشخص‌کنندهٔ معنا: یکی، همان، یا عام.",
 rules:["a/an: نخستین بار، یکی از جمع، شغل","the: تکراری/تک/ترین/ترین صفت","∅: زبان‌ها، وعده‌ها، اسامی عام جمع: study English, have lunch"],
 ex:[{en:"Cats are independent animals.",fa:"گربه‌ها حیواناتی مستقل‌اند."},{en:"The book you gave me is wonderful.",fa:"کتابی که بهم دادی فوق‌العاده‌ست."}],trap:"go to the school (برای یادگیری) ✗ → go to school ✓"},
{lv:"B2",title:"وارونه‌سازی Inversion", titleEn:"Inversion",sum:"شروع جمله با قید منفی ← فعل کمکی قبل از فاعل.",
 rules:["Neg/Restrictive adv + auxiliary + subject + …","never, rarely, seldom, hardly…when, no sooner…than, not only","Not only did he arrive late, but…"],
 ex:[{en:"Never have I seen such a view.",fa:"هرگز چنین منظره‌ای ندیده‌ام."},{en:"No sooner had we sat down than the phone rang.",fa:"به‌محض نشستن تلفن زنگ خورد."}],trap:"Never I have seen ✗ → Never have I seen ✓"},
{lv:"C1",title:"جملات تأکیدی Cleft", titleEn:"Cleft Sentences",sum:"با It-cleft و Wh-cleft روی بخشی از جمله نور بیندازید.",
 rules:["It was/were + تأکیدی + who/that + بقیه","What/All + … + is/was + تأکید","Fronting: آوردن مفعول/مکمل ابتدای جمله"],
 ex:[{en:"It is the process that matters most.",fa:"این فرآیند است که بیشتر اهمیت دارد."},{en:"What we need is time.",fa:"آنچه لازم داریم زمان است."}],trap:"It was him who… (رسمی: whom) — در گفتار him پذیرفته است."},
{lv:"C1",title:"شرطی‌های پیشرفته و فرض دور", titleEn:"Advanced conditionals & hypotheticals",sum:"Were to، Should حذف‌شده و فرم‌های رسمی.",
 rules:["Should you need help… = If you should need help","Were it not for… = If it were not for","If the market were to fall… (فرض بسیار بعید)"],
 ex:[{en:"Should you require details, contact us.",fa:"اگر به جزئیات نیاز داشتید، تماس بگیرید."},{en:"But for your help, I would have failed.",fa:"کمک تو نبود، شکست می‌خوردم."}],trap:"حذف If فقط با Should/Were/Had ممکن است."},
{lv:"C2",title:"Subjunctive التزامی", titleEn:"Subjunctive",sum:"پس از پیشنهاد، ضرورت و درخواست: فعل ساده بدون to.",
 rules:["suggest/insist/demand/recommend + that + ساده","It is vital/essential that + ساده (be، نه is)","فرم‌های قدیمی: God save the King · long live…"],
 ex:[{en:"The board insists that the report be submitted by Monday.",fa:"هیئت اصرار دارد گزارش تا دوشنبه تسلیم شود."},{en:"I suggest he go now.",fa:"پیشنهاد می‌کنم الان برود."}],trap:"suggest him to go ✗ → suggest that he go ✓"},
{lv:"C2",title:"حذف و جمع‌بندی در گفتار (Ellipsis)", titleEn:"Ellipsis in speech",sum:"حذف آنچه از بافت واضح است — راز گفتار سریع.",
 rules:["پاسخ کوتاه: Ready? — Yes, I am (ready).","حذف مفعول: Do you play? — Yes, I do (play).","شرطی حذفی: If (it is) necessary, we'll postpone.","کوتاه‌شدن‌ها: gonna, wanna, should've, 's"],
 ex:[{en:"\"Want to come?\" — \"Can't.\"",fa:"«میای؟» — «نمی‌تونم» (هر دو حذف دارند)."},{en:"If necessary, we will delay the launch.",fa:"در صورت لزوم، عرضه را به تعویق می‌اندازیم."}],trap:"در نوشتار رسمی حذف ممنوع؛ فقط گفتار طبیعی."},
{lv:"A0",title:"حروف تعریف a / an", titleEn:"Articles: a / an",sum:"یکی یا یکی از آن نوع — صدای اول کلمه تعیین می‌کند.",
 rules:["a + صدای همیشه (a book) · an + صدای مصوت (an hour، نه an university)","یک‌بار: a teacher · بار دوم: the teacher (مشخص)","معنی‌دار: I need a pen (هر قلمی)"],
 ex:[{en:"She is an engineer.",fa:"او یک مهندس است."},{en:"I waited an hour.",fa:"یک ساعت صبر کردم."}],
 trap:"a university (u صدای ی) ✓ · an hour (h بی‌صدا) ✓"},
{lv:"A2",title:"صفت مقایسه‌ای و عالی", titleEn:"Comparative & superlative adjectives",sum:"تر / مترین با کوتاه‌ها -er/-est و بلندها more/most.",
 rules:["کوتاه: cheap → cheaper → the cheapest","بلند: beautiful → more beautiful → the most beautiful","نامنظم: good → better → best · bad → worse → worst","با than مقایسه: better than him"],
 ex:[{en:"This route is faster than the other one.",fa:"این مسیر از آن یکی سریع‌تر است."},{en:"It's the most useful app on my phone.",fa:"مفیدترین اپ گوشی من است."}],
 trap:"more better ✗ → better ✓"},
{lv:"B2",title:"Infinitive یا Gerund؟", titleEn:"Infinitive or Gerund?",sum:"بعضی افعال بعد از خودشان فقط to+فعل یا فقط -ing می‌خواهند.",
 rules:["to + فعل: decide, plan, hope, agree, refuse","-ing: enjoy, avoid, suggest, keep, mind","دو معنی: remember to (یادآوری برای انجام) vs remember doing (یادآوریِ انجام‌شده)"],
 ex:[{en:"We avoided mentioning the price.",fa:"از بردن قیمت پرهیز کردیم."},{en:"She promised to call back.",fa:"قول زنگ زدن داد."}],
 trap:"enjoy to do ✗ → enjoy doing ✓"},
{lv:"B2",title:"even if / even though / even when", titleEn:"even if / even though / even when",sum:"فرض در برابر واقعیت — اشتباه‌شان معنی را برمی‌گرداند.",
 rules:["even if = فرض/احتمال (شرطی)","even though = واقعیت (گذشته/حال)","even when = در بافت زمانی تکرارشونده"],
 ex:[{en:"Even if it rains, we'll go.",fa:"حتی اگر ببارد، می‌رویم (احتمال)."},{en:"Even though it rained, we went.",fa:"با اینکه بارید، رفتیم (واقعیت)."}],
 trap:"even if با واقعیت قطعی گیج‌کننده است؛ برای واقعیت، even though بگو."},
{lv:"C1",title:"جملات موصولی غیررسمی (what / which)", titleEn:"Informal relative clauses (what / which)",sum:"نقش مفعولیِ what و which در گفتار و نیمه‌رسمی.",
 rules:["what = هر چیزی که (معمولاً نکرده‌شده)","which = آن چیزی که (در بافت قبلاً آمده)","رسمی‌تر: the thing which… → what…"],
 ex:[{en:"What she said made everyone quiet.",fa:"آنچه گفت همه را ساکت کرد."},{en:"This is the book I told you about.",fa:"این همان کتابی است که گفتم."}],
 trap:"what در نامهٔ رسمی با the fact that جایگزین می‌شود."},
{lv:"C1",title:"شروع جمله با قید تأکیدی + وارونه", titleEn:"Sentence-front emphasis + inversion",sum:"تأکید با تغییر ترتیب — فقط در نوشتار و سخنرانی رسمی.",
 rules:["Never/Rarely/Seldom + کمکی + فاعل: Never have I…","Only + قید جمله: Only then did we realize…","So + صفت: So beautiful was the view that…"],
 ex:[{en:"Rarely does the committee agree so quickly.",fa:"به‌ندرت کمیته این‌قدر سریع توافق می‌کند."},{en:"Only then did she understand the warning.",fa:"تنها آن‌گاه هشدار را فهمید."}],
 trap:"فقط با این قیدها وارونه؛ با فعل ساده نه."},
{lv:"C1",title:"Apposition و Parenthetical", titleEn:"Apposition & Parentheticals",sum:"افزودن توضیح میان جمله با ویرگول — نشانهٔ نثر پخته.",
 rules:["اسم، توضیح،، بقیهٔ جمله: My brother, a doctor, agreed.","پرانتزی: The plan — risky as it is — worked.","بدون ویرگول اضافه کردن = جملهٔ گسسته"],
 ex:[{en:"The CEO, a former teacher, announced the reform.",fa:"مدیرعامل، که معلم سابق بود، اصلاحات را اعلام کرد."},{en:"The results, though limited, are promising.",fa:"نتایج، با محدودیت، امیدوارکننده‌اند."}],
 trap:"The CEO a former teacher announced ✗ (ویرگول لازم است)."},
{lv:"C1",title:"نرم‌سازی ادعا (Hedging)", titleEn:"Hedging claims",sum:"ادعای علمی بدون قاطعیت کور — نشانهٔ دانشگاهی بودن.",
 rules:["might / could / tends to / appears to","evidence suggests that… · it is likely that…","ادعای مطلق obviously ممنوع"],
 ex:[{en:"The data appear to support this view.",fa:"داده‌ها ظاهراً این دیدگاه را تأیید می‌کنند."},{en:"This may partly explain the decline.",fa:"این ممکن است تا حدی این کاهش را توضیح دهد."}],
 trap:"always/never در ادعای علمی نمره کم می‌آورد."},
{lv:"C2",title:"اسم‌سازی (Nominalisation)", titleEn:"Nominalisation",sum:"تبدیل فعل به اسم برای نثر فشردهٔ رسمی.",
 rules:["decide → the decision · grow → growth","the implementation of (نه we implemented)","یک اسم‌سازی در هر جمله — زنجیره اسمی ممنوع"],
 ex:[{en:"The implementation of the policy took six months.",fa:"اجرای این سیاست شش ماه طول کشید."},{en:"There was a significant improvement in accuracy.",fa:"بهبود چشمگیری در دقت حاصل شد."}],
 trap:"از اسم‌سازی برای پنهان کردن عامل اشتباه (mistakes were made) سوءاستفاده نکن."},
{lv:"C2",title:"نشانه‌های گفتمان پیشرفته", titleEn:"Advanced discourse markers",sum:"چسب جمله‌ها — بدون آن‌ها متن تکه‌تکه می‌شود.",
 rules:["چرخش: nevertheless · however · yet","علت: hence · thus · accordingly","تجمع: moreover · furthermore · in addition","تنازل: admittedly · granted · although"],
 ex:[{en:"The plan is ambitious; nevertheless, it is feasible.",fa:"طرح جاه‌طلبانه است؛ با این حال شدنی است."},{en:"Costs rose; hence, margins narrowed.",fa:"هزینه‌ها بالا رفت؛ بنابراین حاشیه سود باریک شد."}],
 trap:"however در میان جمله با ویرگول می‌آید، نه بدون."}
];

/* ---------- دیکشنری کامل E FA (بخش ۱: سطوح A) ---------- */
DATA.dictionary = [
{en:"time",fa:"زمان",ipa:"/taɪm/",ex:"I don't have much time.",lv:"A0"},
{en:"day",fa:"روز",ipa:"/deɪ/",ex:"Have a nice day!",lv:"A0"},
{en:"night",fa:"شب",ipa:"/naɪt/",ex:"It gets cold at night.",lv:"A0"},
{en:"week",fa:"هفته",ipa:"/wiːk/",ex:"See you next week.",lv:"A0"},
{en:"month",fa:"ماه",ipa:"/mʌnθ/",ex:"January is the first month.",lv:"A0"},
{en:"year",fa:"سال",ipa:"/jɪr/",ex:"I studied here for two years.",lv:"A0"},
{en:"morning",fa:"صبح",ipa:"/ˈmɔːrnɪŋ/",ex:"I drink tea every morning.",lv:"A0"},
{en:"evening",fa:"عصر، شب",ipa:"/ˈiːvnɪŋ/",ex:"We watch films in the evening.",lv:"A0"},
{en:"today",fa:"امروز",ipa:"/təˈdeɪ/",ex:"Today is Monday.",lv:"A0"},
{en:"tomorrow",fa:"فردا",ipa:"/təˈmɑːroʊ/",ex:"The meeting is tomorrow.",lv:"A0"},
{en:"yesterday",fa:"دیروز",ipa:"/ˈjestərdeɪ/",ex:"I saw her yesterday.",lv:"A0"},
{en:"name",fa:"نام",ipa:"/neɪm/",ex:"My name is Ali.",lv:"A0"},
{en:"family",fa:"خانواده",ipa:"/ˈfæməli/",ex:"My family lives in Tehran.",lv:"A0"},
{en:"mother",fa:"مادر",ipa:"/ˈmʌðər/",ex:"My mother is a teacher.",lv:"A0"},
{en:"father",fa:"پدر",ipa:"/ˈfɑːðər/",ex:"My father works at a bank.",lv:"A0"},
{en:"sister",fa:"خواهر",ipa:"/ˈsɪstər/",ex:"I have one sister.",lv:"A0"},
{en:"brother",fa:"برادر",ipa:"/ˈbrʌðər/",ex:"My brother is younger than me.",lv:"A0"},
{en:"friend",fa:"دوست",ipa:"/frend/",ex:"She is my best friend.",lv:"A0"},
{en:"people",fa:"مردم",ipa:"/ˈpiːpl/",ex:"Many people live here.",lv:"A0"},
{en:"woman",fa:"زن",ipa:"/ˈwʊmən/",ex:"That woman is a doctor.",lv:"A0"},
{en:"man",fa:"مرد",ipa:"/mæn/",ex:"The man is reading a book.",lv:"A0"},
{en:"boy",fa:"پسر",ipa:"/bɔɪ/",ex:"The boy is playing outside.",lv:"A0"},
{en:"girl",fa:"دختر",ipa:"/ɡɜːrl/",ex:"The girl can swim.",lv:"A0"},
{en:"child",fa:"کودک",ipa:"/tʃaɪld/",ex:"The child is five years old.",lv:"A0"},
{en:"teacher",fa:"معلم",ipa:"/ˈtiːtʃər/",ex:"Our teacher is very patient.",lv:"A0"},
{en:"student",fa:"دانش‌آموز",ipa:"/ˈstuːdnt/",ex:"I am a student of English.",lv:"A0"},
{en:"doctor",fa:"پزشک",ipa:"/ˈdɑːktər/",ex:"You should see a doctor.",lv:"A0"},
{en:"house",fa:"خانه",ipa:"/haʊs/",ex:"They bought a new house.",lv:"A0"},
{en:"room",fa:"اتاق",ipa:"/ruːm/",ex:"My room is small but clean.",lv:"A0"},
{en:"door",fa:"در",ipa:"/dɔːr/",ex:"Please close the door.",lv:"A0"},
{en:"window",fa:"پنجره",ipa:"/ˈwɪndoʊ/",ex:"Open the window, please.",lv:"A0"},
{en:"table",fa:"میز",ipa:"/ˈteɪbl/",ex:"The keys are on the table.",lv:"A0"},
{en:"chair",fa:"صندلی",ipa:"/tʃer/",ex:"Sit on this chair.",lv:"A0"},
{en:"bed",fa:"تخت",ipa:"/bed/",ex:"The cat is on the bed.",lv:"A0"},
{en:"street",fa:"خیابان",ipa:"/striːt/",ex:"My house is on this street.",lv:"A0"},
{en:"city",fa:"شهر",ipa:"/ˈsɪti/",ex:"Isfahan is a beautiful city.",lv:"A0"},
{en:"country",fa:"کشور",ipa:"/ˈkʌntri/",ex:"Iran is my country.",lv:"A0"},
{en:"world",fa:"دنیا",ipa:"/wɜːrld/",ex:"The world is changing fast.",lv:"A0"},
{en:"water",fa:"آب",ipa:"/ˈwɔːtər/",ex:"Drink more water.",lv:"A0"},
{en:"milk",fa:"شیر",ipa:"/mɪlk/",ex:"I take milk in my coffee.",lv:"A0"},
{en:"bread",fa:"نان",ipa:"/bred/",ex:"Fresh bread smells great.",lv:"A0"},
{en:"fruit",fa:"میوه",ipa:"/fruːt/",ex:"Eat fruit every day.",lv:"A0"},
{en:"apple",fa:"سیب",ipa:"/ˈæpl/",ex:"An apple a day keeps the doctor away.",lv:"A0"},
{en:"tea",fa:"چای",ipa:"/tiː/",ex:"Would you like some tea?",lv:"A0"},
{en:"coffee",fa:"قهوه",ipa:"/ˈkɔːfi/",ex:"I need coffee in the morning.",lv:"A0"},
{en:"red",fa:"قرمز",ipa:"/red/",ex:"She wore a red dress.",lv:"A0"},
{en:"blue",fa:"آبی",ipa:"/bluː/",ex:"The sky is blue.",lv:"A0"},
{en:"green",fa:"سبز",ipa:"/ɡriːn/",ex:"Green is my favorite color.",lv:"A0"},
{en:"black",fa:"سیاه",ipa:"/blæk/",ex:"He has black hair.",lv:"A0"},
{en:"white",fa:"سفید",ipa:"/waɪt/",ex:"Snow is white.",lv:"A0"},
{en:"big",fa:"بزرگ",ipa:"/bɪɡ/",ex:"What a big house!",lv:"A0"},
{en:"small",fa:"کوچک",ipa:"/smɔːl/",ex:"A small step matters.",lv:"A0"},
{en:"good",fa:"خوب",ipa:"/ɡʊd/",ex:"That's a good idea.",lv:"A0"},
{en:"bad",fa:"بد",ipa:"/bæd/",ex:"The weather is bad today.",lv:"A0"},
{en:"happy",fa:"خوشحال",ipa:"/ˈhæpi/",ex:"I'm happy to see you.",lv:"A0"},
{en:"sad",fa:"ناراحت",ipa:"/sæd/",ex:"Why do you look sad?",lv:"A0"},
{en:"hot",fa:"گرم",ipa:"/hɑːt/",ex:"The soup is too hot.",lv:"A0"},
{en:"cold",fa:"سرد",ipa:"/koʊld/",ex:"It's cold outside.",lv:"A0"},
{en:"eat",fa:"خوردن",ipa:"/iːt/",ex:"Let's eat lunch.",lv:"A0"},
{en:"drink",fa:"نوشیدن",ipa:"/drɪŋk/",ex:"Drink plenty of water.",lv:"A0"},
{en:"sleep",fa:"خوابیدن",ipa:"/sliːp/",ex:"I sleep eight hours.",lv:"A0"},
{en:"walk",fa:"راه رفتن",ipa:"/wɔːk/",ex:"I walk to work every day.",lv:"A0"},
{en:"read",fa:"خواندن",ipa:"/riːd/",ex:"She reads a book every week.",lv:"A0"},
{en:"write",fa:"نوشتن",ipa:"/raɪt/",ex:"Write your name here.",lv:"A0"},
{en:"speak",fa:"صحبت کردن",ipa:"/spiːk/",ex:"Do you speak English?",lv:"A0"},
{en:"listen",fa:"گوش دادن",ipa:"/ˈlɪsn/",ex:"Listen to the teacher.",lv:"A0"},
{en:"see",fa:"دیدن",ipa:"/siː/",ex:"I can see the mountain.",lv:"A0"},
{en:"hear",fa:"شنیدن",ipa:"/hɪr/",ex:"Did you hear that noise?",lv:"A0"},
{en:"play",fa:"بازی کردن",ipa:"/pleɪ/",ex:"The kids play outside.",lv:"A0"},
{en:"buy",fa:"خریدن",ipa:"/baɪ/",ex:"I want to buy a phone.",lv:"A0"},
{en:"love",fa:"دوست داشتن",ipa:"/lʌv/",ex:"I love my family.",lv:"A0"},
{en:"like",fa:"پسندیدن",ipa:"/laɪk/",ex:"I like this song.",lv:"A0"},
{en:"want",fa:"خواستن",ipa:"/wɑːnt/",ex:"I want some water.",lv:"A0"},
{en:"need",fa:"نیاز داشتن",ipa:"/niːd/",ex:"You need more sleep.",lv:"A0"},
{en:"help",fa:"کمک",ipa:"/help/",ex:"Can you help me?",lv:"A0"},
{en:"work",fa:"کار",ipa:"/wɜːrk/",ex:"I work from home.",lv:"A0"},
{en:"study",fa:"درس خواندن",ipa:"/ˈstʌdi/",ex:"I study English at night.",lv:"A0"},
{en:"learn",fa:"یاد گرفتن",ipa:"/lɜːrn/",ex:"We learn something new every day.",lv:"A0"},
{en:"know",fa:"دانستن",ipa:"/noʊ/",ex:"I know the answer.",lv:"A0"},
{en:"understand",fa:"فهمیدن",ipa:"/ˌʌndərˈstænd/",ex:"I don't understand this word.",lv:"A0"},
{en:"remember",fa:"به یاد آوردن",ipa:"/rɪˈmembər/",ex:"Remember your keys.",lv:"A0"},
{en:"forget",fa:"فراموش کردن",ipa:"/fərˈɡet/",ex:"Don't forget to call me.",lv:"A0"},
{en:"start",fa:"شروع کردن",ipa:"/stɑːrt/",ex:"The film starts at nine.",lv:"A0"},
{en:"finish",fa:"تمام کردن",ipa:"/ˈfɪnɪʃ/",ex:"Finish your homework first.",lv:"A0"},
{en:"wait",fa:"منتظر ماندن",ipa:"/weɪt/",ex:"Wait for me here.",lv:"A0"},
{en:"live",fa:"زندگی کردن",ipa:"/lɪv/",ex:"They live in Shiraz.",lv:"A0"},
{en:"school",fa:"مدرسه",ipa:"/skuːl/",ex:"The school opens at seven.",lv:"A1"},
{en:"book",fa:"کتاب",ipa:"/bʊk/",ex:"This book is interesting.",lv:"A1"},
{en:"question",fa:"سوال",ipa:"/ˈkwestʃən/",ex:"I have a question.",lv:"A1"},
{en:"answer",fa:"پاسخ",ipa:"/ˈænsər/",ex:"The answer is correct.",lv:"A1"},
{en:"word",fa:"کلمه",ipa:"/wɜːrd/",ex:"Learn five new words daily.",lv:"A1"},
{en:"sentence",fa:"جمله",ipa:"/ˈsentəns/",ex:"Make a sentence with 'yet'.",lv:"A1"},
{en:"money",fa:"پول",ipa:"/ˈmʌni/",ex:"I save money every month.",lv:"A1"},
{en:"price",fa:"قیمت",ipa:"/praɪs/",ex:"What's the price of this?",lv:"A1"},
{en:"market",fa:"بازار",ipa:"/ˈmɑːrkɪt/",ex:"We buy vegetables at the market.",lv:"A1"},
{en:"food",fa:"غذا",ipa:"/fuːd/",ex:"The food was delicious.",lv:"A1"},
{en:"breakfast",fa:"صبحانه",ipa:"/ˈbrekfəst/",ex:"I have breakfast at eight.",lv:"A1"},
{en:"lunch",fa:"ناهار",ipa:"/lʌntʃ/",ex:"Let's have lunch together.",lv:"A1"},
{en:"dinner",fa:"شام",ipa:"/ˈdɪnər/",ex:"Dinner is ready!",lv:"A1"},
{en:"weather",fa:"آب‌وهوا",ipa:"/ˈweðər/",ex:"The weather is nice today.",lv:"A1"},
{en:"rain",fa:"باران",ipa:"/reɪn/",ex:"It's raining again.",lv:"A1"},
{en:"snow",fa:"برف",ipa:"/snoʊ/",ex:"It rarely snows here.",lv:"A1"},
{en:"sun",fa:"خورشید",ipa:"/sʌn/",ex:"The sun rises in the east.",lv:"A1"},
{en:"wind",fa:"باد",ipa:"/wɪnd/",ex:"The wind is strong today.",lv:"A1"},
{en:"job",fa:"شغل",ipa:"/dʒɑːb/",ex:"She found a new job.",lv:"A1"},
{en:"office",fa:"دفتر",ipa:"/ˈɔːfɪs/",ex:"My office is downtown.",lv:"A1"},
{en:"car",fa:"ماشین",ipa:"/kɑːr/",ex:"The car needs petrol.",lv:"A1"},
{en:"bus",fa:"اتوبوس",ipa:"/bʌs/",ex:"I take the bus to work.",lv:"A1"},
{en:"train",fa:"قطار",ipa:"/treɪn/",ex:"The train is late.",lv:"A1"},
{en:"airport",fa:"فرودگاه",ipa:"/ˈerpɔːrt/",ex:"Get to the airport early.",lv:"A1"},
{en:"travel",fa:"سفر کردن",ipa:"/ˈtrævl/",ex:"They travel every summer.",lv:"A1"},
{en:"ticket",fa:"بلیت",ipa:"/ˈtɪkɪt/",ex:"Two tickets to Istanbul, please.",lv:"A1"},
{en:"hotel",fa:"هتل",ipa:"/hoʊˈtel/",ex:"The hotel was near the beach.",lv:"A1"},
{en:"gift",fa:"هدیه",ipa:"/ɡɪft/",ex:"I bought a gift for you.",lv:"A1"},
{en:"party",fa:"جشن",ipa:"/ˈpɑːrti/",ex:"The party starts at eight.",lv:"A1"},
{en:"music",fa:"موسیقی",ipa:"/ˈmjuːzɪk/",ex:"I listen to music while working.",lv:"A1"},
{en:"game",fa:"بازی",ipa:"/ɡeɪm/",ex:"Let's play a word game.",lv:"A1"},
{en:"sport",fa:"ورزش",ipa:"/spɔːrt/",ex:"Football is a popular sport.",lv:"A1"},
{en:"team",fa:"تیم",ipa:"/tiːm/",ex:"Our team won the match.",lv:"A1"},
{en:"win",fa:"بردن",ipa:"/wɪn/",ex:"Who will win the game?",lv:"A1"},
{en:"family photo",fa:"عکس خانوادگی",ipa:"/ˈfæməli ˈfoʊtoʊ/",ex:"There's a family photo on the wall.",lv:"A1"},
{en:"color",fa:"رنگ",ipa:"/ˈkʌlər/",ex:"What color is your car?",lv:"A1"},
{en:"letter",fa:"نامه، حرف",ipa:"/ˈletər/",ex:"Write a short letter.",lv:"A1"},
{en:"story",fa:"داستان",ipa:"/ˈstɔːri/",ex:"Tell me a funny story.",lv:"A1"},
{en:"news",fa:"خبر",ipa:"/nuːz/",ex:"The news was surprising.",lv:"A1"},
{en:"idea",fa:"ایده",ipa:"/aɪˈdiːə/",ex:"That's a great idea!",lv:"A1"},
{en:"problem",fa:"مشکل",ipa:"/ˈprɑːbləm/",ex:"We solved the problem.",lv:"A1"},
{en:"reason",fa:"دلیل",ipa:"/ˈriːzn/",ex:"What's the reason for this?",lv:"A1"},
{en:"place",fa:"مکان",ipa:"/pleɪs/",ex:"This place is quiet.",lv:"A1"},
{en:"way",fa:"راه، طریق",ipa:"/weɪ/",ex:"Is this the way to the station?",lv:"A1"},
{en:"first",fa:"اول",ipa:"/fɜːrst/",ex:"Nice to meet you first of all.",lv:"A1"},
{en:"last",fa:"آخرین، قبلی",ipa:"/læst/",ex:"I saw her last week.",lv:"A1"},
{en:"next",fa:"بعدی",ipa:"/nekst/",ex:"Get off at the next stop.",lv:"A1"},
{en:"right",fa:"درست؛ راست",ipa:"/raɪt/",ex:"Turn right at the corner.",lv:"A1"},
{en:"wrong",fa:"غلط",ipa:"/rɔːŋ/",ex:"Sorry, wrong number.",lv:"A1"},
{en:"important",fa:"مهم",ipa:"/ɪmˈpɔːrtənt/",ex:"This is very important.",lv:"A1"},
{en:"difficult",fa:"سخت",ipa:"/ˈdɪfɪkəlt/",ex:"The exam was difficult.",lv:"A1"},
{en:"easy",fa:"آسان",ipa:"/ˈiːzi/",ex:"It's easier said than done.",lv:"A1"},
{en:"open",fa:"باز کردن",ipa:"/ˈoʊpən/",ex:"Open your books, please.",lv:"A1"},
{en:"close",fa:"بستن",ipa:"/kloʊz/",ex:"Close the window.",lv:"A1"},
{en:"give",fa:"دادن",ipa:"/ɡɪv/",ex:"Give me a chance.",lv:"A1"},
{en:"take",fa:"گرفتن، برداشتن",ipa:"/teɪk/",ex:"Take an umbrella with you.",lv:"A1"},
{en:"come",fa:"آمدن",ipa:"/kʌm/",ex:"Come here, please.",lv:"A1"},
{en:"go",fa:"رفتن",ipa:"/ɡoʊ/",ex:"I go to work by metro.",lv:"A1"},
{en:"make",fa:"ساختن، کردن",ipa:"/meɪk/",ex:"Let's make a plan.",lv:"A1"},
{en:"do",fa:"انجام دادن",ipa:"/duː/",ex:"What do you do for fun?",lv:"A1"},
{en:"say",fa:"گفتن",ipa:"/seɪ/",ex:"She says hello to everyone.",lv:"A1"},
{en:"tell",fa:"گفتن (به کسی)",ipa:"/tel/",ex:"Tell me the truth.",lv:"A1"},
{en:"ask",fa:"پرسیدن",ipa:"/æsk/",ex:"Can I ask you something?",lv:"A1"},
{en:"try",fa:"تلاش کردن",ipa:"/traɪ/",ex:"Try again tomorrow.",lv:"A1"},
{en:"use",fa:"استفاده کردن",ipa:"/juːz/",ex:"Use a pencil on the test.",lv:"A1"},
{en:"keep",fa:"نگه داشتن",ipa:"/kiːp/",ex:"Keep the change.",lv:"A1"},
{en:"change",fa:"تغییر دادن؛ پول خرد",ipa:"/tʃeɪndʒ/",ex:"People change over time.",lv:"A1"},
{en:"show",fa:"نشان دادن",ipa:"/ʃoʊ/",ex:"Show me the way.",lv:"A1"},
{en:"meet",fa:"ملاقات کردن",ipa:"/miːt/",ex:"Let's meet at noon.",lv:"A1"},
{en:"call",fa:"زنگ زدن",ipa:"/kɔːl/",ex:"Call me tonight.",lv:"A1"},
{en:"watch",fa:"تماشا کردن",ipa:"/wɑːtʃ/",ex:"We watch a film on Fridays.",lv:"A1"},
{en:"listen to",fa:"گوش دادن به",ipa:"/ˈlɪsn tuː/",ex:"Listen to this recording.",lv:"A1"},
{en:"get up",fa:"بلند شدن از خواب",ipa:"/ɡet ʌp/",ex:"I get up at six.",lv:"A1"},
{en:"put on",fa:"پوشیدن",ipa:"/pʊt ɑːn/",ex:"Put on your coat.",lv:"A1"},
{en:"half",fa:"نیم",ipa:"/hæf/",ex:"It's half past three.",lv:"A1"},
{en:"o'clock",fa:"ساعت (دقیقه)",ipa:"/əˈklɑːk/",ex:"The class starts at ten o'clock.",lv:"A1"},
{en:"number",fa:"شماره",ipa:"/ˈnʌmbər/",ex:"What's your phone number?",lv:"A1"},
{en:"problem solving",fa:"حل مسئله",ipa:"/ˈprɑːbləm ˈsɑːlvɪŋ/",ex:"Teamwork improves problem solving.",lv:"A1"},
{en:"arrive",fa:"رسیدن",ipa:"/əˈraɪv/",ex:"We arrived late.",lv:"A2"},
{en:"leave",fa:"ترک کردن، رفتن",ipa:"/liːv/",ex:"The train leaves at six.",lv:"A2"},
{en:"borrow",fa:"قرض گرفتن",ipa:"/ˈbɑːroʊ/",ex:"Can I borrow your pen?",lv:"A2"},
{en:"return",fa:"برگرداندن؛ بازگشت",ipa:"/rɪˈtɜːrn/",ex:"Return the book by Friday.",lv:"A2"},
{en:"spend",fa:"صرف کردن (زمان/پول)",ipa:"/spend/",ex:"I spend two hours daily on English.",lv:"A2"},
{en:"save",fa:"پس‌انداز کردن؛ نجات دادن",ipa:"/seɪv/",ex:"She saves money for travel.",lv:"A2"},
{en:"cost",fa:"هزینه داشتن",ipa:"/kɔːst/",ex:"How much does it cost?",lv:"A2"},
{en:"wear",fa:"پوشیدن",ipa:"/wer/",ex:"Wear something warm.",lv:"A2"},
{en:"bring",fa:"آوردن",ipa:"/brɪŋ/",ex:"Bring your ID card.",lv:"A2"},
{en:"carry",fa:"حمل کردن",ipa:"/ˈkæri/",ex:"Carry your bag carefully.",lv:"A2"},
{en:"lift",fa:"بلند کردن",ipa:"/lɪft/",ex:"Lift the box with your legs.",lv:"A2"},
{en:"clean",fa:"تمیز کردن",ipa:"/kliːn/",ex:"Clean your room, please.",lv:"A2"},
{en:"cook",fa:"پختن",ipa:"/kʊk/",ex:"He cooks dinner every night.",lv:"A2"},
{en:"wash",fa:"شستن",ipa:"/wɑːʃ/",ex:"Wash your hands before eating.",lv:"A2"},
{en:"drive",fa:"رانندگی کردن",ipa:"/draɪv/",ex:"I learned to drive at eighteen.",lv:"A2"},
{en:"ride",fa:"سوار شدن",ipa:"/raɪd/",ex:"She rides a bike to class.",lv:"A2"},
{en:"fly",fa:"پرواز کردن",ipa:"/flaɪ/",ex:"Birds fly south in winter.",lv:"A2"},
{en:"swim",fa:"شنا کردن",ipa:"/swɪm/",ex:"Let's swim in the sea.",lv:"A2"},
{en:"jump",fa:"پریدن",ipa:"/dʒʌmp/",ex:"Don't jump on the bed.",lv:"A2"},
{en:"hurry",fa:"عجله کردن",ipa:"/ˈhɜːri/",ex:"Hurry up, we're late!",lv:"A2"},
{en:"decide",fa:"تصمیم گرفتن",ipa:"/dɪˈsaɪd/",ex:"We decided to stay.",lv:"A2"},
{en:"choose",fa:"انتخاب کردن",ipa:"/tʃuːz/",ex:"Choose the best answer.",lv:"A2"},
{en:"agree",fa:"موافقت کردن",ipa:"/əˈɡriː/",ex:"I completely agree with you.",lv:"A2"},
{en:"disagree",fa:"مخالفت کردن",ipa:"/ˌdɪsəˈɡriː/",ex:"I respectfully disagree.",lv:"A2"},
{en:"accept",fa:"پذیرفتن",ipa:"/əkˈsept/",ex:"She accepted the offer.",lv:"A2"},
{en:"refuse",fa:"رد کردن",ipa:"/rɪˈfjuːz/",ex:"He refused to answer.",lv:"A2"},
{en:"explain",fa:"توضیح دادن",ipa:"/ɪkˈspleɪn/",ex:"Can you explain this rule?",lv:"A2"},
{en:"describe",fa:"توصیف کردن",ipa:"/dɪˈskraɪb/",ex:"Describe your best friend.",lv:"A2"},
{en:"complain",fa:"شکایت کردن",ipa:"/kəmˈpleɪn/",ex:"He complained about the noise.",lv:"A2"},
{en:"invite",fa:"دعوت کردن",ipa:"/ɪnˈvaɪt/",ex:"They invited us to dinner.",lv:"A2"},
{en:"visit",fa:"دیدن، بازدید",ipa:"/ˈvɪzɪt/",ex:"We visit our grandparents weekly.",lv:"A2"},
{en:"enjoy",fa:"لذت بردن",ipa:"/ɪnˈdʒɔɪ/",ex:"I enjoy reading at night.",lv:"A2"},
{en:"relax",fa:"آرام شدن",ipa:"/rɪˈlæks/",ex:"Relax and take a deep breath.",lv:"A2"},
{en:"exercise",fa:"ورزش، تمرین",ipa:"/ˈeksərsaɪz/",ex:"Exercise improves your mood.",lv:"A2"},
{en:"healthy",fa:"سالم، سلامت",ipa:"/ˈhelθi/",ex:"A healthy diet matters.",lv:"A2"},
{en:"tired",fa:"خسته",ipa:"/ˈtaɪərd/",ex:"I feel tired after work.",lv:"A2"},
{en:"hungry",fa:"گرسنه",ipa:"/ˈhʌŋɡri/",ex:"I'm hungry; let's eat.",lv:"A2"},
{en:"thirsty",fa:"تشنه",ipa:"/ˈθɜːrsti/",ex:"Water is for the thirsty.",lv:"A2"},
{en:"busy",fa:"مشغول",ipa:"/ˈbɪzi/",ex:"Sorry, I'm busy right now.",lv:"A2"},
{en:"free",fa:"آزاد؛ رایگان",ipa:"/friː/",ex:"Are you free tomorrow?",lv:"A2"},
{en:"ready",fa:"آماده",ipa:"/ˈredi/",ex:"Dinner is ready!",lv:"A2"},
{en:"late",fa:"دیر",ipa:"/leɪt/",ex:"Don't be late again.",lv:"A2"},
{en:"early",fa:"زود",ipa:"/ˈɜːrli/",ex:"The early bird catches the worm.",lv:"A2"},
{en:"near",fa:"نزدیک",ipa:"/nɪr/",ex:"The bank is near the park.",lv:"A2"},
{en:"far",fa:"دور",ipa:"/fɑːr/",ex:"How far is the airport?",lv:"A2"},
{en:"cheap",fa:"ارزان",ipa:"/tʃiːp/",ex:"This jacket is cheap.",lv:"A2"},
{en:"expensive",fa:"گران",ipa:"/ɪkˈspensɪv/",ex:"That restaurant is expensive.",lv:"A2"},
{en:"crowded",fa:"شلوغ",ipa:"/ˈkraʊdɪd/",ex:"The metro was crowded.",lv:"A2"},
{en:"quiet",fa:"آرام، بی‌صدا",ipa:"/ˈkwaɪət/",ex:"The library is quiet.",lv:"A2"},
{en:"loud",fa:"بلند (صدا)",ipa:"/laʊd/",ex:"The music is too loud.",lv:"A2"},
{en:"gift shop",fa:"فروشگاه هدیه",ipa:"/ɡɪʃ ʃɑːp/",ex:"I bought a souvenir at the gift shop.",lv:"A2"},
{en:"menu",fa:"منو، فهرست غذا",ipa:"/ˈmenjuː/",ex:"Could I see the menu?",lv:"A2"},
{en:"order",fa:"سفارش",ipa:"/ˈɔːrdər/",ex:"Are you ready to order?",lv:"A2"},
{en:"bill",fa:"صورت‌حساب",ipa:"/bɪl/",ex:"The bill, please.",lv:"A2"},
{en:"receipt",fa:"رسید",ipa:"/rɪˈsiːt/",ex:"Keep the receipt for your refund.",lv:"A2"},
{en:"discount",fa:"تخفیف",ipa:"/ˈdɪskaʊnt/",ex:"Students get a discount.",lv:"A2"},
{en:"size",fa:"سایز",ipa:"/saɪz/",ex:"Do you have a bigger size?",lv:"A2"},
{en:"customer",fa:"مشتری",ipa:"/ˈkʌstəmər/",ex:"The customer is always right.",lv:"A2"},
{en:"service",fa:"خدمات",ipa:"/ˈsɜːrvɪs/",ex:"The service was excellent.",lv:"A2"},
{en:"address",fa:"آدرس",ipa:"/əˈdres/",ex:"Write your address here.",lv:"A2"},
{en:"direction",fa:"جهت، مسیر",ipa:"/dəˈrekʃn/",ex:"Which direction is the mall?",lv:"A2"},
{en:"corner",fa:"گوشه، چهارراه",ipa:"/ˈkɔːrnər/",ex:"Turn at the next corner.",lv:"A2"},
{en:"bridge",fa:"پل",ipa:"/brɪdʒ/",ex:"The bridge crosses the river.",lv:"A2"},
{en:"library",fa:"کتابخانه",ipa:"/ˈlaɪbreri/",ex:"I study at the library.",lv:"A2"},
{en:"hospital",fa:"بیمارستان",ipa:"/ˈhɑːspɪtl/",ex:"The hospital is open 24/7.",lv:"A2"},
{en:"pharmacy",fa:"داروخانه",ipa:"/ˈfɑːrməsi/",ex:"The pharmacy closes at ten.",lv:"A2"},
{en:"station",fa:"ایستگاه",ipa:"/ˈsteɪʃn/",ex:"Get off at the station.",lv:"A2"},
{en:"journey",fa:"سفر (مسیر)",ipa:"/ˈdʒɜːrni/",ex:"Life is a long journey.",lv:"A2"},
{en:"trip",fa:"سفر کوتاه",ipa:"/trɪp/",ex:"We took a three-day trip.",lv:"A2"},
{en:"luggage",fa:"چمدان",ipa:"/ˈlʌɡɪdʒ/",ex:"Leave your luggage at the desk.",lv:"A2"},
{en:"passport",fa:"پاسپورت",ipa:"/ˈpæspɔːrt/",ex:"Check your passport's expiry.",lv:"A2"},
{en:"map",fa:"نقشه",ipa:"/mæp/",ex:"Look at the map, please.",lv:"A2"},
{en:"weather forecast",fa:"پیش‌بینی هوا",ipa:"/ˈweðər ˈfɔːrkæst/",ex:"The forecast says rain.",lv:"A2"},
{en:"season",fa:"فصل",ipa:"/ˈsiːzn/",ex:"Autumn is my favorite season.",lv:"A2"},
{en:"spring",fa:"بهار",ipa:"/sprɪŋ/",ex:"Flowers bloom in spring.",lv:"A2"},
{en:"summer",fa:"تابستان",ipa:"/ˈsʌmər/",ex:"We travel in summer.",lv:"A2"},
{en:"autumn",fa:"پاییز",ipa:"/ˈɔːtəm/",ex:"Leaves fall in autumn.",lv:"A2"},
{en:"winter",fa:"زمستان",ipa:"/ˈwɪntər/",ex:"Winters are cold here.",lv:"A2"},
{en:"promise",fa:"قول",ipa:"/ˈprɑːmɪs/",ex:"I promise to call you.",lv:"A2"},
{en:"secret",fa:"راز",ipa:"/ˈsiːkrət/",ex:"Can you keep a secret?",lv:"A2"},
{en:"luck",fa:"شانس",ipa:"/lʌk/",ex:"Good luck with your exam!",lv:"A2"},
{en:"mistake",fa:"اشتباه",ipa:"/mɪˈsteɪk/",ex:"Everyone makes mistakes.",lv:"A2"},
{en:"advice",fa:"توصیه",ipa:"/ədˈvaɪs/",ex:"She gave me good advice.",lv:"A2"},
{en:"experience",fa:"تجربه",ipa:"/ɪkˈspɪriəns/",ex:"It was a great experience.",lv:"A2"},
{en:"opinion",fa:"نظر",ipa:"/əˈpɪnjən/",ex:"In my opinion, he's right.",lv:"A2"},
{en:"decision",fa:"تصمیم",ipa:"/dɪˈsɪʒn/",ex:"It was a hard decision.",lv:"A2"},
{en:"habit",fa:"عادت",ipa:"/ˈhæbɪt/",ex:"Reading is a good habit.",lv:"A2"},
{en:"choice",fa:"انتخاب",ipa:"/tʃɔɪs/",ex:"You have a choice to make.",lv:"A2"},
{en:"message",fa:"پیام",ipa:"/ˈmesɪdʒ/",ex:"I got your message.",lv:"A2"},
{en:"voice",fa:"صدای انسان",ipa:"/vɔɪs/",ex:"She has a beautiful voice.",lv:"A2"},
{en:"noise",fa:"صدا، سر و صدا",ipa:"/nɔɪz/",ex:"The noise kept me awake.",lv:"A2"},
{en:"silence",fa:"سکوت",ipa:"/ˈsaɪləns/",ex:"The room fell silent.",lv:"A2"},
{en:"moment",fa:"لحظه",ipa:"/ˈmoʊmənt/",ex:"Wait a moment, please.",lv:"A2"},
{en:"distance",fa:"مسافت",ipa:"/ˈdɪstəns/",ex:"It's within walking distance.",lv:"A2"},
{en:"speed",fa:"سرعت",ipa:"/spiːd/",ex:"Reduce speed in the rain.",lv:"A2"},
{en:"plan",fa:"برنامه",ipa:"/plæn/",ex:"What are your plans?",lv:"A2"},
{en:"schedule",fa:"برنامهٔ زمانی",ipa:"/ˈskedʒuːl/",ex:"Check the schedule online.",lv:"A2"},
{en:"appointment",fa:"قرار ملاقات",ipa:"/əˈpɔɪntmənt/",ex:"I have a dentist appointment.",lv:"A2"},
{en:"neighbor",fa:"همسایه",ipa:"/ˈneɪbər/",ex:"Our neighbor is very kind.",lv:"A2"},
{en:"crowd",fa:"جمعیت",ipa:"/kraʊd/",ex:"A big crowd gathered.",lv:"A2"},
{en:"brave",fa:"شجاع",ipa:"/breɪv/",ex:"The brave firefighter saved them.",lv:"A2"}
];

/* ---------- دیکشنری کامل E FA (بخش ۲: سطوح B و C) ---------- */
DATA.dictionary = DATA.dictionary.concat([
{en:"achieve",fa:"دست یافتن",ipa:"/əˈtʃiːv/",ex:"She achieved her goal.",lv:"B1"},
{en:"improve",fa:"بهبود دادن",ipa:"/ɪmˈpruːv/",ex:"Practice will improve your writing.",lv:"B1"},
{en:"increase",fa:"افزایش",ipa:"/ɪnˈkriːs/",ex:"Prices continue to increase.",lv:"B1"},
{en:"reduce",fa:"کاهش دادن",ipa:"/rɪˈduːs/",ex:"Reduce your screen time.",lv:"B1"},
{en:"protect",fa:"محافظت کردن",ipa:"/prəˈtekt/",ex:"Protect the environment.",lv:"B1"},
{en:"pollution",fa:"آلودگی",ipa:"/pəˈluːʃn/",ex:"Air pollution is a serious issue.",lv:"B1"},
{en:"recycle",fa:"بازیافت",ipa:"/riːˈsaɪkl/",ex:"We recycle paper and glass.",lv:"B1"},
{en:"traffic",fa:"ترافیک",ipa:"/ˈtræfɪk/",ex:"Traffic was heavy this morning.",lv:"B1"},
{en:"arrange",fa:"ترتیب دادن",ipa:"/əˈreɪndʒ/",ex:"Arrange the words alphabetically.",lv:"B1"},
{en:"avoid",fa:"اجتناب کردن",ipa:"/əˈvɔɪd/",ex:"Avoid junk food.",lv:"B1"},
{en:"belong",fa:"تعلق داشتن",ipa:"/bɪˈlɔːŋ/",ex:"This jacket belongs to me.",lv:"B1"},
{en:"cancel",fa:"لغو کردن",ipa:"/ˈkænsl/",ex:"They canceled the meeting.",lv:"B1"},
{en:"chance",fa:"شانس، احتمال",ipa:"/tʃæns/",ex:"You have a real chance to win.",lv:"B1"},
{en:"compare",fa:"مقایسه کردن",ipa:"/kəmˈper/",ex:"Compare the two options.",lv:"B1"},
{en:"connect",fa:"وصل کردن",ipa:"/kəˈnekt/",ex:"Connect the dots.",lv:"B1"},
{en:"consider",fa:"در نظر گرفتن",ipa:"/kənˈsɪdər/",ex:"Consider all the evidence.",lv:"B1"},
{en:"contain",fa:"شامل شدن",ipa:"/kənˈteɪn/",ex:"This file contains important data.",lv:"B1"},
{en:"continue",fa:"ادامه دادن",ipa:"/kənˈtɪnjuː/",ex:"The rain continued all night.",lv:"B1"},
{en:"convenient",fa:"مناسب، راحت",ipa:"/kənˈviːniənt/",ex:"Online classes are convenient.",lv:"B1"},
{en:"courage",fa:"شجاعت",ipa:"/ˈkɜːrɪdʒ/",ex:"It takes courage to apologize.",lv:"B1"},
{en:"create",fa:"خلاقیت، آفریدن",ipa:"/kriˈeɪt/",ex:"Artists create beautiful things.",lv:"B1"},
{en:"culture",fa:"فرهنگ",ipa:"/ˈkʌltʃər/",ex:"Every culture has its traditions.",lv:"B1"},
{en:"deliver",fa:"تحویل دادن",ipa:"/dɪˈlɪvər/",ex:"We deliver on time.",lv:"B1"},
{en:"depend",fa:"وابسته بودن",ipa:"/dɪˈpend/",ex:"It depends on the weather.",lv:"B1"},
{en:"develop",fa:"توسعه دادن",ipa:"/dɪˈveləp/",ex:"Develop good habits early.",lv:"B1"},
{en:"difference",fa:"تفاوت",ipa:"/ˈdɪfrəns/",ex:"There's a big difference.",lv:"B1"},
{en:"discover",fa:"کشف کردن",ipa:"/dɪˈskʌvər/",ex:"Scientists discovered a new species.",lv:"B1"},
{en:"discuss",fa:"بحث کردن",ipa:"/dɪˈskʌs/",ex:"Let's discuss the plan.",lv:"B1"},
{en:"disease",fa:"بیماری",ipa:"/dɪˈziːz/",ex:"Vaccines prevent disease.",lv:"B1"},
{en:"educate",fa:"آموزش دادن",ipa:"/ˈedʒukeɪt/",ex:"Schools educate children.",lv:"B1"},
{en:"effort",fa:"تلاش",ipa:"/ˈefərt/",ex:"Success requires effort.",lv:"B1"},
{en:"encourage",fa:"تشویق کردن",ipa:"/ɪnˈkɜːrɪdʒ/",ex:"Teachers should encourage students.",lv:"B1"},
{en:"engine",fa:"موتور",ipa:"/ˈendʒɪn/",ex:"The engine won't start.",lv:"B1"},
{en:"escape",fa:"فرار کردن",ipa:"/ɪˈskeɪp/",ex:"The cat escaped from the yard.",lv:"B1"},
{en:"especially",fa:"به‌ویژه",ipa:"/ɪˈspeʃəli/",ex:"I love fruit, especially apples.",lv:"B1"},
{en:"exist",fa:"وجود داشتن",ipa:"/ɪɡˈzɪst/",ex:"Life may exist elsewhere.",lv:"B1"},
{en:"express",fa:"بیان کردن",ipa:"/ɪkˈspres/",ex:"Express your ideas clearly.",lv:"B1"},
{en:"fail",fa:"شکست خوردن",ipa:"/feɪl/",ex:"He failed the first time.",lv:"B1"},
{en:"fear",fa:"ترس",ipa:"/fɪr/",ex:"Face your fears.",lv:"B1"},
{en:"fluent",fa:"روان",ipa:"/ˈfluːənt/",ex:"She is fluent in three languages.",lv:"B1"},
{en:"focus",fa:"تمرکز",ipa:"/ˈfoʊkəs/",ex:"Focus on one task at a time.",lv:"B1"},
{en:"foreign",fa:"خارجی",ipa:"/ˈfɔːrən/",ex:"Learning a foreign language is fun.",lv:"B1"},
{en:"graduate",fa:"فارغ‌التحصیل شدن",ipa:"/ˈɡrædʒueɪt/",ex:"I graduated in 2022.",lv:"B1"},
{en:"guide",fa:"راهنما",ipa:"/ɡaɪd/",ex:"A local guide showed us around.",lv:"B1"},
{en:"identity",fa:"هویت",ipa:"/aɪˈdentəti/",ex:"ID cards prove your identity.",lv:"B1"},
{en:"imagine",fa:"تصور کردن",ipa:"/ɪˈmædʒɪn/",ex:"Imagine a world without war.",lv:"B1"},
{en:"independent",fa:"مستقل",ipa:"/ˌɪndɪˈpendənt/",ex:"She is financially independent.",lv:"B1"},
{en:"introduce",fa:"معرفی کردن",ipa:"/ˌɪntrəˈduːs/",ex:"Let me introduce my colleague.",lv:"B1"},
{en:"knowledge",fa:"دانش",ipa:"/ˈnɑːlɪdʒ/",ex:"Knowledge is power.",lv:"B1"},
{en:"language",fa:"زبان",ipa:"/ˈlæŋɡwɪdʒ/",ex:"English is a global language.",lv:"B1"},
{en:"manage",fa:"مدیریت کردن؛ موفق شدن",ipa:"/ˈmænɪdʒ/",ex:"I managed to finish on time.",lv:"B1"},
{en:"mention",fa:"اشاره کردن",ipa:"/ˈmenʃn/",ex:"He never mentioned the accident.",lv:"B1"},
{en:"method",fa:"روش",ipa:"/ˈmeθəd/",ex:"This method works well.",lv:"B1"},
{en:"mind",fa:"ذهن؛ ایراد گرفتن",ipa:"/maɪnd/",ex:"Do you mind if I sit here?",lv:"B1"},
{en:"miss",fa:"دلم تنگ شدن؛ از دست دادن",ipa:"/mɪs/",ex:"I miss my friends.",lv:"B1"},
{en:"natural",fa:"طبیعی",ipa:"/ˈnætʃrəl/",ex:"Her reaction was natural.",lv:"B1"},
{en:"necessary",fa:"لازم",ipa:"/ˈnesəseri/",ex:"Sleep is necessary for health.",lv:"B1"},
{en:"notice",fa:"متوجه شدن؛ اعلان",ipa:"/ˈnoʊtɪs/",ex:"Did you notice the change?",lv:"B1"},
{en:"perform",fa:"اجرا کردن",ipa:"/pərˈfɔːrm/",ex:"The band performed live.",lv:"B1"},
{en:"personal",fa:"شخصی",ipa:"/ˈpɜːrsənl/",ex:"That's a personal question.",lv:"B1"},
{en:"pleasure",fa:"لذت، خوشحالی",ipa:"/ˈpleʒər/",ex:"It's a pleasure to meet you.",lv:"B1"},
{en:"popular",fa:"محبوب",ipa:"/ˈpɑːpjələr/",ex:"This app is very popular.",lv:"B1"},
{en:"possible",fa:"ممکن",ipa:"/ˈpɑːsəbl/",ex:"Is it possible to change the date?",lv:"B1"},
{en:"practice",fa:"تمرین",ipa:"/ˈpræktɪs/",ex:"Practice makes perfect.",lv:"B1"},
{en:"prefer",fa:"ترجیح دادن",ipa:"/prɪˈfɜːr/",ex:"I prefer tea to coffee.",lv:"B1"},
{en:"prepare",fa:"آماده کردن",ipa:"/prɪˈper/",ex:"Prepare for the exam early.",lv:"B1"},
{en:"prevent",fa:"جلوگیری کردن",ipa:"/prɪˈvent/",ex:"Vaccines prevent infections.",lv:"B1"},
{en:"private",fa:"خصوصی",ipa:"/ˈpraɪvət/",ex:"That's my private life.",lv:"B1"},
{en:"publish",fa:"انتشار دادن",ipa:"/ˈpʌblɪʃ/",ex:"They published the results.",lv:"B1"},
{en:"purpose",fa:"هدف، غرض",ipa:"/ˈpɜːrpəs/",ex:"What's the purpose of this meeting?",lv:"B1"},
{en:"quality",fa:"کیفیت",ipa:"/ˈkwɑːləti/",ex:"We focus on quality, not quantity.",lv:"B1"},
{en:"realize",fa:"دریافتن",ipa:"/ˈriːəlaɪz/",ex:"I realized my mistake later.",lv:"B1"},
{en:"receive",fa:"دریافت کردن",ipa:"/rɪˈsiːv/",ex:"I received your letter.",lv:"B1"},
{en:"reject",fa:"رد کردن",ipa:"/rɪˈdʒekt/",ex:"They rejected the proposal.",lv:"B1"},
{en:"rely",fa:"تکیه کردن",ipa:"/rɪˈlaɪ/",ex:"You can rely on me.",lv:"B1"},
{en:"remind",fa:"یادآوری کردن",ipa:"/rɪˈmaɪnd/",ex:"Remind me tomorrow.",lv:"B1"},
{en:"repair",fa:"تعمیر کردن",ipa:"/rɪˈper/",ex:"We repaired the roof.",lv:"B1"},
{en:"replace",fa:"جایگزین کردن",ipa:"/rɪˈpleɪs/",ex:"Replace old habits with new ones.",lv:"B1"},
{en:"request",fa:"درخواست",ipa:"/rɪˈkwest/",ex:"We processed your request.",lv:"B1"},
{en:"respect",fa:"احترام",ipa:"/rɪˈspekt/",ex:"Respect your elders.",lv:"B1"},
{en:"responsible",fa:"مسئول",ipa:"/rɪˈspɑːnsəbl/",ex:"You are responsible for your choices.",lv:"B1"},
{en:"risk",fa:"ریسک، خطر",ipa:"/rɪsk/",ex:"It's a risk worth taking.",lv:"B1"},
{en:"safe",fa:"ایمن",ipa:"/seɪf/",ex:"The bridge is safe now.",lv:"B1"},
{en:"separate",fa:"جدا کردن",ipa:"/ˈsepəreɪt/",ex:"Separate the whites from colors.",lv:"B1"},
{en:"serious",fa:"جدی، سنگین",ipa:"/ˈsɪriəs/",ex:"This is a serious problem.",lv:"B1"},
{en:"share",fa:"به اشتراک گذاشتن",ipa:"/ʃer/",ex:"Share your notes with the class.",lv:"B1"},
{en:"similar",fa:"مشابه",ipa:"/ˈsɪmələr/",ex:"Our opinions are similar.",lv:"B1"},
{en:"solution",fa:"راه‌حل",ipa:"/səˈluːʃn/",ex:"We found a solution.",lv:"B1"},
{en:"survive",fa:"زنده ماندن",ipa:"/sərˈvaɪv/",ex:"They survived the storm.",lv:"B1"},
{en:"suggest",fa:"پیشنهاد کردن",ipa:"/səˈdʒest/",ex:"I suggest taking a break.",lv:"B1"},
{en:"support",fa:"حمایت",ipa:"/səˈspɔːrt/",ex:"Thanks for your support.",lv:"B1"},
{en:"suppose",fa:"فرض کردن، گمان",ipa:"/səˈpoʊz/",ex:"I suppose you're right.",lv:"B1"},
{en:"talent",fa:"استعداد",ipa:"/ˈtælənt/",ex:"She has a talent for music.",lv:"B1"},
{en:"valuable",fa:"ارزشمند",ipa:"/ˈvæljuəbl/",ex:"Time is your most valuable asset.",lv:"B1"},
{en:"variety",fa:"تنوع",ipa:"/vəˈraɪəti/",ex:"A variety of options is available.",lv:"B1"},
{en:"view",fa:"منظره، دیدگاه",ipa:"/vjuː/",ex:"The view from here is amazing.",lv:"B1"},
{en:"vote",fa:"رأی دادن",ipa:"/voʊt/",ex:"Citizens vote in elections.",lv:"B1"},
{en:"warn",fa:"هشدار دادن",ipa:"/wɔːrn/",ex:"They warned us about the road.",lv:"B1"},
{en:"waste",fa:"هدر دادن",ipa:"/weɪst/",ex:"Don't waste your time.",lv:"B1"},
{en:"wealth",fa:"ثروت",ipa:"/welθ/",ex:"Health is better than wealth.",lv:"B1"},
{en:"welcome",fa:"خوش‌آمد",ipa:"/ˈwelkəm/",ex:"You're always welcome here.",lv:"B1"},
{en:"wonder",fa:"تعجب کردن، شگفتی",ipa:"/ˈwʌndər/",ex:"I wonder what happened.",lv:"B1"},
{en:"worth",fa:"ارزش داشتن",ipa:"/wɜːrθ/",ex:"The movie is worth watching.",lv:"B1"},
{en:"negotiate",fa:"مذاکره کردن",ipa:"/nɪˈɡoʊʃieɪt/",ex:"They negotiated a better deal.",lv:"B1"},
{en:"appreciate",fa:"قدردانی کردن",ipa:"/əˈpriːʃieɪt/",ex:"I appreciate your help.",lv:"B2"},
{en:"approach",fa:"رویکرد، نزدیک شدن",ipa:"/əˈproʊtʃ/",ex:"We need a new approach.",lv:"B2"},
{en:"assume",fa:"فرض کردن",ipa:"/əˈsuːm/",ex:"Don't assume the worst.",lv:"B2"},
{en:"authority",fa:"مقام مسئول",ipa:"/əˈθɔːrəti/",ex:"Report it to the authorities.",lv:"B2"},
{en:"aware",fa:"آگاه",ipa:"/əˈwer/",ex:"Are you aware of the risks?",lv:"B2"},
{en:"benefit",fa:"منفعت، فایده",ipa:"/ˈbenɪfɪt/",ex:"Exercise has many benefits.",lv:"B2"},
{en:"challenge",fa:"چالش",ipa:"/ˈtʃælɪndʒ/",ex:"Learning grammar is a healthy challenge.",lv:"B2"},
{en:"circumstance",fa:"شرایط، وضعیت",ipa:"/ˈsɜːrkəmstæns/",ex:"Under no circumstances should you quit.",lv:"B2"},
{en:"comprehensive",fa:"جامع",ipa:"/ˌkɑːmprɪˈhensɪv/",ex:"The report is comprehensive.",lv:"B2"},
{en:"consequence",fa:"پیامد",ipa:"/ˈkɑːnsɪkwəns/",ex:"Consider the consequences first.",lv:"B2"},
{en:"considerable",fa:"قابل توجه",ipa:"/kənˈsɪdərəbl/",ex:"It requires considerable effort.",lv:"B2"},
{en:"constitute",fa:"تشکیل دادن",ipa:"/ˈkɑːnstɪtuːt/",ex:"Women constitute half the workforce.",lv:"B2"},
{en:"controversial",fa:"بحث‌برانگیز",ipa:"/ˌkɑːntrəˈvɜːrʃl/",ex:"The decision was controversial.",lv:"B2"},
{en:"convince",fa:"متقاعد کردن",ipa:"/kənˈvɪns/",ex:"Can you convince the manager?",lv:"B2"},
{en:"crucial",fa:"حیاتی",ipa:"/ˈkruːʃl/",ex:"Sleep is crucial for memory.",lv:"B2"},
{en:"dedicate",fa:"وقف کردن",ipa:"/ˈdedɪkeɪt/",ex:"She dedicated her life to science.",lv:"B2"},
{en:"demonstrate",fa:"به نمایش گذاشتن",ipa:"/ˈdemənstreɪt/",ex:"The data demonstrates a clear trend.",lv:"B2"},
{en:"distinguish",fa:"تمایز قائل شدن",ipa:"/dɪˈstɪŋɡwɪʃ/",ex:"Distinguish fact from opinion.",lv:"B2"},
{en:"efficient",fa:"کارآمد",ipa:"/ɪˈfɪʃnt/",ex:"This is an efficient method.",lv:"B2"},
{en:"eliminate",fa:"حذف کردن",ipa:"/ɪˈlɪmɪneɪt/",ex:"Eliminate unnecessary steps.",lv:"B2"},
{en:"emphasize",fa:"تاکید کردن",ipa:"/ˈemfəsaɪz/",ex:"I must emphasize one point.",lv:"B2"},
{en:"encounter",fa:"برخورد کردن، مواجهه",ipa:"/ɪnˈkaʊntər/",ex:"We encountered several problems.",lv:"B2"},
{en:"enhance",fa:"ارتقا دادن",ipa:"/ɪnˈhæns/",ex:"Music enhances concentration.",lv:"B2"},
{en:"ensure",fa:"اطمینان حاصل کردن",ipa:"/ɪnˈʃʊr/",ex:"Ensure the door is locked.",lv:"B2"},
{en:"establish",fa:"تأسیس کردن",ipa:"/ɪˈstæblɪʃ/",ex:"They established a new company.",lv:"B2"},
{en:"estimate",fa:"تخمین زدن",ipa:"/ˈestɪmeɪt/",ex:"Estimate the total cost.",lv:"B2"},
{en:"evaluate",fa:"ارزیابی کردن",ipa:"/ɪˈvæljueɪt/",ex:"Evaluate your progress monthly.",lv:"B2"},
{en:"evidence",fa:"شواهد",ipa:"/ˈevɪdəns/",ex:"The evidence supports the theory.",lv:"B2"},
{en:"evident",fa:"آشکار",ipa:"/ˈevɪdənt/",ex:"Her talent is evident.",lv:"B2"},
{en:"exchange",fa:"مبادله",ipa:"/ɪksˈtʃeɪndʒ/",ex:"We exchanged phone numbers.",lv:"B2"},
{en:"expense",fa:"هزینه",ipa:"/ɪkˈspens/",ex:"Travel expenses are covered.",lv:"B2"},
{en:"expert",fa:"کارشناس",ipa:"/ˈekspɜːrt/",ex:"Ask an expert for advice.",lv:"B2"},
{en:"fundamental",fa:"اساسی",ipa:"/ˌfʌndəˈmentl/",ex:"Trust is fundamental to teamwork.",lv:"B2"},
{en:"genuine",fa:"اصل، واقعی",ipa:"/ˈdʒenjuɪn/",ex:"Her concern was genuine.",lv:"B2"},
{en:"implement",fa:"اجرا کردن",ipa:"/ˈɪmplɪment/",ex:"Implement the new policy.",lv:"B2"},
{en:"inevitable",fa:"اجتناب‌ناپذیر",ipa:"/ɪnˈevɪtəbl/",ex:"Change is inevitable.",lv:"B2"},
{en:"insight",fa:"بینش",ipa:"/ˈɪnsaɪt/",ex:"The book offers deep insights.",lv:"B2"},
{en:"integrate",fa:"یکپارچه کردن",ipa:"/ˈɪntɪɡreɪt/",ex:"Integrate theory with practice.",lv:"B2"},
{en:"justify",fa:"توجیه کردن",ipa:"/ˈdʒʌstɪfaɪ/",ex:"Nothing justifies cheating.",lv:"B2"},
{en:"legitimate",fa:"مشروع، قانونی",ipa:"/lɪˈdʒɪtəmət/",ex:"That's a legitimate concern.",lv:"B2"},
{en:"meanwhile",fa:"در همین حال",ipa:"/ˈmiːnwaɪl/",ex:"Meanwhile, the team kept working.",lv:"B2"},
{en:"minor",fa:"جزئی، کوچک",ipa:"/ˈmaɪnər/",ex:"It was a minor mistake.",lv:"B2"},
{en:"objective",fa:"هدف، عینی",ipa:"/əbˈdʒektɪv/",ex:"Stay objective in your analysis.",lv:"B2"},
{en:"obvious",fa:"بدیهی",ipa:"/ˈɑːbviəs/",ex:"The answer is obvious.",lv:"B2"},
{en:"persuade",fa:"رغبت دادن",ipa:"/pərˈsweɪd/",ex:"Persuade them with facts.",lv:"B2"},
{en:"phenomenon",fa:"پدیده",ipa:"/fəˈnɑːmɪnən/",ex:"Global warming is a global phenomenon.",lv:"B2"},
{en:"plausible",fa:"باورپذیر، محتمل",ipa:"/ˈplɔːzəbl/",ex:"His explanation sounded plausible.",lv:"B2"},
{en:"predict",fa:"پیش‌بینی کردن",ipa:"/prɪˈdɪkt/",ex:"Experts predict steady growth.",lv:"B2"},
{en:"primary",fa:"اصلی، اولیه",ipa:"/ˈpraɪmeri/",ex:"Safety is our primary concern.",lv:"B2"},
{en:"priority",fa:"اولویت",ipa:"/praɪˈɔːrəti/",ex:"Health comes first — top priority.",lv:"B2"},
{en:"proportion",fa:"تناسب، نسبت",ipa:"/prəˈpɔːrʃn/",ex:"A large proportion of users agreed.",lv:"B2"},
{en:"reinforce",fa:"تقویت کردن",ipa:"/ˌriːɪnˈfɔːrs/",ex:"Reinforce positive behavior.",lv:"B2"},
{en:"reluctant",fa:"مردد، بی‌میل",ipa:"/rɪˈlʌktənt/",ex:"He was reluctant to speak first.",lv:"B2"},
{en:"remarkable",fa:"قابل توجه، چشمگیر",ipa:"/rɪˈmɑːrkəbl/",ex:"She made remarkable progress.",lv:"B2"},
{en:"resolve",fa:"حل کردن، تصمیم",ipa:"/rɪˈzɑːlv/",ex:"We resolved the conflict quickly.",lv:"B2"},
{en:"significant",fa:"معنادار، مهم",ipa:"/sɪɡˈnɪfɪkənt/",ex:"A significant change occurred.",lv:"B2"},
{en:"stable",fa:"پایدار، ثابت",ipa:"/ˈsteɪbl/",ex:"The patient is stable.",lv:"B2"},
{en:"strategic",fa:"راهبردی",ipa:"/strəˈtiːdʒɪk/",ex:"They made a strategic decision.",lv:"B2"},
{en:"substantial",fa:"قابل توجه، عمده",ipa:"/səbˈstænʃl/",ex:"Sales rose substantially.",lv:"B2"},
{en:"sufficient",fa:"کافی",ipa:"/səˈfɪʃnt/",ex:"We have sufficient evidence.",lv:"B2"},
{en:"tendency",fa:"گرایش",ipa:"/ˈtendənsi/",ex:"There's a tendency to overwork.",lv:"B2"},
{en:"transform",fa:"دگرگون کردن",ipa:"/trænsˈfɔːrm/",ex:"Technology transformed education.",lv:"B2"},
{en:"tremendous",fa:"عظیم، خیره‌کننده",ipa:"/trɪˈmendəs/",ex:"It made a tremendous difference.",lv:"B2"},
{en:"valid",fa:"معتبر",ipa:"/ˈvælɪd/",ex:"That's a valid point.",lv:"B2"},
{en:"vital",fa:"حیاتی، ضروری",ipa:"/ˈvaɪtl/",ex:"Sleep is vital for learning.",lv:"B2"},
{en:"criteria",fa:"معیارها",ipa:"/kraɪˈtɪriə/",ex:"Meet the selection criteria.",lv:"C1"},
{en:"curriculum",fa:"برنامهٔ درسی",ipa:"/kəˈrɪkjələm/",ex:"Coding joined the school curriculum.",lv:"C1"},
{en:"elaborate",fa:"شرح مفصل دادن",ipa:"/ɪˈlæbəreɪt/",ex:"Could you elaborate on that?",lv:"C1"},
{en:"empirical",fa:"تجربی، مبتنی بر مشاهده",ipa:"/ɪmˈpɪrɪkl/",ex:"The claim lacks empirical support.",lv:"C1"},
{en:"feasible",fa:"شدنی، عملی",ipa:"/ˈfiːzəbl/",ex:"The plan is technically feasible.",lv:"C1"},
{en:"fluctuate",fa:"نوسان کردن",ipa:"/ˈflʌktʃueɪt/",ex:"Prices fluctuate with demand.",lv:"C1"},
{en:"hypothetical",fa:"فرضی",ipa:"/ˌhaɪpəˈθetɪkl/",ex:"It's just a hypothetical example.",lv:"C1"},
{en:"indispensable",fa:"ضروری و جای‌نشدنی",ipa:"/ˌɪndɪˈspensəbl/",ex:"Trust is indispensable in teams.",lv:"C1"},
{en:"intricate",fa:"پیچیده و ظریف",ipa:"/ˈɪntrɪkət/",ex:"The clock has intricate parts.",lv:"C1"},
{en:"intrinsic",fa:"ذاتی، درونی",ipa:"/ɪnˈtrɪnsɪk/",ex:"Curiosity has intrinsic value.",lv:"C1"},
{en:"obscure",fa:"مبهم، نامشخص",ipa:"/əbˈskjʊr/",ex:"The reference is too obscure.",lv:"C1"},
{en:"paradox",fa:"پارادوکس",ipa:"/ˈpærədɑːks/",ex:"It's a curious paradox.",lv:"C1"},
{en:"paradigm",fa:"الگو، مانیفست فکری",ipa:"/ˈpærədaɪm/",ex:"A paradigm shift in education.",lv:"C1"},
{en:"perceive",fa:"ادراک کردن",ipa:"/pərˈsiːv/",ex:"People perceive risk differently.",lv:"C1"},
{en:"preliminary",fa:"مقدماتی",ipa:"/prɪˈlɪmɪneri/",ex:"Preliminary results look promising.",lv:"C1"},
{en:"prevalent",fa:"شیوع‌یافته",ipa:"/ˈprevələnt/",ex:"The practice is prevalent among teens.",lv:"C1"},
{en:"retain",fa:"حفظ کردن",ipa:"/rɪˈteɪn/",ex:"Students retain more by doing.",lv:"C1"},
{en:"rigorous",fa:"سخت‌گیرانه و دقیق",ipa:"/ˈrɪɡərəs/",ex:"The testing process is rigorous.",lv:"C1"},
{en:"subsequent",fa:"بعدی، متعاقب",ipa:"/ˈsʌbsɪkwənt/",ex:"Subsequent studies confirmed it.",lv:"C1"},
{en:"undermine",fa:"تضعیف کردن",ipa:"/ˌʌndərˈmaɪn/",ex:"Rumors undermined her authority.",lv:"C1"},
{en:"unprecedented",fa:"بی‌سابقه",ipa:"/ʌnˈpresɪdentɪd/",ex:"An unprecedented achievement.",lv:"C1"},
{en:"versatile",fa:"همه‌فن‌حریف",ipa:"/ˈvɜːrsətl/",ex:"A versatile tool for writers.",lv:"C1"},
{en:"vulnerable",fa:"آسیب‌پذیر",ipa:"/ˈvʌlnərəbl/",ex:"Older adults are more vulnerable.",lv:"C1"},
{en:"assert",fa:"با اطمینان ادعا کردن",ipa:"/əˈsɜːrt/",ex:"He asserted his innocence.",lv:"C1"},
{en:"coherent",fa:"منسجم و یکدست",ipa:"/koʊˈhɪrənt/",ex:"Write a coherent argument.",lv:"C1"},
{en:"diligent",fa:"کوشا، زحمتکش",ipa:"/ˈdɪlɪdʒənt/",ex:"A diligent student always reviews.",lv:"C1"},
{en:"inherent",fa:"نهفته، ذاتاً موجود",ipa:"/ɪnˈhɪrənt/",ex:"There are risks inherent in flying.",lv:"C1"},
{en:"integrity",fa:"درستکاری، یکپارچگی",ipa:"/ɪnˈteɡrəti/",ex:"Act with integrity always.",lv:"C1"},
{en:"meticulous",fa:"وسواسی در جزئیات",ipa:"/məˈtɪkjələs/",ex:"Her notes are meticulous.",lv:"C1"},
{en:"pragmatic",fa:"عمل‌گرا",ipa:"/præɡˈmætɪk/",ex:"Take a pragmatic approach.",lv:"C1"},
{en:"salient",fa:"برجسته، مهم",ipa:"/ˈseɪliənt/",ex:"The salient points are summarized.",lv:"C1"},
{en:"scrutiny",fa:"موشکافی",ipa:"/ˈskruːtəni/",ex:"The report came under scrutiny.",lv:"C1"},
{en:"compromise",fa:"سازش",ipa:"/ˈkɑːmprəmaɪz/",ex:"Both sides reached a compromise.",lv:"C1"},
{en:"discrepancy",fa:"اختلاف، ناسازگاری",ipa:"/dɪsˈkrepənsi/",ex:"There's a discrepancy in figures.",lv:"C1"},
{en:"mitigate",fa:"کاهش دادن (خطر)",ipa:"/ˈmɪtɪɡeɪt/",ex:"Measures to mitigate the risk.",lv:"C1"},
{en:"ephemeral",fa:"زودگذر",ipa:"/ɪˈfemərəl/",ex:"Fame is often ephemeral.",lv:"C2"},
{en:"euphemism",fa:"تناقض‌گویی ملایم",ipa:"/ˈjuːfəmɪzəm/",ex:"'Passed away' is a euphemism.",lv:"C2"},
{en:"juxtapose",fa:"در کنار هم قرار دادن",ipa:"/ˌdʒʌkstəˈpoʊz/",ex:"The film juxtaposes wealth and poverty.",lv:"C2"},
{en:"laconic",fa:"کم‌کلام و موجز",ipa:"/ləˈkɑːnɪk/",ex:"His reply was typically laconic.",lv:"C2"},
{en:"nascent",fa:"نوپا، تازه‌متولد",ipa:"/ˈneɪsnt/",ex:"A nascent industry is emerging.",lv:"C2"},
{en:"panacea",fa:"داروی همه‌دردها",ipa:"/ˌpænəˈsiːə/",ex:"Technology is not a panacea.",lv:"C2"},
{en:"quintessential",fa:"الگوی محض، ناب",ipa:"/ˌkwɪntɪˈsenʃl/",ex:"The quintessential example of courage.",lv:"C2"},
{en:"vociferous",fa:"پرسروصدا و مصرّ",ipa:"/vəˈsɪfərəs/",ex:"Vociferous critics filled the hall.",lv:"C2"},
{en:"whimsical",fa:"غریب‌وادر و خیال‌پرداز",ipa:"/ˈwɪmzɪkl/",ex:"The story has a whimsical tone.",lv:"C2"},
{en:"cacophony",fa:"ناسازگاری صوتی",ipa:"/kəˈkɑːfəni/",ex:"A cacophony of car horns outside.",lv:"C2"},
{en:"esoteric",fa:"محرمانه و خاصِ خواص",ipa:"/ˌiːsəˈterɪk/",ex:"The lecture was highly esoteric.",lv:"C2"},
{en:"idiosyncrasy",fa:"عادت منحصربه‌فرد",ipa:"/ˌɪdiəˈsɪŋkrəsi/",ex:"Every writer has idiosyncrasies.",lv:"C2"},
{en:"obfuscate",fa:"مبهم و گنگ کردن",ipa:"/ˈɑːbfəskeɪt/",ex:"The report obfuscates the truth.",lv:"C2"},
{en:"ostensible",fa:"ظاهری و ادعایی",ipa:"/ɑːˈstensəbl/",ex:"His ostensible reason was health.",lv:"C2"},
{en:"sycophant",fa:"چاپلوس",ipa:"/ˈsɪkəfænt/",ex:"The court was full of sycophants.",lv:"C2"},
{en:"profound",fa:"عمیق و ژرف",ipa:"/prəˈfaʊnd/",ex:"It had a profound impact.",lv:"C2"}
]);
DATA.dictionary = DATA.dictionary.concat([
{en:"shelf",fa:"قفسه",ipa:"/ʃelf/",ex:"Put the books on the shelf.",lv:"A2"},
{en:"cloudy",fa:"ابری",ipa:"/ˈklaʊdi/",ex:"It's cloudy today.",lv:"A2"},
{en:"delicious",fa:"خوشمزه",ipa:"/dɪˈlɪʃəs/",ex:"The soup was delicious.",lv:"A2"},
{en:"lend",fa:"قرض دادن",ipa:"/lend/",ex:"I lent him my bike.",lv:"A2"},
{en:"pocket",fa:"جیب",ipa:"/ˈpɑːkɪt/",ex:"Your keys are in my pocket.",lv:"A2"},
{en:"attitude",fa:"نگرش",ipa:"/ˈætɪtuːd/",ex:"A positive attitude helps.",lv:"B1"},
{en:"behavior",fa:"رفتار",ipa:"/bɪˈheɪvjər/",ex:"Her behavior changed after the talk.",lv:"B1"},
{en:"community",fa:"جامعه",ipa:"/kəˈmjuːnəti/",ex:"Our community is growing.",lv:"B1"},
{en:"education",fa:"آموزش",ipa:"/ˌedʒuˈkeɪʃn/",ex:"Education changes lives.",lv:"B1"},
{en:"government",fa:"دولت",ipa:"/ˈɡʌvərnmənt/",ex:"The government announced new rules.",lv:"B1"},
{en:"health",fa:"سلامت",ipa:"/helθ/",ex:"Health comes first.",lv:"B1"},
{en:"influence",fa:"نفوذ",ipa:"/ˈɪnfluəns/",ex:"Parents influence their children.",lv:"B1"},
{en:"labor",fa:"نیروی کار",ipa:"/ˈleɪbər/",ex:"Skilled labor is scarce.",lv:"B1"},
{en:"abstract",fa:"انتزاعی",ipa:"/ˈæbstrækt/",ex:"The painting is quite abstract.",lv:"B2"},
{en:"ambiguous",fa:"مبهم",ipa:"/æmˈbɪɡjuəs/",ex:"The wording is ambiguous.",lv:"B2"},
{en:"bias",fa:"سوگیری",ipa:"/ˈbaɪəs/",ex:"The study avoided bias.",lv:"B2"},
{en:"consensus",fa:"اجماع",ipa:"/kənˈsensəs/",ex:"We reached a consensus.",lv:"B2"},
{en:"criterion",fa:"معیار",ipa:"/kraɪˈtɪriən/",ex:"Cost was not the only criterion.",lv:"B2"},
{en:"credible",fa:"قابل اعتماد",ipa:"/ˈkredəbl/",ex:"The witness seemed credible.",lv:"B2"},
{en:"decline",fa:"کاهش؛ رد کردن",ipa:"/dɪˈklaɪn/",ex:"Sales declined last quarter.",lv:"B2"},
{en:"factor",fa:"عامل",ipa:"/ˈfæktər/",ex:"Cost was a key factor.",lv:"B2"},
{en:"interpret",fa:"تفسیر کردن",ipa:"/ɪnˈtɜːrprət/",ex:"How do you interpret the data?",lv:"B2"},
{en:"limitation",fa:"محدودیت",ipa:"/ˌlɪmɪˈteɪʃn/",ex:"Every method has limitations.",lv:"B2"},
{en:"mechanism",fa:"سازوکار",ipa:"/ˈmekənɪzəm/",ex:"The brain's learning mechanism.",lv:"B2"},
{en:"scheme",fa:"طرح",ipa:"/skiːm/",ex:"The pension scheme failed.",lv:"B2"},
{en:"structure",fa:"ساختار",ipa:"/ˈstrʌktʃər/",ex:"Rewrite with a clearer structure.",lv:"B2"},
{en:"sustain",fa:"پایدار نگه داشتن",ipa:"/səˈsteɪn/",ex:"Can we sustain this pace?",lv:"B2"},
{en:"unique",fa:"منحصربه‌فرد",ipa:"/juˈniːk/",ex:"Everyone has a unique style.",lv:"B2"},
{en:"whereas",fa:"در حالی که",ipa:"/werˈæz/",ex:"He likes tea, whereas she prefers coffee.",lv:"B2"},
{en:"yield",fa:"محصول؛ واگذاری",ipa:"/jiːld/",ex:"The land yields good crops.",lv:"B2"},
{en:"advocate",fa:"حامی؛ طرفداری",ipa:"/ˈædvəkeɪt/",ex:"She advocates free libraries.",lv:"C1"},
{en:"alleviate",fa:"تسکین دادن",ipa:"/əˈliːvieɪt/",ex:"The medicine alleviates pain.",lv:"C1"},
{en:"attribute",fa:"نسبت دادن",ipa:"/əˈtrɪbjuːt/",ex:"He attributes success to practice.",lv:"C1"},
{en:"complicate",fa:"پیچیده کردن",ipa:"/ˈkɑːmplɪkeɪt/",ex:"Don't complicate a simple issue.",lv:"C1"},
{en:"contemplate",fa:"اندیشیدن",ipa:"/ˈkɑːntəmpleɪt/",ex:"She contemplated moving abroad.",lv:"C1"},
{en:"conventional",fa:"متداول",ipa:"/kənˈvenʃənl/",ex:"He took the conventional route.",lv:"C1"},
{en:"deliberate",fa:"عمدی",ipa:"/dɪˈlɪbərət/",ex:"The delay was deliberate.",lv:"C1"},
{en:"diminish",fa:"کاهش یافتن",ipa:"/dɪˈmɪnɪʃ/",ex:"The pain gradually diminished.",lv:"C1"},
{en:"emerge",fa:"سر برآوردن",ipa:"/ɪˈmɜːrdʒ/",ex:"New evidence emerged.",lv:"C1"},
{en:"facilitate",fa:"تسهیل کردن",ipa:"/fəˈsɪlɪteɪt/",ex:"The app facilitates learning.",lv:"C1"},
{en:"manipulate",fa:"دستکاری کردن",ipa:"/məˈnɪpjuleɪt/",ex:"The data were manipulated.",lv:"C1"},
{en:"notorious",fa:"بدنام",ipa:"/noʊˈtɔːriəs/",ex:"The route is notorious for jams.",lv:"C1"},
{en:"oblivious",fa:"غافل",ipa:"/əbˈlɪviəs/",ex:"He was oblivious to the risk.",lv:"C1"},
{en:"persistent",fa:"پیگیر",ipa:"/pərˈsɪstənt/",ex:"Persistent practice pays off.",lv:"C1"},
{en:"prominent",fa:"برجسته",ipa:"/ˈprɑːmɪnənt/",ex:"A prominent scientist agreed.",lv:"C1"},
{en:"sophisticated",fa:"پیشرفته",ipa:"/səˈfɪstɪkeɪtɪd/",ex:"Sophisticated software.",lv:"C1"},
{en:"speculate",fa:"حدس زدن",ipa:"/ˈspekjuleɪt/",ex:"Analysts speculate about a merger.",lv:"C1"},
{en:"subtle",fa:"ظریف",ipa:"/ˈsʌtl/",ex:"A subtle change in tone.",lv:"C1"},
{en:"transparent",fa:"شفاف",ipa:"/trænsˈperənt/",ex:"The process must be transparent.",lv:"C1"},
{en:"ultimate",fa:"نهایی",ipa:"/ˈʌltɪmət/",ex:"The ultimate goal is fluency.",lv:"C1"},
{en:"arbitrary",fa:"خودسرانه",ipa:"/ˈɑːrbətreri/",ex:"The rule seems arbitrary.",lv:"C2"},
{en:"benign",fa:"خوش‌خیم؛ بی‌آزار",ipa:"/bɪˈnaɪn/",ex:"The tumor was benign.",lv:"C2"},
{en:"candid",fa:"بی‌پرده",ipa:"/ˈkændɪd/",ex:"A candid conversation.",lv:"C2"},
{en:"conspicuous",fa:"نمایان",ipa:"/kənˈspɪkjuəs/",ex:"His absence was conspicuous.",lv:"C2"},
{en:"deter",fa:"بازداشتن",ipa:"/dɪˈtɜːr/",ex:"High prices deter buyers.",lv:"C2"},
{en:"elusive",fa:"دست‌نیافتنی",ipa:"/iˈluːsɪs/",ex:"Success remained elusive.",lv:"C2"},
{en:"exacerbate",fa:"تشدید کردن",ipa:"/ɪɡˈzæsərbeɪt/",ex:"Traffic exacerbates pollution.",lv:"C2"},
{en:"futile",fa:"بیهوده",ipa:"/ˈfjuːtl/",ex:"The attempt was futile.",lv:"C2"},
{en:"impeccable",fa:"بی‌عیب",ipa:"/ɪmˈpekəbl/",ex:"Her pronunciation is impeccable.",lv:"C2"},
{en:"innate",fa:"ذاتی",ipa:"/ɪˈneɪt/",ex:"An innate sense of rhythm.",lv:"C2"},
{en:"tentative",fa:"احتیاطی؛ موقتی",ipa:"/ˈtentətɪv/",ex:"A tentative agreement.",lv:"C2"},
{en:"ubiquitous",fa:"همه‌جا حاضر",ipa:"/juːˈbɪkwɪtəs/",ex:"Smartphones are ubiquitous.",lv:"C2"},
{en:"verbose",fa:"پرکلمه",ipa:"/vərˈboʊs/",ex:"The email was verbose.",lv:"C2"},
{en:"zealous",fa:"پرشور",ipa:"/ˈzeləs/",ex:"A zealous supporter.",lv:"C2"}
]);
DATA.dictionary = DATA.dictionary.concat([
{en:"allocate",fa:"تخصیص دادن",ipa:"/ˈæləkeɪt/",ex:"Allocate more budget to training.",lv:"B2"},
{en:"anticipate",fa:"پیش‌بینی کردن",ipa:"/ænˈtɪsɪpeɪt/",ex:"We anticipate higher demand.",lv:"B2"},
{en:"bureaucracy",fa:"دیوان‌سالاری",ipa:"/bjʊˈrɑːkrəsi/",ex:"We must cut the bureaucracy.",lv:"B2"},
{en:"circumvent",fa:"دور زدن",ipa:"/ˌsɜːrkəmˈvent/",ex:"They circumvented the rules.",lv:"B2"},
{en:"consolidate",fa:"تثبیت و یکپارچه کردن",ipa:"/kənˈsɑːlɪdeɪt/",ex:"Consolidate the two teams.",lv:"B2"},
{en:"constraints",fa:"محدودیت‌ها",ipa:"/kənˈstreɪnts/",ex:"Work within time constraints.",lv:"B2"},
{en:"envision",fa:"تصویر کردن",ipa:"/ɪnˈvɪʒn/",ex:"Envision a cleaner city.",lv:"B2"},
{en:"fluctuations",fa:"نوسانات",ipa:"/flʌktʃuˈeɪʃnz/",ex:"Prices show seasonal fluctuations.",lv:"B2"},
{en:"incentives",fa:"مشوق‌ها",ipa:"/ɪnˈsentɪvz/",ex:"Tax incentives attract investors.",lv:"B2"},
{en:"leverage",fa:"اهرم بهره‌گیری",ipa:"/ˈlevərɪdʒ/",ex:"Leverage existing data.",lv:"B2"},
{en:"mandatory",fa:"اجباری",ipa:"/ˈmændətɔːri/",ex:"Attendance is mandatory.",lv:"B2"},
{en:"obsolete",fa:"منسوخ",ipa:"/ˌɑːbsəˈliːt/",ex:"That technology is obsolete.",lv:"B2"},
{en:"procurement",fa:"تأمین و خرید",ipa:"/prəˈkjʊrmənt/",ex:"Public procurement rules apply.",lv:"B2"},
{en:"reconcile",fa:"سازگار کردن",ipa:"/ˈrekənsaɪl/",ex:"Reconcile the two accounts.",lv:"B2"},
{en:"transparency",fa:"شفافیت",ipa:"/trænsˈperənsi/",ex:"Fiscal transparency matters.",lv:"B2"},
{en:"utilization",fa:"بهره‌برداری",ipa:"/ˌjuːtəlaɪˈzeɪʃn/",ex:"Improve equipment utilization.",lv:"B2"},
{en:"cognition",fa:"شناخت و شناخت‌شناسی",ipa:"/kɑːɡˈnɪʃn/",ex:"Research into human cognition.",lv:"C1"},
{en:"conundrum",fa:"معما و گره ذهنی",ipa:"/kəˈnʌndrəm/",ex:"The policy is a real conundrum.",lv:"C1"},
{en:"disparity",fa:"شکاف و نابرابری",ipa:"/dɪˈspærəti/",ex:"There is a wide income disparity.",lv:"C1"},
{en:"dichotomy",fa:"دوگانگی",ipa:"/daɪˈkɑːtəmi/",ex:"The dichotomy between theory and practice.",lv:"C1"},
{en:"exemplify",fa:"نمونه بودن",ipa:"/ɪɡˈzemplɪfaɪ/",ex:"This case exemplifies the trend.",lv:"C1"},
{en:"hindsight",fa:"دریافت بعدی",ipa:"/ˈhaɪndsaɪt/",ex:"In hindsight, we should have waited.",lv:"C1"},
{en:"impartial",fa:"بی‌طرف",ipa:"/ɪmˈpɑːrʃl/",ex:"An impartial observer.",lv:"C1"},
{en:"incisive",fa:"تیزبین و برّنده",ipa:"/ɪnˈsaɪsɪs/",ex:"An incisive question.",lv:"C1"},
{en:"perpetuate",fa:"جاودانه کردن",ipa:"/pərˈpetʃueɪt/",ex:"Stereotypes perpetuate bias.",lv:"C1"},
{en:"proliferation",fa:"گسترش سریع",ipa:"/prəˌlɪfəˈreɪʃn/",ex:"The proliferation of online courses.",lv:"C1"},
{en:"rationale",fa:"منطق و چرایی",ipa:"/ˌræʃəˈnæl/",ex:"Explain the rationale behind it.",lv:"C1"},
{en:"reciprocity",fa:"تقابل متقابل",ipa:"/ˌresɪˈprɑːsəti/",ex:"Trade depends on reciprocity.",lv:"C1"},
{en:"sovereignty",fa:"حاکمیت",ipa:"/ˈsɑːvrənti/",ex:"National sovereignty.",lv:"C1"},
{en:"synthesis",fa:"ترکیب و سنتز",ipa:"/ˈsɪnθəsɪs/",ex:"A synthesis of the two theories.",lv:"C1"},
{en:"tenacity",fa:"پشتکار",ipa:"/təˈnæsəti/",ex:"She won with sheer tenacity.",lv:"C1"},
{en:"uncertainty",fa:"ابهام و عدم قطعیت",ipa:"/ʌnˈsɜːrtnti/",ex:"Market uncertainty grew.",lv:"C1"},
{en:"volatility",fa:"بی‌ثباتی",ipa:"/ˌvɑːləˈtɪləti/",ex:"Oil price volatility.",lv:"C1"},
{en:"watershed",fa:"نقطهٔ عطف",ipa:"/ˈwɔːtərʃed/",ex:"The reform was a watershed moment.",lv:"C1"},
{en:"ambivalence",fa:"دوگانگی احساسی",ipa:"/æmˈbɪvələns/",ex:"Her ambivalence was obvious.",lv:"C2"},
{en:"contrarian",fa:"مخالف‌نظر",ipa:"/kənˈteriən/",ex:"A contrarian investor.",lv:"C2"},
{en:"enigma",fa:"رازآلودی",ipa:"/ɪˈnɪɡmə/",ex:"The artist remains an enigma.",lv:"C2"},
{en:"equivocate",fa:"طفره رفتن",ipa:"/ɪˈkwɪvəkeɪt/",ex:"Stop equivocating — answer directly.",lv:"C2"},
{en:"hubris",fa:"خودبرتربینی",ipa:"/ˈhjuːbrɪs/",ex:"Hubris led to the downfall.",lv:"C2"},
{en:"ineffable",fa:"ناگفتنی",ipa:"/ɪnˈefəbl/",ex:"An ineffable sense of calm.",lv:"C2"},
{en:"probity",fa:"درستکاری نمونه",ipa:"/ˈproʊbəti/",ex:"A man of proven probity.",lv:"C2"},
{en:"recalcitrant",fa:"سرکش و نافرمان",ipa:"/rɪˈkælsɪtrənt/",ex:"A recalcitrant student.",lv:"C2"},
{en:"sagacity",fa:"خرد و زیرکی",ipa:"/səˈɡæsəti/",ex:"Her sagacity surprised everyone.",lv:"C2"},
{en:"superfluous",fa:"زائد و اضافه",ipa:"/suːˈpɜːrfluəs/",ex:"Cut superfluous words.",lv:"C2"},
{en:"truculence",fa:"پرخاشگری",ipa:"/ˈtrʌkjələns/",ex:"He answered with truculence.",lv:"C2"},
{en:"venerate",fa:"تکریم کردن",ipa:"/ˈvenəreɪt/",ex:"They venerate the old teacher.",lv:"C2"},
{en:"whimsy",fa:"شیطنت خیال‌پردازانه",ipa:"/ˈwɪmzi/",ex:"The film has a charming whimsy.",lv:"C2"},
{en:"inexorable",fa:"تسلیم‌ناپذیر",ipa:"/ɪnˈeksərəbl/",ex:"The inexorable rise of automation.",lv:"C2"}
]);
DATA.dictionary = DATA.dictionary.concat([
{en:"equanimity",fa:"آرامش روان در سختی",ipa:"/ˌekwəˈnɪməti/",ex:"He faced the setback with equanimity.",lv:"C2"},
{en:"inscrutable",fa:"ناخوانا و رازآلود",ipa:"/ɪnˈskruːtəbl/",ex:"Her inscrutable expression gave nothing away.",lv:"C2"},
{en:"laconic",fa:"کم‌گو و مختصر",ipa:"/ləˈkɑːnɪk/",ex:"His laconic reply ended the debate.",lv:"C2"}
]);
/* ---------- دستاوردها ---------- */
DATA.achievements = [
  {id:"first-lesson",icon:"sprout",name:"اولین قدم",desc:"اولین درس را تمام کنید"},
  {id:"five-lessons",icon:"rocket",name:"پنج قدم جلو",desc:"۵ درس را کامل کنید"},
  {id:"placement",icon:"compass",name:"کاوشگر سطح",desc:"تعیین سطح را انجام دهید"},
  {id:"first-game",icon:"joystick",name:"بازیکن ایفا",desc:"یک بازی را تمام کنید"},
  {id:"three-games",icon:"medal",name:"ستارهٔ آرکید",desc:"۳ بازی متفاوت تمام کنید"},
  {id:"test-80",icon:"target",name:"نمرهٔ عالی",desc:"در آزمون ۸۰٪ یا بیشتر بگیرید"},
  {id:"streak-3",icon:"flame",name:"سه روز پیوسته",desc:"۳ روز پشت سر هم فعال باشید"},
  {id:"xp-100",icon:"star",name:"صد امتیاز",desc:"به ۱۰۰ XP برسید"},
  {id:"xp-500",icon:"glow",name:"پانصد امتیاز",desc:"به ۵۰۰ XP برسید"},
  {id:"ai-first",icon:"bot",name:"با ایفا حرف زدم",desc:"اولین پیام به دستیار AI را بفرستید"},
  {id:"cat-grammar",icon:"puzzle",name:"استاد گرامر",desc:"۴ درس گرامر را تمام کنید"},
  {id:"test-done",icon:"doc",name:"آزمون‌دهنده",desc:"یک آزمون کامل بدهید"},
  {id:"seven-games",icon:"trophy",name:"ستارهٔ آرکید برتر",desc:"۷ بازی متفاوت تمام کنید"},
  {id:"tool-master",icon:"toolbox",name:"ابزارباز",desc:"۳ ابزار تمرین را امتحان کنید"},
  {id:"ten-lessons-x",icon:"crown",name:"ده درس تمام‌شده",desc:"۱۰ درس را کامل کنید"},
  {id:"streak-7",icon:"lightning",name:"یک هفتهٔ پیوسته",desc:"۷ روز پشت سر هم فعال باشید"},
  {id:"lessons-25",icon:"book",name:"بیست‌وپنج درس",desc:"۲۵ درس را کامل کنید"},
  {id:"xp-2000",icon:"gauge",name:"دو هزار امتیاز",desc:"به ۲۰۰۰ XP برسید"},
  {id:"ten-games",icon:"star",name:"آرکید تمام‌عیار",desc:"۱۰ بازی متفاوت تمام کنید"}
];

/* ─── بازآرایی ۱۶ ترم (۴ بخش × ۴ ترم): نگاشت ترم‌های قدیمی و انتقال به ترم‌های تازه ─── */
(function(){
  const OLD={1:1,2:3,3:5,4:7,5:9,6:10,7:13,8:14,9:15,10:16};
  const MOVE={"v1": 2, "s1": 2, "v5": 2, "s5": 2, "i1": 4, "g6": 4, "v6": 4, "w4": 4, "g13": 4, "i2": 6, "g7": 6, "v7": 6, "g9": 6, "g11": 6, "g14": 6, "g15": 8, "g15b": 8, "s8": 8, "g10": 8, "g12": 8, "x5": 11, "x6": 11, "x7": 11, "y5": 12, "y6": 12, "y7": 12};
  DATA.lessons.forEach(function(l){ if(l.term) l.term=OLD[l.term]||l.term; });
  Object.keys(MOVE).forEach(function(id){ const l=DATA.lessons.find(function(x){return x.id===id}); if(l) l.term=MOVE[id]; });
})();


/* ================= E FA CORE & STORE ================= */
/* ================= E FA APP ================= */

/* ---------- helpers ---------- */
const $  = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* رندر امن مارک‌داونِ سبک: ابتدا کل متن escape می‌شود، سپس فقط چند الگوی ثابت به تگ مجاز تبدیل می‌شود */
function mdSafe(src){
  const lines=String(src||"").replace(/\r/g,"").split("\n");
  let out="", list=null, code=false, buf=[];
  const inline=s=>esc(s)
    .replace(/`([^`]+)`/g,"<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")
    .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,!?:;،؛]|$)/g,"$1<i>$2</i>");
  const closeList=()=>{ if(list){ out+="</"+list+">"; list=null } };
  for(const raw of lines){
    if(/^\s*```/.test(raw)){
      if(code){ out+="<pre><code>"+esc(buf.join("\n"))+"</code></pre>"; buf=[]; code=false }
      else{ closeList(); code=true }
      continue;
    }
    if(code){ buf.push(raw); continue }
    const ul=raw.match(/^\s*[-*•]\s+(.*)$/), ol=raw.match(/^\s*\d+[.)]\s+(.*)$/), h=raw.match(/^\s*#{1,4}\s+(.*)$/);
    if(ul||ol){
      const t=ul?"ul":"ol";
      if(list!==t){ closeList(); out+="<"+t+">"; list=t }
      out+="<li>"+inline((ul||ol)[1])+"</li>";
    }else if(h){ closeList(); out+="<p><b>"+inline(h[1])+"</b></p>" }
    else if(!raw.trim()){ closeList() }
    else{ closeList(); out+="<p>"+inline(raw)+"</p>" }
  }
  if(code) out+="<pre><code>"+esc(buf.join("\n"))+"</code></pre>";
  closeList();
  return out;
}
const todayKey = ()=> new Date().toISOString().slice(0,10);
const clamp = (n,a,b)=>Math.max(a,Math.min(b,n));

function toast(msg,type=""){
  const t=document.createElement("div");
  t.className="toast "+type;
  t.innerHTML = (type==="ok"?""+ico("check",16)+" ":type==="err"?""+ico("warn",16)+" ":""+ico("bulb",16)+" ")+"<span>"+esc(msg)+"</span>";
  $("#toasts").appendChild(t);
  setTimeout(()=>{t.style.opacity="0";t.style.transform="translateY(14px)";setTimeout(()=>t.remove(),300)},3200);
}
function showModal({icon=ico("gift",24),title="",desc="",primary="تأیید",onPrimary=null,secondary=null,onSecondary=null}){
  const m=$("#modal");
  m.innerHTML=`<div class="modal" role="dialog" aria-modal="true">
    <div class="big">${icon}</div><h3>${esc(title)}</h3>
    ${desc?`<p>${desc}</p>`:""}
    <div class="row">
      ${secondary?`<button class="btn btn-ghost" id="mSec">${esc(secondary)}</button>`:""}
      <button class="btn btn-primary" id="mPri">${esc(primary)}</button>
    </div></div>`;
  m.hidden=false;
  $("#mPri").onclick=()=>{closeModal();onPrimary&&onPrimary()};
  if(secondary) $("#mSec").onclick=()=>{closeModal();onSecondary&&onSecondary()};
  m.onclick=e=>{if(e.target===m)closeModal()};
}

/* ---------- ناوبری با data-href / data-scroll (جایگزین onclick درون‌خطی؛ سازگار با CSP) ---------- */
document.addEventListener("click", e => {
  const h = e.target.closest && e.target.closest("[data-href]");
  if(h){ location.hash = h.getAttribute("data-href"); return; }
  const s = e.target.closest && e.target.closest("a[data-scroll]");
  if(s){ e.preventDefault(); if(typeof scrollToSec === "function") scrollToSec(s.getAttribute("data-scroll")); }
});

/* ---------- UX Enhancements: Escape close + Mobile Dock ---------- */
document.addEventListener("keydown", e => {
  if(e.key === "Escape"){
    const m = $("#modal");
    if(m && !m.hidden) closeModal();
    const avm = $("#avMenu");
    if(avm && !avm.hidden) avm.hidden = true;
  }
});
function renderMobDock(){
  const dock = $("#mobDock");
  if(dock) dock.remove();
}

function closeModal(){const m=$("#modal");m.hidden=true;m.innerHTML=""}

/* ---------- زبان محتوا بر اساس سطح کاربر ----------
   سطوح اول (A1/A2) یا بدون تعیین سطح → فارسی
   سطح بالاتر (B1 تا C2) → انگلیسی */
function contentLang(){
  try{
    const p=Store.prog();
    const lv=p&&p.placement&&p.placement.lv;
    if(!lv) return "fa";
    return (lv==="A1"||lv==="A2") ? "fa" : "en";
  }catch(e){ return "fa" }
}
function LT(fa,en){ return contentLang()==="fa" ? fa : en }
/* متن سوال: در سطح ضعیف ترجمهٔ فارسی، در سطح بالا متن اصلی */
function qText(q){
  const L=contentLang();
  if(L==="fa" && q.qFa) return q.qFa;
  if(L==="en" && q.qEn) return q.qEn;
  return q.q;
}
function oText(q,i){
  const L=contentLang();
  if(L==="en" && q.oEn && q.oEn[i]!==undefined) return q.oEn[i];
  if(L==="fa" && q.oFa && q.oFa[i]!==undefined) return q.oFa[i];
  return q.o[i];
}
function secName(s){ return contentLang()==="en" && s.nameEn ? s.nameEn : s.name }

/* ---------- logo ---------- */
function logoSVG(size=40, white=false){
  if(white){
    return `<img class="logo-svg efa-mono-dark" src="icons/logo-white.webp" width="${size}" height="${size}" alt="لوگوی ایفا" style="object-fit:contain;flex-shrink:0"><img class="logo-svg efa-mono-light" src="icons/logo-black.webp" width="${size}" height="${size}" alt="لوگوی ایفا" style="object-fit:contain;flex-shrink:0">`;
  }
  return `<img class="logo-svg" src="icons/logo-theme.webp" width="${size}" height="${size}" alt="لوگوی ایفا" style="object-fit:contain;display:block;flex-shrink:0">`;
}
function brandHTML(){
  return `${logoSVG(42)}<span class="brand-txt"><span class="fa">ایفا</span><span class="en">ENGLISH FOR ALL</span></span>`;
}

/* ================= مسیر صعود (Ascent) — عنصر امضای طراحی =================
   ۱۶ ترم ایفا روی یک خط افق که از چپ‌به‌راست (RTL: از راست) بالا می‌رود؛
   رنگ هر بخش = رنگ همان طبقهٔ آسمان (مقدماتی=سبز، متوسط=آبی، پیشرفته=مرجانی، تخصصی=بنفش). */
const TIER_KEYS = {1:"t1",2:"t2",3:"t3",4:"t4"};
function tierOfTerm(t){ return TIER_KEYS[t.g] || "t1" }
function tierRange(gid){
  const ts = DATA.terms.filter(t=>t.g===gid);
  if(!ts.length) return "";
  const a = ts[0].levels.split("–")[0], b = ts[ts.length-1].levels.split("–").pop();
  return a===b ? a : a + "–" + b;
}
function ascentHTML(o){
  o = Object.assign({current:0, done:[], href:null, labels:true, caption:""}, o||{});
  const N = DATA.terms.length, W = 1200, H = 270, X0 = 1140, DX = (X0-60)/(N-1);
  const pts = DATA.terms.map((t,i)=>({
    t, x: X0 - i*DX,
    y: 214 - 168*Math.pow(i/(N-1), 1.12) - Math.sin(i*1.25)*5
  }));
  // مسیر هموار (Catmull-Rom → Bézier)
  const seg = (a,b)=>{
    let d = "";
    for(let i=a;i<b;i++){
      const p0=pts[Math.max(0,i-1)], p1=pts[i], p2=pts[i+1], p3=pts[Math.min(N-1,i+2)];
      const c1x=p1.x+(p2.x-p0.x)/6, c1y=p1.y+(p2.y-p0.y)/6, c2x=p2.x-(p3.x-p1.x)/6, c2y=p2.y-(p3.y-p1.y)/6;
      d += (i===a ? `M${p1.x.toFixed(1)},${p1.y.toFixed(1)}` : "") + ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  };
  const full = seg(0,N-1);
  const area = full + ` L${pts[N-1].x.toFixed(1)},${H-30} L${pts[0].x.toFixed(1)},${H-30} Z`;
  const tiers = DATA.termGroups.map(g=>{
    const idx = pts.map((p,i)=>p.t.g===g.id?i:-1).filter(i=>i>=0);
    const a = idx[0], b = idx[idx.length-1];
    const key = TIER_KEYS[g.id];
    const x1 = pts[a].x, x2 = pts[b].x;
    return `<path class="asc-seg ${key}" pathLength="1" d="${seg(a, Math.min(b+1,N-1))}"/>
      <g class="asc-tier ${key}"><path d="M${x1+22},${H-18} H${x2-22}"/><text x="${(x1+x2)/2}" y="${H-1}" text-anchor="middle">${g.fa}</text></g>`;
  }).join("");
  const nodes = pts.map((p,i)=>{
    const t=p.t, key=tierOfTerm(t);
    const isDone = o.done.includes(t.id), isCur = o.current===t.id;
    const up = i%2===0;
    const ly = p.y + (up ? -20 : -38);
    const inner = `<circle class="asc-dot ${key}${isDone?" done":""}${isCur?" cur":""}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isCur?9:6.5}"/>
      ${isCur?`<circle class="asc-pulse ${key}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="9"/>`:""}
      ${o.labels?`<text class="asc-lbl${isCur?" cur":""}" x="${p.x.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${t.name}</text>`:""}
      <title>ترم ${t.no} — ${t.name}</title>`;
    const h = o.href ? o.href(t) : null;
    return h ? `<a href="${h}" class="asc-node" style="--i:${i}" data-term="${t.id}">${inner}</a>` : `<g class="asc-node" style="--i:${i}" data-term="${t.id}">${inner}</g>`;
  }).join("");
  const stars = [[130,40],[260,22],[400,52],[520,18],[640,44],[760,26],[860,60],[980,30],[1090,56],[200,70],[330,34],[700,64]]
    .map(([x,y],i)=>`<circle class="asc-star" cx="${x}" cy="${y}" r="${i%3?1.1:1.6}"/>`).join("");
  return `<div class="asc"><div class="asc-scroll"><svg class="asc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.caption||"مسیر ۱۶ ترم ایفا از Beginning تا Galaxy"}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="ascFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".16"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></linearGradient></defs>
    <g class="asc-stars">${stars}</g>
    <path class="asc-area" d="${area}"/>
    <path class="asc-base" d="${full}"/>
    ${tiers}${nodes}
  </svg></div></div>`;
}

/* قاعدهٔ نام کاربری (هم‌خوان با بک‌اند) */
const USERNAME_RE=/^[a-z0-9_.]{3,24}$/;
const USERNAME_MSG="نام کاربری باید ۳ تا ۲۴ نویسه و فقط شامل حروف انگلیسی، عدد، _ یا . باشد";

/* متن خطای API: detail می‌تواند رشته یا فهرست خطاهای اعتبارسنجی باشد */
function apiErrText(j,fallback){
  if(j && typeof j.message==="string" && j.message) return j.message;
  const d=j&&j.detail;
  if(typeof d==="string" && d) return d;
  if(Array.isArray(d) && d.length && d[0] && d[0].msg) return String(d[0].msg).replace(/^Value error, /,"");
  return fallback;
}

/* فهرست بازی‌ها — در landing و پنل هر دو استفاده می‌شود (در نسخهٔ قبلی فقط در پنل تعریف شده بود و صفحهٔ اصلی/ورود کرش می‌کرد) */
const GAMES_META=[
  ["match","puzzle","تطابک کلمات","کلمهٔ انگلیسی را با معنی فارسی‌اش جفت کنید. سرعت و دقتتان را بسنجید!","Word Match","Match each English word with its Persian meaning. Test your speed and accuracy!"],
  ["memory","cards","بازی حافظه","کارت‌ها را برگرداند و زوج‌های یکسان را پیدا کنید.","Memory","Flip the cards and find the matching pairs."],
  ["hangman","target","چوب‌بست","حروف را حدس بزنید و کلمهٔ پنهان را نجات دهید!","Hangman","Guess the letters and save the hidden word!"],
  ["race","lightning","مسابقهٔ سرعت","در زمان محدود به سوال‌های واژگان و گرامر جواب دهید.","Speed Race","Answer vocabulary and grammar questions against the clock."],
  ["listen","headphones","گوش کن و انتخاب","کلمه را بشنوید و معنی درستش را انتخاب کنید.","Listen & Choose","Listen to the word and pick the right meaning."],
  ["scramble","letters","چیدن حروف","حروف به‌هم‌ریخته را کنار هم بگذارید و کلمه را بسازید.","Word Scramble","Put the jumbled letters together to build the word."],
  ["wordle","grid","واژهٔ طلایی","کلمهٔ ۵ حرفی را در ۶ تلاش حدس بزنید — سبز و زرد راهنمای شماست.","Golden Word","Guess the 5-letter word in 6 tries — green and yellow guide you."],
  ["builder","bricks","جمله‌ساز","کلمات پراکنده را کلیک‌کلیک کنار هم بچینید و جملهٔ درست را بسازید.","Sentence Builder","Click the scattered words into place and form the correct sentence."],
  ["odd","magnifier","یکی جا نیست","در هر چهارگانه، کلمهٔ بیگانه را پیدا کنید!","Odd One Out","Find the intruder in each set of four!"],
  ["typing","keyboard","تایپر ایفا","۴۰ ثانیه تایپ سریع انگلیسی — رکورد واژه‌های درست را بزنید.","E FA Typer","Fast English typing in 40 seconds — set your correct-word record."],
  ["numbers","hash","اعداد جادویی","عدد انگلیسی را گوش بدهید و اعدادش را بنویسید.","Magic Numbers","Listen to the English number and type it."],
  ["syno","target","هم‌معنی‌ها","برای هر واژه، هم‌معنی انگلیسی درست را انتخاب کنید.","Synonyms","Choose the correct English synonym for each word."],
  ["emoji","face","نشانه‌بازی","نشانه را ببینید و کلمهٔ انگلیسی آن را پیدا کنید.","Emoji Signs","See the sign and find its English word."],
  ["wordfall","fall","سقوط واژه‌ها","واژه‌های سخت می‌آیند؛ پیش از فرود بگیرید و کومبو بسازید!","Word Fall","Tough words drop in — catch them before they land and build combos!"],
  ["whack","hammer","ضربهٔ چکش","۹ خانه می‌جهد — معنی درست را با ضربه بزنید!","Whack-a-Meaning","9 holes pop up — smash the right meaning!"],
  ["balloon","balloon","بادکنک‌های واژگان","بادکنکِ معنی درست را پیش از رسیدن به آسمان بترسانید!","Vocab Balloons","Pop the balloon with the right meaning before it reaches the sky!"],
  ["snake","snake","مار واژه‌ها","مار را هدایت کنید؛ حروف کلمهٔ هدف را به‌ترتیب بخورید!","Word Snake","Steer the snake; eat the letters of the target word in order!"]
];

/* ---------- آدرس API ---------- */
function apiUrl(path){ const b=(window.EFA_API_BASE||"").replace(/\/+$/,""); return b+path; }

/* ---------- store ---------- */
const Store = {
  u:null,             // کاربر {id,name,email}
  p:null,             // پیشرفت در حافظه
  _saveTimer:null,

  token(){ return localStorage.getItem("efa_token") },
  cacheKey(email){ return "efa_progress_"+(email||"guest") },
  authHeaders(){
    const h={"Content-Type":"application/json"}, t=this.token();
    if(t) h["Authorization"]="Bearer "+t;
    return h;
  },
  /* نسخهٔ سرور (rev) و پرچم «تغییر ذخیره‌نشده» برای جلوگیری از گم‌شدن پیشرفت آفلاین */
  _revKey(){ return "efa_rev_"+(this.u?this.u.email:"guest") },
  _dirtyKey(){ return "efa_dirty_"+(this.u?this.u.email:"guest") },
  _loadRev(){ this._rev=parseInt(localStorage.getItem(this._revKey())||"0",10)||0 },
  _saveRev(){ try{ localStorage.setItem(this._revKey(),String(this._rev|0)) }catch(e){} },
  _isDirty(){ try{ return localStorage.getItem(this._dirtyKey())==="1" }catch(e){ return false } },
  _setDirty(v){ try{ if(v) localStorage.setItem(this._dirtyKey(),"1"); else localStorage.removeItem(this._dirtyKey()) }catch(e){} },
  _expired(){
    try{ localStorage.removeItem("efa_token"); localStorage.removeItem("efa_user") }catch(e){}
    this.u=null; this.p=null;
    if(typeof PAGE!=="undefined" && PAGE==="panel") location.href="login.html";
  },
  /* موجودی توکن فقط از سرور می‌آید */
  _applyCredits(c){
    if(typeof c!=="number" || isNaN(c)) return;
    this.credits=c;
    if(this.p) this.p.tokens=c;
    document.querySelectorAll("[data-tok]").forEach(el=>el.textContent=faNum(c));
  },
  syncCredits(res){
    try{ const c=res.headers.get("X-Credits-Left"); if(c!==null) this._applyCredits(parseInt(c,10)) }catch(e){}
  },

  load(){
    try{
      const t=this.token();
      const u=JSON.parse(localStorage.getItem("efa_user")||"null");
      if(t&&u){
        this.u=u;
        this._loadRev();
        try{ this.p=JSON.parse(localStorage.getItem(this.cacheKey(u.email))||"null") }catch(e){ this.p=null }
        this.rollDay();
        this.refreshFromServer();
      }else{ this.u=null; this.p=null }
    }catch(e){ this.u=null; this.p=null }
  },
  /* ادغام دو نسخهٔ پیشرفت (a=محلی، b=سرور): نسخهٔ با XP بیشتر مبناست و دادهٔ تجمعی از هر دو حفظ می‌شود */
  mergeProgress(a,b){
    if(!a) return b; if(!b) return a;
    const base=(a.xp||0)>(b.xp||0)?a:b, other=base===a?b:a;
    const m=JSON.parse(JSON.stringify(base));
    const uni=(x,y)=>Array.from(new Set([].concat(x||[],y||[])));
    m.lessons=uni(a.lessons,b.lessons);
    m.ach=uni(a.ach,b.ach);
    m.games=Object.assign({},other.games||{},base.games||{});
    for(const k of Object.keys(m.games)) m.games[k]=Math.max((a.games||{})[k]||0,(b.games||{})[k]||0);
    m.activity=Object.assign({},other.activity||{},base.activity||{});
    for(const k of Object.keys(m.activity)) m.activity[k]=Math.max((a.activity||{})[k]||0,(b.activity||{})[k]||0);
    m.tools=Object.assign({},other.tools||{},base.tools||{});
    if(!m.placement && other.placement) m.placement=other.placement;
    m.placementCount=Math.max(m.placementCount||0, other.placementCount||0, m.placement?1:0, other.placement?1:0);
    if(other.big && (!m.big || (other.big.won||0)>(m.big.won||0))) m.big=JSON.parse(JSON.stringify(other.big));
    if(a.aiFirst||b.aiFirst) m.aiFirst=true;
    return m;
  },
  async refreshFromServer(){
    const t=this.token(); if(!t||!this.u) return;
    try{
      const r=await fetch(apiUrl("/api/progress"),{headers:this.authHeaders()});
      if(r.status===401){ this._expired(); return }
      if(!r.ok) return;
      const j=await r.json();
      this._rev=j.rev|0; this._saveRev();
      if(j.user){
        this.u=Object.assign({},this.u,j.user);
        try{ localStorage.setItem("efa_user",JSON.stringify(this.u)) }catch(e){}
      }
      if(j.progress){
        const before=JSON.stringify(this.p), dirty=this._isDirty();
        this.p=(dirty&&this.p)?this.mergeProgress(this.p,j.progress):j.progress;
        this.rollDay(); this.norm(); this._applyCredits(j.credits); this.persistCache();
        if(dirty) this.pushServer();
        if(JSON.stringify(this.p)!==before && typeof route==="function") route();
      }else{
        if(!this.p) this.p=this.defaults();
        this._applyCredits(j.credits); this.persistCache(); this.pushServer();
        if(typeof route==="function") route();
      }
    }catch(e){}
  },
  defaults(){ return {xp:0,streak:1,lastDay:todayKey(),dailyXp:0,dailyDate:todayKey(),lessons:[],placement:null,placementCount:0,tests:[],games:{},tools:{},ach:[],activity:{},tokens:10,big:{st:Array(20).fill(0),nextAt:0,won:0}} },
  norm(){ const p=this.p; if(!p) return;
    if(!p.big || !Array.isArray(p.big.st)) p.big={st:Array(20).fill(0),nextAt:0,won:0};
    else if(p.big.st.length < 20){ while(p.big.st.length < 20) p.big.st.push(0); }
    if(typeof this.credits==="number") p.tokens=this.credits;
    else if(typeof p.tokens!=="number") p.tokens=10;
  },
  /* توکن فقط توسط سرور صادر و کم می‌شود؛ reason یکی از: stage | placement | test | judge */
  async addTokens(reason){
    const t=this.token(); if(!t||!this.u) return null;
    try{
      const r=await fetch(apiUrl("/api/credits/earn"),{method:"POST",headers:this.authHeaders(),body:JSON.stringify({reason})});
      const j=await r.json().catch(()=>({}));
      if(r.status===401){ this._expired(); return null }
      if(!r.ok) return null;
      this._applyCredits(j.credits);
      if(j.granted>0) toast(`${faNum(j.granted)} توکن دریافت شد — موجودی: ${faNum(j.credits)}`,"ok");
      else toast("سقف دریافت توکن برای امروز پر شده است");
      return j.credits;
    }catch(e){ return null }
  },
  persistCache(){ if(this.u){ try{localStorage.setItem(this.cacheKey(this.u.email),JSON.stringify(this.p))}catch(e){} } },
  save(){
    this.persistCache();
    this._setDirty(true);
    clearTimeout(this._saveTimer);
    this._saveTimer=setTimeout(()=>this.pushServer(),800);
  },
  async pushServer(retry=true){
    const t=this.token(); if(!t||!this.p) return;
    const prog=JSON.parse(JSON.stringify(this.p)); delete prog.tokens;
    try{
      const r=await fetch(apiUrl("/api/progress"),{method:"POST",headers:this.authHeaders(),
        body:JSON.stringify({progress:prog,base_rev:this._rev|0})});
      if(r.status===401){ this._expired(); return }
      if(r.status===409){
        const j=await r.json().catch(()=>({}));
        if(retry && j.progress){
          this.p=this.mergeProgress(this.p,j.progress);
          this._rev=j.rev|0; this._saveRev();
          this.norm(); this._applyCredits(j.credits); this.persistCache();
          return this.pushServer(false);
        }
        return;
      }
      if(r.ok){
        const j=await r.json().catch(()=>({}));
        if(typeof j.rev==="number"){ this._rev=j.rev; this._saveRev() }
        this._setDirty(false);
      }
    }catch(e){}
  },
  user(){ return this.u },
  authed(){ return !!(this.u && this.token()) },
  prog(){
    if(!this.u) return null;
    if(!this.p) this.p=this.defaults();
    this.norm();
    return this.p;
  },
  resetProgress(){ this.p=this.defaults(); this.save() },
  rollDay(){
    const p=this.prog(); if(!p) return;
    const t=todayKey();
    if(p.dailyDate!==t){ p.dailyDate=t; p.dailyXp=0 }
    if(p.lastDay!==t){
      const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
      p.streak=(p.lastDay===y)?(p.streak||1)+1:1;
      p.lastDay=t;
      this.checkAch();
    }
  },
  /* ثبت‌نام: نام، نام کاربری، ایمیل و رمز عبور — هر چهار مورد الزامی است */
  async register(name,username,email,pass){
    name=(name||"").trim(); username=(username||"").trim().toLowerCase(); email=(email||"").trim().toLowerCase();
    if(!name) return {err:"نام و نام خانوادگی را وارد کنید"};
    if(!USERNAME_RE.test(username)) return {err:USERNAME_MSG};
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return {err:"ایمیل معتبر نیست"};
    if(pass.length<8) return {err:"رمز عبور باید حداقل ۸ کاراکتر باشد"};
    try{
      const r=await fetch(apiUrl("/api/auth/register"),{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name,username,email,password:pass})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok) return {err:apiErrText(j,"ثبت‌نام انجام نشد")};
      this._adopt(j);
      return {ok:true};
    }catch(e){ return {err:"ارتباط با سرور ممکن نیست؛ لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید"} }
  },
  /* ورود: فقط نام کاربری و رمز عبور */
  async login(username,pass){
    username=(username||"").trim().toLowerCase();
    if(!username||!pass) return {err:"نام کاربری و رمز عبور را وارد کنید"};
    try{
      const r=await fetch(apiUrl("/api/auth/login"),{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({username,password:pass})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok) return {err:apiErrText(j,"ورود انجام نشد")};
      this._adopt(j);
      return {ok:true};
    }catch(e){ return {err:"ارتباط با سرور ممکن نیست؛ لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید"} }
  },
  _adopt(j){
    localStorage.setItem("efa_token",j.token);
    localStorage.setItem("efa_user",JSON.stringify(j.user));
    this.u=j.user;
    this._loadRev();
    if(typeof j.rev==="number"){ this._rev=j.rev; this._saveRev() }
    let local=null; try{ local=JSON.parse(localStorage.getItem(this.cacheKey(j.user.email))||"null") }catch(e){}
    const dirty=this._isDirty();
    if(j.progress) this.p=(local&&dirty)?this.mergeProgress(local,j.progress):j.progress;
    else if(local) this.p=local;
    else this.p=this.defaults();
    this.credits=undefined;
    this.rollDay(); this._applyCredits(j.credits); this.persistCache();
    if(!j.progress || dirty) this.pushServer();
  },
  logout(){
    localStorage.removeItem("efa_token");
    localStorage.removeItem("efa_user");
    this.u=null; this.p=null; this.credits=undefined;
  },
  async verifyAndLogout(password){
    if(!this.token()) return {err:"ابتدا وارد حساب شوید"};
    if(!password) return {err:"رمز عبور را وارد کنید"};
    try{
      const r=await fetch(apiUrl("/api/auth/logout"),{method:"POST",headers:this.authHeaders(),
        body:JSON.stringify({password})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok) return {err:apiErrText(j,"رمز عبور نادرست است")};
      this.logout();
      return {ok:true};
    }catch(e){ return {err:"ارتباط با سرور برقرار نشد"} }
  },
  updateName(name){
    if(!this.u) return;
    this.u=Object.assign({},this.u,{name});
    localStorage.setItem("efa_user",JSON.stringify(this.u));
    if(this.token()) fetch(apiUrl("/api/auth/profile"),{method:"POST",headers:this.authHeaders(),
      body:JSON.stringify({name})}).catch(()=>{});
  },
  async changePassword(newPass){
    if(!this.token()) return {err:"ابتدا وارد حساب شوید"};
    if(newPass.length<8) return {err:"رمز جدید باید حداقل ۸ کاراکتر باشد"};
    try{
      const r=await fetch(apiUrl("/api/auth/password"),{method:"POST",headers:this.authHeaders(),
        body:JSON.stringify({new_password:newPass})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok) return {err:apiErrText(j,"تغییر رمز انجام نشد")};
      if(j.token) localStorage.setItem("efa_token",j.token);
      return {ok:true};
    }catch(e){ return {err:"ارتباط با سرور برقرار نشد"} }
  },
  addXp(n){
    const p=this.prog(); if(!p) return;
    const before=Math.floor(p.xp/100);
    p.xp+=n; p.dailyXp=(p.dailyXp||0)+n;
    p.activity[todayKey()]=(p.activity[todayKey()]||0)+n;
    if(Math.floor(p.xp/100)>before) toast(`سطح جدید: ${Math.floor(p.xp/100)+1}`,"ok");
    this.checkAch(); this.save();
  },
  doneLesson(id){ const p=this.prog(); if(p&&!p.lessons.includes(id)){p.lessons.push(id);this.checkAch();this.save()} },
  isDone(id){ const p=this.prog(); return !!(p&&p.lessons.includes(id)) },
  setPlacement(lv){ const p=this.prog(); if(!p)return; const prev=Math.max(p.placementCount||0, p.placement?1:0); p.placementCount=prev+1; p.placement={lv,date:todayKey()}; this.checkAch(); this.save(); this.addTokens("placement") },
  logTest(score,total,pct,meta){
    const p=this.prog(); if(!p)return;
    p.tests.unshift({date:new Date().toLocaleDateString("fa-IR"),score,total,pct,kind:(meta&&meta.kind)||"general",tn:(meta&&meta.tn)||""});
    p.tests=p.tests.slice(0,20);
    if(meta && meta.kind==="term" && meta.tid){
      if(!p.termTests || typeof p.termTests!=="object") p.termTests={};
      const prev = p.termTests[meta.tid];
      p.termTests[meta.tid] = {
        pct: prev ? Math.max(prev.pct||0, pct) : pct,
        passed: !!(prev && prev.passed) || pct >= 60,
        date: todayKey()
      };
    }
    this.checkAch(); this.save(); this.addTokens("test");
  },
  logGame(name,score){
    const p=this.prog(); if(!p)return;
    if(!p.games[name] || score>p.games[name]) p.games[name]=score;
    this.checkAch(); this.save();
  },
  unlock(id){ const p=this.prog(); if(p&&!p.ach.includes(id)){p.ach.push(id);this.save();return true} return false },
  checkAch(){
    const p=this.prog(); if(!p)return;
    const A=DATA.achievements;
    const grant=(id)=>{ if(this.unlock(id)){ const a=A.find(x=>x.id===id); toast(`دستاورد جدید: ${a.name}`,"ok"); } };
    if(p.lessons.length>=1) grant("first-lesson");
    if(p.lessons.length>=5) grant("five-lessons");
    if(p.placement) grant("placement");
    if(Object.keys(p.games).length>=1) grant("first-game");
    if(Object.keys(p.games).length>=3) grant("three-games");
    if(p.tests.some(t=>t.pct>=80)) grant("test-80");
    if(p.tests.length>=1) grant("test-done");
    if((p.streak||1)>=3) grant("streak-3");
    if(p.xp>=100) grant("xp-100");
    if(p.xp>=500) grant("xp-500");
    if(p.aiFirst) grant("ai-first");
    if(DATA.lessons.filter(l=>l.cat==="grammar"&&p.lessons.includes(l.id)).length>=4) grant("cat-grammar");
    if(p.lessons.length>=10) grant("ten-lessons-x");
    if(Object.keys(p.games).length>=7) grant("seven-games");
    if(Object.keys(p.tools||{}).length>=3) grant("tool-master");
    if((p.streak||1)>=7) grant("streak-7");
    if(p.lessons.length>=25) grant("lessons-25");
    if(p.xp>=2000) grant("xp-2000");
    if(Object.keys(p.games).length>=10) grant("ten-games");
  }
};


/* ---------- قوانین و مقررات مشترک (صفحه معرفی و پنل) ---------- */
function termsContentHTML(isPanel){
  const items = [
    ["shield", "۱. شرایط استفاده و حساب کاربری", "استفاده از پلتفرم آموزشی ایفا (E FA) برای یادگیری زبان انگلیسی رایگان است. مسئولیت حفظ امنیت نام کاربری و رمز عبور بر عهدهٔ کاربر است. لطفاً اطلاعات واقعی وارد کنید و از ایجاد حساب‌های تکراری یا رباتیک خودداری نمایید."],
    ["bot", "۲. قوانین استفاده از دستیار هوش مصنوعی", "دستیار هوشمند ایفا به‌صورت اختصاصی برای آموزش زبان انگلیسی (مکالمه، گرامر، واژگان، نگارش) و پشتیبانی استفاده از پنل طراحی شده است. ارسال محتوای غیرمرتبط، توهین‌آمیز یا تلاش برای دور زدن محدودیت‌های دستیار مجاز نیست و سقف پیام روزانه برای حفظ کیفیت سرویس اعمال می‌شود."],
    ["trophy", "۳. قوانین ایفا لند و سیستم توکن‌ها", "هر کاربر جدید ۱۰ توکن اولیه دریافت می‌کند و موجودی روزانه حداقل به ۵ توکن بازنشانی می‌شود. در هر مرحلهٔ ایفا لند ۲ فرصت انتخاب دارید؛ با خطا در هر دو انتخاب، مرحله ۳۰ دقیقه قفل می‌شود. حل هر مرحله ۲+ توکن، آزمون پنل ۵+ توکن و هر پیام راهنمای داخل بازی ۱− توکن محاسبه می‌شود."],
    ["book", "۴. مالکیت معنوی و محتوای آموزشی", "تمامی درس‌نامه‌ها، ساختار ۱۶ ترم، ۱۰,۰۰۰ سناریوی ایفا لند، طراحی رابط کاربری و نشان تجاری ایفا متعلق به پلتفرم ایفا است. استفادهٔ شخصی و آموزشی آزاد است اما کپی‌برداری تجاری یا بازنشر بدون اجازه ممنوع است."],
    ["lock", "۵. حریم خصوصی و نگهداری پیشرفت", "اطلاعات پیشرفت درسی، امتیازها و سوابق آزمون‌های شما صرفاً برای همگام‌سازی و بهبود مسیر یادگیری ذخیره می‌شود و در اختیار اشخاص ثالث قرار نمی‌گیرد. می‌توانید هر زمان از بخش تنظیمات پنل اطلاعات پروفایل یا رمز خود را تغییر دهید."],
    ["info", "۶. به‌روزرسانی قوانین", "ایفا حق به‌روزرسانی این قوانین را برای ارتقای کیفیت آموزش و امنیت کاربران محفوظ می‌دارد. ادامهٔ استفاده از سایت به معنای پذیرش نسخهٔ به‌روز قوانین و مقررات است."]
  ];
  return `<div class="container terms-page" style="padding-top:34px;padding-bottom:48px">
    <div class="app-head">
      <div>
        <h1>${ico("shield",24)} قوانین و مقررات ایفا (E FA)</h1>
        <p>ضوابط استفاده از خدمات آموزشی، ایفا لند، دستیار هوش مصنوعی و حفظ حریم خصوصی کاربران</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a class="btn btn-ghost btn-sm" href="${isPanel ? "#/panel" : "#/"}">${ico("arrow",15)} ${isPanel ? "بازگشت به داشبورد" : "صفحهٔ اصلی"}</a>
        ${isPanel ? `<a class="btn btn-primary btn-sm" href="#/ai">${ico("bot",15)} سؤال از پشتیبان پنل</a>` : `<a class="btn btn-primary btn-sm" href="login.html#/signup">شروع رایگان</a>`}
      </div>
    </div>
    <div class="terms-grid">
      ${items.map(([ic, title, desc]) => `<article class="card terms-card">
        <div class="terms-ic">${ico(ic,20)}</div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </article>`).join("")}
    </div>
  </div>`;
}
