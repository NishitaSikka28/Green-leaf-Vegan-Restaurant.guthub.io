const menuItems=[
 {id:1,name:"Rainbow Nourish Bowl",category:"Bowls",price:249,tag:"Bestseller",description:"Quinoa, crunchy greens, roasted veggies & tahini.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"},
 {id:2,name:"Avocado Garden Toast",category:"Mains",price:189,tag:"Fresh favourite",description:"Sourdough, smashed avo, herbs & chilli flakes.",image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80"},
 {id:3,name:"Green Goddess Bowl",category:"Bowls",price:269,tag:"Feel-good",description:"Edamame, avocado, greens & a zesty dressing.",image:"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80"},
 {id:4,name:"Creamy Mushroom Pasta",category:"Mains",price:279,tag:"Comfort food",description:"Silky plant-based sauce, mushrooms & fresh parsley.",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"},
 {id:5,name:"Berry Bliss Smoothie",category:"Drinks",price:159,tag:"No added fuss",description:"Strawberries, blueberries, banana & oat milk.",image:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80"},
 {id:6,name:"Golden Hummus Plate",category:"Mains",price:219,tag:"Share the love",description:"Creamy hummus, warm pita, olives & garden veg.",image:"https://images.unsplash.com/photo-1570050781100-7d357c7d3d9e?auto=format&fit=crop&w=900&q=80"},
 {id:7,name:"Peanut Crunch Bowl",category:"Bowls",price:259,tag:"A little crunch",description:"Brown rice, crisp veggies & our peanut-lime sauce.",image:"https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=80"},
 {id:8,name:"Iced Matcha Latte",category:"Drinks",price:149,tag:"Sip slowly",description:"Ceremonial-style matcha with creamy oat milk.",image:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"},
 {id:9,name:"Roasted Veggie Wrap",category:"Mains",price:229,tag:"On-the-go",description:"Roasted seasonal veg, greens & herby hummus.",image:"https://images.unsplash.com/photo- wrap?auto=format&fit=crop&w=900&q=80"}
];
// Replace the last photo with a known-good wrap image URL
menuItems[8].image="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80";
let cart=JSON.parse(localStorage.getItem("greenleaf-cart")||"{}");
const menuList=document.getElementById("menu-list");
const cartItems=document.getElementById("cart-items");
const countNode=document.getElementById("cart-count");
const totalNode=document.getElementById("cart-total");
const subtotalNode=document.getElementById("cart-subtotal");
const messageNode=document.getElementById("order-message");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderMenu(category="All"){
 const filtered=menuItems.filter(item=>category==="All"||item.category===category);
 menuList.innerHTML=filtered.map(item=>`<article class="food-card">
  <div class="food-image"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80'"><span class="food-tag">${item.tag}</span></div>
  <div class="food-info"><h3>${item.name}</h3><p>${item.description}</p><div class="food-bottom"><span class="price">${money(item.price)}</span><button class="add-btn" onclick="addToCart(${item.id})">+ Add</button></div></div>
 </article>`).join("");
}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();messageNode.textContent="Added to your basket ✨";setTimeout(()=>messageNode.textContent="",2200)}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart()}
function saveCart(){localStorage.setItem("greenleaf-cart",JSON.stringify(cart));renderCart()}
function renderCart(){
 const entries=menuItems.filter(item=>cart[item.id]);
 const totalQty=entries.reduce((sum,item)=>sum+cart[item.id],0);
 const total=entries.reduce((sum,item)=>sum+cart[item.id]*item.price,0);
 countNode.textContent=totalQty;
 totalNode.textContent=money(total);
 subtotalNode.textContent=money(total);
 if(!entries.length){cartItems.innerHTML='<div class="empty-cart"><span>🥬</span><p>Your basket is looking a little leafy-empty.</p><a href="#menu" class="text-link">Find something delicious →</a></div>';return}
 cartItems.innerHTML=entries.map(item=>`<div class="cart-row"><img class="cart-thumb" src="${item.image}" alt=""><div><h4>${item.name}</h4><span class="cart-unit">${money(item.price)} each</span><div class="quantity-buttons"><button aria-label="Remove one" onclick="changeQty(${item.id},-1)">−</button><span>${cart[item.id]}</span><button aria-label="Add one" onclick="changeQty(${item.id},1)">+</button></div></div><span class="cart-line-total">${money(item.price*cart[item.id])}</span></div>`).join("");
}
document.querySelectorAll(".filter-btn").forEach(button=>button.addEventListener("click",()=>{
 document.querySelector(".filter-btn.active")?.classList.remove("active");button.classList.add("active");renderMenu(button.dataset.category)
}));
document.getElementById("checkout-btn").addEventListener("click",()=>{
 const items=menuItems.filter(item=>cart[item.id]);
 if(!items.length){messageNode.textContent="Your basket is empty—add something tasty first!";return}
 const total=items.reduce((sum,item)=>sum+item.price*cart[item.id],0);
 messageNode.textContent=`Thanks for your order! Your ${money(total)} plant-powered basket is confirmed. 🌱 (Demo checkout)`;
 cart={};saveCart();
});
renderMenu();renderCart();
