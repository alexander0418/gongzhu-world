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

/* v19 開場動畫劇情 + 幹部擊破小劇情 */
(function(){
"use strict";
var SCENES=[
 {t:"和平的家園",b:"宮主世界本來很和平。星光舞台的歌聲、商店街的笑聲，是居民每天的日常。",c:"linear-gradient(180deg,#2e6db0,#f4e4c4 70%,#5d9a4e)",e:"🏙"},
 {t:"怪物入侵",b:"那一天，天空裂開了。怪物軍團衝進城市，攤位翻倒，居民四處逃跑——",c:"linear-gradient(180deg,#1a1030,#5a2440 60%,#2a2a35)",e:"👹"},
 {t:"英雄集結",b:"就在這時，英雄們站了出來。她們正是你將在卡池中相遇的夥伴——用各自的技能擋下怪物，救出居民！",c:"linear-gradient(180deg,#3a2a6b,#a78bfa 65%,#ffd6ec)",e:"🦸"},
 {t:"九大幹部",b:"怪物軍團由九大幹部率領，盤據在主世界邊緣：Rank 1 到 Rank 9，一個比一個兇悍。",c:"linear-gradient(180deg,#101018,#3a3a55 70%,#14141f)",e:"👑"},
 {t:"真正的老大",b:"而幹部們的老大，藏在 20 等才能開啟的星球上。打倒幹部，你才有資格挑戰牠。",c:"linear-gradient(180deg,#050510,#241040 60%,#000)",e:"🌌"},
 {t:"醒來吧，英雄",b:"你在星光舞台旁醒來。居民把希望交給你——第一個任務，已經在等你了。",c:"linear-gradient(180deg,#7fb2dd,#ffe9c9 70%,#77ad5e)",e:"🌅"}
];
function accounts(){try{return JSON.parse(localStorage.getItem("gongzhu-url-accounts-v1")||"{}")}catch(e){return{}}}
function playIntro(done){
 var i=0,ov=document.createElement("div");
 ov.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:inherit;text-align:center;padding:24px;transition:background 1s";
 ov.innerHTML='<div id="gz-in-e" style="font-size:84px;filter:drop-shadow(0 10px 30px rgba(0,0,0,.6));animation:gzFloat 2.4s ease-in-out infinite"></div>'
 +'<h1 id="gz-in-t" style="font-size:34px;margin:18px 0 10px;text-shadow:0 3px 14px rgba(0,0,0,.7)"></h1>'
 +'<p id="gz-in-b" style="max-width:560px;font-size:17px;line-height:1.8;min-height:92px;text-shadow:0 2px 10px rgba(0,0,0,.8)"></p>'
 +'<div style="display:flex;gap:12px;margin-top:10px"><button id="gz-in-next" style="padding:12px 34px;border-radius:999px;border:2px solid #f6c453;background:linear-gradient(90deg,#ff8fc0,#a78bfa);color:#fff;font-size:16px;font-weight:900;cursor:pointer">下一幕</button>'
 +'<button id="gz-in-skip" style="padding:12px 24px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(0,0,0,.35);color:#fff;font-size:15px;cursor:pointer">跳過</button></div>'
 +'<style>@keyframes gzFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}</style>';
 document.body.appendChild(ov);
 var timer=null;
 function show(){
   var sc=SCENES[i];ov.style.background=sc.c;
   ov.querySelector("#gz-in-e").textContent=sc.e;
   ov.querySelector("#gz-in-t").textContent=sc.t;
   var el=ov.querySelector("#gz-in-b"),txt=sc.b,k=0;el.textContent="";
   clearInterval(timer);timer=setInterval(function(){el.textContent=txt.slice(0,++k);if(k>=txt.length)clearInterval(timer);},34);
   ov.querySelector("#gz-in-next").textContent=i===SCENES.length-1?"開始冒險":"下一幕";
 }
 function end(){clearInterval(timer);ov.remove();if(done)done();}
 ov.querySelector("#gz-in-next").onclick=function(){if(++i>=SCENES.length)end();else show();};
 ov.querySelector("#gz-in-skip").onclick=end;
 show();
}
function cadreScene(rank){
 var ov=document.createElement("div");
 ov.style.cssText="position:fixed;inset:0;z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(58,42,107,.92),rgba(5,5,16,.97));color:#fff;text-align:center;padding:24px";
 ov.innerHTML='<div style="font-size:72px">👑</div><h1 style="font-size:30px;margin:14px 0">幹部 Rank '+rank+' 擊破！</h1>'
 +'<p style="max-width:520px;line-height:1.8">遠方的星球傳來低吼——老大感覺到了。居民們歡呼著，你離真相又近了一步。</p>'
 +'<button style="margin-top:16px;padding:12px 34px;border-radius:999px;border:2px solid #f6c453;background:linear-gradient(90deg,#ff8fc0,#a78bfa);color:#fff;font-weight:900;cursor:pointer">繼續冒險</button>';
 ov.querySelector("button").onclick=function(){ov.remove();};
 document.body.appendChild(ov);
}
function maxClears(){var a=accounts().accounts||{},m=0;Object.values(a).forEach(function(x){m=Math.max(m,(x.save&&x.save.bossClears)||0)});return m;}
function init(){
 var last=maxClears();
 setInterval(function(){var c=maxClears();if(c>last){last=c;cadreScene(c);}else last=Math.max(last,c);},4000);
 var tries=0,iv=setInterval(function(){
   tries++;
   var hud=/選單/.test(document.body.innerText||"");
   if(hud){
     clearInterval(iv);
     var a=accounts().accounts||{},names=Object.keys(a);
     var isNew=names.some(function(n){var s=a[n].save||{};return (s.level||1)<=2&&!(s.bossClears>0);});
     if(isNew&&!localStorage.getItem("gz-intro-seen")){
       localStorage.setItem("gz-intro-seen","1");
       setTimeout(function(){playIntro();},600);
     }
   }
   if(tries>120)clearInterval(iv);
 },1000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
