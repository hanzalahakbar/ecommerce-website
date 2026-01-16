// Mock Categories
export const categories = [
  { id: '1', name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400', productCount: 8 },
  { id: '2', name: 'Clothing', slug: 'clothing', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400', productCount: 6 },
  { id: '3', name: 'Home & Garden', slug: 'home-garden', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400', productCount: 5 },
  { id: '4', name: 'Sports', slug: 'sports', image: 'https://images.unsplash.com/photo-1461896836934- voices?w=400', productCount: 4 },
  { id: '5', name: 'Accessories', slug: 'accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', productCount: 5 },
]

// Mock Products
export const products = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    sku: 'WBH-001',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
    shortDescription: 'Premium ANC wireless headphones with 30hr battery',
    price: 199.99,
    comparePrice: 249.99,
    category: { id: '1', name: 'Electronics', slug: 'electronics' },
    stock: 45,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', alt: 'Wireless Headphones' }
    ],
    tags: ['wireless', 'bluetooth', 'headphones', 'audio'],
    specifications: [
      { key: 'Battery Life', value: '30 hours' },
      { key: 'Connectivity', value: 'Bluetooth 5.0' },
      { key: 'Weight', value: '250g' }
    ],
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    sku: 'SWP-002',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and seamless smartphone integration. Water-resistant and built for active lifestyles.',
    shortDescription: 'Advanced smartwatch with health monitoring',
    price: 349.99,
    comparePrice: 399.99,
    category: { id: '1', name: 'Electronics', slug: 'electronics' },
    stock: 28,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', alt: 'Smart Watch' }
    ],
    tags: ['smartwatch', 'fitness', 'health'],
    specifications: [
      { key: 'Display', value: '1.4" AMOLED' },
      { key: 'Battery', value: '7 days' },
      { key: 'Water Resistance', value: '5ATM' }
    ],
    createdAt: '2024-01-14T09:00:00Z'
  },
  {
    id: '3',
    name: 'Premium Cotton T-Shirt',
    sku: 'PCT-003',
    description: 'Ultra-soft 100% organic cotton t-shirt with a relaxed fit. Available in multiple colors. Sustainably sourced and ethically manufactured.',
    shortDescription: '100% organic cotton, relaxed fit',
    price: 29.99,
    comparePrice: null,
    category: { id: '2', name: 'Clothing', slug: 'clothing' },
    stock: 150,
    lowStockThreshold: 20,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', alt: 'Cotton T-Shirt' }
    ],
    tags: ['cotton', 't-shirt', 'organic'],
    specifications: [
      { key: 'Material', value: '100% Organic Cotton' },
      { key: 'Fit', value: 'Relaxed' },
      { key: 'Care', value: 'Machine Washable' }
    ],
    createdAt: '2024-01-13T08:00:00Z'
  },
  {
    id: '4',
    name: 'Ergonomic Office Chair',
    sku: 'EOC-004',
    description: 'Professional ergonomic office chair with lumbar support, adjustable armrests, and breathable mesh back. Designed for all-day comfort.',
    shortDescription: 'Ergonomic chair with lumbar support',
    price: 449.99,
    comparePrice: 549.99,
    category: { id: '3', name: 'Home & Garden', slug: 'home-garden' },
    stock: 12,
    lowStockThreshold: 5,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600', alt: 'Office Chair' }
    ],
    tags: ['office', 'chair', 'ergonomic'],
    specifications: [
      { key: 'Max Weight', value: '300 lbs' },
      { key: 'Material', value: 'Mesh & Foam' },
      { key: 'Adjustments', value: '4D Armrests' }
    ],
    createdAt: '2024-01-12T07:00:00Z'
  },
  {
    id: '5',
    name: 'Running Shoes Ultra',
    sku: 'RSU-005',
    description: 'Lightweight running shoes with responsive cushioning and excellent traction. Engineered for performance and comfort on any terrain.',
    shortDescription: 'Lightweight with responsive cushioning',
    price: 129.99,
    comparePrice: 159.99,
    category: { id: '4', name: 'Sports', slug: 'sports' },
    stock: 65,
    lowStockThreshold: 15,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', alt: 'Running Shoes' }
    ],
    tags: ['running', 'shoes', 'sports'],
    specifications: [
      { key: 'Weight', value: '280g' },
      { key: 'Drop', value: '8mm' },
      { key: 'Sole', value: 'Rubber' }
    ],
    createdAt: '2024-01-11T06:00:00Z'
  },
  {
    id: '6',
    name: 'Leather Wallet Classic',
    sku: 'LWC-006',
    description: 'Handcrafted genuine leather wallet with RFID blocking technology. Features multiple card slots and a slim profile design.',
    shortDescription: 'Genuine leather with RFID blocking',
    price: 59.99,
    comparePrice: null,
    category: { id: '5', name: 'Accessories', slug: 'accessories' },
    stock: 88,
    lowStockThreshold: 20,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600', alt: 'Leather Wallet' }
    ],
    tags: ['leather', 'wallet', 'rfid'],
    specifications: [
      { key: 'Material', value: 'Genuine Leather' },
      { key: 'Card Slots', value: '8' },
      { key: 'RFID', value: 'Blocking' }
    ],
    createdAt: '2024-01-10T05:00:00Z'
  },
  {
    id: '7',
    name: '4K Ultra HD Monitor',
    sku: 'UHD-007',
    description: '32-inch 4K UHD monitor with HDR support, 144Hz refresh rate, and 1ms response time. Perfect for gaming and creative work.',
    shortDescription: '32" 4K HDR 144Hz gaming monitor',
    price: 599.99,
    comparePrice: 749.99,
    category: { id: '1', name: 'Electronics', slug: 'electronics' },
    stock: 8,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600', alt: '4K Monitor' }
    ],
    tags: ['monitor', '4k', 'gaming'],
    specifications: [
      { key: 'Resolution', value: '3840x2160' },
      { key: 'Refresh Rate', value: '144Hz' },
      { key: 'Panel', value: 'IPS' }
    ],
    createdAt: '2024-01-09T04:00:00Z'
  },
  {
    id: '8',
    name: 'Yoga Mat Premium',
    sku: 'YMP-008',
    description: 'Extra thick eco-friendly yoga mat with non-slip surface. Perfect for yoga, pilates, and floor exercises.',
    shortDescription: 'Extra thick eco-friendly yoga mat',
    price: 49.99,
    comparePrice: null,
    category: { id: '4', name: 'Sports', slug: 'sports' },
    stock: 120,
    lowStockThreshold: 25,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600', alt: 'Yoga Mat' }
    ],
    tags: ['yoga', 'fitness', 'mat'],
    specifications: [
      { key: 'Thickness', value: '6mm' },
      { key: 'Material', value: 'TPE Eco-Friendly' },
      { key: 'Size', value: '72" x 24"' }
    ],
    createdAt: '2024-01-08T03:00:00Z'
  },
  {
    id: '9',
    name: 'Denim Jacket Classic',
    sku: 'DJC-009',
    description: 'Classic denim jacket with a modern fit. Features premium selvedge denim and vintage-inspired wash.',
    shortDescription: 'Classic fit premium selvedge denim',
    price: 89.99,
    comparePrice: 119.99,
    category: { id: '2', name: 'Clothing', slug: 'clothing' },
    stock: 35,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600', alt: 'Denim Jacket' }
    ],
    tags: ['denim', 'jacket', 'classic'],
    specifications: [
      { key: 'Material', value: '100% Cotton Denim' },
      { key: 'Fit', value: 'Regular' },
      { key: 'Wash', value: 'Medium Vintage' }
    ],
    createdAt: '2024-01-07T02:00:00Z'
  },
  {
    id: '10',
    name: 'Mechanical Keyboard RGB',
    sku: 'MKR-010',
    description: 'Premium mechanical keyboard with RGB backlighting, hot-swappable switches, and programmable macros. Built for gamers and typists.',
    shortDescription: 'RGB mechanical with hot-swap switches',
    price: 149.99,
    comparePrice: 179.99,
    category: { id: '1', name: 'Electronics', slug: 'electronics' },
    stock: 42,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600', alt: 'Mechanical Keyboard' }
    ],
    tags: ['keyboard', 'mechanical', 'rgb', 'gaming'],
    specifications: [
      { key: 'Switches', value: 'Hot-Swappable' },
      { key: 'Layout', value: 'Full Size (104 keys)' },
      { key: 'Connectivity', value: 'USB-C' }
    ],
    createdAt: '2024-01-06T01:00:00Z'
  },
  {
    id: '11',
    name: 'Ceramic Plant Pot Set',
    sku: 'CPP-011',
    description: 'Set of 3 minimalist ceramic plant pots with drainage holes and bamboo trays. Perfect for indoor plants.',
    shortDescription: 'Set of 3 with bamboo trays',
    price: 39.99,
    comparePrice: null,
    category: { id: '3', name: 'Home & Garden', slug: 'home-garden' },
    stock: 75,
    lowStockThreshold: 15,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600', alt: 'Plant Pots' }
    ],
    tags: ['plants', 'pots', 'home decor'],
    specifications: [
      { key: 'Material', value: 'Ceramic' },
      { key: 'Sizes', value: '4", 5", 6"' },
      { key: 'Includes', value: 'Bamboo Trays' }
    ],
    createdAt: '2024-01-05T00:00:00Z'
  },
  {
    id: '12',
    name: 'Sunglasses Aviator Pro',
    sku: 'SAP-012',
    description: 'Premium polarized aviator sunglasses with UV400 protection. Lightweight titanium frame with scratch-resistant lenses.',
    shortDescription: 'Polarized UV400 titanium frame',
    price: 129.99,
    comparePrice: 159.99,
    category: { id: '5', name: 'Accessories', slug: 'accessories' },
    stock: 3,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600', alt: 'Aviator Sunglasses' }
    ],
    tags: ['sunglasses', 'aviator', 'uv protection'],
    specifications: [
      { key: 'Frame', value: 'Titanium' },
      { key: 'Lenses', value: 'Polarized' },
      { key: 'UV Protection', value: 'UV400' }
    ],
    createdAt: '2024-01-04T23:00:00Z'
  },
  {
    id: '13',
    name: 'Wireless Charging Pad',
    sku: 'WCP-013',
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    shortDescription: '15W fast wireless charger',
    price: 34.99,
    comparePrice: 44.99,
    category: { id: '1', name: 'Electronics', slug: 'electronics' },
    stock: 0,
    lowStockThreshold: 20,
    status: 'out_of_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600', alt: 'Wireless Charger' }
    ],
    tags: ['charger', 'wireless', 'qi'],
    specifications: [
      { key: 'Power', value: '15W Max' },
      { key: 'Compatibility', value: 'Qi-enabled devices' },
      { key: 'Input', value: 'USB-C' }
    ],
    createdAt: '2024-01-03T22:00:00Z'
  },
  {
    id: '14',
    name: 'Fitness Resistance Bands Set',
    sku: 'FRB-014',
    description: 'Complete set of 5 resistance bands with different tension levels. Includes door anchor, handles, and ankle straps.',
    shortDescription: '5 bands with accessories',
    price: 24.99,
    comparePrice: null,
    category: { id: '4', name: 'Sports', slug: 'sports' },
    stock: 200,
    lowStockThreshold: 30,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600', alt: 'Resistance Bands' }
    ],
    tags: ['fitness', 'resistance', 'workout'],
    specifications: [
      { key: 'Bands', value: '5 Levels' },
      { key: 'Material', value: 'Natural Latex' },
      { key: 'Includes', value: 'Full Accessory Kit' }
    ],
    createdAt: '2024-01-02T21:00:00Z'
  },
  {
    id: '15',
    name: 'Linen Blend Shirt',
    sku: 'LBS-015',
    description: 'Breathable linen-cotton blend shirt perfect for warm weather. Relaxed fit with mother of pearl buttons.',
    shortDescription: 'Breathable linen-cotton blend',
    price: 69.99,
    comparePrice: 89.99,
    category: { id: '2', name: 'Clothing', slug: 'clothing' },
    stock: 55,
    lowStockThreshold: 10,
    status: 'in_stock',
    featured: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600', alt: 'Linen Shirt' }
    ],
    tags: ['linen', 'shirt', 'summer'],
    specifications: [
      { key: 'Material', value: '55% Linen, 45% Cotton' },
      { key: 'Fit', value: 'Relaxed' },
      { key: 'Buttons', value: 'Mother of Pearl' }
    ],
    createdAt: '2024-01-01T20:00:00Z'
  }
]

// Mock Users
export const users = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@erp.com',
    role: 'admin',
    phone: '+1 (555) 123-4567',
    address: { street: '123 Admin St', city: 'New York', state: 'NY', zipCode: '10001', country: 'USA' },
    createdAt: '2024-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john@example.com',
    role: 'customer',
    phone: '+1 (555) 234-5678',
    address: { street: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA' },
    createdAt: '2024-01-05T10:00:00Z',
    isActive: true,
    totalOrders: 5,
    totalSpent: 847.95
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'customer',
    phone: '+1 (555) 345-6789',
    address: { street: '789 Pine Rd', city: 'Chicago', state: 'IL', zipCode: '60601', country: 'USA' },
    createdAt: '2024-01-08T14:30:00Z',
    isActive: true,
    totalOrders: 3,
    totalSpent: 523.47
  },
  {
    id: '4',
    name: 'Mike Wilson',
    email: 'mike@example.com',
    role: 'customer',
    phone: '+1 (555) 456-7890',
    address: { street: '321 Elm Blvd', city: 'Houston', state: 'TX', zipCode: '77001', country: 'USA' },
    createdAt: '2024-01-10T09:15:00Z',
    isActive: true,
    totalOrders: 8,
    totalSpent: 1249.92
  },
  {
    id: '5',
    name: 'Emily Davis',
    email: 'emily@example.com',
    role: 'customer',
    phone: '+1 (555) 567-8901',
    address: { street: '654 Maple Dr', city: 'Phoenix', state: 'AZ', zipCode: '85001', country: 'USA' },
    createdAt: '2024-01-12T16:45:00Z',
    isActive: true,
    totalOrders: 2,
    totalSpent: 279.98
  }
]

// Mock Orders
export const orders = [
  {
    id: '1',
    orderNumber: 'ORD-000001',
    user: { id: '2', name: 'John Smith', email: 'john@example.com' },
    items: [
      { product: products[0], name: 'Wireless Bluetooth Headphones', sku: 'WBH-001', price: 199.99, quantity: 1, image: products[0].images[0].url },
      { product: products[5], name: 'Leather Wallet Classic', sku: 'LWC-006', price: 59.99, quantity: 2, image: products[5].images[0].url }
    ],
    subtotal: 319.97,
    tax: 32.00,
    shippingCost: 0,
    totalAmount: 351.97,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    shippingAddress: { fullName: 'John Smith', phone: '+1 (555) 234-5678', street: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA' },
    createdAt: '2024-01-10T10:30:00Z',
    statusHistory: [
      { status: 'pending', date: '2024-01-10T10:30:00Z' },
      { status: 'confirmed', date: '2024-01-10T11:00:00Z' },
      { status: 'shipped', date: '2024-01-11T09:00:00Z' },
      { status: 'delivered', date: '2024-01-13T14:00:00Z' }
    ]
  },
  {
    id: '2',
    orderNumber: 'ORD-000002',
    user: { id: '3', name: 'Sarah Johnson', email: 'sarah@example.com' },
    items: [
      { product: products[1], name: 'Smart Watch Pro', sku: 'SWP-002', price: 349.99, quantity: 1, image: products[1].images[0].url }
    ],
    subtotal: 349.99,
    tax: 35.00,
    shippingCost: 0,
    totalAmount: 384.99,
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    shippingAddress: { fullName: 'Sarah Johnson', phone: '+1 (555) 345-6789', street: '789 Pine Rd', city: 'Chicago', state: 'IL', zipCode: '60601', country: 'USA' },
    createdAt: '2024-01-12T15:45:00Z',
    statusHistory: [
      { status: 'pending', date: '2024-01-12T15:45:00Z' },
      { status: 'confirmed', date: '2024-01-12T16:30:00Z' },
      { status: 'shipped', date: '2024-01-13T10:00:00Z' }
    ]
  },
  {
    id: '3',
    orderNumber: 'ORD-000003',
    user: { id: '4', name: 'Mike Wilson', email: 'mike@example.com' },
    items: [
      { product: products[3], name: 'Ergonomic Office Chair', sku: 'EOC-004', price: 449.99, quantity: 1, image: products[3].images[0].url },
      { product: products[9], name: 'Mechanical Keyboard RGB', sku: 'MKR-010', price: 149.99, quantity: 1, image: products[9].images[0].url }
    ],
    subtotal: 599.98,
    tax: 60.00,
    shippingCost: 0,
    totalAmount: 659.98,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'paypal',
    shippingAddress: { fullName: 'Mike Wilson', phone: '+1 (555) 456-7890', street: '321 Elm Blvd', city: 'Houston', state: 'TX', zipCode: '77001', country: 'USA' },
    createdAt: '2024-01-14T09:20:00Z',
    statusHistory: [
      { status: 'pending', date: '2024-01-14T09:20:00Z' },
      { status: 'confirmed', date: '2024-01-14T10:00:00Z' }
    ]
  },
  {
    id: '4',
    orderNumber: 'ORD-000004',
    user: { id: '5', name: 'Emily Davis', email: 'emily@example.com' },
    items: [
      { product: products[4], name: 'Running Shoes Ultra', sku: 'RSU-005', price: 129.99, quantity: 1, image: products[4].images[0].url },
      { product: products[7], name: 'Yoga Mat Premium', sku: 'YMP-008', price: 49.99, quantity: 1, image: products[7].images[0].url }
    ],
    subtotal: 179.98,
    tax: 18.00,
    shippingCost: 0,
    totalAmount: 197.98,
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'cod',
    shippingAddress: { fullName: 'Emily Davis', phone: '+1 (555) 567-8901', street: '654 Maple Dr', city: 'Phoenix', state: 'AZ', zipCode: '85001', country: 'USA' },
    createdAt: '2024-01-15T08:00:00Z',
    statusHistory: [
      { status: 'pending', date: '2024-01-15T08:00:00Z' }
    ]
  },
  {
    id: '5',
    orderNumber: 'ORD-000005',
    user: { id: '2', name: 'John Smith', email: 'john@example.com' },
    items: [
      { product: products[6], name: '4K Ultra HD Monitor', sku: 'UHD-007', price: 599.99, quantity: 1, image: products[6].images[0].url }
    ],
    subtotal: 599.99,
    tax: 60.00,
    shippingCost: 0,
    totalAmount: 659.99,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'card',
    shippingAddress: { fullName: 'John Smith', phone: '+1 (555) 234-5678', street: '456 Oak Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA' },
    createdAt: '2024-01-14T14:30:00Z',
    statusHistory: [
      { status: 'pending', date: '2024-01-14T14:30:00Z' },
      { status: 'confirmed', date: '2024-01-14T15:00:00Z' },
      { status: 'processing', date: '2024-01-15T09:00:00Z' }
    ]
  }
]

// Dashboard Stats
export const dashboardStats = {
  totalSales: 45678.90,
  totalOrders: 156,
  totalRevenue: 52341.25,
  lowStockItems: 4,
  salesGrowth: 12.5,
  ordersGrowth: 8.3,
  revenueGrowth: 15.2
}

// Sales data for charts
export const salesData = [
  { date: '2024-01-09', sales: 2450, orders: 12 },
  { date: '2024-01-10', sales: 3200, orders: 18 },
  { date: '2024-01-11', sales: 2890, orders: 15 },
  { date: '2024-01-12', sales: 4100, orders: 22 },
  { date: '2024-01-13', sales: 3750, orders: 19 },
  { date: '2024-01-14', sales: 5200, orders: 28 },
  { date: '2024-01-15', sales: 4800, orders: 25 }
]

// Top selling products
export const topProducts = [
  { id: '1', name: 'Wireless Bluetooth Headphones', sales: 45, revenue: 8999.55 },
  { id: '2', name: 'Smart Watch Pro', sales: 38, revenue: 13299.62 },
  { id: '10', name: 'Mechanical Keyboard RGB', sales: 32, revenue: 4799.68 },
  { id: '4', name: 'Ergonomic Office Chair', sales: 28, revenue: 12599.72 },
  { id: '5', name: 'Running Shoes Ultra', sales: 24, revenue: 3119.76 }
]

// Revenue by category
export const revenueByCategory = [
  { category: 'Electronics', revenue: 28500, percentage: 45 },
  { category: 'Clothing', revenue: 12400, percentage: 19 },
  { category: 'Home & Garden', revenue: 9800, percentage: 15 },
  { category: 'Sports', revenue: 8200, percentage: 13 },
  { category: 'Accessories', revenue: 5100, percentage: 8 }
]
