# G-Log Premium E-Commerce Platform

A production-ready, premium e-commerce platform for luxury cars built with Next.js, React, and MongoDB.

## 🌟 Features

### Frontend
- **Modern UI/UX**: Tesla-level design with smooth animations using Framer Motion
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Theme switching with persistent storage
- **Premium Components**: Custom animations, skeleton loading, micro-interactions
- **Fast Performance**: Image optimization, code splitting, lazy loading

### Backend
- **Secure Authentication**: JWT-based auth system with role-based access
- **RESTful API**: Clean API routes with Service layer pattern
- **Database**: MongoDB with Mongoose for data persistence
- **Error Handling**: Global error handler with consistent responses

### Features
- 🛍️ Product catalog with advanced filtering and search
- 🛒 Persistent shopping cart with Zustand state management
- 💳 Checkout system with shipping information
- 👤 User authentication and profile management
- ⭐ Product reviews and ratings
- ❤️ Wishlist system
- 📊 Admin dashboard with order management
- 📈 Analytics and sales tracking
- 🔒 Secure payment gateway integration ready

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   cd /workspaces/G-Log/cars
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Edit .env.local
   MONGODB_URI=mongodb://localhost:27017/g-log
   JWT_SECRET=your-secret-key-change-in-production
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

4. **Seed sample data (optional)**
   ```bash
   npm run seed
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
cars/
├── app/
│   ├── api/                 # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── products/       # Product endpoints
│   │   ├── orders/         # Order endpoints
│   │   └── admin/          # Admin endpoints
│   ├── components/          # React components
│   │   ├── layout/         # Header, Footer
│   │   ├── sections/       # Hero, ProductGrid
│   │   ├── ui/            # Buttons, Cards, Skeleton
│   │   └── providers/     # Theme, ReactQuery
│   ├── (pages)/           # Page routes
│   │   ├── products/      # Products page
│   │   ├── cart/          # Shopping cart
│   │   ├── checkout/      # Checkout page
│   │   ├── auth/          # Login/Signup
│   │   ├── admin/         # Admin dashboard
│   │   ├── product/       # Product details
│   │   └── wishlist/      # Wishlist page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── lib/
│   ├── db/                # Database connection
│   ├── models/            # Mongoose models
│   └── utils/             # Utility functions
├── services/              # Service layer
├── stores/                # Zustand stores
├── types/                 # TypeScript types
└── scripts/               # Seed scripts
```

## 🎨 Tech Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **TanStack Query** - Data fetching
- **Zustand** - State management
- **Axios** - HTTP client

### Backend
- **Next.js API Routes** - Backend
- **MongoDB + Mongoose** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📚 API Documentation

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get products with filters
- `GET /api/products/[id]` - Get product details
- `GET /api/products/categories` - Get categories

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders

### Admin
- `GET /api/admin/stats` - Dashboard statistics

## 🔧 Configuration

### Environment Variables
```
MONGODB_URI=mongodb://localhost:27017/g-log
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🚢 Deployment

### Deployment Ready Features
- Production-optimized builds
- Image optimization with Next/Image
- API route security
- Environment configuration
- Error logging and monitoring ready

### Deploy to Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Deploy to Other Platforms
```bash
npm run build
npm run start
```

## 📝 Testing Credentials

**Admin Account:**
- Email: admin@glog.com
- Password: admin123

## 🎯 Future Enhancements

- [ ] Stripe/Flutterwave payment integration
- [ ] Email notifications
- [ ] Order tracking system
- [ ] Advanced analytics
- [ ] Social sharing features
- [ ] Product comparison tool
- [ ] User reviews and ratings
- [ ] Push notifications
- [ ] Mobile app version

## 💡 Best Practices Implemented

✅ Service layer pattern for business logic
✅ Separation of concerns (UI, API, Services)
✅ Type-safe TypeScript implementation
✅ Responsive and mobile-first design
✅ Error handling and validation
✅ Performance optimization
✅ Accessibility considerations
✅ Security best practices

## 🤝 Contributing

Contributions are welcome! Please follow the commit conventions and create feature branches.

## 📄 License

Commercial License - All rights reserved

## 📧 Support

For support and inquiries, please contact: support@glog.com

---

Built with ❤️ for automotive enthusiasts
