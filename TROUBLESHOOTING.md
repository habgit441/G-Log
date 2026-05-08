# Troubleshooting Guide

## Common Issues & Solutions

### Development Issues

#### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
npm run dev -- -p 3001
```

#### MongoDB Connection Fails
**Error**: `MongooseError: Cannot connect to MongoDB`

**Solutions**:
1. **Check MongoDB URI**
   ```bash
   # Verify in .env.local
   cat .env.local | grep MONGODB_URI
   ```

2. **Verify MongoDB is running**
   ```bash
   # If local MongoDB
   brew services start mongodb-community
   # Or check MongoDB Atlas status
   ```

3. **Check connection string format**
   ```
   ✅ Correct: mongodb+srv://user:pass@cluster.mongodb.net/database
   ✅ Correct: mongodb://localhost:27017/database
   ❌ Wrong: mongodb://user:pass@@cluster.mongodb.net
   ```

4. **Whitelist IP in MongoDB Atlas**
   - Go to MongoDB Atlas → Security → Network Access
   - Add your IP address or 0.0.0.0/0 for development

5. **Reset connection**
   ```bash
   # Clear cached connection
   rm -rf node_modules/.cache
   npm run dev
   ```

#### TypeScript Errors

**Error**: `Type error: Cannot find module`

**Solutions**:
1. **Check tsconfig.json paths**
   ```json
   {
     "compilerOptions": {
       "baseUrl": ".",
       "paths": {
         "@/*": ["./*"]
       }
     }
   }
   ```

2. **Rebuild TypeScript**
   ```bash
   npx tsc --noEmit
   ```

3. **Clear TypeScript cache**
   ```bash
   rm -rf .next
   npm run build
   ```

#### Build Errors

**Error**: `Module not found or cannot resolve`

**Solutions**:
```bash
# Clear everything
rm -rf node_modules package-lock.json .next

# Reinstall
npm install

# Rebuild
npm run build
```

### Authentication Issues

#### Login/Signup Page Shows Nothing
**Possible Cause**: Zustand hydration mismatch

**Solution**:
```typescript
// Add mounted check in login/signup pages
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) return null
```

#### Auth Token Not Persisting
**Possible Cause**: Zustand persist middleware not initialized

**Solutions**:
1. Check `stores/authStore.ts` has persist middleware
2. Verify localStorage is enabled in browser
3. Check browser DevTools → Application → localStorage → auth-storage

#### Hydration Mismatch Errors
**Error**: `Hydration failed because the initial UI does not match`

**Solutions**:
```typescript
// Fix 1: Use mounted state
const [mounted, setMounted] = useState(false)
useEffect(() => setMounted(true), [])
if (!mounted) return null

// Fix 2: Suppress hydration on specific component
<div suppressHydrationWarning>{clientContent}</div>

// Fix 3: Use ClientOnly wrapper
'use client'
import dynamic from 'next/dynamic'
const Component = dynamic(() => import('@/components/Component'), {
  ssr: false
})
```

### Cart & State Management

#### Cart Items Don't Persist After Reload
**Possible Cause**: localStorage disabled or Zustand persist not working

**Solutions**:
1. Check browser localStorage is enabled
2. Verify `stores/cartStore.ts` has persist middleware
3. Check in DevTools → Application → localStorage → 'cart-storage' exists

4. **Manual fix**:
   ```typescript
   // Subscribe to cart changes
   import { useCartStore } from '@/stores/cartStore'
   
   useEffect(() => {
     const unsubscribe = useCartStore.subscribe(
       (state) => state.items,
       (items) => {
         localStorage.setItem('cart-storage', JSON.stringify({ state: { items } }))
       }
     )
     return unsubscribe
   }, [])
   ```

#### Cart Total Calculation Wrong
**Check**:
1. Verify `cartStore.ts` calculates correctly
2. Check product prices in database
3. Ensure no duplicate items

**Debug**:
```typescript
// Log cart state
useEffect(() => {
  console.log('Cart items:', useCartStore.getState().items)
  console.log('Cart total:', useCartStore.getState().total)
}, [])
```

### API & Backend Issues

#### API Endpoints Return 404
**Possible Cause**: Incorrect route file location

**Solutions**:
1. **Check route structure**
   ```
   ✅ Correct: app/api/products/route.ts → GET /api/products
   ✅ Correct: app/api/products/[id]/route.ts → GET /api/products/1
   ❌ Wrong: app/api/productsRoute.ts
   ```

2. **Verify export names**
   ```typescript
   // Correct
   export async function GET(request: Request) { }
   export async function POST(request: Request) { }
   
   // Wrong - won't work
   export const getProducts = async () => { }
   ```

#### 401 Unauthorized Errors
**Possible Cause**: Missing or invalid auth token

**Solutions**:
1. **Check token in request**
   ```typescript
   // Correct header format
   fetch('/api/protected', {
     headers: {
       'Authorization': `Bearer ${token}`
     }
   })
   ```

2. **Verify token validity**
   ```typescript
   const token = useAuthStore.getState().token
   console.log('Token:', token)
   console.log('Token expired:', isTokenExpired(token))
   ```

3. **Check JWT_SECRET in .env.local**
   ```bash
   grep JWT_SECRET .env.local
   ```

#### Database Queries Timeout
**Solutions**:
1. **Add indexes to frequently queried fields**
   ```typescript
   // In Product model
   productSchema.index({ category: 1, price: 1 })
   ```

2. **Optimize queries**
   ```typescript
   // Bad: Fetches all fields
   const products = await Product.find({ category })
   
   // Good: Select only needed fields
   const products = await Product.find({ category })
     .select('name price images')
   ```

3. **Add pagination**
   ```typescript
   const page = parseInt(req.query.page as string) || 1
   const limit = 12
   const skip = (page - 1) * limit
   
   const products = await Product.find()
     .limit(limit)
     .skip(skip)
   ```

### Frontend Performance Issues

#### Page Load Very Slow
**Check**:
1. **Network tab in DevTools**
   - Identify slow API calls
   - Check image sizes
   - Look for waterfall delays

2. **React DevTools Profiler**
   - Record render times
   - Identify slow components
   - Check unnecessary re-renders

3. **Bundle size**
   ```bash
   npm run build -- --analyze
   ```

**Solutions**:
```typescript
// Dynamic imports for heavy components
import dynamic from 'next/dynamic'

const AdminDashboard = dynamic(
  () => import('@/app/components/AdminDashboard'),
  { loading: () => <Skeleton /> }
)

// Image optimization
import Image from 'next/image'
<Image
  src={imageUrl}
  alt="Product"
  width={300}
  height={200}
  priority={false}
  quality={75}
/>

// Debounce search input
import { debounce } from '@/lib/utils/helpers'
const debouncedSearch = debounce((Query) => {
  searchProducts(query)
}, 500)
```

#### Animations Are Laggy
**Solutions**:
```typescript
// Use transform instead of positioning
<motion.div
  initial={{ x: 0 }}
  animate={{ x: 100 }}
  // ✅ Good - uses GPU acceleration
/>

// Reduce number of animated elements
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1 // Reduce stagger
    }
  }
}

// Use will-change CSS
<div className="will-change-transform">
  <motion.div>...</motion.div>
</div>
```

### Styling Issues

#### Dark Mode Not Working
**Check**:
1. **Verify HTML has 'dark' class**
   ```typescript
   // In themeStore.tsx
   if (newTheme === 'dark') {
     document.documentElement.classList.add('dark')
   } else {
     document.documentElement.classList.remove('dark')
   }
   ```

2. **Check Tailwind config**
   ```typescript
   // tailwind.config.ts
   export default {
     darkMode: 'class',
     // ...
   }
   ```

3. **Component dark mode classes**
   ```jsx
   <div className="bg-white dark:bg-slate-950 text-black dark:text-white">
   ```

#### Styling Not Applied
**Check**:
1. **CSS import in layout**
   ```typescript
   // app/layout.tsx
   import '@/app/globals.css'
   ```

2. **PostCSS config**
   ```bash
   cat postcss.config.mjs
   # Should have tailwindcss plugin
   ```

3. **tailwind.config.ts includes all template paths**
   ```typescript
   export default {
     content: [
       './app/**/*.{js,ts,jsx,tsx}',
       './components/**/*.{js,ts,jsx,tsx}',
     ],
   }
   ```

### Email & Notifications

#### Emails Not Sending
1. **Check email service setup** (Nodemailer, SendGrid, etc.)
2. **Verify environment variables**
3. **Check email provider credentials**
4. **Monitor email service logs**

#### Toast Notifications Not Showing
**Solutions**:
1. **Verify ToastContainer in layout**
   ```typescript
   // app/layout.tsx
   import { ToastContainer } from '@/app/components/ui/Toast'
   
   <ToastContainer />
   ```

2. **Check z-index**
   ```typescript
   // Ensure toast has high z-index
   className="fixed top-4 right-4 z-50"
   ```

3. **Manually trigger toast**
   ```typescript
   import { useToastStore } from '@/stores/toastStore'
   
   const addToast = useToastStore((state) => state.addToast)
   addToast('Test message', 'success', 3000)
   ```

### Admin Dashboard Issues

#### Admin Routes Blocked
**Solutions**:
1. **Check user role in database**
   ```bash
   # MongoDB
   db.users.findOne({ email: 'admin@example.com' })
   # Should have role: 'admin'
   ```

2. **Update role manually**
   ```bash
   db.users.updateOne(
     { email: 'admin@example.com' },
     { $set: { role: 'admin' } }
   )
   ```

3. **Check isAdmin() in authStore**
   ```typescript
   const isAdmin = useAuthStore((state) => state.isAdmin)
   console.log('Is admin:', isAdmin())
   ```

### Deployment Issues

#### Environment Variables Not Loading
**Check**:
1. **Correct .env variable format** (must start with NEXT_PUBLIC_ for client)
2. **Restart server after changing .env**
3. **Vercel/Heroku dashboard has variables set**

#### Build Fails on Deployment
```bash
# Check build locally first
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Check for missing dependencies
npm ci
```

#### Database Connection on Production
1. **Verify MongoDB Atlas whitelist includes server IP**
2. **Use production URI in .env**
3. **Test connection string**

## Getting Help

### Enable Debug Logging
```bash
# Next.js debug
DEBUG=next:* npm run dev

# Mongoose debug
MONGOOSE_DEBUG=true npm run dev

# All debug
DEBUG=* npm run dev
```

### Check Logs
```bash
# Build logs
npm run build 2>&1 | tee build.log

# Development logs
npm run dev 2>&1 | tee dev.log

# Production logs (Vercel/Heroku)
# View in platform dashboard
```

### Useful Commands
```bash
# Clear all cache
npm cache clean --force
rm -rf node_modules .next package-lock.json
npm install

# Reset database
node scripts/clear.ts
node scripts/seed.ts

# Check types
npx tsc --noEmit

# Lint code
npm run lint

# Format code
npx prettier --write .

# Check bundle size
npm run build -- --analyze
```

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Mongoose Documentation](https://mongoosejs.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
