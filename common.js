/* TapAdmin – zajednicki kod (admin, gost, klijentski portal) */
"use strict";
var SUPA_URL = "https://pijxpjpkpdgevejjhlzd.supabase.co";
var SUPA_KEY = "sb_publishable__kQ94UZ7nD54CnHfpqCzXw_QzsYLFG2";
var TOKEN_BASE = SUPA_URL + "/functions/v1/t/";
var sb = window.supabase.createClient(SUPA_URL, SUPA_KEY);
var root = document.getElementById("root");
var Q = new URLSearchParams(location.search);

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}
function safeUrl(u) {
  u = String(u || "").trim();
  return /^https:\/\//i.test(u) ? u : "";
}
function toast(m) {
  var t = document.getElementById("toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.h);
  toast.h = setTimeout(function () {
    t.classList.remove("on");
  }, 2600);
}
function $(id) {
  return document.getElementById(id);
}
function val(id) {
  var e = $(id);
  return e ? e.value.trim() : "";
}
function newId() {
  var c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
    r = "";
  var a = new Uint32Array(6);
  crypto.getRandomValues(a);
  for (var i = 0; i < 6; i++) r += c[a[i] % c.length];
  return r;
}
function money(n) {
  return n == null || n === ""
    ? ""
    : Number(n).toFixed(2).replace(".", ",") + " €";
}
function hex(c, d) {
  return /^#[0-9a-fA-F]{6}$/.test(c || "") ? c : d;
}
function fmtDate(s) {
  var p = String(s).split("-");
  return p.length === 3 ? +p[2] + "." + +p[1] + "." + p[0] + "." : s;
}
function hm(ts) {
  var d = new Date(ts);
  return (
    ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2)
  );
}
function ago(ts) {
  var m = Math.max(
    0,
    Math.round((Date.now() - new Date(ts).getTime()) / 60000),
  );
  return m < 1
    ? "upravo"
    : m < 60
      ? m + " min"
      : Math.floor(m / 60) + " h " + (m % 60) + " min";
}
function avColor(t) {
  var h = 0;
  t = String(t || "");
  for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
  var c = [
    "#0f8b8d",
    "#14305a",
    "#7c3aed",
    "#b45309",
    "#be123c",
    "#047857",
    "#1d4ed8",
    "#9d174d",
  ];
  return c[h % c.length];
}
function avatar(f) {
  var l = safeUrl(f.logo_url);
  return l
    ? '<img class="av" src="' + esc(l) + '" alt="">'
    : '<div class="av" style="background:' +
        avColor(f.name) +
        '">' +
        esc((f.name || "?").charAt(0).toUpperCase()) +
        "</div>";
}
function norm(x) {
  return String(x || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

var IC = {
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 4v16M5 10h4V4M15 4c-1.5 2-1.5 6 0 8v8"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10l1.5-5h13L20 10M4 10v10h16V10M4 10h16M9 20v-5h6v5"/></svg>',
  nfc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 8.5a5 5 0 010 7M11.5 6a8.5 8.5 0 010 12M15 3.5a12 12 0 010 17"/></svg>',
  cog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.5 2.6a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 005 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.5-2.6a7 7 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/></svg>',
  bill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></svg>',
  broom:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4l-4 8M6 13h8l2 8H4zM8 17v4M12 17v4"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 4h3l2 11h11l2-8H7M10 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="2"/><rect x="13" y="13" width="5" height="5" rx="1"/><circle cx="16" cy="7.5" r="1.5"/></svg>',
};

/* ===== tlocrt (virtualni kafic) =====
   tables: [{id,label,shape,x,y,seats}]  opt: {sel, status:{id:{cls,badge}}, tap:'imeFunkcije', edit:true}
   shape: round/square/rect = stol; bar/plant/door = uredenje (sank, biljka, ulaz) */
var DECOR = { bar: 1, plant: 1, door: 1 };
function isDecor(t) {
  return !!DECOR[t.shape];
}
function chairsHTML(shape,n){var h='',i;n=Math.max(1,Math.min(12,n||(shape==='rect'?6:4)));
  if(shape==='round'){for(i=0;i<n;i++){var a=i/n*2*Math.PI-Math.PI/2;h+='<span class="ch" style="left:'+(50+59*Math.cos(a)).toFixed(1)+'%;top:'+(50+59*Math.sin(a)).toFixed(1)+'%;transform:translate(-50%,-50%) rotate('+(a*180/Math.PI+90).toFixed(0)+'deg)"></span>'}return h}
  var e=shape==='rect'&&n>=6?1:0,sides=shape==='rect'?[Math.ceil((n-2*e)/2),Math.floor((n-2*e)/2),e,e]:[0,0,0,0];
  if(shape!=='rect')for(i=0;i<n;i++)sides[i%4]++;
  [[0,-9,0],[1,109,180],[2,-9,270],[3,109,90]].forEach(function(sd){var k=sides[sd[0]];for(var j=0;j<k;j++){var p=((j+1)/(k+1)*100).toFixed(1);
    h+='<span class="ch" style="'+(sd[0]<2?'left:'+p+'%;top:'+sd[1]+'%':'top:'+p+'%;left:'+sd[1]+'%')+';transform:translate(-50%,-50%) rotate('+sd[2]+'deg)"></span>'}});
  return h}
var SEAT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 3.8-5 7-5s6 1.5 7 5"/></svg>';
/* status po stolu: {cls:'open|ord|call|has', badge:'html', sub:'tekst ispod naziva'} */
function planHTML(tables,opt){opt=opt||{};var st=opt.status||{};
  var h='<div class="plan'+(opt.edit?' edit':'')+'" id="'+(opt.id||'plan')+'">';
  if(!tables.length)h+='<div class="plan-empty">'+(opt.empty||'Još nema stolova.')+'</div>';
  tables.forEach(function(t){var s=st[t.id]||{},dec=isDecor(t),tap=opt.tap&&!opt.edit&&!dec;
    var pos='left:'+Number(t.x)+'%;top:'+Number(t.y)+'%';
    if(dec){h+='<div class="pd pd-'+esc(t.shape)+(opt.sel===t.id?' sel':'')+'" data-id="'+t.id+'" style="'+pos+'">'+(t.shape==='plant'?'':'<span>'+esc(t.label||(t.shape==='bar'?'Šank':'Ulaz'))+'</span>')+'</div>';return}
    h+='<button type="button" class="pt sh-'+esc(t.shape||'round')+(s.cls?' st-'+s.cls:'')+(opt.sel===t.id?' sel':'')+'" data-id="'+t.id+'" style="'+pos+'"'+(tap?' onclick="'+opt.tap+'(\''+t.id+'\')"':'')+'>'+
      chairsHTML(t.shape||'round',t.seats)+'<span class="tt"><b>'+esc(t.label)+'</b><i>'+(s.sub?esc(s.sub):(t.seats?SEAT+t.seats:''))+'</i></span>'+(s.badge?'<span class="bd">'+s.badge+'</span>':'')+'</button>'});
  return h+'</div>'}
/* povlacenje stolova; onTap(id) za odabir, onMove(id,x,y) kad se pusti */
function planDrag(id, onTap, onMove) {
  var P = $(id);
  if (!P) return;
  var drag = null;
  P.addEventListener("pointerdown", function (e) {
    var b = e.target.closest(".pt,.pd");
    if (!b || !P.classList.contains("edit")) return;
    e.preventDefault();
    var r = P.getBoundingClientRect();
    drag = {
      b: b,
      id: b.getAttribute("data-id"),
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      r: r,
    };
    b.setPointerCapture(e.pointerId);
  });
  P.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.sx,
      dy = e.clientY - drag.sy;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true;
    var x = Math.min(
        96,
        Math.max(4, ((e.clientX - drag.r.left) / drag.r.width) * 100),
      ),
      y = Math.min(
        94,
        Math.max(6, ((e.clientY - drag.r.top) / drag.r.height) * 100),
      );
    drag.b.style.left = x + "%";
    drag.b.style.top = y + "%";
    drag.x = x;
    drag.y = y;
  });
  function end() {
    if (!drag) return;
    var d = drag;
    drag = null;
    if (d.moved)
      onMove(d.id, Math.round(d.x * 100) / 100, Math.round(d.y * 100) / 100);
    else onTap(d.id);
  }
  P.addEventListener("pointerup", end);
  P.addEventListener("pointercancel", end);
}

/* zvuk za nove pozive (radi tek nakon prvog dodira ekrana) */
var BEEP = { ctx: null };
function beepOn() {
  try {
    BEEP.ctx =
      BEEP.ctx || new (window.AudioContext || window.webkitAudioContext)();
    BEEP.ctx.resume();
  } catch (e) {}
}
function beep() {
  try {
    if (!BEEP.ctx) return;
    var c = BEEP.ctx,
      o = c.createOscillator(),
      g = c.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, c.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.5);
    o.connect(g);
    g.connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.55);
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
}

/* ===== prijava: pricekaj da Supabase procita sesiju (i povratak s Google prijave), bez treptanja i osvjezavanja ===== */
var AUTH={session:undefined,waiters:[]};
sb.auth.onAuthStateChange(function(ev,session){
  if(ev==='INITIAL_SESSION'||ev==='SIGNED_IN'||ev==='TOKEN_REFRESHED'||ev==='SIGNED_OUT'){var first=AUTH.session===undefined;AUTH.session=session||null;
    if(first||ev==='SIGNED_IN'){var w=AUTH.waiters;AUTH.waiters=[];w.forEach(function(f){f(AUTH.session)})}}
  if(/access_token|refresh_token|[?&]code=/.test(location.hash+location.search)&&session){try{var q=new URLSearchParams(location.search);q.delete('code');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:''))}catch(e){}}
});
function authReady(){if(AUTH.session!==undefined)return Promise.resolve(AUTH.session);
  return new Promise(function(res){AUTH.waiters.push(res);setTimeout(function(){if(AUTH.session===undefined)sb.auth.getSession().then(function(r){AUTH.session=r.data.session||null;res(AUTH.session)})},4000)})}
/* RPC s jednim ponovnim pokusajem (spora mreza) */
async function rpc1(name,args){var r=await sb.rpc(name,args||{});if(r.error){await new Promise(function(z){setTimeout(z,700)});r=await sb.rpc(name,args||{})}return r}
function splash(t){root.innerHTML='<div class="login"><div style="color:#fff;text-align:center"><div class="logo-mark" style="margin:0 auto 12px">'+IC.nfc+'</div><div style="opacity:.8">'+esc(t||'Učitavanje…')+'</div></div></div>'}
