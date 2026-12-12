
"use strict";
/* ============ helpers ============ */
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmt(n,d){if(!isFinite(n))return"—";return Number(n).toLocaleString("en-US",{maximumFractionDigits:d==null?2:d})}
function toast(msg){var t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2200)}
function copyText(txt,msg){
  function done(){toast(msg||"Copied to clipboard")}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fallback()})}else fallback();
  function fallback(){var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){toast("Copy failed — select and copy manually")}document.body.removeChild(ta)}
}
function downloadBlob(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
function downloadText(txt,name){downloadBlob(new Blob([txt],{type:"text/plain;charset=utf-8"}),name)}
function humanSize(b){if(b<1024)return b+" B";if(b<1048576)return (b/1024).toFixed(1)+" KB";return (b/1048576).toFixed(2)+" MB"}
document.getElementById("yr").textContent=new Date().getFullYear();
var themeBtn=document.getElementById("themeBtn");
themeBtn.addEventListener("click",function(){
  var dark=document.documentElement.getAttribute("data-theme")==="dark";
  document.documentElement.setAttribute("data-theme",dark?"light":"dark");
  themeBtn.textContent=dark?"🌙":"☀️";
  themeBtn.setAttribute("aria-label",dark?"Switch to dark mode":"Switch to light mode");
});


/* ============ tool catalogue (all copy written for ToolSphere) ============ */
var CATS=["Document Tools","Image Tools","Calculators","Text Tools","Generators","Time & Fun","Developer & Design"];
var CAT_ICON={
 "Document Tools":'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
 "Image Tools":'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>',
 "Calculators":'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
 "Text Tools":'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
 "Generators":'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
 "Time & Fun":'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2.5h6"/>',
 "Developer & Design":'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'
};
var CAT_COLOR={"Document Tools":"#7c3aed","Image Tools":"#db2777","Calculators":"#2563eb","Text Tools":"#059669","Generators":"#d97706","Time & Fun":"#0891b2","Developer & Design":"#4f46e5"};
function catIcon(cat,size){return '<svg width="'+(size||22)+'" height="'+(size||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+CAT_ICON[cat]+'</svg>'}
/* one recognisable icon per tool, drawn for ToolSphere in the same 24px grid */
var TOOL_ICON={
"resize-to-kb":'<rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M4 4l4.5 4.5M8.5 4.5v4h-4M20 20l-4.5-4.5M15.5 19.5v-4h4"/>',
"passport-photo":'<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7.5 19c.8-2.6 2.4-4 4.5-4s3.7 1.4 4.5 4"/>',
"photo-to-pdf":'<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><circle cx="10" cy="13" r="1.6"/><path d="M7 19l3.5-3.5 2.5 2.5L15.5 15 18 17.5"/>',
"pdf-compress":'<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M12 11v6M9.3 14.6L12 17.3l2.7-2.7"/>',
"pdf-merge":'<rect x="3" y="8" width="12" height="13" rx="2"/><path d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-4"/><path d="M9 12.5v5M6.5 15h5"/>',
"background-changer":'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7z" fill="currentColor" stroke="none" opacity=".38"/><circle cx="12" cy="10.5" r="2.8"/><path d="M7.8 19c.7-2.4 2.2-3.6 4.2-3.6s3.5 1.2 4.2 3.6"/>',
"image-resizer":'<rect x="7" y="7" width="10" height="10" rx="1.5"/><circle cx="10" cy="10.5" r="1.1"/><path d="M7 14.5l2.5-2.5 2 2 2-2 3.5 3.5M4.5 4.5L7 7M4.5 7.5v-3h3M19.5 19.5L17 17M19.5 16.5v3h-3"/>',
"image-compressor":'<rect x="3" y="4" width="15" height="13" rx="2"/><circle cx="7.5" cy="8.5" r="1.5"/><path d="M3 15l4.5-4.5 3 3L14 10l4 4"/><circle cx="17.5" cy="17.5" r="4.2" fill="currentColor" stroke="none" opacity=".28"/><path d="M17.5 15.3v4.4M15.6 17.9l1.9 1.9 1.9-1.9"/>',
"signature-resize":'<path d="M3.5 17.5c2.5-6.5 4.5-9.5 5.8-9.5 1.6 0-.6 6.5 1.2 6.5 1.5 0 2.6-5 4-5 1.2 0 .8 3.6 2.4 3.6 1.2 0 2.4-1.6 3.6-3.6"/><path d="M3 21h18"/>',
"id-card-photo":'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="8" cy="11" r="2.2"/><path d="M5.2 16.2c.5-1.8 1.5-2.7 2.8-2.7s2.3.9 2.8 2.7"/><path d="M14 10h4.5M14 13.5h4.5"/>',
"image-converter":'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.8 2.8v4h-4"/><circle cx="9.5" cy="9.5" r="1.3"/><path d="M7 16.5l3-3 2.2 2.2 2.8-2.8"/>',
"image-cropper":'<path d="M6 2.5v13a2 2 0 0 0 2 2h13.5"/><path d="M17.5 21.5v-13a2 2 0 0 0-2-2H2.5"/>',
"image-to-base64":'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5L7.5 12 10 14.5M14 9.5l2.5 2.5L14 14.5"/>',
"pdf-split":'<path d="M10.5 4H6.5A1.5 1.5 0 0 0 5 5.5v13A1.5 1.5 0 0 0 6.5 20h4"/><path d="M13.5 4h4A1.5 1.5 0 0 1 19 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-4"/><path d="M12 6v2M12 11v2M12 16v2"/>',
"pdf-to-jpg":'<rect x="3" y="6" width="17" height="14" rx="2"/><circle cx="8" cy="11" r="1.6"/><path d="M20 17l-4.5-4.5L8 20"/><path d="M15 3.5h5.5V9M20.5 3.5L15 9"/>',
"ocr":'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9.5h8M8 13h8M8 16.5h5"/>',
"invoice-generator":'<path d="M6 3h12v18l-2-1.6L14 21l-2-1.6L10 21l-2-1.6L6 21z"/><path d="M9 8h6M9 11.5h6"/><circle cx="12" cy="16.3" r="2.1"/><path d="M12 14.8v3"/>',
"text-to-pdf":'<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9.5 12.5h5M9.5 16h5M9.5 19.5h3"/>',
"word-counter":'<path d="M4 6.5h16M4 11h11"/><text x="4" y="20.5" font-size="9" font-weight="800" fill="currentColor" stroke="none" font-family="Sora,sans-serif">123</text>',
"case-converter":'<text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor" stroke="none" font-family="Sora,sans-serif">Aa</text>',
"duplicate-lines":'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/><path d="M12.5 13.5h5M12.5 17h5"/>',
"text-reverser":'<path d="M4 7h13M14 4l3 3-3 3"/><path d="M20 17H7M10 14l-3 3 3 3"/>',
"lorem-ipsum":'<text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" stroke="none" font-family="Georgia,serif">¶</text>',
"slug-generator":'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L11.8 5.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
"fancy-text":'<text x="10.5" y="18.5" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="currentColor" stroke="none" font-family="Georgia,serif">A</text><path d="M18.5 3l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="currentColor" stroke="none"/>',
"invisible-character":'<circle cx="12" cy="12" r="7.5" stroke-dasharray="3.2 3.2"/><path d="M6.5 17.5L17.5 6.5"/>',
"diff-checker":'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M6 9h3M6 13h3M6 17h3M15 9h3M15 13h3"/><path d="M16.5 15.5v3M15 17h3"/>',
"markdown-editor":'<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 15.5v-7l3 3.5 3-3.5v7"/><path d="M17.5 8.5v7M15 13l2.5 2.5L20 13"/>',
"morse-code":'<circle cx="5" cy="9" r="1.7" fill="currentColor" stroke="none"/><path d="M10 9h5" stroke-width="3.2"/><circle cx="19" cy="9" r="1.7" fill="currentColor" stroke="none"/><path d="M4 16h5" stroke-width="3.2"/><circle cx="13" cy="16" r="1.7" fill="currentColor" stroke="none"/><path d="M17 16h4" stroke-width="3.2"/>',
"percentage":'<circle cx="7.5" cy="7.5" r="2.8"/><circle cx="16.5" cy="16.5" r="2.8"/><path d="M18.5 5L5.5 19"/>',
"bmi":'<path d="M12 20.3S4.7 16 2.7 11.3A5.1 5.1 0 0 1 12 6.2a5.1 5.1 0 0 1 9.3 5.1C19.3 16 12 20.3 12 20.3z"/><path d="M6.8 12h2.4l1.4-2.4 2.4 4.4 1.4-2h2.8"/>',
"age-calculator":'<rect x="4" y="13.5" width="16" height="7.5" rx="1.5"/><path d="M4 17.2c2 1.5 4 1.5 6 0s4-1.5 6 0c1.4 1 2.7 1.2 4 .6"/><path d="M8.5 13.5V10M12 13.5V10M15.5 13.5V10"/><circle cx="8.5" cy="7.3" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="7.3" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.5" cy="7.3" r="1.15" fill="currentColor" stroke="none"/>',
"emi":'<path d="M3.5 9.5L12 3.5l8.5 6"/><path d="M5.5 9.5v8M10 9.5v8M14 9.5v8M18.5 9.5v8"/><path d="M4.5 17.5h15M3 21h18"/>',
"discount":'<path d="M3.5 3.5H11L20.5 13a2 2 0 0 1 0 2.8l-4.7 4.7a2 2 0 0 1-2.8 0L3.5 11z"/><circle cx="8" cy="8" r="1.7"/>',
"gst-vat":'<path d="M6 3h12v18l-2-1.6L14 21l-2-1.6L10 21l-2-1.6L6 21z"/><circle cx="9.8" cy="9.3" r="1.7"/><circle cx="14.2" cy="14.7" r="1.7"/><path d="M15.3 7.8l-6.6 8.4"/>',
"currency-converter":'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 10h6M12.5 7.5L15 10l-2.5 2.5"/><path d="M15.5 14.5h-6M11.5 12L9 14.5l2.5 2.5"/>',
"gratuity":'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3 13h18"/>',
"unit-converter":'<rect x="2.5" y="9" width="19" height="7" rx="1.5"/><path d="M7 9v3.2M11.5 9v4.2M16 9v3.2"/>',
"date-difference":'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 15.5h9M14 13l2.5 2.5L14 18M10 13L7.5 15.5 10 18"/>',
"scientific-calculator":'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6"/><path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01M9 15h.01M12 15h.01M15 15h.01M9 18.5h.01M12 18.5h.01M15 18.5h.01" stroke-width="2.6"/>',
"fraction-calculator":'<text x="12" y="9.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" stroke="none" font-family="Sora,sans-serif">1</text><path d="M6 12.5h12"/><text x="12" y="21" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" stroke="none" font-family="Sora,sans-serif">2</text>',
"roman-numeral":'<text x="12" y="15.8" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing=".5" fill="currentColor" stroke="none" font-family="Georgia,serif">XII</text>',
"binary-hex":'<text x="12" y="10.5" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="JetBrains Mono,monospace">0101</text><text x="12" y="19.5" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="JetBrains Mono,monospace">1010</text>',
"qr-generator":'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="6.3" y="6.3" width="2.4" height="2.4" fill="currentColor" stroke="none"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="15.3" y="6.3" width="2.4" height="2.4" fill="currentColor" stroke="none"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="6.3" y="15.3" width="2.4" height="2.4" fill="currentColor" stroke="none"/><path d="M13.5 13.5h3v3h-3zM17.5 17.5H20V20h-2.5zM13.5 18.5h2V20h-2z" fill="currentColor" stroke="none"/>',
"password-generator":'<circle cx="8" cy="15.5" r="4.5"/><path d="M11.2 12.3L20 3.5M16.8 6.7l3 3M14 9.5l2.3 2.3"/>',
"spin-wheel":'<circle cx="12" cy="13.5" r="7.5"/><circle cx="12" cy="13.5" r="1.6"/><path d="M12 6v5.9M18.5 17.2l-5.1-2.9M5.5 17.2l5.1-2.9"/><path d="M12 1.8L9.8 5h4.4z" fill="currentColor" stroke="none"/>',
"dice-roller":'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.2" cy="8.2" r="1.6" fill="currentColor" stroke="none"/><circle cx="15.8" cy="8.2" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="8.2" cy="15.8" r="1.6" fill="currentColor" stroke="none"/><circle cx="15.8" cy="15.8" r="1.6" fill="currentColor" stroke="none"/>',
"coin-flip":'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4L7.1 10.8l3.4-.5z" fill="currentColor" stroke="none"/>',
"random-number":'<path d="M4 6h4l8 12h4M20 6h-4l-2.5 3.8M4 18h4l2.5-3.8"/><path d="M17 3l3 3-3 3M17 15l3 3-3 3"/>',
"emoji-picker":'<circle cx="12" cy="12" r="8.5"/><circle cx="8.8" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.2" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M8.2 14.2a5 5 0 0 0 7.6 0"/>',
"whatsapp-link":'<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9.5L4 21.5V5a1 1 0 0 1 0-1z"/><g transform="translate(7.4 6.4) scale(.4)"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></g>',
"utm-builder":'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
"stopwatch-timer":'<circle cx="12" cy="14" r="7.5"/><path d="M12 10.5V14l2.8 1.8"/><path d="M9.5 2.8h5M12 2.8v3.7M18.8 5.2l1.7-1.7"/>',
"pomodoro":'<circle cx="12" cy="14.5" r="6.8"/><path d="M12 7.7c-.2-2 .8-3.4 2.8-4.2.1 2.2-1 3.7-2.8 4.2zm0 0c.2-2-.8-3.4-2.8-4.2-.1 2.2 1 3.7 2.8 4.2z"/><path d="M12 7.7V5.5"/>',
"typing-test":'<rect x="2.5" y="7" width="19" height="11" rx="2"/><path d="M6 10.5h.01M10 10.5h.01M14 10.5h.01M18 10.5h.01M6 13.8h.01M18 13.8h.01" stroke-width="2.6"/><path d="M9 15.8h6"/>',
"reaction-time":'<path d="M13 2.5L4.8 13.5H11L9.6 21.5 19.2 10H13z" fill="currentColor"/>',
"world-clock":'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.9 5.3 3.9 8.5s-1.3 6.1-3.9 8.5c-2.6-2.4-3.9-5.3-3.9-8.5S9.4 5.9 12 3.5z"/>',
"json-formatter":'<path d="M9.5 4c-2 0-3 1-3 3v3c0 1.2-.8 2-2 2 1.2 0 2 .8 2 2v3c0 2 1 3 3 3"/><path d="M14.5 4c2 0 3 1 3 3v3c0 1.2.8 2 2 2-1.2 0-2 .8-2 2v3c0 2-1 3-3 3"/>',
"base64":'<text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" stroke="none" font-family="JetBrains Mono,monospace">B64</text>',
"url-encode":'<text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" stroke="none" font-family="JetBrains Mono,monospace">%20</text>',
"color-picker":'<path d="M15 4l5 5-9.5 9.5H5.5V13.5z"/><path d="M12.8 6.2l5 5"/>',
"uuid-generator":'<rect x="9.5" y="1.8" width="5" height="3.4" rx="1"/><path d="M12 5.2V8"/><rect x="4" y="8" width="16" height="13" rx="2"/><circle cx="12" cy="12.8" r="2.3"/><path d="M8.4 18.2c.7-1.9 2-2.8 3.6-2.8s2.9.9 3.6 2.8"/>',
"hash-generator":'<path d="M10 4L8 20M16.5 4l-2 16M4.5 9.5h16M3.5 15h16"/>',
"color-palette":'<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2.2 0-1 .8-1.8 1.9-1.8H18a3.5 3.5 0 0 0 3.5-3.5C21.5 7.6 17.2 3 12 3z"/><circle cx="7.5" cy="10.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="7.3" r="1.3" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="8" cy="15.3" r="1.3" fill="currentColor" stroke="none"/>',
"gradient-generator":'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 19L21 5v12a2 2 0 0 1-2 2z" fill="currentColor" stroke="none" opacity=".42"/>',
"css-shadow":'<rect x="3.5" y="9.5" width="12" height="12" rx="2" fill="currentColor" stroke="none" opacity=".38"/><rect x="8.5" y="3" width="12" height="12" rx="2"/>',
"meta-tag-generator":'<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9.5h18"/><circle cx="6.2" cy="7" r=".95" fill="currentColor" stroke="none"/><circle cx="9.4" cy="7" r=".95" fill="currentColor" stroke="none"/><path d="M10 13l-2 2 2 2M14 13l2 2-2 2"/>',
"text-to-speech":'<path d="M4 10v4h3l5 4.5v-13L7 10H4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18.2 7a7.6 7.6 0 0 1 0 10"/>',
"speech-to-text":'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'
};
function toolIcon(t,size){return '<svg width="'+(size||30)+'" height="'+(size||30)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(TOOL_ICON[t.id]||CAT_ICON[t.cat])+'</svg>'}
/* [id,title,category,description,keywords,popular,extra guide] */
var TOOLS=[
["resize-to-kb","Compress Image to Exact KB","Image Tools","Shrink a photo to a target size like 20 KB, 50 KB or 100 KB for online forms and portals.","compress 20kb 50kb 100kb nadra passport form photo size reduce",1,"Government and job portals in Pakistan, India and the UAE often reject a photo simply because the file is a few kilobytes too large. Typical limits you may meet are 20 KB, 50 KB, 60 KB or 100 KB, but every portal sets its own rule, so always read the exact limit written on the form you are filling. This tool searches for the highest JPEG quality that still fits under your target, and only reduces the pixel dimensions if quality alone is not enough, which keeps faces and text as clear as possible."],
["passport-photo","Passport Photo Maker","Document Tools","Make passport-size photos (35×45 mm, US 2×2 inch, UAE 40×60 mm) with a print sheet.","passport size photo 35x45 cnic visa photo print sheet",1,"A standard Pakistan and India passport photo is 35 by 45 millimetres, which is about 413 by 531 pixels at 300 DPI. United States visa photos are 2 by 2 inches, while some UAE documents ask for 40 by 60 millimetres. This maker crops your picture to the exact ratio, lets you zoom and position your face, and builds a print-ready sheet with several copies on one page so a photo shop can print it cheaply. Check your portal's background and size rules before submitting, because requirements differ between NADRA, passport, visa and job applications."],
["photo-to-pdf","Photo to PDF","Document Tools","Turn one or more photos into a single A4 PDF — ideal for documents and assignments.","jpg to pdf image to pdf photo pdf a4 scan",1,"Many offices and universities ask for documents as one PDF instead of loose photos. Add your pictures in order, choose A4 or fit-to-photo page size, and this tool builds a clean PDF on your device. For scanned documents, photograph each page straight, in good light, with the whole page inside the frame; that single habit improves readability more than any filter. If the finished PDF is too large for a portal, compress the photos to a smaller KB size first, then convert again."],
["pdf-compress","Compress PDF","Document Tools","Reduce a PDF's file size toward a target in KB or MB, right in your browser.","compress pdf reduce pdf size pdf kb mb",1,"Portals commonly cap uploads at 1 MB, 2 MB or even 200 KB, which is painful for scanned documents. This compressor re-renders each page as an optimised image and rebuilds a smaller PDF, aiming at the target size you choose. Scanned and photo-heavy PDFs shrink the most. Text-based PDFs may become image-based after compression, so keep your original if you need selectable text. The exact output size is shown before you download, so you can retry with a lower target if a portal is strict."],
["pdf-merge","Merge PDF","Document Tools","Combine several PDF files into one document in the order you choose.","merge pdf combine pdf join pdf",1,"Certificates, transcripts and ID copies often have to be uploaded as a single file. Add your PDFs, check the page count of each one, reorder them with the arrow buttons, and merge. Because everything happens locally, sensitive documents such as CNIC copies, passports and bank statements never leave your phone or computer — an important safety point when a document contains personal numbers."],
["background-changer","Photo Background Changer","Image Tools","Replace a plain photo background with white, blue or transparent.","background remover white background blue background passport",1,"Passport and ID photos usually need a plain white or light-blue background. If your photo was taken against a fairly plain wall, this tool detects the background colour from the edges of the picture and replaces it with white, blue or transparency, with a tolerance slider to clean up fringes around hair and shoulders. It works best on even backgrounds; busy scenes with similar colours in clothing and background need a lower tolerance and a careful check at full zoom before you submit the photo anywhere."],
["image-resizer","Image Resizer","Image Tools","Resize a photo to exact pixels, centimetres or millimetres with aspect lock.","resize image pixels cm mm dimensions photo size",1,"Forms ask for photos in three different languages: pixels, millimetres and kilobytes. This resizer handles the first two — type the width and height you need, lock the aspect ratio to avoid stretching faces, and download. Common requests include 413×531 pixels for a 35×45 mm photo at 300 DPI and 600×600 pixels for square profile pictures. If a portal also states a KB limit, finish with the exact-KB compressor so both rules are satisfied."],
["image-compressor","Image Compressor","Image Tools","Compress JPG, PNG and WebP images with a quality slider and before/after sizes.","compress image jpg png webp reduce size",1,"Large photos slow down websites, emails and WhatsApp forwards. Choose a quality level and, if you like, a maximum width; the tool shows the original and compressed sizes side by side so you can judge the trade-off yourself. For most photos, quality between 70 and 85 percent is visually almost identical to the original while cutting the file size dramatically."],
["signature-resize","Signature Resizer","Document Tools","Resize and clean a signature image to common form sizes like 140×60 px.","signature resize 140x60 sign photo form",1,"Bank, exam and job forms frequently ask for a signature image around 140 by 60 pixels and only a few kilobytes. Sign on plain white paper with a dark pen, photograph it straight, then crop and resize here. A white or transparent background option helps the signature sit cleanly on the form. Keep the strokes bold: very thin pen lines can disappear when a portal shrinks the image further."],
["id-card-photo","ID Card to A4 Page","Document Tools","Place the front and back of an ID card on one A4 page as JPG or PDF.","id card cnic front back a4 photocopy emirates id",1,"Photocopy shops charge for a simple job: both sides of your CNIC, Emirates ID or Aadhaar on one A4 sheet. This tool does it at home — add the front and back photos, and download a print-ready A4 page. Because identity documents are sensitive, the no-upload design matters: your card images are processed only in your browser and are never sent to a server. Still, only share the finished file with people and offices you trust."],
["image-converter","JPG / PNG / WebP Converter","Image Tools","Convert images between JPG, PNG and WebP formats in one click.","jpg to png png to jpg webp convert image format",0,""],
["image-cropper","Image Cropper","Image Tools","Crop a photo to square, 4:3, 16:9 or a custom area with zoom.","crop image square circle profile crop",0,""],
["image-to-base64","Image to Base64","Image Tools","Convert an image to a Base64 data string for HTML, CSS or JSON.","image base64 data uri encode",0,""],
["pdf-split","Split PDF / Extract Pages","Document Tools","Extract selected pages from a PDF into a new file.","split pdf extract pages pdf pages",0,""],
["pdf-to-jpg","PDF to JPG","Document Tools","Save PDF pages as JPG images at a quality you choose.","pdf to jpg pdf to image pages",0,""],
["ocr","Image to Text (OCR)","Document Tools","Extract English text from a photo or screenshot using browser OCR.","ocr image to text extract text scan",1,"Optical character recognition turns a photo of a notice, receipt or book page into editable text. This tool runs an OCR engine inside your browser, so the image is not uploaded. Results are best with straight, sharp, high-contrast English text; handwriting and Urdu script are not supported by this engine, and you should always proofread numbers, dates and names before using the extracted text in anything official."],
["invoice-generator","Invoice Generator","Document Tools","Create a clean invoice with items, tax and totals, then download it as PDF.","invoice bill generator vat gst invoice pdf",1,"Small shops, freelancers and home businesses need invoices that look professional without buying accounting software. Add your business and customer details, list items with quantities and rates, set a VAT or GST percentage if it applies, and download a tidy PDF. The invoice is generated on your device, so customer names and prices stay private. Check your local tax rules for what an invoice must show — for example a tax registration number where VAT or GST applies."],
["text-to-pdf","Text to PDF","Document Tools","Type or paste text and download it as a clean, paginated PDF.","text to pdf notes pdf document",0,""],
["word-counter","Word & Character Counter","Text Tools","Count words, characters, sentences, paragraphs and reading time instantly.","word counter character count essay words",1,"Essays, assignments, social posts and meta descriptions all have length limits. Paste your text to see words, characters with and without spaces, sentences, paragraphs and an estimated reading time. Writers use it to hit a target length; students use it to check an assignment limit before submitting; and website owners use the character count to keep titles and descriptions inside search-result limits. Counting happens as you type, entirely on your device."],
["case-converter","Case Converter","Text Tools","Convert text to UPPERCASE, lowercase, Title Case, Sentence case and more.","uppercase lowercase title case sentence case",0,""],
["duplicate-lines","Remove Duplicate Lines","Text Tools","Clean a list by removing repeated lines, with sorting options.","duplicate lines remove duplicates list clean",0,""],
["text-reverser","Text Reverser","Text Tools","Reverse text by characters, words or lines.","reverse text backwards flip text",0,""],
["lorem-ipsum","Lorem Ipsum Generator","Text Tools","Generate placeholder paragraphs, sentences or words for designs and mockups.","lorem ipsum dummy text placeholder",0,""],
["slug-generator","URL Slug Generator","Text Tools","Turn any title into a clean, SEO-friendly URL slug.","slug url generator permalink seo",0,""],
["fancy-text","Fancy Text Generator","Text Tools","Turn plain text into bold, script, circled and other Unicode styles to copy.","fancy text stylish font name style",0,""],
["invisible-character","Invisible Character","Text Tools","Copy invisible / blank Unicode characters for usernames, bios and messages.","invisible character blank space copy unicode",0,""],
["diff-checker","Text Diff Checker","Text Tools","Compare two texts line by line and see what was added or removed.","diff compare text difference checker",0,""],
["markdown-editor","Markdown Editor & Preview","Text Tools","Write Markdown and see a live formatted preview beside it.","markdown editor preview md",0,""],
["morse-code","Morse Code Translator","Text Tools","Translate text to Morse code and Morse code back to text, with sound.","morse code translator beep",0,""],
["percentage","Percentage Calculator","Calculators","Work out percentages, percentage change, increases and discounts.","percentage percent calculator change",1,"Percentages appear in exam marks, shop discounts, salary raises and bank rates. This calculator covers the three questions people actually ask: what is X percent of a number, what percentage one number is of another, and by what percentage a value increased or decreased. Each answer shows the working in plain words, so you can check a result instead of trusting a bare number."],
["bmi","BMI Calculator","Calculators","Calculate Body Mass Index from height and weight with a healthy-range guide.","bmi body mass index weight height health",1,"Body Mass Index compares weight with height and is used as a quick screening guide for adults. Enter your height and weight in metric or imperial units to see your BMI and the standard category it falls into. BMI does not measure body fat directly and can mislead for athletes, older adults and during pregnancy, so treat it as general information, not medical advice, and talk to a doctor about your personal health."],
["age-calculator","Age Calculator","Calculators","Find exact age in years, months and days, plus days lived and next birthday.","age calculator date of birth years months days",1,"Job and exam applications often check age on a specific cut-off date, and a few days can decide eligibility. Enter a date of birth to get exact age in years, months and days, total days lived, and the date of the next birthday. You can also calculate age on any other date, which is exactly what an eligibility check needs."],
["emi","Loan / EMI Calculator","Calculators","Calculate monthly loan instalments, total interest and total repayment.","emi loan calculator monthly installment interest",1,"Before taking a car, home or personal loan, the monthly instalment matters more than the headline amount. Enter the loan amount, annual interest rate and term to see the monthly EMI, total interest and total repayment using the standard reducing-balance formula. Small changes in rate or term move the total cost a lot, so compare two or three offers here before signing. This is an estimate; your bank's fees and exact schedule may differ."],
["discount","Discount Calculator","Calculators","Find the sale price after a percentage discount and how much you save.","discount sale price percent off save",0,""],
["gst-vat","GST / VAT Calculator","Calculators","Add or remove GST/VAT (including UAE 5% VAT) from any amount.","gst vat tax calculator uae 5 percent india",1,"The UAE charges 5 percent VAT on most goods and services, while India uses GST slabs such as 5, 12, 18 and 28 percent. This calculator works both ways: add tax to a net price to get the invoice total, or extract the tax already included in a gross price. Choose a preset or type any rate. For business filings, always confirm the current rate and rules with official guidance or your accountant."],
["currency-converter","Currency Converter (AED · PKR · USD)","Calculators","Convert amounts using an exchange rate you enter — no fake live rates.","aed to pkr usd sar currency exchange rate convert",1,"Families sending money between the UAE, Pakistan, India and Saudi Arabia check exchange rates constantly. Rates change through the day and differ between banks and exchange houses, so this converter never pretends to show a live rate: enter the rate you were quoted, and it converts accurately in both directions, including the fee effect if you add a charge percentage. That honesty makes it safe for comparing real quotes from different exchange houses."],
["gratuity","UAE Gratuity Calculator","Calculators","Estimate end-of-service gratuity from basic salary and years of service.","uae gratuity end of service calculator dubai",1,"UAE end-of-service gratuity is based on your last basic salary, not your full package with allowances. The common formula is 21 days of basic pay for each of the first five years and 30 days for each year after that, capped at two years of total pay. Enter your basic monthly salary and service length for an estimate. Labour rules and contract types can change the outcome, so treat this as guidance and confirm your final settlement with your employer or official UAE labour guidance."],
["unit-converter","Unit Converter (incl. Marla & Kanal)","Calculators","Convert length, weight, temperature, area — including marla, kanal and acre.","unit converter marla kanal acre length weight temperature",1,"Land in Pakistan is still quoted in marla and kanal while documents may use square feet or acres: one marla is 272.25 square feet, one kanal is 20 marla, and one acre is 8 kanal. This converter covers area with those local units alongside length, weight and temperature, so a plot size, a recipe weight or a weather temperature can be checked in seconds without guessing."],
["date-difference","Date Difference Calculator","Calculators","Count days, weeks and months between any two dates.","days between dates date difference duration",0,""],
["scientific-calculator","Scientific Calculator","Calculators","A full scientific calculator with sin, cos, log, powers and roots.","scientific calculator sin cos log sqrt",0,""],
["fraction-calculator","Fraction Calculator","Calculators","Add, subtract, multiply and divide fractions with simplified answers.","fraction calculator add subtract simplify",0,""],
["roman-numeral","Roman Numeral Converter","Calculators","Convert numbers to Roman numerals and Roman numerals back to numbers.","roman numerals converter latin numbers",0,""],
["binary-hex","Binary / Hex Converter","Calculators","Convert between decimal, binary, hexadecimal and octal numbers.","binary hex decimal octal converter",0,""],
["qr-generator","QR Code Generator","Generators","Create QR codes for links, text, Wi-Fi and WhatsApp that never expire.","qr code generator wifi whatsapp link",1,"Static QR codes generated here contain your link or text directly, so they never expire and never pass through a tracking service. Make codes for a website, a WhatsApp chat, Wi-Fi login details for guests, or plain text for a poster. Download a large PNG for printing, and always test-scan the printed code with a second phone before ordering banners or stickers."],
["password-generator","Password Generator","Generators","Generate strong random passwords with length and character options.","strong password generator random secure",1,"Reused and predictable passwords are the easiest way accounts get taken over. This generator uses your browser's cryptographic random source to build passwords of any length with letters, numbers and symbols, and shows a rough strength estimate. Because generation happens on your device, the password is never transmitted anywhere. Store it in a password manager rather than a screenshot or chat message."],
["spin-wheel","Spin Wheel / Name Picker","Generators","Add names or choices and spin a fair random wheel to pick a winner.","spin wheel random name picker lucky draw",0,""],
["dice-roller","Dice Roller","Generators","Roll one or more dice with a clear result for games and decisions.","dice roll random dice ludo",0,""],
["coin-flip","Coin Flip","Generators","Flip a virtual coin — heads or tails — with a running tally.","coin flip heads tails toss",0,""],
["random-number","Random Number Generator","Generators","Pick random numbers in any range, with or without repeats.","random number generator pick number lottery",0,""],
["emoji-picker","Emoji Picker","Generators","Browse common emojis and copy any of them with one tap.","emoji copy picker smileys symbols",0,""],
["whatsapp-link","WhatsApp Link Generator","Generators","Create a wa.me chat link with a pre-filled message for your number.","whatsapp link wa.me chat link generator",0,""],
["utm-builder","UTM Link Builder","Generators","Build campaign URLs with UTM source, medium and campaign tags.","utm builder campaign url tracking google analytics",0,""],
["stopwatch-timer","Stopwatch & Timer","Time & Fun","A precise stopwatch with laps and a countdown timer with an alarm.","stopwatch timer countdown laps alarm",0,""],
["pomodoro","Pomodoro Focus Timer","Time & Fun","Focus in 25-minute sessions with short breaks and a session counter.","pomodoro focus timer study productivity",0,""],
["typing-test","Typing Speed Test","Time & Fun","Measure your typing speed in words per minute and accuracy.","typing speed test wpm keyboard",0,""],
["reaction-time","Reaction Time Test","Time & Fun","Test how fast you react when the screen turns green.","reaction time test reflex click speed",0,""],
["world-clock","World Clock & Time Zone Converter","Time & Fun","See current times in major cities and convert a time between zones.","world clock time zone converter karachi dubai london",0,""],
["json-formatter","JSON Formatter & Validator","Developer & Design","Format, validate and minify JSON with clear error messages.","json formatter validator beautify minify",0,""],
["base64","Base64 Encode / Decode","Developer & Design","Encode text to Base64 or decode Base64 back to text, Unicode-safe.","base64 encode decode text",0,""],
["url-encode","URL Encode / Decode","Developer & Design","Percent-encode or decode URLs and query strings safely.","url encode decode percent encoding",0,""],
["color-picker","Color Picker & HEX/RGB Converter","Developer & Design","Pick a colour and convert between HEX, RGB and HSL values.","color picker hex rgb hsl converter",0,""],
["uuid-generator","UUID Generator","Developer & Design","Generate random version-4 UUIDs, one or many at a time.","uuid generator guid random id",0,""],
["hash-generator","Hash Generator (SHA-256)","Developer & Design","Create SHA-1, SHA-256, SHA-384 and SHA-512 hashes of any text.","sha256 hash generator checksum",0,""],
["color-palette","Color Palette Generator","Developer & Design","Generate harmonious colour palettes and copy any hex code.","color palette generator scheme colours",0,""],
["gradient-generator","CSS Gradient Generator","Developer & Design","Design a two-colour CSS gradient and copy the ready-made code.","css gradient generator background linear",0,""],
["css-shadow","CSS Box Shadow Generator","Developer & Design","Tune offset, blur and colour to build a CSS box-shadow visually.","css box shadow generator shadow code",0,""],
["meta-tag-generator","Meta Tag Generator","Developer & Design","Generate title, description, Open Graph and Twitter meta tags for a page.","meta tags generator seo open graph",0,""],
["text-to-speech","Text to Speech","Developer & Design","Listen to any text read aloud in your browser's voices.","text to speech read aloud voice tts",0,""],
["speech-to-text","Speech to Text","Developer & Design","Dictate with your microphone and get editable text (browser permitting).","speech to text voice typing dictation stt",0,""]
];
var TOOL_MAP={}; TOOLS.forEach(function(t){TOOL_MAP[t[0]]={id:t[0],title:t[1],cat:t[2],desc:t[3],kw:t[4],pop:!!t[5],deep:t[6]||""}});
var NEXT_STEP={"passport-photo":["resize-to-kb","photo-to-pdf"],"resize-to-kb":["photo-to-pdf","passport-photo"],
 "photo-to-pdf":["pdf-compress","pdf-merge"],"signature-resize":["resize-to-kb","photo-to-pdf"],
 "id-card-photo":["pdf-compress","photo-to-pdf"],"background-changer":["passport-photo","resize-to-kb"],
 "image-compressor":["photo-to-pdf","image-resizer"],"image-resizer":["resize-to-kb","image-compressor"],
 "pdf-merge":["pdf-compress","pdf-split"],"ocr":["word-counter","text-to-pdf"],"invoice-generator":["gst-vat","photo-to-pdf"]};
var DISCLAIMER={"bmi":"General information only — not medical advice. Please consult a qualified doctor about your health.",
 "emi":"Estimate only, using the standard reducing-balance formula. Your bank's fees, rate and schedule may differ.",
 "gratuity":"Estimate based on the common UAE formula. Contract type and current labour rules can change the result — confirm with official guidance.",
 "gst-vat":"For guidance only. Confirm current tax rates and rules with official sources or your accountant before filing.",
 "currency-converter":"You enter the exchange rate, so the result is only as current as the rate you typed. Check your bank or exchange house for today's rate."};


/* ============ page rendering ============ */
var app=document.getElementById("app");
var state={cat:"All",q:""};
var timers=[]; /* intervals to clear on navigation */
function later(fn,ms){var id=setInterval(fn,ms);timers.push(id);return id}
function clearTimers(){timers.forEach(clearInterval);timers=[]}
function cardHTML(t,big){
  return '<a class="card'+(big?" big":"")+'" data-cat="'+esc(t.cat)+'" aria-label="'+esc(t.title)+' — free online tool" href="/tool/'+t.id+'">'+(big?'<span class="badge-pop">★ Popular</span>':'')+
  '<span class="ic">'+toolIcon(t,big?38:31)+'</span><h3>'+esc(t.title)+'</h3><p>'+esc(t.desc)+'</p><span class="cat">'+esc(t.cat)+'</span></a>';
}
function filteredTools(){
  var q=state.q.trim().toLowerCase();
  return TOOLS.map(function(t){return TOOL_MAP[t[0]]}).filter(function(t){
    if(state.cat!=="All"&&t.cat!==state.cat)return false;
    if(!q)return true;
    return (t.title+" "+t.desc+" "+t.kw+" "+t.cat).toLowerCase().indexOf(q)>-1;
  });
}
function gridHTML(){
  var list=filteredTools();
  if(!list.length)return '<div class="empty"><b>No tools found.</b><br>Try a different word — for example “photo”, “pdf”, “age” or “qr”.</div>';
  return list.map(function(t){return cardHTML(t,false)}).join("");
}
function pillsHTML(){
  return ["All"].concat(CATS).map(function(c){
    return '<button class="pill'+(state.cat===c?" active":"")+'" data-cat="'+esc(c)+'"><span class="dot" style="background:'+(CAT_COLOR[c]||"#6d28d9")+'"></span>'+esc(c)+'</button>';
  }).join("");
}
function bindPillsAndSearch(){
  $$(".pill").forEach(function(p){p.addEventListener("click",function(){
    state.cat=p.getAttribute("data-cat");
    $$(".pill").forEach(function(x){x.classList.toggle("active",x===p)});
    var g=$("#toolGrid"); if(g)g.innerHTML=gridHTML();
    var c=$("#toolCount"); if(c)c.textContent=filteredTools().length+" tools";
  })});
  var s=$("#searchInput");
  if(s){s.value=state.q;s.addEventListener("input",function(){
    state.q=s.value;
    if(state.q.trim()&&state.cat!=="All"){state.cat="All";
      $$(".pill").forEach(function(x){x.classList.toggle("active",x.getAttribute("data-cat")==="All")});}
    var g=$("#toolGrid");if(g)g.innerHTML=gridHTML();
    var c=$("#toolCount");if(c)c.textContent=filteredTools().length+" tools";
    var tr=$("#trendSec");if(tr)tr.style.display=state.q.trim()?"none":"";
  })}
}
var ARTICLES=[
{slug:"compress-image-to-50kb-for-nadra-and-online-forms",title:"How to Compress an Image to 50KB for NADRA and Online Forms",cat:"Document Guides",mins:6,excerpt:"Photo rejected for being a few KB too large? Learn how exact-KB compression works, which target to choose, and how to keep your face clear.",tools:["resize-to-kb","passport-photo","image-resizer","photo-to-pdf"],
body:`<p>Few things are more frustrating than filling a long online form, reaching the photo upload, and seeing a red message: file size too large. Government, university, bank and job portals in Pakistan, India and the UAE commonly limit a photograph to 20KB, 50KB, 60KB or 100KB, while a modern phone photo is often 2MB to 5MB. The good news is that you do not need a photo studio or paid software. With the right method, you can shrink a photo to an exact target in under a minute and still keep it clear enough for an official form.</p>
<h2>First, read the exact rule on your form</h2>
<p>Every portal sets its own limit, and limits change. One form may ask for a photo between 10KB and 50KB, another may say maximum 100KB, and a third may also demand exact pixel dimensions such as 413 by 531 pixels. Before compressing anything, note three things from the form: the maximum file size, the required dimensions if any, and the allowed format, which is usually JPG or JPEG. Compressing to 50KB is wasted work if the portal actually allows 200KB, because you would be throwing away quality for no reason. Equally, a 48KB photo can still be rejected if its dimensions are wrong, so size in kilobytes is only one part of the rule.</p>
<h2>How exact-KB compression works</h2>
<p>A JPEG photo can be made smaller in two ways: lowering image quality, which removes fine detail that the eye barely notices, and reducing pixel dimensions, which makes the picture itself smaller. A smart compressor tries quality first. It tests the highest quality setting that still fits under your target, and only reduces dimensions if quality alone cannot reach the target. That order matters for faces. A 413 by 531 pixel passport photo at moderate quality usually looks sharp, while the same file shrunk to tiny dimensions and then stretched by the portal looks blurry. Our <a href="/tool/resize-to-kb">Compress Image to Exact KB</a> tool follows this approach in your browser, shows the final size before download, and never uploads your photo.</p>
<h2>Step by step: photo to 50KB</h2>
<ol>
<li>Start with the clearest original you have, ideally taken in daylight against a plain background. Compression cannot fix a blurry or dark photo.</li>
<li>If the form states dimensions, resize or crop first with the <a href="/tool/passport-photo">Passport Photo Maker</a> or <a href="/tool/image-resizer">Image Resizer</a>. Doing dimensions first gives the compressor an easier job.</li>
<li>Open the exact-KB compressor, add your photo, and choose 50KB, or type the exact limit your form states.</li>
<li>Check the preview at full size. Eyes, ears and the outline of the face should still be clear, and the background should look even.</li>
<li>Download the JPG and upload it promptly. If the portal states a minimum size as well, confirm the result is above that minimum; a file that is too small can also be rejected.</li>
</ol>
<h2>Choosing the right target</h2>
<p>Use the largest size the form allows. If the limit is 100KB, compress to 100KB, not 20KB. If the form gives a range such as 20KB to 50KB, aim near the top of the range for the clearest result. For signatures, targets are often much smaller, around 10KB to 20KB, because a signature image has simple black lines on white and compresses very well. For scanned documents saved as images, text needs more detail than a face, so choose a higher target whenever the portal allows it and zoom in to confirm every word is readable.</p>
<h2>Common mistakes that cause rejection</h2>
<ul>
<li><b>Compressing a screenshot.</b> A screenshot of a photo adds borders and lowers quality. Always start from the original photo file.</li>
<li><b>Wrong format.</b> Many portals accept JPG only. A PNG photo is usually far larger and may be rejected even at the right dimensions.</li>
<li><b>Over-compressing.</b> Repeatedly saving and re-compressing a JPEG makes it worse each time. Keep the original and always compress from that copy.</li>
<li><b>Ignoring the background.</b> A busy background uses up file size and may break photo rules. A plain white or light background compresses smaller and looks official.</li>
<li><b>Trusting the file name.</b> Renaming a file to photo.jpg does not change its real format or size. Check the actual size shown by the tool.</li>
</ul>
<h2>Privacy matters with identity photos</h2>
<p>A passport-style photo is personal data. Uploading it to an unknown website just to make it smaller means trusting strangers with your face and, often, a document scan beside it. ToolSphere processes images locally in your browser, so the photo stays on your phone or computer. That is the safest way to prepare documents for NADRA, passport, visa, exam and job applications. After submission, keep your original photo in a safe folder; you will need it again for the next form, and starting from the original always gives the best result.</p>`,
faq:[["What size should a NADRA or online form photo be?","There is no single universal size. Many forms accept a JPG up to 50KB or 100KB, sometimes with set pixel dimensions. Always follow the limit printed on the exact form you are submitting, and compress to the largest size it allows."],
["Will compressing to 50KB make my photo blurry?","Usually not, if you start from a clear photo at passport dimensions. Quality-first compression keeps faces recognisable and sharp at 50KB. Blur appears when the original is poor or the target is extremely small."],
["Can I compress a photo on my phone without an app?","Yes. The exact-KB compressor runs in your mobile browser. Add the photo, choose the target, check the preview and download. Nothing is uploaded."]]},
{slug:"passport-photo-size-guide-pakistan-uae-usa",title:"Passport Photo Size Guide: Pakistan, UAE and USA",cat:"Document Guides",mins:6,excerpt:"35×45mm, 40×60mm or 2×2 inches? A clear guide to passport and visa photo sizes, backgrounds, and print sheets.",tools:["passport-photo","background-changer","resize-to-kb","image-resizer"],
body:`<p>Passport photo rules sound simple until you apply for documents in more than one country. Pakistan and India generally use 35 by 45 millimetres, the United States asks for a square 2 by 2 inch photo, and some UAE documents use 40 by 60 millimetres. Add different background colours and file-size limits, and it is easy to submit the wrong photo. This guide explains the common sizes, how they translate to pixels, and how to prepare a correct photo at home.</p>
<h2>The common sizes at a glance</h2>
<table><thead><tr><th>Use</th><th>Print size</th><th>Pixels at 300 DPI</th></tr></thead><tbody>
<tr><td>Pakistan / India passport and many ID forms</td><td>35 × 45 mm</td><td>413 × 531 px</td></tr>
<tr><td>UAE documents that specify a larger photo</td><td>40 × 60 mm</td><td>472 × 708 px</td></tr>
<tr><td>United States passport and visa</td><td>2 × 2 inch (51 × 51 mm)</td><td>600 × 600 px</td></tr>
</tbody></table>
<p>These are the sizes our <a href="/tool/passport-photo">Passport Photo Maker</a> offers as presets. Treat them as a starting point, not a guarantee: a specific embassy, university or employer may ask for something different, and the instruction on your application always wins. If a portal gives pixel dimensions directly, use those exact numbers in the <a href="/tool/image-resizer">Image Resizer</a> instead of converting from millimetres.</p>
<h2>Why pixels and millimetres both appear</h2>
<p>Print size is measured in millimetres or inches, while a digital file is measured in pixels. The bridge between them is resolution, usually 300 dots per inch for photo printing. At 300 DPI, each millimetre is about 11.8 pixels, which is why 35 by 45 millimetres becomes roughly 413 by 531 pixels. A photo with far fewer pixels may look fine on a phone screen yet print soft and blurry. A photo with far more pixels is not a problem for printing, but the file may exceed an upload limit, which is when exact-KB compression helps.</p>
<h2>Background, clothing and expression</h2>
<p>Most official photos need a plain, light background with no shadows, patterns or other people. White is the safest default; some forms ask for light blue. Wear clothing that contrasts with the background, so a white shirt against a white wall can make your shoulders disappear. Face the camera directly, keep a neutral expression, remove sunglasses and hats unless worn for religious reasons, and make sure hair does not cover your eyes. Glasses are discouraged in several countries because glare can hide the eyes; if you wear them, check there is no reflection. If your background is a plain wall but the wrong colour, the <a href="/tool/background-changer">Photo Background Changer</a> can replace it with white or blue.</p>
<h2>Taking a good photo at home</h2>
<ol>
<li>Stand facing a window in daylight, about one metre from a plain wall, so light falls evenly on your face without harsh shadows.</li>
<li>Ask someone to hold the phone at eye level, or use a tripod and timer. A photo taken from above or below distorts the face.</li>
<li>Leave space above your head and around your shoulders. The crop can tighten the frame later, but it cannot invent missing space.</li>
<li>Take several shots and pick the sharpest one with eyes open and mouth closed.</li>
<li>Crop to the required ratio, check the preview, and download either a single photo or a print sheet.</li>
</ol>
<h2>Print sheets save money</h2>
<p>Photo shops often charge per print, yet a single 4 by 6 inch sheet can hold several passport photos. The print-sheet option arranges copies with small gaps for cutting, so one inexpensive print gives you spares for the next application. Ask the shop to print at 100 percent scale with no border cropping, then cut carefully along the edges. Keep the digital file as well; many applications now want an upload rather than a physical print, and the same file can be compressed to the portal limit in seconds.</p>
<h2>Before you submit</h2>
<ul>
<li>Confirm size, background colour and file format on the official instruction page.</li>
<li>Check the photo is recent. Many authorities expect a photo taken within the last six months.</li>
<li>Zoom in: eyes sharp, no red-eye, no shadow across the face, no filter or beauty smoothing.</li>
<li>If uploading, verify the final file size is under the portal limit with the <a href="/tool/resize-to-kb">exact-KB compressor</a>.</li>
</ul>
<p>A correct passport photo is mostly about following instructions precisely. Get the size right, keep the background plain, and use a clear, honest photograph. Those three habits prevent almost every rejection.</p>`,
faq:[["What is the standard passport photo size in Pakistan?","The commonly used size is 35 by 45 millimetres, about 413 by 531 pixels at 300 DPI. Some online forms state their own pixel and KB limits, so follow the form if it differs."],
["Can I use the same photo for UAE and US applications?","Not always. UAE documents may specify 40 by 60 millimetres while US passport and visa photos are square at 2 by 2 inches. Crop a separate version for each requirement from the same original photograph."],
["Is a home-taken passport photo acceptable?","Yes, if it meets the size, background, lighting and expression rules and is not edited with filters. Many people now prepare compliant photos at home and print them on a sheet."]]},
{slug:"how-to-make-a-pdf-from-mobile-photos",title:"How to Make a PDF From Mobile Photos: Documents & Notes",cat:"Document Guides",mins:6,excerpt:"Turn phone photos of pages into one clean A4 PDF for offices, universities and portals — with tips for sharp, readable scans.",tools:["photo-to-pdf","pdf-compress","pdf-merge","resize-to-kb"],
body:`<p>Offices, universities and government portals increasingly ask for documents as a single PDF, while most of us capture paperwork as loose photos on a phone. Certificates, CNIC copies, handwritten assignments, receipts and signed forms all end up as images in the gallery. Converting those photos into one tidy PDF makes them easier to upload, email and print. This guide shows how to do it well, because a PDF made from dark, tilted photos is still a dark, tilted document.</p>
<h2>Photograph pages like a scanner</h2>
<p>The quality of your PDF is decided before you open any tool. Place each page flat on a table near a window, hold the phone directly above it so the page edges stay parallel to the screen, and fill the frame with the page while keeping a small margin. Avoid flash, which creates a bright spot that can erase text, and avoid your own shadow falling across the page. Tap the screen to focus on the text, then take the photo and zoom in to check that small print is readable. One extra minute here saves a rejected application later. For multi-page documents, photograph pages in order and number them in your head as you go.</p>
<h2>Choose the right page layout</h2>
<p>Our <a href="/tool/photo-to-pdf">Photo to PDF</a> tool offers two sensible layouts. A4 page size places each photo on a standard page, which prints predictably and matches what offices expect. Fit-to-photo keeps the original proportions, which suits screenshots, receipts and images that are not documents. For certificates and ID copies, A4 is usually the safer choice. Portrait orientation suits most pages; a wide table or landscape certificate may need rotation before conversion, so check each photo orientation in your gallery first.</p>
<h2>Step by step</h2>
<ol>
<li>Photograph every page straight, in good light, in the correct order.</li>
<li>Open Photo to PDF and add the images. You can add several at once.</li>
<li>Check the order shown on screen and remove any duplicate or blurred shot.</li>
<li>Choose A4 for documents, or fit-to-photo for general images.</li>
<li>Create the PDF, open it, and page through it once before sending. Confirm no page is upside down or cut off.</li>
</ol>
<h2>When the PDF is too large to upload</h2>
<p>Portals often cap uploads at 1MB, 2MB or even 200KB. A PDF built from full-resolution phone photos can be ten times that. You have two fixes. The first is to compress the finished PDF with the <a href="/tool/pdf-compress">Compress PDF</a> tool toward the portal target. The second is to shrink the photos before conversion using the <a href="/tool/resize-to-kb">exact-KB compressor</a>, which gives you finer control per page. For text documents, readability is the limit: compress, then zoom into the smallest text. If words break apart, use a higher target or retake the photo closer and sharper.</p>
<h2>Combining PDFs from different places</h2>
<p>Sometimes half your documents are photos and half are already PDFs from a bank or university. Convert the photos to a PDF first, then use <a href="/tool/pdf-merge">Merge PDF</a> to combine everything in the order the application expects, such as application form, ID copy, certificates, then experience letters. A single, correctly ordered file is easier for the receiving officer to check than five separate uploads with names like IMG_2041. Rename the final file clearly, for example with your name and document type, before uploading.</p>
<h2>Privacy and safety</h2>
<p>Document PDFs often contain CNIC numbers, passport details, signatures and bank information. Uploading them to random converter websites is a real risk, because you cannot know how long copies are kept. ToolSphere builds PDFs inside your browser, so the photos never leave your device. Even so, send the finished PDF only to the official address or portal, and be careful with WhatsApp forwards of identity documents. Convenience should never come at the cost of your personal data.</p>
<h2>Quick quality checklist</h2>
<ul>
<li>Every page straight, complete and readable when zoomed.</li>
<li>Pages in the correct order, none duplicated or missing.</li>
<li>File size under the portal limit, with text still sharp.</li>
<li>Clear file name that tells the receiver what it contains.</li>
</ul>
<p>With those habits, a phone becomes a reliable scanner, and document submission stops being a trip to the photocopy shop.</p>`,
faq:[["Can I make a PDF from photos on my phone for free?","Yes. Add your photos in the Photo to PDF tool, choose A4 or fit-to-photo, and download the PDF. It runs in your mobile browser and your photos are not uploaded."],
["Why is my photo PDF so large?","Phone photos are high resolution, so several pages add up quickly. Compress the finished PDF to your portal target, or shrink the photos first and convert again."],
["What is better for documents, A4 or fit-to-photo?","A4 is better for certificates, forms and ID copies because it prints and displays like a standard page. Fit-to-photo suits receipts, screenshots and general images."]]},
{slug:"uae-gratuity-calculation-guide",title:"UAE Gratuity Calculation Guide: End-of-Service Benefits Explained",cat:"Money Guides",mins:7,excerpt:"How UAE end-of-service gratuity is calculated from basic salary and years of service, with a worked example and common misunderstandings.",tools:["gratuity","gst-vat","currency-converter","percentage"],
body:`<p>When a job in the UAE ends, one of the most important questions is simple: how much end-of-service gratuity will I receive? For many expatriate workers in Dubai, Abu Dhabi, Sharjah and the other emirates, gratuity is a significant part of final settlement, sometimes funding a move home, a new business or family plans. The calculation is not mysterious, but it depends on details people often get wrong, especially the difference between basic salary and total salary. This guide explains the common formula in plain language with a worked example.</p>
<h2>Gratuity is based on basic salary</h2>
<p>The single most common misunderstanding is using the full monthly package. UAE gratuity is calculated on the last basic salary, excluding allowances such as housing, transport and other benefits, unless your contract states otherwise. Two employees with the same total pay can receive different gratuity if their basic salaries differ. Before calculating anything, find the basic salary figure on your contract or payslip. If your contract splits pay into basic and allowances, that split directly affects your end-of-service amount, which is worth understanding when you sign, not only when you leave.</p>
<h2>The common formula</h2>
<p>Under the widely applied UAE labour rules for full-time employees who have completed at least one year of service, gratuity is commonly calculated as 21 days of basic pay for each of the first five years, and 30 days of basic pay for each year after the fifth. The total is capped at two years of pay. Part years are counted proportionally. Daily basic pay is usually worked out from the monthly basic salary, and employers may apply the exact method set out in current official guidance and your contract, so treat any calculator result, including ours, as a close estimate rather than a legal determination.</p>
<h2>A worked example</h2>
<p>Suppose your last basic salary is AED 4,000 per month and you completed seven years of service. Daily basic pay is approximately AED 4,000 divided by 30, which is about AED 133.33. For the first five years you earn 21 days per year, giving 105 days. For years six and seven you earn 30 days per year, giving 60 days. The total is 165 days of basic pay. Multiply 165 by AED 133.33 and the estimated gratuity is about AED 22,000. Change the basic salary or the years in the <a href="/tool/gratuity">UAE Gratuity Calculator</a> and you can test your own figures in seconds, including part years.</p>
<h2>What can change the result</h2>
<ul>
<li><b>Length of service.</b> Less than one year generally means no gratuity. Longer service, especially beyond five years, increases the rate per year.</li>
<li><b>Contract type and reason for leaving.</b> Resignation, termination, limited and unlimited contracts, and newer contract rules can affect entitlement and deductions. Serious misconduct findings can also affect payment.</li>
<li><b>Unpaid leave and absences.</b> Long unpaid leave may not count toward service in the same way as paid working time.</li>
<li><b>Other final settlement items.</b> Unused annual leave, notice period pay, pending salary and deductions for loans or advances are separate from gratuity and appear in the same final settlement.</li>
</ul>
<h2>Planning with the estimate</h2>
<p>Many workers send money home regularly and plan around the final settlement. Once you have an estimate, the <a href="/tool/currency-converter">Currency Converter</a> can translate it into PKR, INR or another currency using the exact rate your exchange house quotes, rather than a guessed rate. If you are comparing a new job offer, remember that a higher basic salary improves gratuity as well as monthly pay, while a package loaded with allowances may look equal yet produce a smaller end-of-service amount. Small contract details compound over years.</p>
<h2>Protect yourself at settlement time</h2>
<p>Keep your contract, payslips and any salary revision letters. When leaving, ask for a written final settlement breakdown showing basic salary, service dates, gratuity days, leave balance and deductions. Check the dates carefully; a wrong joining date quietly reduces the amount. If the figures do not match your calculation, raise it politely with HR first, with your documents ready. If a dispute remains, official UAE labour channels exist to guide employees, and using them is safer than relying on informal advice. This article is general information, not legal advice, and rules can change, so confirm your position with official sources for your exact contract.</p>`,
faq:[["Is UAE gratuity calculated on total salary or basic salary?","On the last basic salary, excluding allowances such as housing and transport, unless your contract provides otherwise. This is why the basic salary figure in your contract matters."],
["How many days of pay do I get per year?","Commonly 21 days of basic pay for each of the first five years and 30 days for each year after that, with part years counted proportionally and a cap of two years of pay."],
["Do I get gratuity if I resign?","Often yes, if you have completed at least one year, but the amount can depend on contract type and current rules. Check your contract and official UAE labour guidance for your situation."]]},
{slug:"how-to-resize-a-signature-for-online-forms",title:"Resize a Signature for Online Forms (140×60 & More)",cat:"Document Guides",mins:6,excerpt:"Bank, exam and job forms want a tiny signature image. Here is how to photograph, crop and resize yours so it stays bold and clear.",tools:["signature-resize","resize-to-kb","image-cropper","photo-to-pdf"],
body:`<p>Online forms love exact requirements, and few are fussier than the signature upload. A bank account form, exam application or job portal may ask for a signature image of 140 by 60 pixels, under 20KB, in JPG format. Your phone photo of a signature is thousands of pixels wide and several megabytes. Resizing it badly makes the strokes fade into grey threads. Resizing it well is easy once you understand what the form actually needs.</p>
<h2>Start on paper, not on a screen</h2>
<p>Sign on plain white, unlined paper with a dark blue or black pen that writes a bold, smooth line. A fine gel pen or marker-style pen usually survives shrinking better than a faint ballpoint. Sign at a natural size, roughly the size you would use on a cheque, and make two or three attempts so you can choose the clearest. Keep the signature away from the paper edges and from any printed lines. This paper step matters because no tool can restore strokes that were too light to begin with.</p>
<h2>Photograph it straight and close</h2>
<p>Place the paper flat in daylight, hold the phone directly above the signature, and fill the frame with it while keeping a margin of white paper around the strokes. Avoid flash glare and shadows from your hand. Tap to focus on the ink. A straight, close, sharp photo gives the resizer clean edges to work with. If the paper looks grey or yellow in the photo, do not worry; the background cleaning step can whiten it, as long as the ink is clearly darker than the paper.</p>
<h2>Crop tightly, then resize</h2>
<p>Most signature boxes are wide and short, commonly 140 by 60, 200 by 80 or 300 by 100 pixels. Our <a href="/tool/signature-resize">Signature Resizer</a> crops to the signature, offers common preset sizes, and can place it on a white or transparent background. Crop close to the strokes without cutting them; extra white space makes the actual signature tiny inside the box. If the form states both dimensions and a KB limit, resize first, then run the result through the <a href="/tool/resize-to-kb">exact-KB compressor</a> if it is still too large. A simple black-on-white signature usually compresses to only a few kilobytes.</p>
<h2>White background or transparent?</h2>
<p>Choose white when the form shows a white signature box, which is the most common case. Choose transparent when the signature will sit on a coloured document or certificate design. Some portals reject transparent PNG files and accept JPG only, so the form instruction decides. If in doubt, JPG on white is the most widely accepted combination. Whatever you choose, preview the result at the actual small size, not zoomed in. The question is whether it still looks like your signature when displayed 140 pixels wide.</p>
<h2>Mistakes that get signatures rejected</h2>
<ul>
<li><b>Thin, faint strokes</b> that disappear after shrinking. Sign again with a bolder pen.</li>
<li><b>Ruled paper lines</b> crossing the signature. Always use plain paper.</li>
<li><b>Huge white margins</b> making the signature microscopic inside the required box.</li>
<li><b>Shadows and grey backgrounds</b> that look dirty and inflate file size.</li>
<li><b>Using a different signature</b> from the one on your bank records or ID. Consistency matters when signatures are compared.</li>
</ul>
<h2>Safety: your signature is sensitive</h2>
<p>A clean digital signature image can be misused, so treat it like a password. Do not upload it to unknown websites, do not send it in group chats, and only submit it to the official form that requested it. ToolSphere resizes signatures inside your browser, so the image is not sent to a server. Store the finished file in a private folder, and delete casual copies from chat threads and downloads when you no longer need them. Convenience is good; a signature floating around the internet is not.</p>
<p>With bold ink, a straight photo and a tight crop, your signature will stay recognisable at any size a form demands, and the whole job takes less time than finding a photocopy shop.</p>`,
faq:[["What size signature do online forms usually want?","Common requests are 140 by 60 pixels, 200 by 80 or 300 by 100, often under 10KB to 20KB in JPG format. Follow the exact size stated on your form."],
["Why does my resized signature look faint?","The original strokes were probably thin or light, or the photo was taken in poor light. Sign again with a bold dark pen on plain white paper and photograph it closely in daylight."],
["Should the signature background be white or transparent?","White JPG is accepted almost everywhere. Use transparent only when the form or document design specifically needs it and accepts PNG files."]]}
];

ARTICLES=ARTICLES.concat([
{slug:"id-card-front-and-back-on-a4-guide",title:"ID Card Front and Back on One A4 Page: CNIC & Emirates ID",cat:"Document Guides",mins:6,excerpt:"Make a clean A4 photocopy page with both sides of your CNIC, Emirates ID or Aadhaar at home — safely, without uploading it anywhere.",tools:["id-card-photo","photo-to-pdf","pdf-compress","image-cropper"],
body:`<p>Almost every application in Pakistan, India and the UAE asks for the same humble document: a copy of your identity card, front and back, ideally on one page. Photocopy shops do this all day, but you can produce a cleaner result at home with your phone in two minutes. More importantly, you can do it without handing your CNIC, Emirates ID or Aadhaar to strangers or uploading it to an unknown website. This guide covers the method, the layout, and the safety rules.</p>
<h2>Photograph both sides properly</h2>
<p>Place the card on a plain, dark or contrasting surface so its edges are easy to see. In daylight, hold the phone directly above the card, keep the card edges parallel to the screen, and fill most of the frame. Avoid flash; the plastic surface of an ID card reflects it straight back and can white out your photo and number. Check the image zoomed in: name, card number, date of birth and photo should all be sharp. Repeat for the back, keeping the same orientation, so the finished page does not have one side upside down.</p>
<h2>Build the A4 page</h2>
<p>Open the <a href="/tool/id-card-photo">ID Card to A4 Page</a> tool, add the front photo and the back photo, and download the result as a JPG or PDF. The tool places both sides on a standard A4 layout at a sensible card size with space between them, matching what offices expect from a photocopy. A4 is the right choice for printing and for portals that ask for a document page. If an application instead wants separate front and back uploads, use the individual cropped images and compress each to the stated KB limit.</p>
<h2>JPG or PDF?</h2>
<p>Choose PDF when emailing an office or uploading to a portal that asks for documents, because a PDF page prints at a fixed size everywhere. Choose JPG when a form specifically asks for an image, or when you want to send the page through a messaging app. Either way, open the finished file before sending and read every number. A single unreadable digit in a card number can delay verification, and it is far better to retake a photo now than to explain it later.</p>
<h2>If the file is too large</h2>
<p>Portal limits apply to ID copies just as they do to photos. If your A4 PDF exceeds the limit, run it through <a href="/tool/pdf-compress">Compress PDF</a> toward the target size, then zoom in to confirm the card text is still readable. If you chose JPG, the exact-KB compressor does the same job. Identity documents contain small text, so do not over-compress: choose the largest size the portal allows and check the smallest print on the card, not just the large name.</p>
<h2>Safety rules for identity documents</h2>
<ul>
<li><b>Never upload your ID to a site you do not trust.</b> A front-and-back copy contains enough detail for identity misuse. Browser-based tools that process locally, like ToolSphere, avoid that risk.</li>
<li><b>Send copies only to official addresses and portals.</b> Be cautious when a stranger on social media or a messaging app asks for your CNIC or Emirates ID copy.</li>
<li><b>Watermark for casual sharing.</b> If you must share a copy for a specific purpose, writing the purpose across the image can discourage reuse, though official portals may reject marked copies, so only do this when the receiver agrees.</li>
<li><b>Clean up afterwards.</b> Delete extra copies from downloads and chat threads once the application is submitted, and keep one master copy in a private folder.</li>
</ul>
<h2>Common problems and fixes</h2>
<p>Glare is the most frequent issue; move near a window, turn off flash, and tilt the card very slightly if a reflection persists. Crooked cards look unprofessional and can crop out edges; retake rather than rotate, because rotation leaves triangular borders. Blurry text usually means the phone was too far away or focused on the table; move closer and tap the card on screen to focus. Finally, make sure the card is fully inside the frame with all four corners visible, since a cut-off corner can make a copy unacceptable for verification.</p>
<p>A clear A4 ID page gets asked for again and again: bank accounts, SIM cards, jobs, rentals and government services. Making it yourself, privately and correctly, saves a trip to the photocopy shop every time.</p>`,
faq:[["Can I make an A4 copy of my CNIC or Emirates ID at home?","Yes. Photograph the front and back in good light, add both images to the ID Card to A4 tool, and download a print-ready A4 JPG or PDF. Your card images are processed in your browser and never uploaded."],
["Should I send the ID page as JPG or PDF?","PDF suits offices, email and document portals because the page size stays fixed. JPG suits forms that specifically request an image upload."],
["Is it safe to share an ID card copy online?","Only share it with official portals and trusted receivers. Avoid unknown converter websites, and delete extra copies after submission."]]},
{slug:"emi-calculation-guide-loan-instalments-explained",title:"EMI Calculation Guide: How Loan Instalments Really Work",cat:"Money Guides",mins:7,excerpt:"What EMI means, how banks calculate it, why the first instalments are mostly interest, and how to compare loan offers fairly.",tools:["emi","percentage","discount","currency-converter"],
body:`<p>Car loans, home loans, phone instalments and personal loans are usually sold with one headline number: the monthly EMI. A small monthly payment looks affordable, yet the total cost of the loan can be far higher than expected. Understanding how EMI is calculated helps you compare offers from banks and finance companies, choose a sensible term, and avoid paying far more interest than necessary. This guide explains the idea in plain language, with a worked example.</p>
<h2>What EMI means</h2>
<p>EMI stands for Equated Monthly Instalment. It is the fixed amount you pay each month until the loan is cleared. Every instalment contains two parts: interest charged on the remaining balance, and principal, which reduces the amount you owe. At the start, the balance is large, so interest takes a big share of each payment. As the balance falls, the interest share shrinks and more of the same fixed payment goes toward principal. The payment stays equal; the mixture inside it changes. This is called a reducing-balance loan, and it is the standard method behind most bank EMIs.</p>
<h2>The three numbers that decide your EMI</h2>
<ul>
<li><b>Loan amount (principal).</b> Borrow more, pay more each month. A larger down payment is the simplest way to cut EMI and total interest.</li>
<li><b>Interest rate.</b> Always compare the annual rate, and ask whether it is reducing-balance or flat. A flat rate looks lower but charges interest on the original amount throughout, making it much more expensive than the same reducing rate.</li>
<li><b>Term.</b> A longer term lowers the monthly EMI but increases total interest, sometimes dramatically. A shorter term raises the monthly payment yet finishes the debt sooner and cheaper.</li>
</ul>
<h2>A worked example</h2>
<p>Suppose you borrow 500,000 at 12 percent annual interest for five years, which is 60 monthly payments. The <a href="/tool/emi">Loan / EMI Calculator</a> gives a monthly EMI of about 11,122. Over 60 months you pay roughly 667,333 in total, meaning about 167,333 is interest. Now stretch the same loan to seven years: the EMI falls to about 8,826, which feels easier, but total interest rises to roughly 241,000. The monthly comfort costs about 74,000 extra. Seeing both numbers side by side is exactly why a calculator matters before signing, not after.</p>
<h2>How to compare two loan offers</h2>
<ol>
<li>Use the same loan amount and term for both offers, so the comparison is fair.</li>
<li>Compare the annual reducing-balance rate, then the EMI, then the total repayment.</li>
<li>Add fees: processing charges, insurance, documentation and early-settlement penalties can change which offer is truly cheaper.</li>
<li>Ask whether extra payments are allowed without penalty. Paying a little extra toward principal early saves a surprising amount of interest.</li>
<li>Check the monthly EMI against your real budget, leaving room for rent, bills and emergencies. A loan that only works in a perfect month is a risky loan.</li>
</ol>
<h2>Flat rate versus reducing rate</h2>
<p>This distinction catches many borrowers. With a flat rate, interest is calculated on the original loan amount for the whole term, even though you are repaying principal every month. A 7 percent flat rate can cost more than a 12 percent reducing rate. Whenever a seller quotes a rate, ask one question: flat or reducing? Then enter the figures in the calculator and compare total repayment, which never lies. The <a href="/tool/percentage">Percentage Calculator</a> can also help you sanity-check discounts and down-payment percentages in the same deal.</p>
<h2>Borrow with a plan</h2>
<p>EMI is a tool, not a trap, when the numbers are clear. Borrow for things that hold value or earn income where possible, keep the term as short as your budget safely allows, and build an emergency cushion before adding a fixed monthly obligation. Figures from any calculator are estimates; your bank agreement, fees and exact schedule govern the real payments, so read the contract and confirm the total cost in writing. A few minutes of calculation can save years of unnecessary interest.</p>`,
faq:[["What does EMI stand for?","Equated Monthly Instalment: the fixed monthly payment that repays a loan, containing both interest and principal, with the interest share falling over time."],
["Does a longer loan term save money?","It lowers the monthly EMI but increases total interest, often by a large amount. Compare total repayment, not only the monthly figure."],
["What is the difference between flat and reducing interest rates?","A flat rate charges interest on the original amount for the whole term, while a reducing rate charges interest only on the remaining balance. Reducing is normally much cheaper at the same quoted rate."]]},
{slug:"qr-code-guide-static-codes-wifi-whatsapp-printing",title:"QR Code Guide: Links, Wi-Fi, WhatsApp and Printing Tips",cat:"Tech Guides",mins:6,excerpt:"How QR codes work, why static codes never expire, and how to make reliable codes for shops, menus, Wi-Fi and WhatsApp.",tools:["qr-generator","whatsapp-link","utm-builder","password-generator"],
body:`<p>QR codes are everywhere: shop counters, restaurant menus, payment stands, posters, business cards and packaging. Point a phone camera, and a link, chat, menu or Wi-Fi login opens instantly. Behind that simplicity sits an important choice that many people never hear about: static versus dynamic codes. Understanding it protects you from codes that stop working, demand payment later, or send your customers through a stranger tracking service.</p>
<h2>How a QR code works</h2>
<p>A QR code is a two-dimensional barcode that stores text in a pattern of black and white squares. That text might be a website address, a WhatsApp link, Wi-Fi network details or plain words. When a phone scans it, the phone reads the text and acts on it. Error-correction built into the pattern means a code can still scan with a small scratch, logo or printing imperfection, which is why codes survive on shop windows and delivery boxes.</p>
<h2>Static codes never expire</h2>
<p>A static QR code contains your actual link or text inside the pattern itself. It needs no server, no account and no subscription, so it cannot expire or be switched off. Our <a href="/tool/qr-generator">QR Code Generator</a> creates static codes in your browser. A dynamic code, by contrast, contains a short link to a third-party service that redirects to your real destination. That allows editing and scan statistics, but if the service closes, charges money or deletes your account, every printed code breaks. For menus, posters and packaging you cannot easily reprint, static is the safer default.</p>
<h2>Useful codes you can make today</h2>
<ul>
<li><b>Website or social profile.</b> Put one code on a business card or shop counter instead of asking customers to type a long address.</li>
<li><b>WhatsApp chat.</b> A wa.me link opens a chat with your number and can pre-fill a message such as an order enquiry. Build the link with the <a href="/tool/whatsapp-link">WhatsApp Link Generator</a>, then turn it into a QR code.</li>
<li><b>Wi-Fi login.</b> Guests scan and join your network without you spelling a long password. Ideal for cafes, clinics and homes, though you should still use a strong network password.</li>
<li><b>Plain text.</b> Instructions, a warranty note or an event detail can live inside the code itself with no website at all.</li>
<li><b>Campaign links.</b> Add UTM tags with the <a href="/tool/utm-builder">UTM Link Builder</a> before generating the code, so you can see in analytics how many visitors came from a poster or flyer.</li>
</ul>
<h2>Printing codes that actually scan</h2>
<ol>
<li>Download the largest PNG available and print it big enough: at least 2 by 2 centimetres for close scanning, larger for posters read from a distance.</li>
<li>Keep strong contrast, ideally black on white. Pale colours, gradients and busy backgrounds behind the code reduce reliability.</li>
<li>Leave a quiet margin of white space around the code. Cropping tight to the squares can stop scanners reading it.</li>
<li>Test with a second phone, in real lighting, at the distance customers will stand. Test again after printing, not only on screen.</li>
<li>Add a short human instruction under the code, such as Scan for menu or Scan to chat on WhatsApp, so people know what will happen.</li>
</ol>
<h2>A quick test before you share or print</h2>
<p>Before a code goes on a menu, shop counter or flyer, scan it yourself with a phone that has never opened the link, and check three things: it opens the right page, the page loads well on mobile data, and any phone number or WhatsApp chat starts with the correct country code. If the code points to a menu, price list or form, open that page once as a customer would and confirm it is the current version, not last season's file. Two minutes of testing saves the embarrassment of a printed code that leads nowhere.</p>
<h2>Safety for scanners and owners</h2>
<p>Customers should glance at the destination a code opens, especially for payments, because a sticker placed over a genuine code is a known fraud trick. Shop owners should check displayed codes regularly for tampering. Owners should also avoid putting private information, passwords or personal document links into codes displayed publicly. A QR code is a signpost; make sure it points where you intend, and that it will still point there next year. Static codes, printed clearly and tested properly, do exactly that.</p>`,
faq:[["Do QR codes expire?","Static QR codes do not expire because the link or text is stored inside the pattern. Dynamic codes depend on a third-party redirect service and can stop working if that service changes or charges."],
["Can I make a QR code for WhatsApp or Wi-Fi?","Yes. Generate a WhatsApp chat link or enter Wi-Fi details in the QR generator, download the code, and test it with another phone before printing."],
["What size should a printed QR code be?","At least about 2 by 2 centimetres for close-up scanning, and larger for posters. Keep black-on-white contrast and a white margin, then test the printed result."]]},
{slug:"how-to-compress-a-pdf-for-online-portals",title:"Compress a PDF for Online Portals Without Losing Quality",cat:"Document Guides",mins:6,excerpt:"Portal says your PDF is too large? Learn target sizes, what compression does to text, and how to keep documents readable.",tools:["pdf-compress","photo-to-pdf","pdf-merge","pdf-split"],
body:`<p>Upload limits are the quiet gatekeepers of online applications. A university portal allows 2MB, a job site allows 1MB, and a government form may allow only 200KB per document. Your scanned certificates, however, arrive as a 12MB PDF. Compressing that PDF is necessary, but compressing it carelessly turns text into grey mush. This guide explains how PDF compression works, how to choose a target, and how to verify the result before you submit.</p>
<h2>Why PDFs become so large</h2>
<p>Most oversized PDFs are scanned documents or photo PDFs. Each page is essentially a full-resolution photograph, and several pages add up quickly. A text-based PDF created from a word processor is usually tiny by comparison, because letters are stored as efficient text rather than pictures. Knowing which kind you have predicts how well compression will work: photo-heavy PDFs can often shrink by 80 or 90 percent, while an already-efficient text PDF has little left to give.</p>
<h2>What compression does</h2>
<p>Our <a href="/tool/pdf-compress">Compress PDF</a> tool re-renders each page as an optimised image and rebuilds a smaller PDF aimed at the target size you choose. That approach works well for scans, but it has a trade-off: text that was selectable may become part of an image, so copying words from the compressed file may no longer work. Keep your original PDF safe, and submit the compressed copy only where an upload limit demands it. The tool shows the exact output size, so you can retry with a different target instead of guessing.</p>
<h2>Choosing a target size</h2>
<ul>
<li>Use the largest size the portal allows. If the limit is 2MB, compress toward 2MB, not 200KB.</li>
<li>For multi-page document sets, remember the limit may apply per file or to the whole application. Read the instruction carefully.</li>
<li>Leave a small safety margin below the limit, because portals sometimes measure size slightly differently.</li>
<li>After compressing, zoom into the smallest text, stamps and signatures. If they are not clearly readable, raise the target or improve the original scan.</li>
</ul>
<h2>Better originals compress better</h2>
<p>Compression cannot invent detail that was never captured. A straight, well-lit, sharply focused scan compresses to a smaller, clearer file than a dark tilted photo of the same page. If you are creating the document yourself, photograph pages carefully and build the file with <a href="/tool/photo-to-pdf">Photo to PDF</a>, then compress once at the end. Avoid compressing an already-compressed file again and again; each round removes more detail. Always return to the original and compress from there with a new target.</p>
<h2>Split or merge before compressing</h2>
<p>Sometimes the real problem is structure, not size. If a portal wants each certificate separately, use <a href="/tool/pdf-split">Split PDF</a> to extract the needed pages instead of uploading a huge combined file. If it wants one combined document, arrange everything with <a href="/tool/pdf-merge">Merge PDF</a> first, then compress the final file once. Working in the right order keeps quality high and avoids repeated processing.</p>
<h2>Privacy reminder</h2>
<p>PDFs submitted to portals often contain identity numbers, transcripts, bank statements and signatures. Sending them to an unknown online compressor means trusting that service with your documents. ToolSphere compresses PDFs inside your browser, so the file stays on your device. That privacy, plus a clear target size and a readability check, turns a stressful upload limit into a two-minute task.</p>
<p>Compress once, check the smallest text, keep the original, and submit with confidence. Those four habits solve almost every PDF size problem.</p>
<h2>A note on stamps, signatures and photographs inside PDFs</h2>
<p>Official PDFs often contain the very details reviewers inspect most closely: a university stamp, a bank seal, a signature and a small photograph. These elements suffer first when compression is too aggressive, because fine lines and pale ink disappear before bold printed text does. After compressing, inspect those areas at high zoom on a larger screen if possible. If a stamp looks broken or a signature fades, raise the target size, or rebuild the PDF from sharper page photos and compress again from the new original. A readable seal can be the difference between acceptance and a request to resubmit everything.</p>`,
faq:[["How much can a PDF be compressed?","Scanned and photo-heavy PDFs often shrink by 80 percent or more. Already-efficient text PDFs shrink less. The result depends on the original quality and the target size you choose."],
["Will compressed PDF text still be selectable?","If pages are re-rendered as images, selectable text may be lost. Keep the original file and use the compressed copy for upload where size limits apply."],
["What target size should I choose?","Choose just under the portal limit, the largest size allowed. Then zoom in and confirm the smallest text remains readable."]]},
{slug:"photo-background-white-or-blue-guide",title:"White or Blue Background for Passport and ID Photos?",cat:"Document Guides",mins:6,excerpt:"Which background colour your form really wants, how background changing works, and how to avoid fringes around hair and shoulders.",tools:["background-changer","passport-photo","resize-to-kb","image-cropper"],
body:`<p>Background colour sounds like a small detail, yet it is one of the most common reasons ID and passport photos are rejected. One form demands white, another asks for light blue, and a third simply says plain and light. If your best photo was taken against a cream wall, a curtain or a studio backdrop of the wrong colour, you may not need a new photograph. A background changer can replace a plain backdrop cleanly, provided the original photo cooperates.</p>
<h2>Which colour should you choose?</h2>
<p>White is the most widely accepted background for passports, CNIC-related forms, visas and job applications. Light blue is requested by some employers, schools and specific government forms, traditionally because it separates white clothing and documents from the background. The instruction on your form always decides. If it says white, submit white even if blue looks nicer. If it says plain light background, white is the safest interpretation. When no colour is mentioned, choose white and avoid patterns, gradients and shadows.</p>
<h2>How background changing works</h2>
<p>Our <a href="/tool/background-changer">Photo Background Changer</a> examines the edges of your photo to learn the background colour, then replaces pixels that match it with white, blue or transparency. A tolerance slider controls how aggressively similar colours are replaced. Low tolerance changes only the exact backdrop and is safer for hair and clothing. High tolerance cleans stubborn shadows and uneven walls but can eat into light hair, pale shirts and shiny skin highlights. The craft is finding the lowest tolerance that still gives an even background.</p>
<h2>Photos that work best</h2>
<ul>
<li>A plain wall or sheet behind you, evenly lit, with no furniture, doors or other people.</li>
<li>Clear contrast between background and clothing. A white shirt against a white wall is the hardest case.</li>
<li>Sharp focus on the face, so hair edges are defined rather than fuzzy.</li>
<li>No strong shadow of your head on the wall. Standing a little further from the wall and facing window light helps.</li>
</ul>
<h2>Step by step</h2>
<ol>
<li>Add your photo and choose white, blue or transparent.</li>
<li>Start with a moderate tolerance and inspect the preview, especially around hair, ears and shoulders.</li>
<li>If a halo of the old colour remains, raise tolerance slightly. If hair or clothing starts disappearing, lower it.</li>
<li>Zoom in for a final check. Edges should look natural, not cut out with scissors.</li>
<li>Continue to the <a href="/tool/passport-photo">Passport Photo Maker</a> for exact size, then compress to the portal KB limit if needed.</li>
</ol>
<h2>When to retake instead</h2>
<p>Background changing is not magic. Busy backgrounds with shelves, crowds or patterned curtains rarely clean up convincingly, and heavy beauty filters make edges unnatural. Official photos should also be honest: changing a backdrop colour is normally acceptable preparation, but altering your face, removing moles or reshaping features is not. If the result looks edited at a glance, retake the photo against a plain wall in daylight. Two minutes with a phone beats a rejected application.</p>
<h2>Order of operations</h2>
<p>For a complete form photo, work in this order: background first, then crop to the required size, then compress to the exact KB target. Each step has one job, and checking the preview after each step catches problems early. The finished photo should have an even background, correct dimensions, a clear face and a file size under the limit. That combination passes automated checks and human inspection alike.</p>
<p>Choose the colour the form asks for, use the gentlest tolerance that works, and inspect the edges. Those habits produce ID photos that look like they came from a studio, without leaving home.</p>
<h2>Clothing contrast makes everything easier</h2>
<p>What you wear affects both the photograph and the editing. A mid-tone or dark top separates cleanly from a white or light-blue background, defines your shoulders, and gives the background changer an easy edge to follow. Very pale clothing, shiny fabric and busy patterns near the neckline make edges harder to detect and can look washed out in print. If you know a form photo is coming, choose a plain darker shirt or dupatta arrangement that frames the face without covering it, remove large reflective jewellery near the face, and keep hair away from your eyes. Small wardrobe choices produce a more official result than any slider.</p>`,
faq:[["Should my passport photo background be white or blue?","Follow your form. White is accepted most widely; light blue is used when specifically requested. If the instruction only says plain and light, choose white."],
["Why is there a fringe around my hair after changing the background?","The tolerance may be too low to remove the old colour at the edges, or too high and eating into hair. Adjust the slider in small steps and check the preview zoomed in."],
["Can I change a busy background to white?","Results are best with a plain wall. Busy scenes rarely clean up naturally for official photos, so retaking against a plain background is usually better."]]}
]);

ARTICLES=ARTICLES.concat([
{slug:"compress-image-to-20kb-for-strict-online-forms",title:"How to Compress an Image to 20KB Without Making It Unreadable",cat:"Document Guides",mins:6,excerpt:"Some exam and job portals allow only 20KB for a photo. Here is how to hit that strict limit and still keep your face clear.",tools:["resize-to-kb","image-resizer","passport-photo","image-compressor"],
body:`<p>A 20KB limit feels unfair. A single phone photo can be a hundred times larger, yet some exam boards, recruitment portals and older government forms still ask for a photograph under 20KB, sometimes with a minimum of 10KB as well. The good news is that 20KB is workable when the picture is prepared properly. Most failures happen because people squeeze a huge, busy photo directly, instead of first giving the compressor a small, clean image to work with.</p>
<h2>Why 20KB is harder than 50KB</h2>
<p>At 50KB, a passport-size face can keep fine detail in the eyes and hair. At 20KB, the JPEG format has to discard much more. Background texture, patterned clothing, jewellery sparkle and even a noisy wall all spend bytes that your face needs. That is why two photos of the same person can compress very differently: a plain background and a plain shirt may look sharp at 19KB, while a photo taken in a decorated room turns blocky at the same size. Preparation matters more than the quality slider.</p>
<h2>Prepare the photo before compressing</h2>
<ol>
<li>Start from the original photo, not a screenshot or a WhatsApp forward. Screenshots add borders and compression damage.</li>
<li>Crop tightly to head and shoulders with the <a href="/tool/passport-photo">Passport Photo Maker</a> or <a href="/tool/image-cropper">Image Cropper</a>. Extra room around you is wasted budget.</li>
<li>Use a plain white or light background. If yours is uneven, clean it first with the <a href="/tool/background-changer">Photo Background Changer</a>, then check the edges around hair.</li>
<li>If the form states pixel dimensions, set them in the <a href="/tool/image-resizer">Image Resizer</a> before touching kilobytes. Common requests are around 200×230 or 413×531 pixels, but your form is the authority.</li>
</ol>
<h2>Compress to the top of the allowed range</h2>
<p>Open the <a href="/tool/resize-to-kb">Compress Image to Exact KB</a> tool and choose 20KB, or type the exact limit from your form. If the rule says between 10KB and 20KB, aim for 19KB or just under 20KB, never for 10KB. Using the full allowance keeps the most detail. If the rule says maximum 20KB with no minimum, still stay close to 20KB. Smaller is not better here; it only means more detail was thrown away.</p>
<h2>Check the result the way the portal will</h2>
<p>Download the JPG and open it at the size the form displays, then zoom in once. Your eyes should be distinct, the outline of your face clean, and the background even rather than patchy. Slight softness is normal at 20KB and usually accepted. What causes trouble is a face that looks waxy, heavy square blocks on the cheeks, or a background that has turned grey and blotchy. If you see that, do not compress the same file again. Go back to the original, crop closer, simplify the background, and compress once.</p>
<h2>When the file is still too large or too blurry</h2>
<p>If quality reduction alone cannot reach 20KB, reducing pixel dimensions slightly is the next lever, provided the form does not demand exact dimensions. A modest reduction, for example from 413×531 to about 300×386 pixels, frees a lot of space while keeping the same shape. Avoid shrinking to tiny dimensions and hoping the portal stretches it back; that produces the blurriest result of all. Also save as JPG, not PNG. PNG is excellent for graphics, but for a photograph it is usually far larger than a JPEG of similar appearance.</p>
<h2>Signature files are a separate case</h2>
<p>Many of the same portals ask for a signature under 10KB or 20KB at dimensions such as 140×60 pixels. A signature is mostly white space, so it compresses easily if the strokes are bold and the background is truly white. Prepare it with the <a href="/tool/signature-resize">Signature Resizer</a> and read our <a href="/article/how-to-resize-a-signature-for-online-forms">signature size guide</a> before uploading. Keeping photo and signature preparation separate avoids mixing up their very different rules.</p>
<h2>A short checklist before you submit</h2>
<ul>
<li>Format is JPG or JPEG, as the form requires.</li>
<li>File size is under the maximum and above any minimum.</li>
<li>Pixel dimensions match the instruction, if dimensions were given.</li>
<li>Face is clear, recent and not covered by shadows, caps or filters.</li>
<li>You kept the untouched original for the next application.</li>
</ul>
<p>Twenty kilobytes is strict, but it is not a lottery. A clean crop, a plain background, correct dimensions and one careful compression pass will pass most portals. For the more common 50KB limit, our <a href="/article/compress-image-to-50kb-for-nadra-and-online-forms">50KB photo guide</a> covers the same method with more breathing room.</p>`,
faq:[["Can a photo under 20KB still look clear?","Yes, if it is cropped to head and shoulders with a plain background. Detail is limited, but eyes and facial outline should remain clear enough for identification."],
["Should I compress to 10KB if the limit is 20KB?","No. Use close to the full allowance, around 19KB, to keep the most detail. Compressing smaller than required only makes the photo worse."],
["Why did my 20KB photo turn blocky?","Usually the original was large, busy or already compressed. Start again from the original, crop closer, simplify the background and compress once."]]},
{slug:"how-to-merge-pdf-files-in-the-right-order",title:"How to Merge PDF Files in the Right Order for Applications",cat:"Document Guides",mins:6,excerpt:"Certificates, transcripts and ID copies often must arrive as one PDF. Learn how to order, merge and check the file before you send it.",tools:["pdf-merge","pdf-split","pdf-compress","photo-to-pdf"],
body:`<p>Admissions offices, employers and visa portals love a single PDF. Instead of five loose attachments, they want one file: application form first, identity copy next, then certificates in a sensible order. Merging PDFs is easy; merging them in the order the receiver expects, with no missing or duplicated pages, is the part worth doing carefully. A tidy file also makes a quiet good impression on the person who opens it.</p>
<h2>Decide the order before you merge</h2>
<p>Read the instruction on the portal or email first. If it lists documents in a sequence, follow that sequence exactly. If it does not, use the order a reader would naturally want: covering form or letter, identity document, most recent qualification, earlier qualifications, then supporting letters. For a job application that might mean CV, CNIC or Emirates ID copy, degree, transcript and experience letters. Writing the order down, even in a phone note, prevents the common mistake of merging in whatever order the files happen to sit in your downloads folder.</p>
<h2>Prepare each file</h2>
<ul>
<li>Open every PDF once. Check it is the right document, the pages face the right way, and nothing is cut off.</li>
<li>Rename files with numbers, such as 01-form, 02-id, 03-degree. Numbered names sort themselves and make reordering simple.</li>
<li>If a document is still a photo, convert it first with <a href="/tool/photo-to-pdf">Photo to PDF</a>, one document per PDF, so you can place it precisely.</li>
<li>Remove blank pages and duplicate scans. If a PDF contains extra pages you do not need, extract only the required ones with <a href="/tool/pdf-split">Split PDF</a> before merging.</li>
</ul>
<h2>Merge step by step</h2>
<ol>
<li>Open the <a href="/tool/pdf-merge">Merge PDF</a> tool and add your files. Everything runs in your browser, so identity documents are not uploaded to a server.</li>
<li>Check the page count shown for each file against what you expect. A degree that should be one page but shows three probably includes a blank scan.</li>
<li>Reorder with the arrow buttons until the sequence matches your list.</li>
<li>Merge and download. Give the result a clear name with your own name and purpose, for example Ahmed-Khan-Admission-Documents.pdf.</li>
</ol>
<h2>Check the finished file page by page</h2>
<p>This two-minute check catches most problems. Open the merged PDF and scroll through every page. Confirm the order, confirm each page is upright and readable, and confirm the total page count equals the sum of the parts. Zoom in on the smallest text, usually a transcript or a stamp. If a page is blurry in the merged file, it was blurry before merging; merging does not reduce quality, so replace that source file with a better scan rather than merging again and hoping.</p>
<h2>When the merged file is too large</h2>
<p>Portals often cap uploads at 1MB, 2MB or 5MB, and a bundle of scanned certificates can exceed that easily. First remove anything unnecessary, then use <a href="/tool/pdf-compress">Compress PDF</a> toward the portal limit, aiming just under it rather than far below. After compressing, inspect stamps, signatures and small print again. Our <a href="/article/how-to-compress-a-pdf-for-online-portals">PDF compression guide</a> explains how to keep text readable while shrinking the file. If the limit is extremely small, splitting the bundle is sometimes allowed, but only do that when the portal offers more than one upload slot.</p>
<h2>Privacy habits worth keeping</h2>
<p>Merged application files contain exactly the documents identity thieves want: ID copies, dates of birth, addresses and signatures. Prefer tools that work locally in the browser, avoid sending the bundle to random WhatsApp numbers, and delete temporary copies from shared computers. Keep one master copy in your own folder with a clear name; the next application will ask for almost the same bundle, and rebuilding it from scratch wastes an evening.</p>
<h2>Common mistakes</h2>
<ul>
<li>Merging in alphabetical order by accident because files were named scan1, scan2, scan10.</li>
<li>Including both sides of an ID card as separate rotated pages instead of one clean page; our <a href="/article/id-card-front-and-back-on-a4-guide">ID card A4 guide</a> fixes that.</li>
<li>Sending a file named merged.pdf or document-final-final.pdf, which looks careless.</li>
<li>Never opening the result, so a missing transcript is discovered by the admissions office instead of by you.</li>
</ul>
<p>Order first, prepare each file, merge once, then read the result like the receiver. That routine turns a pile of scans into a professional application bundle in a few minutes.</p>`,
faq:[["Does merging PDFs reduce quality?","No. Merging combines pages without re-compressing them, so quality stays as it was in each source file. Blurry pages were blurry before merging."],
["What order should application documents follow?","Follow the portal instruction if given. Otherwise: form or CV, identity copy, latest qualification, earlier qualifications, then supporting letters."],
["Is it safe to merge ID documents online?","Use a tool that processes files in your browser without uploading, such as ToolSphere Merge PDF, and avoid sending identity bundles to unknown contacts."]]},
{slug:"uae-vat-5-percent-calculation-guide",title:"UAE VAT Calculation Guide: Adding and Removing 5% VAT",cat:"Money Guides",mins:6,excerpt:"Adding 5% VAT is easy; removing it from a VAT-inclusive price is where mistakes happen. Worked examples for invoices and shop prices.",tools:["gst-vat","invoice-generator","percentage","currency-converter"],
body:`<p>Value Added Tax in the UAE is 5%, and almost every shop price, restaurant bill and invoice you see already includes it. That single fact causes most VAT mistakes. Adding VAT to a price that excludes it is straightforward. Working backwards from a price that includes it needs division, not subtraction of 5%, and the difference is real money on larger invoices.</p>
<h2>The two directions of VAT calculation</h2>
<p>There are only two questions. First: I have a price before VAT, what will the customer pay? Multiply by 1.05. Second: I have a price including VAT, how much of it is tax? Divide by 1.05 to get the price before VAT, then subtract. The <a href="/tool/gst-vat">GST / VAT Calculator</a> handles both directions, but understanding the arithmetic helps you spot errors on bills and quotations.</p>
<h2>Adding VAT: a worked example</h2>
<p>Suppose a laptop service is quoted at AED 400 plus VAT. VAT is 5% of 400, which is AED 20. The customer pays AED 420. In one step: 400 × 1.05 = 420. For a product priced at AED 1,250 before VAT, tax is AED 62.50 and the total is AED 1,312.50. This direction is used in business quotations and tax invoices, where the price before tax, the VAT amount and the total are shown as separate lines.</p>
<h2>Removing VAT: where people go wrong</h2>
<p>Now take a shelf price of AED 420 including VAT. Many people subtract 5% of 420, getting AED 21, and conclude the pre-VAT price was AED 399. That is wrong. The correct method is 420 ÷ 1.05 = AED 400, so the VAT inside the price is AED 20. The error happens because 5% was added to 400, not to 420. On a small bill the difference is one dirham; on a AED 105,000 invoice, subtracting 5% instead of dividing overstates VAT by AED 250. Accountants notice that.</p>
<h2>A quick table to sanity-check bills</h2>
<table>
<tr><th>Price incl. VAT</th><th>Price before VAT</th><th>VAT inside</th></tr>
<tr><td>AED 105</td><td>AED 100</td><td>AED 5</td></tr>
<tr><td>AED 210</td><td>AED 200</td><td>AED 10</td></tr>
<tr><td>AED 525</td><td>AED 500</td><td>AED 25</td></tr>
<tr><td>AED 1,050</td><td>AED 1,000</td><td>AED 50</td></tr>
</table>
<p>Notice the pattern: in a VAT-inclusive price, the tax portion is one twenty-first of the total. Dividing the total by 21 gives the VAT amount directly. For AED 420, 420 ÷ 21 = AED 20. It is a handy mental check when a receipt looks suspicious.</p>
<h2>VAT on invoices for small businesses</h2>
<p>If you run a small shop, repair service or online store, decide clearly whether your quoted prices include VAT and say so in writing. Mixing the two across quotations creates disputes at payment time. A proper tax invoice normally shows your business name, Tax Registration Number if you are registered, the date, a description of goods or services, the amount before VAT, the VAT amount and the total. The <a href="/tool/invoice-generator">Invoice Generator</a> can lay this out cleanly; our <a href="/article/how-to-make-a-professional-invoice-guide">invoice guide</a> covers what each line should contain. Whether you must register for VAT depends on your turnover and current Federal Tax Authority rules, so confirm your position rather than copying another business.</p>
<h2>Discounts and VAT together</h2>
<p>When a discount applies, VAT is normally calculated on the discounted price, not the original. A AED 1,000 item with 10% off becomes AED 900 before VAT, then AED 945 including VAT. Applying VAT first and discounting afterwards gives the same total in this simple case, but invoices should show the steps in the order your accounting follows. The <a href="/tool/discount">Discount Calculator</a> and the VAT calculator together make checking a promotion quick. Our <a href="/article/emi-calculation-guide-loan-instalments-explained">EMI guide</a> is useful when a VAT-inclusive total is then paid in instalments.</p>
<h2>Rounding</h2>
<p>VAT amounts are rounded to the nearest fils, two decimal places. On invoices with many lines, rounding each line separately can differ by a few fils from rounding the total. Pick one method and stay consistent, and make sure the printed lines add up to the printed total. Customers forgive a fils; they do not forgive totals that do not match the lines above them.</p>
<p>Remember the pair of formulas and VAT stops being confusing: multiply by 1.05 to add it, divide by 1.05 to remove it. Everything else is presentation.</p>`,
faq:[["How do I remove 5% VAT from a price?","Divide the VAT-inclusive price by 1.05 to get the price before VAT. The difference is the VAT amount. Do not simply subtract 5% of the total."],
["What is the VAT inside AED 105?","AED 5. The price before VAT is AED 100, because 100 multiplied by 1.05 equals 105."],
["Is VAT calculated before or after a discount?","Normally on the discounted price. Apply the discount first, then calculate 5% VAT on the reduced amount."]]},
{slug:"bmi-guide-what-your-number-means",title:"BMI Guide: What Your Body Mass Index Number Actually Means",cat:"Health Guides",mins:6,excerpt:"BMI is a quick screening number, not a verdict on your health. How it is calculated, the standard ranges, and when it misleads.",tools:["bmi","percentage","age-calculator","unit-converter"],
body:`<p>Body Mass Index, or BMI, appears on medical forms, gym assessments, insurance paperwork and school health checks. It is one number that compares your weight with your height, and it is useful precisely because it is simple. It is also widely misunderstood. BMI can flag that a closer look is worthwhile; it cannot, by itself, tell you how healthy you are.</p>
<h2>How BMI is calculated</h2>
<p>The formula is weight in kilograms divided by height in metres squared. A person who weighs 70 kg and stands 1.70 m tall has a BMI of 70 ÷ (1.70 × 1.70) = 70 ÷ 2.89, which is about 24.2. If you know your height in feet and inches or your weight in pounds, convert first with the <a href="/tool/unit-converter">Unit Converter</a>, or simply use the <a href="/tool/bmi">BMI Calculator</a>, which accepts the units most people actually know. Small measurement errors matter: guessing your height 3 cm taller than reality can move the result by a full point.</p>
<h2>The standard adult ranges</h2>
<table>
<tr><th>BMI</th><th>Category for adults</th></tr>
<tr><td>Below 18.5</td><td>Underweight</td></tr>
<tr><td>18.5 to 24.9</td><td>Healthy range</td></tr>
<tr><td>25.0 to 29.9</td><td>Overweight</td></tr>
<tr><td>30.0 and above</td><td>Obesity range</td></tr>
</table>
<p>These bands are screening categories used around the world for adults. Some health authorities apply lower cut-offs for South Asian populations, because health risks such as diabetes can rise at lower BMI values. If a doctor in Pakistan, India or the UAE mentions a different threshold, that local guidance is the one to follow. Children and teenagers are assessed differently again, using age and sex percentiles rather than these adult bands.</p>
<h2>What BMI cannot see</h2>
<p>BMI treats all weight alike. It cannot distinguish muscle from fat, so a trained athlete with heavy muscle may score in the overweight band while carrying very little body fat. It also says nothing about where weight sits. Fat carried around the waist is linked with higher risk than weight carried on the hips, which is why doctors often measure waist circumference alongside BMI. Age matters too: an older adult may be advised to keep a little reserve weight, while the same number in a young adult prompts different advice. Pregnancy, of course, makes the standard calculation meaningless.</p>
<h2>Using the number sensibly</h2>
<ul>
<li>Measure height barefoot, standing straight against a wall, and weigh yourself at a consistent time of day.</li>
<li>Look at the trend over months, not daily wobbles from water, meals and clothing.</li>
<li>Pair BMI with waist measurement, blood pressure, blood sugar and how you actually feel and function.</li>
<li>If your BMI sits outside the healthy band, treat it as a reason to talk to a qualified doctor, not as a diagnosis or a reason to crash-diet.</li>
</ul>
<h2>Healthy weight range for your height</h2>
<p>Many people find a weight range easier to use than a BMI number. For a height of 1.70 m, the healthy BMI band corresponds to roughly 53.5 kg to 72 kg. That is a wide range, and where you feel strong and well inside it depends on build, muscle and age. The calculator shows this range for your height. Chasing the very bottom of the range is not automatically healthier; steady habits, regular movement, sleep and balanced meals matter more than landing on a particular decimal.</p>
<h2>Forms, jobs and insurance</h2>
<p>Some employers, armed forces, airlines and insurers record BMI as part of a medical. If a form asks for it, calculate honestly from measured height and weight rather than memory. Our <a href="/article/age-calculation-for-forms-cut-off-dates">age calculation guide</a> helps with the other number forms love to check. If a result surprises you, re-measure before worrying; an old height copied from a school record is a common source of error.</p>
<p>Think of BMI as a smoke alarm, not a fire report. It is cheap, quick and worth listening to, and then real assessment begins with a professional who can see the whole picture. This article is general information, not medical advice.</p>`,
faq:[["What is a healthy BMI for adults?","The standard healthy range is 18.5 to 24.9. Some authorities use lower cut-offs for South Asian adults, so follow your doctor guidance where it differs."],
["Can BMI be wrong for muscular people?","Yes. BMI cannot tell muscle from fat, so athletes may score high despite low body fat. Waist measurement and medical assessment give a fuller picture."],
["How often should I check my BMI?","Occasionally, using measured height and weight, and watch the trend over months. Daily changes mostly reflect water and meals, not real change."]]}
,
{slug:"age-calculation-for-forms-cut-off-dates",title:"Age Calculation for Forms: Cut-Off Dates, Years, Months and Days",cat:"Document Guides",mins:6,excerpt:"Job and admission forms rarely ask your age today. They ask your age on a cut-off date. How to calculate it exactly and avoid rejection.",tools:["age-calculator","date-difference","percentage","bmi"],
body:`<p>Age looks like the easiest box on any form, yet it quietly rejects applications every admission and recruitment season. The trap is the cut-off date. A form rarely wants your age today; it wants your age on a stated date, such as 31 December, the closing date of the advertisement, or the first day of the academic year. Answering with today's age can move you across an eligibility line in either direction.</p>
<h2>Read the exact wording</h2>
<p>Look for phrases such as age as on, age calculated on, or must not exceed 30 years on the closing date. That date, not your birthday and not the day you fill the form, is the reference point. Some rules also grant age relaxation for government employees, women, minorities or specific regions, and relaxation usually applies to the upper limit only. Note the minimum age, the maximum age, the cut-off date and any relaxation that applies to you before calculating anything.</p>
<h2>How exact age is counted</h2>
<p>Exact age is expressed as completed years, then completed months, then days. Suppose you were born on 15 March 2000 and the cut-off date is 31 December 2026. You turned 26 on 15 March 2026. From 15 March to 15 December is nine completed months, and from 15 December to 31 December is 16 days. Your age on the cut-off date is 26 years, 9 months and 16 days. The <a href="/tool/age-calculator">Age Calculator</a> does this arithmetic instantly when you enter your date of birth and the cut-off date; the <a href="/tool/date-difference">Date Difference Calculator</a> is handy for checking gaps between two events.</p>
<h2>The birthday boundary</h2>
<p>Eligibility often turns on a single day. If the rule says maximum 30 years on 1 January and you turn 31 on 2 January, you are still 30 on the cut-off date and eligible. If you turned 31 on 31 December, you are over. This is why guessing from the current year, subtracting birth year from this year, is dangerous: it ignores whether your birthday has occurred yet. Always calculate against the stated date, and if you are within a few days of a limit, calculate twice and keep a screenshot or note of the result.</p>
<h2>Which date of birth counts</h2>
<p>Use the date of birth on your official record: CNIC or B-Form in Pakistan, Aadhaar or school certificate in India, passport or Emirates ID in the UAE. If documents disagree, the form usually follows a stated hierarchy, often the matriculation certificate or national identity record. Correcting a date of birth is a formal process with the issuing authority; never simply write a different date on one form, because mismatched records cause bigger problems later at verification, appointment or visa stages.</p>
<h2>Common situations</h2>
<ul>
<li><strong>School admission:</strong> minimum age is often counted on 31 March or 1 April of the admission year. A child a few weeks short may have to wait a year.</li>
<li><strong>Government jobs:</strong> upper age limits with relaxation categories are counted on the closing date of the advertisement.</li>
<li><strong>Sports and competitions:</strong> age groups may use 1 January of the competition year, so two children in the same class can fall into different groups.</li>
<li><strong>Retirement and pensions:</strong> service length and age both matter; exact dates decide the month benefits begin.</li>
</ul>
<h2>A careful routine</h2>
<ol>
<li>Copy the cut-off date and age limits from the advertisement or prospectus.</li>
<li>Enter your official date of birth and that cut-off date into the age calculator.</li>
<li>Compare completed years first, then months and days if you are near a boundary.</li>
<li>Apply any relaxation you genuinely qualify for, and keep proof of that category ready.</li>
<li>Write the age on the form exactly as calculated, in the format requested.</li>
</ol>
<p>If a form also asks for a photograph and signature with strict size limits, prepare those with our <a href="/article/photo-resize-for-online-applications-pakistan-india">photo resize guide for online applications</a> and the <a href="/tool/resize-to-kb">exact-KB compressor</a>. Age, photo and signature are the three small boxes that decide whether the rest of your application is even read.</p>
<p>Exact age is simple arithmetic with high stakes. Use the cut-off date, use your official date of birth, and let the calculator handle months and days. Two careful minutes here protect months of preparation.</p>`,
faq:[["How is age calculated on a cut-off date?","Count completed years from your date of birth to the cut-off date, then completed months, then remaining days. An age calculator with both dates gives the exact result."],
["I turn 31 one day after the cut-off date. Am I eligible if the limit is 30?","On the cut-off date you are still 30, so under the usual wording you are eligible. Always confirm the exact rule in the advertisement."],
["Which date of birth should I write if documents differ?","Use the official record the form specifies, commonly the identity card or matriculation certificate, and get records corrected through the issuing authority rather than writing different dates."]]},
{slug:"strong-password-guide-protect-your-accounts",title:"Strong Password Guide: Protect Email, Banking and Social Accounts",cat:"Tech Guides",mins:6,excerpt:"Most account takeovers start with a reused or guessable password. How to create strong, memorable passwords and store them safely.",tools:["password-generator","hash-generator","uuid-generator","qr-generator"],
body:`<p>Your email account is the master key to your digital life. Whoever controls it can reset your bank, social media, shopping and government portal passwords. Yet many people protect that master key with a birth year, a child's name or the same password used on a dozen websites. When any one of those websites leaks, attackers try the same password everywhere else. This guide shows how to build passwords that resist guessing and leaks, without needing a memory like a computer.</p>
<h2>Length beats cleverness</h2>
<p>A short password full of symbols, such as P@ss1!, falls quickly to automated guessing because it is short and predictable. A long phrase is far stronger. Four or five unrelated words joined together, for example river-lantern-brick-velvet, create a password that is long, hard to guess and surprisingly easy to type. Add a number or symbol if a site demands one. Aim for at least 14 characters for important accounts, and longer where the site allows it. The <a href="/tool/password-generator">Password Generator</a> can create random passwords of any length in your browser; nothing you generate is sent anywhere.</p>
<h2>One account, one password</h2>
<p>Reuse is the biggest risk. If your shopping site password leaks and it matches your email password, the leak becomes a takeover. Every important account needs its own password, especially email, banking, mobile wallet, Facebook, WhatsApp-linked accounts and government portals. This sounds impossible to remember, which is exactly why password managers exist.</p>
<h2>Use a password manager</h2>
<p>A password manager stores all your passwords in an encrypted vault unlocked by one strong master password. You remember one long phrase; the manager remembers the rest and fills them in. Choose a reputable manager, set a master password you have never used elsewhere, and write the recovery information on paper kept somewhere safe at home, not in a phone photo. If a manager feels like a big step, start by securing email and banking with unique long passwords, then migrate other accounts gradually.</p>
<h2>Turn on two-step verification</h2>
<p>Two-step verification, also called two-factor authentication, means a stolen password alone is not enough; the attacker also needs a code from your phone or authenticator app. Turn it on for email first, then banking, social media and shopping accounts. Prefer an authenticator app over SMS where offered, because SIM-swap fraud can intercept text messages. Never share a one-time code with anyone who calls or messages asking for it. Banks and genuine support teams do not ask for these codes; anyone who does is trying to rob you.</p>
<h2>Spotting the traps</h2>
<ul>
<li>Messages claiming your account will close unless you log in through a link. Go to the official app or website yourself instead of tapping the link.</li>
<li>Free gift, lottery and job offers that ask for a small fee or your password.</li>
<li>Login pages that look right but sit on a strange web address. Check the address letter by letter.</li>
<li>Anyone asking you to install a remote-access app to fix a bank problem. Hang up.</li>
</ul>
<h2>What to do after a leak or scare</h2>
<p>If a service announces a data leak, or you notice password-reset emails you did not request, change that account password immediately, then change any account that shared it. Check the account's active sessions and sign out unknown devices. Review recovery email addresses and phone numbers to be sure they are still yours. The <a href="/tool/hash-generator">Hash Generator</a> is a developer tool and not a way to store passwords; never paste a real password into random websites to test it. A password is only safe when it is unique, long and known only to you and your manager.</p>
<h2>A weekend security checklist</h2>
<ol>
<li>Email: unique long password plus two-step verification.</li>
<li>Banking and wallets: unique passwords, app lock, transaction alerts on.</li>
<li>Social media: unique passwords and login alerts on.</li>
<li>Old accounts you no longer use: delete them or secure them, because forgotten accounts still hold your data.</li>
<li>Recovery details: confirm the phone number and backup email on every important account are current.</li>
</ol>
<p>Security is mostly habits, not software. Long unique passwords, a manager to remember them, and two-step verification stop the overwhelming majority of account takeovers. Start with email today; it protects everything else. For safer sharing of links and contact details, our <a href="/article/qr-code-guide-static-codes-wifi-whatsapp-printing">QR code guide</a> explains what a code can and cannot reveal.</p>`,
faq:[["What makes a password strong?","Length and uniqueness. A long phrase of unrelated words, at least 14 characters, used on only one account, resists guessing far better than a short symbol-heavy password."],
["Is it safe to use an online password generator?","Use one that runs in your browser without sending data, such as ToolSphere Password Generator, and store the result in a password manager rather than a screenshot."],
["Should I share a one-time code with bank staff?","Never. Genuine banks do not ask for one-time codes. Anyone requesting one is attempting fraud, whatever name or number they display."]]},
{slug:"marla-kanal-square-feet-conversion-guide",title:"Marla, Kanal and Square Feet: Pakistan Plot Size Conversion Guide",cat:"Money Guides",mins:6,excerpt:"One kanal is 20 marla, but a marla is not the same everywhere. How to convert plot sizes and check what a seller is really offering.",tools:["unit-converter","percentage","currency-converter","emi"],
body:`<p>Property advertisements in Pakistan speak a language of marla and kanal, while documents, maps and calculators often speak square feet and square yards. Converting between them sounds simple, and mostly it is, with one trap: the size of a marla depends on local practice. Knowing which marla a seller means can change the real area of a plot by a noticeable margin, and with land prices, a small percentage is serious money.</p>
<h2>The standard relationship</h2>
<p>The fixed part is simple: one kanal equals 20 marla, everywhere. The variable part is the marla itself. In most modern housing schemes and city plots, one marla is taken as 225 square feet, which is 25 square yards. Under that standard, one kanal is 4,500 square feet, or 500 square yards. In some older areas and revenue records, a marla may be 272.25 square feet, based on a karam of 5.5 feet, making one kanal 5,445 square feet. Both conventions exist, which is why the same 10 marla description can mean 2,250 or about 2,722 square feet.</p>
<h2>Quick conversion table at 225 square feet per marla</h2>
<table>
<tr><th>Plot size</th><th>Square feet</th><th>Square yards</th><th>Common dimensions</th></tr>
<tr><td>3 marla</td><td>675</td><td>75</td><td>15 × 45 ft</td></tr>
<tr><td>5 marla</td><td>1,125</td><td>125</td><td>25 × 45 ft</td></tr>
<tr><td>7 marla</td><td>1,575</td><td>175</td><td>30 × 52.5 ft</td></tr>
<tr><td>10 marla</td><td>2,250</td><td>250</td><td>35 × 65 ft approx.</td></tr>
<tr><td>1 kanal (20 marla)</td><td>4,500</td><td>500</td><td>50 × 90 ft</td></tr>
</table>
<p>Dimensions vary by scheme; a 5 marla plot might be 25×45 in one society and a different rectangle elsewhere. Area is what you are buying, but shape decides what you can build. A narrow, deep plot and a square plot of equal area produce very different houses, parking and ventilation.</p>
<h2>How to convert any size</h2>
<p>Multiply marla by the square feet per marla being used. At the modern standard, 8 marla is 8 × 225 = 1,800 square feet. To go the other way, divide square feet by 225. A plot of 2,700 square feet is 12 marla at that standard. For square yards, remember one square yard is 9 square feet, so divide square feet by 9. The <a href="/tool/unit-converter">Unit Converter</a> includes marla and kanal alongside metres and acres, which removes arithmetic slips when comparing listings.</p>
<h2>Questions to ask a seller</h2>
<ul>
<li>Which marla standard applies here, 225 or 272.25 square feet?</li>
<li>What are the exact front and depth dimensions in feet?</li>
<li>Does the stated area match the registry, allotment letter or society map?</li>
<li>Is any part of the plot cut by a road, drain or corner rounding?</li>
<li>What is the price per marla, and does it match the total being quoted?</li>
</ul>
<p>Price per marla is the fairest way to compare plots in the same area. Divide the total price by the number of marla. Two plots both advertised at the same total can differ sharply once size and standard are accounted for. Use the <a href="/tool/percentage">Percentage Calculator</a> to compare how much more one option costs than another, and if you are financing construction, our <a href="/article/emi-calculation-guide-loan-instalments-explained">EMI guide</a> explains instalment maths.</p>
<h2>Acres and larger land</h2>
<p>For agricultural land, the acre is common. One acre is 43,560 square feet. At 225 square feet per marla that is about 193.6 marla, while under the 272.25 standard one acre is exactly 160 marla, or 8 kanal, which is why the older standard survives in revenue records. When a deal mixes acres, kanal and marla, convert everything into square feet first, agree the total, and only then talk price. Writing the agreed standard into the agreement prevents a later dispute about what was sold.</p>
<h2>Measure before you commit</h2>
<p>Paper sizes and ground reality occasionally disagree. Before final payment, have the plot measured, confirm boundaries with neighbours or the society office, and verify ownership documents through proper legal channels. A conversion guide helps you understand an offer; it does not replace a lawyer, a survey or a visit to the site at different times of day.</p>
<p>Remember the chain: 20 marla make a kanal, a modern marla is usually 225 square feet, and the local standard must always be confirmed. With those three facts and a converter, plot advertisements stop being a foreign language.</p>`,
faq:[["How many square feet are in one marla?","In most modern housing schemes, 225 square feet. Some older revenue records use 272.25 square feet, so always confirm which standard a seller is using."],
["How many marla are in one kanal?","Twenty marla make one kanal. At 225 square feet per marla, one kanal is 4,500 square feet or 500 square yards."],
["How do I compare two plot prices fairly?","Convert both to the same standard, then divide total price by marla to get price per marla. Also compare shape and dimensions, not area alone."]]},
{slug:"how-to-make-a-professional-invoice-guide",title:"How to Make a Professional Invoice: A Small Business Guide",cat:"Money Guides",mins:6,excerpt:"A clear invoice gets paid faster and looks trustworthy. What every invoice must show, numbering, tax lines and payment terms explained.",tools:["invoice-generator","gst-vat","percentage","photo-to-pdf"],
body:`<p>For a freelancer, repair shop, trader or small online seller, the invoice is often the most formal document a customer ever sees from you. A clear, complete invoice builds trust, prevents arguments about what was agreed, and gets paid faster than a screenshot of a chat. The structure is not complicated; it is a short list of facts presented in a predictable order.</p>
<h2>What every invoice should show</h2>
<ul>
<li><strong>Your business name and contact details</strong>, including phone, email and address if you use one publicly.</li>
<li><strong>Customer name</strong> and, for businesses, their company name and address.</li>
<li><strong>Invoice number</strong>, unique and sequential, such as INV-2026-014.</li>
<li><strong>Invoice date</strong> and the payment due date.</li>
<li><strong>Item lines</strong>: description, quantity, unit price and line total for each product or service.</li>
<li><strong>Subtotal, discount, tax and grand total</strong>, each on its own line.</li>
<li><strong>Payment instructions</strong>: bank account, wallet or cash terms, written exactly as the customer must enter them.</li>
</ul>
<p>The <a href="/tool/invoice-generator">Invoice Generator</a> lays these elements out for you in the browser, so a professional invoice takes minutes even from a phone.</p>
<h2>Numbering that keeps your records straight</h2>
<p>Give every invoice a number and never reuse one, even for a cancelled sale; mark it cancelled instead. A simple sequence with the year, such as 2026-001, 2026-002, makes monthly totals and tax records easy to follow. Keep a copy of every invoice you issue, in one folder, backed up. When a customer queries a payment months later, the invoice copy ends the discussion in one message.</p>
<h2>Descriptions customers cannot misunderstand</h2>
<p>Write what was actually supplied: laptop screen replacement, model and size, rather than repair work. Include quantities and units, such as 3 pieces, 2 hours or 1 month of service. Vague lines invite the reply that the price was for something else. If a warranty or delivery term was promised, one short line on the invoice records it while memories are fresh.</p>
<h2>Discounts and tax lines</h2>
<p>Show discounts as their own line so the customer sees the saving and your records show the real selling price. Tax must be equally explicit. In the UAE, a VAT-registered business shows the amount before VAT, the 5% VAT amount and the total; our <a href="/article/uae-vat-5-percent-calculation-guide">UAE VAT guide</a> explains the arithmetic, and the <a href="/tool/gst-vat">GST / VAT Calculator</a> checks the figures. In Pakistan, sales tax treatment depends on your registration and sector. The rule that matters everywhere is consistency: the lines must add up to the total, to the last paisa or fils.</p>
<h2>Payment terms that get you paid</h2>
<p>State when payment is due: on delivery, within 7 days, or within 30 days for trusted business customers. State how: bank transfer, JazzCash, Easypaisa, card or cash. For large orders, many small businesses take an advance and invoice the balance on delivery; write both stages on the invoice so the remaining amount is never in doubt. A polite reminder a day before the due date, with the invoice attached again, collects more money than an angry message a month later.</p>
<h2>Send it as a PDF</h2>
<p>A PDF looks the same on every phone and cannot be accidentally edited. If your invoice starts as an image or a printed page, <a href="/tool/photo-to-pdf">Photo to PDF</a> converts it cleanly. Name the file with the invoice number and customer name. Keep the message that carries it short: greeting, invoice number, amount, due date and thanks. Professionalism is mostly clarity repeated every time.</p>
<h2>Common invoice mistakes</h2>
<ul>
<li>No invoice number, making payments impossible to match.</li>
<li>Totals that do not equal the sum of the lines.</li>
<li>Payment details with a typo, sending money to the wrong account.</li>
<li>Mixing personal and business accounts so records become a puzzle at tax time.</li>
<li>Waiting weeks to invoice, when the customer has forgotten the work.</li>
</ul>
<p>An invoice is a promise in writing: this is what you received, this is what it costs, this is how and when to pay. Write those three things clearly, number every invoice, and your small business will look as organised as a large one.</p>`,
faq:[["What must a professional invoice include?","Business and customer details, a unique invoice number, dates, item lines with quantities and prices, subtotal, discount, tax, grand total and clear payment instructions."],
["Should invoice numbers be sequential?","Yes. Sequential numbers keep records auditable. Never reuse a number; mark cancelled invoices as cancelled and keep a copy."],
["How should I send an invoice to a customer?","As a PDF with a clear file name, accompanied by a short message stating the invoice number, amount and due date."]]}
,
{slug:"ocr-guide-image-to-text-accuracy-tips",title:"OCR Guide: Turn Photos of Text Into Editable Text Accurately",cat:"Tech Guides",mins:6,excerpt:"Photograph a page, get editable text. How OCR works, why results vary, and the habits that make recognition nearly perfect.",tools:["ocr","word-counter","text-to-pdf","photo-to-pdf"],
body:`<p>Optical Character Recognition, or OCR, turns a photograph of printed text into words you can copy, edit and search. It rescues notes from a whiteboard, converts a printed notice into a message you can forward, and saves retyping pages of a book or document. Modern OCR is remarkably good, but its accuracy still depends heavily on the photograph you feed it. A clean image can come back almost perfect; a tilted, shadowed one returns a puzzle.</p>
<h2>How OCR actually works</h2>
<p>The software first finds regions that look like text, separates lines and characters, then matches each shape against known letters, using the surrounding words to resolve doubtful characters. That last step is why ordinary sentences recognise better than random codes: the system expects real words. It also explains classic errors, such as the letter O and zero swapping places in a reference number, or rn being read as m. Numbers, codes and names always deserve a human check.</p>
<h2>Photograph for the machine, not for memory</h2>
<ol>
<li>Fill the frame with the page. Small text in a wide photo gives the software few pixels per letter.</li>
<li>Hold the phone parallel to the page so lines stay straight and evenly sized.</li>
<li>Use bright, even light. Shadows across a paragraph and flash glare on glossy paper destroy characters.</li>
<li>Keep the page flat. Curved book spines bend lines and merge words near the fold.</li>
<li>Tap to focus on the text and wait a moment before capturing. Slight blur is the most common cause of errors.</li>
</ol>
<p>Then open the <a href="/tool/ocr">Image to Text (OCR)</a> tool, add the photo and copy the recognised text. Processing happens in your browser, which matters when the page is a letter, bill or identity document you would rather not upload.</p>
<h2>Print, handwriting and languages</h2>
<p>Printed text in common fonts recognises best. Handwriting varies enormously: neat, separated capital letters may work, while fast cursive usually defeats general OCR. Urdu and Arabic script, with joined letters and diacritics, need engines trained for those languages and still benefit from very clean images; expect to correct more by hand. Mixed pages, such as an English form with handwritten entries, often recognise the printed labels perfectly and the handwriting poorly, so check the filled values with special care.</p>
<h2>Cleaning up the result</h2>
<p>Read the output once against the original, watching for numbers, dates, names and negative words such as not, where one error reverses the meaning. The <a href="/tool/word-counter">Word and Character Counter</a> confirms the length if you are pasting into a form with limits. If you need a document rather than loose text, paste the corrected result into <a href="/tool/text-to-pdf">Text to PDF</a>. For a multi-page document where layout matters, photographing pages into a PDF with <a href="/tool/photo-to-pdf">Photo to PDF</a> may serve better than OCR, because stamps, tables and signatures stay exactly as they were.</p>
<h2>Tables and forms</h2>
<p>Tables are OCR's weak spot. The words may all be recognised while the columns collapse into a single stream. If the numbers matter, rebuild the table manually from the recognised values and verify each cell. Never submit OCR output from a financial document without checking every figure; a misread digit in an account number or amount creates problems far larger than the typing you saved.</p>
<h2>Privacy and sensible use</h2>
<p>OCR makes copying effortless, which cuts both ways. Recognising your own documents is convenient; copying someone else's private letters or identity details raises obvious concerns. Keep recognised text of sensitive documents in the same safe place as the originals, and delete temporary copies from shared devices. Respect copyright when copying long passages from books; short quotations for study are different from reproducing whole chapters.</p>
<h2>When OCR struggles, improve the input</h2>
<ul>
<li>Retake closer, straighter and in better light before blaming the software.</li>
<li>Crop away borders, fingers and neighbouring pages.</li>
<li>Try a screenshot of a digital document instead of photographing a screen, which adds glare and moiré patterns.</li>
<li>Split a dense page into two halves so each letter gets more pixels.</li>
</ul>
<p>OCR rewards good photography. Give it a flat, bright, straight page and it returns clean text in seconds; give it a rushed snapshot and you will spend longer correcting than typing. The two minutes spent on the photo are the whole secret.</p>`,
faq:[["How accurate is OCR from a phone photo?","With a flat, bright, straight photo of printed text, accuracy is usually very high. Blur, shadows, tilt and handwriting reduce it sharply."],
["Can OCR read handwriting and Urdu?","Neat separated handwriting sometimes works; cursive is difficult. Urdu and Arabic need language-trained engines and careful correction afterwards."],
["Is my document uploaded during OCR?","With ToolSphere OCR, recognition runs in your browser and the image is not uploaded, which suits private letters and bills."]]},
{slug:"heic-to-jpg-guide-iphone-photos",title:"HEIC to JPG Guide: Make iPhone Photos Work Everywhere",cat:"Tech Guides",mins:6,excerpt:"iPhone HEIC photos are small and sharp, but many forms and Windows PCs refuse them. How to convert to JPG without losing quality.",tools:["image-converter","image-compressor","resize-to-kb","photo-to-pdf"],
body:`<p>If you use an iPhone, your camera probably saves photos in HEIC format. It is an efficient format: similar quality to JPG at roughly half the file size. The trouble begins when you share. A job portal accepts only JPG, a Windows computer without the right codec shows blank thumbnails, and an older Android phone cannot open the file at all. Converting HEIC to JPG solves the compatibility problem, and done properly it costs almost no visible quality.</p>
<h2>Why portals insist on JPG</h2>
<p>Government forms, university portals and recruitment sites were built around JPG and PNG because every browser and office computer opens them. Their upload checks often reject HEIC by extension before a human ever sees your photo. Rather than arguing with the portal, convert the photo, then handle size and dimensions as the form requires. Our <a href="/article/photo-resize-for-online-applications-pakistan-india">photo resize guide</a> covers that second stage.</p>
<h2>Option one: let the iPhone convert while sharing</h2>
<p>When you share a photo from the Photos app by email or some other routes, iOS often converts HEIC to JPG automatically. The result depends on the app you share through, so check the received file rather than assuming. This route is quick for sending one picture to a person, but less predictable when a portal needs an exact file.</p>
<h2>Option two: change the camera setting</h2>
<p>If you regularly submit photos to forms or work with Windows users, you can tell the iPhone to capture in JPG from the start. In Settings, under Camera and Formats, choosing Most Compatible saves new photos as JPG instead of HEIC. The trade-off is larger files and slightly less efficient storage. Existing HEIC photos stay as they are; the setting affects new captures only. Many people keep High Efficiency for everyday photos and convert the few they need to submit.</p>
<h2>Option three: convert the file you have</h2>
<ol>
<li>Transfer or download the HEIC photo to the device where you will submit it.</li>
<li>Open the <a href="/tool/image-converter">JPG / PNG / WebP Converter</a> and add the image. Modern browsers on Apple devices can usually read HEIC and export JPG; if your browser cannot open the file, use the iPhone sharing route or Most Compatible setting first.</li>
<li>Choose JPG output and a high quality setting, around 90 percent, for an intermediate file you may still resize.</li>
<li>Download and confirm the new file ends in .jpg and opens normally.</li>
</ol>
<h2>Quality: convert once, at the end</h2>
<p>Every JPG save discards a little detail. Converting HEIC to JPG at high quality, then resizing, then compressing to a KB target means several rounds of loss. A better order is: crop and resize first where possible, convert to JPG, and compress to the exact KB limit as the final step with the <a href="/tool/resize-to-kb">exact-KB compressor</a>. Keep the original HEIC untouched in your library. It remains your best-quality master for future forms, prints and edits.</p>
<h2>Documents photographed on iPhone</h2>
<p>The same issue appears with photographed documents. If an office wants a PDF, skip image conversion entirely and build the PDF directly with <a href="/tool/photo-to-pdf">Photo to PDF</a> from the clearest images you have. If they want JPG pages, convert each page, check readability at full zoom, and name files in order. Certificates and identity documents deserve the privacy habit of local, in-browser tools rather than unknown converter websites that upload your files to a server.</p>
<h2>File size surprises</h2>
<p>A converted JPG is usually larger than the HEIC original, sometimes double. That is normal and not a sign of better quality; JPG is simply less efficient. If the JPG is too large for email or a portal, the <a href="/tool/image-compressor">Image Compressor</a> reduces it with a quality slider, and the exact-KB tool targets a precise limit. Do not convert to PNG hoping for smaller files; for photographs PNG is far larger still.</p>
<h2>Choosing a routine</h2>
<ul>
<li>Occasional form photo: keep HEIC capture, convert the single photo when needed.</li>
<li>Frequent Windows or portal work: switch to Most Compatible and accept larger files.</li>
<li>Sharing with family on mixed phones: send JPG copies, keep HEIC masters.</li>
<li>Archiving important photos: keep originals plus a JPG copy for universal access.</li>
</ul>
<p>HEIC is a good format trapped in a JPG world. Convert thoughtfully, once, at high quality, and your iPhone photos will open everywhere without giving up the originals.</p>`,
faq:[["Why will a portal not accept my iPhone photo?","It is probably HEIC format, while the portal accepts only JPG or PNG. Convert the photo to JPG, then resize and compress it to the form requirements."],
["Does converting HEIC to JPG lose quality?","A high-quality conversion loses very little that the eye can see. Keep the HEIC original as your master and avoid repeated JPG saves."],
["Should I change my iPhone camera to Most Compatible?","If you often submit photos to portals or share with Windows users, yes. Otherwise keep High Efficiency and convert individual photos when needed."]]},
{slug:"photo-resize-for-online-applications-pakistan-india",title:"Photo Resize for Online Applications in Pakistan and India",cat:"Document Guides",mins:7,excerpt:"Dimensions, kilobytes, background and format: the four photo rules online applications check, and the order to satisfy them in.",tools:["passport-photo","image-resizer","resize-to-kb","background-changer"],
body:`<p>Online applications in Pakistan and India, for jobs, admissions, exams, passports and identity documents, almost all demand a photograph with precise rules. The rules look simple until the upload fails: wrong dimensions, file too large, background not plain, format not accepted. Each failure costs time, and near a closing date it can cost the application. This guide puts the four rules in order so you satisfy them once, in the right sequence.</p>
<h2>The four rules every portal checks</h2>
<ul>
<li><strong>Dimensions</strong> in pixels, such as 413×531, or a physical size such as 35×45 mm.</li>
<li><strong>File size</strong> in kilobytes, often a range such as 20KB to 50KB or a maximum such as 100KB.</li>
<li><strong>Background and appearance</strong>: plain white or light blue, recent photo, face uncovered and clearly visible.</li>
<li><strong>Format</strong>: almost always JPG or JPEG; PNG and HEIC are commonly rejected for photographs.</li>
</ul>
<p>Read the instruction on your exact form and write the numbers down. Rules differ between a university admission, a public service commission, NADRA-related services, Indian exam boards and passport offices, and they change over time. Another applicant's screenshot is not a reliable source.</p>
<h2>Step one: start with a proper photograph</h2>
<p>Take a recent photo in daylight against a plain wall, head and shoulders, looking at the camera, without sunglasses, caps or heavy filters. Keep some space above your head for cropping. If the background is uneven, clean it with the <a href="/tool/background-changer">Photo Background Changer</a> and inspect the edges around hair. Our <a href="/article/photo-background-white-or-blue-guide">background colour guide</a> explains when white is required and when light blue is asked for. Editing may fix a backdrop; it must never alter your face.</p>
<h2>Step two: set the dimensions</h2>
<p>Crop to the required shape before anything else. The <a href="/tool/passport-photo">Passport Photo Maker</a> provides standard presets, including 35×45 mm used widely in Pakistan and India, and our <a href="/article/passport-photo-size-guide-pakistan-uae-usa">passport photo size guide</a> lists sizes by country. If your portal states exact pixels, set them in the <a href="/tool/image-resizer">Image Resizer</a> with aspect ratio handled correctly so your face is not stretched. A photo with correct kilobytes but wrong dimensions still fails, which is why dimensions come before compression.</p>
<h2>Step three: compress to the exact kilobytes</h2>
<p>Now use the <a href="/tool/resize-to-kb">Compress Image to Exact KB</a> tool and target the top of the allowed range. If the rule is 20KB to 50KB, aim near 49KB. If the maximum is 20KB, our <a href="/article/compress-image-to-20kb-for-strict-online-forms">20KB guide</a> covers the stricter preparation. Download the JPG and check its properties: format, dimensions and size. All three should match the instruction before you return to the form.</p>
<h2>Signature: the companion upload</h2>
<p>Many Indian and Pakistani applications pair the photo with a signature image, often around 140×60 pixels and only a few kilobytes. Sign with a dark pen on plain white paper, photograph it straight, and prepare it in the <a href="/tool/signature-resize">Signature Resizer</a>. Thin, light signatures disappear at small sizes, so bold strokes matter. Keep photo and signature files in one folder with clear names so you never upload one in the other's box, a surprisingly common mistake.</p>
<h2>Age and eligibility checks</h2>
<p>While preparing documents, confirm your age on the application's cut-off date, not today's age. Our <a href="/article/age-calculation-for-forms-cut-off-dates">age calculation guide</a> explains the boundary cases that decide eligibility. Checking age, photo and signature together, before filling the long form, prevents the worst outcome: a completed application blocked at the final upload step.</p>
<h2>Final check before submitting</h2>
<ol>
<li>Open the final photo at full size. Face clear, background even, no shadows or glare.</li>
<li>Confirm dimensions, file size and JPG format against the written instruction.</li>
<li>Upload, then look at the preview the portal shows. If it crops or stretches your photo, adjust and re-upload.</li>
<li>Save a copy of exactly what you submitted, with the application number, for the verification stage.</li>
</ol>
<p>Portals are strict because they process lakhs of applications automatically. Meet the four rules in order, background, dimensions, kilobytes, format, and the photo box stops being an obstacle. Keep your original photograph safe; the next application will ask for the same face with slightly different numbers, and starting from the original always gives the cleanest result.</p>`,
faq:[["What photo size do online applications in Pakistan and India usually want?","Commonly 35x45 mm, about 413x531 pixels, in JPG format within a stated KB range. Your exact form is the authority, so follow its written numbers."],
["Should I resize dimensions or compress kilobytes first?","Dimensions first, then kilobytes. Compressing first and resizing afterwards forces a second lossy save and can break the KB limit again."],
["Why was my photo rejected when the size was correct?","Other rules may have failed: dimensions, format such as HEIC instead of JPG, background, or a minimum file size. Check all four rules together."]]},
{slug:"uae-final-settlement-guide-gratuity-leave-notice",title:"UAE Final Settlement Guide: Gratuity, Leave and Notice Pay",cat:"Money Guides",mins:7,excerpt:"Leaving a UAE job involves more than gratuity. The parts of a final settlement, how each is estimated, and what to check before signing.",tools:["gratuity","percentage","currency-converter","invoice-generator"],
body:`<p>When employment ends in the UAE, the final settlement is the last financial conversation between you and your employer. It can include end-of-service gratuity, payment for unused annual leave, salary for days worked in the final month, notice-period amounts and deductions for anything genuinely owed. Employees who understand the parts can check the statement calmly; those who see only one total have no way to know whether it is right.</p>
<h2>Start with gratuity</h2>
<p>Gratuity is usually the largest part for long-serving employees. Under the standard private-sector rules, it is based on basic salary, not total salary with allowances, and on completed years of service, with a cap related to total pay. Our <a href="/article/uae-gratuity-calculation-guide">UAE gratuity calculation guide</a> explains the formula and the <a href="/tool/gratuity">UAE Gratuity Calculator</a> estimates the amount from your basic salary and service dates. Keep your contract handy: the basic salary written there, and any later amendments, decide the calculation more than the amount that reached your bank each month.</p>
<h2>Unused annual leave</h2>
<p>Leave you earned but did not take is normally paid out at the end of employment. Check how many days you accrued, how many you used, and the daily rate applied. Employers differ in whether the leave payout uses basic salary or a broader wage definition, and your contract and company policy matter here. If you took leave in advance beyond what you had accrued, the excess may be deducted, which is fair but should be shown as its own line rather than hidden inside a smaller total.</p>
<h2>Final month salary and notice</h2>
<p>Salary for days worked in the final month should appear pro-rata, with the number of days stated. Notice works both ways: if you served your notice period, you are paid for it as normal working time. If either side ends the contract without the agreed notice, compensation in lieu of notice may apply according to the contract and current labour law. Resignation, termination, contract expiry and mutual agreement can each affect entitlements differently, so the reason for leaving belongs in the conversation, in writing.</p>
<h2>Deductions to scrutinise</h2>
<ul>
<li>Loans or salary advances you genuinely took, with the remaining balance shown.</li>
<li>Damage or loss deductions, which should be specific, evidenced and within legal limits.</li>
<li>Visa or recruitment cost recovery, an area where rules restrict what may be charged to employees; question any such line and seek advice if it appears.</li>
<li>Absence days, which should match attendance records you can request.</li>
</ul>
<p>Every deduction should be a named line with an amount. A settlement that simply presents a round total invites dispute, because neither side can show how it was reached.</p>
<h2>Documents to collect</h2>
<ol>
<li>The itemised final settlement statement, signed by both sides.</li>
<li>Experience or service certificate stating your role and dates.</li>
<li>Copies of your contract and any amendments, payslips and leave records.</li>
<li>Visa cancellation and labour card status confirmation, and clarity on any grace period to remain in the country.</li>
<li>Bank details confirmation for the transfer, and the expected payment date.</li>
</ol>
<p>Read before you sign. Signing a statement that you have received all dues, before the money arrives, weakens your position if payment is delayed or short. Where possible, sign receipt after the transfer clears, or note the pending amount on the document itself.</p>
<h2>Estimating your own figure</h2>
<p>Before the meeting, estimate each part yourself: gratuity from the calculator, leave days multiplied by the daily rate, final days of salary, and any notice amount. Use the <a href="/tool/percentage">Percentage Calculator</a> for quick checks and the <a href="/tool/currency-converter">Currency Converter</a> if you are planning to send the settlement home to Pakistan or India, remembering that exchange rates and transfer fees change the received amount. Your estimate will not match the employer's to the fils, but it should be close enough that a large difference stands out and can be asked about politely, line by line.</p>
<h2>If the numbers do not agree</h2>
<p>Ask for the calculation in writing first; many disagreements are arithmetic or a wrong basic salary, fixed once seen. If discussion fails, the Ministry of Human Resources and Emiratisation provides complaint channels for labour disputes, and keeping your contract, payslips and settlement statement makes any complaint far stronger. This article is general information, not legal advice, and labour rules change, so confirm current provisions for your contract type and free-zone or mainland status.</p>
<p>A final settlement is earned money, not a favour. Understand its parts, estimate it yourself, insist on itemised lines, and sign only what you have read. That calm routine protects both the amount and the relationship you leave behind.</p>`,
faq:[["What does a UAE final settlement usually include?","Gratuity, unused annual leave payout, salary for final days worked, any notice-period amount, minus itemised deductions such as genuine advances."],
["Is gratuity based on basic or total salary?","Under standard private-sector rules it is based on basic salary as stated in the contract, not allowances, which is why checking your contract matters."],
["Should I sign the settlement before payment arrives?","Read it first and, where possible, sign receipt after the transfer clears or note the pending amount, so a short or delayed payment can still be pursued."]]}
]);

ARTICLES=ARTICLES.concat([
{slug:"how-to-convert-pdf-to-jpg-images",title:"How to Convert PDF Pages to JPG Images (Clear, Not Blurry)",cat:"Document Guides",mins:6,excerpt:"Need one page of a PDF as a picture for WhatsApp, a form or a presentation? Convert PDF to JPG at the right quality so text stays sharp.",tools:["pdf-to-jpg","photo-to-pdf","pdf-split","image-compressor"],
body:`<p>Someone sends you a PDF certificate, a scanned letter or a timetable, and the place you need to use it only accepts a picture. A job portal wants a JPG of your degree, a teacher wants a photo of one page in a group chat, or a presentation needs a chart that only exists inside a PDF. Taking a screenshot works in an emergency, but screenshots crop edges, shrink text and often include your phone's status bar. Converting the page properly gives you a clean image at the size you choose.</p>
<h2>When JPG is the right choice</h2>
<p>JPG suits photographs, scanned documents and pages with colour or shading, and it keeps file sizes small enough for WhatsApp, email and upload forms. If the page is mostly black text on white and you need every letter perfectly crisp, PNG can look sharper, but the file will be much larger. For most document sharing, a good-quality JPG is the practical answer: readable, small and accepted everywhere. If the receiving side actually wants a document rather than a picture, send the PDF itself, or rebuild one from photos with our <a href="/tool/photo-to-pdf">Photo to PDF</a> tool.</p>
<h2>Resolution decides whether text stays readable</h2>
<p>A PDF page has no fixed pixel size; it is drawn at whatever resolution you ask for. Convert too small and small print turns into grey mush when someone zooms in. Convert enormous and you get a heavy file that portals reject and chats compress anyway. For an A4 page, roughly 150 to 200 DPI is a sensible middle: about 1240 to 1650 pixels wide, clear on a phone screen and fine for printing at normal size. Choose higher only when the page has tiny footnotes, stamps or a signature that must survive zooming, and lower only for a quick preview. Our <a href="/tool/pdf-to-jpg">PDF to JPG</a> converter renders each page in your browser and shows the result before you download, so you can judge sharpness with your own eyes.</p>
<h2>Step by step</h2>
<ol>
<li>Open the converter and add your PDF. It stays on your device; nothing is uploaded.</li>
<li>Pick the pages you need. Converting one certificate page is faster and tidier than converting a forty-page file.</li>
<li>Choose a quality or scale that keeps text sharp, then check the preview at full size, especially small print and stamps.</li>
<li>Download the JPG files and rename them clearly, for example degree-page-1.jpg, so the receiver knows what each image is.</li>
</ol>
<p>If you only need part of a long PDF as a document, split it first with the <a href="/tool/pdf-split">PDF Split</a> tool, then convert the smaller file. If the finished JPG is still too large for a form, finish with the <a href="/tool/resize-to-kb">exact-KB compressor</a> rather than converting again at lower quality.</p>
<h2>Scanned PDFs behave differently</h2>
<p>A PDF made from typed text contains real letters, so it renders sharply at any resolution. A scanned PDF is already a photograph wrapped in a PDF cover; converting it cannot add detail that the scan never captured. If a scanned page looks soft, the fix is a better scan or a straighter, brighter photo of the original, not a bigger conversion setting. Our guide on <a href="/article/how-to-make-a-pdf-from-mobile-photos">making a clean PDF from mobile photos</a> covers lighting and alignment, and the same habits improve any page you later convert back to an image.</p>
<h2>Mistakes that cause blurry or rejected images</h2>
<ul>
<li><b>Screenshotting instead of converting.</b> You lose resolution and often include borders, buttons or notifications.</li>
<li><b>Converting at the smallest size to save space.</b> The receiver zooms in, cannot read the roll number or date, and asks you to send it again.</li>
<li><b>Sending pages out of order.</b> Number the files in the name; chat apps do not guarantee display order.</li>
<li><b>Converting a password-protected or damaged PDF and blaming the tool.</b> Open the file first and confirm every page displays correctly.</li>
<li><b>Forgetting the size limit after conversion.</b> A sharp JPG can still exceed a portal limit; compress the final image to the exact KB asked for.</li>
</ul>
<h2>Privacy: certificates and ID pages</h2>
<p>Degrees, CNIC copies, bank letters and medical reports are exactly the pages people convert most, and exactly the pages that should not be uploaded to unknown websites. Because ToolSphere converts in your browser, the PDF and its images never leave your phone or computer. After sending, delete spare copies from chat downloads if the document is sensitive, and keep the original PDF somewhere safe; it remains your best-quality master for every future form.</p>`,
faq:[["Will converting PDF to JPG reduce quality?","It depends on the resolution you choose. At a sensible scale, text stays sharp and readable. Quality only drops noticeably if you convert very small or compress the JPG hard afterwards."],
["Can I convert only one page of a PDF?","Yes. Select the page you need instead of converting the whole file. It is faster, and the receiver gets exactly the page they asked for."],
["Is it safe to convert certificates and ID documents online?","With ToolSphere, yes: conversion happens in your browser and files are not uploaded. Avoid sites that ask you to upload identity documents to their servers."]]},
{slug:"percentage-calculation-guide-marks-discounts-raises",title:"Percentage Calculation Guide: Marks, Discounts and Raises",cat:"Money Guides",mins:6,excerpt:"Marks, sale discounts, salary raises and tax all run on percentages. Learn the four calculations that cover almost every everyday case.",tools:["percentage","discount","gst-vat","emi"],
body:`<p>Percentages turn up everywhere: exam results, shop sales, salary letters, loan offers and tax bills. The arithmetic is simple, but the wording tricks people. A price that falls 20 percent and then rises 20 percent does not return to where it started, and a rise from 40 percent to 50 percent is not a 10 percent increase. This guide covers the four calculations that handle nearly every everyday case, with numbers you can check on paper.</p>
<h2>What a percentage really is</h2>
<p>Percent means per hundred. Saying 35 percent is the same as 35 out of 100, or 0.35 as a decimal. That decimal form is the key to every calculation: to find a percentage of an amount, multiply the amount by the decimal. Thirty-five percent of 800 is 800 multiplied by 0.35, which is 280. Once that feels natural, marks, discounts and raises are all the same move with different labels. Our <a href="/tool/percentage">Percentage Calculator</a> does each type and shows the working, so you can compare it with your own figures.</p>
<h2>Marks and scores</h2>
<p>For exam marks, divide what you scored by the total, then multiply by 100. Scoring 612 out of 850 gives 612 divided by 850, which is 0.72, or 72 percent. The common mistake is dividing by the wrong total when a paper has sections with different maximums, or when grace marks and practical marks are added later. Always confirm the total printed on the result card, and remember that boards and universities sometimes round or apply their own formula for merit lists; the percentage is a guide, not always the final merit number.</p>
<h2>Increase and decrease</h2>
<p>To increase an amount by a percentage, multiply by one plus the decimal. A salary of 90,000 with a 10 percent raise becomes 90,000 multiplied by 1.10, which is 99,000. To decrease, multiply by one minus the decimal: a 2,500 item at 20 percent off becomes 2,500 multiplied by 0.80, which is 2,000. The <a href="/tool/discount">Discount Calculator</a> handles sale prices, including the awkward cases where a shop applies one discount and then another on the reduced price. Two discounts of 20 percent and 10 percent are not 30 percent off; together they leave 0.80 multiplied by 0.90, which is 0.72, so the real saving is 28 percent.</p>
<h2>Finding the percentage change</h2>
<p>When prices or salaries move, the change is divided by the starting value, never the new one. Rent rising from 40,000 to 46,000 is an increase of 6,000 divided by 40,000, which is 15 percent. If it later falls back from 46,000 to 40,000, that drop is 6,000 divided by 46,000, about 13 percent. Same money, different percentage, because the base changed. This is also why a 20 percent fall needs a 25 percent rise to recover: after falling to 80, getting back to 100 means gaining 20 on a base of 80.</p>
<h2>Percentage points are not percent</h2>
<p>If a pass rate moves from 40 percent to 50 percent, it rose by 10 percentage points, but the relative increase is 10 divided by 40, which is 25 percent. News reports and advertisements mix these up constantly, sometimes on purpose. When a bank, school or employer quotes a change, ask which one they mean before you celebrate or worry. The same care applies to interest and tax rates: a VAT or GST rate moving from 16 to 18 percent is two percentage points, and our <a href="/tool/gst-vat">VAT and GST calculator</a> and the <a href="/article/uae-vat-5-percent-calculation-guide">UAE VAT guide</a> show how the rate then applies to a price.</p>
<h2>Working backwards to the original price</h2>
<p>Sometimes you know the final price and the discount, and need the starting price. Divide instead of multiplying. If a jacket costs 3,600 after 25 percent off, the original was 3,600 divided by 0.75, which is 4,800. The same reverse move finds a salary before a raise, or a price before tax was added. People often try subtracting 25 percent of 3,600 instead, which gives 2,700 and is simply wrong, because the discount was taken from the larger original amount.</p>
<h2>Quick checks before you trust a number</h2>
<ul>
<li>Ten percent is a tenth: move the decimal point. Five percent is half of that. Estimate first, then calculate.</li>
<li>Ask what the base is. Every percentage is a percentage of something; name it before computing.</li>
<li>Watch for tax added after a discount, and service charges added after tax. Order changes the total.</li>
<li>For loans, a percentage rate alone does not tell the monthly payment; use the <a href="/tool/emi">EMI Calculator</a> and read the <a href="/article/emi-calculation-guide-loan-instalments-explained">EMI guide</a> before signing.</li>
</ul>
<p>With those four moves — part of an amount, increase or decrease, percentage change, and working backwards — almost every percentage you meet in marks, shopping, salary and tax becomes a one-line calculation instead of a guess.</p>`,
faq:[["How do I calculate my marks percentage?","Divide marks obtained by total marks and multiply by 100. For example, 612 out of 850 is 72 percent. Confirm the official total, including practicals, before relying on it."],
["Why is 20 percent off then 10 percent off not 30 percent off?","The second discount applies to the already reduced price. Together they leave 72 percent of the original, so the total saving is 28 percent, not 30."],
["How do I find the original price after a discount?","Divide the final price by one minus the discount decimal. A price of 3,600 after 25 percent off came from 3,600 divided by 0.75, which is 4,800."]]}
]);

var GUIDE_EXTRA={
"resize-to-kb":`<h2>Practical tips for exact-KB results</h2>
<p>Think of the target as a budget. Every pixel and every colour in the photo spends part of that budget, so a plain background and correct dimensions leave more room for facial detail. If a form allows 50KB, do not compress to 20KB out of habit; use the full allowance and keep the clearest possible image. If the form gives a range, aim near the top of the range. Also remember that some portals state a minimum size as well as a maximum, because an extremely small file usually means the photo has been destroyed by over-compression.</p>
<h3>Work in the right order</h3>
<p>Dimensions first, kilobytes last. Crop the photo to the required ratio and pixel size, fix the background if needed, and only then compress to the KB target. Compressing first and resizing afterwards forces a second round of JPEG saving, and each round removes detail. Keep your untouched original in a separate folder so that if a portal changes its limit, you can produce a fresh version from the best source instead of squeezing an already-squeezed copy.</p>
<h3>Check the result like an officer would</h3>
<p>Open the downloaded file and view it at the size the form will display, then zoom in once. Eyes should be sharp, the outline of the face clean, and any text on a scanned document readable without guessing. If the image looks waxy or blocky, raise the target if the portal allows it, or start again from a sharper, better-lit original. A clear 49KB photo passes; a blurry 15KB photo invites rejection even though it is smaller.</p>`,
"passport-photo":`<h2>Getting the crop right</h2>
<p>The crop decides whether your photo looks official. Your head should fill a generous part of the frame without touching the top edge, with a little space above the hair and your shoulders visible at the bottom. If you are too far away, the portal may reject the photo for a face that is too small; if you crop too tight, chin or hair may be cut. Use the zoom and position controls slowly, then compare your result with the example image on the application form if one is provided.</p>
<h3>Choosing a preset</h3>
<p>Select 35 by 45 millimetres for Pakistan, India and many other ID applications, 40 by 60 millimetres where a UAE document asks for the larger size, and 2 by 2 inches for United States passport and visa photos. Presets set the correct ratio so the photo is never stretched. If your portal states exact pixels instead, note them and verify the downloaded file dimensions before uploading. One original photograph can produce several correct versions for different applications, as long as it is recent and meets each background rule.</p>
<h3>Printing the sheet</h3>
<p>The print sheet arranges several copies on one page for inexpensive printing. Ask the print shop for 100 percent scale, no borderless cropping, and glossy or matte photo paper as the authority prefers. Cut with a straight edge, keep spare copies in an envelope, and retain the digital file. Many applications have moved online, so the same image, compressed to the stated KB limit, is often all you need.</p>`,
"photo-to-pdf":`<h2>Making pages that look scanned, not photographed</h2>
<p>The difference between a professional document PDF and a casual photo dump is mostly geometry and light. Keep the page flat, the phone parallel to it, and the frame filled by the page with a narrow margin. Crooked pages force the reader to tilt their head and can crop corners when printed. Daylight from a window gives even illumination; overhead bulbs create hotspots, and flash on glossy certificates can erase stamps and signatures completely.</p>
<h3>Order, names and page count</h3>
<p>Before creating the PDF, arrange images in the order the receiver expects: form first, identity copy next, then certificates or supporting pages. Remove duplicates and blurred retakes. After download, open the PDF and page through it once, checking orientation and completeness. Rename the file clearly with your name and the document type. Officers and admissions staff handle hundreds of files; a clear name and correct order quietly work in your favour.</p>
<h3>Size without sacrificing readability</h3>
<p>If the finished PDF exceeds a portal limit, compress it toward the target and then inspect the smallest text at high zoom. Alternatively, shrink the page photos first and rebuild. Never accept a version where numbers, dates or stamps become guesswork. Readability is the purpose of the document; file size is only a delivery constraint, and the largest size the portal allows is almost always the right target.</p>`,
"pdf-compress":`<h2>Choosing a target that keeps text readable</h2>
<p>Start from the portal limit, not from a desire for the smallest possible file. If uploads may be 2MB, compress toward 2MB and preserve detail. Only go smaller when a form demands it. After compression, inspect the smallest print, table figures, stamps and signatures at high zoom. Those details fail first. If they break apart, raise the target or rebuild from sharper originals rather than submitting a document an officer cannot verify.</p>
<h3>What changes inside the file</h3>
<p>Scanned pages are re-rendered as optimised images, which is why photo-heavy PDFs shrink so dramatically. A side effect is that selectable text may become part of the page image, so searching and copying words may no longer work. Keep the original PDF unchanged in your records and treat the compressed version as the submission copy. For contracts and documents you may need to search later, the original remains the valuable file.</p>
<h3>Avoid repeated compression</h3>
<p>Compressing an already-compressed PDF removes another layer of detail each time. If the first attempt is too large or too blurry, return to the original and choose a new target. One careful pass from a good source beats three desperate passes from a degraded copy, both in clarity and in final size.</p>`,
"pdf-merge":`<h2>Planning the order before you merge</h2>
<p>A merged PDF should read like a well-organised file, not a pile of attachments. Put the application form or cover page first, followed by identity documents, certificates and supporting evidence in the order the instructions list them. Check the page count of each file as you add it, and use the reorder controls before merging. A receiver who can find everything quickly is a receiver who processes your application smoothly.</p>
<h3>Names and duplicates</h3>
<p>Before merging, glance through each source PDF for blank pages, duplicate scans and pages belonging to a different application. Removing one wrong page now is easier than explaining it later. After merging, open the combined file, confirm the total page count, and rename it clearly. If the merged file is too large for a portal, compress the final version once rather than compressing every part separately.</p>
<h3>Why local merging matters</h3>
<p>Merged application files concentrate your most sensitive documents in one place: identity cards, passports, transcripts and bank statements. Uploading that bundle to an unknown website is a serious privacy risk. This tool merges in your browser, so the documents stay on your device. Send the finished file only to the official portal or address, and keep your own copy in a private folder.</p>`,
"background-changer":`<h2>Using the tolerance slider well</h2>
<p>Tolerance controls how many similar colours are treated as background. Begin with a moderate setting and inspect the edges around hair, ears and shoulders. A remaining halo of the old wall colour means tolerance can rise slightly. Hair strands or pale clothing disappearing means it has gone too far. Small adjustments, checked at zoom, produce a natural edge; one aggressive setting produces the cut-out look that makes officials suspicious.</p>
<h3>White, blue or transparent</h3>
<p>Choose the colour your form demands. White is the most widely accepted for passport and ID photos, light blue appears in some employer and government requirements, and transparency suits design work where the photo will sit on a coloured layout. Remember that many portals accept JPG only, which cannot store transparency, so a transparent result may need to be placed on white before upload.</p>
<h3>When a retake is better</h3>
<p>Plain, evenly lit backgrounds change beautifully. Busy rooms, patterned curtains and strong head shadows rarely do. If the preview still looks edited after careful adjustment, retake the photo against a plain wall in daylight, standing a little away from the wall to avoid shadow. Honest, clean preparation is acceptable; altering facial features is not, and no background tool should be used for that.</p>`,
"signature-resize":`<h2>Preparing a signature that survives shrinking</h2>
<p>Bold ink is the secret. Sign on plain white paper with a dark pen that lays down a confident line, then photograph the signature straight and close in daylight. Thin, pale strokes may look elegant on paper yet vanish at 140 pixels wide. Make several attempts and choose the version whose loops and crossings remain clear when viewed small, because that small view is exactly what the form will show.</p>
<h3>Crop tight, but not too tight</h3>
<p>Excess white margin makes the actual signature tiny inside the required box, while an over-tight crop can clip the first or last stroke. Leave a narrow breathing space around the ink. If the form states dimensions and a KB limit, resize to the dimensions first and check the file size afterwards; a simple black-on-white signature normally compresses to only a few kilobytes.</p>
<h3>Protect your signature image</h3>
<p>A clean signature file is sensitive. Submit it only to the official form that requested it, avoid sending it through group chats, and store it privately. Because this tool works in your browser, the image is not uploaded to a server. Delete casual extra copies from downloads and message threads when the application is complete.</p>`
};

GUIDE_EXTRA["id-card-photo"]=`<h2>Photographing the card without glare</h2>
<p>Plastic identity cards reflect light like mirrors. Turn off the flash, work in soft daylight, and hold the phone directly above the card on a plain contrasting surface. If a bright reflection covers your photo or card number, shift your position slightly rather than tilting the card dramatically, which distorts its shape. Check both sides zoomed in: name, number, dates and photograph must be sharp, with all four corners visible.</p>
<h3>Layout that offices expect</h3>
<p>Front above back, both upright, on a standard A4 page is the familiar photocopy layout. It prints predictably and is easy for an officer to verify. Choose PDF for email and document portals, and JPG when a form specifically requests an image. If an application wants front and back as separate uploads instead, submit the individual images and compress each to the stated limit.</p>
<h3>Handle the copy like the card</h3>
<p>A front-and-back copy contains enough information for identity misuse, so treat the file with the same care as the physical card. This tool builds the page in your browser without uploading your card. Send the result only to official receivers, avoid unknown converter websites, and delete extra copies from chats and downloads after submission. Keep one master copy in a private folder for future applications.</p>`;
GUIDE_EXTRA["ocr"]=`<h2>Getting clean text from a photo</h2>
<p>OCR works best when the image resembles a good scan: straight lines, sharp focus, strong contrast between ink and paper, and no shadows across the words. Photograph the page flat in daylight, fill the frame with the text, and avoid capturing fingers, desk edges and neighbouring pages. Screenshots usually recognise very well because the text is already crisp. Handwriting, decorative fonts and Urdu script are not supported by this English engine, so use it for printed English notices, receipts, book pages and documents.</p>
<h3>Proofread like it matters</h3>
<p>Recognition is impressive but not perfect. Similar characters can be confused, especially in numbers, dates, names and reference codes. Always compare the extracted text against the original before using it in an application, assignment or message. Pay special attention to decimal points, minus signs and the difference between the letter O and zero. A quick proofread turns a rough extraction into reliable, editable text.</p>
<h3>What to do with the result</h3>
<p>Copy the text into a document, count its words, or save it as a clean PDF with the text-to-PDF tool. Because recognition runs in your browser, the source image is not uploaded, which matters when the page contains personal or business information. For long documents, process one clear page at a time rather than a distant photo of several pages.</p>`;
GUIDE_EXTRA["emi"]=`<h2>Reading the result properly</h2>
<p>The monthly EMI is only one of three numbers that matter. Also read the total interest and the total repayment, because they reveal the true price of borrowing. A longer term almost always lowers the monthly payment while raising total interest, sometimes by a surprising amount. Compare offers at the same amount and term, then decide how much monthly comfort is worth to you in extra interest over the life of the loan.</p>
<h3>Flat rate or reducing rate?</h3>
<p>Always ask which rate a seller is quoting. A reducing-balance rate charges interest on the amount still owed, so the interest share falls as you repay. A flat rate charges interest on the original amount throughout, making a seemingly low flat rate more expensive than a higher reducing rate. This calculator uses the standard reducing-balance formula used by banks for most instalment loans.</p>
<h3>Fees, prepayment and budget safety</h3>
<p>Processing fees, insurance and early-settlement charges can change which offer is cheapest, so add them to your comparison. Ask whether extra principal payments are allowed without penalty; early extra payments save the most interest. Finally, test the EMI against a realistic monthly budget that includes rent, bills and an emergency cushion. The bank schedule and contract govern the final figures, so confirm them in writing before signing.</p>`;
GUIDE_EXTRA["gratuity"]=`<h2>Start with the correct salary figure</h2>
<p>Gratuity is based on your last basic salary, not the full package with housing, transport and other allowances. Find the basic figure in your contract or latest payslip before calculating. This single detail explains most differences between an employee estimate and the amount an employer offers, and it is worth remembering when negotiating a new contract: a higher basic salary improves both monthly pay and end-of-service benefits.</p>
<h3>Service length and part years</h3>
<p>The common formula pays 21 days of basic pay for each of the first five years and 30 days for each year after that, with part years counted proportionally and a cap of two years of pay. Enter your service as accurately as you can, including months. Check your official joining date on company records, because a wrong start date quietly reduces the final amount.</p>
<h3>Final settlement is more than gratuity</h3>
<p>Unused annual leave, notice pay, pending salary and deductions for advances or loans usually appear in the same settlement but are separate from gratuity. Ask for a written breakdown and compare each line with your contract and payslips. Contract type, reason for leaving and current labour rules can affect entitlement, so treat the calculator as a planning estimate and confirm your position through official UAE labour guidance if figures are disputed.</p>`;
GUIDE_EXTRA["qr-generator"]=`<h2>Static codes you can rely on</h2>
<p>Codes generated here are static: the link or text lives inside the pattern itself. They need no account, no subscription and no redirect service, so they do not expire and cannot be switched off later. That makes them ideal for printed menus, posters, packaging, business cards and shop counters, where replacing a dead code would mean reprinting everything.</p>
<h3>Getting a clean scan</h3>
<p>Download a large PNG, print with strong black-on-white contrast, and leave a white margin around the code. Size matters: about 2 centimetres square is a minimum for close scanning, while posters need much larger codes. Add a short instruction beneath, such as Scan to chat or Scan for menu, and test the printed code with a second phone in real lighting before producing copies in quantity.</p>
<h3>Choose the right content</h3>
<p>A website link, WhatsApp chat link, Wi-Fi login or plain text can all live in one code. For marketing material, add UTM tags to the link first so visits from each poster or flyer can be measured. Avoid placing private document links or passwords in publicly displayed codes, and check shop-counter codes regularly so a fraudulent sticker has not been placed over yours.</p>`;
GUIDE_EXTRA["word-counter"]=`<h2>Meeting a word limit without guesswork</h2>
<p>Assignments, articles, applications and social posts all impose limits, and different counters can treat hyphenated words, numbers and headings slightly differently. Paste your full text, including headings if the limit includes them, and aim to finish comfortably inside the boundary rather than one word under it. If you must cut, the sentence and paragraph counts help you find dense sections where trimming is easiest.</p>
<h3>Characters matter too</h3>
<p>Search titles, meta descriptions, SMS messages and form fields often limit characters rather than words. This counter shows characters with and without spaces, so you can match the exact rule a platform states. Reading time gives a quick sense of how long a speech, script or article will take to deliver, useful for presentations and videos.</p>
<h3>Private drafting</h3>
<p>Counting happens in your browser as you type, so unpublished drafts, assignments and personal writing are not sent anywhere. That makes the tool safe for work in progress. Copy the counts into your submission notes if a teacher or editor asks for them, and recount after any final edits, because small changes move totals more than expected.</p><p>Writers can also use the counts as an editing signal. A very long average sentence often means a paragraph needs splitting, while many tiny paragraphs can make an article feel choppy. Students preparing timed answers can practise writing to a target length, and freelancers can verify delivered word counts before invoicing. The numbers are not the writing itself, but they remove uncertainty so you can focus on clarity, structure and meaning.</p>`;
GUIDE_EXTRA["image-compressor"]=`<h2>Finding the quality sweet spot</h2>
<p>For most photographs, quality between 70 and 85 percent looks almost identical to the original while reducing file size dramatically. Below that range, faces and text begin to show blocky artefacts; above it, file size grows quickly for detail few viewers will notice. Compare the before and after sizes, then view the preview at full size. The right setting is the lowest quality that still looks clean for its purpose.</p>
<h3>Resize before you compress</h3>
<p>A photo displayed at 800 pixels wide does not need to be 4,000 pixels wide. Setting a sensible maximum width often saves more size than aggressive quality reduction and keeps the image looking sharp. For website and social use, match the display size. For official forms with exact dimensions or KB limits, use the dedicated resizer and exact-KB tools instead.</p>
<h3>Format choices</h3>
<p>JPEG suits photographs, PNG suits graphics with sharp edges and transparency but is often large for photos, and WebP usually gives the smallest files for the web. Keep your original untouched and export compressed copies for each use. Because processing is local, personal photos are never uploaded just to make them smaller.</p><p>For email and messaging, a maximum width around 1600 pixels is usually plenty and keeps attachments light. For a website hero image, balance width against loading speed, because heavy images are a leading cause of slow pages on mobile data. Always keep the full-resolution original archived separately; compressed copies are for sharing, while the original remains your master for printing and future editing.</p>`;


var DOC_KIT=["passport-photo","resize-to-kb","photo-to-pdf","signature-resize","id-card-photo","pdf-merge","pdf-split","pdf-compress","ocr"];
function articleCardHTML(a){
  return '<a class="article-card" aria-label="Read guide: '+esc(a.title)+'" href="/article/'+a.slug+'"><span class="a-cat">'+esc(a.cat)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.excerpt)+'</p><span class="a-meta">'+a.mins+' min read · Read guide →</span></a>';
}
function articleBySlug(slug){for(var i=0;i<ARTICLES.length;i++)if(ARTICLES[i].slug===slug)return ARTICLES[i];return null}
function articlesPreviewHTML(){
  return '<section class="block reveal"><div class="sec-head"><h2>Articles &amp; guides</h2><p>Original, practical guides written for ToolSphere — sizes, formulas and mistakes to avoid.</p><a class="btn small ghost" href="/articles">All articles</a></div>'+
  '<div class="article-grid">'+ARTICLES.slice(0,6).map(articleCardHTML).join("")+'</div></section>';
}
function documentToolkitPageHTML(){
  var docTools=TOOLS.map(function(t){return TOOL_MAP[t[0]]}).filter(function(t){return t.cat==="Document Tools"});
  return '<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; Document Toolkit</div>'+
  '<div class="tool-head"><span class="tag" data-cat="Document Tools">Document Toolkit</span><h1>Document Toolkit — app + website tools together</h1>'+
  '<p>Everything you need for document paperwork in one place: passport photos, exact-KB compression, ID card A4 pages, signature resizing, photo-to-PDF, PDF merge, split and compress, and OCR. The Android app is coming soon to Google Play; the same tools are free here in your browser today.</p>'+
  '<div class="hero-points" style="justify-content:flex-start;margin-top:12px"><span><b>✓</b> Free</span><span><b>✓</b> No upload — documents stay in your browser</span><span><b>✓</b> No watermark</span><span><b>✓</b> No sign-up</span></div></div>'+
  '<section class="block" style="padding-top:10px"><div class="sec-head"><h2>Toolkit essentials</h2><p>The nine tools most people open first.</p></div>'+
  '<div class="grid toolkit-grid" style="margin-top:0">'+DOC_KIT.map(function(id){return cardHTML(TOOL_MAP[id])}).join("")+'</div></section>'+
  '<section class="block"><div class="highlight"><div><h2>One toolkit, two homes</h2>'+
  '<p>On the website, every Document Toolkit tool runs instantly in your browser on phone, tablet or computer. The Document Toolkit Android app, coming soon to Google Play, will put the same tools on your home screen for faster access when a form deadline is close.</p>'+
  '<p>Whichever you use, the promise is the same: exact sizes for real forms, clear previews before download, and private processing that never uploads your identity documents to a server.</p>'+
  '<div class="btnrow"><a class="btn" href="/articles">Read document guides</a><a class="btn ghost" href="/tools">Browse all '+TOOLS.length+' tools</a></div></div>'+
  '<div class="app-badge"><div class="big">Document Toolkit App</div><p>Coming soon to Google Play.</p><p>Website tools are live now — start with a passport photo, an exact-KB compression or an ID card A4 page above.</p><p><span class="tag">Coming soon</span></p></div></div></section>'+
  '<section class="block"><div class="sec-head"><h2>All document tools</h2><p>'+docTools.length+' tools in the Document Tools category.</p></div>'+
  '<div class="grid">'+docTools.map(function(t){return cardHTML(t)}).join("")+'</div></section>'+
  '<section class="block"><div class="sec-head"><h2>Document guides</h2><p>Read before you submit — most rejections are preventable.</p><a class="btn small ghost" href="/articles">All articles</a></div>'+
  '<div class="article-grid">'+ARTICLES.filter(function(a){return a.cat==="Document Guides"}).slice(0,6).map(articleCardHTML).join("")+'</div></section>'+
  '<section class="block"><div class="sec-head"><h2>Document Toolkit questions</h2></div>'+
  faqHTML([
   ["Is the Document Toolkit free on the website?","Yes. Every toolkit tool on ToolSphere is free, with no sign-up and no watermark. The Android app is coming soon; until then the website tools do the same jobs in your browser."],
   ["Are my ID card and passport photos uploaded?","No. Document tools process files locally in your browser. Your identity documents are never sent to our servers, which is the safest way to prepare sensitive paperwork."],
   ["Which photo size should I choose?","35×45 mm for Pakistan and India, 40×60 mm where a UAE document asks for it, and 2×2 inches for US passport and visa photos. Always follow the exact instruction on your form."],
   ["What if a portal rejects my file size?","Compress the photo or PDF to the exact limit stated on the form, using the largest size allowed, then check readability at full zoom before uploading again."]
  ])+'</section>';
}

function calculatorsPageHTML(){
  var all=TOOLS.map(function(t){return TOOL_MAP[t[0]]}).filter(function(t){return t.cat==="Calculators"});
  var groups=[
    ["Money and tax","Loan instalments, end-of-service gratuity, VAT and GST, exchange rates and sale prices. The numbers here decide real payments, so each calculator shows how it got the answer.",
     ["emi","gratuity","gst-vat","currency-converter","discount"]],
    ["Everyday numbers","Percentages for marks and raises, exact age for application cut-off dates, BMI, days between two dates, and unit conversions including marla and kanal.",
     ["percentage","age-calculator","bmi","date-difference","unit-converter"]],
    ["Maths and number systems","A scientific calculator for study and work, fractions with simplified answers, Roman numerals, and conversion between decimal, binary, hex and octal.",
     ["scientific-calculator","fraction-calculator","roman-numeral","binary-hex"]]
  ];
  var used={};
  var sections=groups.map(function(g){
    var ids=g[2].filter(function(id){return TOOL_MAP[id]});
    ids.forEach(function(id){used[id]=1});
    return '<section class="block"><div class="sec-head"><h2>'+g[0]+'</h2><p>'+g[1]+'</p></div>'+
      '<div class="grid">'+ids.map(function(id){return cardHTML(TOOL_MAP[id])}).join("")+'</div></section>';
  }).join("");
  var rest=all.filter(function(t){return !used[t.id]});
  if(rest.length){
    sections+='<section class="block"><div class="sec-head"><h2>More calculators</h2></div>'+
      '<div class="grid">'+rest.map(function(t){return cardHTML(t)}).join("")+'</div></section>';
  }
  return '<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; Calculators</div>'+
  '<div class="tool-head"><span class="tag" data-cat="Calculators">Calculators</span><h1>Calculators</h1>'+
  '<p>All '+all.length+' ToolSphere calculators on one page. Most people land here for one of three reasons: a loan or salary figure they want to check before signing anything, an age or percentage a form is asking for, or a unit that does not match the document in front of them — marla against square feet, dirhams against rupees, a price with VAT already inside it.</p>'+
  '<p>Pick a calculator below and type your numbers in. Results update as you type and the working is written out in plain words, so you can see where the answer came from instead of taking it on trust. Nothing you enter is sent anywhere; the maths happens in your browser.</p>'+
  '<div class="hero-points" style="justify-content:flex-start;margin-top:12px"><span><b>✓</b> Free</span><span><b>✓</b> No sign-up</span><span><b>✓</b> Works on phone and computer</span><span><b>✓</b> Numbers stay on your device</span></div></div>'+
  sections+
  '<section class="block"><div class="guide"><h2>Before you rely on a number</h2>'+
  '<p><b>Loan EMI:</b> ask whether the rate you were quoted is flat or reducing-balance. A 7 percent flat rate can cost more than a 12 percent reducing rate, because flat interest is charged on the full original amount for the whole term. Our <a href="/tool/emi">EMI calculator</a> uses the reducing-balance method most banks use for instalment loans, and the total interest figure is the one to compare between offers.</p>'+
  '<p><b>UAE gratuity:</b> the calculation runs on basic salary only, not the full package with housing and transport allowances. That is the single most common reason an expected settlement looks higher than the one offered. The usual formula is 21 days of basic pay per year for the first five years and 30 days per year after that, capped at two years of pay.</p>'+
  '<p><b>Currency:</b> exchange rates move during the day and every bank and exchange house quotes a slightly different one. The <a href="/tool/currency-converter">currency converter</a> therefore asks you to type the rate you were actually quoted rather than showing a rate we cannot guarantee. Compare two or three quotes with the same amount and the difference is usually clear.</p>'+
  '<p><b>VAT and GST:</b> check whether the price in front of you already includes tax. Adding 5 percent UAE VAT to a price that already contains it overstates the bill; the <a href="/tool/gst-vat">GST / VAT calculator</a> works in both directions so you can take tax out of a gross figure as well as add it to a net one.</p>'+
  '<p><b>BMI and age:</b> BMI is a screening guide for adults, not a diagnosis — it cannot tell muscle from fat, so athletes and older adults often read misleadingly. Age, on the other hand, is exact, and for job and exam applications a cut-off date can turn on a few days, which is why the <a href="/tool/age-calculator">age calculator</a> also works out age on any date you choose, not just today.</p>'+
  '</div></section>'+
  '<section class="block"><div class="sec-head"><h2>Money guides</h2><p>Longer explanations with worked examples.</p><a class="btn small ghost" href="/articles">All articles</a></div>'+
  '<div class="article-grid">'+ARTICLES.filter(function(a){return a.cat==="Money Guides"}).map(articleCardHTML).join("")+'</div></section>'+
  '<section class="block"><div class="sec-head"><h2>Calculator questions</h2></div>'+
  faqHTML([
   ["Are these calculators free?","Yes, all of them. There is no sign-up, no trial and no limit on how many times you run a calculation."],
   ["Do you store the numbers I enter?","No. Every calculation runs in your browser on your own phone or computer. Salary, loan and age figures are never sent to a server."],
   ["Why does the currency converter ask me for the exchange rate?","Because rates change through the day and differ between banks and exchange houses. A rate printed on a website can be hours old. Typing the rate you were quoted gives you an answer that matches the money you will actually receive, and lets you compare quotes fairly."],
   ["Is the UAE gratuity result exact?","It is a close estimate using the common formula: 21 days of basic pay per year for the first five years, 30 days per year after that, capped at two years of pay. Contract type, unpaid leave and the current labour rules can move the final figure, so confirm your settlement in writing with your employer."],
   ["Which calculator do I need for a sale price?","The Discount Calculator takes the original price and the percentage off and gives the price you pay plus the amount saved. If tax is added on top of the sale price, run the result through the GST / VAT calculator afterwards."],
   ["Can I use these on my phone?","Yes. The calculators are built for small screens first, with large number fields and results that update as you type. They work in any modern Android or iPhone browser."]
  ])+'</section>';
}
function articlesPageHTML(){
  var cats=["Document Guides","Money Guides","Tech Guides","Health Guides"];
  var blurbs={"Document Guides":"Photo sizes, exact-KB limits, signatures, ID cards and PDF workflows for real forms and portals.","Money Guides":"Gratuity, final settlement, VAT, EMI, invoices, percentages and plot-size conversion, with worked examples.","Tech Guides":"QR codes, passwords, OCR and iPhone photo formats, explained without jargon.","Health Guides":"What health numbers like BMI actually mean, and where their limits are."};
  var sections=cats.map(function(c){
    var list=ARTICLES.filter(function(a){return a.cat===c});
    if(!list.length)return "";
    return '<section class="block"><div class="sec-head"><h2>'+esc(c)+'</h2><p>'+esc(blurbs[c]||"")+'</p></div>'+
    '<div class="article-grid">'+list.map(articleCardHTML).join("")+'</div></section>';
  }).join("");
  return '<div class="hero"><span class="kicker">✦ Original guides, written for ToolSphere</span><h1>Articles &amp; <span class="hl">guides</span></h1><p class="sub">Practical, original explanations of document sizes, PDF workflows, calculators and QR codes — with worked examples, common mistakes and links to the free tools that do each job.</p></div>'+
  sections+
  '<section class="block"><p class="kit-note">All '+ARTICLES.length+' articles are written for ToolSphere readers in Pakistan, India, the UAE and beyond. Rules and limits change, so always confirm the current requirement on the official form or portal you are using.</p></section>';
}
function articlePageHTML(a){
  var related=a.tools.filter(function(id){return TOOL_MAP[id]});
  var more=ARTICLES.filter(function(x){return x.slug!==a.slug}).map(function(x){var score=(x.cat===a.cat?2:0)+x.tools.filter(function(id){return a.tools.indexOf(id)>-1}).length;return {a:x,score:score}}).sort(function(p,q){return q.score-p.score}).slice(0,3).map(function(x){return x.a});
  return '<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; <a href="/articles">Articles</a> &nbsp;/&nbsp; '+esc(a.cat)+'</div>'+
  '<div class="article-head"><span class="tag">'+esc(a.cat)+'</span><h1>'+esc(a.title)+'</h1><p class="lead">'+esc(a.excerpt)+'</p>'+
  '<div class="article-meta"><span>ToolSphere Guides</span><span>'+a.mins+' min read</span><span>Updated December 2026</span></div></div>'+
  '<div class="article-body">'+a.body+
  '<h2>Frequently asked questions</h2>'+faqHTML(a.faq)+'</div>'+
  '<section class="block"><div class="sec-head"><h2>Use the free tools</h2><p>Do the job now, in your browser — no uploads.</p></div>'+
  '<div class="grid">'+related.map(function(id){return cardHTML(TOOL_MAP[id])}).join("")+'</div></section>'+
  '<section class="block"><div class="sec-head"><h2>More guides</h2><a class="btn small ghost" href="/articles">All articles</a></div>'+
  '<div class="article-grid">'+more.map(articleCardHTML).join("")+'</div></section>';
}
function relatedArticleHTML(t){
  var rel=ARTICLES.filter(function(a){return a.tools.indexOf(t.id)>-1}).slice(0,3);
  if(!rel.length)return "";
  return '<h2>Read the full guide'+(rel.length>1?"s":"")+'</h2>'+rel.map(function(a){
    return '<p>Our article <a href="/article/'+a.slug+'">'+esc(a.title)+'</a> explains this topic in depth: '+esc(a.excerpt)+' It includes worked examples, the mistakes that cause rejections, and a short checklist you can follow before submitting anything official.</p>';
  }).join("");
}

var HOME_FAQS=[
   ["Are these tools really free?","Yes. Every tool on ToolSphere is free to use, with no sign-up, no trial and no watermark on your results."],
   ["Are my files uploaded to a server?","No. Tools run inside your browser on your own device. Your photos, ID cards and PDFs are never uploaded, which is why the tools also work quickly even on a slow connection once the page has loaded."],
   ["Do the tools work on a mobile phone?","Yes. The site is designed mobile-first: large buttons, camera-friendly photo pickers and layouts that fit small screens as well as tablets and computers."],
   ["Why does a form reject my photo?","Usually the file size in KB, the pixel dimensions, or the background colour does not match the portal's rule. Read the exact requirement on the form, then use the passport photo maker, image resizer and exact-KB compressor here to match it step by step."],
   ["What is the Document Toolkit?","It is our collection of document tools — passport photos, exact-KB compression, ID card A4 pages, signature resizing, photo-to-PDF, PDF merge/split/compress and OCR — available free on this website now, with an Android app coming soon to Google Play. Open the Document Toolkit page to see them together."],
   ["Where can I learn the correct sizes and formulas?","Our Articles & Guides section explains passport sizes, 20KB and 50KB photo limits, PDF merge and compression, UAE VAT, gratuity and final settlement, EMI, BMI, age cut-off dates, passwords, marla-kanal conversion, invoices, OCR, HEIC photos and QR codes in original, practical guides with worked examples and links to the free tools."]
];
function homeHTML(){
  var popular=TOOLS.map(function(t){return TOOL_MAP[t[0]]}).filter(function(t){return t.pop}).slice(0,8);
  var chips=[["passport-photo","Passport Photo"],["resize-to-kb","Compress to KB"],["photo-to-pdf","Photo to PDF"],["qr-generator","QR Code"],["emi","EMI Calculator"],["password-generator","Password"]];
  return ''+
  '<div class="hero">'+
  '<span class="float-chip fc1" aria-hidden="true">'+catIcon("Document Tools",18)+' PDF tools</span>'+
  '<span class="float-chip fc2" aria-hidden="true">'+catIcon("Generators",18)+' QR codes</span>'+
  '<span class="float-chip fc3" aria-hidden="true">'+catIcon("Image Tools",18)+' Exact KB</span>'+
  '<span class="float-chip fc4" aria-hidden="true">'+catIcon("Calculators",18)+' EMI &amp; VAT</span>'+
  '<span class="kicker">✦ '+TOOLS.length+' free tools · No sign-up · No uploads</span>'+
  '<h1>Free online tools to make <span class="rot" id="rotWord">passport photos</span><br>in seconds</h1>'+
  '<p class="sub">Photo &amp; document helpers, calculators and everyday utilities — clean, fast and private, right in your browser.</p>'+
  '<div class="searchbox"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'+
  '<input id="searchInput" type="search" placeholder="Search '+TOOLS.length+' tools — try “passport”, “pdf”, “emi”…" aria-label="Search tools"></div>'+
  '<div class="quick"><span>Trending:</span>'+chips.map(function(c){return '<a href="/tool/'+c[0]+'">'+c[1]+'</a>'}).join("")+'</div>'+
  '</div>'+

  '<section class="block reveal" id="trendSec"><div class="sec-head"><h2>Trending tools</h2><p>The ones people open every day — start here.</p></div>'+
  '<div class="grid trend">'+popular.map(function(t){return cardHTML(t)}).join("")+'</div></section>'+

  '<section class="block reveal" id="allTools"><div class="sec-head"><h2>All tools</h2><p id="toolCount">'+filteredTools().length+' tools</p></div>'+
  '<div class="pills">'+pillsHTML()+'</div><div class="grid" id="toolGrid">'+gridHTML()+'</div></section>'+

  articlesPreviewHTML()+


  '<section class="block reveal"><div class="sec-head"><h2>Why ToolSphere?</h2><p>Colourful on the outside, serious about your files.</p></div><div class="why">'+
  '<div class="item"><span class="wic" style="background:linear-gradient(135deg,#7c3aed,#db2777)">'+catIcon("Document Tools",26)+'</span><h3>Private by design</h3><p>Tools run on your own phone or computer. Photos, ID cards and documents are processed locally and are never sent to a server.</p></div>'+
  '<div class="item"><span class="wic" style="background:linear-gradient(135deg,#2563eb,#0891b2)">'+catIcon("Calculators",26)+'</span><h3>Built for real forms</h3><p>Exact KB targets, passport sizes, marla and kanal, UAE VAT and gratuity — details that generic tool sites ignore, built in from the start.</p></div>'+
  '<div class="item"><span class="wic" style="background:linear-gradient(135deg,#d97706,#059669)">'+catIcon("Generators",26)+'</span><h3>Clean and fast</h3><p>No pop-ups, no sign-up walls, no fake download buttons. Search, open a tool, get your result, and move on with your day.</p></div>'+
  '</div></section>'+


  '<section class="block reveal"><div class="sec-head"><h2>Common questions</h2></div>'+
  faqHTML(HOME_FAQS)+'</section>';
}
function faqHTML(pairs){
  return pairs.map(function(p){return '<details class="faq"><summary>'+esc(p[0])+'</summary><p>'+esc(p[1])+'</p></details>'}).join("");
}
var CAT_GUIDE={
 "Document Tools":"Document jobs are usually urgent and unforgiving: a portal either accepts your file or it does not. The tools in this category are built around the exact sizes, page layouts and file limits that real forms demand, and they process everything locally so identity documents and certificates stay private. Before submitting anywhere, re-read the requirement printed on your form — limits differ between organisations and change over time — then match size, dimensions and format one by one.",
 "Image Tools":"Photos from modern phones are far larger than most forms, websites and email inboxes want. Image tools here let you control the three things that matter — pixel dimensions, file size in kilobytes, and format — while previewing the result and seeing the exact output size before you download. Working locally also means personal photos are never uploaded to a stranger's server just to make them smaller.",
 "Calculators":"A good calculator shows its working, not just an answer. Each calculator here explains the formula in plain words and updates as you type, so you can test how a rate, term or percentage changes the result. Figures are estimates for planning; for loans, tax and health decisions, confirm the final numbers with your bank, accountant or doctor.",
 "Text Tools":"Text tools save the repetitive minutes: counting, cleaning, converting and reformatting words you would otherwise fix by hand. Everything is processed in your browser, so drafts, assignments and private notes are never sent anywhere. Paste, transform, copy — and use the character and word counts to meet limits exactly instead of guessing.",
 "Generators":"Generators create something new on the spot — a QR code, a password, a link, a random pick. Because generation happens on your device, passwords and links are never transmitted or stored by us. Static QR codes made here contain your data directly, so they do not expire and cannot be switched off by a third-party service.",
 "Time & Fun":"Timers, focus sessions and small games share one job: keeping time honestly. These tools run entirely in the page, work with touch and keyboard, and keep score only for your current session. They are handy for study sessions, classroom activities, workouts and settling friendly arguments fairly.",
 "Developer & Design":"Developer and design utilities are small, sharp and private: format JSON, encode text, pick colours and generate code snippets without pasting sensitive data into unknown websites. Output is ready to copy, and because processing is local, API keys, tokens and client text never leave your machine."
};
function toolFAQs(t){
  return [
   ["Is the "+t.title+" free to use?","Yes, completely free — no sign-up, no trial period and no watermark. You can use it as many times as you need."],
   ["Is my data uploaded anywhere?","No. This tool runs entirely in your browser on your own device. Your text and files are not sent to a server, which keeps private documents private and makes the tool fast."],
   ["Does it work on my phone?","Yes. ToolSphere is designed mobile-first, so this tool works on Android and iPhone browsers as well as tablets and computers."],
   ["What if the result is not accepted by a website or form?","Check the exact requirement on that form — size in KB, dimensions, format and background are the usual causes. Adjust the options here to match each rule, and use the related tools below for the next step."]
  ];
}
function faqSchema(pairs){return {"@context":"https://schema.org","@type":"FAQPage","mainEntity":pairs.map(function(f){return {"@type":"Question","name":f[0],"acceptedAnswer":{"@type":"Answer","text":f[1]}}})}}
function itemListSchema(name,items){return {"@context":"https://schema.org","@type":"ItemList","name":name,"numberOfItems":items.length,"itemListElement":items.map(function(it,i){return {"@type":"ListItem","position":i+1,"name":it[0],"item":it[1]}})}}
function guideHTML(t){
  var steps={
   "Document Tools":["Open the tool above and add your photo or PDF from your device.","Choose the size, format or page options your form or office requires.","Check the preview and the exact output size shown on screen.","Download the finished file and upload or print it where needed."],
   "Image Tools":["Add your image using the upload area above — it stays on your device.","Adjust the size, quality or format options to match your requirement.","Compare the preview and the before/after file sizes.","Download the result; if a portal also has a KB limit, finish with the exact-KB compressor."],
   "Calculators":["Enter your numbers in the fields above — results update as you type.","Read the breakdown to see how the answer was calculated.","Try different values to compare options before you decide.","Copy the result if you need it for a form, message or spreadsheet."],
   "Text Tools":["Paste or type your text into the box above.","Choose the option you need; the result appears instantly.","Check the counts or preview to make sure it matches your requirement.","Copy the result, or download it as a text file."],
   "Generators":["Fill in the options above — length, choices or link details.","Press generate and review the result on screen.","Generate again if you want a different result.","Copy or download it; nothing you create is stored by us."],
   "Time & Fun":["Set up the tool above with your times, names or choices.","Press start when you are ready — everything runs in this page.","Watch the display and use pause or reset whenever you need.","Your score or result stays only in this session."],
   "Developer & Design":["Paste your text or choose your options above.","The output updates instantly and is validated where relevant.","Check the preview or error message if something looks wrong.","Copy the ready-made result into your project."]
  }[t.cat];
  var faqs=toolFAQs(t);
  return '<div class="guide"><h2>About this tool</h2><p>'+esc(t.desc)+'</p>'+
   (t.deep?'<p>'+esc(t.deep)+'</p>':'')+
   '<p>'+esc(CAT_GUIDE[t.cat])+'</p>'+(GUIDE_EXTRA[t.id]||"")+
   '<h2>How to use it</h2><ol>'+steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol>'+
   '<h2>Good to know</h2><p>Your privacy is protected by design: processing happens locally in your browser, so files and text never leave your device. Results show exact sizes and values before you download or copy, which helps when a form has strict limits. If you are preparing documents for an official application, always confirm the current requirements on the official portal, because sizes and limits can change.</p>'+
   (DISCLAIMER[t.id]?'<p><b>Disclaimer:</b> '+esc(DISCLAIMER[t.id])+'</p>':'')+
   '<h2>Frequently asked questions</h2>'+faqHTML(faqs)+relatedArticleHTML(t)+'</div>';
}
function relatedHTML(t){
  var ids=(NEXT_STEP[t.id]||[]).slice();
  TOOLS.forEach(function(x){var o=TOOL_MAP[x[0]];if(o.cat===t.cat&&o.id!==t.id&&ids.indexOf(o.id)<0&&ids.length<4)ids.push(o.id)});
  return '<section class="block"><div class="sec-head"><h2>Next step &amp; related tools</h2></div><div class="grid">'+
    ids.slice(0,4).map(function(id){return cardHTML(TOOL_MAP[id])}).join("")+'</div></section>';
}
function toolPageHTML(t){
  var catHref=t.cat==="Calculators"?"/calculators":(t.cat==="Document Tools"?"/document-toolkit":"/tools/");
  return '<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; <a href="'+catHref+'">'+esc(t.cat)+'</a> &nbsp;/&nbsp; '+esc(t.title)+'</div>'+
  '<div class="tool-head"><span class="tool-ic" data-cat="'+esc(t.cat)+'">'+toolIcon(t,36)+'</span><div><span class="tag" data-cat="'+esc(t.cat)+'">'+esc(t.cat)+'</span><h1>'+esc(t.title)+'</h1><p>'+esc(t.desc)+'</p>'+
  '<div class="hero-points" style="justify-content:flex-start;margin-top:12px"><span><b>✓</b> Free</span><span><b>✓</b> No upload — files stay in your browser</span><span><b>✓</b> No watermark</span><span><b>✓</b> No sign-up</span></div></div></div>'+
  '<div class="panel" id="toolPanel"></div>'+
  guideHTML(t)+relatedHTML(t);
}
var PAGES={
 about:{desc:"About ToolSphere: free browser tools for documents, photos, PDFs and calculators, built for students, job seekers and small businesses. No sign-up, no uploads.",title:"About ToolSphere",body:
  '<p>ToolSphere (toolsphere.site) is a free collection of everyday online tools built for students, job seekers, small businesses and families — especially people in Pakistan, India and the UAE who deal with online forms, document uploads and paperwork every week.</p>'+
  '<h2>Why we built it</h2><p>Anyone who has applied for a job, a CNIC, a passport or a visa online knows the frustration: the photo is 12 KB too large, the signature must be exactly 140×60 pixels, the ID card copies must sit on one A4 page. Generic tool websites ignore these exact requirements, bury tools under pop-ups, and ask you to upload private documents to unknown servers. ToolSphere does the opposite — clean pages, exact sizes, and processing that happens entirely in your browser.</p>'+
  '<h2>How our tools work</h2><p>Every tool on this site runs locally on your phone or computer using standard web technology. Your photos, PDFs and text are never uploaded to our servers, never stored, and never shared. That design protects your privacy and keeps the tools fast even on modest connections.</p>'+
  '<h2>Document Toolkit app</h2><p>We are also preparing Document Toolkit, an Android app that brings the document tools — passport photos, exact-KB compression, ID card pages and photo-to-PDF — into one place on your phone. It is coming soon to Google Play; until then, everything works free here in your browser.</p>'+
  '<h2>Our promise</h2><p>Free tools, honest limits, no fake download buttons, no watermarks, and no pretending to show live data we do not have. If a calculator uses a rate, you enter the rate. If a size is a typical portal requirement, we say so and ask you to check your form. That honesty is the whole point of the site.</p>'+
  '<h2>Guides and articles</h2><p>Tools alone are not enough when a form rejects your photo at midnight before a deadline. Our <a href="/articles">Articles &amp; Guides</a> section explains the sizes, formulas and workflows behind the tools in original, practical language: how to compress a photo to 50KB, which passport size Pakistan, the UAE and the USA each require, how UAE gratuity and loan EMI are calculated, and how to build clean PDFs from phone photos. Each guide links to the free tools that do the job, so reading and doing stay together.</p>'+
  '<h2>How we write and check content</h2><p>Every guide and tool description on ToolSphere is written for this site; we do not copy text from other tool websites. Sizes and formulas are checked against the requirements they describe, worked examples show their arithmetic, and estimates are labelled as estimates. Official rules change, so our guides consistently ask you to confirm the current requirement on the portal or authority you are dealing with. When a rule or preset is reported out of date through the <a href="/contact">Contact page</a>, we update the relevant tool and guide.</p>'+
  '<h2>Who ToolSphere is for</h2><p>Students submitting assignments and exam forms, job seekers preparing photos and signatures, families sending documents between Pakistan, India and the Gulf, small businesses making invoices and QR codes, and anyone who wants a quick calculator without pop-ups. If a tool you need is missing, tell us — the catalogue grows from real requests.</p>'},
 privacy:{desc:"ToolSphere privacy policy: tools run in your browser and your files are never uploaded. Read what little data the site uses and why.",title:"Privacy Policy",body:
  '<p>This Privacy Policy explains what information ToolSphere (toolsphere.site) collects, what it does not collect, and the choices you have. It is written in plain language on purpose.</p>'+
  '<h2>Your files and text</h2><p>Tools on ToolSphere process your photos, PDFs, documents and text <b>inside your own browser</b>. They are not uploaded to our servers, not stored by us, and not shared with anyone. When you close the page, that data is gone from our reach entirely — because it never reached us.</p>'+
  '<h2>Information we may collect</h2><p>Like most websites, our hosting provider may record standard technical logs such as IP address, browser type and pages visited, used only for security and basic traffic statistics. We do not ask for accounts, names or passwords to use the tools.</p>'+
  '<h2>Cookies and advertising</h2><p>We plan to show advertising through Google AdSense to keep the tools free. Google and its partners may use cookies, including the DoubleClick cookie, to serve ads based on your visits to this and other websites. You can opt out of personalised advertising through Google Ads Settings, and you can control cookies in your browser settings at any time. An <b>ads.txt</b> file identifying our authorised advertising sellers will be published on this domain once our AdSense publisher account is approved; until then, no advertising code runs on the site.</p>'+
  '<h2>Third-party services</h2><p>Some tools load open-source libraries from public content-delivery networks so they can run in your browser. Those providers may see standard technical request data, but they never receive the files or text you process, because that processing stays on your device.</p>'+
  '<h2>Children</h2><p>Our tools are general utilities and are not directed at children under 13. We do not knowingly collect personal information from children.</p>'+
  '<h2>Changes and contact</h2><p>If this policy changes, the updated version will be posted on this page. Questions about privacy can be sent through our <a href="/contact">Contact page</a>.</p>'+
  '<h2>Data retention</h2><p>Because tool processing happens in your browser, we do not receive or retain your files, photos, documents or text. Technical server logs, where kept by our hosting provider, are retained only as long as needed for security and basic statistics, then deleted or anonymised in the ordinary course of hosting operations.</p>'+
  '<h2>Your choices and rights</h2><p>You can use every tool without an account and without providing personal information. You can block or delete cookies in your browser settings, opt out of personalised advertising through Google Ads Settings, and stop using the site at any time. If you contact us and share personal information in your message, you may ask us to delete that correspondence.</p>'+
  '<h2>External links</h2><p>Our guides may link to official portals and other websites for your convenience. Those sites have their own privacy policies, which we encourage you to read. A link does not mean we control or endorse the content of an external site.</p>'},
 terms:{desc:"ToolSphere terms and conditions: free tools provided as-is, acceptable use, accuracy of calculators and your responsibility to check official requirements.",title:"Terms & Conditions",body:
  '<p>By using ToolSphere (toolsphere.site) you agree to these Terms &amp; Conditions. They are written in plain language on purpose. If you do not agree with them, please do not use the site. Our <a href="/privacy/">Privacy Policy</a> and <a href="/disclaimer">Disclaimer</a> form part of these terms.</p>'+
  '<p class="note">Last updated: December 2026.</p>'+
  '<h2>Free use</h2><p>All tools are provided free of charge for personal and business use. You may use the results — resized photos, PDFs, invoices, QR codes and calculations — for your own purposes without attribution. No account, sign-up or payment is needed to use the tools, and you are responsible for your own device, internet connection and any costs they involve.</p>'+
  '<h2>Your files and results</h2><p>Your photos, PDFs, documents and text remain yours. Tools process them inside your own browser, so they are not uploaded to or stored by ToolSphere. Because of that, we cannot recover a file for you: keep your originals and your own backups, and save or download any result you want to keep before closing the page.</p>'+
  '<h2>Your responsibility</h2><p>You are responsible for the files and text you process and for checking results before submitting them to any official portal, employer or authority. Requirements for photo sizes, file limits and document formats are set by those organisations and can change; always confirm the current rule on the official form.</p>'+
  '<h2>Estimates, not advice</h2><p>Calculators on this site — including BMI, loan EMI, GST/VAT, currency and UAE gratuity — provide general estimates for planning. They are not medical, financial, tax or legal advice. Confirm important decisions with a qualified professional or official source.</p>'+
  '<h2>Acceptable use</h2><p>Do not use these tools to create false or forged documents, impersonate others, infringe anyone else’s rights, or break any law. Do not attempt to disrupt, overload, scrape at abusive volume, probe for vulnerabilities, or interfere with the site or other visitors’ use of it. The tools are utilities for your own genuine documents and data.</p>'+
  '<h2>Availability and accuracy</h2><p>We work to keep every tool accurate and available, but the service is provided “as is” and “as available”, without warranties of any kind, and results are not guaranteed. Tools, presets and guides may contain errors or become out of date when official rules change. We may add, change or remove tools at any time. Please also read our <a href="/disclaimer">Disclaimer</a>.</p>'+
  '<h2>Intellectual property</h2><p>The ToolSphere name, design, tool descriptions and articles are our original work. You may read, link to and share our guides for personal and educational use with attribution. You may not copy our articles or tool pages wholesale onto another website, or present our content as your own. Results you create with the tools — your resized photos, PDFs, invoices and codes — belong to you.</p>'+
  '<h2>External links and third-party services</h2><p>Guides may link to official portals and other third-party websites. We are not responsible for their content, availability or decisions. Advertising, when shown, is provided by third parties such as Google AdSense and is labelled as advertising; clicking an ad takes you to the advertiser site under its own terms.</p>'+
  '<h2>Limitation of liability</h2><p>To the fullest extent permitted by law, ToolSphere is not liable for losses arising from reliance on a tool result or guide without checking the official requirement, including rejected applications, missed deadlines or financial decisions. Always verify sizes, figures and rules with the relevant authority, bank or professional before acting.</p>'+
  '<h2>Your indemnity</h2><p>You agree to be responsible for claims, losses and costs that arise from your misuse of the site, from material you process or submit, or from your breach of these terms.</p>'+
  '<h2>Suspension of access</h2><p>We may restrict or block access to the site for anyone who misuses it or breaches these terms, where that is reasonably necessary to protect the service or other visitors.</p>'+
  '<h2>Severability and entire agreement</h2><p>If any part of these terms is found unenforceable, the rest remains in effect. These terms, together with the Privacy Policy and Disclaimer, are the entire agreement between you and ToolSphere about use of this site.</p>'+
  '<h2>Changes to these terms</h2><p>We may update these terms as tools and features change. The current version is always the one published on this page, and continued use of the site after an update means you accept it.</p>'+
  '<h2>Contact</h2><p>Questions about these terms can be sent through our <a href="/contact">Contact page</a>.</p>'},
 disclaimer:{desc:"ToolSphere disclaimer: calculators and guides give general information, not financial, legal or medical advice. Always confirm official sizes, rates and rules.",title:"Disclaimer",body:
  '<p>This Disclaimer explains the limits of what ToolSphere (toolsphere.site) promises. Please read it together with our <a href="/terms">Terms &amp; Conditions</a> and <a href="/privacy/">Privacy Policy</a>.</p>'+
  '<p class="note">Last updated: December 2026.</p>'+
  '<h2>Tools are provided “as is”</h2><p>Every tool, guide and article on ToolSphere is provided “as is” and “as available”, without warranties of any kind, whether express or implied. We do not warrant that the site will always be available, uninterrupted or error-free, that every preset will match every portal, or that the content is complete, current or fit for your particular purpose.</p>'+
  '<h2>No guarantee of results</h2><p>We work hard to make sizes, conversions and calculations accurate, but we do not guarantee any result. A photo, signature, PDF or document prepared here may still be rejected by a government portal, employer, bank, university or other organisation, because those bodies set their own requirements and can change them without notice. Always check the current size, format and file-limit rules on the official form, and review your result before you submit it.</p>'+
  '<h2>Calculators give estimates only</h2><p>Finance calculators — including loan EMI, UAE gratuity, GST/VAT, discount and currency conversion — give general estimates for planning, based on the figures and rates you enter. They are not financial, tax, accounting or legal advice, and the amount a bank, employer or authority actually charges or pays may differ. Health tools such as the BMI calculator give general information only and are not medical advice, diagnosis or treatment. For decisions that matter, confirm the figures with your bank, employer, tax authority or a qualified professional, and talk to a doctor about your personal health.</p>'+
  '<h2>Your files stay in your browser</h2><p>ToolSphere tools process your photos, PDFs, documents and text inside your own browser, on your own device. Your files are not uploaded to our servers, not stored by us and not shared with anyone, which also means we cannot see, recover or restore them for you. Keep your original files and your own backups, and download any result you want to keep. Results can also vary with your device, browser and the quality of the file you start with.</p>'+
  '<h2>External links</h2><p>Our guides may link to official portals and other third-party websites for your convenience. We do not control those sites and are not responsible for their content, accuracy, availability, decisions or privacy practices. A link is not an endorsement. Advertising, when shown, is provided by third parties such as Google AdSense; we are not responsible for advertisers’ products, claims or websites.</p>'+
  '<h2>Limitation of liability</h2><p>To the fullest extent permitted by law, ToolSphere is not liable for any loss or damage arising from use of, or inability to use, this site or reliance on a tool result, calculation or guide — including rejected applications, missed deadlines and financial or health decisions made without checking an official or professional source.</p>'+
  '<h2>Changes and contact</h2><p>We may update this Disclaimer as tools and features change; the current version is always the one published on this page. If you spot an error in a tool or guide, please tell us through our <a href="/contact">Contact page</a> so we can check and correct it.</p>'},
 contact:{desc:"Contact ToolSphere about a tool, a guide or a correction. Tell us which page you mean and what happened, and we will look into it.",title:"Contact Us",body:
  '<p>Found a bug, need a tool we do not have yet, or have a suggestion to make ToolSphere better? We read every message.</p>'+
  '<div class="panel" style="box-shadow:none"><div class="field"><label class="f" for="cName">Your name</label><input id="cName" type="text" placeholder="Your name"></div>'+
  '<div class="field"><label class="f" for="cTopic">Topic</label><select id="cTopic"><option>Tool suggestion</option><option>Bug report</option><option>Business enquiry</option><option>Privacy question</option><option>Other</option></select></div>'+
  '<div class="field"><label class="f" for="cMsg">Message</label><textarea id="cMsg" placeholder="Write your message…"></textarea></div>'+
  '<div class="btnrow"><button class="btn" id="cCopy">Copy message</button></div>'+
  '<p class="note">Our contact email address will be published here at launch. Until then, write your message and copy it so nothing is lost.</p></div>'+
  '<h2>Before you write</h2><p>For photo and document problems, tell us which portal or form you are using and the exact size or format it demands — that helps us add the right preset. For calculator questions, include the numbers you entered so we can reproduce the result.</p>'+
  '<h2>What to include in your message</h2><p>A useful bug report names the tool, your device and browser, what you entered or uploaded, what you expected, and what happened instead. A useful tool suggestion describes the job you are trying to do and any exact size, format or formula involved. Business and advertising enquiries should say who you are and what you propose. Clear messages get faster, better answers.</p>'+
  '<h2>Privacy of your message</h2><p>The form above builds your message on your own device so you can copy it; it does not upload your text or any files. Please do not include identity card numbers, passwords, bank details or copies of personal documents in a message — we never need them to help with a tool.</p>'+
  '<h2>Guides and corrections</h2><p>If an article or tool preset no longer matches an official requirement, tell us which portal changed and what the new rule says. Corrections from readers keep the guides accurate for everyone, and we update the relevant page after checking the official source.</p>'}
};
PAGES["cookie-policy"]={desc:"ToolSphere cookie policy: which cookies this site uses for basic function, analytics and advertising, and how to control them in your browser.",title:"Cookie Policy",body:
  '<p>This page explains how ToolSphere (toolsphere.site) uses cookies and similar browser storage. By continuing to use the site you agree to the use described here. If you do not agree, you can block or delete cookies in your browser settings — the tools themselves will still work, because they run entirely in your browser and never upload your files.</p>'+
  '<h2>What cookies are</h2><p>Cookies are small text files a website stores in your browser. They remember settings between visits and help site owners understand how pages are used.</p>'+
  '<h2>Cookies we use</h2><ul><li><b>Essential / preference:</b> remembering choices such as light or dark mode and that you dismissed the cookie notice.</li>'+
  '<li><b>Analytics:</b> Google Analytics and Microsoft Clarity help us count visits and see which tools people use, so we can improve the site. These set their own cookies.</li>'+
  '<li><b>Advertising:</b> if ads are shown, Google AdSense and its partners may use cookies to serve and measure ads, including personalised ads based on your visits to this and other websites.</li></ul>'+
  '<h2>Your choices</h2><p>You can delete or block cookies in your browser settings at any time. For Google advertising cookies you can also visit Google Ads Settings to control personalisation. Blocking cookies does not stop any ToolSphere tool from working.</p>'+
  '<h2>More information</h2><p>See our <a href="/privacy/">Privacy Policy</a> for how data is handled, or use the <a href="/contact/">contact page</a> if you have a question about this policy.</p>'};
function pageHTML(key){
  var p=PAGES[key];
  return '<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; '+esc(p.title)+'</div><div class="prose"><h1>'+esc(p.title)+'</h1>'+p.body+'</div>';
}
function toolsPageHTML(){
  return '<div class="hero"><span class="kicker">✦ Every tool, one sphere</span><h1>All <span class="hl">free tools</span></h1><p class="sub">Search '+TOOLS.length+' tools or pick a category. Everything runs in your browser — no uploads, no sign-up.</p>'+
  '<div class="searchbox"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'+
  '<input id="searchInput" type="search" placeholder="Search tools…" aria-label="Search tools"></div></div>'+
  '<section class="block"><div class="sec-head"><h2>Browse by category</h2><p id="toolCount">'+filteredTools().length+' tools</p></div>'+
  '<div class="pills">'+pillsHTML()+'</div><div class="grid" id="toolGrid">'+gridHTML()+'</div></section>';
}

/* home effects: rotating headline word, count-up stats, scroll reveal */
function initFx(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rot=$("#rotWord");
  if(rot&&!reduce){
    var words=["passport photos","exact-KB photos","PDFs","QR codes","EMI calculations","strong passwords","invoices"],wi=0;
    later(function(){
      rot.classList.add("out");
      setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.classList.remove("out")},360);
    },2600);
  }
  $$(".count").forEach(function(el){
    var to=parseInt(el.getAttribute("data-to"),10)||0;
    if(reduce||to===0){el.textContent=to;return}
    var t0=null;
    function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1100);
      el.textContent=Math.round(to*(1-Math.pow(1-p,3)));
      if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  });
  var els=$$(".reveal");
  if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
  },{threshold:.08});
  els.forEach(function(e){io.observe(e)});
}

/* SEO: per-route title, meta description, Open Graph, canonical and JSON-LD.
   Preview is a hash-routed single page; on the live site each route becomes
   its own URL with the same title/description/schema plus a sitemap. */
function setMetaTag(attr,key,content){
  var el=document.head.querySelector('meta['+attr+'="'+key+'"]');
  if(!el){el=document.createElement("meta");el.setAttribute(attr,key);document.head.appendChild(el)}
  el.setAttribute("content",content);
}
function setSEO(title,desc,path,type,jsonld){
  document.title=title;
  var d=(desc||"").replace(/\s+/g," ").trim();
  if(d.length>160)d=d.slice(0,157).replace(/\s+\S*$/,"")+"…";
  setMetaTag("name","description",d);
  setMetaTag("property","og:title",title);
  setMetaTag("property","og:description",d);
  setMetaTag("property","og:type",type||"website");
  setMetaTag("name","twitter:title",title);
  setMetaTag("name","twitter:description",d);
  setMetaTag("name","twitter:card","summary_large_image");
  setMetaTag("property","og:image","https://toolsphere.site/assets/og-image.png");
  setMetaTag("name","twitter:image","https://toolsphere.site/assets/og-image.png");
  setMetaTag("name","robots","index, follow");
  var url="https://toolsphere.site"+(path==="/"||!path?"/":path.replace(/\/$/,"")+"/");
  setMetaTag("property","og:url",url);
  var can=document.head.querySelector('link[rel="canonical"]');
  if(!can){can=document.createElement("link");can.setAttribute("rel","canonical");document.head.appendChild(can)}
  can.setAttribute("href",url);
  /* static JSON-LD in each page stays as-is; JS must not inject a duplicate */
}
function render(){
  clearTimers();
  if(window.speechSynthesis)try{speechSynthesis.cancel()}catch(e){}
  if(location.hash.indexOf("#/")===0){history.replaceState(null,"",location.hash.slice(1));}
  var routePath=(location.pathname||"/").replace(/\/$/,"")||"/";
  var parts=routePath.replace(/^\//,"").split("/");
  $$("nav.main a").forEach(function(a){
    var ah=(a.getAttribute("href")||"").replace(/\/$/,"")||"/";
    var on=ah==="/"+(parts[0]||"")||(parts[0]===""&&ah==="/");
    a.classList.toggle("active",!!on);
    if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
  if(parts[0]==="tool"&&TOOL_MAP[parts[1]]){
    var t=TOOL_MAP[parts[1]];
    setSEO(t.title+" — Free Online Tool | ToolSphere",t.desc+" Free online, no sign-up, no watermark, and your files stay in your browser.","/tool/"+t.id,"website",[{"@context":"https://schema.org","@type":"WebApplication","name":t.title,"description":t.desc,"applicationCategory":"UtilitiesApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"/"},{"@type":"ListItem","position":2,"name":t.cat,"item":t.cat==="Calculators"?"/calculators":(t.cat==="Document Tools"?"/document-toolkit":"/tools/")},{"@type":"ListItem","position":3,"name":t.title}]},faqSchema(toolFAQs(t))]);
    if(t.id==="qr-generator"&&!window.QRCode)loadScript("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js").catch(function(){});
    if(["photo-to-pdf","text-to-pdf","invoice-generator","pdf-merge","pdf-split","pdf-compress","id-card-photo","passport-photo"].indexOf(t.id)>-1&&!window.PDFLib)loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js").catch(function(){});
    app.innerHTML=toolPageHTML(t);
    var panel=$("#toolPanel");
    try{(RENDER[t.id]||function(el){el.innerHTML='<p class="note">This tool is being prepared.</p>'})(panel)}
    catch(err){panel.innerHTML='<p class="err">Sorry, this tool failed to load. Please refresh the page.</p>'}
  }else if(parts[0]==="calculators"){
    setSEO("Free Online Calculators — EMI, VAT, Gratuity, BMI, Age | ToolSphere","Free calculators for loan EMI, UAE gratuity, VAT and GST, BMI, exact age, percentages, currency and marla-kanal unit conversion, each showing how the answer is worked out.","/calculators","website",itemListSchema("ToolSphere calculators",TOOLS.map(function(x){return TOOL_MAP[x[0]]}).filter(function(x){return x.cat==="Calculators"}).map(function(x){return [x.title,"/tool/"+x.id]})));app.innerHTML=calculatorsPageHTML();initFx();
  }else if(parts[0]==="document-toolkit"){
    setSEO("Document Toolkit — Passport Photo, PDF and ID Card Tools | ToolSphere","Passport photo maker, exact-KB photo compression, ID card front and back on A4, signature resizer, photo to PDF, PDF merge, split, compress and OCR — free, in your browser.","/document-toolkit","website",itemListSchema("Document Toolkit tools",TOOLS.map(function(x){return TOOL_MAP[x[0]]}).filter(function(x){return x.cat==="Document Tools"}).map(function(x){return [x.title,"/tool/"+x.id]})));app.innerHTML=documentToolkitPageHTML();initFx();
  }else if(parts[0]==="articles"){
    setSEO("Articles & Guides — Document, Money and Tech Help | ToolSphere",ARTICLES.length+" original ToolSphere guides: compress photos to 20KB and 50KB, passport photo sizes, PDF merge, UAE VAT and gratuity, BMI, age cut-off dates, passwords, marla-kanal conversion, invoices, OCR and HEIC to JPG.","/articles","website",itemListSchema("ToolSphere articles and guides",ARTICLES.map(function(a){return [a.title,"/article/"+a.slug]})));app.innerHTML=articlesPageHTML();initFx();
  }else if(parts[0]==="article"&&articleBySlug(parts[1])){
    var art=articleBySlug(parts[1]);
    setSEO(art.title+" | ToolSphere",art.excerpt,"/article/"+art.slug,"article",[{"@context":"https://schema.org","@type":"Article","headline":art.title,"description":art.excerpt,"articleSection":art.cat,"inLanguage":"en","datePublished":"2026-12-01","dateModified":"2026-12-13","wordCount":art.body.replace(/<[^>]+>/g," ").split(/\s+/).filter(Boolean).length,"mainEntityOfPage":"/article/"+art.slug,"author":{"@type":"Organization","name":"ToolSphere Guides"},"publisher":{"@type":"Organization","name":"ToolSphere"}},faqSchema(art.faq),{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"/"},{"@type":"ListItem","position":2,"name":"Articles","item":"/articles"},{"@type":"ListItem","position":3,"name":art.title}]}]);app.innerHTML=articlePageHTML(art);
  }else if(parts[0]==="tools"){
    var wantCat=parts[1]?decodeURIComponent(parts[1]):"All";
    state.cat=(CATS.indexOf(wantCat)>-1)?wantCat:"All";state.q="";
    setSEO("All 69 Free Online Tools | ToolSphere","Browse all 69 free ToolSphere tools: document and PDF tools, image tools, calculators, generators, text tools and developer utilities. No sign-up, no uploads.","/tools","website",itemListSchema("All ToolSphere tools",TOOLS.map(function(x){return [TOOL_MAP[x[0]].title,"/tool/"+x[0]]})));app.innerHTML=toolsPageHTML();bindPillsAndSearch();initFx();
  }else if(PAGES[parts[0]]){
    setSEO(PAGES[parts[0]].title+" | ToolSphere",PAGES[parts[0]].desc||"ToolSphere — free online tools and original guides. Files are processed in your browser and never uploaded.","/"+parts[0]);app.innerHTML=pageHTML(parts[0]);
    var cc=$("#cCopy");if(cc)cc.addEventListener("click",function(){
      copyText("Name: "+$("#cName").value+"\nTopic: "+$("#cTopic").value+"\n\n"+$("#cMsg").value,"Message copied");
    });
  }else{
    setSEO("ToolSphere — Free Online Tools: Passport Photo, PDF, Calculators","69 free online tools plus the Document Toolkit and original guides: passport photo maker, photo to PDF, exact-KB image compression, ID card A4, PDF tools, calculators and QR codes. No sign-up, files never uploaded.","/","website",[{"@context":"https://schema.org","@type":"WebSite","name":"ToolSphere","description":"Free online tools and original guides for documents, photos, PDFs and calculators. No sign-up, files processed in the browser."},faqSchema(HOME_FAQS)]);app.innerHTML=homeHTML();bindPillsAndSearch();initFx();
  }
  normalizeLinks();
}
function normalizeLinks(){$$("a[href^='/']").forEach(function(a){var h=a.getAttribute("href");if(h&&h!=="/"&&h.charAt(h.length-1)!=="/"&&h.indexOf(".")===-1&&h.indexOf("#")===-1&&h.indexOf("?")===-1)a.setAttribute("href",h+"/")})}
window.addEventListener("hashchange",render);
document.addEventListener("keydown",function(e){
  if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
    var s=$("#searchInput");if(s){e.preventDefault();s.focus()}
  }
});
/* cookie note */
(function(){
  var bar=document.createElement("div");
  bar.setAttribute("role","region");bar.setAttribute("aria-label","Cookie notice");
  bar.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));z-index:60;width:calc(100% - 24px);max-width:760px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:9px 14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:var(--shadow)";
  bar.innerHTML='<p style="margin:0;flex:1;min-width:200px;font-size:.85rem;color:var(--muted)">ToolSphere may use cookies for basic site function and advertising. Your files are never uploaded. <a href="/privacy/">Privacy Policy</a></p><button class="btn small" id="cookieOk">Got it</button>';
  document.body.appendChild(bar);
  bar.querySelector("#cookieOk").addEventListener("click",function(){bar.remove()});
})();


/* ============ shared tool building blocks ============ */
var RENDER={};
function field(label,inner){return '<div class="field"><label class="f">'+esc(label)+'</label>'+inner+'</div>'}
function num(id,val,ph,step){return '<input type="number" id="'+id+'" value="'+(val==null?"":val)+'" placeholder="'+esc(ph||"")+'" step="'+(step||"any")+'" inputmode="decimal">'}
function txt(id,ph,val){return '<input type="text" id="'+id+'" placeholder="'+esc(ph||"")+'" value="'+esc(val||"")+'">'}
function sel(id,opts,val){return '<select id="'+id+'">'+opts.map(function(o){
  var v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;
  return '<option value="'+esc(v)+'"'+(String(v)===String(val)?" selected":"")+'>'+esc(l)+'</option>'}).join("")+'</select>'}
function val(id){var e=document.getElementById(id);return e?e.value:""}
function numVal(id){var n=parseFloat(val(id));return isFinite(n)?n:NaN}
function resultBox(id){return '<div class="result" id="'+(id||"res")+'" aria-live="polite"></div>'}
function setRes(html,id){var e=document.getElementById(id||"res");if(e)e.innerHTML=html}
/* calculator factory: fields html + compute() returning html, live */
function calcTool(el,fieldsHTML,compute,extraHTML){
  el.innerHTML=fieldsHTML+(extraHTML||"")+resultBox();
  function run(){try{setRes(compute())}catch(e){setRes('<p class="err">'+esc(e.message||"Please check your inputs.")+'</p>')}}
  $$("input,select,textarea",el).forEach(function(i){i.addEventListener("input",run);i.addEventListener("change",run)});
  run();
}
/* text transform factory */
function textTool(el,opts){
  el.innerHTML=field(opts.inputLabel||"Your text",'<textarea id="tin" placeholder="'+esc(opts.placeholder||"Type or paste your text here…")+'">'+esc(opts.sample||"")+'</textarea>')+
   (opts.controls||"")+
   '<div class="btnrow" id="tbtns"></div>'+
   (opts.noOutput?"":field(opts.outputLabel||"Result",'<textarea id="tout" readonly placeholder="Result will appear here…"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="tcopy">Copy result</button><button class="btn small ghost" id="tdl">Download .txt</button><button class="btn small ghost" id="tclear">Clear</button></div>')+
   '<div id="textra"></div>';
  var tin=$("#tin",el),tout=$("#tout",el);
  function setOut(s){if(tout)tout.value=s;if(opts.onResult)opts.onResult(s,$("#textra",el))}
  var btns=$("#tbtns",el);
  (opts.buttons||[]).forEach(function(b){
    var btn=document.createElement("button");btn.className="btn small"+(b.ghost?" ghost":"");btn.textContent=b.label;
    btn.addEventListener("click",function(){try{setOut(b.fn(tin.value))}catch(e){toast(e.message||"Something went wrong")}});
    btns.appendChild(btn);
  });
  if(opts.live){var live=function(){try{var r=opts.live(tin.value);if(typeof r==="string")setOut(r);else if(opts.onResult)opts.onResult(tin.value,$("#textra",el))}catch(e){}};
    tin.addEventListener("input",live);live();}
  var c=$("#tcopy",el);if(c)c.addEventListener("click",function(){copyText(tout.value)});
  var d=$("#tdl",el);if(d)d.addEventListener("click",function(){downloadText(tout.value,opts.fileName||"toolsphere-result.txt")});
  var cl=$("#tclear",el);if(cl)cl.addEventListener("click",function(){tin.value="";if(tout)tout.value="";tin.focus()});
}
/* file drop factory */
function dropHTML(accept,multiple,label){
  return '<div class="drop" id="drop" role="button" tabindex="0" aria-label="Choose file"><b>'+esc(label||"Tap to choose a file")+'</b><br>or drag &amp; drop it here<br><span class="note">Your file stays on this device — it is never uploaded.</span></div>'+
  '<input type="file" id="fileIn" accept="'+accept+'" '+(multiple?"multiple":"")+' hidden><div id="fileArea"></div>';
}
function bindDrop(el,onFiles){
  var drop=$("#drop",el),input=$("#fileIn",el);
  drop.addEventListener("click",function(){input.click()});
  drop.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();input.click()}});
  ["dragover","dragenter"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add("over")})});
  ["dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove("over")})});
  drop.addEventListener("drop",function(e){if(e.dataTransfer.files.length)onFiles(Array.prototype.slice.call(e.dataTransfer.files))});
  input.addEventListener("change",function(){if(input.files.length)onFiles(Array.prototype.slice.call(input.files));input.value=""});
}
function loadImg(file){
  return new Promise(function(resolve,reject){
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){resolve({img:img,url:url,file:file})};
    img.onerror=function(){URL.revokeObjectURL(url);reject(new Error("Could not read that image. Try JPG, PNG or WebP."))};
    img.src=url;
  });
}
function canvasBlob(canvas,type,quality){
  return new Promise(function(resolve){canvas.toBlob(function(b){resolve(b)},type,quality)});
}
function drawToCanvas(img,w,h,bg){
  var c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));
  var x=c.getContext("2d");
  if(bg){x.fillStyle=bg;x.fillRect(0,0,c.width,c.height)}
  x.drawImage(img,0,0,c.width,c.height);
  return c;
}
/* show processed result with exact size + download button */
function showDownload(area,blob,name,infoHTML,previewURL){
  var url=URL.createObjectURL(blob);
  area.innerHTML=(previewURL?'<img class="preview-img" src="'+previewURL+'" alt="Processed result preview">':"")+
   '<div class="result"><div class="big">'+esc(name)+'</div><p>Output size: <b>'+humanSize(blob.size)+'</b>'+(infoHTML?" · "+infoHTML:"")+'</p>'+
   '<div class="btnrow" style="margin-bottom:0"><a class="btn" href="'+url+'" download="'+esc(name)+'">Download</a></div></div>';
}
/* ============ TEXT TOOLS ============ */
RENDER["word-counter"]=function(el){
  el.innerHTML=field("Your text",'<textarea id="tin" placeholder="Type or paste your text here and counts update instantly…"></textarea>')+
   '<div class="stats" id="stats"></div><div class="btnrow"><button class="btn small ghost" id="tclear">Clear</button></div>';
  var tin=$("#tin",el);
  function run(){
    var s=tin.value,words=(s.trim().match(/\S+/g)||[]).length;
    var chars=s.length,noSpace=s.replace(/\s/g,"").length;
    var sentences=(s.match(/[^.!?]+[.!?]+/g)||[]).length||(s.trim()?1:0);
    var paras=s.trim()?s.trim().split(/\n\s*\n/).length:0;
    var read=words?Math.max(1,Math.round(words/200)):0;
    $("#stats",el).innerHTML=[["Words",words],["Characters",chars],["Without spaces",noSpace],["Sentences",sentences],["Paragraphs",paras],["Reading time",read?read+" min":"0"]]
     .map(function(x){return '<div class="stat"><b>'+x[1]+'</b><span>'+x[0]+'</span></div>'}).join("");
  }
  tin.addEventListener("input",run);run();
  $("#tclear",el).addEventListener("click",function(){tin.value="";run();tin.focus()});
};
RENDER["case-converter"]=function(el){
  function title(s){return s.toLowerCase().replace(/\b\w/g,function(c){return c.toUpperCase()})}
  function sentence(s){return s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,function(c){return c.toUpperCase()})}
  textTool(el,{sample:"toolsphere makes everyday tools simple",buttons:[
    {label:"UPPERCASE",fn:function(s){return s.toUpperCase()}},
    {label:"lowercase",fn:function(s){return s.toLowerCase()}},
    {label:"Title Case",fn:title},
    {label:"Sentence case",fn:sentence},
    {label:"aLtErNaTiNg",fn:function(s){return s.split("").map(function(c,i){return i%2?c.toUpperCase():c.toLowerCase()}).join("")}},
    {label:"camelCase",fn:function(s){return s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g,function(m,c){return c.toUpperCase()}).replace(/^[A-Z]/,function(c){return c.toLowerCase()})}},
    {label:"snake_case",fn:function(s){return s.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}},
    {label:"kebab-case",fn:function(s){return s.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}}
  ]});
};
RENDER["duplicate-lines"]=function(el){
  textTool(el,{inputLabel:"Your list (one item per line)",
   controls:'<div class="checks"><label><input type="checkbox" id="dSort"> Sort A–Z</label><label><input type="checkbox" id="dCase"> Ignore case</label><label><input type="checkbox" id="dTrim" checked> Trim spaces</label></div>',
   buttons:[{label:"Remove duplicates",fn:function(s){
     var seen={},out=[],total=0;
     s.split("\n").forEach(function(line){
       var v=$("#dTrim").checked?line.trim():line; if(!v)return; total++;
       var key=$("#dCase").checked?v.toLowerCase():v;
       if(!seen[key]){seen[key]=1;out.push(v)}
     });
     if($("#dSort").checked)out.sort(function(a,b){return a.localeCompare(b)});
     setTimeout(function(){toast(total+" lines → "+out.length+" unique")},50);
     return out.join("\n");
   }}]});
};
RENDER["text-reverser"]=function(el){
  textTool(el,{buttons:[
    {label:"Reverse characters",fn:function(s){return Array.from(s).reverse().join("")}},
    {label:"Reverse words",fn:function(s){return s.split(/\s+/).reverse().join(" ")}},
    {label:"Reverse lines",fn:function(s){return s.split("\n").reverse().join("\n")}},
    {label:"Reverse each word",fn:function(s){return s.split(/(\s+)/).map(function(w){return Array.from(w).reverse().join("")}).join("")}}
  ]});
};
RENDER["lorem-ipsum"]=function(el){
  var words="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur".split(" ");
  function sentence(){var n=6+Math.floor(Math.random()*10),w=[];for(var i=0;i<n;i++)w.push(words[Math.floor(Math.random()*words.length)]);
    var s=w.join(" ");return s.charAt(0).toUpperCase()+s.slice(1)+"."}
  function para(){var n=3+Math.floor(Math.random()*4),p=[];for(var i=0;i<n;i++)p.push(sentence());return p.join(" ")}
  el.innerHTML='<div class="row">'+field("Generate",sel("lType",[["p","Paragraphs"],["s","Sentences"],["w","Words"]]))+
   field("How many",num("lCount",3,"3","1"))+'</div>'+
   field("Result",'<textarea id="tout" readonly></textarea>')+
   '<div class="btnrow"><button class="btn" id="lGen">Generate</button><button class="btn small ghost" id="lCopy">Copy</button></div>';
  function gen(){
    var n=Math.min(100,Math.max(1,parseInt(val("lCount"))||3)),t=val("lType"),out=[];
    if(t==="p"){for(var i=0;i<n;i++)out.push(para());$("#tout",el).value=out.join("\n\n")}
    else if(t==="s"){for(var j=0;j<n;j++)out.push(sentence());$("#tout",el).value=out.join(" ")}
    else{var w=[];for(var k=0;k<n;k++)w.push(words[Math.floor(Math.random()*words.length)]);$("#tout",el).value=w.join(" ")}
  }
  $("#lGen",el).addEventListener("click",gen);gen();
  $("#lCopy",el).addEventListener("click",function(){copyText($("#tout",el).value)});
};
RENDER["slug-generator"]=function(el){
  textTool(el,{inputLabel:"Title or phrase",placeholder:"e.g. How to Compress a Photo to 50 KB!",
   live:function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}});
};
RENDER["fancy-text"]=function(el){
  function mapRange(s,upper,lower,digit){
    return Array.from(s).map(function(c){
      var code=c.codePointAt(0);
      if(code>=65&&code<=90)return String.fromCodePoint(upper+code-65);
      if(code>=97&&code<=122)return String.fromCodePoint(lower+code-97);
      if(digit&&code>=48&&code<=57)return String.fromCodePoint(digit+code-48);
      return c;
    }).join("");
  }
  var styles=[
    ["Bold",function(s){return mapRange(s,0x1D400,0x1D41A,0x1D7CE)}],
    ["Italic",function(s){return mapRange(s,0x1D434,0x1D44E,null).replace(/h/g,"ℎ")}],
    ["Bold italic",function(s){return mapRange(s,0x1D468,0x1D482,null)}],
    ["Script",function(s){return mapRange(s,0x1D49C,0x1D4B6,null)}],
    ["Monospace",function(s){return mapRange(s,0x1D670,0x1D68A,0x1D7F6)}],
    ["Double struck",function(s){return mapRange(s,0x1D538,0x1D552,0x1D7D8)}],
    ["Full width",function(s){return s.replace(/[!-~]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0xFEE0)}).replace(/ /g,"　")}],
    ["Circled",function(s){return Array.from(s).map(function(c){var k=c.toUpperCase().codePointAt(0);
      if(k>=65&&k<=90)return String.fromCodePoint(0x24B6+k-65);
      if(c==="0")return "⓪"; if(c>="1"&&c<="9")return String.fromCodePoint(0x2460+c.charCodeAt(0)-49);
      return c}).join("")}],
    ["Small caps",function(s){var m={a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ꜰ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"ꜱ",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ"};
      return s.toLowerCase().split("").map(function(c){return m[c]||c}).join("")}]
  ];
  el.innerHTML=field("Your text",'<input type="text" id="tin" value="ToolSphere" placeholder="Type something…">')+'<div id="fancyOut"></div>';
  function run(){
    var s=$("#tin",el).value||"ToolSphere";
    $("#fancyOut",el).innerHTML=styles.map(function(st,i){
      return '<div class="result" style="display:flex;gap:12px;align-items:center;justify-content:space-between"><div><div class="note">'+st[0]+'</div><div style="font-size:1.15rem;word-break:break-word">'+esc(st[1](s))+'</div></div><button class="btn small" data-i="'+i+'">Copy</button></div>';
    }).join("");
    $$("#fancyOut button",el).forEach(function(b){b.addEventListener("click",function(){copyText(styles[+b.getAttribute("data-i")][1](s))})});
  }
  $("#tin",el).addEventListener("input",run);run();
};
RENDER["diff-checker"]=function(el){
  el.innerHTML='<div class="row">'+field("Original text",'<textarea id="dA" placeholder="First version…"></textarea>')+
   field("Changed text",'<textarea id="dB" placeholder="Second version…"></textarea>')+'</div>'+
   '<div class="btnrow"><button class="btn" id="dGo">Compare</button></div><div id="dOut"></div>';
  $("#dGo",el).addEventListener("click",function(){
    var a=$("#dA",el).value.split("\n"),b=$("#dB",el).value.split("\n");
    var inB={},inA={};b.forEach(function(l){inB[l]=(inB[l]||0)+1});a.forEach(function(l){inA[l]=(inA[l]||0)+1});
    var html='<p class="note">Lines only in the original are <b style="color:var(--bad)">red</b>; lines only in the changed text are <b style="color:var(--good)">green</b>.</p>';
    var removed=a.filter(function(l){return !inB[l]}),added=b.filter(function(l){return !inA[l]});
    if(!removed.length&&!added.length)html+='<div class="result"><div class="big">No differences</div><p>Both texts contain the same lines.</p></div>';
    removed.forEach(function(l){html+='<div class="diff-del">− '+esc(l||"(empty line)")+'</div>'});
    added.forEach(function(l){html+='<div class="diff-add">+ '+esc(l||"(empty line)")+'</div>'});
    $("#dOut",el).innerHTML=html;
  });
};
RENDER["markdown-editor"]=function(el){
  function md(s){
    var lines=esc(s).split("\n"),out=[],inList=false,inCode=false;
    function inline(t){return t.replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\*([^*]+)\*/g,"<i>$1</i>")
      .replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>')}
    lines.forEach(function(l){
      if(/^```/.test(l)){out.push(inCode?"</pre>":'<pre style="background:var(--surface2);padding:14px;border-radius:10px;overflow:auto">');inCode=!inCode;return}
      if(inCode){out.push(l);return}
      var m;
      if(m=l.match(/^(#{1,3})\s+(.*)/)){if(inList){out.push("</ul>");inList=false}out.push("<h"+m[1].length+">"+inline(m[2])+"</h"+m[1].length+">")}
      else if(m=l.match(/^[-*]\s+(.*)/)){if(!inList){out.push("<ul>");inList=true}out.push("<li>"+inline(m[1])+"</li>")}
      else if(m=l.match(/^&gt;\s?(.*)/)){if(inList){out.push("</ul>");inList=false}out.push("<blockquote>"+inline(m[1])+"</blockquote>")}
      else if(l.trim()){if(inList){out.push("</ul>");inList=false}out.push("<p>"+inline(l)+"</p>")}
    });
    if(inList)out.push("</ul>");if(inCode)out.push("</pre>");
    return out.join("");
  }
  el.innerHTML='<div class="row">'+field("Markdown",'<textarea id="mdIn" class="mono"># Hello\n\nWrite **bold**, *italic* and `code`.\n\n- First point\n- Second point\n\n> A wise quote</textarea>')+
   '<div class="field"><label class="f">Preview</label><div class="md-out" id="mdOut"></div></div></div>'+
   '<div class="btnrow"><button class="btn small" id="mdCopy">Copy Markdown</button><button class="btn small ghost" id="mdDl">Download .md</button></div>';
  function run(){$("#mdOut",el).innerHTML=md($("#mdIn",el).value)}
  $("#mdIn",el).addEventListener("input",run);run();
  $("#mdCopy",el).addEventListener("click",function(){copyText($("#mdIn",el).value)});
  $("#mdDl",el).addEventListener("click",function(){downloadText($("#mdIn",el).value,"document.md")});
};
RENDER["morse-code"]=function(el){
  var MAP={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-","_":"..--.-",'"':".-..-.","$":"...-..-","@":".--.-."};
  var REV={};Object.keys(MAP).forEach(function(k){REV[MAP[k]]=k});
  textTool(el,{inputLabel:"Text or Morse code",placeholder:"HELLO  or  .... . .-.. .-.. ---",
   buttons:[
    {label:"Text → Morse",fn:function(s){return s.toUpperCase().split("").map(function(c){return c===" "?"/":(MAP[c]||"")}).filter(Boolean).join(" ")}},
    {label:"Morse → Text",fn:function(s){return s.trim().split(/\s*\/\s*|\s{3,}/).map(function(w){return w.trim().split(/\s+/).map(function(code){return REV[code]||"�"}).join("")}).join(" ")}},
    {label:"▶ Play sound",ghost:true,fn:function(s){
      var morse=/^[.\-\/\s]+$/.test(s.trim())?s:s.toUpperCase().split("").map(function(c){return c===" "?"/":(MAP[c]||"")}).join(" ");
      var ctx=new (window.AudioContext||window.webkitAudioContext)(),t=ctx.currentTime+0.05,unit=0.09;
      morse.split("").forEach(function(c){
        if(c==="."||c==="-"){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=650;
          g.gain.setValueAtTime(0.001,t);g.gain.exponentialRampToValueAtTime(0.25,t+0.01);
          var dur=c==="."?unit:unit*3;g.gain.exponentialRampToValueAtTime(0.001,t+dur);
          o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+dur+0.02);t+=dur+unit}
        else if(c===" ")t+=unit*2; else if(c==="/")t+=unit*6;
      });
      return morse;
    }}
   ]});
};


/* ============ CALCULATORS ============ */
function need(){for(var i=0;i<arguments.length;i++)if(!isFinite(arguments[i]))throw new Error("Enter numbers in all fields to see the result.")}
RENDER["percentage"]=function(el){
  calcTool(el,
   '<div class="row">'+field("Percentage (%)",num("pPct",15))+field("Of number",num("pOf",2000))+'</div>'+
   '<div class="row">'+field("Value A (old / part)",num("pA",80))+field("Value B (new / whole)",num("pB",100))+'</div>',
   function(){
     var pct=numVal("pPct"),of=numVal("pOf"),a=numVal("pA"),b=numVal("pB");need(pct,of,a,b);
     var part=pct/100*of,share=b?a/b*100:NaN,change=a?(b-a)/Math.abs(a)*100:NaN;
     return '<div class="big">'+fmt(pct)+'% of '+fmt(of)+' = '+fmt(part)+'</div>'+
      '<p>'+fmt(a)+' is <b>'+fmt(share)+'%</b> of '+fmt(b)+'.</p>'+
      '<p>Change from '+fmt(a)+' to '+fmt(b)+': <b>'+(change>=0?"+":"")+fmt(change)+'%</b> ('+(b-a>=0?"+":"")+fmt(b-a)+').</p>';
   });
};
RENDER["discount"]=function(el){
  calcTool(el,'<div class="row">'+field("Original price",num("dPrice",5000))+field("Discount (%)",num("dPct",25))+'</div>'+
   field("Extra discount (%) — optional",num("dPct2",0)),
   function(){
     var p=numVal("dPrice"),d=numVal("dPct"),d2=numVal("dPct2")||0;need(p,d);
     var after=p*(1-d/100)*(1-d2/100);
     return '<div class="big">You pay '+fmt(after)+'</div><p>You save <b>'+fmt(p-after)+'</b> on '+fmt(p)+
      (d2?' (combined discount '+fmt((1-(1-d/100)*(1-d2/100))*100)+'%)':'')+'.</p>';
   });
};
RENDER["bmi"]=function(el){
  calcTool(el,'<div class="row">'+field("Height",num("bH",170))+field("Height unit",sel("bHU",[["cm","Centimetres"],["in","Inches"],["ft","Feet (decimal)"]]))+'</div>'+
   '<div class="row">'+field("Weight",num("bW",68))+field("Weight unit",sel("bWU",[["kg","Kilograms"],["lb","Pounds"]]))+'</div>',
   function(){
     var h=numVal("bH"),w=numVal("bW");need(h,w);
     var hm=val("bHU")==="cm"?h/100:val("bHU")==="in"?h*0.0254:h*0.3048;
     var kg=val("bWU")==="kg"?w:w*0.453592;
     if(hm<=0||kg<=0)throw new Error("Height and weight must be greater than zero.");
     var bmi=kg/(hm*hm);
     var cat=bmi<18.5?"Underweight":bmi<25?"Healthy range":bmi<30?"Overweight":"Obese range";
     var lo=18.5*hm*hm,hi=24.9*hm*hm;
     return '<div class="big">BMI '+fmt(bmi,1)+' — '+cat+'</div><p>For your height, the standard healthy weight range is about <b>'+fmt(lo,1)+'–'+fmt(hi,1)+' kg</b>.</p><p class="note">General information only, not medical advice.</p>';
   });
};
RENDER["age-calculator"]=function(el){
  var today=new Date().toISOString().slice(0,10);
  calcTool(el,'<div class="row">'+field("Date of birth",'<input type="date" id="aDob" value="2000-01-15">')+
   field("Calculate age on",'<input type="date" id="aOn" value="'+today+'">')+'</div>',
   function(){
     var dob=new Date(val("aDob")+"T00:00:00"),on=new Date(val("aOn")+"T00:00:00");
     if(isNaN(dob)||isNaN(on))throw new Error("Choose both dates.");
     if(on<dob)throw new Error("The second date is before the date of birth.");
     var y=on.getFullYear()-dob.getFullYear(),m=on.getMonth()-dob.getMonth(),d=on.getDate()-dob.getDate();
     if(d<0){m--;d+=new Date(on.getFullYear(),on.getMonth(),0).getDate()}
     if(m<0){y--;m+=12}
     var days=Math.floor((on-dob)/86400000);
     var next=new Date(on.getFullYear(),dob.getMonth(),dob.getDate());
     if(next<=on)next=new Date(on.getFullYear()+1,dob.getMonth(),dob.getDate());
     var toNext=Math.ceil((next-on)/86400000);
     return '<div class="big">'+y+' years, '+m+' months, '+d+' days</div>'+
      '<p>Total days lived: <b>'+fmt(days,0)+'</b> · Next birthday in <b>'+toNext+' days</b> ('+next.toDateString()+').</p>';
   });
};
RENDER["date-difference"]=function(el){
  var today=new Date(),laterD=new Date(Date.now()+30*86400000);
  calcTool(el,'<div class="row">'+field("Start date",'<input type="date" id="ddA" value="'+today.toISOString().slice(0,10)+'">')+
   field("End date",'<input type="date" id="ddB" value="'+laterD.toISOString().slice(0,10)+'">')+'</div>',
   function(){
     var a=new Date(val("ddA")+"T00:00:00"),b=new Date(val("ddB")+"T00:00:00");
     if(isNaN(a)||isNaN(b))throw new Error("Choose both dates.");
     var days=Math.round(Math.abs(b-a)/86400000);
     var y=Math.floor(days/365.25),rem=days-Math.floor(y*365.25),mo=Math.floor(rem/30.44),dd=Math.round(rem-mo*30.44);
     return '<div class="big">'+fmt(days,0)+' days</div><p>That is about <b>'+y+' years, '+mo+' months, '+dd+' days</b>, or '+fmt(days/7,1)+' weeks.</p>';
   });
};
RENDER["emi"]=function(el){
  calcTool(el,'<div class="row3">'+field("Loan amount",num("eAmt",1000000))+field("Annual interest rate (%)",num("eRate",12))+
   field("Term (years)",num("eYears",5))+'</div>',
   function(){
     var p=numVal("eAmt"),rate=numVal("eRate"),yrs=numVal("eYears");need(p,rate,yrs);
     var n=Math.round(yrs*12),r=rate/1200;
     if(p<=0||n<=0)throw new Error("Amount and term must be greater than zero.");
     var emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
     return '<div class="big">Monthly EMI: '+fmt(emi)+'</div>'+
      '<p>Total interest: <b>'+fmt(emi*n-p)+'</b> · Total repayment: <b>'+fmt(emi*n)+'</b> over '+n+' months.</p>'+
      '<p class="note">Estimate using the reducing-balance formula. Bank fees may apply.</p>';
   });
};
RENDER["gst-vat"]=function(el){
  calcTool(el,'<div class="row">'+field("Amount",num("gAmt",1000))+
   field("Tax rate",sel("gRate",[["5","5% — UAE VAT / GST slab"],["12","12% — GST"],["18","18% — GST"],["28","28% — GST"],["custom","Custom rate…"]]))+'</div>'+
   '<div class="row">'+field("Custom rate (%)",num("gCustom",5))+
   field("Mode",sel("gMode",[["add","Add tax to amount"],["remove","Amount already includes tax"]]))+'</div>',
   function(){
     var amt=numVal("gAmt");need(amt);
     var rate=val("gRate")==="custom"?numVal("gCustom"):parseFloat(val("gRate"));need(rate);
     if(val("gMode")==="add"){
       var tax=amt*rate/100;
       return '<div class="big">Total with tax: '+fmt(amt+tax)+'</div><p>Net '+fmt(amt)+' + '+fmt(rate)+'% tax ('+fmt(tax)+') = <b>'+fmt(amt+tax)+'</b>.</p>';
     }
     var net=amt/(1+rate/100);
     return '<div class="big">Net amount: '+fmt(net)+'</div><p>'+fmt(amt)+' includes '+fmt(rate)+'% tax of <b>'+fmt(amt-net)+'</b>.</p>';
   });
};
RENDER["currency-converter"]=function(el){
  calcTool(el,'<div class="row">'+field("From currency",sel("cFrom",["AED","PKR","USD","SAR","INR","GBP","EUR"]))+
   field("To currency",sel("cTo",["PKR","AED","USD","SAR","INR","GBP","EUR"],"PKR"))+'</div>'+
   '<div class="row3">'+field("Amount",num("cAmt",1000))+
   field("Exchange rate (1 from = ? to)",num("cRate","","e.g. type today's quoted rate"))+
   field("Fee (%) — optional",num("cFee",0))+'</div>'+
   '<p class="note">We never invent a “live” rate. Type the rate your bank or exchange house quoted today, and the conversion is exact.</p>',
   function(){
     var amt=numVal("cAmt"),rate=numVal("cRate"),fee=numVal("cFee")||0;
     if(!isFinite(amt))throw new Error("Enter an amount.");
     if(!isFinite(rate)||rate<=0)throw new Error("Enter today's exchange rate to convert — for example, if 1 AED = 76 PKR today, type 76.");
     var gross=amt*rate,net=gross*(1-fee/100);
     return '<div class="big">'+fmt(amt)+' '+val("cFrom")+' = '+fmt(net)+' '+val("cTo")+'</div>'+
      '<p>At your rate of '+fmt(rate,4)+(fee?', after '+fmt(fee)+'% fee ('+fmt(gross-net)+' '+val("cTo")+')':'')+'.</p>'+
      '<p>Reverse: 1 '+val("cTo")+' = '+fmt(1/rate,6)+' '+val("cFrom")+'.</p>';
   });
};
RENDER["gratuity"]=function(el){
  calcTool(el,'<div class="row3">'+field("Basic monthly salary (AED)",num("grSal",4000))+
   field("Years of service",num("grY",6,"6","1"))+field("Extra months",num("grM",0,"0","1"))+'</div>'+
   '<p class="note">Based on basic salary only (without allowances): 21 days per year for the first 5 years, 30 days per year after that, capped at 2 years of pay.</p>',
   function(){
     var sal=numVal("grSal"),y=numVal("grY")||0,m=numVal("grM")||0;need(sal);
     var years=y+m/12;
     if(sal<=0||years<=0)throw new Error("Enter salary and service length.");
     if(years<1)return '<div class="big">AED 0</div><p>Gratuity usually requires at least one year of service.</p>';
     var daily=sal/30,days=Math.min(years,5)*21+Math.max(0,years-5)*30;
     var amount=Math.min(daily*days,sal*24);
     return '<div class="big">Estimated gratuity: AED '+fmt(amount)+'</div>'+
      '<p>'+fmt(years,2)+' years → '+fmt(days,1)+' days of basic pay at AED '+fmt(daily)+' per day.</p>'+
      '<p class="note">Estimate only. Contract type and current UAE labour rules can change the result.</p>';
   });
};
RENDER["unit-converter"]=function(el){
  var UNITS={
   "Length":{m:1,km:1000,cm:0.01,mm:0.001,"inch":0.0254,foot:0.3048,yard:0.9144,mile:1609.344},
   "Weight":{kg:1,g:0.001,tonne:1000,lb:0.453592,oz:0.0283495,maund:37.3242,seer:0.9331},
   "Area (marla/kanal)":{"sq ft":1,"sq metre":10.7639,"sq yard (gaz)":9,marla:272.25,kanal:5445,acre:43560,hectare:107639},
   "Volume":{litre:1,millilitre:0.001,"US gallon":3.78541,"imperial gallon":4.54609,"cubic metre":1000},
   "Data":{MB:1,KB:0.001,GB:1000,TB:1000000,bytes:0.000001}
  };
  el.innerHTML='<div class="row3">'+field("Category",sel("uCat",Object.keys(UNITS).concat(["Temperature"])))+
   field("Value",num("uVal",1))+field("From",'<select id="uFrom"></select>')+'</div>'+
   field("To",'<select id="uTo"></select>')+resultBox();
  function fillUnits(){
    var cat=val("uCat");
    var units=cat==="Temperature"?["Celsius","Fahrenheit","Kelvin"]:Object.keys(UNITS[cat]);
    $("#uFrom",el).innerHTML=units.map(function(u){return '<option>'+u+'</option>'}).join("");
    $("#uTo",el).innerHTML=units.map(function(u,i){return '<option'+(i===1?" selected":"")+'>'+u+'</option>'}).join("");
  }
  function run(){
    var cat=val("uCat"),v=numVal("uVal"),from=val("uFrom"),to=val("uTo");
    if(!isFinite(v)){setRes('<p class="err">Enter a value.</p>');return}
    var out;
    if(cat==="Temperature"){
      var c=from==="Celsius"?v:from==="Fahrenheit"?(v-32)*5/9:v-273.15;
      out=to==="Celsius"?c:to==="Fahrenheit"?c*9/5+32:c+273.15;
    }else out=v*UNITS[cat][from]/UNITS[cat][to];
    setRes('<div class="big">'+fmt(v,6)+' '+esc(from)+' = '+fmt(out,6)+' '+esc(to)+'</div>'+
      (cat.indexOf("Area")===0?'<p class="note">1 kanal = 20 marla · 1 acre = 8 kanal · 1 marla = 272.25 sq ft.</p>':""));
  }
  $("#uCat",el).addEventListener("change",function(){fillUnits();run()});
  ["uVal","uFrom","uTo"].forEach(function(id){$("#"+id,el).addEventListener("input",run);$("#"+id,el).addEventListener("change",run)});
  fillUnits();run();
};
RENDER["scientific-calculator"]=function(el){
  el.innerHTML=field("Expression",'<input type="text" id="sExpr" class="mono" placeholder="e.g. sin(30) + sqrt(144) * 2^3" autocomplete="off">')+
   '<div class="calc-grid" id="sPad"></div>'+resultBox();
  var keys=["7","8","9","÷","C","4","5","6","×","⌫","1","2","3","−","(","0",".","π","+ ",")","sin(","cos(","tan(","sqrt(","^","log(","ln(","e","%","="];
  /* build pad */
  var pad=$("#sPad",el),expr=$("#sExpr",el);
  ["7","8","9","/","C","4","5","6","*","⌫","1","2","3","-","(","0",".","pi","+ ",")","sin(","cos(","tan(","sqrt(","^","log(","ln(","e","%","="].forEach(function(k){
    var b=document.createElement("button");b.textContent=k.trim()==="pi"?"π":k;
    if("/*-+%^".indexOf(k)>-1||/\(/.test(k))b.className="op";
    if(k==="=")b.className="eq";
    b.addEventListener("click",function(){
      if(k==="C")expr.value="";
      else if(k==="⌫")expr.value=expr.value.slice(0,-1);
      else if(k==="=")evaluate();
      else expr.value+=k;
      expr.focus();
    });
    pad.appendChild(b);
  });
  function evaluate(){
    try{var v=parseExpr(expr.value);setRes('<div class="big">= '+fmt(v,10)+'</div>')}
    catch(e){setRes('<p class="err">'+esc(e.message)+'</p>')}
  }
  expr.addEventListener("keydown",function(e){if(e.key==="Enter")evaluate()});
  function parseExpr(src){
    var s=src.replace(/\s+/g,"").toLowerCase(),i=0;
    if(!s)throw new Error("Type an expression first.");
    function peek(){return s[i]}
    function parseAdd(){var v=parseMul();while(peek()==="+"||peek()==="-"){var op=s[i++];var r=parseMul();v=op==="+"?v+r:v-r}return v}
    function parseMul(){var v=parsePow();while(peek()==="*"||peek()==="/"||peek()==="%"){var op=s[i++];var r=parsePow();v=op==="*"?v*r:op==="/"?v/r:v%r}return v}
    function parsePow(){var v=parseUnary();if(peek()==="^"){i++;v=Math.pow(v,parsePow())}return v}
    function parseUnary(){if(peek()==="-"){i++;return -parseUnary()}if(peek()==="+"){i++;return parseUnary()}return parseAtom()}
    function parseAtom(){
      if(peek()==="("){i++;var v=parseAdd();if(peek()!==")")throw new Error("Missing closing bracket.");i++;return v}
      var m=s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
      if(m){i+=m[0].length;return parseFloat(m[0])}
      m=s.slice(i).match(/^(sin|cos|tan|asin|acos|atan|sqrt|log|ln|abs|pi|e)/);
      if(m){var name=m[0];i+=name.length;
        if(name==="pi")return Math.PI; if(name==="e")return Math.E;
        if(peek()!=="(")throw new Error(name+" needs brackets, like "+name+"(30).");
        i++;var arg=parseAdd();if(peek()!==")")throw new Error("Missing closing bracket.");i++;
        var rad=arg*Math.PI/180;
        return {sin:Math.sin(rad),cos:Math.cos(rad),tan:Math.tan(rad),
          asin:Math.asin(arg)*180/Math.PI,acos:Math.acos(arg)*180/Math.PI,atan:Math.atan(arg)*180/Math.PI,
          sqrt:Math.sqrt(arg),log:Math.log10(arg),ln:Math.log(arg),abs:Math.abs(arg)}[name];
      }
      throw new Error("Could not understand “"+src+"”. Use numbers, + − × ÷, brackets, sin, cos, sqrt, log.");
    }
    var v=parseAdd();
    if(i<s.length)throw new Error("Unexpected character: "+s[i]);
    if(!isFinite(v))throw new Error("Result is not a finite number.");
    return v;
  }
};
RENDER["fraction-calculator"]=function(el){
  calcTool(el,'<div class="row3">'+field("First fraction (a/b)",txt("fA","3/4","3/4"))+
   field("Operation",sel("fOp",[["+","Add (+)"],["-","Subtract (−)"],["*","Multiply (×)"],["/","Divide (÷)"]]))+
   field("Second fraction (c/d)",txt("fB","1/2","1/2"))+'</div>',
   function(){
     function parse(s){var m=String(s).trim().match(/^(-?\d+)\s*(?:\/\s*(-?\d+))?$/);if(!m)throw new Error("Write fractions like 3/4.");
       var d=m[2]?parseInt(m[2]):1;if(d===0)throw new Error("Denominator cannot be zero.");return [parseInt(m[1]),d]}
     function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
     var A=parse(val("fA")),B=parse(val("fB")),op=val("fOp"),n,d;
     if(op==="+"){n=A[0]*B[1]+B[0]*A[1];d=A[1]*B[1]}
     else if(op==="-"){n=A[0]*B[1]-B[0]*A[1];d=A[1]*B[1]}
     else if(op==="*"){n=A[0]*B[0];d=A[1]*B[1]}
     else{if(B[0]===0)throw new Error("Cannot divide by zero.");n=A[0]*B[1];d=A[1]*B[0]}
     if(d<0){n=-n;d=-d}
     var g=gcd(n,d);n/=g;d/=g;
     var mixed=d!==1&&Math.abs(n)>d?Math.trunc(n/d)+" "+Math.abs(n%d)+"/"+d:null;
     return '<div class="big">'+n+(d!==1?"/"+d:"")+'</div><p>Decimal: <b>'+fmt(n/d,6)+'</b>'+(mixed?' · Mixed number: <b>'+mixed+'</b>':"")+'</p>';
   });
};
RENDER["roman-numeral"]=function(el){
  calcTool(el,'<div class="row">'+field("Number (1–3999)",num("rNum",2026,"2026","1"))+
   field("Or Roman numeral",txt("rRom","MMXXVI"))+'</div>',
   function(){
     var TABLE=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
     var rom=val("rRom").trim().toUpperCase(),out=[];
     if(rom){
       var vals={I:1,V:5,X:10,L:50,C:100,D:500,M:1000},total=0;
       for(var i=0;i<rom.length;i++){var cur=vals[rom[i]];if(!cur)throw new Error("Use only I, V, X, L, C, D, M.");
         total+=cur<(vals[rom[i+1]]||0)?-cur:cur}
       out.push('<div class="big">'+esc(rom)+' = '+fmt(total,0)+'</div>');
     }
     var n=parseInt(val("rNum"));
     if(isFinite(n)){
       if(n<1||n>3999)throw new Error("Roman numerals here cover 1 to 3999.");
       var s="",x=n;TABLE.forEach(function(p){while(x>=p[0]){s+=p[1];x-=p[0]}});
       out.push('<div class="big">'+n+' = '+s+'</div>');
     }
     if(!out.length)throw new Error("Enter a number or a Roman numeral.");
     return out.join("");
   });
};
RENDER["binary-hex"]=function(el){
  calcTool(el,'<div class="row">'+field("Value",txt("bhVal","255"))+
   field("Input base",sel("bhBase",[["10","Decimal"],["2","Binary"],["16","Hexadecimal"],["8","Octal"]]))+'</div>',
   function(){
     var raw=val("bhVal").trim().replace(/^0x/i,""),base=parseInt(val("bhBase"));
     if(!raw)throw new Error("Enter a value.");
     var n=parseInt(raw,base);
     if(!isFinite(n)||n<0)throw new Error("That value is not valid in the chosen base.");
     return '<div class="big">'+fmt(n,0)+' (decimal)</div>'+
      '<p>Binary: <b class="mono">'+n.toString(2)+'</b><br>Hexadecimal: <b>'+n.toString(16).toUpperCase()+'</b><br>Octal: <b>'+n.toString(8)+'</b></p>';
   });
};


/* ============ IMAGE & DOCUMENT TOOLS ============ */
function requirePdfLib(){
  if(!window.PDFLib)throw new Error("The PDF library could not load. Check your internet connection and refresh — it is only needed once.");
  return window.PDFLib;
}
function loadScript(src){
  return new Promise(function(resolve,reject){
    var s=document.createElement("script");s.src=src;
    s.onload=resolve;s.onerror=function(){reject(new Error("Could not load a required library. Check your connection and try again."))};
    document.head.appendChild(s);
  });
}
function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  return loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js").then(function(){
    window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    return window.pdfjsLib;
  });
}
/* compress a canvas to <= targetBytes as JPEG, scaling down only if needed */
function compressCanvasToKB(sourceCanvas,targetBytes){
  var scale=1;
  function attempt(){
    var w=Math.max(50,Math.round(sourceCanvas.width*scale)),h=Math.max(50,Math.round(sourceCanvas.height*scale));
    var c=document.createElement("canvas");c.width=w;c.height=h;
    var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(sourceCanvas,0,0,w,h);
    var lo=0.05,hi=0.95,best=null,steps=0;
    function step(){
      if(steps>=9||hi-lo<0.02)return Promise.resolve(best);
      steps++;var q=(lo+hi)/2;
      return canvasBlob(c,"image/jpeg",q).then(function(b){
        if(b.size<=targetBytes){best={blob:b,canvas:c,quality:q};lo=q}else hi=q;
        return step();
      });
    }
    return step().then(function(found){
      if(found)return found;
      if(scale>0.18){scale*=0.82;return attempt()}
      return canvasBlob(c,"image/jpeg",0.05).then(function(b){return{blob:b,canvas:c,quality:0.05,over:true}});
    });
  }
  return attempt();
}
function singleImageTool(el,acceptLabel,setup){
  el.innerHTML=dropHTML("image/*",false,acceptLabel)+'<div id="controls"></div><div id="out"></div>';
  bindDrop(el,function(files){
    loadImg(files[0]).then(function(r){
      $("#fileArea",el).innerHTML='<img class="preview-img" src="'+r.url+'" alt="Your uploaded image">'+
       '<p class="note" style="text-align:center">'+esc(r.file.name)+' · '+r.img.naturalWidth+'×'+r.img.naturalHeight+' px · '+humanSize(r.file.size)+'</p>';
      setup(r,$("#controls",el),$("#out",el));
    }).catch(function(e){$("#out",el).innerHTML='<p class="err">'+esc(e.message)+'</p>'});
  });
}
RENDER["resize-to-kb"]=function(el){
  singleImageTool(el,"Tap to choose a photo",function(r,controls,out){
    controls.innerHTML='<div class="btnrow" id="kbPresets">'+[20,50,100,200].map(function(k){
        return '<button class="btn small'+(k===50?"":" ghost")+'" data-kb="'+k+'">'+k+' KB</button>'}).join("")+'</div>'+
      '<div class="row">'+field("Target size (KB)",num("kbTarget",50,"50","1"))+
      '<div class="field"><label class="f">&nbsp;</label><button class="btn" id="kbGo" style="width:100%">Compress to target</button></div></div>'+
      '<p class="note">Typical portal limits are 20–100 KB, but every form sets its own rule — use the exact limit written on your form.</p>';
    $$("#kbPresets button",controls).forEach(function(b){b.addEventListener("click",function(){
      $("#kbTarget",controls).value=b.getAttribute("data-kb");
      $$("#kbPresets button",controls).forEach(function(x){x.classList.add("ghost")});b.classList.remove("ghost");
    })});
    $("#kbGo",controls).addEventListener("click",function(){
      var kb=parseFloat($("#kbTarget",controls).value);
      if(!isFinite(kb)||kb<3){out.innerHTML='<p class="err">Enter a target of at least 3 KB.</p>';return}
      out.innerHTML='<p class="note">Compressing…</p>';
      var src=drawToCanvas(r.img,r.img.naturalWidth,r.img.naturalHeight,"#fff");
      compressCanvasToKB(src,kb*1024).then(function(res){
        var url=URL.createObjectURL(res.blob);
        showDownload(out,res.blob,"photo-"+kb+"kb.jpg",
          res.canvas.width+"×"+res.canvas.height+" px"+(res.over?' · <span class="err">could not go below target without destroying quality</span>':" · under your "+kb+" KB limit ✓"),url);
      });
    });
  });
};
RENDER["image-compressor"]=function(el){
  singleImageTool(el,"Tap to choose an image",function(r,controls,out){
    controls.innerHTML='<div class="row">'+field("Quality",'<input type="range" id="qRange" min="10" max="100" value="80"><p class="note">Quality: <b id="qVal">80%</b></p>')+
     field("Maximum width (px, 0 = original)",num("qMaxW",0,"0","1"))+'</div>'+
     field("Output format",sel("qFmt",[["image/jpeg","JPEG (smallest for photos)"],["image/webp","WebP"],["image/png","PNG (lossless)"]]))+
     '<div class="btnrow"><button class="btn" id="qGo">Compress image</button></div>';
    $("#qRange",controls).addEventListener("input",function(){$("#qVal",controls).textContent=this.value+"%"});
    $("#qGo",controls).addEventListener("click",function(){
      var maxW=parseInt($("#qMaxW",controls).value)||0;
      var scale=maxW&&r.img.naturalWidth>maxW?maxW/r.img.naturalWidth:1;
      var fmt=$("#qFmt",controls).value;
      var c=drawToCanvas(r.img,r.img.naturalWidth*scale,r.img.naturalHeight*scale,fmt==="image/jpeg"?"#fff":null);
      canvasBlob(c,fmt,parseInt($("#qRange",controls).value)/100).then(function(b){
        var ext=fmt==="image/png"?"png":fmt==="image/webp"?"webp":"jpg";
        var saved=r.file.size?Math.round((1-b.size/r.file.size)*100):0;
        showDownload(out,b,"compressed."+ext,c.width+"×"+c.height+" px · was "+humanSize(r.file.size)+(saved>0?" · "+saved+"% smaller":""),URL.createObjectURL(b));
      });
    });
  });
};
RENDER["image-resizer"]=function(el){
  singleImageTool(el,"Tap to choose an image",function(r,controls,out){
    var ratio=r.img.naturalWidth/r.img.naturalHeight;
    controls.innerHTML='<div class="row3">'+field("Width",num("rW",r.img.naturalWidth,"","1"))+
     field("Height",num("rH",r.img.naturalHeight,"","1"))+
     field("Unit",sel("rUnit",[["px","Pixels"],["mm","Millimetres (300 DPI)"],["cm","Centimetres (300 DPI)"]]))+'</div>'+
     '<div class="checks"><label><input type="checkbox" id="rLock" checked> Lock aspect ratio</label></div>'+
     '<div class="btnrow"><button class="btn small ghost" data-preset="413x531">Passport 413×531</button>'+
     '<button class="btn small ghost" data-preset="600x600">Square 600×600</button>'+
     '<button class="btn small ghost" data-preset="1080x1080">1080×1080</button>'+
     '<button class="btn small ghost" data-preset="1280x720">1280×720</button></div>'+
     '<div class="btnrow"><button class="btn" id="rGo">Resize image</button></div>';
    var wIn=$("#rW",controls),hIn=$("#rH",controls);
    wIn.addEventListener("input",function(){if($("#rLock",controls).checked&&val("rUnit")==="px")hIn.value=Math.round(wIn.value/ratio)});
    hIn.addEventListener("input",function(){if($("#rLock",controls).checked&&val("rUnit")==="px")wIn.value=Math.round(hIn.value*ratio)});
    $$("[data-preset]",controls).forEach(function(b){b.addEventListener("click",function(){
      var p=b.getAttribute("data-preset").split("x");$("#rUnit",controls).value="px";wIn.value=p[0];hIn.value=p[1];
    })});
    $("#rGo",controls).addEventListener("click",function(){
      var unit=val("rUnit"),factor=unit==="px"?1:unit==="mm"?300/25.4:300/2.54;
      var w=Math.round(parseFloat(wIn.value)*factor),h=Math.round(parseFloat(hIn.value)*factor);
      if(!w||!h||w<1||h<1){out.innerHTML='<p class="err">Enter a valid width and height.</p>';return}
      var c=drawToCanvas(r.img,w,h,null);
      canvasBlob(c,"image/jpeg",0.92).then(function(b){
        showDownload(out,b,"resized-"+w+"x"+h+".jpg",w+"×"+h+" px",URL.createObjectURL(b));
      });
    });
  });
};
RENDER["image-converter"]=function(el){
  singleImageTool(el,"Tap to choose an image",function(r,controls,out){
    controls.innerHTML=field("Convert to",sel("cvFmt",[["image/png","PNG"],["image/jpeg","JPG"],["image/webp","WebP"]]))+
     '<div class="btnrow"><button class="btn" id="cvGo">Convert</button></div>';
    $("#cvGo",controls).addEventListener("click",function(){
      var fmt=val("cvFmt");
      var c=drawToCanvas(r.img,r.img.naturalWidth,r.img.naturalHeight,fmt==="image/jpeg"?"#fff":null);
      canvasBlob(c,fmt,0.92).then(function(b){
        var ext=fmt.split("/")[1].replace("jpeg","jpg");
        showDownload(out,b,"converted."+ext,c.width+"×"+c.height+" px",URL.createObjectURL(b));
      });
    });
  });
};
RENDER["image-cropper"]=function(el){
  singleImageTool(el,"Tap to choose an image",function(r,controls,out){
    controls.innerHTML='<div class="row">'+field("Crop shape",sel("crRatio",[["1","Square 1:1"],["1.333","4:3"],["1.778","16:9"],["0.8","4:5 portrait"],["0.778","35×45 passport"]]))+
     field("Zoom",'<input type="range" id="crZoom" min="100" max="300" value="100">')+'</div>'+
     '<div class="row">'+field("Move left / right",'<input type="range" id="crX" min="-100" max="100" value="0">')+
     field("Move up / down",'<input type="range" id="crY" min="-100" max="100" value="0">')+'</div>'+
     '<div id="crPrev" style="text-align:center"></div><div class="btnrow"><button class="btn" id="crGo">Crop &amp; download</button></div>';
    function makeCanvas(){
      var ratio=parseFloat(val("crRatio")),zoom=parseInt(val("crZoom"))/100;
      var baseW=Math.min(r.img.naturalWidth,r.img.naturalHeight*ratio);
      var cw=baseW/zoom,ch=cw/ratio;
      var maxX=r.img.naturalWidth-cw,maxY=r.img.naturalHeight-ch;
      var sx=maxX/2+parseInt(val("crX"))/100*maxX/2,sy=maxY/2+parseInt(val("crY"))/100*maxY/2;
      sx=Math.max(0,Math.min(maxX,sx));sy=Math.max(0,Math.min(maxY,sy));
      var c=document.createElement("canvas");c.width=Math.round(cw);c.height=Math.round(ch);
      c.getContext("2d").drawImage(r.img,sx,sy,cw,ch,0,0,c.width,c.height);
      return c;
    }
    function preview(){var c=makeCanvas();$("#crPrev",controls).innerHTML='<img class="preview-img" src="'+c.toDataURL("image/jpeg",0.85)+'" alt="Crop preview"><p class="note">'+c.width+"×"+c.height+" px</p>"}
    $$("input,select",controls).forEach(function(i){i.addEventListener("input",preview)});
    preview();
    $("#crGo",controls).addEventListener("click",function(){
      var c=makeCanvas();
      canvasBlob(c,"image/jpeg",0.92).then(function(b){showDownload(out,b,"cropped.jpg",c.width+"×"+c.height+" px",URL.createObjectURL(b))});
    });
  });
};
RENDER["background-changer"]=function(el){
  singleImageTool(el,"Tap to choose a photo with a plain background",function(r,controls,out){
    controls.innerHTML='<div class="row">'+field("New background",sel("bgCol",[["#ffffff","White"],["#3b82c4","Blue (ID style)"],["transparent","Transparent (PNG)"],["#f3f4f6","Light grey"]]))+
     field("Tolerance (higher removes more)",'<input type="range" id="bgTol" min="10" max="120" value="45">')+'</div>'+
     '<div class="btnrow"><button class="btn" id="bgGo">Change background</button></div>'+
     '<p class="note">Works best when the original background is one plain colour, like a wall. Check edges around hair before submitting.</p>';
    $("#bgGo",controls).addEventListener("click",function(){
      out.innerHTML='<p class="note">Processing…</p>';
      setTimeout(function(){
        var scale=Math.min(1,1400/Math.max(r.img.naturalWidth,r.img.naturalHeight));
        var w=Math.round(r.img.naturalWidth*scale),h=Math.round(r.img.naturalHeight*scale);
        var c=drawToCanvas(r.img,w,h,null),x=c.getContext("2d");
        var data=x.getImageData(0,0,w,h),px=data.data;
        /* background colour = average of four corners */
        var corners=[[2,2],[w-3,2],[2,h-3],[w-3,h-3]],bg=[0,0,0];
        corners.forEach(function(p){var i=(p[1]*w+p[0])*4;bg[0]+=px[i]/4;bg[1]+=px[i+1]/4;bg[2]+=px[i+2]/4});
        var tol=parseInt(val("bgTol")),tol2=tol*tol*3;
        var visited=new Uint8Array(w*h),stack=[];
        for(var i=0;i<w;i++){stack.push(i);stack.push((h-1)*w+i)}
        for(var j=0;j<h;j++){stack.push(j*w);stack.push(j*w+w-1)}
        while(stack.length){
          var idx=stack.pop();if(visited[idx])continue;visited[idx]=1;
          var o=idx*4,dr=px[o]-bg[0],dg=px[o+1]-bg[1],db=px[o+2]-bg[2];
          if(dr*dr+dg*dg+db*db>tol2)continue;
          px[o+3]=0;
          var cx=idx%w,cy=(idx/w)|0;
          if(cx>0)stack.push(idx-1);if(cx<w-1)stack.push(idx+1);
          if(cy>0)stack.push(idx-w);if(cy<h-1)stack.push(idx+w);
        }
        x.putImageData(data,0,0);
        var choice=val("bgCol");
        if(choice==="transparent"){
          canvasBlob(c,"image/png").then(function(b){showDownload(out,b,"background-removed.png",w+"×"+h+" px · transparent",URL.createObjectURL(b))});
        }else{
          var c2=document.createElement("canvas");c2.width=w;c2.height=h;
          var x2=c2.getContext("2d");x2.fillStyle=choice;x2.fillRect(0,0,w,h);x2.drawImage(c,0,0);
          canvasBlob(c2,"image/jpeg",0.92).then(function(b){showDownload(out,b,"new-background.jpg",w+"×"+h+" px",URL.createObjectURL(b))});
        }
      },30);
    });
  });
};
RENDER["image-to-base64"]=function(el){
  el.innerHTML=dropHTML("image/*",false,"Tap to choose an image")+
   field("Base64 data string",'<textarea id="b64Out" class="mono" readonly placeholder="Your Base64 string will appear here…"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="b64Copy">Copy Base64</button><button class="btn small ghost" id="b64Html">Copy as &lt;img&gt; tag</button></div>'+
   '<h3 style="margin:22px 0 10px">Decode Base64 to image</h3>'+
   field("Paste a Base64 string or data URL",'<textarea id="b64In" class="mono" placeholder="data:image/png;base64,…"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="b64Decode">Show image</button></div><div id="b64Prev"></div>';
  bindDrop(el,function(files){
    var f=files[0],reader=new FileReader();
    reader.onload=function(){
      $("#b64Out",el).value=reader.result;
      $("#fileArea",el).innerHTML='<img class="preview-img" src="'+reader.result+'" alt="Preview of your uploaded image"><p class="note" style="text-align:center">'+esc(f.name)+' · '+humanSize(f.size)+' · Base64 length '+reader.result.length.toLocaleString()+' characters</p>';
    };
    reader.readAsDataURL(f);
  });
  $("#b64Copy",el).addEventListener("click",function(){copyText($("#b64Out",el).value)});
  $("#b64Html",el).addEventListener("click",function(){copyText('<img src="'+$("#b64Out",el).value+'" alt="ToolSphere processed image preview">',"HTML img tag copied")});
  $("#b64Decode",el).addEventListener("click",function(){
    var s=$("#b64In",el).value.trim();
    if(!s){toast("Paste a Base64 string first");return}
    if(s.indexOf("data:")!==0)s="data:image/png;base64,"+s;
    $("#b64Prev",el).innerHTML='<img class="preview-img" src="'+esc(s)+'" alt="Preview of the decoded image" onerror="this.outerHTML=\'<p class=err>That Base64 could not be shown as an image.</p>\'">';
  });
};


/* passport, signature, ID card */
RENDER["passport-photo"]=function(el){
  var SIZES={"35x45":[413,531,"35×45 mm (Pakistan / India)"],"2x2":[600,600,"2×2 inch (US visa)"],"40x60":[472,708,"40×60 mm (UAE)"]};
  singleImageTool(el,"Tap to choose your photo",function(r,controls,out){
    controls.innerHTML='<div class="row">'+field("Photo size",sel("ppSize",Object.keys(SIZES).map(function(k){return [k,SIZES[k][2]]})))+
     field("Background colour",sel("ppBg",[["#ffffff","White"],["#3b82c4","Blue"],["#eef2f5","Light grey"]]))+'</div>'+
     '<div class="row3">'+field("Zoom",'<input type="range" id="ppZoom" min="60" max="220" value="100">')+
     field("Move left / right",'<input type="range" id="ppX" min="-100" max="100" value="0">')+
     field("Move up / down",'<input type="range" id="ppY" min="-100" max="100" value="0">')+'</div>'+
     '<div id="ppPrev" style="text-align:center"></div>'+
     '<div class="btnrow"><button class="btn" id="ppSingle">Download single photo</button>'+
     '<button class="btn ghost" id="ppSheet">Download print sheet (A4)</button>'+
     '<button class="btn ghost" id="ppKb">Download under 50 KB</button></div>'+
     '<p class="note">Tip: keep your face centred with a little space above your head. Background colour shows around the photo — for a full background change, use the Background Changer first, then come back here.</p>';
    function makeCanvas(){
      var size=SIZES[val("ppSize")],W=size[0],H=size[1];
      var c=document.createElement("canvas");c.width=W;c.height=H;
      var x=c.getContext("2d");x.fillStyle=val("ppBg");x.fillRect(0,0,W,H);
      var zoom=parseInt(val("ppZoom"))/100;
      var scale=Math.max(W/r.img.naturalWidth,H/r.img.naturalHeight)*zoom;
      var dw=r.img.naturalWidth*scale,dh=r.img.naturalHeight*scale;
      var dx=(W-dw)/2+parseInt(val("ppX"))/100*W/2,dy=(H-dh)/2+parseInt(val("ppY"))/100*H/2;
      x.drawImage(r.img,dx,dy,dw,dh);
      return c;
    }
    function preview(){
      var c=makeCanvas();
      $("#ppPrev",controls).innerHTML='<img src="'+c.toDataURL("image/jpeg",0.88)+'" alt="Passport photo preview" style="width:150px;border:1px solid var(--line);border-radius:8px"><p class="note">'+c.width+"×"+c.height+" px · "+SIZES[val("ppSize")][2]+"</p>";
    }
    $$("input,select",controls).forEach(function(i){i.addEventListener("input",preview)});
    preview();
    $("#ppSingle",controls).addEventListener("click",function(){
      var c=makeCanvas();
      canvasBlob(c,"image/jpeg",0.94).then(function(b){showDownload(out,b,"passport-photo.jpg",c.width+"×"+c.height+" px",URL.createObjectURL(b))});
    });
    $("#ppKb",controls).addEventListener("click",function(){
      compressCanvasToKB(makeCanvas(),50*1024).then(function(res){
        showDownload(out,res.blob,"passport-photo-50kb.jpg",res.canvas.width+"×"+res.canvas.height+" px · under 50 KB ✓",URL.createObjectURL(res.blob));
      });
    });
    $("#ppSheet",controls).addEventListener("click",function(){
      var photo=makeCanvas();
      var sheet=document.createElement("canvas");sheet.width=2480;sheet.height=3508; /* A4 300dpi */
      var x=sheet.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,sheet.width,sheet.height);
      var gap=40,cols=Math.floor((sheet.width+gap)/(photo.width+gap)),rows=Math.floor((sheet.height+gap)/(photo.height+gap));
      var startX=(sheet.width-(cols*photo.width+(cols-1)*gap))/2,startY=80,count=0;
      for(var row=0;row<rows;row++)for(var col=0;col<cols;col++){
        var px=startX+col*(photo.width+gap),py=startY+row*(photo.height+gap);
        x.drawImage(photo,px,py);x.strokeStyle="#ccc";x.strokeRect(px,py,photo.width,photo.height);count++;
      }
      canvasBlob(sheet,"image/jpeg",0.92).then(function(b){
        showDownload(out,b,"passport-print-sheet-a4.jpg",count+" photos on one A4 sheet — print at 100% scale",URL.createObjectURL(b));
      });
    });
  });
};
RENDER["signature-resize"]=function(el){
  singleImageTool(el,"Tap to choose your signature photo",function(r,controls,out){
    controls.innerHTML='<div class="row">'+field("Size preset",sel("sgSize",[["140x60","140×60 px (common form size)"],["200x80","200×80 px"],["300x100","300×100 px"],["custom","Custom…"]]))+
     field("Background",sel("sgBg",[["white","White (JPG)"],["transparent","Transparent (PNG)"]]))+'</div>'+
     '<div class="row">'+field("Custom width (px)",num("sgW",140,"","1"))+field("Custom height (px)",num("sgH",60,"","1"))+'</div>'+
     '<div class="btnrow"><button class="btn" id="sgGo">Resize signature</button></div>'+
     '<p class="note">Sign on plain white paper with a dark pen and photograph it straight for the cleanest result.</p>';
    $("#sgGo",controls).addEventListener("click",function(){
      var w,h;
      if(val("sgSize")==="custom"){w=parseInt(val("sgW"));h=parseInt(val("sgH"))}
      else{var p=val("sgSize").split("x");w=+p[0];h=+p[1]}
      if(!w||!h){out.innerHTML='<p class="err">Enter a valid size.</p>';return}
      var c=document.createElement("canvas");c.width=w;c.height=h;
      var x=c.getContext("2d");
      var transparent=val("sgBg")==="transparent";
      if(!transparent){x.fillStyle="#fff";x.fillRect(0,0,w,h)}
      var scale=Math.min(w/r.img.naturalWidth,h/r.img.naturalHeight);
      var dw=r.img.naturalWidth*scale,dh=r.img.naturalHeight*scale;
      x.drawImage(r.img,(w-dw)/2,(h-dh)/2,dw,dh);
      if(transparent){
        var data=x.getImageData(0,0,w,h),px=data.data;
        for(var i=0;i<px.length;i+=4){
          var lum=(px[i]+px[i+1]+px[i+2])/3;
          if(lum>225)px[i+3]=0;else if(lum>180)px[i+3]=Math.round((225-lum)/45*255);
        }
        x.putImageData(data,0,0);
        canvasBlob(c,"image/png").then(function(b){showDownload(out,b,"signature.png",w+"×"+h+" px · transparent",URL.createObjectURL(b))});
      }else{
        canvasBlob(c,"image/jpeg",0.92).then(function(b){showDownload(out,b,"signature.jpg",w+"×"+h+" px",URL.createObjectURL(b))});
      }
    });
  });
};
RENDER["id-card-photo"]=function(el){
  el.innerHTML='<div class="row"><div>'+field("Front of card",dropHTML("image/*",false,"Tap to choose FRONT photo").replace('id="drop"','id="dropF"').replace('id="fileIn"','id="fileF"').replace('id="fileArea"','id="areaF"'))+'</div>'+
   '<div>'+field("Back of card",dropHTML("image/*",false,"Tap to choose BACK photo").replace('id="drop"','id="dropB"').replace('id="fileIn"','id="fileB"').replace('id="fileArea"','id="areaB"'))+'</div></div>'+
   '<div class="btnrow"><button class="btn" id="idGo">Make A4 page</button></div><div id="idOut"></div>'+
   '<p class="note">Your ID card images never leave this device. Only share the finished page with offices you trust.</p>';
  var imgs={};
  function bindSide(dropId,fileId,areaId,key){
    var drop=$("#"+dropId,el),input=$("#"+fileId,el);
    drop.addEventListener("click",function(){input.click()});
    input.addEventListener("change",function(){
      if(!input.files.length)return;
      loadImg(input.files[0]).then(function(r){
        imgs[key]=r;
        $("#"+areaId,el).innerHTML='<img class="preview-img" src="'+r.url+'" alt="Preview of ID card '+key+' side">';
      });
    });
  }
  bindSide("dropF","fileF","areaF","front");bindSide("dropB","fileB","areaB","back");
  $("#idGo",el).addEventListener("click",function(){
    var out=$("#idOut",el);
    if(!imgs.front&&!imgs.back){out.innerHTML='<p class="err">Add at least the front photo of the card.</p>';return}
    var sheet=document.createElement("canvas");sheet.width=2480;sheet.height=3508;
    var x=sheet.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,sheet.width,sheet.height);
    var cardW=1011,cardH=638; /* 85.6 x 54 mm at 300 dpi */
    function place(r,cy){
      var scale=Math.max(cardW/r.img.naturalWidth,cardH/r.img.naturalHeight);
      var dw=r.img.naturalWidth*scale,dh=r.img.naturalHeight*scale;
      x.save();x.beginPath();x.rect((sheet.width-cardW)/2,cy,cardW,cardH);x.clip();
      x.drawImage(r.img,(sheet.width-dw)/2,cy+(cardH-dh)/2,dw,dh);x.restore();
      x.strokeStyle="#bbb";x.strokeRect((sheet.width-cardW)/2,cy,cardW,cardH);
    }
    if(imgs.front)place(imgs.front,420);
    if(imgs.back)place(imgs.back,420+cardH+260);
    canvasBlob(sheet,"image/jpeg",0.92).then(function(b){
      showDownload(out,b,"id-card-a4.jpg","Front + back on one A4 page · print at 100% scale",URL.createObjectURL(b));
      var btn=document.createElement("button");btn.className="btn ghost";btn.textContent="Also download as PDF";
      btn.style.marginTop="12px";
      btn.addEventListener("click",function(){
        try{
          var PDFLib=requirePdfLib();
          b.arrayBuffer().then(function(buf){
            return PDFLib.PDFDocument.create().then(function(doc){
              return doc.embedJpg(buf).then(function(img){
                var page=doc.addPage([595,842]);
                page.drawImage(img,{x:0,y:0,width:595,height:842});
                return doc.save();
              });
            });
          }).then(function(bytes){
            downloadBlob(new Blob([bytes],{type:"application/pdf"}),"id-card-a4.pdf");toast("PDF downloaded");
          }).catch(function(e){toast(e.message)});
        }catch(e){toast(e.message)}
      });
      out.appendChild(btn);
    });
  });
};
/* photo to pdf, text to pdf, invoice */
function canvasJpegBytes(canvas,quality){
  return canvasBlob(canvas,"image/jpeg",quality||0.88).then(function(b){return b.arrayBuffer()});
}
RENDER["photo-to-pdf"]=function(el){
  var items=[];
  el.innerHTML=dropHTML("image/*",true,"Tap to choose photos (you can pick several)")+
   '<div class="row">'+field("Page size",sel("ppPage",[["a4","A4 page"],["fit","Fit page to photo"]]))+
   field("Photo quality",sel("ppQ",[["0.9","High"],["0.75","Medium (smaller file)"],["0.55","Low (smallest file)"]]))+'</div>'+
   '<div id="ppList"></div><div class="btnrow"><button class="btn" id="ppMake">Create PDF</button></div><div id="ppOut"></div>';
  function drawList(){
    $("#ppList",el).innerHTML=items.length?items.map(function(it,i){
      return '<div class="result" style="display:flex;gap:12px;align-items:center"><img src="'+it.url+'" alt="ToolSphere processed image preview" style="width:56px;height:56px;object-fit:cover;border-radius:8px">'+
       '<div style="flex:1;min-width:0"><b>'+(i+1)+'. '+esc(it.file.name)+'</b><br><span class="note">'+it.img.naturalWidth+"×"+it.img.naturalHeight+" px · "+humanSize(it.file.size)+'</span></div>'+
       '<button class="btn small ghost" data-up="'+i+'" aria-label="Move up">↑</button>'+
       '<button class="btn small ghost" data-down="'+i+'" aria-label="Move down">↓</button>'+
       '<button class="btn small ghost" data-del="'+i+'" aria-label="Remove">✕</button></div>';
    }).join(""):'<p class="note">No photos yet — add some above.</p>';
    $$("[data-up]",el).forEach(function(b){b.addEventListener("click",function(){var i=+b.getAttribute("data-up");if(i>0){var t=items[i-1];items[i-1]=items[i];items[i]=t;drawList()}})});
    $$("[data-down]",el).forEach(function(b){b.addEventListener("click",function(){var i=+b.getAttribute("data-down");if(i<items.length-1){var t=items[i+1];items[i+1]=items[i];items[i]=t;drawList()}})});
    $$("[data-del]",el).forEach(function(b){b.addEventListener("click",function(){items.splice(+b.getAttribute("data-del"),1);drawList()})});
  }
  bindDrop(el,function(files){
    Promise.all(files.map(loadImg)).then(function(rs){items=items.concat(rs);drawList()})
     .catch(function(e){toast(e.message)});
  });
  drawList();
  $("#ppMake",el).addEventListener("click",function(){
    var out=$("#ppOut",el);
    if(!items.length){out.innerHTML='<p class="err">Add at least one photo first.</p>';return}
    var PDFLib;try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
    out.innerHTML='<p class="note">Building PDF…</p>';
    var quality=parseFloat(val("ppQ")),mode=val("ppPage");
    PDFLib.PDFDocument.create().then(function(doc){
      var chain=Promise.resolve();
      items.forEach(function(it){
        chain=chain.then(function(){
          var maxDim=2000,scale=Math.min(1,maxDim/Math.max(it.img.naturalWidth,it.img.naturalHeight));
          var c=drawToCanvas(it.img,it.img.naturalWidth*scale,it.img.naturalHeight*scale,"#fff");
          return canvasJpegBytes(c,quality).then(function(buf){
            return doc.embedJpg(buf).then(function(img){
              if(mode==="fit"){
                var w=Math.min(595,img.width*0.75),h=w*img.height/img.width;
                var page=doc.addPage([w+40,h+40]);
                page.drawImage(img,{x:20,y:20,width:w,height:h});
              }else{
                var page=doc.addPage([595,842]),margin=36;
                var s=Math.min((595-margin*2)/img.width,(842-margin*2)/img.height);
                var dw=img.width*s,dh=img.height*s;
                page.drawImage(img,{x:(595-dw)/2,y:(842-dh)/2,width:dw,height:dh});
              }
            });
          });
        });
      });
      return chain.then(function(){return doc.save()});
    }).then(function(bytes){
      var blob=new Blob([bytes],{type:"application/pdf"});
      showDownload(out,blob,"photos.pdf",items.length+" page"+(items.length>1?"s":"")+" · A4");
    }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
  });
};
RENDER["text-to-pdf"]=function(el){
  el.innerHTML=field("Title (optional)",txt("tpTitle","Document title"))+
   field("Your text",'<textarea id="tpText" style="min-height:200px" placeholder="Type or paste your text…"></textarea>')+
   '<div class="btnrow"><button class="btn" id="tpGo">Create PDF</button></div><div id="tpOut"></div>';
  $("#tpGo",el).addEventListener("click",function(){
    var out=$("#tpOut",el),PDFLib;
    try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
    var text=$("#tpText",el).value.trim();
    if(!text){out.innerHTML='<p class="err">Write some text first.</p>';return}
    PDFLib.PDFDocument.create().then(function(doc){
      return Promise.all([doc.embedFont(PDFLib.StandardFonts.Helvetica),doc.embedFont(PDFLib.StandardFonts.HelveticaBold)])
      .then(function(fonts){
        var font=fonts[0],bold=fonts[1],page=doc.addPage([595,842]),y=790;
        var title=$("#tpTitle",el).value.trim();
        if(title){page.drawText(title.slice(0,90),{x:50,y:y,size:18,font:bold});y-=36}
        function newPage(){page=doc.addPage([595,842]);y=790}
        text.split("\n").forEach(function(para){
          if(!para.trim()){y-=14;return}
          var words=para.split(/\s+/),line="";
          words.forEach(function(word){
            var test=line?line+" "+word:word;
            if(font.widthOfTextAtSize(test,11.5)>495){ 
              if(y<60)newPage();
              page.drawText(line,{x:50,y:y,size:11.5,font:font});y-=17;line=word;
            }else line=test;
          });
          if(line){if(y<60)newPage();page.drawText(line,{x:50,y:y,size:11.5,font:font});y-=17}
        });
        return doc.save();
      });
    }).then(function(bytes){
      showDownload(out,new Blob([bytes],{type:"application/pdf"}),"document.pdf","Ready to share or print");
    }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
  });
};
RENDER["invoice-generator"]=function(el){
  el.innerHTML='<div class="row">'+field("Your business name",txt("ivBiz","e.g. Ahmed Traders"))+
   field("Customer name",txt("ivCust","Customer name"))+'</div>'+
   '<div class="row3">'+field("Invoice number",txt("ivNo","INV-001"))+
   field("Date",'<input type="date" id="ivDate" value="'+new Date().toISOString().slice(0,10)+'">')+
   field("Currency label",txt("ivCur","Rs"))+'</div>'+
   '<div id="ivItems"></div>'+
   '<div class="btnrow"><button class="btn small ghost" id="ivAdd">+ Add item</button></div>'+
   '<div class="row">'+field("Tax / VAT / GST (%)",num("ivTax",0,"0"))+
   field("Notes (optional)",txt("ivNotes","Thank you for your business"))+'</div>'+
   resultBox()+'<div class="btnrow"><button class="btn" id="ivPdf">Download invoice PDF</button></div><div id="ivOut"></div>';
  var itemsEl=$("#ivItems",el);
  function addRow(desc,qty,rate){
    var row=document.createElement("div");row.className="row3 iv-row";
    row.innerHTML=field("Item description",txt("", "Item",desc||""))+field("Qty",num("",qty||1,"1"))+field("Rate",num("",rate||"","0"));
    /* ids must be unique-free: read by class order */
    $$("input",row).forEach(function(inp){inp.removeAttribute("id");inp.addEventListener("input",totals)});
    itemsEl.appendChild(row);
  }
  function readItems(){
    return $$(".iv-row",el).map(function(row){
      var ins=$$("input",row);
      return {desc:ins[0].value||"Item",qty:parseFloat(ins[1].value)||0,rate:parseFloat(ins[2].value)||0};
    }).filter(function(i){return i.qty&&i.rate});
  }
  function totals(){
    var items=readItems(),sub=items.reduce(function(s,i){return s+i.qty*i.rate},0);
    var taxPct=parseFloat(val("ivTax"))||0,tax=sub*taxPct/100;
    setRes('<div class="big">Total: '+esc(val("ivCur")||"")+' '+fmt(sub+tax)+'</div><p>Subtotal '+fmt(sub)+(taxPct?' · Tax '+fmt(taxPct)+'% = '+fmt(tax):"")+'</p>');
    return {items:items,sub:sub,tax:tax,total:sub+tax};
  }
  addRow("Service / product",1,1000);addRow("",1,"");
  $("#ivAdd",el).addEventListener("click",function(){addRow("",1,"")});
  ["ivTax","ivCur"].forEach(function(id){$("#"+id,el).addEventListener("input",totals)});
  totals();
  $("#ivPdf",el).addEventListener("click",function(){
    var out=$("#ivOut",el),PDFLib;
    try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
    var t=totals(),cur=val("ivCur")||"";
    PDFLib.PDFDocument.create().then(function(doc){
      return Promise.all([doc.embedFont(PDFLib.StandardFonts.Helvetica),doc.embedFont(PDFLib.StandardFonts.HelveticaBold)])
      .then(function(fonts){
        var font=fonts[0],bold=fonts[1],page=doc.addPage([595,842]),y=780;
        function line(txt,x,yy,size,f){page.drawText(String(txt).slice(0,80),{x:x,y:yy,size:size||11.5,font:f||font})}
        line(val("ivBiz")||"Invoice",50,y,20,bold);y-=26;
        line("INVOICE  "+(val("ivNo")||""),50,y,12,bold);
        line("Date: "+val("ivDate"),420,y,11.5);y-=24;
        line("Billed to: "+(val("ivCust")||"Customer"),50,y,11.5);y-=34;
        line("Item",50,y,11.5,bold);line("Qty",350,y,11.5,bold);line("Rate",410,y,11.5,bold);line("Amount",480,y,11.5,bold);y-=8;
        page.drawLine({start:{x:50,y:y},end:{x:545,y:y},thickness:1});y-=20;
        t.items.forEach(function(i){
          line(i.desc,50,y);line(fmt(i.qty),350,y);line(fmt(i.rate),410,y);line(fmt(i.qty*i.rate),480,y);y-=19;
          if(y<90){page=doc.addPage([595,842]);y=780}
        });
        y-=6;page.drawLine({start:{x:50,y:y},end:{x:545,y:y},thickness:1});y-=22;
        line("Subtotal",410,y);line(cur+" "+fmt(t.sub),480,y);y-=19;
        if(t.tax){line("Tax "+fmt(parseFloat(val("ivTax"))||0)+"%",410,y);line(cur+" "+fmt(t.tax),480,y);y-=19}
        line("TOTAL",410,y,13,bold);line(cur+" "+fmt(t.total),480,y,13,bold);y-=40;
        if(val("ivNotes"))line(val("ivNotes"),50,y,11);
        return doc.save();
      });
    }).then(function(bytes){
      showDownload(out,new Blob([bytes],{type:"application/pdf"}),(val("ivNo")||"invoice")+".pdf","Total "+esc(cur)+" "+fmt(t.total));
    }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
  });
};


/* PDF merge / split / compress / to-jpg / OCR */
function pdfFileTool(el,label,setup,multiple){
  el.innerHTML=dropHTML("application/pdf",!!multiple,label)+'<div id="controls"></div><div id="out"></div>';
  bindDrop(el,function(files){setup(files,$("#controls",el),$("#out",el))});
}
RENDER["pdf-merge"]=function(el){
  var docs=[];
  pdfFileTool(el,"Tap to choose PDF files (several allowed)",function(files,controls,out){
    var PDFLib;try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
    out.innerHTML='<p class="note">Reading PDFs…</p>';
    Promise.all(files.map(function(f){
      return f.arrayBuffer().then(function(buf){
        return PDFLib.PDFDocument.load(buf,{ignoreEncryption:true}).then(function(doc){
          return {file:f,buf:buf,pages:doc.getPageCount()};
        });
      });
    })).then(function(loaded){
      docs=docs.concat(loaded);out.innerHTML="";draw();
    }).catch(function(e){out.innerHTML='<p class="err">Could not read one of those PDFs. It may be password-protected or damaged.</p>'});
    function draw(){
      controls.innerHTML=docs.map(function(d,i){
        return '<div class="result" style="display:flex;gap:10px;align-items:center"><div style="flex:1;min-width:0"><b>'+(i+1)+'. '+esc(d.file.name)+'</b><br><span class="note">'+d.pages+' pages · '+humanSize(d.file.size)+'</span></div>'+
        '<button class="btn small ghost" data-up="'+i+'">↑</button><button class="btn small ghost" data-down="'+i+'">↓</button><button class="btn small ghost" data-del="'+i+'">✕</button></div>';
      }).join("")+(docs.length?'<div class="btnrow"><button class="btn" id="mgGo">Merge '+docs.length+' PDFs ('+docs.reduce(function(s,d){return s+d.pages},0)+' pages)</button></div>':"");
      $$("[data-up]",controls).forEach(function(b){b.addEventListener("click",function(){var i=+b.getAttribute("data-up");if(i>0){var t=docs[i-1];docs[i-1]=docs[i];docs[i]=t;draw()}})});
      $$("[data-down]",controls).forEach(function(b){b.addEventListener("click",function(){var i=+b.getAttribute("data-down");if(i<docs.length-1){var t=docs[i+1];docs[i+1]=docs[i];docs[i]=t;draw()}})});
      $$("[data-del]",controls).forEach(function(b){b.addEventListener("click",function(){docs.splice(+b.getAttribute("data-del"),1);draw()})});
      var go=$("#mgGo",controls);
      if(go)go.addEventListener("click",function(){
        out.innerHTML='<p class="note">Merging…</p>';
        PDFLib.PDFDocument.create().then(function(merged){
          var chain=Promise.resolve();
          docs.forEach(function(d){
            chain=chain.then(function(){
              return PDFLib.PDFDocument.load(d.buf,{ignoreEncryption:true}).then(function(src){
                return merged.copyPages(src,src.getPageIndices()).then(function(pages){
                  pages.forEach(function(p){merged.addPage(p)});
                });
              });
            });
          });
          return chain.then(function(){return merged.save()});
        }).then(function(bytes){
          showDownload(out,new Blob([bytes],{type:"application/pdf"}),"merged.pdf",
            docs.reduce(function(s,d){return s+d.pages},0)+" pages total");
        }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
      });
    }
  },true);
};
function parsePageRange(str,total){
  var pages={};
  String(str).split(",").forEach(function(part){
    part=part.trim();if(!part)return;
    var m=part.match(/^(\d+)\s*-\s*(\d+)$/);
    if(m){var a=+m[1],b=+m[2];for(var i=Math.min(a,b);i<=Math.max(a,b);i++)if(i>=1&&i<=total)pages[i]=1}
    else{var n=parseInt(part);if(n>=1&&n<=total)pages[n]=1}
  });
  return Object.keys(pages).map(Number).sort(function(a,b){return a-b});
}
RENDER["pdf-split"]=function(el){
  pdfFileTool(el,"Tap to choose a PDF",function(files,controls,out){
    var f=files[0],PDFLib;
    try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
    f.arrayBuffer().then(function(buf){
      return PDFLib.PDFDocument.load(buf,{ignoreEncryption:true}).then(function(doc){
        var total=doc.getPageCount();
        controls.innerHTML='<p><b>'+esc(f.name)+'</b> · '+total+' pages · '+humanSize(f.size)+'</p>'+
         field("Pages to extract (e.g. 1-3, 5)",txt("spRange","1-"+total,"1-"+Math.min(3,total)))+
         '<div class="btnrow"><button class="btn" id="spGo">Extract pages</button>'+
         '<button class="btn ghost" id="spAll">Split every page separately</button></div>';
        $("#spGo",controls).addEventListener("click",function(){
          var pages=parsePageRange(val("spRange"),total);
          if(!pages.length){out.innerHTML='<p class="err">Enter valid page numbers between 1 and '+total+'.</p>';return}
          PDFLib.PDFDocument.create().then(function(newDoc){
            return newDoc.copyPages(doc,pages.map(function(p){return p-1})).then(function(copied){
              copied.forEach(function(p){newDoc.addPage(p)});
              return newDoc.save();
            });
          }).then(function(bytes){
            showDownload(out,new Blob([bytes],{type:"application/pdf"}),"extracted-pages.pdf",pages.length+" page(s): "+pages.join(", "));
          });
        });
        $("#spAll",controls).addEventListener("click",function(){
          out.innerHTML='<p class="note">Splitting…</p>';
          var chain=Promise.resolve(),links=[];
          for(var i=0;i<total;i++)(function(idx){
            chain=chain.then(function(){
              return PDFLib.PDFDocument.create().then(function(d){
                return d.copyPages(doc,[idx]).then(function(c){d.addPage(c[0]);return d.save()});
              }).then(function(bytes){
                var blob=new Blob([bytes],{type:"application/pdf"});
                links.push('<a class="btn small ghost" href="'+URL.createObjectURL(blob)+'" download="page-'+(idx+1)+'.pdf">Page '+(idx+1)+' ('+humanSize(blob.size)+')</a>');
              });
            });
          })(i);
          chain.then(function(){out.innerHTML='<div class="result"><p><b>'+total+' single-page PDFs ready:</b></p><div class="btnrow">'+links.join("")+'</div></div>'});
        });
      });
    }).catch(function(){out.innerHTML='<p class="err">Could not read that PDF. It may be password-protected or damaged.</p>'});
  });
};
RENDER["pdf-compress"]=function(el){
  pdfFileTool(el,"Tap to choose a PDF to compress",function(files,controls,out){
    var f=files[0];
    controls.innerHTML='<p><b>'+esc(f.name)+'</b> · '+humanSize(f.size)+'</p>'+
     '<div class="row">'+field("Target size",num("pcTarget",500,"500"))+
     field("Unit",sel("pcUnit",[["KB","KB"],["MB","MB"]]))+'</div>'+
     '<div class="btnrow"><button class="btn" id="pcGo">Compress PDF</button></div>'+
     '<p class="note">Best for scanned/photo PDFs. Pages are re-rendered as optimised images, so text may no longer be selectable — keep your original.</p>';
    $("#pcGo",controls).addEventListener("click",function(){
      var target=parseFloat(val("pcTarget"))*(val("pcUnit")==="MB"?1048576:1024);
      if(!isFinite(target)||target<10240){out.innerHTML='<p class="err">Enter a target of at least 10 KB.</p>';return}
      out.innerHTML='<p class="note">Compressing… this can take a few seconds for many pages.</p>';
      var PDFLib;try{PDFLib=requirePdfLib()}catch(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>';return}
      loadPdfJs().then(function(pdfjs){
        return f.arrayBuffer().then(function(buf){return pdfjs.getDocument({data:buf}).promise});
      }).then(function(pdf){
        var attempts=[[1.6,0.8],[1.3,0.7],[1.0,0.6],[0.8,0.5],[0.6,0.42],[0.45,0.35]];
        function build(scale,quality){
          return PDFLib.PDFDocument.create().then(function(doc){
            var chain=Promise.resolve();
            for(var p=1;p<=pdf.numPages;p++)(function(pageNo){
              chain=chain.then(function(){
                return pdf.getPage(pageNo).then(function(page){
                  var viewport=page.getViewport({scale:scale});
                  var c=document.createElement("canvas");c.width=viewport.width;c.height=viewport.height;
                  var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
                  return page.render({canvasContext:x,viewport:viewport}).promise.then(function(){
                    return canvasJpegBytes(c,quality);
                  }).then(function(jpeg){
                    return doc.embedJpg(jpeg).then(function(img){
                      var orig=page.getViewport({scale:1});
                      var pg=doc.addPage([orig.width,orig.height]);
                      pg.drawImage(img,{x:0,y:0,width:orig.width,height:orig.height});
                    });
                  });
                });
              });
            })(p);
            return chain.then(function(){return doc.save({useObjectStreams:true})});
          });
        }
        function tryNext(i,best){
          if(i>=attempts.length)return Promise.resolve(best);
          return build(attempts[i][0],attempts[i][1]).then(function(bytes){
            var blob=new Blob([bytes],{type:"application/pdf"});
            if(blob.size<=target)return blob;
            if(!best||blob.size<best.size)best=blob;
            return tryNext(i+1,best);
          });
        }
        return tryNext(0,null).then(function(blob){
          var saved=Math.round((1-blob.size/f.size)*100);
          showDownload(out,blob,"compressed.pdf",
            "was "+humanSize(f.size)+(saved>0?" · "+saved+"% smaller":"")+(blob.size>target?" · closest possible to your target":" · under your target ✓"));
        });
      }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message||"Compression failed. The PDF may be password-protected.")+'</p>'});
    });
  });
};
RENDER["pdf-to-jpg"]=function(el){
  pdfFileTool(el,"Tap to choose a PDF",function(files,controls,out){
    var f=files[0];
    controls.innerHTML='<p><b>'+esc(f.name)+'</b> · '+humanSize(f.size)+'</p>'+
     '<div class="row">'+field("Pages (blank = all, e.g. 1-3)",txt("pjRange","All pages"))+
     field("Quality / size",sel("pjScale",[["1.5","Medium"],["2.2","High (larger)"],["1","Small"]]))+'</div>'+
     '<div class="btnrow"><button class="btn" id="pjGo">Convert to JPG</button></div>';
    $("#pjGo",controls).addEventListener("click",function(){
      out.innerHTML='<p class="note">Converting…</p>';
      loadPdfJs().then(function(pdfjs){
        return f.arrayBuffer().then(function(buf){return pdfjs.getDocument({data:buf}).promise});
      }).then(function(pdf){
        var pages=val("pjRange").trim()?parsePageRange(val("pjRange"),pdf.numPages):
          Array.from({length:pdf.numPages},function(_,i){return i+1});
        if(!pages.length)throw new Error("Enter valid page numbers (this PDF has "+pdf.numPages+" pages).");
        var scale=parseFloat(val("pjScale")),links=[],chain=Promise.resolve();
        pages.forEach(function(pageNo){
          chain=chain.then(function(){
            return pdf.getPage(pageNo).then(function(page){
              var viewport=page.getViewport({scale:scale});
              var c=document.createElement("canvas");c.width=viewport.width;c.height=viewport.height;
              var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
              return page.render({canvasContext:x,viewport:viewport}).promise.then(function(){
                return canvasBlob(c,"image/jpeg",0.9);
              }).then(function(blob){
                links.push({no:pageNo,blob:blob,w:c.width,h:c.height});
              });
            });
          });
        });
        return chain.then(function(){
          out.innerHTML=links.map(function(l){
            return '<div class="result" style="display:flex;gap:12px;align-items:center"><img src="'+URL.createObjectURL(l.blob)+'" alt="Preview of PDF page '+l.no+'" style="width:64px;border-radius:8px;border:1px solid var(--line)">'+
             '<div style="flex:1"><b>Page '+l.no+'</b><br><span class="note">'+l.w+"×"+l.h+" px · "+humanSize(l.blob.size)+'</span></div>'+
             '<a class="btn small" href="'+URL.createObjectURL(l.blob)+'" download="page-'+l.no+'.jpg">Download</a></div>';
          }).join("");
        });
      }).catch(function(e){out.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
    });
  });
};
RENDER["ocr"]=function(el){
  singleImageTool(el,"Tap to choose an image with English text",function(r,controls,out){
    controls.innerHTML='<div class="btnrow"><button class="btn" id="ocrGo">Extract text</button></div>'+
     '<p class="note">First use downloads the OCR engine (a few MB). English printed text works best; handwriting and Urdu script are not supported. Always proofread numbers and names.</p>'+
     field("Extracted text",'<textarea id="ocrOut" placeholder="Text will appear here…"></textarea>')+
     '<div class="btnrow"><button class="btn small" id="ocrCopy">Copy text</button></div><div id="ocrStatus"></div>';
    $("#ocrCopy",controls).addEventListener("click",function(){copyText($("#ocrOut",controls).value)});
    $("#ocrGo",controls).addEventListener("click",function(){
      var status=$("#ocrStatus",controls);
      status.innerHTML='<p class="note">Loading OCR engine…</p>';
      var ready=window.Tesseract?Promise.resolve():
        loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
      ready.then(function(){
        status.innerHTML='<p class="note">Reading text…</p>';
        return window.Tesseract.recognize(r.url,"eng",{logger:function(m){
          if(m.status==="recognizing text")status.innerHTML='<p class="note">Reading text… '+Math.round(m.progress*100)+'%</p>';
        }});
      }).then(function(res){
        $("#ocrOut",controls).value=res.data.text.trim();
        status.innerHTML='<p class="ok">Done. Proofread before using it anywhere official.</p>';
      }).catch(function(e){
        status.innerHTML='<p class="err">OCR could not run: '+esc(e.message||"check your connection and try a clearer image.")+'</p>';
      });
    });
  });
};


/* ============ GENERATORS ============ */
function secureRandomInt(max){
  var arr=new Uint32Array(1),limit=Math.floor(4294967296/max)*max;
  do{crypto.getRandomValues(arr)}while(arr[0]>=limit);
  return arr[0]%max;
}
RENDER["password-generator"]=function(el){
  el.innerHTML=field("Password length: <b id='pwLenVal'>16</b>",'<input type="range" id="pwLen" min="6" max="64" value="16">')+
   '<div class="checks"><label><input type="checkbox" id="pwUpper" checked> A–Z</label>'+
   '<label><input type="checkbox" id="pwLower" checked> a–z</label>'+
   '<label><input type="checkbox" id="pwNum" checked> 0–9</label>'+
   '<label><input type="checkbox" id="pwSym" checked> Symbols !@#</label>'+
   '<label><input type="checkbox" id="pwAmb"> Avoid confusing (0 O 1 l)</label></div>'+
   field("Your password",'<input type="text" id="pwOut" class="mono" readonly>')+
   '<div id="pwStrength"></div>'+
   '<div class="btnrow"><button class="btn" id="pwGen">Generate new</button><button class="btn small ghost" id="pwCopy">Copy password</button></div>'+
   '<p class="note">Generated with your browser\'s cryptographic random source. It is never sent anywhere — store it in a password manager.</p>';
  function gen(){
    var sets=[];
    if($("#pwUpper",el).checked)sets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    if($("#pwLower",el).checked)sets.push("abcdefghijklmnopqrstuvwxyz");
    if($("#pwNum",el).checked)sets.push("0123456789");
    if($("#pwSym",el).checked)sets.push("!@#$%^&*()-_=+[]{}<>?");
    if(!sets.length){toast("Choose at least one character type");return}
    if($("#pwAmb",el).checked)sets=sets.map(function(s){return s.replace(/[0O1lI]/g,"")});
    var len=parseInt(val("pwLen")),all=sets.join(""),chars=[];
    sets.forEach(function(s){chars.push(s[secureRandomInt(s.length)])});
    while(chars.length<len)chars.push(all[secureRandomInt(all.length)]);
    for(var i=chars.length-1;i>0;i--){var j=secureRandomInt(i+1),t=chars[i];chars[i]=chars[j];chars[j]=t}
    var pw=chars.join("").slice(0,len);
    $("#pwOut",el).value=pw;
    var bits=Math.round(len*Math.log2(all.length));
    var label=bits<50?"Weak":bits<75?"Fair":bits<100?"Strong":"Very strong";
    $("#pwStrength",el).innerHTML='<div class="result"><p>Strength: <b>'+label+'</b> · about '+bits+' bits of entropy · '+len+' characters</p></div>';
  }
  $("#pwLen",el).addEventListener("input",function(){$("#pwLenVal",el).textContent=this.value;gen()});
  $$(".checks input",el).forEach(function(c){c.addEventListener("change",gen)});
  $("#pwGen",el).addEventListener("click",gen);
  $("#pwCopy",el).addEventListener("click",function(){copyText($("#pwOut",el).value,"Password copied")});
  gen();
};
RENDER["qr-generator"]=function(el){
  el.innerHTML=field("QR code type",sel("qrType",[["text","Link or text"],["wifi","Wi-Fi login"],["whatsapp","WhatsApp chat"],["email","Email"],["phone","Phone number"]]))+
   '<div id="qrFields"></div>'+
   '<div class="row">'+field("Size (px)",sel("qrSize",[["256","256"],["384","384"],["512","512"],["768","768 (print)"]],"384"))+
   field("Error correction",sel("qrLevel",[["M","Medium"],["L","Low (smaller code)"],["Q","Quartile"],["H","High (best for print)"]]))+'</div>'+
   '<div class="btnrow"><button class="btn" id="qrGo">Generate QR code</button></div>'+
   '<div id="qrOut"></div><div id="qrDl"></div>'+
   '<p class="note">Static QR codes made here contain your data directly — they never expire and have no tracking or scan limits.</p>';
  function fields(){
    var t=val("qrType"),f=$("#qrFields",el);
    if(t==="wifi")f.innerHTML='<div class="row">'+field("Wi-Fi name (SSID)",txt("qrSsid","MyWiFi"))+field("Password",txt("qrPass","Wi-Fi password"))+'</div>'+
      field("Security",sel("qrSec",[["WPA","WPA/WPA2"],["WEP","WEP"],["nopass","No password"]]));
    else if(t==="whatsapp")f.innerHTML='<div class="row">'+field("WhatsApp number (with country code)",txt("qrNum","+92 3xx xxxxxxx"))+field("Pre-filled message",txt("qrMsg","Hello!"))+'</div>';
    else if(t==="email")f.innerHTML='<div class="row">'+field("Email address",txt("qrMail","name@example.com"))+field("Subject",txt("qrSubj","Subject"))+'</div>';
    else if(t==="phone")f.innerHTML=field("Phone number",txt("qrNum","+92 3xx xxxxxxx"));
    else f.innerHTML=field("Link or text",'<textarea id="qrText" placeholder="https://example.com or any text…">https://</textarea>');
  }
  function payload(){
    var t=val("qrType");
    if(t==="wifi")return "WIFI:T:"+val("qrSec")+";S:"+val("qrSsid").replace(/([;,:"])/g,"\\$1")+";P:"+val("qrPass").replace(/([;,:"])/g,"\\$1")+";;";
    if(t==="whatsapp"){var n=val("qrNum").replace(/\D/g,"");return "https://wa.me/"+n+(val("qrMsg")?"?text="+encodeURIComponent(val("qrMsg")):"")}
    if(t==="email")return "mailto:"+val("qrMail").trim()+(val("qrSubj")?"?subject="+encodeURIComponent(val("qrSubj")):"");
    if(t==="phone")return "tel:"+val("qrNum").replace(/[^\d+]/g,"");
    return $("#qrText",el).value.trim();
  }
  $("#qrType",el).addEventListener("change",fields);fields();
  $("#qrGo",el).addEventListener("click",function(){
    var out=$("#qrOut",el),dl=$("#qrDl",el),data=payload();
    if(!data||data==="https://"){out.innerHTML='<p class="err">Enter the link or details first.</p>';return}
    if(!window.QRCode){out.innerHTML='<p class="err">The QR library could not load. Check your connection and refresh.</p>';return}
    out.innerHTML="";dl.innerHTML="";
    var size=parseInt(val("qrSize"));
    new QRCode(out,{text:data,width:size,height:size,correctLevel:QRCode.CorrectLevel[val("qrLevel")]});
    setTimeout(function(){
      var img=$("img",out),canvas=$("canvas",out);
      var src=img&&img.src?img.src:(canvas?canvas.toDataURL("image/png"):"");
      if(src)dl.innerHTML='<div class="btnrow" style="justify-content:center"><a class="btn" href="'+src+'" download="qr-code.png">Download PNG ('+size+'×'+size+')</a></div>'+
        '<p class="note" style="text-align:center">Test-scan it with your phone camera before printing.</p>';
    },120);
  });
};
RENDER["spin-wheel"]=function(el){
  el.innerHTML=field("Names or choices (one per line)",'<textarea id="swNames">Ali\nFatima\nAhmed\nAyesha\nBilal\nZainab</textarea>')+
   '<div class="wheel-wrap"><canvas class="wheel" id="swCanvas" width="640" height="640" aria-label="Spinning wheel"></canvas></div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="swGo">Spin the wheel</button></div>'+resultBox();
  var colors=["#0e7c86","#e07a3f","#3b82c4","#c44b7a","#5a9e4b","#7a5fc0","#c9a227","#4b7a8c"];
  var angle=0,spinning=false;
  function names(){return $("#swNames",el).value.split("\n").map(function(s){return s.trim()}).filter(Boolean)}
  function draw(){
    var list=names(),c=$("#swCanvas",el),x=c.getContext("2d"),cx=320,cy=320,R=300;
    x.clearRect(0,0,640,640);
    if(!list.length){x.fillStyle="#888";x.font="28px sans-serif";x.textAlign="center";x.fillText("Add names above",cx,cy);return}
    var slice=Math.PI*2/list.length;
    list.forEach(function(name,i){
      var a0=angle+i*slice,a1=a0+slice;
      x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a1);x.closePath();
      x.fillStyle=colors[i%colors.length];x.fill();
      x.strokeStyle="#fff";x.lineWidth=3;x.stroke();
      x.save();x.translate(cx,cy);x.rotate(a0+slice/2);
      x.fillStyle="#fff";x.font="bold 26px sans-serif";x.textAlign="right";
      x.fillText(name.slice(0,18),R-18,9);x.restore();
    });
    x.beginPath();x.arc(cx,cy,44,0,Math.PI*2);x.fillStyle="#fff";x.fill();
    x.strokeStyle="#ddd";x.stroke();
    /* pointer at top */
    x.beginPath();x.moveTo(cx-18,8);x.lineTo(cx+18,8);x.lineTo(cx,44);x.closePath();
    x.fillStyle="#10202e";x.fill();
  }
  $("#swNames",el).addEventListener("input",draw);draw();
  $("#swGo",el).addEventListener("click",function(){
    var list=names();
    if(list.length<2){toast("Add at least two names");return}
    if(spinning)return;spinning=true;setRes("");
    var start=angle,target=angle+Math.PI*2*(5+Math.random()*3)+Math.random()*Math.PI*2;
    var t0=performance.now(),dur=4200;
    function frame(now){
      var p=Math.min(1,(now-t0)/dur),ease=1-Math.pow(1-p,4);
      angle=start+(target-start)*ease;draw();
      if(p<1)requestAnimationFrame(frame);
      else{
        spinning=false;
        var slice=Math.PI*2/list.length;
        var pointerAngle=(-Math.PI/2-angle)%(Math.PI*2);if(pointerAngle<0)pointerAngle+=Math.PI*2;
        var winner=list[Math.floor(pointerAngle/slice)%list.length];
        setRes('<div class="big" style="text-align:center">🎉 '+esc(winner)+'</div>');
      }
    }
    requestAnimationFrame(frame);
  });
};
RENDER["dice-roller"]=function(el){
  el.innerHTML='<div class="row">'+field("Number of dice",sel("dcCount",[1,2,3,4,5,6],"2"))+
   field("Sides per die",sel("dcSides",[4,6,8,10,12,20,100],"6"))+'</div>'+
   '<div class="clock-face" id="dcFace">🎲 🎲</div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="dcGo">Roll dice</button></div>'+resultBox();
  var faces=["⚀","⚁","⚂","⚃","⚄","⚅"];
  $("#dcGo",el).addEventListener("click",function(){
    var n=parseInt(val("dcCount")),sides=parseInt(val("dcSides")),rolls=[];
    for(var i=0;i<n;i++)rolls.push(secureRandomInt(sides)+1);
    $("#dcFace",el).textContent=sides===6?rolls.map(function(r){return faces[r-1]}).join(" "):rolls.join(" · ");
    setRes('<div class="big" style="text-align:center">Total: '+rolls.reduce(function(a,b){return a+b},0)+'</div><p style="text-align:center">Rolled: '+rolls.join(", ")+'</p>');
  });
};
RENDER["coin-flip"]=function(el){
  var heads=0,tails=0;
  el.innerHTML='<div class="clock-face" id="cfFace">🪙</div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="cfGo">Flip coin</button><button class="btn ghost" id="cfReset">Reset tally</button></div>'+resultBox();
  $("#cfGo",el).addEventListener("click",function(){
    var face=$("#cfFace",el),ticks=0;
    var iv=setInterval(function(){face.textContent=ticks%2?"🌕":"🪙";ticks++;
      if(ticks>8){clearInterval(iv);
        var isHeads=secureRandomInt(2)===0;
        if(isHeads)heads++;else tails++;
        face.textContent=isHeads?"👑":"🦅";
        setRes('<div class="big" style="text-align:center">'+(isHeads?"Heads!":"Tails!")+'</div><p style="text-align:center">Heads '+heads+' · Tails '+tails+'</p>');
      }},70);
    timers.push(iv);
  });
  $("#cfReset",el).addEventListener("click",function(){heads=0;tails=0;setRes("");$("#cfFace",el).textContent="🪙"});
};
RENDER["random-number"]=function(el){
  el.innerHTML='<div class="row3">'+field("Minimum",num("rnMin",1,"","1"))+field("Maximum",num("rnMax",100,"","1"))+
   field("How many",num("rnCount",1,"1","1"))+'</div>'+
   '<div class="checks"><label><input type="checkbox" id="rnUnique"> No repeats</label></div>'+
   '<div class="btnrow"><button class="btn" id="rnGo">Generate</button></div>'+resultBox();
  $("#rnGo",el).addEventListener("click",function(){
    var min=parseInt(val("rnMin")),max=parseInt(val("rnMax")),count=Math.min(1000,parseInt(val("rnCount"))||1);
    if(!isFinite(min)||!isFinite(max)||max<min){setRes('<p class="err">Enter a valid range.</p>');return}
    var range=max-min+1,out=[];
    if($("#rnUnique",el).checked){
      if(count>range){setRes('<p class="err">Cannot pick '+count+' unique numbers from a range of '+range+'.</p>');return}
      var pool=[];for(var i=0;i<range;i++)pool.push(min+i);
      for(var j=0;j<count;j++){var k=secureRandomInt(pool.length);out.push(pool.splice(k,1)[0])}
    }else for(var m=0;m<count;m++)out.push(min+secureRandomInt(range));
    setRes('<div class="big" style="text-align:center">'+out.join(", ")+'</div>');
  });
};
RENDER["emoji-picker"]=function(el){
  var groups={
   "Smileys":"😀 😁 😂 🤣 😊 😍 😘 😎 🤔 😴 😭 😡 🥳 🤩 😇 🙃 😉 😌 🤗 🤫",
   "Gestures":"👍 👎 👏 🙏 🤝 ✌️ 🤞 👌 👋 💪 🫶 ❤️ 💔 🔥 ✨ ⭐ 🎉 🎁 🏆 💯",
   "Animals":"🐶 🐱 🦁 🐯 🐼 🐨 🦊 🐰 🦜 🐠 🦋 🌸 🌹 🌻 🌙 ☀️ 🌈 ⚡ ❄️ 🍀",
   "Food":"🍎 🍌 🍇 🍓 🍕 🍔 🍟 🌮 🍦 🎂 ☕ 🍵 🥤 🍫 🍪 🥭 🍉 🍋 🧁 🍩",
   "Objects":"📱 💻 ⌚ 📷 🎧 🚗 ✈️ 🏠 💰 💎 📚 ✏️ 🎵 ⚽ 🏏 🎮 🧸 🔑 💡 📌",
   "Symbols":"✅ ❌ ⚠️ ℹ️ ➕ ➖ ✖️ ➗ 💲 % © ® ™ 🔴 🟢 🔵 🟡 🟣 ⚫ ⚪"
  };
  el.innerHTML=Object.keys(groups).map(function(g){
    return '<h3 style="margin:18px 0 10px">'+g+'</h3><div class="emoji-grid">'+
     groups[g].split(" ").map(function(e){return '<button type="button" data-emoji="'+e+'" aria-label="Copy '+e+'">'+e+'</button>'}).join("")+'</div>';
  }).join("")+'<p class="note" style="margin-top:16px">Tap any emoji to copy it.</p>';
  $$("[data-emoji]",el).forEach(function(b){b.addEventListener("click",function(){
    copyText(b.getAttribute("data-emoji"),b.getAttribute("data-emoji")+" copied");
  })});
};
RENDER["whatsapp-link"]=function(el){
  calcTool(el,'<div class="row">'+field("WhatsApp number (with country code)",txt("waNum","+92 300 1234567"))+
   field("Pre-filled message (optional)",txt("waMsg","Hello, I saw your page and want to ask about…"))+'</div>',
   function(){
     var n=val("waNum").replace(/\D/g,"");
     if(n.length<8)throw new Error("Enter the full number with country code, e.g. +92 for Pakistan or +971 for UAE.");
     var link="https://wa.me/"+n+(val("waMsg")?"?text="+encodeURIComponent(val("waMsg")):"");
     return '<div class="big" style="font-size:1.05rem">'+esc(link)+'</div>'+
      '<div class="btnrow"><button class="btn small" onclick="copyText(\''+link+'\',\'WhatsApp link copied\')">Copy link</button>'+
      '<a class="btn small ghost" href="'+link+'" target="_blank" rel="noopener">Test link</a></div>'+
      '<p class="note">Put this link on your website, Instagram bio or Google profile so customers can chat in one tap.</p>';
   });
};
RENDER["utm-builder"]=function(el){
  calcTool(el,field("Website URL",txt("utUrl","https://example.com/page"))+
   '<div class="row3">'+field("Source (utm_source)",txt("utSource","facebook"))+
   field("Medium (utm_medium)",txt("utMedium","social"))+
   field("Campaign (utm_campaign)",txt("utCampaign","eid-sale"))+'</div>'+
   '<div class="row">'+field("Term (optional)",txt("utTerm",""))+field("Content (optional)",txt("utContent",""))+'</div>',
   function(){
     var url=val("utUrl").trim();
     if(!/^https?:\/\//.test(url))throw new Error("Enter a full URL starting with https://");
     var params=[];
     [["utm_source",val("utSource")],["utm_medium",val("utMedium")],["utm_campaign",val("utCampaign")],
      ["utm_term",val("utTerm")],["utm_content",val("utContent")]].forEach(function(p){
        if(p[1].trim())params.push(p[0]+"="+encodeURIComponent(p[1].trim().replace(/\s+/g,"-").toLowerCase()));
      });
     var full=url+(url.indexOf("?")>-1?"&":"?")+params.join("&");
     return '<div class="big" style="font-size:1rem;word-break:break-all">'+esc(full)+'</div>'+
      '<div class="btnrow"><button class="btn small" onclick="copyText(\''+full.replace(/'/g,"\\'")+'\',\'UTM link copied\')">Copy link</button></div>';
   });
};
/* ============ TIME & FUN ============ */
function fmtClock(ms){
  var s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60,cs=Math.floor(ms%1000/10);
  function p(n){return (n<10?"0":"")+n}
  return (h?p(h)+":":"")+p(m)+":"+p(sec)+"."+p(cs);
}
RENDER["stopwatch-timer"]=function(el){
  el.innerHTML='<div class="btnrow" style="justify-content:center"><button class="btn small" id="swTab">Stopwatch</button><button class="btn small ghost" id="tmTab">Countdown timer</button></div>'+
   '<div id="swPane"><div class="clock-face" id="swFace">00:00.00</div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="swStart">Start</button><button class="btn ghost" id="swLap">Lap</button><button class="btn ghost" id="swReset">Reset</button></div>'+
   '<div id="swLaps"></div></div>'+
   '<div id="tmPane" hidden><div class="row3">'+field("Hours",num("tmH",0,"0","1"))+field("Minutes",num("tmM",5,"5","1"))+field("Seconds",num("tmS",0,"0","1"))+'</div>'+
   '<div class="clock-face" id="tmFace">05:00.00</div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="tmStart">Start timer</button><button class="btn ghost" id="tmReset">Reset</button></div></div>';
  var swTab=$("#swTab",el),tmTab=$("#tmTab",el);
  swTab.addEventListener("click",function(){$("#swPane",el).hidden=false;$("#tmPane",el).hidden=true;swTab.classList.remove("ghost");tmTab.classList.add("ghost")});
  tmTab.addEventListener("click",function(){$("#swPane",el).hidden=true;$("#tmPane",el).hidden=false;tmTab.classList.remove("ghost");swTab.classList.add("ghost")});
  var running=false,startAt=0,elapsed=0,laps=[];
  var face=$("#swFace",el);
  later(function(){if(running)face.textContent=fmtClock(elapsed+performance.now()-startAt)},31);
  $("#swStart",el).addEventListener("click",function(){
    if(running){elapsed+=performance.now()-startAt;running=false;this.textContent="Resume"}
    else{startAt=performance.now();running=true;this.textContent="Pause"}
  });
  $("#swLap",el).addEventListener("click",function(){
    var now=elapsed+(running?performance.now()-startAt:0);
    laps.push(now);
    $("#swLaps",el).innerHTML=laps.map(function(l,i){
      var split=i?l-laps[i-1]:l;
      return '<div class="result"><p><b>Lap '+(i+1)+'</b> · '+fmtClock(l)+' <span class="note">(split '+fmtClock(split)+')</span></p></div>';
    }).join("");
  });
  $("#swReset",el).addEventListener("click",function(){running=false;elapsed=0;laps=[];face.textContent="00:00.00";$("#swLaps",el).innerHTML="";$("#swStart",el).textContent="Start"});
  var tmRunning=false,tmEnd=0,tmLeft=0;
  function tmTotal(){return ((parseInt(val("tmH"))||0)*3600+(parseInt(val("tmM"))||0)*60+(parseInt(val("tmS"))||0))*1000}
  function beep(){
    try{var ctx=new (window.AudioContext||window.webkitAudioContext)();
      [0,0.35,0.7].forEach(function(off){var o=ctx.createOscillator(),g=ctx.createGain();
        o.frequency.value=880;g.gain.value=0.2;o.connect(g);g.connect(ctx.destination);
        o.start(ctx.currentTime+off);o.stop(ctx.currentTime+off+0.25)});
    }catch(e){}
    if(navigator.vibrate)navigator.vibrate([200,100,200]);
  }
  later(function(){
    if(!tmRunning)return;
    tmLeft=Math.max(0,tmEnd-performance.now());
    $("#tmFace",el).textContent=fmtClock(tmLeft);
    if(tmLeft<=0){tmRunning=false;$("#tmStart",el).textContent="Start timer";beep();toast("Time is up!")}
  },100);
  ["tmH","tmM","tmS"].forEach(function(id){$("#"+id,el).addEventListener("input",function(){
    if(!tmRunning)$("#tmFace",el).textContent=fmtClock(tmTotal())})});
  $("#tmStart",el).addEventListener("click",function(){
    if(tmRunning){tmLeft=Math.max(0,tmEnd-performance.now());tmRunning=false;this.textContent="Resume"}
    else{
      if(tmLeft<=0)tmLeft=tmTotal();
      if(tmLeft<=0){toast("Set a time first");return}
      tmEnd=performance.now()+tmLeft;tmRunning=true;this.textContent="Pause";
    }
  });
  $("#tmReset",el).addEventListener("click",function(){tmRunning=false;tmLeft=0;$("#tmFace",el).textContent=fmtClock(tmTotal());$("#tmStart",el).textContent="Start timer"});
};
RENDER["pomodoro"]=function(el){
  el.innerHTML='<div class="row">'+field("Focus minutes",num("poFocus",25,"25","1"))+field("Break minutes",num("poBreak",5,"5","1"))+'</div>'+
   '<p style="text-align:center"><span class="tag" id="poPhase">Ready to focus</span></p>'+
   '<div class="clock-face" id="poFace">25:00</div>'+
   '<div class="btnrow" style="justify-content:center"><button class="btn" id="poStart">Start focus</button><button class="btn ghost" id="poReset">Reset</button></div>'+
   '<p class="note" style="text-align:center" id="poCount">Completed focus sessions: 0</p>';
  var running=false,endAt=0,left=0,phase="focus",done=0;
  function beep(){try{var ctx=new (window.AudioContext||window.webkitAudioContext)();
    var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=740;g.gain.value=0.2;
    o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.5)}catch(e){}
    if(navigator.vibrate)navigator.vibrate(200)}
  function show(ms){var s=Math.ceil(ms/1000);$("#poFace",el).textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
  later(function(){
    if(!running)return;
    left=Math.max(0,endAt-performance.now());show(left);
    if(left<=0){
      beep();
      if(phase==="focus"){done++;$("#poCount",el).textContent="Completed focus sessions: "+done;
        phase="break";left=(parseInt(val("poBreak"))||5)*60000;
        $("#poPhase",el).textContent="Break time — stretch and look away";
      }else{phase="focus";left=(parseInt(val("poFocus"))||25)*60000;
        $("#poPhase",el).textContent="Focus time";}
      endAt=performance.now()+left;show(left);
    }
  },250);
  $("#poStart",el).addEventListener("click",function(){
    if(running){left=Math.max(0,endAt-performance.now());running=false;this.textContent="Resume"}
    else{
      if(left<=0)left=(parseInt(val("poFocus"))||25)*60000;
      endAt=performance.now()+left;running=true;this.textContent="Pause";
      $("#poPhase",el).textContent=phase==="focus"?"Focus time":"Break time";
    }
  });
  $("#poReset",el).addEventListener("click",function(){
    running=false;phase="focus";left=0;show((parseInt(val("poFocus"))||25)*60000);
    $("#poPhase",el).textContent="Ready to focus";$("#poStart",el).textContent="Start focus";
  });
};
RENDER["typing-test"]=function(el){
  var SENTENCES=[
   "The quick brown fox jumps over the lazy dog near the river bank.",
   "Practice makes progress, and small daily habits build strong skills over time.",
   "Smart tools save time when they are simple, fast and private by design.",
   "Reading books every day improves vocabulary, focus and clear thinking.",
   "Good design is invisible until the moment you really need it to work."
  ];
  var target=SENTENCES[Math.floor(Math.random()*SENTENCES.length)],startAt=null;
  el.innerHTML='<div class="typing-text" id="tyText"></div>'+
   field("Type here — timer starts on your first keystroke",'<textarea id="tyIn" placeholder="Start typing…" autocomplete="off" autocapitalize="off"></textarea>')+
   '<div class="btnrow"><button class="btn small ghost" id="tyNew">New sentence</button></div>'+resultBox();
  function draw(){
    var typed=$("#tyIn",el).value;
    $("#tyText",el).innerHTML=target.split("").map(function(c,i){
      if(i>=typed.length)return esc(c);
      return '<span class="'+(typed[i]===c?"done":"wrong")+'">'+esc(c)+'</span>';
    }).join("");
  }
  draw();
  $("#tyIn",el).addEventListener("input",function(){
    if(!startAt&&this.value)startAt=performance.now();
    draw();
    var typed=this.value;
    if(typed.length>=target.length){
      var mins=(performance.now()-startAt)/60000;
      var correct=0;for(var i=0;i<target.length;i++)if(typed[i]===target[i])correct++;
      var wpm=Math.round((correct/5)/mins),acc=Math.round(correct/target.length*100);
      setRes('<div class="big" style="text-align:center">'+wpm+' WPM · '+acc+'% accuracy</div><p style="text-align:center">Finished in '+fmt(mins*60,1)+' seconds.</p>');
    }
  });
  $("#tyNew",el).addEventListener("click",function(){
    target=SENTENCES[Math.floor(Math.random()*SENTENCES.length)];
    startAt=null;$("#tyIn",el).value="";setRes("");draw();$("#tyIn",el).focus();
  });
};
RENDER["reaction-time"]=function(el){
  el.innerHTML='<button class="react-box" id="rxBox">Tap to start.<br><span style="font-size:.95rem;font-weight:500">Wait for green, then tap as fast as you can.</span></button>'+resultBox();
  var state="idle",timer=null,greenAt=0,best=null;
  var box=$("#rxBox",el);
  box.addEventListener("click",function(){
    if(state==="idle"||state==="done"){
      state="waiting";box.className="react-box wait";box.textContent="Wait for green…";
      timer=setTimeout(function(){state="go";greenAt=performance.now();box.className="react-box go";box.textContent="TAP!"},1200+Math.random()*3000);
      timers.push(timer);
    }else if(state==="waiting"){
      clearTimeout(timer);state="idle";box.className="react-box";box.innerHTML="Too soon! Tap to try again.";
    }else if(state==="go"){
      var ms=Math.round(performance.now()-greenAt);
      state="done";box.className="react-box";box.innerHTML="Tap to go again.";
      if(!best||ms<best)best=ms;
      setRes('<div class="big" style="text-align:center">'+ms+' ms</div><p style="text-align:center">Best this session: '+best+' ms. Average human reaction is around 250 ms.</p>');
    }
  });
};
RENDER["world-clock"]=function(el){
  var CITIES=[["Karachi","Asia/Karachi"],["Dubai","Asia/Dubai"],["Delhi","Asia/Kolkata"],["Riyadh","Asia/Riyadh"],
   ["London","Europe/London"],["New York","America/New_York"],["Toronto","America/Toronto"],["Sydney","Australia/Sydney"]];
  el.innerHTML='<div class="stats" id="wcGrid"></div>'+
   '<h3 style="margin:26px 0 12px">Convert a time</h3>'+
   '<div class="row3">'+field("Time",'<input type="time" id="wcTime" value="12:00">')+
   field("From city",sel("wcFrom",CITIES.map(function(c){return [c[1],c[0]]}),"Asia/Karachi"))+
   field("To city",sel("wcTo",CITIES.map(function(c){return [c[1],c[0]]}),"Asia/Dubai"))+'</div>'+resultBox();
  function draw(){
    var now=new Date();
    $("#wcGrid",el).innerHTML=CITIES.map(function(c){
      var t=new Intl.DateTimeFormat("en-GB",{timeZone:c[1],hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true}).format(now);
      var d=new Intl.DateTimeFormat("en-GB",{timeZone:c[1],weekday:"short",day:"numeric",month:"short"}).format(now);
      return '<div class="stat"><b style="font-size:1.1rem">'+t+'</b><span>'+c[0]+' · '+d+'</span></div>';
    }).join("");
  }
  draw();later(draw,1000);
  function offsetMinutes(tz,date){
    var parts=new Intl.DateTimeFormat("en-US",{timeZone:tz,hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(date);
    var o={};parts.forEach(function(p){o[p.type]=p.value});
    var asUTC=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute,+o.second);
    return (asUTC-date.getTime())/60000;
  }
  function convert(){
    var t=val("wcTime");if(!t){setRes("");return}
    var hm=t.split(":"),now=new Date();
    var base=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+hm[0],+hm[1]);
    var diff=offsetMinutes(val("wcTo"),base)-offsetMinutes(val("wcFrom"),base);
    var out=new Date(base.getTime()+diff*60000);
    var fromName=$("#wcFrom",el).selectedOptions[0].text,toName=$("#wcTo",el).selectedOptions[0].text;
    setRes('<div class="big">'+t+' in '+esc(fromName)+' = '+out.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})+' in '+esc(toName)+'</div>'+
     '<p>Difference: '+(diff>=0?"+":"")+fmt(diff/60,2)+' hours (based on today\'s offsets).</p>');
  }
  ["wcTime","wcFrom","wcTo"].forEach(function(id){$("#"+id,el).addEventListener("input",convert);$("#"+id,el).addEventListener("change",convert)});
  convert();
};


/* ============ DEVELOPER & DESIGN ============ */
RENDER["json-formatter"]=function(el){
  textTool(el,{inputLabel:"JSON input",placeholder:'{"name":"ToolSphere","free":true}',
   buttons:[
    {label:"Format / Beautify",fn:function(s){return JSON.stringify(JSON.parse(s),null,2)}},
    {label:"Minify",fn:function(s){return JSON.stringify(JSON.parse(s))}},
    {label:"Validate only",ghost:true,fn:function(s){var o=JSON.parse(s);
      return "✓ Valid JSON — "+(Array.isArray(o)?"array with "+o.length+" items":typeof o==="object"&&o?"object with "+Object.keys(o).length+" keys":typeof o)}}
   ]});
  var tin=$("#tin",el);tin.classList.add("mono");
  var tout=$("#tout",el);if(tout)tout.classList.add("mono");
};
RENDER["base64"]=function(el){
  textTool(el,{inputLabel:"Text or Base64",placeholder:"Hello, ToolSphere!",
   buttons:[
    {label:"Encode to Base64",fn:function(s){
      var bytes=new TextEncoder().encode(s),bin="";
      bytes.forEach(function(b){bin+=String.fromCharCode(b)});
      return btoa(bin);
    }},
    {label:"Decode from Base64",fn:function(s){
      var bin=atob(s.trim().replace(/\s+/g,""));
      var bytes=Uint8Array.from(bin,function(c){return c.charCodeAt(0)});
      return new TextDecoder().decode(bytes);
    }}
   ]});
};
RENDER["url-encode"]=function(el){
  textTool(el,{inputLabel:"URL or text",placeholder:"https://example.com/search?q=hello world&lang=en",
   buttons:[
    {label:"Encode URL",fn:function(s){return encodeURI(s)}},
    {label:"Encode component",fn:function(s){return encodeURIComponent(s)}},
    {label:"Decode",fn:function(s){return decodeURIComponent(s.replace(/\+/g," "))}}
   ]});
};
function hexToRgb(hex){
  var m=hex.replace("#","").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:null;
}
function rgbToHsl(r,g,b){
  r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0;
  if(mx!==mn){var d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);
    if(mx===r)h=((g-b)/d+(g<b?6:0));else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60}
  return [Math.round(h),Math.round(s*100),Math.round(l*100)];
}
RENDER["color-picker"]=function(el){
  el.innerHTML='<div class="row"><div class="field"><label class="f">Pick a colour</label><input type="color" id="cpPick" value="#0e7c86"></div>'+
   field("Or type a HEX code",txt("cpHex","#0e7c86","#0e7c86"))+'</div><div id="cpOut"></div>';
  function show(hex){
    var rgb=hexToRgb(hex);if(!rgb)return;
    var hsl=rgbToHsl(rgb[0],rgb[1],rgb[2]);
    var rows=[["HEX",hex.toUpperCase()],["RGB","rgb("+rgb.join(", ")+")"],["HSL","hsl("+hsl[0]+", "+hsl[1]+"%, "+hsl[2]+"%)"]];
    $("#cpOut",el).innerHTML='<div style="height:110px;border-radius:16px;background:'+hex+';border:1px solid var(--line)"></div>'+
     rows.map(function(r){return '<div class="result" style="display:flex;justify-content:space-between;align-items:center"><p style="margin:0"><b>'+r[0]+'</b> · <span class="mono">'+r[1]+'</span></p><button class="btn small" data-copy="'+r[1]+'">Copy</button></div>'}).join("");
    $$("[data-copy]",el).forEach(function(b){b.addEventListener("click",function(){copyText(b.getAttribute("data-copy"))})});
  }
  $("#cpPick",el).addEventListener("input",function(){$("#cpHex",el).value=this.value;show(this.value)});
  $("#cpHex",el).addEventListener("input",function(){
    var v=this.value.trim();if(v[0]!=="#")v="#"+v;
    if(hexToRgb(v)){$("#cpPick",el).value=v;show(v)}
  });
  show("#0e7c86");
};
RENDER["uuid-generator"]=function(el){
  el.innerHTML='<div class="row">'+field("How many UUIDs",num("uuCount",5,"5","1"))+
   '<div class="field"><label class="f">&nbsp;</label><button class="btn" id="uuGen" style="width:100%">Generate UUIDs</button></div></div>'+
   field("UUIDs (version 4)",'<textarea id="uuOut" class="mono" readonly></textarea>')+
   '<div class="btnrow"><button class="btn small" id="uuCopy">Copy all</button></div>';
  function gen(){
    var n=Math.min(500,Math.max(1,parseInt(val("uuCount"))||5)),out=[];
    for(var i=0;i<n;i++)out.push(crypto.randomUUID?crypto.randomUUID():
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){
        var r=secureRandomInt(16);return (c==="x"?r:(r&0x3|0x8)).toString(16)}));
    $("#uuOut",el).value=out.join("\n");
  }
  $("#uuGen",el).addEventListener("click",gen);gen();
  $("#uuCopy",el).addEventListener("click",function(){copyText($("#uuOut",el).value)});
};
RENDER["hash-generator"]=function(el){
  el.innerHTML=field("Text to hash",'<textarea id="hsIn" placeholder="Type or paste text…">ToolSphere</textarea>')+
   '<div class="btnrow"><button class="btn" id="hsGo">Generate hashes</button></div><div id="hsOut"></div>'+
   '<p class="note">Hashes are one-way: the original text cannot be recovered from them. Computed locally with Web Crypto.</p>';
  function run(){
    var text=$("#hsIn",el).value,data=new TextEncoder().encode(text);
    var algos=["SHA-1","SHA-256","SHA-384","SHA-512"];
    Promise.all(algos.map(function(a){
      return crypto.subtle.digest(a,data).then(function(buf){
        return [a,Array.prototype.map.call(new Uint8Array(buf),function(b){return ("0"+b.toString(16)).slice(-2)}).join("")];
      });
    })).then(function(rows){
      $("#hsOut",el).innerHTML=rows.map(function(r){
        return '<div class="result"><p style="margin:0 0 6px"><b>'+r[0]+'</b></p><p class="mono" style="word-break:break-all;margin:0 0 10px">'+r[1]+'</p><button class="btn small" data-copy="'+r[1]+'">Copy</button></div>';
      }).join("");
      $$("[data-copy]",el).forEach(function(b){b.addEventListener("click",function(){copyText(b.getAttribute("data-copy"))})});
    }).catch(function(e){$("#hsOut",el).innerHTML='<p class="err">'+esc(e.message)+'</p>'});
  }
  $("#hsGo",el).addEventListener("click",run);run();
};
RENDER["color-palette"]=function(el){
  el.innerHTML='<div class="row">'+field("Base colour",'<input type="color" id="plBase" value="#0e7c86">')+
   field("Palette style",sel("plStyle",[["analogous","Analogous (neighbours)"],["complementary","Complementary"],["triadic","Triadic"],["shades","Shades & tints"],["random","Surprise me"]]))+'</div>'+
   '<div class="btnrow"><button class="btn" id="plGo">Generate palette</button></div><div class="swatch-grid" id="plOut"></div>'+
   '<p class="note">Tap any colour to copy its hex code.</p>';
  function hslToHex(h,s,l){
    h=((h%360)+360)%360;s/=100;l/=100;
    var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r,g,b;
    if(h<60){r=c;g=x;b=0}else if(h<120){r=x;g=c;b=0}else if(h<180){r=0;g=c;b=x}
    else if(h<240){r=0;g=x;b=c}else if(h<300){r=x;g=0;b=c}else{r=c;g=0;b=x}
    return "#"+[r,g,b].map(function(v){return ("0"+Math.round((v+m)*255).toString(16)).slice(-2)}).join("").toUpperCase();
  }
  function gen(){
    var rgb=hexToRgb(val("plBase")),hsl=rgbToHsl(rgb[0],rgb[1],rgb[2]);
    var h=hsl[0],s=Math.max(35,hsl[1]),style=val("plStyle"),colors=[];
    if(style==="analogous")[-60,-30,0,30,60].forEach(function(d){colors.push(hslToHex(h+d,s,52))});
    else if(style==="complementary")[0,30,180,210].forEach(function(d){colors.push(hslToHex(h+d,s,52))}),colors.push(hslToHex(h,s,78));
    else if(style==="triadic")[0,120,240].forEach(function(d){colors.push(hslToHex(h+d,s,52))}),colors.push(hslToHex(h,s,80)),colors.push(hslToHex(h,s,28));
    else if(style==="shades")[18,34,50,66,82].forEach(function(l){colors.push(hslToHex(h,s,l))});
    else for(var i=0;i<5;i++)colors.push(hslToHex(Math.random()*360,45+Math.random()*40,42+Math.random()*22));
    $("#plOut",el).innerHTML=colors.map(function(c){
      return '<button class="swatch" data-copy="'+c+'"><div class="c" style="background:'+c+'"></div><div class="t">'+c+'</div></button>';
    }).join("");
    $$("[data-copy]",el).forEach(function(b){b.addEventListener("click",function(){copyText(b.getAttribute("data-copy"))})});
  }
  $("#plGo",el).addEventListener("click",gen);
  $("#plBase",el).addEventListener("input",gen);
  $("#plStyle",el).addEventListener("change",gen);
  gen();
};
RENDER["gradient-generator"]=function(el){
  el.innerHTML='<div class="row3"><div class="field"><label class="f">Colour 1</label><input type="color" id="grA" value="#0e7c86"></div>'+
   '<div class="field"><label class="f">Colour 2</label><input type="color" id="grB" value="#3b82c4"></div>'+
   field("Angle (degrees)",'<input type="range" id="grAngle" min="0" max="360" value="135">')+'</div>'+
   '<div id="grPrev" style="height:170px;border-radius:18px;border:1px solid var(--line)"></div>'+
   field("CSS code",'<textarea id="grCss" class="mono" readonly style="min-height:80px"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="grCopy">Copy CSS</button><button class="btn small ghost" id="grRandom">Random colours</button></div>';
  function run(){
    var css="background: linear-gradient("+val("grAngle")+"deg, "+val("grA")+", "+val("grB")+");";
    $("#grPrev",el).style.background="linear-gradient("+val("grAngle")+"deg,"+val("grA")+","+val("grB")+")";
    $("#grCss",el).value=css;
  }
  $$("input",el).forEach(function(i){i.addEventListener("input",run)});run();
  $("#grCopy",el).addEventListener("click",function(){copyText($("#grCss",el).value,"CSS copied")});
  $("#grRandom",el).addEventListener("click",function(){
    function rnd(){return "#"+[0,0,0].map(function(){return ("0"+secureRandomInt(256).toString(16)).slice(-2)}).join("")}
    $("#grA",el).value=rnd();$("#grB",el).value=rnd();run();
  });
};
RENDER["css-shadow"]=function(el){
  el.innerHTML='<div class="row">'+field("Horizontal offset (px)",'<input type="range" id="shX" min="-40" max="40" value="0">')+
   field("Vertical offset (px)",'<input type="range" id="shY" min="-40" max="40" value="12">')+'</div>'+
   '<div class="row3">'+field("Blur (px)",'<input type="range" id="shBlur" min="0" max="80" value="28">')+
   field("Spread (px)",'<input type="range" id="shSpread" min="-20" max="30" value="0">')+
   '<div class="field"><label class="f">Shadow colour</label><input type="color" id="shCol" value="#0b2a3c"></div></div>'+
   field("Opacity (%)",'<input type="range" id="shOp" min="5" max="80" value="22">')+
   '<div style="background:var(--bg);border-radius:18px;padding:44px 20px;text-align:center"><div id="shBox" style="background:var(--surface);border-radius:16px;padding:34px;max-width:320px;margin:0 auto;font-weight:700">Preview card</div></div>'+
   field("CSS code",'<textarea id="shCss" class="mono" readonly style="min-height:70px"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="shCopy">Copy CSS</button></div>';
  function run(){
    var rgb=hexToRgb(val("shCol"));
    var css="box-shadow: "+val("shX")+"px "+val("shY")+"px "+val("shBlur")+"px "+val("shSpread")+"px rgba("+rgb.join(", ")+", "+(parseInt(val("shOp"))/100)+");";
    $("#shBox",el).style.boxShadow=css.replace("box-shadow: ","").replace(";","");
    $("#shCss",el).value=css;
  }
  $$("input",el).forEach(function(i){i.addEventListener("input",run)});run();
  $("#shCopy",el).addEventListener("click",function(){copyText($("#shCss",el).value,"CSS copied")});
};
RENDER["meta-tag-generator"]=function(el){
  calcTool(el,field("Page title",txt("mtTitle","ToolSphere — Free Online Tools"))+
   field("Description (aim for 150–160 characters)",'<textarea id="mtDesc" style="min-height:80px">Free online tools that run in your browser: passport photo maker, image compressor, photo to PDF, calculators and more.</textarea>')+
   '<div class="row">'+field("Page URL",txt("mtUrl","https://example.com/"))+
   field("Image URL (for social sharing)",txt("mtImg","https://example.com/cover.jpg"))+'</div>'+
   '<div class="row">'+field("Author",txt("mtAuthor",""))+field("Keywords",txt("mtKw","free tools, passport photo, pdf"))+'</div>',
   function(){
     var title=val("mtTitle"),desc=val("mtDesc");
     var tags=[
      "<title>"+esc(title)+"</title>",
      '<meta name="description" content="'+esc(desc)+'">',
      val("mtKw")?'<meta name="keywords" content="'+esc(val("mtKw"))+'">':"",
      val("mtAuthor")?'<meta name="author" content="'+esc(val("mtAuthor"))+'">':"",
      '<meta name="robots" content="index, follow">',
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="'+esc(title)+'">',
      '<meta property="og:description" content="'+esc(desc)+'">',
      val("mtUrl")?'<meta property="og:url" content="'+esc(val("mtUrl"))+'">':"",
      val("mtImg")?'<meta property="og:image" content="'+esc(val("mtImg"))+'">':"",
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="'+esc(title)+'">',
      '<meta name="twitter:description" content="'+esc(desc)+'">'
     ].filter(Boolean).join("\n");
     return '<p>Title length: <b>'+title.length+'</b> characters · Description: <b>'+desc.length+'</b> characters'+
      (desc.length>160?' <span class="err">(over 160 — search engines may cut it)</span>':"")+'</p>'+
      '<textarea class="mono" readonly style="min-height:220px">'+esc(tags)+'</textarea>'+
      '<div class="btnrow"><button class="btn small" id="mtCopy">Copy meta tags</button></div>';
   });
  el.addEventListener("click",function(e){
    if(e.target.id==="mtCopy"){
      var ta=$("#res textarea",el);if(ta)copyText(ta.value,"Meta tags copied");
    }
  });
};
RENDER["text-to-speech"]=function(el){
  el.innerHTML=field("Text to read aloud",'<textarea id="ttsIn">Welcome to ToolSphere. Every tool here is free and runs in your browser.</textarea>')+
   '<div class="row3">'+field("Voice",'<select id="ttsVoice"></select>')+
   field("Speed",'<input type="range" id="ttsRate" min="50" max="180" value="100">')+
   field("Pitch",'<input type="range" id="ttsPitch" min="50" max="180" value="100">')+'</div>'+
   '<div class="btnrow"><button class="btn" id="ttsPlay">▶ Speak</button><button class="btn ghost" id="ttsStop">Stop</button></div>'+
   '<p class="note">Voices come from your device, so the list differs between phones and computers.</p>';
  if(!window.speechSynthesis){el.innerHTML+='<p class="err">Text to speech is not supported in this browser.</p>';return}
  function fillVoices(){
    var voices=speechSynthesis.getVoices();
    $("#ttsVoice",el).innerHTML=voices.map(function(v,i){
      return '<option value="'+i+'">'+esc(v.name)+' ('+esc(v.lang)+')</option>';
    }).join("")||'<option value="">Default voice</option>';
  }
  fillVoices();
  if(speechSynthesis.onvoiceschanged!==undefined)speechSynthesis.onvoiceschanged=fillVoices;
  $("#ttsPlay",el).addEventListener("click",function(){
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance($("#ttsIn",el).value);
    var voices=speechSynthesis.getVoices(),idx=parseInt(val("ttsVoice"));
    if(voices[idx])u.voice=voices[idx];
    u.rate=parseInt(val("ttsRate"))/100;u.pitch=parseInt(val("ttsPitch"))/100;
    speechSynthesis.speak(u);
  });
  $("#ttsStop",el).addEventListener("click",function(){speechSynthesis.cancel()});
};
RENDER["speech-to-text"]=function(el){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  el.innerHTML=field("Language",sel("stLang",[["en-US","English (US)"],["en-GB","English (UK)"],["ur-PK","Urdu (Pakistan)"],["hi-IN","Hindi (India)"],["ar-AE","Arabic (UAE)"]]))+
   '<div class="btnrow"><button class="btn" id="stGo">🎙 Start dictating</button><button class="btn ghost" id="stStop" disabled>Stop</button></div>'+
   field("Your words",'<textarea id="stOut" placeholder="Your speech will appear here…"></textarea>')+
   '<div class="btnrow"><button class="btn small" id="stCopy">Copy text</button></div><div id="stStatus"></div>';
  if(!SR){
    $("#stStatus",el).innerHTML='<p class="err">Speech recognition is not available in this browser. Try Chrome on Android or desktop — and note it needs an internet connection and microphone permission.</p>';
    $("#stGo",el).disabled=true;return;
  }
  var rec=null;
  $("#stGo",el).addEventListener("click",function(){
    rec=new SR();rec.lang=val("stLang");rec.interimResults=true;rec.continuous=true;
    var base=$("#stOut",el).value;
    rec.onresult=function(e){
      var final="",interim="";
      for(var i=0;i<e.results.length;i++){
        if(e.results[i].isFinal)final+=e.results[i][0].transcript+" ";
        else interim+=e.results[i][0].transcript;
      }
      $("#stOut",el).value=(base?base+" ":"")+final+interim;
    };
    rec.onerror=function(e){$("#stStatus",el).innerHTML='<p class="err">Microphone error: '+esc(e.error)+'. Allow microphone permission and try again.</p>'};
    rec.onend=function(){$("#stGo",el).disabled=false;$("#stStop",el).disabled=true};
    rec.start();
    $("#stGo",el).disabled=true;$("#stStop",el).disabled=false;
    $("#stStatus",el).innerHTML='<p class="note">Listening… speak now.</p>';
  });
  $("#stStop",el).addEventListener("click",function(){if(rec)rec.stop()});
  $("#stCopy",el).addEventListener("click",function(){copyText($("#stOut",el).value)});
};

RENDER["invisible-character"]=function(el){
  var chars=[["Zero-width space","\u200B"],["Zero-width non-joiner","\u200C"],["Word joiner","\u2060"],["Braille blank","\u2800"],["Hangul filler","\u3164"],["Narrow no-break space","\u202F"]];
  el.innerHTML='<p class="note">Tap a button to copy that invisible character. Paste it into a username, bio or message where a blank space is needed. Some apps trim or reject these characters, so test before relying on them.</p>'+
   chars.map(function(c,i){return '<div class="result" style="display:flex;justify-content:space-between;align-items:center"><p style="margin:0"><b>'+c[0]+'</b> <span class="note">U+'+c[1].codePointAt(0).toString(16).toUpperCase()+'</span></p><button class="btn small" data-i="'+i+'">Copy</button></div>'}).join("");
  $$("[data-i]",el).forEach(function(b){b.addEventListener("click",function(){copyText(chars[+b.getAttribute("data-i")][1],"Invisible character copied")})});
};
/* invisible character is part of fancy-text family; expose via emoji page note is unnecessary */
render();
