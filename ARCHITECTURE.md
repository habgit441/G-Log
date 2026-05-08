# G-Log Premium Platform - Architecture Documentation

## System Overview

G-Log is a production-ready e-commerce platform for luxury cars built with modern web technologies. The application follows a clean, scalable architecture with clear separation of concerns.

```
┌─────────────────────────────────────────┐
│        User Browser                     │
│  (React 19 + Framer Motion + Zustand)  │
└──────────────┬──────────────────────────┘
               │ HTTPS
               ▼
┌─────────────────────────────────────────┐
│      Next.js (App Router)               │
│  - API Routes                           │
│  - Server Components                    │
│  - Image Optimization                   │
└──────────────┬──────────────────────────┘
               │
      ┌────────┴────────┐
      ▼                 ▼
┌──────────────┐  ┌──────────────┐
│ Services     │  │ Middleware   │
│ Layer        │  │ & Auth       │
└──────────────┘  └──────────────┘
      │                 │
      └────────┬────────┘
               ▼
┌─────────────────────────────────────────┐
│    MongoDB Atlas (NoSQL Database)       │
│  - Users                                │
│  - Products                             │
│  - Orders                               │
│  - Reviews                              │
└─────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **React 19**: Latest React with modern hooks and features
- **Next.js 16 (App Router)**: Server-side rendering, API routes, image optimization
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **Zustand**: Lightweight state management (Cart, Auth, Theme)
- **TanStack Query**: Data fetching with automatic caching
- **Axios**: HTTP client for API calls

### Backend
- **Next.js API Routes**: Serverless backend functions
- **Mongoose**: MongoDB ODM with schema validation
- **JWT**: Token-based authentication
- **bcryptjs**: Secure password hashing

### Infrastructure
- **MongoDB Atlas**: Managed MongoDB service
- **Vercel/Heroku**: Application hosting
- **Tailwindcss PostCSS**: CSS transformation
- **TypeScript**: Type-safe development

## Project Structure

```
cars/
├── app/
│   ├── api/                          # Backend API
│   │   ├── auth/                     # Authentication endpoints
│   │   │   ├── signup/route.ts       # User registration
│   │   │   ├── login/route.ts        # User login
│   │   │   ├── logout/route.ts       # User logout
│   │   │   └── me/route.ts           # Get current user
│   │   ├── products/                 # Product endpoints
│   │   │   ├── route.ts              # List products
│   │   │   ├── [id]/route.ts         # Get product details
│   │   │   └── categories/route.ts   # Get categories
│   │   ├── orders/                   # Order endpoints
│   │   │   └── route.ts              # Create/get orders
│   │   └── admin/                    # Admin endpoints
│   │       └── stats/route.ts        # Dashboard statistics
│   │
│   ├── components/                   # React components
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Navigation bar
│   │   │   └── Footer.tsx            # Footer
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # Hero with parallax
│   │   │   ├── ProductCard.tsx       # Product display
│   │   │   └── ProductFilters.tsx    # Search & filter
│   │   ├── ui/
│   │   │   ├── Button.tsx            # Reusable button
│   │   │   ├── Card.tsx              # Card component
│   │   │   ├── Skeleton.tsx          # Loading skeleton
│   │   │   └── Toast.tsx             # Notifications
│   │   └── providers/
│   │       ├── ThemeProvider.tsx     # Dark mode setup
│   │       └── ReactQueryProvider.tsx # Data fetching setup
│   │
│   ├── (pages)/                      # Page routes
│   │   ├── products/page.tsx         # Products listing
│   │   ├── cart/page.tsx             # Shopping cart
│   │   ├── checkout/page.tsx         # Checkout
│   │   ├── auth/
│   │   │   ├── login/page.tsx        # Login page
│   │   │   └── signup/page.tsx       # Signup page
│   │   ├── product/[id]/page.tsx     # Product details
│   │   ├── wishlist/page.tsx         # Wishlist
│   │   └── admin/
│   │       ├── dashboard/page.tsx    # Admin dashboard
│   │       ├── products/page.tsx     # Manage products
│   │       └── orders/page.tsx       # Manage orders
│   │
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Home page
│   └── globals.css                   # Global styles
│
├── lib/
│   ├── db/
│   │   └── connect.ts                # MongoDB connection
│   ├── models/
│   │   ├── User.ts                   # User schema
│   │   ├── Product.ts                # Product schema
│   │   ├── Order.ts                  # Order schema
│   │   └── Wishlist.ts               # Wishlist schema
│   └── utils/
│       ├── jwt.ts                    # JWT utilities
│       ├── crypto.ts                 # Password hashing
│       ├── api.ts                    # API response helpers
│       └── helpers.ts                # General helpers
│
├── services/                         # Business logic
│   ├── authService.ts                # Auth operations
│   ├── productService.ts             # Product operations
│   └── orderService.ts               # Order operations
│
├── stores/                           # Zustand stores
│   ├── authStore.ts                  # Auth state
│   ├── cartStore.ts                  # Cart state
│   ├── themeStore.ts                 # Theme state
│   └── toastStore.ts                 # Toast notifications
│
├── types/
│   └── index.ts                      # TypeScript types
│
├── scripts/
│   ├── seed.ts                       # Database seeding
│   └── clear.ts                      # Clear database
│
├── middleware.ts                     # Auth middleware
├── next.config.ts                    # Next.js config
├── tailwind.config.ts                # Tailwind config
├── tsconfig.json                     # TypeScript config
└── package.json                      # Dependencies

```

## Data Flow

### Product Browsing
```
1. User navigates to /products
2. ProductsPage fetches products via React Query
3. Query calls /api/products with filters
4. API service calls productService.getAllProducts()
5. Database returns products matching criteria
6. Components render with Framer Motion animations
7. Images lazy load with Next/Image optimization
```

### Checkout Flow
```
1. User adds items to cart (stored in Zustand + localStorage)
2. User navigates to /checkout
3. User logs in (if not authenticated)
4. Auth store updates with JWT token
5. Checkout page requires authentication
6. User enters shipping information
7. Form submits to /api/orders
8. Order is created in database
9. Cart is cleared
10. User redirected to success page
```

### Authentication Flow
```
1. User submits login/signup form
2. Request goes to /api/auth/login or /api/auth/signup
3. Backend validates credentials/creates user
4. JWT token is generated
5. Token and user data returned to frontend
6. Zustand store updates with token and user
7. Token persisted to localStorage
8. Subsequent requests include Authorization header
9. API validates token before processing
```

## State Management

### Zustand Stores

**authStore** - User authentication state
```typescript
{
  token: string | null,
  user: User | null,
  setAuth: (token, user) => void,
  clearAuth: () => void,
  isAuthenticated: () => boolean,
  isAdmin: () => boolean
}
```

**cartStore** - Shopping cart state
```typescript
{
  items: CartItem[],
  total: number,
  itemCount: number,
  addItem: (productId, quantity, price) => void,
  removeItem: (productId) => void,
  updateQuantity: (productId, quantity) => void,
  clearCart: () => void
}
```

**themeStore** - Theme preferences
```typescript
{
  theme: 'light' | 'dark',
  toggleTheme: () => void,
  setTheme: (theme) => void
}
```

**toastStore** - Notifications
```typescript
{
  toasts: Toast[],
  addToast: (message, type, duration) => void,
  removeToast: (id) => void
}
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user profile

### Products
- `GET /api/products` - List products with filters
- `GET /api/products/[id]` - Get product details
- `GET /api/products/categories` - Get all categories

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders

### Admin
- `GET /api/admin/stats` - Get dashboard statistics

## Database Schema

### User
```
{
  _id: ObjectId
  email: String (unique)
  password: String (hashed)
  name: String
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}
```

### Product
```
{
  _id: ObjectId
  name: String
  description: String
  price: Number
  images: [String]
  category: String
  brand: String
  specifications: Object
  stock: Number
  rating: Number (0-5)
  reviews: [{
    userId: ObjectId
    userName: String
    rating: Number
    comment: String
    createdAt: Date
  }]
  createdAt: Date
  updatedAt: Date
}
```

### Order
```
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  items: [{
    productId: ObjectId
    productName: String
    quantity: Number
    price: Number
    image: String
  }]
  total: Number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'completed' | 'failed'
  shippingAddress: {
    fullName: String
    email: String
    phone: String
    street: String
    city: String
    state: String
    zipCode: String
    country: String
  }
  createdAt: Date
  updatedAt: Date
}
```

## Performance Features

### Frontend Optimization
- ✅ Image optimization with Next/Image
- ✅ Automatic code splitting
- ✅ Route-based lazy loading
- ✅ Bundle analysis ready
- ✅ CSS-in-JS with Tailwind
- ✅ Smooth animations with Framer Motion

### Backend Optimization
- ✅ Database indexing on frequently queried fields
- ✅ Query pagination (default 12 items)
- ✅ Response compression
- ✅ Connection pooling
- ✅ Caching headers

### Caching Strategy
- ✅ React Query automatic caching (5min stale time)
- ✅ Browser caching with proper headers
- ✅ localStorage for cart and theme
- ✅ Zustand persisted storage

## Security Features

### Authentication & Authorization
- ✅ Secure password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Protected routes and endpoints
- ✅ Role-based access control (user/admin)
- ✅ Token expiration
- ✅ Secure session management

### Data Protection
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (Mongoose)
- ✅ XSS protection built-in
- ✅ CORS configuration
- ✅ Rate limiting ready

### API Security
- ✅ Authorization headers validation
- ✅ Error message obfuscation
- ✅ Type checking with TypeScript
- ✅ Environment variable separation

## Testing Strategy

### Unit Tests
- Service layer logic
- Utility functions
- Store operations

### Integration Tests
- API endpoints
- Database operations
- Authentication flow

### E2E Tests
- User registration flow
- Product browsing
- Checkout process
- Admin operations

### Performance Tests
- Page load times
- API response times
- Bundle size analysis
- Core Web Vitals

## Monitoring & Analytics

### Application Monitoring
- Error tracking (Sentry ready)
- Performance monitoring
- User analytics
- API endpoint tracking
- Database query monitoring

### Health Checks
- Database connectivity
- API status
- Authentication service
- External service dependencies

## Future Enhancements

### Phase 1: Payment Integration
- [ ] Stripe integration
- [ ] Flutterwave integration
- [ ] Payment confirmation emails

### Phase 2: Advanced Features
- [ ] Product recommendations
- [ ] User reviews and ratings
- [ ] Order tracking
- [ ] Email notifications
- [ ] SMS notifications

### Phase 3: Scalability
- [ ] Redis caching layer
- [ ] Horizontal scaling
- [ ] Load balancing
- [ ] Microservices
- [ ] Event streaming

## Maintenance & Operations

### Code Quality
- TypeScript for type safety
- ESLint configuration
- Prettier for formatting
- Commit conventions

### Deployment
- Automated deployments via git
- Environment-specific configs
- Database migrations
- Rollback capabilities

### Documentation
- API documentation
- Component documentation
- Architecture guides
- Deployment guides
- Troubleshooting guides
