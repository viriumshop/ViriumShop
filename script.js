// VIRIUM basic showcase logic
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

const state = {
  products: [],
  cart: [] // demo only (count shows adds)
};

const updateCartCount = () => { $('#cartCount').textContent = state.cart.reduce((s,i)=>s+i.qty,0); };

function money(n){ return `$${n.toFixed(2)}`; }

async function loadProducts(){
  const res = await fetch('assets/data/products.json');
  state.products = await res.json();
  renderGrid(state.products.slice(0,9));
}

function renderGrid(list){
  const grid = $('#productGrid');
  grid.innerHTML = '';
  list.forEach(p => {
    const el = document.createElement('article');
    el.className = 'card';
    const hoverAttr = p.backImage ? `data-hover="${p.backImage}"` : '';
    el.innerHTML = `
      <img class="card__img" src="${p.image}" alt="${p.title} in ${p.color}" ${hoverAttr}>
      <div class="card__body">
        <strong>${p.title}</strong>
        <span class="muted">${p.color} • ${p.category}</span>
        <span class="price">${money(p.price)}</span>
        <div class="options">
          ${p.sizes.map(s=>`<span class="pill">${s}</span>`).join('')}
        </div>
      </div>
      <div class="card__actions">
        <a href="#" class="btn btn--primary" data-id="${p.id}" data-action="quick">Quick View</a>
      </div>
    `;
    grid.appendChild(el);
  });
}

function openModal(product){
  const dlg = $('#productModal');
  const inner = $('#modalInner');
  inner.innerHTML = `
    <img src="${product.image}" alt="${product.title}" style="width:100%; border-radius:.7rem; border:1px solid #1f1f26">
    <div>
      <h3 style="margin-top:0">${product.title}</h3>
      <p class="muted">${product.color} • ${product.category}</p>
      <p class="price" style="margin:.4rem 0 1rem">${money(product.price)}</p>
      ${product.backImage ? `<details><summary>Show Back Design</summary><img src="${product.backImage}" alt="Back of ${product.title}" style="width:100%;margin-top:.6rem;border-radius:.7rem;border:1px solid #1f1f26"></details>` : ''}
      <div class="options" style="margin-top:.6rem">
        ${product.sizes.map(s=>`<span class="pill">${s}</span>`).join('')}
      </div>
    </div>
  `;
  dlg.showModal();
}

document.addEventListener('click', (e)=>{
  const a = e.target.closest('a,button');
  if(!a) return;
  const action = a.dataset.action;
  if(!action) return;
  e.preventDefault();
  const id = Number(a.dataset.id);
  const p = state.products.find(p=>p.id===id);
  if(action==='quick'){ openModal(p); }
});

$('#modalClose').addEventListener('click', ()=> $('#productModal').close());
$('#navToggle').addEventListener('click', ()=>{
  const menu = $('#navMenu');
  const expanded = $('#navToggle').getAttribute('aria-expanded') === 'true';
  $('#navToggle').setAttribute('aria-expanded', !expanded);
  menu.classList.toggle('open');
});
$('#viewAll').addEventListener('click', (e)=>{ e.preventDefault(); renderGrid(state.products); });

loadProducts();
