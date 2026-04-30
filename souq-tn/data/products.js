const products = [
  {
    id: 1,
    name: "Montre Intelligente Pro X9",
    nameAr: "ساعة ذكية",
    category: "electronique",
    price: 89.900,
    originalPrice: 149.900,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 234,
    badge: "Best Seller",
    description: "Montre connectée avec suivi santé, GPS intégré, résistance à l'eau IP68. Batterie longue durée 7 jours.",
    features: ["GPS intégré", "Résistance IP68", "Suivi santé 24/7", "Batterie 7 jours"],
    stock: 15,
    shippingDays: "5-8 jours"
  },
  {
    id: 2,
    name: "Écouteurs Sans Fil TWS",
    nameAr: "سماعات لاسلكية",
    category: "electronique",
    price: 39.900,
    originalPrice: 79.900,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 892,
    badge: "Promo",
    description: "Son HiFi, réduction de bruit active, autonomie 30h avec boîtier de charge.",
    features: ["ANC Active", "Autonomie 30h", "Bluetooth 5.3", "Charge rapide"],
    stock: 42,
    shippingDays: "5-8 jours"
  },
  {
    id: 3,
    name: "Lampe LED Bureau Flexible",
    nameAr: "مصباح مكتب",
    category: "maison",
    price: 24.900,
    originalPrice: 44.900,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop"
    ],
    rating: 4.3,
    reviews: 156,
    badge: null,
    description: "Lampe LED tactile avec 3 modes de couleur, chargeur USB intégré, bras flexible 360°.",
    features: ["3 modes couleur", "Chargeur USB", "Bras 360°", "Tactile"],
    stock: 28,
    shippingDays: "6-10 jours"
  },
  {
    id: 4,
    name: "Sac à Dos Anti-Vol USB",
    nameAr: "حقيبة ظهر",
    category: "mode",
    price: 69.900,
    originalPrice: 110.000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 445,
    badge: "Nouveau",
    description: "Sac anti-vol avec port USB de charge, compartiment laptop 15.6\", imperméable.",
    features: ["Anti-vol", "Port USB", "15.6\" laptop", "Imperméable"],
    stock: 20,
    shippingDays: "7-12 jours"
  },
  {
    id: 5,
    name: "Robot Aspirateur Intelligent",
    nameAr: "مكنسة روبوت",
    category: "maison",
    price: 229.000,
    originalPrice: 380.000,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 678,
    badge: "Top",
    description: "Navigation laser LiDAR, cartographie intelligente, contrôle via app. 2700Pa d'aspiration.",
    features: ["LiDAR Navigation", "App Control", "2700Pa", "Auto-recharge"],
    stock: 8,
    shippingDays: "8-14 jours"
  },
  {
    id: 6,
    name: "Lunettes de Soleil Polarisées",
    nameAr: "نظارات شمسية",
    category: "mode",
    price: 34.900,
    originalPrice: 59.900,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 321,
    badge: null,
    description: "Verres polarisés UV400, monture légère TR90, idéales pour conduite et plage.",
    features: ["UV400", "Polarisé", "TR90 Frame", "Unisexe"],
    stock: 35,
    shippingDays: "5-8 jours"
  },
  {
    id: 7,
    name: "Mini Projecteur Portable 4K",
    nameAr: "بروجكتور محمول",
    category: "electronique",
    price: 189.000,
    originalPrice: 320.000,
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 203,
    badge: "Promo",
    description: "Projecteur 4K portatif, Android intégré, WiFi, Bluetooth, jusqu'à 200 pouces.",
    features: ["4K UHD", "Android 9", "WiFi/BT", "200\" max"],
    stock: 12,
    shippingDays: "8-14 jours"
  },
  {
    id: 8,
    name: "Ensemble Cuisine Premium",
    nameAr: "أواني مطبخ",
    category: "maison",
    price: 149.900,
    originalPrice: 240.000,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 512,
    badge: "Best Seller",
    description: "Set 12 pièces inox 304, revêtement antiadhésif, compatible induction, lave-vaisselle.",
    features: ["Inox 304", "Antiadhésif", "Induction", "Lave-vaisselle"],
    stock: 18,
    shippingDays: "6-10 jours"
  },
  {
    id: 9,
    name: "Tapis de Yoga Épais 6mm",
    nameAr: "سجادة يوغا",
    category: "sport",
    price: 29.900,
    originalPrice: 55.000,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 789,
    badge: null,
    description: "Tapis NBR 6mm, antidérapant, avec sangle de transport, surface texturée.",
    features: ["6mm épais", "Antidérapant", "NBR écologique", "Sangle incluse"],
    stock: 50,
    shippingDays: "5-8 jours"
  },
  {
    id: 10,
    name: "Drone Caméra 4K FPV",
    nameAr: "طائرة مسيّرة",
    category: "electronique",
    price: 299.000,
    originalPrice: 499.000,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 156,
    badge: "Nouveau",
    description: "Drone pliable 4K, stabilisation 3 axes, autonomie 30min, portée 1km, GPS auto-retour.",
    features: ["Caméra 4K", "Gimbal 3-axes", "GPS Return", "30min vol"],
    stock: 7,
    shippingDays: "10-15 jours"
  },
  {
    id: 11,
    name: "Sneakers Running Ultra",
    nameAr: "حذاء رياضي",
    category: "sport",
    price: 79.900,
    originalPrice: 130.000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 934,
    badge: "Top",
    description: "Semelle responsive en mousse EVA, mesh respirant, supination renforcée.",
    features: ["Semelle EVA", "Mesh respirant", "Légères 280g", "Tailles 36-46"],
    stock: 30,
    shippingDays: "7-12 jours"
  },
  {
    id: 12,
    name: "Chargeur Solaire 20000mAh",
    nameAr: "شاحن شمسي",
    category: "electronique",
    price: 49.900,
    originalPrice: 89.900,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 267,
    badge: "Promo",
    description: "Batterie externe solaire 20000mAh, charge rapide 18W, 3 sorties USB, résistant eau.",
    features: ["20000mAh", "Solaire + USB", "18W rapide", "IPX4"],
    stock: 22,
    shippingDays: "6-10 jours"
  }
];

const categories = [
  { id: "all", name: "Tous", icon: "🛍️" },
  { id: "electronique", name: "Électronique", icon: "📱" },
  { id: "maison", name: "Maison", icon: "🏠" },
  { id: "mode", name: "Mode", icon: "👗" },
  { id: "sport", name: "Sport", icon: "⚽" }
];

module.exports = { products, categories };
