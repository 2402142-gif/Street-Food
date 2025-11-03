/***************************
  Event list
****************************/
const EVENTS = [
  { id:"e1", title:"Afrobeats Music Festival", date:"25 Dec 2025", price:2000, img:"images/event1.jpg" },
  { id:"e2", title:"Gospel Night Praise",       date:"10 Jan 2026", price:1500, img:"images/event2.jpg" },
  { id:"e3", title:"Rock & Roll Live",          date:"14 Feb 2026", price:2500, img:"images/event3.jpg" },
  { id:"e4", title:"HipHop Street Bash",        date:"20 Mar 2026", price:1800, img:"images/event4.jpg" },
  { id:"e5", title:"Classical Orchestra",       date:"28 Mar 2026", price:3000, img:"images/event5.jpg" }
];

const CART_KEY = "concertx_cart";

/***************************
  Local storage helpers
****************************/
function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

/***************************
  Cart count updater
****************************/
function updateCartCount(){
  const count = getCart().reduce((s,i) => s + i.qty, 0);
  const badge = document.getElementById("cartCount");
  if(badge) badge.innerText = count;
}

/***************************
  Toast notification
****************************/
function showToast(message){
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(()=> toast.classList.add("show"), 50);
  setTimeout(()=> {
    toast.classList.remove("show");
    setTimeout(()=> toast.remove(), 300);
  }, 2500);
}

/***************************
  Add to cart
****************************/
function addToCart(id){
  let cart = getCart();
  let item = cart.find(i => i.id === id);

  if(item){ item.qty++; }
  else{
    const ev = EVENTS.find(e => e.id === id);
    if(!ev){ console.warn("Event not found", id); return; }
    cart.push({...ev, qty: 1});
  }

  saveCart(cart);
  updateCartCount();
  showToast("✅ Ticket added to cart!");
}

/***************************
  Render events dynamically
****************************/
function renderEvents(list, containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = "";
  list.forEach(e=>{
    el.innerHTML += `
      <div class="event-card">
        <img src="${e.img}" alt="${e.title}">
        <div class="card-body">
          <h3>${e.title}</h3>
          <p class="muted">${e.date}</p>
          <p class="price">KSh ${e.price}</p>
          <button class="btn" onclick="addToCart('${e.id}')">Buy Ticket</button>
        </div>
      </div>
    `;
  });
}

/***************************
  Cart page rendering
****************************/
function renderCartPage(){
  const cart = getCart();
  const cont = document.getElementById("cartContainer");
  const sumEl = document.getElementById("cartSummary");
  if(!cont) return;

  if(!cart.length){
    cont.innerHTML = "<p>Your cart is empty.</p>";
    if(sumEl) sumEl.innerHTML = "";
    return;
  }

  cont.innerHTML = "";

  cart.forEach(item => {
    cont.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div class="item-info">
          <h4>${item.title}</h4>
          <p>KSh ${item.price}</p>
          <div class="qty-control">
            <button onclick="decreaseQty('${item.id}')">-</button>
            <span>${item.qty}</span>
            <button onclick="increaseQty('${item.id}')">+</button>
          </div>
          <button class="remove" onclick="removeItem('${item.id}')">Remove</button>
        </div>
      </div>
    `;
  });

  if(sumEl) sumEl.innerHTML = `<h3>Total: KSh ${cartTotal()}</h3>`;
}


/***************************
  Cart controls
****************************/
function increaseQty(id){
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty++;
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function decreaseQty(id){
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if(!item) return;
  if(item.qty > 1) item.qty--;
  else cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function removeItem(id){
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

function cartTotal(){
  return getCart().reduce((s,i) => s + i.price * i.qty, 0);
}

/***************************
  Checkout summary
****************************/
function renderCheckoutSummary(){
  const box = document.getElementById("orderSummary");
  if(!box) return;
  const cart = getCart();
  box.innerHTML = "";
  cart.forEach(i => box.innerHTML += `<div>${i.title} x ${i.qty} — KSh ${i.price*i.qty}</div>`);
  box.innerHTML += `<h3>Total: KSh ${cartTotal()}</h3>`;
}

/***************************
  Init
****************************/
document.addEventListener("DOMContentLoaded", ()=>{
  updateCartCount();

  if(document.getElementById("allEvents")) renderEvents(EVENTS, "allEvents");
  if(document.getElementById("cartContainer")) renderCartPage();
  if(document.getElementById("orderSummary")) renderCheckoutSummary();
});
function submitContactForm() {
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !email || !message) {
    alert("⚠ Please fill all fields before sending your message.");
    return;
  }

  // Show toast notification
  showToast("✅ Message sent successfully! We will get back to you soon.");

  // Optionally, clear form fields
  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMessage").value = "";
}

