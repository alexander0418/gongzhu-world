/* 宮主世界升級層 v17 半寫實氛圍：色調分區、暗角、發光後製感（不改玩法） */
(function(){
"use strict";
var REGIONS=[
 [/雪|冰原/,"rgba(190,220,245,0.16)"],
 [/叢林|森林/,"rgba(40,110,60,0.15)"],
 [/山|岩|礦/,"rgba(150,120,85,0.14)"],
 [/加州|沙灘|海/,"rgba(255,205,130,0.14)"],
 [/賽車|霓虹/,"rgba(60,80,180,0.18)"],
 [/籃球/,"rgba(255,170,90,0.10)"],
 [/星穹|Boss|傳送/,"rgba(90,70,160,0.16)"],
 [/主城|舞台|101|城市/,"rgba(255,225,180,0.08)"]
];
function init(){
 var root=document.querySelector("[data-generated-space-root]")||document.body;
 var vig=document.createElement("div");vig.id="gz-atmo";
 vig.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:5;transition:background 1.2s ease;background:radial-gradient(ellipse at 50% 42%,transparent 55%,rgba(10,18,28,0.28) 100%)";
 document.body.appendChild(vig);
 var tint=document.createElement("div");tint.id="gz-tint";
 tint.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:4;mix-blend-mode:soft-light;transition:background 1.2s ease;background:rgba(255,225,180,0.08)";
 document.body.appendChild(tint);
 function grade(){
   var cvs=root.querySelectorAll("canvas");
   cvs.forEach(function(c){ if(c.width>300) c.style.filter="saturate(1.10) contrast(1.07) brightness(1.02)"; });
   var txt=(document.body.innerText||"").slice(0,600);
   for(var i=0;i<REGIONS.length;i++){ if(REGIONS[i][0].test(txt)){ tint.style.background=REGIONS[i][1]; break; } }
 }
 grade(); setInterval(grade,2500);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* v18 自設計 logo 圖示：emoji 換成粉紫金徽章 SVG */
(function(){
"use strict";
var PATHS={
 "⭐":"M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z",
 "🪙":"M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 110 12 6 6 0 010-12z",
 "🎰":"M4 3h13v18H4zM17 8l3-3v6h-3zM7 8h7v5H7zM7 16h2v2H7zm4 0h2v2h-2z",
 "🏪":"M3 9l1.5-5h15L21 9a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0zM5 12v9h14v-9a5 5 0 01-5 2 5 5 0 01-4-2z",
 "🗺":"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",
 "📖":"M12 5c-2-1.5-5-2-8-2v16c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2zm0 0v16",
 "🎒":"M7 8a5 5 0 0110 0v13H7zM9 13h6v5H9z",
 "📱":"M7 2h10v20H7zM11 19h2",
 "💖":"M12 21s-8-4.7-8-11a4.6 4.6 0 018-3.4A4.6 4.6 0 0120 10c0 6.3-8 11-8 11z",
 "✨":"M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8zM19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z",
 "🔥":"M12 2s5 5.5 5 10a5 5 0 01-10 0c0-2 1-3.5 2-5 .3 1.5 1 2.5 2 3-.5-3 .5-6 1-8z",
 "❄":"M12 2v20M4 6l16 12M20 6L4 18M12 2l-2 3m2-3 2 3M12 22l-2-3m2 3 2-3",
 "⚡":"M13 2L4 14h6l-1 8 9-12h-6z",
 "🌊":"M2 16c3-3 6-3 10 0s7 3 10 0v4c-3 3-6 3-10 0S5 17 2 20zM2 10c3-3 6-3 10 0s7 3 10 0v3c-3 3-6 3-10 0S5 11 2 14z",
 "🏀":"M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20",
 "🏎":"M3 16l2-6h9l4 4h3v4h-2a3 3 0 01-6 0H9a3 3 0 01-6 0H3zM7 18a1.8 1.8 0 100-3.6A1.8 1.8 0 007 18zm9 0a1.8 1.8 0 100-3.6A1.8 1.8 0 0016 18z",
 "🌴":"M11 22c0-6 1-10 3-13l2 1c-2 3-3 7-3 12zM14 9C12 5 7 3 3 5c3 1 6 3 8 6M14 9c0-4 3-7 7-7-1 3-3 6-6 8M14 9c-3-3-8-3-11 0 3 0 7 1 9 3",
 "🏙":"M4 21V8h6v13M10 21V3h7v18M17 21v-9h4v9M7 11h1M7 14h1M13 7h1M13 10h1M13 13h1",
 "🔫":"M3 8h13l5 3v3h-6l-1 7h-4l1-7H6l-1 3H3z",
 "🏹":"M5 3a13 13 0 010 18M5 3l14 9L5 21M5 12h14M15 8l4 4-4 4",
 "🍞":"M5 10a5 5 0 1114 0v9H5z",
 "🎵":"M9 18V5l10-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm10-2a3 3 0 11-6 0 3 3 0 016 0z",
 "🌙":"M20 14A8.5 8.5 0 1110 4a7 7 0 0010 10z",
 "☀":"M12 17a5 5 0 100-10 5 5 0 000 10zM12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2",
 "🌀":"M12 12a2 2 0 104 0 4 4 0 10-4 4 6.5 6.5 0 106.5-6.5",
 "🪽":"M3 20C5 10 12 4 21 3c-1 9-7 16-16 17l4-6-6 2 5-5z",
 "📍":"M12 22s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12zm0-9a3 3 0 100-6 3 3 0 000 6z",
 "🎁":"M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6s-5 0-5-3 5-2 5 3zm0 0s5 0 5-3-5-2-5 3z",
 "⚔":"M4 20l9-9M14 3l7 7-3 1-5-5zM3 14l7 7-1 3-7-7z",
 "🛡":"M12 2l8 3v7c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5z",
 "💰":"M9 4h6l-1 3a8 8 0 11-4 0zM12 11v7M9.5 13.5h5",
 "🎟":"M3 8a3 3 0 013 3 3 3 0 01-3 3v2h18v-2a3 3 0 01-3-3 3 3 0 013-3V6H3z"
};
var KEYS=Object.keys(PATHS);
function svg(e){
 return '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" style="vertical-align:-0.18em;display:inline-block" aria-hidden="true">'
 +'<defs><linearGradient id="gzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fc0"/><stop offset=".55" stop-color="#a78bfa"/><stop offset="1" stop-color="#f6c453"/></linearGradient></defs>'
 +'<path d="'+PATHS[e]+'" fill="url(#gzg)" stroke="#f6c453" stroke-width="0.7" stroke-linejoin="round"/></svg>';
}
function scan(node){
 if(!node||node.nodeType!==1)return;
 var walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 var list=[];while(walker.nextNode())list.push(walker.currentNode);
 list.forEach(function(t){
   var v=t.nodeValue,hit=false;
   for(var i=0;i<KEYS.length;i++)if(v.indexOf(KEYS[i])>=0){hit=true;break;}
   if(!hit)return;
   var span=document.createElement("span");span.className="gz-iconized";
   var html=v.replace(/&/g,"&amp;").replace(/</g,"&lt;");
   KEYS.forEach(function(k){html=html.split(k).join(svg(k));});
   span.innerHTML=html;t.parentNode.replaceChild(span,t);
 });
}
function init(){
 var st=document.createElement("style");
 st.textContent=".gz-iconized svg{filter:drop-shadow(0 1px 2px rgba(0,0,0,.45))}button{transition:transform .12s ease,filter .12s ease}button:active{transform:scale(.96)}";
 document.head.appendChild(st);
 scan(document.body);
 var mo=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(scan);});});
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
