/* 星光世界升級層 v17 半寫實氛圍：色調分區、暗角、發光後製感（不改玩法） */
(function(){
"use strict";
var REGIONS=[
 [/平原|麥田|村莊/,"rgba(255,205,110,0.15)"],
 [/雪|冰原/,"rgba(190,220,245,0.16)"],
 [/西南地標區|森林/,"rgba(40,110,60,0.15)"],
 [/山|岩|礦/,"rgba(150,120,85,0.14)"],
 [/加州|沙灘|海/,"rgba(255,205,130,0.14)"],
 [/賽車|霓虹/,"rgba(60,80,180,0.18)"],
 [/籃球/,"rgba(255,170,90,0.10)"],
 [/NASA|進階星球|星穹/,"rgba(70,100,170,0.18)"],
 [/星穹|Boss|傳送/,"rgba(90,70,160,0.16)"],
 [/主城|舞台|101|城市/,"rgba(210,225,240,0.05)"]
];
function init(){
 var root=document.querySelector("[data-generated-space-root]")||document.body;
 var vig=document.createElement("div");vig.id="gz-atmo";
 vig.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:5;transition:background 1.2s ease;background:radial-gradient(ellipse at 50% 42%,transparent 55%,rgba(10,18,28,0.28) 100%)";
 document.body.appendChild(vig);
 var tint=document.createElement("div");tint.id="gz-tint";
 tint.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:4;mix-blend-mode:soft-light;transition:background 1.2s ease;background:rgba(210,225,240,0.05)";
 document.body.appendChild(tint);
 function grade(){
   var cvs=root.querySelectorAll("canvas");
   cvs.forEach(function(c){ if(c.width>300) c.style.filter="contrast(1.05) brightness(1.01)"; });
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
 {t:"和平的家園",b:"星光世界本來很和平。星光舞台的歌聲、商店街的笑聲，是居民每天的日常。",c:"linear-gradient(180deg,#2e6db0,#f4e4c4 70%,#5d9a4e)",e:"🏙"},
 {t:"怪物入侵",b:"那一天，天空裂開了。怪物軍團衝進城市，攤位翻倒，居民四處逃跑——",c:"linear-gradient(180deg,#1a1030,#5a2440 60%,#2a2a35)",e:"👹"},
 {t:"英雄集結",b:"就在這時，英雄們站了出來。她們正是你將在卡池中相遇的夥伴——用各自的技能擋下怪物，救出居民！",c:"linear-gradient(180deg,#3a2a6b,#a78bfa 65%,#ffd6ec)",e:"🦸"},
 {t:"九大幹部",b:"怪物軍團由九大幹部率領，盤據在主世界邊緣：Rank 1 到 Rank 9，一個比一個兇悍。",c:"linear-gradient(180deg,#101018,#3a3a55 70%,#14141f)",e:"👑"},
 {t:"真正的老大",b:"而幹部們的老大，藏在 20 等才能開啟的星球上。打倒幹部，你才有資格挑戰牠。",c:"linear-gradient(180deg,#050510,#241040 60%,#000)",e:"🌌"},
 {t:"醒來吧，英雄",b:"你在星光舞台旁醒來。居民把希望交給你——第一個任務，已經在等你了。",c:"linear-gradient(180deg,#7fb2dd,#ffe9c9 70%,#77ad5e)",e:"🌅"}
];
function accounts(){try{return JSON.parse(localStorage.getItem("gongzhu-url-accounts-v1")||"{}")}catch(e){return{}}}
var BOSS_SCENES=[
 {t:"星門開啟",b:"帳號 20 等——進階星球的傳送陣，為你開啟了。",c:"",e:""},
 {t:"進階星球",b:"浮空島與星海之上，幹部們的老大正在等你。",c:"",e:""},
 {t:"最終Boss",b:"星冠魔王・夜星王現身。打倒九大幹部，才有資格挑戰牠——現在，證明你自己。",c:"",e:""}
];
function playIntro(done){ playVideo("assets/intro.mp4",SCENES,4.7,"3D 開場動畫載入中…",function(){playIntroScenes(done);},done); }
function playBossUnlock(done){ playVideo("assets/boss_unlock.mp4",BOSS_SCENES,4.0,"最終Boss動畫載入中…",null,done); }
function playVideo(asset,scenes,segSec,loadText,fallback,done){
 /* Blender 3D動畫：影片+字幕打字機+可跳過 */
 var ov=document.createElement("div");
 ov.style.cssText="position:fixed;inset:0;z-index:9999;background:#000;color:#fff;font-family:inherit";
 ov.innerHTML='<video id="gz-in-v" playsinline style="width:100%;height:100%;object-fit:cover"></video>'
 +'<div style="position:absolute;left:0;right:0;bottom:8%;text-align:center;padding:0 24px;pointer-events:none">'
 +'<h1 id="gz-in-t" style="font-size:30px;margin:0 0 8px;text-shadow:0 3px 14px #000"></h1>'
 +'<p id="gz-in-b" style="max-width:640px;margin:0 auto;font-size:17px;line-height:1.8;min-height:62px;text-shadow:0 2px 10px #000"></p></div>'
 +'<button id="gz-in-skip" style="position:absolute;top:18px;right:18px;z-index:3;padding:10px 22px;border-radius:999px;border:1px solid rgba(255,255,255,.7);background:rgba(0,0,0,.45);color:#fff;font-size:15px;cursor:pointer">跳過</button>'
 +'<div id="gz-in-load" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;pointer-events:none">'+loadText+'</div>';
 document.body.appendChild(ov);
 var vid=ov.querySelector("#gz-in-v"),timer=null,seg=-1,ended=false;
 function end(){if(ended)return;ended=true;clearInterval(timer);try{vid.pause();}catch(e){}ov.remove();if(done)done();}
 ov.querySelector("#gz-in-skip").onclick=end;
 vid.onended=end;
 function subtitle(){
   var t=vid.currentTime||0,i=Math.min(scenes.length-1,Math.floor(t/segSec));
   if(i===seg)return;seg=i;var sc=scenes[i];
   ov.querySelector("#gz-in-t").textContent=sc.t;
   var el=ov.querySelector("#gz-in-b"),txt=sc.b,k=0;el.textContent="";
   clearInterval(timer);timer=setInterval(function(){el.textContent=txt.slice(0,++k);if(k>=txt.length)clearInterval(timer);},34);
 }
 vid.ontimeupdate=subtitle;
 var loadTimer=setTimeout(function(){if(!ended&&vid.readyState<2){ov.remove();ended=true;if(fallback)fallback();else if(done)done();}},25000);
 vid.onerror=function(){clearTimeout(loadTimer);if(!ended){ended=true;ov.remove();if(fallback)fallback();else if(done)done();}};
 ov.onclick=function(ev){if(ev.target.id!=="gz-in-skip"&&vid.paused){vid.muted=true;vid.play();}};
 if(window.gzAssetObjectUrl){
   window.gzAssetObjectUrl(asset,"video/mp4").then(function(url){
     if(ended)return;
     vid.src=url;vid.muted=true;var ld=ov.querySelector("#gz-in-load");if(ld)ld.remove();
     var pr=vid.play();if(pr&&pr.catch)pr.catch(function(){var ld2=document.createElement("div");ld2.textContent="點一下畫面播放動畫（或按跳過）";ld2.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;pointer-events:none";ov.appendChild(ld2);});
     subtitle();
   }).catch(function(){clearTimeout(loadTimer);if(!ended){ended=true;ov.remove();if(fallback)fallback();else if(done)done();}});
 }else{clearTimeout(loadTimer);ov.remove();if(fallback)fallback();else if(done)done();}
}
function playIntroScenes(done){
 var i=0,ov=document.createElement("div");
 ov.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:inherit;text-align:center;padding:24px;transition:background 1s";
 ov.innerHTML='<div id="gz-in-e" style="font-size:84px;animation:gzFloat 2.4s ease-in-out infinite"></div>'
 +'<h1 id="gz-in-t" style="font-size:34px;margin:18px 0 10px"></h1>'
 +'<p id="gz-in-b" style="max-width:560px;font-size:17px;line-height:1.8;min-height:92px"></p>'
 +'<div style="display:flex;gap:12px;margin-top:10px"><button id="gz-in-next" style="padding:12px 34px;border-radius:999px;border:2px solid #f6c453;background:linear-gradient(90deg,#ff8fc0,#a78bfa);color:#fff;font-size:16px;font-weight:900;cursor:pointer">下一幕</button>'
 +'<button id="gz-in-skip" style="padding:12px 24px;border-radius:999px;border:1px solid rgba(255,255,255,.6);background:rgba(0,0,0,.35);color:#fff;font-size:15px;cursor:pointer">跳過</button></div>'
 +'<style>@keyframes gzFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}</style>';
 document.body.appendChild(ov);
 var timer=null;
 function show(){var sc=SCENES[i];ov.style.background=sc.c;
   ov.querySelector("#gz-in-e").textContent=sc.e;ov.querySelector("#gz-in-t").textContent=sc.t;
   var el=ov.querySelector("#gz-in-b"),txt=sc.b,k=0;el.textContent="";
   clearInterval(timer);timer=setInterval(function(){el.textContent=txt.slice(0,++k);if(k>=txt.length)clearInterval(timer);},34);
   ov.querySelector("#gz-in-next").textContent=i===SCENES.length-1?"開始冒險":"下一幕";}
 function end(){clearInterval(timer);ov.remove();if(done)done();}
 ov.querySelector("#gz-in-next").onclick=function(){if(++i>=SCENES.length)end();else show();};
 ov.querySelector("#gz-in-skip").onclick=end;show();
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
 setInterval(function(){var c=maxClears();if(c>last){last=c;cadreScene(c);}else last=Math.max(last,c);
   var a=accounts().accounts||{},lv=0;Object.values(a).forEach(function(x){lv=Math.max(lv,(x.save&&x.save.level)||1);});
   if(lv>=20&&!localStorage.getItem("gz-boss-unlock-seen")&&/選單/.test(document.body.innerText||"")){
     localStorage.setItem("gz-boss-unlock-seen","1");playBossUnlock();
   }
 },4000);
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

/* v20 NPC 聊天 + 手機 + 情報 */
(function(){
"use strict";
var NPCS=[
 {id:"baker",x:-13,z:-17,name:"麥香麵包屋・小麥",region:/主城|舞台|城市/,face:"🧑‍🍳",lines:["剛出爐的麵包最香了！你也是來保衛家園的英雄嗎？","聽說精英怪都躲在離舞台很遠的地方，新手先在城外練功就好。"],intel:"情報：精英與巨型怪遠離舞台，新手區安全。",choices:[["麵包好香！","嘿嘿，送你一個，路上吃。"],["最近有怪嗎？","城外有狼和哥布林，別跑太遠喔。"]]},
 {id:"lili",x:-2,z:-17,name:"魅魔酒屋・莉莉絲",region:/主城|舞台|城市/,face:"😈",lines:["哎呀，新面孔～來杯蜜桃氣泡飲嗎？","幹部們的傳送陣在地圖最邊緣一圈，要依序挑戰喔。"],intel:"情報：10 國 Boss 傳送陣在地圖邊緣，依序解鎖。",choices:[["來一杯","好眼光，這杯算你便宜。"],["幹部在哪？","邊緣一圈，Rank 1 先打。"]]},
 {id:"guide",x:-88,z:153,name:"101 導遊・小臺",region:/101|主城|城市/,face:"🧭",lines:["歡迎來到台北101！電梯可以上觀景台，還能看阻尼器金球。","金球會慢慢擺動，颱風天擺得更大喔。"],intel:"情報：101 電梯停靠大廳、阻尼器層、觀景台。",choices:[["金球是什麼？","風阻尼器，讓大樓不晃的寶貝。"],["觀景台在哪？","搭電梯到最上面。"]]},
 {id:"hunter",x:150,z:-118,name:"山區獵人・老岩",region:/山|岩/,face:"🧔",lines:["山坡慢慢爬，小坡都上得去，太陡的別硬闖。","突破素材要打小怪、精英、巨型各掉一種。"],intel:"情報：70→80 突破素材分別由小怪/精英/巨型掉落。",choices:[["爬山技巧？","貼著坡走，別跳。"],["素材哪打？","三種怪各掉一種。"]]},
 {id:"fisher",x:-150,z:118,name:"西南地標區漁夫・阿森",region:/西南地標區|森林/,face:"🎣",lines:["西南地標區的河魚最肥，橋後小徑現在好走多了。","巨型怪至少要三次大招，別硬碰。"],intel:"情報：巨型怪需至少三次大招，精英大招不一定秒。",choices:[["魚好吃嗎？","烤起來超香！"],["巨型怪強嗎？","超強，裝備夠再打。"]]},
];
function load(){try{return JSON.parse(localStorage.getItem("gz-npc-v20")||"{}")}catch(e){return{}}}
function save(s){localStorage.setItem("gz-npc-v20",JSON.stringify(s));}
var state=load();state.met=state.met||{};state.aff=state.aff||{};state.intel=state.intel||[];state.msgs=state.msgs||{};
function regionText(){return (document.body.innerText||"").slice(0,800);}
function panel(html){
 var ov=document.createElement("div");
 ov.style.cssText="position:fixed;inset:0;z-index:9997;background:rgba(8,10,24,.72);display:flex;align-items:center;justify-content:center;padding:16px";
 ov.innerHTML='<div style="width:min(430px,94vw);max-height:88vh;overflow:auto;background:linear-gradient(180deg,#241a4d,#171233);border:2px solid #f6c453;border-radius:26px;color:#fff;padding:18px;box-shadow:0 24px 60px rgba(0,0,0,.6)">'+html+'</div>';
 ov.addEventListener("click",function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);return ov;
}
function typewrite(el,txt){var k=0;el.textContent="";var t=setInterval(function(){el.textContent=txt.slice(0,++k);if(k>=txt.length)clearInterval(t);},30);}
function chatFace(npc){
 state.met[npc.id]=1;save(state);
 var ov=panel('<div style="text-align:center"><div id="gz-face" style="font-size:76px;animation:gzBob 1.6s ease-in-out infinite">'+npc.face+'</div>'
 +'<h2 style="margin:6px 0">'+npc.name+'</h2><div style="color:#ffd6ec;font-size:13px">好感度 '+(state.aff[npc.id]||0)+'</div>'
 +'<p id="gz-line" style="min-height:64px;line-height:1.8;text-align:left;background:rgba(255,255,255,.08);border-radius:16px;padding:12px"></p>'
 +'<div id="gz-choices" style="display:flex;flex-direction:column;gap:8px"></div>'
 +'<button id="gz-close" style="margin-top:12px;padding:10px 26px;border-radius:999px;border:1px solid #f6c453;background:transparent;color:#fff;cursor:pointer">結束聊天</button></div>'
 +'<style>@keyframes gzBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}}</style>');
 typewrite(ov.querySelector("#gz-line"),npc.lines.join(" "));
 if(state.intel.indexOf(npc.intel)<0){state.intel.push(npc.intel);save(state);}
 var box=ov.querySelector("#gz-choices");
 npc.choices.forEach(function(ch){
   var b=document.createElement("button");b.textContent=ch[0];
   b.style.cssText="padding:11px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;font-size:15px";
   b.onclick=function(){state.aff[npc.id]=(state.aff[npc.id]||0)+1;save(state);
     ov.querySelector("#gz-face").style.transform="scale(1.18)";
     typewrite(ov.querySelector("#gz-line"),ch[1]+"（情報已記進手機筆記）");};
   box.appendChild(b);
 });
 ov.querySelector("#gz-close").onclick=function(){ov.remove();};
}
function phone(){
 var met=NPCS.filter(function(n){return state.met[n.id];});
 var html='<h2 style="margin:0 0 4px">📱 星光手機</h2><div style="color:#ffd6ec;font-size:13px;margin-bottom:12px">當面聊過的 NPC 才能傳訊息</div>';
 if(!met.length)html+='<p style="line-height:1.8">還沒有聯絡人。先在各地找 NPC 當面聊天吧！</p>';
 met.forEach(function(n){html+='<button data-id="'+n.id+'" style="display:flex;gap:10px;align-items:center;width:100%;padding:12px;margin:6px 0;border-radius:16px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;cursor:pointer;font-size:15px"><span style="font-size:28px">'+n.face+'</span>'+n.name+'<span style="margin-left:auto;color:#ffd6ec">好感 '+(state.aff[n.id]||0)+'</span></button>';});
 html+='<h3 style="margin:16px 0 6px">情報筆記</h3>';
 html+=state.intel.length?state.intel.map(function(x){return '<div style="background:rgba(255,255,255,.08);border-radius:12px;padding:10px;margin:6px 0;line-height:1.6">'+x+'</div>';}).join(""):'<p>還沒有情報。</p>';
 html+='<button id="gz-pclose" style="margin-top:12px;padding:10px 26px;border-radius:999px;border:1px solid #f6c453;background:transparent;color:#fff;cursor:pointer">關閉手機</button>';
 var ov=panel(html);
 ov.querySelector("#gz-pclose").onclick=function(){ov.remove();};
 ov.querySelectorAll("[data-id]").forEach(function(b){b.onclick=function(){ov.remove();message(NPCS.find(function(n){return n.id===b.dataset.id;}));};});
}
function message(npc){
 state.msgs[npc.id]=state.msgs[npc.id]||[];
 var ov=panel('<h2 style="margin:0">'+npc.face+' '+npc.name+'</h2><div id="gz-msgs" style="min-height:220px;max-height:46vh;overflow:auto;margin:12px 0;display:flex;flex-direction:column;gap:8px"></div>'
 +'<div style="display:flex;gap:8px"><input id="gz-in" placeholder="輸入訊息…" style="flex:1;padding:12px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff"><button id="gz-send" style="padding:12px 18px;border-radius:14px;border:none;background:linear-gradient(90deg,#ff8fc0,#a78bfa);color:#fff;font-weight:900;cursor:pointer">送出</button></div>'
 +'<button id="gz-mclose" style="margin-top:12px;padding:9px 22px;border-radius:999px;border:1px solid #f6c453;background:transparent;color:#fff;cursor:pointer">返回</button>');
 var box=ov.querySelector("#gz-msgs");
 function render(){box.innerHTML=state.msgs[npc.id].map(function(m){
   return '<div style="align-self:'+(m.me?'flex-end':'flex-start')+';max-width:80%;background:'+(m.me?'linear-gradient(90deg,#ff8fc0,#a78bfa)':'rgba(255,255,255,.14)')+';border-radius:16px;padding:10px 13px;line-height:1.6">'+m.t+(m.me?'<div style="font-size:11px;opacity:.85;text-align:right">已讀</div>':'')+'</div>';}).join("");
   box.scrollTop=box.scrollHeight;}
 render();
 ov.querySelector("#gz-send").onclick=function(){
   var inp=ov.querySelector("#gz-in"),v=inp.value.trim();if(!v)return;inp.value="";
   state.msgs[npc.id].push({me:1,t:v});save(state);render();
   var ty=document.createElement("div");ty.textContent=npc.name+" 輸入中…";ty.style.cssText="color:#ffd6ec;font-size:13px";box.appendChild(ty);
   setTimeout(function(){ty.remove();
     state.msgs[npc.id].push({me:0,t:npc.lines[Math.floor(Math.random()*npc.lines.length)]});
     state.aff[npc.id]=(state.aff[npc.id]||0)+1;save(state);render();},1300);
 };
 ov.querySelector("#gz-mclose").onclick=function(){ov.remove();phone();};
}
function init(){
 /* v22: 移除常駐「附近居民」按鈕（擋視線）；走近 NPC 才出現小互動提示。手機改小圓鈕。 */
 var phoneBtn=document.createElement("button");
 phoneBtn.textContent="📱";phoneBtn.title="星光手機";
 phoneBtn.style.cssText="position:fixed;right:12px;bottom:118px;z-index:9996;width:46px;height:46px;border-radius:50%;border:2px solid #f6c453;background:rgba(36,26,77,.88);color:#fff;font-size:20px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.4)";
 phoneBtn.onclick=phone;document.body.appendChild(phoneBtn);
 var tip=document.createElement("button");
 tip.style.cssText="position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:9996;display:none;padding:9px 18px;border-radius:999px;border:2px solid #f6c453;background:rgba(36,26,77,.92);color:#fff;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45)";
 document.body.appendChild(tip);
 var cur=null;
 tip.onclick=function(){if(cur)chatFace(cur);};
 setInterval(function(){
   var p=window.__gzPlayerPos;cur=null;
   if(p){var best=10;NPCS.forEach(function(n){var d=Math.hypot(p.x-n.x,p.z-n.z);if(d<best){best=d;cur=n;}});}
   if(cur){tip.textContent="💬 跟 "+cur.name.split("・")[1]+" 聊天";tip.style.display="block";}
   else tip.style.display="none";
 },350);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* v25 全寫實調色 + 帥氣地圖（小地圖/大地圖：寫實地形色、地標、道路、玩家箭頭、縮放拖曳） */
(function(){
"use strict";
/* v60 地圖統一圓形：小地圖/大地圖/選單地圖全圓形，標點縮小不黏，同一份地標 */
var LANDMARKS=[
 {id:"ca",x:-372,z:0,label:"加州區",icon:"🌴",color:"#f59e0b",lx:0,ly:-21},
 {id:"snow",x:0,z:-438,label:"雪地區",icon:"❄",color:"#0284c7",lx:0,ly:-21},
 {id:"plain",x:0,z:438,label:"東北平原",icon:"🌾",color:"#ca8a04",lx:0,ly:21},
 {id:"cathedral",x:-137,z:118,label:"水晶大教堂",icon:"⛪",color:"#38bdf8",lx:-4,ly:21},
 {id:"t101",x:-102,z:168,label:"台北101",icon:"🏙",color:"#0e7490",lx:12,ly:21},
 {id:"stage",x:70,z:12,label:"星光舞台",icon:"★",color:"#ec4899",lx:0,ly:-21},
 {id:"nasa",x:76,z:-76,label:"NASA傳送陣",icon:"🪐",color:"#7c5cff",lx:0,ly:-21},
 {id:"city",x:0,z:0,label:"中央廣場",icon:"⛲",color:"#ffd166",lx:0,ly:21},
];
function gzSetNavTarget(poi){
 try{window.__gzNavTarget=poi?{id:poi.id,name:poi.label||poi.name,x:poi.x,z:poi.z}:null;
 window.dispatchEvent(new CustomEvent("gz-nav-change"));}catch(e){}
}
var BOSS=[[30,232],[136,188],[221,72],[221,-72],[136,-188],[30,-232],[-136,-188],[-221,-72],[-221,72],[-136,188]];
var ROADS=[[[0,0],[70,0]],[[-76,76],[-95,143]],[[-118,137],[-72,150]],[[-86,110],[-137,118]],[[0,0],[76,76]],[[0,0],[76,-76]],[[0,0],[-76,76]],[[0,0],[-76,-76]],
 [[76,76],[76,-76]],[[76,-76],[-76,-76]],[[-76,-76],[-76,76]],[[-76,76],[76,76]],[[0,0],[0,-438]],[[0,0],[0,438]],[[0,0],[-372,0]]];
function terrainColor(x,z){
 if(Math.abs(x)<190&&Math.abs(z+438)<190)return "#e0f2fe";
 if(Math.abs(x)<190&&Math.abs(z-438)<190)return "#e7d08a";
 if(Math.hypot(x+372,z)<116)return "#e7d8a8";
 var r=Math.hypot(x,z);
 if(r>268)return "#5b7a52";
 if(r<106)return "#7d8a6a";
 var n=Math.sin(x*0.045)*Math.cos(z*0.05)*0.5+Math.sin((x+z)*0.02)*0.5;
 if(Math.hypot((x+95)/46,(z+85)/34)<1)return "#2e6f9e";
 if(n>0.55)return "#8a7f63"; if(n>0.2)return "#5f7d4a"; if(n>-0.25)return "#4d7042"; return "#3c5c3a";
}
function drawMap(cv,view,detail){
 var ctx=cv.getContext("2d"),W=cv.width,H=cv.height;
 /* v60 統一圓形：所有地圖裁成圓形+金環 */
 ctx.save();ctx.beginPath();ctx.arc(W/2,H/2,Math.min(W,H)/2-3,0,7);ctx.clip();
 var pp=window.__gzPlayerPos||{x:0,z:14};
 if(Math.abs(pp.x-520)<210&&Math.abs(pp.z-520)<210){
  /* v58 NASA專用地圖(與選單地圖一致：北Boss競技場金環/南基地藍環/邊界/導航距離) */
  ctx.clearRect(0,0,W,H);ctx.fillStyle="#0b1226";ctx.fillRect(0,0,W,H);
  var sc=Math.min(W,H)/340,cx2=W/2,cy2=H/2;
  function mx(v){return cx2+(v-520)*sc} function mz(v){return cy2+(v-520)*sc}
  ctx.fillStyle="#3a3f4a";ctx.strokeStyle="#37c8ff";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(cx2,cy2,152*sc,0,7);ctx.fill();ctx.stroke();
  ctx.strokeStyle="#ffd166";ctx.lineWidth=2.5;ctx.setLineDash([8,6]);
  ctx.beginPath();ctx.moveTo(mx(pp.x),mz(pp.z));ctx.lineTo(mx(520),mz(452.8));ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle="rgba(255,95,126,.25)";ctx.strokeStyle="#ff5f7e";ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(mx(520),mz(452.8),13.4*sc,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(mx(520),mz(452.8),detail?11:8,0,7);ctx.fill();
  ctx.font="900 "+(detail?14:11)+"px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.textAlign="center";ctx.fillText("👑",mx(520),mz(452.8)+5);
  if(detail){ctx.fillStyle="#fff";ctx.font="900 15px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";
   ctx.fillText("Boss競技場・金環召喚（"+Math.round(Math.hypot(pp.x-520,pp.z-452.8))+"m）",mx(520),mz(452.8)-24);}
  ctx.fillStyle="#37c8ff";ctx.beginPath();ctx.arc(mx(520),mz(542.4),detail?10:7,0,7);ctx.fill();
  ctx.font="900 "+(detail?13:10)+"px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillText("🏠",mx(520),mz(542.4)+4);
  if(detail){ctx.fillStyle="#fff";ctx.font="900 14px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillText("NASA基地・藍環回主城",mx(520),mz(542.4)+30);
   ctx.fillStyle="#7ee7ff";ctx.font="900 17px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillText("🪐 NASA 進階星球",cx2,26);}
  var ang2=window.__gzMapAngle||0;
  ctx.save();ctx.translate(mx(pp.x),mz(pp.z));ctx.rotate(ang2);
  ctx.fillStyle="#ff2f92";ctx.strokeStyle="#fff";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(7,8);ctx.lineTo(0,3);ctx.lineTo(-7,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  ctx.restore();ctx.strokeStyle="#f6c453";ctx.lineWidth=detail?5:4;ctx.beginPath();ctx.arc(W/2,H/2,Math.min(W,H)/2-3,0,7);ctx.stroke();
  return;
 }
 ctx.clearRect(0,0,W,H);
 var scale=view.scale,cx=view.cx,cz=view.cz;
 function px(x){return W/2+(x-cx)*scale} function pz(z){return H/2+(z-cz)*scale}
 var step=detail?18:16;
 for(var gx=-520;gx<320;gx+=step)for(var gz=-660;gz<660;gz+=step){
   var sx=px(gx),sz=pz(gz),sz2=step*scale+1;
   if(sx<-sz2||sz<-sz2||sx>W||sz>H)continue;
   ctx.fillStyle=terrainColor(gx+step/2,gz+step/2);ctx.fillRect(sx,sz,sz2,sz2);
 }
 ctx.strokeStyle="rgba(230,220,190,0.85)";ctx.lineCap="round";
 ROADS.forEach(function(r){ctx.lineWidth=Math.max(2,4*scale);ctx.beginPath();ctx.moveTo(px(r[0][0]),pz(r[0][1]));ctx.lineTo(px(r[1][0]),pz(r[1][1]));ctx.stroke()});
 ctx.strokeStyle="rgba(255,209,102,0.55)";ctx.lineWidth=Math.max(1.5,3*scale);ctx.beginPath();
 BOSS.forEach(function(b,i){if(i===0)ctx.moveTo(px(b[0]),pz(b[1]));else ctx.lineTo(px(b[0]),pz(b[1]))});ctx.closePath();ctx.stroke();
 BOSS.forEach(function(b,i){
   ctx.fillStyle="#241447";ctx.strokeStyle="#ffd166";ctx.lineWidth=1.6;
   ctx.beginPath();ctx.arc(px(b[0]),pz(b[1]),detail?7.5:5,0,7);ctx.fill();ctx.stroke();
   if(detail){ctx.fillStyle="#ffd166";ctx.font="900 8.5px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.textAlign="center";ctx.fillText("R"+(i+1),px(b[0]),pz(b[1])+3)}
 });
 var nav=window.__gzNavTarget||null;
 if(nav){var p0=window.__gzPlayerPos||{x:0,z:14};
   ctx.strokeStyle="#ff2f92";ctx.lineWidth=detail?3.5:3;ctx.setLineDash([10,7]);ctx.lineCap="round";
   ctx.beginPath();ctx.moveTo(px(p0.x),pz(p0.z));ctx.lineTo(px(nav.x),pz(nav.z));ctx.stroke();ctx.setLineDash([]);
   ctx.strokeStyle="#ff2f92";ctx.lineWidth=3;ctx.beginPath();ctx.arc(px(nav.x),pz(nav.z),detail?15:12,0,7);ctx.stroke();
   if(detail){ctx.font="900 12px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillStyle="#fff";ctx.shadowColor="#c2186b";ctx.shadowBlur=5;ctx.textAlign="center";
     ctx.fillText("導航・"+nav.name+" "+Math.round(Math.hypot(p0.x-nav.x,p0.z-nav.z))+"m",(px(p0.x)+px(nav.x))/2,(pz(p0.z)+pz(nav.z))/2-10);ctx.shadowBlur=0}}
 LANDMARKS.forEach(function(l){
   var x=px(l.x),y=pz(l.z),sel=nav&&nav.id===l.id;
   ctx.fillStyle=l.color;ctx.strokeStyle=sel?"#ff2f92":"#fff";ctx.lineWidth=sel?3:2;
   ctx.beginPath();ctx.arc(x,y,detail?11:9,0,7);ctx.fill();ctx.stroke();
   ctx.font="900 "+(detail?11:10)+"px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillText(l.icon,x,y+0.5);
   if(detail){var lx=x+(l.lx||0),ly=y+(l.ly||21);ctx.font="900 11.5px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillStyle="#fff";ctx.shadowColor="#000";ctx.shadowBlur=4;
     ctx.fillText(l.label,lx,ly);
     var pp2=window.__gzPlayerPos||{x:0,z:14};
     ctx.font="700 10px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.fillStyle="#ffe9f4";ctx.fillText(Math.round(Math.hypot(pp2.x-l.x,pp2.z-l.z))+"m",lx,ly+((l.ly||21)<0?-13:13));ctx.shadowBlur=0}
 });
 var p=window.__gzPlayerPos||{x:0,z:14};
 var ang=window.__gzMapAngle||0;
 ctx.save();ctx.translate(px(p.x),pz(p.z));ctx.rotate(ang);
 ctx.fillStyle="#fff";ctx.strokeStyle="#ff2f5e";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(6.5,7.5);ctx.lineTo(0,3.5);ctx.lineTo(-6.5,7.5);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.restore();
 ctx.restore();ctx.strokeStyle="#f6c453";ctx.lineWidth=detail?5:4;ctx.beginPath();ctx.arc(W/2,H/2,Math.min(W,H)/2-3,0,7);ctx.stroke();
 ctx.fillStyle="#ffd166";ctx.font="900 "+(detail?15:13)+"px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif";ctx.textAlign="center";ctx.shadowColor="#000";ctx.shadowBlur=4;ctx.fillText("N",W/2,detail?22:18);ctx.shadowBlur=0;
}
var lastPos=null;
setInterval(function(){
 var p=window.__gzPlayerPos;if(!p)return;
 if(lastPos){var dx=p.x-lastPos.x,dz=p.z-lastPos.z;
   if(Math.hypot(dx,dz)>0.08)window.__gzMapAngle=Math.atan2(dx,-dz);}
 lastPos={x:p.x,z:p.z};
},180);
function init(){
 /* 全寫實調色：降低夢幻飽和、提高對比與自然色 */
 var st=document.createElement("style");
 st.textContent="canvas{filter:saturate(0.82) contrast(1.09) brightness(0.99)}"+
 "#gz-minimap{position:fixed;top:calc(env(safe-area-inset-top,0px) + 68px);right:calc(env(safe-area-inset-right,0px) + 12px);width:118px;height:118px;border-radius:50%;overflow:hidden;z-index:30;"+
 "border:3px solid rgba(246,196,83,.9);box-shadow:0 10px 28px rgba(0,0,0,.55),inset 0 0 0 2px rgba(10,14,28,.8);cursor:pointer;background:#223}"+
 "#gz-minimap canvas{width:100%;height:100%;display:block;filter:none}"+
 "#gz-minimap .gz-north{position:absolute;top:4px;left:50%;transform:translateX(-50%);color:#ffd166;font:900 12px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif;text-shadow:0 1px 4px #000}"+
 "@media(orientation:landscape) and (max-height:520px){#gz-minimap{width:84px;height:84px;top:calc(env(safe-area-inset-top,0px) + 58px)}}"+"@media(max-width:560px){#gz-minimap{width:104px;height:104px}}";
 document.head.appendChild(st);
 var mini=document.createElement("div");mini.id="gz-minimap";mini.title="開啟大地圖";
 mini.innerHTML='<canvas width="264" height="264"></canvas><span class="gz-north">N</span>';
 document.body.appendChild(mini);
 var miniCv=mini.querySelector("canvas");
 setInterval(function(){
   var p=window.__gzPlayerPos||{x:0,z:14};
   drawMap(miniCv,{cx:p.x,cz:p.z,scale:0.62},false);
   /* 隱藏舊小地圖按鈕（aria-label 開啟大地圖），保留選單地圖 */
   document.querySelectorAll('button[aria-label="開啟大地圖"]').forEach(function(b){b.style.display="none"});
 },240);
 mini.addEventListener("click",openBig);
 setInterval(function(){var panel=document.querySelector('h2');var open=panel&&/選單|大地圖|技能|角色|圖鑑|車庫|武器|裝備|抽卡|任務|Boss|劇情|傳送|商店|交易|帳號/.test(panel.textContent||"");mini.style.display=open?"none":"block";},300);
 document.addEventListener("keydown",function(e){
   if(e.key.toLowerCase()==="m"&&!document.getElementById("gz-bigmap"))openBig();
 });
 function openBig(){
   if(document.getElementById("gz-bigmap"))return;
   var ov=document.createElement("div");ov.id="gz-bigmap";
   ov.style.cssText="position:fixed;inset:0;z-index:9000;background:rgba(5,8,18,.78);display:flex;align-items:center;justify-content:center;padding:14px";
   ov.innerHTML='<div style="width:min(760px,96vw);background:linear-gradient(180deg,#141c30,#0b1020);border:2px solid #f6c453;border-radius:24px;padding:14px;color:#fff;box-shadow:0 24px 70px rgba(0,0,0,.65)">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:19px">星光世界地圖</b>'+
   '<span style="font-size:12px;opacity:.75">拖曳移動・滾輪/雙指縮放</span>'+
   '<button id="gz-map-close" style="border:1px solid #f6c453;background:#241447;color:#fff;border-radius:999px;padding:7px 16px;font-weight:900;cursor:pointer">關閉</button></div>'+
   '<canvas id="gz-big-canvas" width="760" height="760" style="width:min(100%,560px);aspect-ratio:1/1;margin:0 auto;border-radius:50%;display:block;touch-action:none;filter:none"></canvas>'+
   '<div style="margin-top:10px;font-size:13px;font-weight:900">🧭 點地圖上的圓形標點，或點下面按鈕，就會出現粉紅導航線</div>'+
   '<div style="margin-top:4px;font-size:12px;line-height:1.6;opacity:.8">粉紅箭頭＝你在這裡・🌴加州區＝西邊石頭路・❄雪地區＝北邊・🌾東北平原＝南邊・⛪水晶大教堂／🏙台北101＝西南地標區・★星光舞台＝主城東側安全區・🪐NASA傳送陣＝東北內環角，Lv.20 去打 Boss・邊緣數字＝十國 Boss Rank 1→10</div>'+
   '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">'+
   LANDMARKS.map(function(l){return '<button data-gznav="'+l.id+'" style="padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:linear-gradient(90deg,rgba(236,72,153,.85),rgba(139,92,246,.85));color:#fff;font-weight:900;cursor:pointer;text-align:left">'+l.icon+' '+l.label+' →</button>'}).join("")+
   '</div>'+
   '<button data-gznav="" style="margin-top:8px;width:100%;padding:9px;border-radius:14px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.4);color:#fff;font-weight:900;cursor:pointer">清除導航</button>'+
   '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+
   '<button data-gzzoom="in" style="flex:1;padding:9px;border-radius:12px;border:1px solid #475569;background:#1e293b;color:#fff;font-weight:900;cursor:pointer">放大 +</button>'+
   '<button data-gzzoom="out" style="flex:1;padding:9px;border-radius:12px;border:1px solid #475569;background:#1e293b;color:#fff;font-weight:900;cursor:pointer">縮小 −</button>'+
   '<button data-gzzoom="me" style="flex:1;padding:9px;border-radius:12px;border:1px solid #f6c453;background:#3b2a12;color:#ffd166;font-weight:900;cursor:pointer">回到玩家</button></div></div>';
   document.body.appendChild(ov);
   var cv=ov.querySelector("#gz-big-canvas");
   var view={cx:-60,cz:0,scale:0.42};
   function render(){drawMap(cv,view,true)}
   render();
   var timer=setInterval(render,500);
   function close(){clearInterval(timer);ov.remove()}
   ov.querySelector("#gz-map-close").onclick=close;
   ov.addEventListener("click",function(e){if(e.target===ov)close()});
   ov.querySelectorAll("[data-gznav]").forEach(function(b){b.onclick=function(){
     var id=b.getAttribute("data-gznav");
     var poi=LANDMARKS.filter(function(l){return l.id===id})[0]||null;
     gzSetNavTarget(poi);render();
   }});
   ov.querySelectorAll("[data-gzzoom]").forEach(function(b){b.onclick=function(){
     var k=b.getAttribute("data-gzzoom");
     if(k==="in")view.scale=Math.min(4,view.scale*1.35);
     else if(k==="out")view.scale=Math.max(0.18,view.scale/1.35);
     else{var p=window.__gzPlayerPos||{x:0,z:14};view.cx=p.x;view.cz=p.z;view.scale=1.6}
     render();
   }});
   var drag=null,pinch=0;
   cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,cx:view.cx,cz:view.cz};cv.setPointerCapture(e.pointerId)});
   cv.addEventListener("pointermove",function(e){if(!drag)return;
     var rect=cv.getBoundingClientRect(),k=cv.width/rect.width;
     view.cx=drag.cx-(e.clientX-drag.x)*k/view.scale;
     view.cz=drag.cz-(e.clientY-drag.y)*k/view.scale;render();});
   cv.addEventListener("pointerup",function(e){
     var wasDrag=drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6;drag=null;
     if(wasDrag)return;
     var rect=cv.getBoundingClientRect(),k=cv.width/rect.width;
     var wx=view.cx+((e.clientX-rect.left)*k-cv.width/2)/view.scale;
     var wz=view.cz+((e.clientY-rect.top)*k-cv.height/2)/view.scale;
     var best=null,bd=1e9;
     LANDMARKS.forEach(function(l){var d=Math.hypot(wx-l.x,wz-l.z);if(d<bd){bd=d;best=l}});
     BOSS.forEach(function(b,i){var d=Math.hypot(wx-b[0],wz-b[1]);
       if(d<bd){bd=d;best={id:"boss"+(i+1),label:"Rank "+(i+1)+" Boss",x:b[0],z:b[1]}}});
     if(best&&bd<26){var cur=window.__gzNavTarget;
       gzSetNavTarget(cur&&cur.id===best.id?null:best);render();}
   });
   cv.addEventListener("wheel",function(e){e.preventDefault();
     view.scale=Math.max(0.18,Math.min(4,view.scale*(e.deltaY<0?1.14:0.88)));render();},{passive:false});
   cv.addEventListener("touchmove",function(e){
     if(e.touches.length===2){e.preventDefault();
       var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
       if(pinch)view.scale=Math.max(0.18,Math.min(4,view.scale*d/pinch));
       pinch=d;render();}
   },{passive:false});
   cv.addEventListener("touchend",function(){pinch=0});
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* v30 高級襯線金屬UI（原創設計）：標題/選單/按鈕/載入畫面統一。
   高級感來自襯線字體、金銀漸層、細金邊框與克制裝飾，不使用任何既有遊戲商標美術或字體 */
(function(){
"use strict";
if(document.getElementById("gz-v30-luxury"))return;
var st=document.createElement("style");st.id="gz-v30-luxury";
st.textContent=[
"@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700;900&display=swap');",
":root{--gz-gold:#c9a45c;--gz-gold-hi:#f0d99a;--gz-silver:#d8dde6;--gz-ink:#12101c}",
"[data-generated-space-root],body{font-family:'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif}",
"button,input,select,textarea,h1,h2,h3,h4{font-family:'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif!important;letter-spacing:.05em}",
"h2,h3{color:var(--gz-gold-hi)!important;text-shadow:0 1px 2px rgba(0,0,0,.85),0 0 14px rgba(201,164,92,.25)}",
".gz-lux-sub{font-size:12px;font-weight:700;letter-spacing:.62em;text-indent:.62em;color:var(--gz-silver);text-shadow:0 1px 6px rgba(0,0,0,.9)}",
".gz-lux-title{margin-top:6px;font-size:58px;line-height:1.15;font-weight:900;letter-spacing:.16em;text-indent:.16em;background:linear-gradient(180deg,#fffbe9 0%,#f6e3ac 30%,#c9a45c 52%,#8a6420 62%,#f3d98b 82%,#a97e35 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 3px rgba(0,0,0,.9)) drop-shadow(0 6px 22px rgba(201,164,92,.35))}",
"@media(min-width:640px){.gz-lux-title{font-size:76px}}",
".gz-lux-rule{margin:14px auto 0;width:min(72vw,340px);height:1px;background:linear-gradient(90deg,transparent,var(--gz-gold) 22%,#fff3cf 50%,var(--gz-gold) 78%,transparent);position:relative}",
".gz-lux-rule::after{content:'';position:absolute;left:50%;top:50%;width:7px;height:7px;transform:translate(-50%,-50%) rotate(45deg);background:linear-gradient(135deg,#fff3cf,var(--gz-gold));box-shadow:0 0 8px rgba(201,164,92,.8)}",
".gz-lux-load{height:6px;overflow:hidden;border:1px solid rgba(201,164,92,.65);background:rgba(10,9,16,.72);box-shadow:inset 0 1px 3px rgba(0,0,0,.9),0 1px 0 rgba(255,243,207,.14)}",
".gz-lux-load-fill{height:100%;background:linear-gradient(180deg,#fff3cf,#e3c37a 45%,#a97e35);box-shadow:0 0 12px rgba(227,195,122,.75);transition:width .2s}",
".gz-lux-load-text{margin-top:10px;text-align:center;font-size:13px;font-weight:700;letter-spacing:.34em;text-indent:.34em;color:var(--gz-silver);text-shadow:0 1px 4px rgba(0,0,0,.9)}",
"[class*='bg-[#1e1245]'],[class*='bg-[#22124d]'],[class*='bg-[#241447]'],[class*='bg-[#14082e]']{background:linear-gradient(180deg,rgba(26,24,36,.96),rgba(13,12,20,.97))!important;border:1px solid rgba(201,164,92,.55)!important;border-radius:6px!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,243,207,.16),0 18px 50px rgba(0,0,0,.62)!important}",
"button[class*='from-pink-500']:not([class*='h-20']){background:linear-gradient(180deg,#4a3a1c,#1d1508 52%,#2e2110)!important;color:var(--gz-gold-hi)!important;border:1px solid var(--gz-gold)!important;border-radius:4px!important;box-shadow:inset 0 1px 0 rgba(255,243,207,.35),inset 0 -1px 0 rgba(0,0,0,.8),0 6px 20px rgba(0,0,0,.55)!important;text-shadow:0 1px 2px rgba(0,0,0,.9)}",
"button[class*='from-pink-500']:not([class*='h-20']):active{background:linear-gradient(180deg,#5d4a24,#241a0c 52%,#3a2c14)!important}",
"input{background:rgba(10,9,16,.78)!important;border:1px solid rgba(201,164,92,.45)!important;border-radius:4px!important;color:#f5eedd!important}",
"input:focus{border-color:var(--gz-gold-hi)!important;box-shadow:0 0 0 1px rgba(240,217,154,.55),0 0 14px rgba(201,164,92,.35)!important;outline:none!important}"
].join("\n");
(document.head||document.documentElement).appendChild(st);
})();

/* v33 實心稽核 + 手機UI不重疊：直式分區（左上狀態/右上貨幣選單/小地圖下移/Boss條下移/按鈕縮放） */
(function(){
"use strict";
var css=[
"@media(orientation:portrait) and (max-width:560px){",
 /* 左上狀態欄收窄，不與右上貨幣重疊 */
 '[class*="w-[min(52vw,230px)]"]{width:44vw!important;max-width:44vw!important}',
 /* 右上貨幣+選單欄限寬，貨幣字縮小不換行 */
 '[class*="right-3"][class*="flex-col"]{max-width:52vw!important}',
 '[class*="right-3"][class*="flex-col"]>div:first-child{font-size:10.5px!important;padding:4px 8px!important;white-space:nowrap!important}',
 /* 小地圖移到選單下方，不與選單/任務重疊 */
 '#gz-minimap{top:calc(env(safe-area-inset-top,0px) + 118px)!important;right:10px!important;width:88px!important;height:88px!important}',
 /* Boss/目標血條移到任務文字與小地圖下方置中，寬度收窄 */
 '[class*="w-[min(78vw,640px)]"],[class*="w-[min(72vw,430px)]"],[class*="w-[min(80vw,380px)]"]{top:calc(env(safe-area-inset-top,0px) + 216px)!important;width:64vw!important;max-width:64vw!important}',
 /* Toast 提示再下移一層，不與血條重疊 */
 '[class*="w-[min(88vw,460px)]"]{top:calc(env(safe-area-inset-top,0px) + 292px)!important;width:82vw!important}',
 /* 任務文字加底 pill、截斷，不與背景/其他文字疊字 */
 '.gz-main-quest,.gz-side-quest{display:block!important;max-width:44vw!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;background:rgba(20,8,46,.62)!important;border-radius:999px!important;padding:2px 8px!important;margin-top:3px!important}',
 /* 右下技能按鈕群縮小，避免互相遮擋大招 */
 '[class*="h-60"][class*="w-60"]{transform:scale(.8)!important;transform-origin:bottom right!important}',
 /* 左下搖桿略縮 */
 '[class*="h-32"][class*="w-32"]{transform:scale(.88)!important;transform-origin:bottom left!important}',
"}",
"@media(orientation:landscape) and (max-height:520px){#gz-minimap{top:calc(env(safe-area-inset-top,0px) + 104px)!important}}"
].join("");
function init(){var st=document.createElement("style");st.id="gz-v33-ui";st.textContent=css;document.head.appendChild(st);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* v35 載入優化：持久快取 + 分段解碼讓出主執行緒 + 非關鍵地區延遲
   根因：舊版無 Cache API/Service Worker，HTTP 快取只有 max-age=600；
   __gzAssetCache 載完就刪，同資產重複呼叫要重抓重解碼；
   主世界三重模型(城市18MB+教堂31MB+地形60MB b64)進遊戲後連續下載解碼，
   手機主執行緒被 atob 迴圈卡住，感覺一直加載。
   修法：Cache API 存分段與解碼後二進位(<=64MB)，下次進遊戲直接讀本機；
   解碼每段 yield 一次讓畫面能動；教堂靠近才載、地形延遲6秒；
   小資產(<=8MB)記憶體保留不重抓。 */
(function(){
"use strict";
if(window.__gzLoaderV35)return;window.__gzLoaderV35=1;
var COUNTS={"assets/buildings/merged_city.glb":8,"assets/buildings/crystal_cathedral.glb":8,"assets/buildings/terrain_grassland.glb":16,"assets/buildings/planet20_nasa.glb":64,"assets/intro.mp4":16,"assets/boss_unlock.mp4":8,"assets/wings/wing_seraph.glb":4,"assets/buildings/california.glb":16,"assets/buildings/snow_district.glb":24,"assets/buildings/northeast_plain.glb":40}; /* v71 雪地24段/東北40段，與 game.js counts 同步，漏一處會404 */
var CACHE="gz-assets-v35";
var mem=new Map(),urlMem=new Map(),chain=Promise.resolve();
function yieldMain(){return new Promise(function(r){setTimeout(r,0);});}
function cacheOpen(){if(!("caches" in window))return Promise.resolve(null);return caches.open(CACHE).catch(function(){return null;});}
if("caches" in window&&caches.keys){caches.keys().then(function(ks){ks.forEach(function(k){if(k.indexOf("gz-assets-")===0&&k!==CACHE)caches.delete(k);});}).catch(function(){});}
async function fetchCached(url,reload){
  var c=await cacheOpen();
  if(c&&!reload){try{var hit=await c.match(url);if(hit)return hit;}catch(e){}}
  var ctl=(typeof AbortController!=="undefined")?new AbortController():null;
  var tm=ctl?setTimeout(function(){ctl.abort();},90000):null;
  var res;
  try{res=await fetch(url,Object.assign(ctl?{signal:ctl.signal}:{},reload?{cache:"reload"}:{}));}
  finally{if(tm)clearTimeout(tm);}
  if(res.ok&&c){try{await c.put(url,res.clone());}catch(e){}}
  return res;
}
async function decodeParts(parts){
  var total=0;for(var i=0;i<parts.length;i++)total+=String(parts[i]).length;
  var out=new Uint8Array(Math.floor(total*3/4)+3),pos=0,carry="";
  for(var pi=0;pi<parts.length;pi++){
    var txt=carry+String(parts[pi]).replace(/\s+/g,"");
    var use=txt.length-(txt.length%4);carry=txt.slice(use);txt=txt.slice(0,use);
    for(var j=0;j<txt.length;j+=1048576){
      var bin=atob(txt.slice(j,j+1048576));
      for(var k=0;k<bin.length;k++)out[pos++]=bin.charCodeAt(k);
      await yieldMain();
    }
  }
  if(carry){var b2=atob(carry);for(var m=0;m<b2.length;m++)out[pos++]=b2.charCodeAt(m);}
  return out.buffer.slice(0,pos);
}
async function fetchAsset(path){
  var c=await cacheOpen(),decodedKey=path+"?gzdecoded=v35";
  if(c){try{var hit=await c.match(decodedKey);if(hit)return await hit.arrayBuffer();}catch(e){}}
  var buf,n=COUNTS[path];
  if(n){
    var parts=new Array(n),idx=0,doneParts=0;
    async function worker(){while(idx<n){var i=idx++,lastErr=null;
      for(var attempt=0;attempt<6&&parts[i]==null;attempt++){
        try{var r=await fetchCached(path+".part"+(i+1)+".b64.txt",attempt>0);
          if(!r.ok)throw new Error("asset part "+path+" "+(i+1)+" http "+r.status);
          var txt=(await r.text()).trim();
          if(txt.length<1000||txt[0]==="<")throw new Error("asset part "+path+" "+(i+1)+" bad "+txt.length);
          parts[i]=txt;
        }catch(err){lastErr=err;await new Promise(function(res){setTimeout(res,800*(attempt+1));});}
      }
      if(parts[i]==null)throw lastErr||new Error("asset part "+path+" "+(i+1));
      doneParts++;try{if(window.__gzOnAssetProgress)window.__gzOnAssetProgress(path,doneParts/n);}catch(e){}
    }}
    try{
      await Promise.all(Array.from({length:Math.min(/california|snow_district|northeast_plain/.test(path)?2:4,n)},worker));
      buf=await decodeParts(parts);
    }catch(partsErr){
      if(path.indexOf("california")<0)throw partsErr; /* v71 雪地/東北無 fallback，分段重試已在 worker 內做完 */
      /* v70 備援：分段全失敗時抓雲端版複製過來的 california.glb（切兩半 fallback1+2 拼回，單檔太大推不上 GitHub） */
      var fb1=await fetchCached(path+".fallback1.b64.txt",true);
      var fb2=await fetchCached(path+".fallback2.b64.txt",true);
      if(!fb1.ok||!fb2.ok)throw partsErr;
      buf=await decodeParts([await fb1.text(),await fb2.text()]);
    }
  }else{
    var order=location.hostname.endsWith("github.io")?[path+".b64.txt",path]:[path,path+".b64.txt"],done=false;
    for(var oi=0;oi<order.length&&!done;oi++){
      try{
        var res=await fetchCached(order[oi]);
        if(!res.ok)continue;
        buf=order[oi].endsWith(".b64.txt")?await decodeParts([await res.text()]):await res.arrayBuffer();
        done=true;
      }catch(e){}
    }
    if(!done)throw new Error("asset "+path);
  }
  if(c&&buf.byteLength<=64*1048576){
    try{
      await c.put(decodedKey,new Response(new Blob([buf])));
      if(n)for(var d=1;d<=n;d++){try{await c.delete(path+".part"+d+".b64.txt");}catch(e){}}
    }catch(e){}
  }
  return buf;
}
function waitPlaying(){return new Promise(function(res){var t0=Date.now(),iv=setInterval(function(){if(window.__gzPlaying||Date.now()-t0>90000){clearInterval(iv);res();}},400);});}
function waitNear(x,z,dist,maxMs){
  return new Promise(function(res){
    var t0=Date.now(),iv=setInterval(function(){
      var p=window.__gzPlayerPos;
      if((p&&Math.hypot(p.x-x,p.z-z)<dist)||Date.now()-t0>maxMs){clearInterval(iv);res();}
    },1000);
  });
}
window.gzAssetBuffer=function(path){
  if(mem.has(path))return mem.get(path);
  var isCity=/merged_city\.glb$/.test(path),isTerrain=/terrain_grassland\.glb$/.test(path),isCathedral=/crystal_cathedral\.glb$/.test(path);
  var heavy=isTerrain||isCathedral; /* v50 房子(merged_city)不等進遊戲，載入畫面就先載 */
  var job=async function(){
    if(heavy)await waitPlaying();
    if(isTerrain)await new Promise(function(r){setTimeout(r,6000);});
    if(isCathedral)await waitNear(-168,118,240,60000);
    return fetchAsset(path);
  };
  var p=heavy?chain.then(job,job):job();
  if(heavy)chain=p.then(function(){return new Promise(function(r){setTimeout(r,1500);});},function(){});
  mem.set(path,p);
  p.then(function(buf){if(buf.byteLength>8*1048576&&mem.get(path)===p)mem.delete(path);},
         function(){if(mem.get(path)===p)mem.delete(path);});
  return p;
};
window.gzAssetObjectUrl=async function(path,type){
  var key=path+"|"+(type||"");
  if(urlMem.has(key))return urlMem.get(key);
  var buf=await window.gzAssetBuffer(path);
  var url=URL.createObjectURL(new Blob([buf],{type:type}));
  if(buf.byteLength<=8*1048576)urlMem.set(key,url);
  return url;
};
/* 預載關鍵小資產：進遊戲後 idle 時先抓交響樂，選單/主城音樂不用等 */
waitPlaying().then(function(){
  var idle=window.requestIdleCallback||function(f){setTimeout(f,3000);};
  idle(function(){window.gzAssetBuffer("assets/bgm/symphony.mp3").catch(function(){});});
});
})();

/* v48 中英文切換：DOM 文字字典翻譯，選擇記住 */
(function(){
"use strict";
if(window.__gzI18n)return;window.__gzI18n=1;
var DICT={
"星光世界":"Starlight World","選單":"Menu","角色":"Characters","武器":"Weapons","裝備":"Gear","翅膀":"Wings","圖鑑":"Codex","抽卡":"Gacha","商店":"Shop","地圖":"Map","任務":"Quests","任務清單":"Quest List","主線劇情":"Main Story","傳送":"Teleport","車庫":"Garage","技能":"Skill","角色技":"Character Skill","大招":"Ultimate","攻擊":"Attack","翻滾":"Roll","跳・滑翔":"Jump / Glide","跳躍":"Jump","滑翔":"Glide","設定":"Settings","畫質":"Graphics","高":"High","中":"Medium","低":"Low","音樂":"Music","音效":"SFX","關閉":"Close","確認":"Confirm","取消":"Cancel","返回":"Back","開始遊戲":"Start Game","繼續遊戲":"Continue","新遊戲":"New Game","登入":"Log In","註冊":"Register","帳號":"Account","密碼":"Password","本地帳號":"Local Account","存檔":"Save","存檔碼":"Save Code","匯出":"Export","匯入":"Import","複製":"Copy","已擁有":"Owned","未擁有":"Not Owned","升級":"Level Up","突破":"Ascend","強化":"Enhance","裝備中":"Equipped","穿上":"Equip","卸下":"Unequip","購買":"Buy","金幣":"Gold","星幣":"Star Coins","抽卡券":"Gacha Tickets","免費":"Free","十連抽":"10x Pull","單抽":"1x Pull","保底":"Pity","限定":"Limited","常駐":"Standard","主城":"Main City","東側星光舞台":"East Starlight Stage","星光舞台":"Starlight Stage","中央廣場":"Central Plaza","水晶大教堂":"Crystal Cathedral","台北101":"Taipei 101","加州區":"California District","雪地區":"Snow District","東北平原":"Northeast Plain","加州星球":"California Planet","傳送陣":"Portal","導航":"Navigate","清除導航":"Clear Navigation","你在這裡":"You are here","距離":"Distance","十國 Boss":"Ten Bosses","新手期":"Beginner","中高級":"Intermediate","進階期":"Advanced","炫耀期":"Master","滿級":"Max Level","等級":"Level","經驗":"EXP","生命":"HP","攻擊力":"ATK","防禦":"DEF","速度":"Speed","暴擊":"Crit","回復":"Heal","倒下了":"You Died","重生":"Respawn","勝利":"Victory","失敗":"Defeat","挑戰":"Challenge","進入":"Enter","離開":"Leave","對話":"Talk","聊天":"Chat","手機":"Phone","附近居民":"Residents","情報":"Info","筆記":"Notes","好感度":"Affinity","酒屋":"Tavern","攤販":"Stalls","溫泉":"Hot Spring","安全區":"Safe Zone","怪物":"Monsters","精英":"Elite","巨型":"Giant","一般":"Normal","星澪":"Mio","梓晴":"Ziqing","學院凜":"Rin","璃月":"Liyue","炎華":"Yanhua","霜音":"Shuangyin","雷音":"Leiyin","森羅":"Senluo","嵐緋":"Lanfei","海璃":"Haili","風鈴":"Fengling","櫻乃":"Yingnai","夢璃":"Mengli","陽葵":"Yangkui","鈴音":"Lingyin","初次冒險":"First Adventure","可領獎":"Reward Ready","領取":"Claim","已領取":"Claimed","進行中":"In Progress","已完成":"Completed","未解鎖":"Locked","解鎖":"Unlock","需要":"Requires","目前":"Current","選擇":"Select","切換":"Switch","出戰":"Deploy","隊伍":"Team","背包":"Bag","道具":"Items","素材":"Materials","套裝":"Set","效果":"Effect","介紹":"About","玩法":"How to Play","操作":"Controls","移動":"Move","視角":"Camera","全螢幕":"Fullscreen","請橫向遊玩":"Please rotate to landscape","先這樣玩":"Play anyway","橫向全螢幕開始":"Landscape Fullscreen","載入中":"Loading","請稍候":"Please wait","錯誤":"Error","成功":"Success","失敗了":"Failed","再試一次":"Try Again","投籃":"Shoot","上車":"Get In","下車":"Get Out","開車":"Drive","切歌":"Next Song","播放":"Play","暫停":"Pause","音量":"Volume","語言":"Language","中文":"Chinese","英文":"English"
};
var KEYS=Object.keys(DICT).sort(function(a,b){return b.length-a.length;});
var lang="zh";try{lang=localStorage.getItem("gz-lang")||"zh";}catch(e){}
function tr(t){if(lang!=="en"||!t)return t;var out=t;for(var i=0;i<KEYS.length;i++){if(out.indexOf(KEYS[i])>=0)out=out.split(KEYS[i]).join(DICT[KEYS[i]]);}return out;}
var obs=null;
function apply(){
  if(obs)obs.disconnect();
  try{
    document.title=lang==="en"?"Starlight World":"星光世界";
    document.documentElement.lang=lang==="en"?"en":"zh-Hant";
    if(lang==="en"){
      var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
      nodes.forEach(function(n){if(n.parentElement&&n.parentElement.id==="gz-lang-btn")return;var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
      document.querySelectorAll("[placeholder],[title]").forEach(function(el){
        if(el.placeholder)el.placeholder=tr(el.placeholder);
        if(el.title)el.title=tr(el.title);
      });
    }
  }catch(e){}
  if(obs)obs.observe(document.body,{childList:true,subtree:true,characterData:true});
}
function init(){
  var b=document.createElement("button");b.id="gz-lang-btn";b.type="button";
  b.textContent=lang==="en"?"中文":"EN";
  b.setAttribute("aria-label","Language / 語言");
  b.style.cssText="position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);z-index:99998;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,215,130,.8);background:rgba(20,16,50,.82);color:#ffe9b0;font:700 13px 'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif;cursor:pointer";
  b.onclick=function(){
    lang=lang==="en"?"zh":"en";
    try{localStorage.setItem("gz-lang",lang);}catch(e){}
    b.textContent=lang==="en"?"中文":"EN";
    if(lang==="zh"){location.reload();return;}
    apply();
  };
  document.body.appendChild(b);
  obs=new MutationObserver(function(){if(lang==="en")apply();});
  apply();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* v50 載入門檻：房子載好100%才進遊戲，80%不進 */
(function(){
"use strict";
if(window.__gzLoadGate)return;window.__gzLoadGate=1;
var bypass=false;
function overlay(pct,txt){
  var el=document.getElementById("gz-load-gate");
  if(!el){
    el=document.createElement("div");el.id="gz-load-gate";
    el.style.cssText="position:fixed;inset:0;z-index:99997;background:linear-gradient(180deg,#1a1040,#14082e);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Fusion Pixel 12px Prop zh-TW','Fusion Pixel','Noto Sans TC','Microsoft JhengHei',sans-serif;text-align:center;padding:24px";
    el.innerHTML='<div style="font-size:28px;font-weight:900;letter-spacing:.2em">星光世界</div><div id="gz-gate-txt" style="margin:18px 0 10px;opacity:.9"></div><div style="width:min(86vw,380px);height:14px;border-radius:999px;background:rgba(255,255,255,.18);overflow:hidden"><div id="gz-gate-fill" style="height:100%;width:0%;background:linear-gradient(90deg,#ff6fb5,#8b5cf6);transition:width .3s"></div></div><div id="gz-gate-pct" style="margin-top:10px;font-weight:800"></div>';
    document.body.appendChild(el);
  }
  el.style.display="flex";
  document.getElementById("gz-gate-fill").style.width=pct+"%";
  document.getElementById("gz-gate-pct").textContent=Math.floor(pct)+"%";
  document.getElementById("gz-gate-txt").textContent=txt;
  return el;
}
document.addEventListener("click",function(ev){
  if(bypass)return;
  var btn=ev.target.closest&&ev.target.closest("button");
  if(!btn||!/開始冒險|Start/.test(btn.textContent||""))return;
  if(window.__gzCityLoaded)return;
  ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
  var pct=80;overlay(pct,"房子載入中，載好才進遊戲…");
  var iv=setInterval(function(){
    if(window.__gzCityLoaded){
      clearInterval(iv);overlay(100,"載入完成！");
      setTimeout(function(){
        var el=document.getElementById("gz-load-gate");if(el)el.style.display="none";
        bypass=true;btn.click();setTimeout(function(){bypass=false;},500);
      },350);
    }else{
      pct=Math.min(99,pct+1);overlay(pct,"房子載入中，載好才進遊戲…");
    }
  },400);
},true);
})();

/* v73 同一張地圖(除NASA)：版本徽章 */
(function(){"use strict";function init(){if(document.getElementById("gz-v73-badge"))return;var b=document.createElement("div");b.id="gz-v73-badge";b.textContent="v73";b.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99996;background:#16a34a;color:#fff;font:700 11px sans-serif;padding:2px 8px;border-radius:999px;pointer-events:none;opacity:.9";document.body.appendChild(b);}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();
