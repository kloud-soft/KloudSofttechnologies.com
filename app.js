
// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if(menuBtn){
  menuBtn.addEventListener('click', ()=> mobileMenu.classList.toggle('open'));
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple counters animation
function animateCount(el, to){
  let i = 0;
  const step = Math.max(1, Math.floor(to/50));
  const t = setInterval(()=>{
    i += step;
    if(i >= to){ i = to; clearInterval(t); }
    el.textContent = i;
  }, 20);
}
animateCount(document.getElementById('statProjects'), 120);
animateCount(document.getElementById('statClients'), 85);
animateCount(document.getElementById('statYears'), 3);

// Products from localStorage
let products = JSON.parse(localStorage.getItem('products')||'[]');
// Seed with examples if empty
if(products.length === 0){
  products = [
    {name:'Premium Logo Design', price:50000, image:'assets/img/p1.jpg', created: Date.now()},
    {name:'Business Flyer', price:30000, image:'assets/img/p2.jpg', created: Date.now()-1000}
  ];
  localStorage.setItem('products', JSON.stringify(products));
}

const productList = document.getElementById('productList');
const trendingList = document.getElementById('trendingList');
const search = document.getElementById('search');
const sort = document.getElementById('sort');

function renderProducts(list){
  productList.innerHTML = '';
  list.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img src="${p.image||'assets/img/placeholder.png'}" alt="">
      <p>${p.name}</p>
      <p class="price">UGX ${p.price}</p>
      <button class="btn buy">Buy Now</button>
    `;
    el.querySelector('.buy').onclick = ()=> openModal(p);
    productList.appendChild(el);
  });
}

function renderTrending(){
  trendingList.innerHTML = '';
  const top = [...products].slice(0,3);
  top.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `<p>${p.name}</p><p class="price">UGX ${p.price}</p>`;
    trendingList.appendChild(el);
  });
}

function applyFilters(){
  let list = [...products];
  const q = (search.value||'').toLowerCase();
  if(q){ list = list.filter(p=> p.name.toLowerCase().includes(q)); }
  const s = sort.value;
  if(s==='price-asc'){ list.sort((a,b)=>a.price-b.price); }
  if(s==='price-desc'){ list.sort((a,b)=>b.price-a.price); }
  if(s==='new'){ list.sort((a,b)=> (b.created||0)-(a.created||0)); }
  renderProducts(list);
}

if(search) search.oninput = applyFilters;
if(sort) sort.onchange = applyFilters;

renderProducts(products);
renderTrending();

// Payment modal
const modal = document.getElementById('paymentModal');
const productInfo = document.getElementById('productInfo');
const confirmPay = document.getElementById('confirmPay');
const closeModalBtn = document.getElementById('closeModal');
let current = null;

function openModal(p){
  current = p;
  productInfo.textContent = `${p.name} - UGX ${p.price}`;
  modal.style.display = 'flex';
}
if(closeModalBtn) closeModalBtn.onclick = ()=> modal.style.display='none';
if(confirmPay) confirmPay.onclick = ()=>{
  if(!current) return;
  const msg = `Hello, I have paid for ${current.name} (UGX ${current.price}).`;
  window.open(`https://wa.me/256700839725?text=${encodeURIComponent(msg)}`);
};

// Contact form (mailto fallback)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const [name, email, message] = contactForm.querySelectorAll('input, textarea');
    const subject = encodeURIComponent('Website enquiry');
    const body = encodeURIComponent(`Name: ${name.value}\nEmail: ${email.value}\n\n${message.value}`);
    window.location.href = `mailto:andrewkaggwa255@gmail.com?subject=${subject}&body=${body}`;
  });
}
