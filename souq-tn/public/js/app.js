// Mobile menu
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// Quick view modal
async function quickView(productId) {
  const modal = document.getElementById('quickViewModal');
  const body = document.getElementById('modalBody');
  if (!modal || !body) return;

  body.innerHTML = '<div style="text-align:center;padding:2rem">Chargement...</div>';
  modal.classList.add('open');

  try {
    const res = await fetch(`/api/products/${productId}`);
    const p = await res.json();
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;align-items:start">
        <img src="${p.image}" alt="${p.name}" style="width:100%;border-radius:12px;aspect-ratio:1;object-fit:cover">
        <div>
          <span style="font-size:0.75rem;color:#E8192C;font-weight:700;text-transform:uppercase">${p.category}</span>
          <h2 style="font-family:Syne,sans-serif;font-size:1.3rem;font-weight:800;margin:0.5rem 0">${p.name}</h2>
          <div style="font-size:1.5rem;font-weight:800;color:#E8192C;margin-bottom:0.5rem">${p.price.toFixed(3)} DT</div>
          <p style="font-size:0.85rem;color:#6B7280;margin-bottom:1rem">${p.description}</p>
          <div style="margin-bottom:1rem">
            ${p.features.map(f => `<div style="font-size:0.82rem;color:#00A651;margin-bottom:0.25rem">✅ ${f}</div>`).join('')}
          </div>
          <button onclick="addToCart(${p.id}, '${p.name.replace(/'/g,"\\'")}', ${p.price}, '${p.image}'); closeModal();" 
            style="background:#E8192C;color:white;border:none;padding:0.8rem 1.5rem;border-radius:30px;font-weight:700;cursor:pointer;width:100%;font-size:0.95rem">
            🛒 Ajouter au Panier
          </button>
          <a href="/product/${p.id}" style="display:block;text-align:center;margin-top:0.8rem;color:#6B7280;font-size:0.85rem">
            Voir la fiche complète →
          </a>
        </div>
      </div>
    `;
  } catch (e) {
    body.innerHTML = '<p style="color:red">Erreur de chargement</p>';
  }
}

function closeModal() {
  const modal = document.getElementById('quickViewModal');
  if (modal) modal.classList.remove('open');
}

// Close on escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Animate cards on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(card);
  });
});
