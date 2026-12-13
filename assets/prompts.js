"use strict";
(function(){
  // Copy buttons on prompt pages
  document.querySelectorAll(".prompt-copy").forEach(function(btn){
    btn.addEventListener("click",function(){
      var box=btn.closest(".prompt-box"),pre=box?box.querySelector(".prompt-text"):null;
      if(!pre)return;
      var text=pre.textContent;
      function done(){btn.textContent="Copied ✓";setTimeout(function(){btn.textContent="Copy master prompt"},2000);
        var t=document.getElementById("toast");if(t){t.textContent="Prompt copied to clipboard";t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2200)}}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}else{fallback()}
      function fallback(){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){btn.textContent="Select and copy manually"}document.body.removeChild(ta)}
    });
  });
  // Search + category filter on /prompts/
  var grid=document.getElementById("promptGrid");
  if(!grid)return;
  var cards=Array.prototype.slice.call(grid.querySelectorAll(".prompt-card"));
  var input=document.getElementById("promptSearch");
  var pills=Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var count=document.getElementById("promptCount"),empty=document.getElementById("promptEmpty");
  var cat="all";
  try{var q=new URLSearchParams(location.search).get("cat");if(q&&pills.some(function(p){return p.dataset.filter===q}))cat=q}catch(e){}
  function apply(){
    var term=(input&&input.value||"").trim().toLowerCase(),shown=0;
    cards.forEach(function(c){
      var ok=(cat==="all"||c.dataset.cat===cat)&&(!term||c.dataset.search.indexOf(term)>-1);
      c.style.display=ok?"":"none";if(ok)shown++;
    });
    pills.forEach(function(p){p.classList.toggle("active",p.dataset.filter===cat)});
    if(count)count.textContent=shown+" prompt"+(shown===1?"":"s")+" shown";
    if(empty)empty.hidden=shown>0;
  }
  pills.forEach(function(p){p.addEventListener("click",function(){cat=p.dataset.filter;apply()})});
  if(input)input.addEventListener("input",apply);
  apply();
})();
