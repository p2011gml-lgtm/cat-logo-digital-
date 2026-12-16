const WHATSAPP = "5574999373023"; // Troque pelo WhatsApp da loja, com DDI e DDD.
const initialProducts = [
{id:1,name:"Vestido Aurora",category:"Feminino",price:189.90,image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",description:"Vestido elegante com caimento leve. Ideal para ocasiões especiais."},
{id:2,name:"Camisa Essencial",category:"Masculino",price:129.90,image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",description:"Camisa de visual atemporal, confortável e versátil."},
{id:3,name:"Conjunto Serena",category:"Feminino",price:229.90,image:"https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85",description:"Conjunto sofisticado para composições modernas."},
{id:4,name:"Jaqueta Urban",category:"Masculino",price:249.90,image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",description:"Uma camada extra de personalidade para o seu visual."},
{id:5,name:"Bolsa Siena",category:"Acessórios",price:159.90,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Acessório versátil para acompanhar diferentes momentos."},
{id:6,name:"Calça Alfaiataria",category:"Feminino",price:179.90,image:"https://images.unsplash.com/photo-1506629905607-d9b297d7c8c1?auto=format&fit=crop&w=900&q=85",description:"Modelagem elegante com acabamento minimalista."}
];
let products=JSON.parse(localStorage.getItem("atelieProducts")||"null")||initialProducts;
let selection=[];let activeCat="Todos";let currentProduct=null;
const $=s=>document.querySelector(s), money=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function persist(){localStorage.setItem("atelieProducts",JSON.stringify(products))}
function render(){
 let list=products.filter(p=>(activeCat==="Todos"||p.category===activeCat)&&(`${p.name} ${p.category}`.toLowerCase().includes($("#search").value.toLowerCase())));
 const sort=$("#sort").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productTotal").textContent=`${list.length.toString().padStart(2,"0")} PEÇAS`;
 $("#products").innerHTML=list.map(p=>`<article class="product" data-id="${p.id}"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.category.toUpperCase()}</span><button class="quick-add" data-add="${p.id}">+ ADICIONAR AO LOOK</button></div><div class="product-meta"><div><h3>${p.name}</h3><p>CONSULTE CORES E TAMANHOS</p></div><span class="price">${money(p.price)}</span></div></article>`).join("")||"<p>Nenhuma peça encontrada.</p>";
 $("#products").querySelectorAll(".product").forEach(el=>el.addEventListener("click",e=>{if(e.target.closest("[data-add]"))return;openProduct(+el.dataset.id)}));
 $("#products").querySelectorAll("[data-add]").forEach(b=>b.onclick=e=>{e.stopPropagation();add(+b.dataset.add)});
 renderSelection();renderAdmin();
}
function add(id,size="A confirmar"){let p=products.find(x=>x.id===id);if(!p)return;selection.push({...p,size,key:Date.now()+Math.random()});renderSelection()}
function remove(key){selection=selection.filter(x=>x.key!==key);renderSelection()}
function renderSelection(){
 let total=selection.reduce((s,p)=>s+p.price,0),html=selection.map(p=>`<div class="look-line"><img src="${p.image}"><div><b>${p.name}</b><small>${p.size} · ${money(p.price)}</small></div><button class="remove" data-remove="${p.key}">×</button></div>`).join("");
 $("#lookItems").innerHTML=html||'<div class="empty">Sua seleção aparecerá aqui.<br>Explore a coleção e adicione suas peças.</div>';
 $("#bagItems").innerHTML=html||'<div class="empty">Você ainda não selecionou peças.</div>';
 document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>remove(+b.dataset.remove));
 $("#lookQty").textContent=`${selection.length} ITENS`;$("#bagCount").textContent=selection.length;$("#total").textContent=money(total);$("#bagTotal").textContent=money(total);
}
function sendWhatsApp(){if(!selection.length){alert("Adicione pelo menos uma peça ao seu look.");return}let lines=selection.map((p,i)=>`${i+1}. ${p.name} | Tamanho: ${p.size} | ${money(p.price)}`).join("\n");let total=selection.reduce((s,p)=>s+p.price,0);let msg=`Olá! Vim pelo catálogo ATELIÊ e gostaria de consultar esta seleção:\n\n${lines}\n\nTotal estimado: ${money(total)}\n\nPode confirmar disponibilidade e formas de pagamento?`;window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank")}
function openProduct(id){currentProduct=products.find(p=>p.id===id);if(!currentProduct)return;$("#productDetail").innerHTML=`<div class="detail"><img src="${currentProduct.image}" alt="${currentProduct.name}"><div><p class="eyebrow">${currentProduct.category.toUpperCase()}</p><h2>${currentProduct.name}</h2><p>${currentProduct.description||""}</p><div class="detail-price">${money(currentProduct.price)}</div><label>TAMANHO<select id="size"><option>A confirmar</option><option>PP</option><option>P</option><option>M</option><option>G</option><option>GG</option><option>Único</option></select></label><button class="primary full" id="detailAdd">ADICIONAR AO MEU LOOK</button><p>Disponibilidade e cores confirmadas diretamente com a loja.</p></div></div>`;
 $("#productModal").classList.add("show");$("#overlay").classList.add("show");$("#detailAdd").onclick=()=>{add(id,$("#size").value);closeModals();document.querySelector("#looks").scrollIntoView({behavior:"smooth"})}}
function closeModals(){$(".modal.show")?.classList.remove("show");$("#overlay").classList.remove("show")}
function openDrawer(){$("#drawer").classList.add("show");$("#overlay").classList.add("show")}
function closeDrawer(){$("#drawer").classList.remove("show");$("#overlay").classList.remove("show")}
function renderAdmin(){$("#adminList").innerHTML=products.map(p=>`<div class="admin-row"><span>${p.name} · ${money(p.price)}</span><button data-delete="${p.id}">Remover</button></div>`).join("");document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{products=products.filter(p=>p.id!==+b.dataset.delete);persist();render()})}
$("#filters").onclick=e=>{let b=e.target.closest("[data-cat]");if(!b)return;activeCat=b.dataset.cat;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()};
$("#search").oninput=render;$("#sort").onchange=render;
$("#sendOrder").onclick=sendWhatsApp;$("#sendBag").onclick=sendWhatsApp;$("#clearLook").onclick=()=>{selection=[];renderSelection()};
$("#openBag").onclick=openDrawer;$("#closeBag").onclick=closeDrawer;$("#overlay").onclick=()=>{closeDrawer();closeModals()};
$("#closeProduct").onclick=closeModals;$("#adminOpen").onclick=()=>{$("#adminModal").classList.add("show");$("#overlay").classList.add("show")};$("#closeAdmin").onclick=closeModals;
$("#productForm").onsubmit=e=>{e.preventDefault();let d=new FormData(e.target);products.unshift({id:Date.now(),name:d.get("name"),price:+d.get("price"),category:d.get("category"),image:d.get("image"),description:d.get("description")});persist();e.target.reset();render();alert("Produto adicionado ao catálogo!")};
$("#talkStore").href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Vim pelo catálogo e gostaria de atendimento.")}`;
$("#hamb").onclick=()=>document.querySelector("nav").classList.toggle("mobile-open");
render();