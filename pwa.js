(function(){
var en=(document.documentElement.lang||"").startsWith("en");
if("serviceWorker" in navigator){var reg=function(){navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(function(){})};if(document.readyState==="complete")reg();else window.addEventListener("load",reg,{once:true})}
if(/MohandisApp/.test(navigator.userAgent)||window.matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
var deferred=null, root, button, help, installed=false, suppressed=false, busy=false;
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var L=en?{install:"Install app",help:"How to install",close:"Close",ios:"Open in Safari if you are in another app. Tap Share, then Add to Home Screen.",other:"This browser hasn’t offered one-tap installation. If you opened this page inside another app, open it in Chrome. Otherwise use your browser menu and choose Install app or Add to Home Screen."}:{install:"ثبّت التطبيق",help:"طريقة التثبيت",close:"إغلاق",ios:"لو الصفحة مفتوحة داخل تطبيق آخر، افتحها في Safari. اضغط مشاركة، ثم إضافة إلى الشاشة الرئيسية.",other:"زر التثبيت المباشر مش متاح في المتصفح ده حاليًا. لو الصفحة مفتوحة داخل تطبيق، افتحها في Chrome. وإلا افتح قائمة المتصفح واختر تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية."};
try{suppressed=Number(localStorage.getItem("mj_inst_x"))>Date.now()}catch(_){}
function label(){if(button){button.textContent=deferred?L.install:L.help;button.setAttribute("aria-expanded",String(!help.hidden))}}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;if(help)help.hidden=true;label()});
var prevPadding="";
function remove(){if(root&&root.isConnected){root.remove();document.body.style.paddingBottom=prevPadding}}
window.addEventListener("appinstalled",function(){installed=true;deferred=null;remove()});
function create(){
 if(installed||suppressed||root)return;
 root=document.createElement("div");root.id="mjfoot";root.style.cssText="position:fixed;bottom:14px;left:12px;right:12px;z-index:9999;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;font-family:system-ui,Tahoma,sans-serif";
 help=document.createElement("div");help.hidden=true;help.id="mjinstall-help";help.setAttribute("role","status");help.style.cssText="pointer-events:auto;background:#0a0a0a;color:#f4efe0;border:1px solid #d9b44a;border-radius:12px;padding:10px 14px;font-size:14px;line-height:1.65;max-width:320px;text-align:start;box-shadow:0 6px 22px #0007";
 var pill=document.createElement("div");pill.style.cssText="pointer-events:auto;display:flex;align-items:center;background:#d9b44a;color:#0a0a0a;border-radius:999px;box-shadow:0 6px 22px #0007;padding:0 4px";
 button=document.createElement("button");button.type="button";button.setAttribute("aria-controls",help.id);button.style.cssText="background:none;border:0;font:700 15px system-ui,Tahoma,sans-serif;color:inherit;padding:9px 14px;cursor:pointer;min-height:44px";
 var close=document.createElement("button");close.type="button";close.textContent="×";close.setAttribute("aria-label",L.close);close.style.cssText="background:#0002;border:0;border-radius:50%;width:32px;height:32px;font-size:18px;color:inherit;cursor:pointer";
 function fallback(){help.textContent=ios?L.ios:L.other;help.hidden=false;label()}
 button.onclick=function(){
  if(busy)return;
  if(!deferred){if(!help.hidden){help.hidden=true;label()}else fallback();return;}
  var event=deferred;deferred=null;busy=true;help.hidden=true;
  var request;
  try{request=event.prompt()}catch(_){busy=false;fallback();return;}
  Promise.resolve(request).then(function(result){return result&&result.outcome?result:event.userChoice}).then(function(choice){if(choice&&choice.outcome==="accepted"){installed=true;remove()}},fallback).finally(function(){busy=false;label()});
 };
 close.onclick=function(){suppressed=true;remove();try{localStorage.setItem("mj_inst_x",Date.now()+2*864e5)}catch(_){}};
 label();pill.append(button,close);root.append(help,pill);document.body.append(root);prevPadding=document.body.style.paddingBottom;document.body.style.paddingBottom=(parseInt(getComputedStyle(document.body).paddingBottom,10)||0)+64+"px";
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",create,{once:true});else create();
})();
