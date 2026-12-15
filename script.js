const cart = [];
const prices = {"Morango Silvestre":12,"Choco Intenso":14,"Pistache dos Sonhos":16};
const toast = document.querySelector(".toast");
const cartPill = document.querySelector(".cart-pill");
const cartCount = document.querySelector("#cart-count");
const modal = document.querySelector("#order-modal");

function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(()=>toast.classList.remove("show"),2300);
}
function updateCart(){
  cartCount.textContent = cart.length;
  cartPill.classList.toggle("visible",cart.length>0);
}
document.querySelectorAll(".add-button").forEach(button=>{
  button.addEventListener("click",()=>{
    const flavor = button.dataset.flavor;
    cart.push(flavor);
    updateCart();
    notify(`${flavor} adicionado ao seu pedido!`);
    button.classList.add("added");
    setTimeout(()=>button.classList.remove("added"),500);
  });
});
function renderOrder(){
  const list = document.querySelector("#order-list");
  const total = cart.reduce((sum,item)=>sum+prices[item],0);
  if(!cart.length){list.textContent="Seu pedido ainda está vazio.";}
  else{
    const counts = cart.reduce((acc,item)=>(acc[item]=(acc[item]||0)+1,acc),{});
    list.innerHTML = Object.entries(counts).map(([name,qty])=>
      `<div class="order-row"><span>${qty} × ${name}</span><b>R$ ${(prices[name]*qty).toFixed(2).replace(".",",")}</b></div>`
    ).join("");
  }
  document.querySelector("#order-total").textContent=`R$ ${total.toFixed(2).replace(".",",")}`;
}
function openModal(){renderOrder();modal.classList.add("open");modal.setAttribute("aria-hidden","false");}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.querySelector("#cart-open").addEventListener("click",openModal);
document.querySelector("#modal-close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.querySelector("#send-order").addEventListener("click",()=>{
  if(!cart.length){notify("Adicione um sabor antes de finalizar.");return;}
  notify("Essa é uma demonstração. Seu pedido está prontinho!");
  closeModal();
});
document.querySelector("#show-all").addEventListener("click",()=>notify("Novos sabores chegando em breve!"));
document.querySelectorAll(".favorite").forEach(el=>el.addEventListener("click",()=>{
  el.textContent=el.textContent==="♡"?"♥":"♡";
  el.style.color=el.textContent==="♥"?"#d87982":"";
}));
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(opened));
  toggle.textContent=opened?"×":"☰";
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
}));
// Subtle pointer parallax on the hero illustration (disabled for touch/reduced motion).
const art=document.querySelector(".hero-art");
if(window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){
  art.addEventListener("pointermove",e=>{
    const r=art.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    art.style.transform=`rotateY(${x*7}deg) rotateX(${-y*6}deg)`;
  });
  art.addEventListener("pointerleave",()=>art.style.transform="rotateY(0) rotateX(0)");
}
