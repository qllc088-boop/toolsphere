"use strict";
(function(){
/* Hani — ToolSphere. Knows the whole site: 69 tools, calculators, 25 articles,
   38 master prompts, all pages and the contact email. English only. */
var PROMPTS=[["ai-dance-video-master-prompt", "AI Dance Video Master Prompt — Dance Shorts Copy Paste", "video", "ai dance video master prompt — dance shorts copy paste free ai dance video master prompt: plan a 10-second dance short with outfit, stage, camera moves and music beats that match every step. video prompts master prompt"], ["animal-video-prompt", "Animal Video Master Prompt for Cute and Funny Shorts", "video", "animal video master prompt for cute and funny shorts free animal video prompt: plan a cute or funny animal short with a strong first-three-seconds hook, clear scenes and a shareable ending. video prompts master prompt"], ["cartoon-history-video-prompt", "Cartoon History Video Master Prompt for Strange True Stories", "video", "cartoon history video master prompt for strange true stories free cartoon history video prompt: turn a strange true history story into a 2-minute narrated short with scenes, captions and a strong hook. video prompts master prompt"], ["deep-sea-creature-video-master-prompt", "Deep Sea Creature Video Master Prompt — AI Ocean Video Copy Paste", "video", "deep sea creature video master prompt — ai ocean video copy paste free deep sea creature video master prompt: create a 22-second ship-versus-giant-creature ocean short with scenes, sounds and a shocking ending. video prompts master prompt"], ["funny-parrot-video-prompt", "Funny Parrot Video Master Prompt for Silent Comedy Shorts", "video", "funny parrot video master prompt for silent comedy shorts free funny parrot video prompt: silent physical comedy with parrots, clear expressions and a 20-second story that works without dialogue. video prompts master prompt"], ["jungle-wildlife-video-master-prompt", "Jungle Wildlife Video Master Prompt — AI Animal Video Copy Paste", "video", "jungle wildlife video master prompt — ai animal video copy paste free jungle wildlife video master prompt: plan a 15-second cinematic jungle animal short with a strong hook, realistic scenes and natural sounds. video prompts master prompt"], ["map-geography-video-master-prompt", "Map Geography Video Master Prompt (Copy Paste)", "video", "map geography video master prompt (copy paste) free map geography video master prompt: create 30–60 second satellite-map geography shorts with a hook question, smooth zoom, labels and voiceover script. video prompts master prompt"], ["motivational-story-video-master-prompt", "Motivational Story Video Master Prompt — AI Story Shorts Copy Paste", "video", "motivational story video master prompt — ai story shorts copy paste free motivational story video master prompt: create a 60-second emotional story short with hook, struggle, turning point and a memorable ending line. video prompts master prompt"], ["product-ad-video-prompt", "Product Ad Video Master Prompt for Small Business Sales", "video", "product ad video master prompt for small business sales free product ad video prompt: a 20-second product video plan with hook, demo, benefit and a clear call to action for whatsapp and social media. video prompts master prompt"], ["quiz-video-master-prompt", "Quiz Video Master Prompt — AI Quiz Shorts Copy Paste", "video", "quiz video master prompt — ai quiz shorts copy paste free quiz video master prompt: make a 50-second quiz short with numbered options, a full 5-second countdown and the correct answer reveal. video prompts master prompt"], ["stickman-animation-video-prompt", "Stickman Animation Video Master Prompt for Funny Short Stories", "video", "stickman animation video master prompt for funny short stories free stickman animation video prompt: simple line characters, clear expressions and a funny 30-second story for shorts, reels and tiktok. video prompts master prompt"], ["ai-360-photo-prompt", "AI 360 Photo Prompt — Facebook 360 Picture Copy Paste", "image", "ai 360 photo prompt — facebook 360 picture copy paste free ai 360 photo prompt: create equirectangular 360-degree pictures for facebook with the right size, horizon and seamless edges. image & photo prompts master prompt"], ["ai-portrait-photo-prompt", "AI Portrait Photo Master Prompt for Profile Pictures", "image", "ai portrait photo master prompt for profile pictures free ai portrait photo prompt: a clean professional profile picture with natural skin, soft light and a plain background. image & photo prompts master prompt"], ["ai-product-photo-prompt", "AI Product Photo Master Prompt for Online Selling", "image", "ai product photo master prompt for online selling free ai product photo prompt: clean studio-style product images on a plain background for daraz, whatsapp and online stores. image & photo prompts master prompt"], ["ai-wallpaper-prompt", "AI Wallpaper Prompt — 4K Phone Wallpaper Copy Paste", "image", "ai wallpaper prompt — 4k phone wallpaper copy paste free ai wallpaper master prompt: create stunning 4k phone and desktop wallpapers with the right size, clean composition and no text. image & photo prompts master prompt"], ["cartoon-profile-picture-prompt", "Cartoon Profile Picture Prompt — AI Avatar DP Copy Paste", "image", "cartoon profile picture prompt — ai avatar dp copy paste free cartoon profile picture master prompt: turn your style into a clean 3d cartoon avatar dp for facebook, whatsapp and tiktok. image & photo prompts master prompt"], ["food-photography-prompt", "Food Photography Prompt — AI Restaurant Food Photo Copy Paste", "image", "food photography prompt — ai restaurant food photo copy paste free food photography master prompt: create mouth-watering restaurant food photos for menus, whatsapp and facebook food pages. image & photo prompts master prompt"], ["logo-design-prompt", "Logo Design Master Prompt for a Clean Small-Business Logo", "image", "logo design master prompt for a clean small-business logo free logo design prompt: a simple, memorable logo idea with flat colours that works on a shop board, invoice and profile picture. image & photo prompts master prompt"], ["youtube-thumbnail-prompt", "YouTube Thumbnail Master Prompt That Gets Clicks", "image", "youtube thumbnail master prompt that gets clicks free youtube thumbnail prompt: one big subject, three bold words and strong contrast so viewers tap your video. image & photo prompts master prompt"], ["business-website-prompt", "Business Website Coding Master Prompt for a Trading Company", "website", "business website coding master prompt for a trading company free business website prompt: services, gallery, regions served and contact sections that make a small company look established. website coding prompts master prompt"], ["online-store-website-prompt", "Online Store Website Coding Master Prompt with Cash on Delivery", "website", "online store website coding master prompt with cash on delivery free online store website prompt: product pages, cart, cash-on-delivery checkout and order tracking for a small e-commerce shop. website coding prompts master prompt"], ["portfolio-website-prompt", "Portfolio Website Coding Prompt — Personal Website Copy Paste", "website", "portfolio website coding prompt — personal website copy paste free portfolio website coding master prompt: build a fast personal portfolio with projects, services, contact form and seo in clean code. website coding prompts master prompt"], ["restaurant-website-prompt", "Restaurant Website Coding Prompt — Online Menu Website Copy Paste", "website", "restaurant website coding prompt — online menu website copy paste free restaurant website coding master prompt: build an online menu website with food gallery, whatsapp ordering, location and seo. website coding prompts master prompt"], ["tools-website-coding-prompt", "Tools Website Coding Master Prompt (Fast, SEO Ready)", "website", "tools website coding master prompt (fast, seo ready) free website coding prompt: build a fast free-tools website with tool pages, guides, sitemap and seo, ready for google and adsense. website coding prompts master prompt"], ["utility-app-prompt", "All-in-One Utility App Master Prompt (Calculator, QR, Converter)", "app", "all-in-one utility app master prompt (calculator, qr, converter) free utility app prompt: calculator, qr scanner, unit converter, torch and notes in one light offline android app. app prompts master prompt"], ["document-toolkit-app-prompt", "Document Toolkit Android App Master Prompt (Offline, Free)", "app", "document toolkit android app master prompt (offline, free) free android app prompt: an offline document toolkit with pdf scanner, photo-to-pdf, exact-kb compression and passport photo maker. app prompts master prompt"], ["expense-tracker-app-prompt", "Expense Tracker App Master Prompt for Daily Spending", "app", "expense tracker app master prompt for daily spending free expense tracker app prompt: record daily income and spending, monthly reports and reminders, simple enough for shopkeepers and families. app prompts master prompt"], ["fitness-tracker-app-prompt", "Fitness Tracker App Prompt — Step Counter App Copy Paste", "app", "fitness tracker app prompt — step counter app copy paste free fitness tracker app master prompt: build a step counter and workout app with daily goals, charts, water reminder and offline data. app prompts master prompt"], ["prayer-times-app-prompt", "Prayer Times App Prompt — Namaz App Coding Copy Paste", "app", "prayer times app prompt — namaz app coding copy paste free prayer times app master prompt: build an offline namaz app with prayer times, countdown, qibla, tasbih and quran features. app prompts master prompt"], ["dress-up-game-prompt", "Dress-Up Fashion Game Master Prompt with Runway and Judges", "game", "dress-up fashion game master prompt with runway and judges free dress-up game prompt: outfits, themes, runway walk and judge scores in a colourful browser fashion game. game prompts master prompt"], ["html5-runner-game-prompt", "HTML5 Endless Runner Game Master Prompt (Browser Game)", "game", "html5 endless runner game master prompt (browser game) free html5 game prompt: an endless runner game with coins, levels and mobile controls that runs in any browser. game prompts master prompt"], ["puzzle-game-prompt", "Puzzle Game Prompt — HTML5 Match Puzzle Copy Paste", "game", "puzzle game prompt — html5 match puzzle copy paste free puzzle game master prompt: build a colourful html5 match-3 puzzle game with levels, combos, boosters and score in one file. game prompts master prompt"], ["quiz-game-prompt", "Quiz Game Master Prompt with Timer, Lifelines and Levels", "game", "quiz game master prompt with timer, lifelines and levels free quiz game prompt: categories, timer, 50:50 lifeline and levels in a clean browser trivia game. game prompts master prompt"], ["racing-game-prompt", "Racing Game Prompt — HTML5 Car Racing Copy Paste", "game", "racing game prompt — html5 car racing copy paste free racing game master prompt: build an html5 car racing game with steering, traffic, nitro, coins and levels in one file. game prompts master prompt"], ["facebook-ad-copy-prompt", "Facebook Ad Copy Master Prompt for Small Business Ads", "business", "facebook ad copy master prompt for small business ads free facebook ad copy prompt: scroll-stopping primary text, headline and call to action for product and service ads. business & marketing prompts master prompt"], ["small-business-plan-prompt", "Small Business Plan Master Prompt for a New Shop or Store", "business", "small business plan master prompt for a new shop or store free small business plan prompt: costs, pricing, monthly target and risks in a simple one-page plan for a new business. business & marketing prompts master prompt"], ["whatsapp-sales-message-prompt", "WhatsApp Sales Message Master Prompt That Gets Replies", "business", "whatsapp sales message master prompt that gets replies free whatsapp sales message prompt: short selling messages with offer, price and one clear reply action for small shops. business & marketing prompts master prompt"], ["youtube-channel-plan-prompt", "YouTube Channel Plan Prompt — 30 Day Growth Plan Copy Paste", "business", "youtube channel plan prompt — 30 day growth plan copy paste free youtube channel plan master prompt: niche, channel setup, 30-day upload plan, titles, thumbnails and monetization roadmap. business & marketing prompts master prompt"]];
var CAT_NAMES={video:"Video",image:"Image & Photo",website:"Website Coding",app:"App",game:"Game",business:"Business & Marketing"};
var PAGES=[
 ["about","About ToolSphere","about website who we are toolsphere kya hai"],
 ["contact","Contact Us","contact email message support help rabta"],
 ["privacy","Privacy Policy","privacy policy data files upload safe"],
 ["terms","Terms & Conditions","terms conditions rules"],
 ["disclaimer","Disclaimer","disclaimer"],
 ["cookie-policy","Cookie Policy","cookie cookies policy"],
 ["tools","All Tools","all tools list saare tools"],
 ["calculators","Calculators","calculators calculator hisaab"],
 ["articles","Articles & Guides","articles guides blog parhna"],
 ["document-toolkit","Document Toolkit","document toolkit documents paperwork"],
 ["prompts","Master Prompts","prompts master prompt copy paste"]
];
var EMAIL="info@toolsphere.site";
function toolLink(r){return '<a href="/tool/'+r.id+'/">'+esc(r.title)+"</a>"}
function artLink(r){return '<a href="/article/'+r.slug+'/">'+esc(r.title)+"</a>"}
function promptLink(p){return '<a href="/prompt/'+p[0]+'/">'+esc(p[1])+"</a>"}
function score(q,text,w){var c=0;text.split(/\s+/).forEach(function(i){if(i.length>2&&q.indexOf(i)>-1)c+=w});return c}
var STOP={prompt:1,prompts:1,master:1,copy:1,paste:1,free:1,the:1,and:1,for:1,chahiye:1,hai:1,ka:1,ki:1,ke:1,mein:1,do:1,give:1,need:1,want:1,please:1};
function promptMatches(q){
  var words=q.trim().split(/\s+/).filter(function(w){return w.length>2&&!STOP[w]});
  return PROMPTS.map(function(p){
    var s=0;
    words.forEach(function(w){
      if(p[1].toLowerCase().indexOf(w)>-1)s+=4;
      else if(p[3].indexOf(w)>-1)s+=2;
      if(p[0].replace(/-/g," ").indexOf(w)>-1)s+=3;
    });
    if(q.indexOf(p[0].replace(/-/g," "))>-1)s+=8;
    return {p:p,s:s};
  }).filter(function(r){return r.s>=4}).sort(function(a,b){return b.s-a.s});
}
function catList(cat){
  var list=PROMPTS.filter(function(p){return p[2]===cat});
  return "Here are the <b>"+CAT_NAMES[cat]+"</b> master prompts ("+list.length+"):<br>"+
    list.slice(0,6).map(function(p){return "• "+promptLink(p)}).join("<br>")+
    '<br>See all of them on the <a href="/prompts/?cat='+cat+'">Prompts page</a>.';
}
function promptAnswer(q){
  var m=promptMatches(q);
  var cat=null;
  if(/\b(video|reel|shorts|animation)\b/.test(q))cat="video";
  else if(/\b(image|photo|picture|wallpaper|logo|thumbnail|dp|avatar)\b/.test(q))cat="image";
  else if(/\b(website|web|site|coding|store|shop)\b/.test(q))cat="website";
  else if(/\b(app|android|application)\b/.test(q))cat="app";
  else if(/\b(game|gaming)\b/.test(q))cat="game";
  else if(/\b(business|marketing|ad|ads|sales|whatsapp|youtube channel)\b/.test(q))cat="business";
  var catWords={video:1,reel:1,shorts:1,animation:1,image:1,photo:1,picture:1,website:1,web:1,site:1,coding:1,app:1,android:1,application:1,game:1,gaming:1,business:1,marketing:1};
  var topicWords=q.trim().split(/\s+/).filter(function(w){return w.length>2&&!STOP[w]&&!catWords[w]});
  var specific=m.length&&m[0].s>=7&&topicWords.length>0;
  if(specific){
    var out="Here is the master prompt for that:<br><b>"+promptLink(m[0].p)+"</b> ("+CAT_NAMES[m[0].p[2]]+") — open it, press <b>Copy master prompt</b>, and paste it into your AI tool.";
    var others=m.slice(1,4);
    if(others.length)out+="<br><br>These may also help:<br>"+others.map(function(r){return "• "+promptLink(r.p)}).join("<br>");
    out+='<br><br>Browse all 38 on the <a href="/prompts/">Prompts page</a>.';
    return out;
  }
  if(cat)return catList(cat);
  if(m.length){
    return "These master prompts match:<br>"+m.slice(0,4).map(function(r){return "• "+promptLink(r.p)}).join("<br>")+
      '<br>Or browse all 38 on the <a href="/prompts/">Prompts page</a> — Video, Image &amp; Photo, Website Coding, App, Game and Business &amp; Marketing.';
  }
  return 'ToolSphere has <b>38 free master prompts</b> — Video, Image &amp; Photo, Website Coding, App, Game and Business &amp; Marketing. Open the <a href="/prompts/">Prompts page</a>, pick one, and press <b>Copy master prompt</b>. You can also type a topic here, for example <b>parrot prompt</b> or <b>logo prompt</b>.';
}
function answer(raw){
  var q=" "+String(raw||"").toLowerCase().trim()+" ";
  if(!q.trim())return "Type your question — for example <b>passport photo</b>, <b>parrot prompt</b> or <b>emi calculator</b>. I will give you the right link.";
  if(/\b(hi|hello|hey|salam|assalam)\b/.test(q))return "Hello! I am <b>Hani</b>. I know all of ToolSphere — 69 free tools, calculators, 25 guides and 38 master prompts. Type what you need, for example <b>passport photo</b>, <b>video prompt</b> or <b>EMI calculator</b>.";
  if(/thank|great|nice|shukriya/.test(q))return "Glad I could help! Type the name of any other tool or prompt you need.";
  if(/contact|email|support|help desk|rabta|message bhejna|phone|whatsapp|call/.test(q))return 'You can email us directly at <a href="mailto:'+EMAIL+'"><b>'+EMAIL+'</b></a>, call us at <a href="tel:+12724389542"><b>+1 (272) 438-9542</b></a>, message us on <a href="https://wa.me/12724389542" target="_blank" rel="noopener"><b>WhatsApp</b></a>, or send a message on the <a href="/contact/">Contact page</a>. If you need help finding a tool or prompt, type it here and I will point you to the right one.';
  if(/price|cost|free|charge|pay|paisa|qeemat/.test(q))return "Everything on ToolSphere is <b>completely free</b> — all 69 tools, calculators, guides and 38 master prompts. No sign-up, no watermark. Start with "+toolLink(TOOL_MAP["passport-photo"])+' or browse <a href="/tools/">all tools</a> and <a href="/prompts/">all prompts</a>.';
  if(/upload|privacy|safe|secure|data|file.*server/.test(q))return 'Your files are <b>never uploaded</b> — every tool runs in your browser, so your photos and PDFs stay on your phone or computer. Details: <a href="/privacy/">Privacy Policy</a>.';
  if(/dark mode|light mode|theme/.test(q))return "Use the moon/sun button at the top of any page to switch between dark and light mode. Your choice is remembered on every page.";
  if(/about|website kya|ye website|what is toolsphere|who are you|tum kaun/.test(q))return 'ToolSphere is a free tools website: <b>69 tools</b>, calculators, a <a href="/document-toolkit/">Document Toolkit</a>, <b>25 guides</b> and <b>38 master prompts</b> — everything runs in your browser, files are never uploaded. More on the <a href="/about/">About page</a>. Email: <a href="mailto:'+EMAIL+'">'+EMAIL+"</a>.";
  if(/prompt|copy paste/.test(q))return promptAnswer(q);
  if(/privacy policy/.test(q))return 'Here is our <a href="/privacy/">Privacy Policy</a>. Short version: your files are never uploaded, tools run in your browser.';
  if(/\bterms\b/.test(q))return 'Here are the <a href="/terms/">Terms &amp; Conditions</a>.';
  if(/disclaimer/.test(q))return 'Here is the <a href="/disclaimer/">Disclaimer</a>.';
  if(/cookie/.test(q))return 'Here is the <a href="/cookie-policy/">Cookie Policy</a>.';
  if(/calculator/.test(q)&&!/emi|vat|bmi|age|gratuity|percent|loan|salary/.test(q)){
    var calcs=TOOLS.map(function(a){return TOOL_MAP[a[0]]}).filter(function(a){return a.cat==="Calculators"});
    return "Here are the calculators:<br>"+calcs.map(function(a){return "• "+toolLink(a)}).join("<br>")+'<br>Full list: <a href="/calculators/">Calculators page</a>';
  }
  if(/article|guide|blog|read|parhna/.test(q)&&q.trim().split(/\s+/).length<4)return "ToolSphere has "+ARTICLES.length+' original guides. Browse <a href="/articles/">all articles</a>, or type a topic — for example <b>NADRA photo 50kb</b>.';
  if(/all tools|list|saare tools/.test(q))return 'There are 69 tools in 7 categories: Document, Image, Calculators, Text, Generators, Time &amp; Fun, and Developer. Search on the <a href="/tools/">All Tools page</a>, or browse <a href="/prompts/">38 master prompts</a>.';
  if(/document toolkit|document tools/.test(q))return 'The Document Toolkit includes passport photo, exact-KB compression, ID card A4, signature resize, photo to PDF, PDF merge/split/compress and OCR: <a href="/document-toolkit/">open the Document Toolkit</a>.';
  var tools=TOOLS.map(function(a){return TOOL_MAP[a[0]]}).map(function(a){
    var s=score(q,a.title.toLowerCase(),3)+score(q,(a.kw||"").toLowerCase(),2)+score(q,a.desc.toLowerCase(),1)+score(q,a.cat.toLowerCase(),1);
    if(q.indexOf(a.id.replace(/-/g," "))>-1)s+=6;
    return {t:a,s:s};
  }).filter(function(a){return a.s>0}).sort(function(a,b){return b.s-a.s});
  var arts=ARTICLES.map(function(a){return {a:a,s:score(q,a.title.toLowerCase(),2)+score(q,a.excerpt.toLowerCase(),1)}})
    .filter(function(a){return a.s>2}).sort(function(a,b){return b.s-a.s});
  var pm=promptMatches(q);
  if(tools.length&&tools[0].s>=3){
    var h=tools.slice(0,3);
    var out="Here is the right tool for that:<br><b>"+toolLink(h[0].t)+"</b> — "+esc(h[0].t.desc);
    if(h.length>1)out+="<br><br>These may also help:<br>"+h.slice(1).map(function(a){return "• "+toolLink(a.t)}).join("<br>");
    if(arts.length)out+="<br><br>You can also read this guide: "+artLink(arts[0].a);
    if(pm.length&&pm[0].s>=11)out+="<br><br>Related master prompt: "+promptLink(pm[0].p);
    return out;
  }
  if(pm.length&&pm[0].s>=7)return promptAnswer(q);
  if(arts.length)return "Here is a guide on that topic: <b>"+artLink(arts[0].a)+"</b><br>"+esc(arts[0].a.excerpt);
  var page=PAGES.map(function(p){return {p:p,s:score(q,p[2],3)}}).filter(function(r){return r.s>=3}).sort(function(a,b){return b.s-a.s});
  if(page.length)return 'Here is the page you need: <a href="/'+page[0].p[0]+'/"><b>'+page[0].p[1]+"</b></a>.";
  return "I could not find that exact name. Try one of these popular ones:<br>• "+toolLink(TOOL_MAP["passport-photo"])+"<br>• "+toolLink(TOOL_MAP["resize-to-kb"])+"<br>• "+toolLink(TOOL_MAP["pdf-merge"])+"<br>• "+toolLink(TOOL_MAP["qr-generator"])+'<br>• <a href="/prompts/">38 master prompts</a><br>Or search in <a href="/tools/">All Tools</a>. For anything else, email <a href="mailto:'+EMAIL+'">'+EMAIL+"</a>.";
}
var panel=null,msgs=null,input=null;
function bubble(text,mine){
  var d=document.createElement("div");
  d.style.cssText="max-width:86%;padding:9px 12px;border-radius:14px;margin:6px 0;font-size:.92rem;line-height:1.45;"+(mine?"margin-left:auto;background:#2563eb;color:#fff;border-bottom-right-radius:4px":"background:var(--surface,#fff);border:1px solid var(--line,#e2e9ee);color:var(--text,#10202e);border-bottom-left-radius:4px");
  d.innerHTML=mine?esc(text):text;
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
}
function send(text){
  var e=(text!=null?text:input.value).trim();
  if(!e)return;
  bubble(e,true);input.value="";
  setTimeout(function(){bubble(answer(e),false)},250);
}
function open(){
  if(panel){panel.style.display="flex";input.focus();return}
  panel=document.createElement("div");
  panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Hani — ToolSphere");
  panel.style.cssText="position:fixed;right:14px;bottom:84px;z-index:80;width:min(370px,calc(100vw - 28px));height:min(540px,calc(100dvh - 110px));display:flex;flex-direction:column;background:var(--bg,#f6f8fa);border:1px solid var(--line,#e2e9ee);border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.28);overflow:hidden;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
  panel.innerHTML='<div style="background:linear-gradient(125deg,#4c1d95,#2563eb 62%,#0e9f8a);color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between"><b style="font-size:1.05rem">Hani — ToolSphere</b><button id="haniClose" aria-label="Close chat" style="background:rgba(255,255,255,.18);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:1rem;cursor:pointer">✕</button></div>'
    +'<div id="haniMsgs" style="flex:1;overflow-y:auto;padding:12px 14px"></div>'
    +'<div style="padding:8px 12px 4px;display:flex;gap:6px;flex-wrap:wrap">'
    +["Passport photo","Master prompts","PDF merge","EMI calculator","Contact email"].map(function(r){return '<button class="haniChip" style="border:1px solid var(--line,#d7e0e8);background:var(--surface,#fff);color:var(--text,#10202e);border-radius:999px;padding:6px 11px;font-size:.82rem;cursor:pointer">'+r+"</button>"}).join("")
    +'</div><div style="display:flex;gap:8px;padding:10px 12px 14px"><input id="haniInput" type="text" placeholder="Type a tool or prompt name…" aria-label="Message Hani" style="flex:1;padding:11px 13px;border:1px solid var(--line,#d7e0e8);border-radius:999px;font-size:.95rem;background:var(--surface,#fff);color:var(--text,#10202e);min-width:0"><button id="haniSend" style="background:#2563eb;color:#fff;border:0;border-radius:999px;padding:11px 18px;font-weight:600;cursor:pointer">Send</button></div>';
  document.body.appendChild(panel);
  msgs=panel.querySelector("#haniMsgs");input=panel.querySelector("#haniInput");
  panel.querySelector("#haniClose").addEventListener("click",function(){panel.style.display="none"});
  panel.querySelector("#haniSend").addEventListener("click",function(){send()});
  input.addEventListener("keydown",function(r){if(r.key==="Enter")send()});
  Array.prototype.forEach.call(panel.querySelectorAll(".haniChip"),function(r){r.addEventListener("click",function(){send(r.textContent)})});
  bubble("Hello! I am <b>Hani</b>. Ask me about any of ToolSphere's 69 free tools, calculators, guides or 38 master prompts — for example <b>passport photo</b>, <b>parrot prompt</b> or <b>EMI calculator</b> — and I will give you the direct link.",false);
  input.focus();
}
window.HaniChat={answer:answer,open:open,prompts:PROMPTS};
})();
