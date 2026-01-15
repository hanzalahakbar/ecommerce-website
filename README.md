# ERP-Based E-Commerce Platform

A modern, full-featured ERP-integrated e-commerce web application built with React.js. This platform combines a professional admin dashboard with a clean customer storefront.

![React](https://img.shields.io/badge/React-18.2-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan)

## Features

### Admin Dashboard (ERP)
- **Dashboard** - KPIs, sales analytics, recent orders, low stock alerts
- **Product Management** - Full CRUD operations, image upload, categories
- **Inventory Management** - Real-time stock tracking, low stock alerts, bulk updates
- **Order Management** - Order workflow (Pending → Confirmed → Shipped → Delivered)
- **Customer Management** - Customer list, order history, spending analytics
- **Analytics** - Revenue charts, best-selling products, category performance

### Customer Storefront
- **Home Page** - Hero section, featured products, category highlights
- **Shop** - Product grid with filters (category, price, search), pagination
- **Product Details** - Image gallery, specifications, related products
- **Shopping Cart** - Add/remove items, quantity updates, cart summary
- **Checkout** - Shipping form, payment method selection, order confirmation
- **Order History** - Order tracking, status updates, order details

### Technical Features
- Role-based authentication (Admin/Customer)
- Responsive design (mobile, tablet, desktop)
- Modern UI with Tailwind CSS
- Charts with Recharts
- Toast notifications
- URL-based filtering and pagination

## Tech Stack

- **Frontend Framework**: React.js 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: React Icons
- **Notifications**: React Hot Toast
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-website
   ```

2. **Install dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Demo Accounts

### Admin Account
- **Email**: `admin@erp.com`
- **Password**: Any password works (demo mode)
- **Access**: Full ERP dashboard

### Customer Accounts
- **Email**: `john@example.com` or `sarah@example.com`
- **Password**: Any password works (demo mode)
- **Access**: Customer storefront features

## Project Structure

```
ecommerce-website/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Reusable UI components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Table.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Select.jsx
│   │   │   │   ├── Pagination.jsx
│   │   │   │   └── Loader.jsx
│   │   │   ├── layout/          # Layout components
│   │   │   │   ├── AdminLayout.jsx
│   │   │   │   ├── CustomerLayout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   └── features/        # Feature components
│   │   │       ├── ProductCard.jsx
│   │   │       ├── CartItem.jsx
│   │   │       ├── StatsCard.jsx
│   │   │       └── Charts.jsx
│   │   ├── pages/
│   │   │   ├── admin/           # Admin ERP pages
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Products.jsx
│   │   │   │   ├── Inventory.jsx
│   │   │   │   ├── Orders.jsx
│   │   │   │   ├── Customers.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   ├── customer/        # Customer pages
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Shop.jsx
│   │   │   │   ├── ProductDetail.jsx
│   │   │   │   ├── Cart.jsx
│   │   │   │   ├── Checkout.jsx
│   │   │   │   └── OrderHistory.jsx
│   │   │   └── auth/            # Authentication pages
│   │   │       ├── Login.jsx
│   │   │       └── Register.jsx
│   │   ├── context/             # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── data/                # Mock data
│   │   │   └── mockData.js
│   │   ├── utils/               # Utility functions
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── .claude/                     # Claude Code skills
│   └── skills/
├── CLAUDE.md                    # Project guidelines
└── README.md
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Key Routes

### Customer Routes
| Route | Description |
|-------|-------------|
| `/` | Home page with featured products |
| `/shop` | Product listing with filters |
| `/products/:id` | Product detail page |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (requires login) |
| `/orders` | Order history (requires login) |
| `/login` | Customer/Admin login |
| `/register` | Customer registration |

### Admin Routes
| Route | Description |
|-------|-------------|
| `/admin/dashboard` | KPIs and overview |
| `/admin/products` | Product management |
| `/admin/inventory` | Stock management |
| `/admin/orders` | Order management |
| `/admin/customers` | Customer management |
| `/admin/analytics` | Business analytics |

## Design System

### Colors
- **Primary**: Blue (#3b82f6)
- **Secondary**: Slate gray
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

### Components
All components follow a consistent design pattern with:
- Proper focus states for accessibility
- Hover and active states
- Loading states where applicable
- Error handling and validation

## Mock Data

The application includes comprehensive mock data:
- 15+ products across 5 categories
- 5 sample orders with different statuses
- 5 users (1 admin, 4 customers)
- Sales and analytics data for charts

## Future Enhancements

To make this production-ready, you would need to:
1. Connect to a backend API (Node.js/Express)
2. Set up MongoDB database
3. Implement real authentication with JWT
4. Add payment gateway integration
5. Set up image upload service
6. Add email notifications
7. Implement real-time inventory updates

## License

MIT License - feel free to use this project for learning or as a starting point for your own e-commerce platform.

---

Built with React.js and Tailwind CSS
