const express = require('express');
const path = require('path');
const { products, categories } = require('./data/products');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Homepage
app.get('/', (req, res) => {
  const featured = products.filter(p => p.badge);
  const bestSellers = products.filter(p => p.rating >= 4.5).slice(0, 6);
  res.render('index', { products, categories, featured, bestSellers, currentPage: 'home' });
});

// Shop page
app.get('/shop', (req, res) => {
  const { category, sort, search } = req.query;
  let filtered = [...products];

  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === 'popular') filtered.sort((a, b) => b.reviews - a.reviews);

  res.render('shop', { products: filtered, categories, category: category || 'all', sort: sort || '', search: search || '', currentPage: 'shop' });
});

// Product detail
app.get('/product/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.redirect('/shop');
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  res.render('product', { product, related, categories, currentPage: 'shop' });
});

// Cart page
app.get('/cart', (req, res) => {
  res.render('cart', { categories, currentPage: 'cart' });
});

// Checkout
app.get('/checkout', (req, res) => {
  const tunisiaGov = [
    "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
    "Bizerte", "Béja", "Jendouba", "Le Kef", "Siliana", "Sousse",
    "Monastir", "Mahdia", "Sfax", "Kairouan", "Kasserine", "Sidi Bouzid",
    "Gabès", "Medenine", "Tataouine", "Gafsa", "Tozeur", "Kebili"
  ];
  res.render('checkout', { categories, tunisiaGov, currentPage: 'checkout' });
});

// Order success
app.post('/order', (req, res) => {
  const orderId = 'SQ-' + Date.now().toString().slice(-6);
  res.render('success', { categories, orderId, currentPage: 'home' });
});

// Contact
app.get('/contact', (req, res) => {
  res.render('contact', { categories, currentPage: 'contact' });
});

// API endpoints
app.get('/api/products', (req, res) => res.json(products));
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  product ? res.json(product) : res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Souq.tn running at http://localhost:${PORT}`);
});
