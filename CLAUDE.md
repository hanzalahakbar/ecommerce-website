# ERP-Based Ecommerce Website

## Project Overview
A modern, professional ERP-integrated ecommerce platform designed for B2B and B2C operations. The system combines traditional ecommerce functionality with enterprise resource planning features including inventory management, order processing, customer relationship management, and business analytics.

## Tech Stack

### Frontend
- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Charts**: Recharts (preferred) or Chart.js for analytics dashboards
- **State Management**: React Context API or Zustand for global state

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express-validator or Joi

## Project Structure

```
ecommerce-website/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── common/        # Buttons, inputs, modals, etc.
│   │   │   ├── layout/        # Header, Footer, Sidebar
│   │   │   └── features/      # Feature-specific components
│   │   ├── pages/             # Route pages
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # React Context providers
│   │   ├── services/          # API service functions
│   │   ├── utils/             # Helper functions
│   │   ├── assets/            # Images, icons, fonts
│   │   └── styles/            # Global styles, Tailwind config
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                    # Backend Express application
│   ├── src/
│   │   ├── controllers/       # Route handlers
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API route definitions
│   │   ├── middleware/        # Auth, validation, error handling
│   │   ├── services/          # Business logic
│   │   ├── utils/             # Helper functions
│   │   └── config/            # Environment and DB config
│   ├── app.js                 # Express app setup
│   └── server.js              # Entry point
├── CLAUDE.md
└── README.md
```

## Commands

### Frontend (client/)
```bash
npm run dev          # Start Vite dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend (server/)
```bash
npm run dev          # Start with nodemon
npm start            # Production start
npm test             # Run tests
```

## Coding Conventions

### General
- Use ES6+ syntax (arrow functions, destructuring, async/await)
- Prefer functional components with hooks over class components
- Use meaningful, descriptive variable and function names
- Keep functions small and focused on a single responsibility

### Frontend (React)
- Component files: PascalCase (e.g., `ProductCard.jsx`)
- Hooks: camelCase with `use` prefix (e.g., `useAuth.js`)
- Services: camelCase (e.g., `productService.js`)
- Use named exports for components
- Colocate component-specific styles when needed

### Backend (Express)
- Controllers: camelCase (e.g., `productController.js`)
- Models: PascalCase singular (e.g., `Product.js`)
- Routes: camelCase plural (e.g., `productRoutes.js`)
- Use async/await with try-catch for error handling
- Return consistent API response format

### API Response Format
```javascript
// Success
{ success: true, data: {...}, message: "Operation successful" }

// Error
{ success: false, error: "Error message", code: "ERROR_CODE" }

// Paginated
{ success: true, data: [...], pagination: { page, limit, total, pages } }
```

## Style Guidelines

### Design Principles
- **Modern**: Clean interfaces, ample whitespace, subtle shadows
- **Professional**: Consistent typography, corporate color palette
- **Industry-specific**: ERP-focused dashboards, data-dense tables, actionable metrics

### Tailwind CSS Patterns
```javascript
// Color palette (configure in tailwind.config.js)
colors: {
  primary: { 50-900 },      // Brand primary (blue recommended)
  secondary: { 50-900 },    // Accent color
  success: { 50-900 },      // Green for positive states
  warning: { 50-900 },      // Amber for warnings
  danger: { 50-900 },       // Red for errors/destructive
  neutral: { 50-900 },      // Gray scale for text/backgrounds
}
```

### Component Styling
- Use Tailwind utility classes directly in JSX
- Extract repeated patterns to custom components
- Maintain consistent spacing (4, 8, 16, 24, 32px scale)
- Use `rounded-lg` for cards, `rounded-md` for buttons
- Subtle shadows: `shadow-sm` for cards, `shadow-md` on hover

## ERP Module Guidelines

### Core Modules
1. **Dashboard**: KPIs, charts, recent activity, alerts
2. **Products**: Catalog, inventory, categories, variants
3. **Orders**: Order management, status tracking, fulfillment
4. **Customers**: CRM, customer profiles, purchase history
5. **Inventory**: Stock levels, warehouses, reorder points
6. **Reports**: Sales analytics, inventory reports, financial summaries
7. **Settings**: User management, roles, system configuration

### Database Schema Patterns
```javascript
// Common fields for all models
{
  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId,
  isActive: Boolean
}

// Soft delete pattern
{ isDeleted: Boolean, deletedAt: Date }
```

### Authentication Flow
1. User login with email/password
2. Server validates and returns JWT access token + refresh token
3. Access token stored in memory, refresh token in httpOnly cookie
4. Axios interceptor attaches token to requests
5. Token refresh handled automatically on 401 responses

## Security Considerations
- Sanitize all user inputs
- Use parameterized queries (Mongoose handles this)
- Implement rate limiting on auth endpoints
- Hash passwords with bcrypt (min 10 rounds)
- Validate JWT on all protected routes
- Use HTTPS in production
- Set secure CORS policies

## Performance Guidelines
- Implement pagination for all list endpoints (default: 20 items)
- Use MongoDB indexes on frequently queried fields
- Lazy load components and routes in React
- Optimize images before upload
- Cache static assets aggressively

## Error Handling
- Frontend: Use error boundaries for component errors
- Backend: Centralized error handling middleware
- Log errors with context (user, action, timestamp)
- Display user-friendly error messages
- Never expose stack traces in production
