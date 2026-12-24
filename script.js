const products = [
  {id:1,name:"Home Match Jersey",category:"jersey",team:"Classic home collection",price:32.00,tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Away Match Jersey",category:"jersey",team:"Away collection",price:29.00,tag:"NEW",image:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Speed Pro Boots",category:"boots",team:"Firm-ground football boots",price:89.00,tag:"TOP PICK",image:"https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Control Match Boots",category:"boots",team:"Designed for close control",price:74.00,tag:"POPULAR",image:"https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Training Football",category:"accessory",team:"Size 5 • Training ball",price:24.00,tag:"ESSENTIAL",image:"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0c5c?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Matchday Socks",category:"accessory",team:"Comfort fit • One pair",price:12.00,tag:"",image:"https://images.unsplash.com/photo-1586350977771-b3b0afd4c17a?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Goalkeeper Gloves",category:"accessory",team:"Grip and protection",price:35.00,tag:"NEW",image:"https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Club Training Top",category:"jersey",team:"Lightweight training wear",price:38.00,tag:"",image:"https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
let activeFilter = "all";
let searchTerm = "";
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const money = n => "$" + n.toFixed(2);

function renderProducts(){
  let shown = products.filter(p => (activeFilter === "all" || p.category === activeFilter) &&
    (p.name + " " + p.team).toLowerCase().includes(searchTerm));
  const sort = document.getElementById("sortSelect").value;
  if(sort === "low") shown.sort((a,b)=>a.price-b.price);
  if(sort === "high") shown.sort((a,b)=>b.price-a.price);
  grid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
      </div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.team}</p></div><span class="product-price">${money(p.price)}</span></div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = shown.length !== 0;
}
function addToCart(id){
  const item = cart.find(x=>x.id===id);
  if(item) item.qty++; else cart.push({...products.find(p=>p.id===id),qty:1});
  renderCart(); showToast("Added to your cart");
}
function renderCart(){
  const count = cart.reduce((sum,p)=>sum+p.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = money(cart.reduce((sum,p)=>sum+p.price*p.qty,0));
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(p=>`
    <div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)} × ${p.qty}</p></div><button class="remove-btn" data-remove="${p.id}">REMOVE</button></div>`).join("") : '<p class="cart-empty">Your cart is waiting for its first pick.</p>';
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");}
let toastTimer;
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1800);}

grid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(Number(btn.dataset.add));});
document.getElementById("cartItems").addEventListener("click",e=>{const btn=e.target.closest("[data-remove]");if(btn){cart=cart.filter(p=>p.id!==Number(btn.dataset.remove));renderCart();}});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{
  activeFilter=btn.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));
  renderProducts();
}));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchWrap").classList.toggle("visible");document.getElementById("searchInput").focus();});
document.getElementById("searchClose").addEventListener("click",()=>{document.getElementById("searchWrap").classList.remove("visible");document.getElementById("searchInput").value="";searchTerm="";renderProducts();});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderProducts();});
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.querySelectorAll("[data-jump-filter]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.jumpFilter;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));renderProducts();}));
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast(cart.length ? "Demo only — checkout is not connected yet." : "Your cart is empty."));
renderProducts();
renderCart();
