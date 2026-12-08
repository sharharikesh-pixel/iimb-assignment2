/* ===== CONFIG: put the Airoli outlet's real details here ===== */
const CONFIG={
  phone:"919999999999",        // country code + number, no + or spaces
  address:"Shop 1, Plot 18, B Wing, Mahavir Plaza, Opposite Gavdevi Maidan, Sector 19, Airoli, Navi Mumbai",
  mapsQuery:"Bake Ur Day, Shop 1, Plot 18, B Wing, Mahavir Plaza, Opposite Gavdevi Maidan, Sector 19, Airoli, Navi Mumbai",
  orderUrl:"https://bakeurday.dotpe.in/",
  instagram:"https://www.instagram.com/bakeurday/",
  facebook:"https://www.facebook.com/BakeUrDay/photos/",
  open:10, close:25            // 10 AM to 1 AM (25 = 1 AM next day)
};
const I="";
const CAKES=[
 {n:"Oreo Cheese Cake",c:"Cheesecake",o:"Birthday",img:"popular-dish-img1.jpg",d:"Creamy cheesecake on a crunchy Oreo base"},
 {n:"Ferrero Rocher Cake",c:"Chocolate",o:"Anniversary",img:"popular-dish-img2.jpg",d:"Hazelnut chocolate layers with crunch"},
 {n:"Fruit Opera Cake",c:"Fruit",o:"Birthday",img:"popular-dish-img3.jpg",d:"Light sponge with fresh seasonal fruit"},
 {n:"Mango Cheese Cake",c:"Cheesecake",o:"Celebration",img:"round-pic1.jpg",d:"Mango topping on a silky cheesecake"},
 {n:"New York Cheese Cake",c:"Cheesecake",o:"Celebration",img:"round-pic2.jpg",d:"Classic, dense and smooth"},
 {n:"Pineapple Cheese Cake",c:"Cheesecake",o:"Birthday",img:"round-pic3.jpg",d:"Tangy pineapple on cream cheese"},
 {n:"Chocolate Chiffon Cake",c:"Chocolate",o:"Birthday",img:"round-pic4.jpg",d:"Airy, rich chocolate sponge"},
 {n:"Raspberry Cake",c:"Fruit",o:"Anniversary",img:"round-pic5.jpg",d:"Raspberry compote and fresh cream"},
 {n:"White Forest Cake",c:"Fruit",o:"Celebration",img:"round-pic6.jpg",d:"White chocolate and cherries"},
 {n:"Edikson Cake",c:"Chocolate",o:"Celebration",img:"round-pic7.jpg",d:"Our house chocolate speciality"},
 {n:"Red Velvet",c:"Chocolate",o:"Anniversary",img:"round-pic8.jpg",d:"Velvety sponge, cream cheese frosting"}
];
CAKES.forEach(k=>k.img=k.n.toLowerCase().replace(/[^a-z]+/g,"-")+".svg");
const $=id=>document.getElementById(id),$$=s=>document.querySelectorAll(s);
const wa=t=>"https://wa.me/"+CONFIG.phone+"?text="+encodeURIComponent(t);
let cart=[],filter="All",mode="Pickup";
try{const v=JSON.parse(localStorage.getItem("bud-cart"));if(Array.isArray(v))cart=v}catch(e){}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const save=()=>{try{localStorage.setItem("bud-cart",JSON.stringify(cart))}catch(e){}};

$$(".tel").forEach(a=>a.href="tel:+"+CONFIG.phone);
$$(".wa").forEach(a=>a.href=wa("Hi Bake Ur Day Airoli! I have a question."));
$$(".dir").forEach(a=>a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.mapsQuery));
$$(".ig").forEach(a=>a.href=CONFIG.instagram);$$(".fb").forEach(a=>a.href=CONFIG.facebook);
$("delivery").href=CONFIG.orderUrl;$("addr").textContent="📍 "+CONFIG.address;
$("map").src="https://maps.google.com/maps?q="+encodeURIComponent(CONFIG.mapsQuery)+"&output=embed";
$("date").min=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});

/* open / closed */
(function(){const d=new Date(Date.now()+198e5),h=d.getUTCHours()+d.getUTCMinutes()/60,x=h<CONFIG.open?h+24:h,o=x>=CONFIG.open&&x<CONFIG.close;
$("openTxt").textContent=o?"Open now · until 1:00 AM":"Closed now · opens 10:00 AM";if(!o)$("dot").style.background="#C9A2A9"})();

/* theme */
const root=document.documentElement;
try{const t=localStorage.getItem("bud-theme");if(t)root.dataset.theme=t}catch(e){}
const dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const icon=()=>$("theme").textContent=dark()?"☀️":"🌙";icon();
$("theme").onclick=()=>{root.dataset.theme=dark()?"light":"dark";icon();try{localStorage.setItem("bud-theme",root.dataset.theme)}catch(e){}};

/* menu */
const cats=["All","Birthday","Anniversary","Celebration","Cheesecake","Chocolate","Fruit"];
$("cats").innerHTML=cats.map(c=>`<button aria-pressed="${c==="All"}" data-c="${c}">${c}</button>`).join("");
$("cats").onclick=e=>{const b=e.target.closest("button");if(!b)return;filter=b.dataset.c;$$("#cats button").forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
$("q").oninput=render;
function render(){
  const q=$("q").value.trim().toLowerCase();
  const list=CAKES.filter(k=>(filter==="All"||k.c===filter||k.o===filter)&&k.n.toLowerCase().includes(q));
  $("grid").innerHTML=list.length?list.map(k=>`<article class="card"><div class="pic" data-z="${k.n}"><img src="${I+k.img}" alt="${k.n}" loading="lazy"></div><div class="b"><span class="tag">${k.c}</span><h3>${k.n}</h3><p>${k.d}</p><button class="btn" data-add="${k.n}" style="margin-top:8px;justify-content:center">${cart.some(x=>x.n===k.n)?"✓ Added – add another":"Add to order"}</button></div></article>`).join("")
  :`<p class="empty">No cakes match “${esc($("q").value)}”. Try another word, or message us for a custom cake.</p>`;
}
render();
$("grid").onclick=e=>{
  const a=e.target.closest("[data-add]"),z=e.target.closest("[data-z]");
  if(a){const k=CAKES.find(c=>c.n===a.dataset.add);cart.push({n:k.n,img:k.img,w:"1 kg",m:""});update();toast(k.n+" added");render()}
  if(z){const k=CAKES.find(c=>c.n===z.dataset.z);$("lbImg").src=I+k.img;$("lbTxt").textContent=k.n;$("lb").classList.add("on")}
};
$("lb").onclick=()=>$("lb").classList.remove("on");

/* cart */
function update(){
  save();
  $("badge").hidden=!cart.length;$("badge").textContent=cart.length;
  $("lines").innerHTML=cart.length?cart.map((x,i)=>`<div class="line"><img src="${I+x.img}" alt=""><div><b>${esc(x.n)}</b>
  <select data-i="${i}" data-k="w" aria-label="Weight">${["0.5 kg","1 kg","1.5 kg","2 kg","3 kg"].map(w=>`<option${w===x.w?" selected":""}>${w}</option>`).join("")}</select>
  <input data-i="${i}" data-k="m" value="${esc(x.m)}" placeholder="Message on cake, e.g. Happy Birthday Riya" maxlength="40"></div>
  <button class="rm" data-rm="${i}" aria-label="Remove ${x.n}">✕</button></div>`).join("")
  :`<p class="empty">Your order is empty.<br><a href="#menu" onclick="closeCart()"><u>Browse cakes</u></a></p>`;
  $("form").hidden=$("send").hidden=!cart.length;
}
$("lines").oninput=e=>{const t=e.target;if(t.dataset.i){cart[t.dataset.i][t.dataset.k]=t.value;save()}};
$("lines").onclick=e=>{const r=e.target.closest("[data-rm]");if(r){cart.splice(r.dataset.rm,1);update();render()}};
const openCart=()=>{$("drawer").classList.add("on");$("scrim").classList.add("on")};
function closeCart(){$("drawer").classList.remove("on");$("scrim").classList.remove("on")}
$("openCart").onclick=openCart;$("closeCart").onclick=$("scrim").onclick=closeCart;
document.onkeydown=e=>{if(e.key==="Escape"){closeCart();$("lb").classList.remove("on")}};
$$(".seg button").forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$(".seg button").forEach(x=>x.setAttribute("aria-pressed",x===b));$("addrWrap").hidden=mode!=="Delivery"});
$("send").onclick=()=>{
  const n=$("name").value.trim(),d=$("date").value,t=$("time").value,ad=$("daddr").value.trim();
  const miss=[!n&&"your name",!d&&"a date",!t&&"a time",mode==="Delivery"&&!ad&&"the delivery address"].filter(Boolean);
  if(miss.length){$("err").textContent="Add "+miss.join(", ")+" to send the order.";return}
  $("err").textContent="";
  const items=cart.map((x,i)=>`${i+1}. ${x.n} – ${x.w}${x.m?` – message: "${x.m}"`:""}`).join("\n");
  window.open(wa(`Hi Bake Ur Day Airoli! New order:\n\n${items}\n\nName: ${n}\n${mode}${mode==="Delivery"?": "+ad:""}\nDate: ${d}, ${t}${$("notes").value.trim()?"\nNotes: "+$("notes").value.trim():""}`),"_blank");
  toast("Order opened in WhatsApp – tap send");
};
function toast(m){$("toast").textContent=m;$("toast").classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>$("toast").classList.remove("on"),2200)}
$("share").onclick=async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);toast("Link copied")}}catch(e){}};
update();

/* cake designer */
const FL={"Chocolate":["#6B3F2E","#3B2017"],"Red velvet":["#A8243F","#FFF1E6"],"Mango":["#FFD27A","#F29A1F"],"Pineapple":["#FFF0B8","#E9B92E"],"Raspberry":["#F6B8CB","#C9285F"]};
const B={f:"Chocolate",w:"1 kg",c:"3"};
function draw(){
  const [body,top]=FL[B.f],W={"0.5 kg":170,"1 kg":220,"1.5 kg":250,"2 kg":280,"3 kg":310}[B.w],x=200-W/2,n=+B.c;
  let g=`<ellipse cx="200" cy="292" rx="${W/2+30}" ry="14" fill="#D9C6C0"/><rect x="${x}" y="170" width="${W}" height="120" rx="16" fill="${body}"/><rect x="${x}" y="227" width="${W}" height="8" fill="#FFF6EE"/><rect x="${x}" y="160" width="${W}" height="34" rx="16" fill="${top}"/>`;
  for(let i=0;i<7;i++)g+=`<rect x="${x+14+i*(W-44)/6}" y="180" width="16" height="${24+(i*13)%27}" rx="8" fill="${top}"/>`;
  for(let i=0;i<n;i++){const c=200+(i-(n-1)/2)*28;g+=`<rect x="${c-4}" y="120" width="8" height="42" rx="3" fill="#2BB3A3"/><ellipse cx="${c}" cy="108" rx="6" ry="10" fill="#FFB52E"/>`}
  const m=$("bmsg").value.trim();
  if(m)g+=`<rect x="${x+8}" y="243" width="${W-16}" height="32" rx="16" fill="#fff"/><text x="200" y="264" text-anchor="middle" font-family="Fredoka" font-size="${Math.min(17,(W-30)/m.length*1.7)}" fill="#2B1B17">${esc(m)}</text>`;
  $("stage").innerHTML=`<svg viewBox="0 70 400 245" role="img" aria-label="${B.w} ${B.f} cake preview">${g}</svg>`;
}
[["f",Object.keys(FL)],["w",["0.5 kg","1 kg","1.5 kg","2 kg","3 kg"]],["c",["0","1","3","5"]]].forEach(([k,list])=>{
  const el=$("p-"+k);
  list.forEach(v=>{const b=document.createElement("button");b.type="button";b.textContent=v;b.setAttribute("aria-pressed",B[k]===v);
    b.onclick=()=>{B[k]=v;el.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};el.append(b)});
});
$("bmsg").oninput=draw;
$("badd").onclick=()=>{cart.push({n:`Custom ${B.f} cake (${B.c} candles)`,img:"hero.svg",w:B.w,m:$("bmsg").value.trim()});update();toast("Custom cake added");openCart()};
draw();
