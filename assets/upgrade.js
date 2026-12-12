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
