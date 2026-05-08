# Testing Guide

## Test Setup

### Install Testing Dependencies
```bash
npm install --save-dev \
  jest \
  @testing-library/react \
  @testing-library/jest-dom \
  @testing-library/user-event \
  jest-environment-jsdom \
  ts-jest
```

### Jest Configuration
Create `jest.config.ts`:
```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest'

const createJestConfig = nextJest({
  dir: './',
})

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>'],
  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

export default createJestConfig(config)
```

## Unit Tests

### Testing Services

**test/services/authService.test.ts**
```typescript
import { register, login } from '@/services/authService'

describe('AuthService', () => {
  describe('register', () => {
    it('should create a new user with hashed password', async () => {
      const user = await register({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User'
      })
      expect(user.email).toBe('test@example.com')
      expect(user.password).not.toBe('password123')
    })

    it('should throw if email already exists', async () => {
      await expect(
        register({
          email: 'existing@example.com',
          password: 'password123',
          name: 'User'
        })
      ).rejects.toThrow('Email already registered')
    })
  })

  describe('login', () => {
    it('should return token and user on valid credentials', async () => {
      const result = await login({
        email: 'test@example.com',
        password: 'password123'
      })
      expect(result.token).toBeDefined()
      expect(result.user.email).toBe('test@example.com')
    })

    it('should throw on invalid password', async () => {
      await expect(
        login({
          email: 'test@example.com',
          password: 'wrongpassword'
        })
      ).rejects.toThrow('Invalid credentials')
    })
  })
})
```

### Testing Stores

**test/stores/cartStore.test.ts**
```typescript
import { useCartStore } from '@/stores/cartStore'

describe('CartStore', () => {
  beforeEach(() => {
    useCartStore.setState({
      items: [],
      total: 0,
      itemCount: 0
    })
  })

  it('should add item to cart', () => {
    const { addItem } = useCartStore.getState()
    addItem('product-1', 1, 50000)
    
    const { items, itemCount, total } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(itemCount).toBe(1)
    expect(total).toBe(50000)
  })

  it('should update quantity', () => {
    const store = useCartStore.getState()
    store.addItem('product-1', 1, 50000)
    store.updateQuantity('product-1', 2)
    
    const { items, total } = useCartStore.getState()
    expect(items[0].quantity).toBe(2)
    expect(total).toBe(100000)
  })

  it('should remove item', () => {
    const store = useCartStore.getState()
    store.addItem('product-1', 1, 50000)
    store.removeItem('product-1')
    
    const { items, itemCount } = useCartStore.getState()
    expect(items).toHaveLength(0)
    expect(itemCount).toBe(0)
  })

  it('should clear cart', () => {
    const store = useCartStore.getState()
    store.addItem('product-1', 1, 50000)
    store.addItem('product-2', 2, 30000)
    store.clearCart()
    
    const { items, itemCount, total } = useCartStore.getState()
    expect(items).toHaveLength(0)
    expect(itemCount).toBe(0)
    expect(total).toBe(0)
  })
})
```

## Integration Tests

### Testing API Endpoints

**test/api/auth.test.ts**
```typescript
import { POST as signupRoute } from '@/app/api/auth/signup/route'
import { POST as loginRoute } from '@/app/api/auth/login/route'

describe('Auth API', () => {
  describe('POST /api/auth/signup', () => {
    it('should register a new user', async () => {
      const request = new Request('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          email: 'newuser@example.com',
          password: 'password123',
          name: 'New User'
        })
      })

      const response = await signupRoute(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.data.token).toBeDefined()
      expect(data.data.user.email).toBe('newuser@example.com')
    })

    it('should reject duplicate email', async () => {
      const request = new Request('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          email: 'existing@example.com',
          password: 'password123',
          name: 'User'
        })
      })

      const response = await signupRoute(request)
      expect(response.status).toBe(400)
    })
  })

  describe('POST /api/auth/login', () => {
    it('should login user with valid credentials', async () => {
      const request = new Request('http://localhost:3000/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123'
        })
      })

      const response = await loginRoute(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.data.token).toBeDefined()
    })
  })
})
```

## Component Tests

### Testing React Components

**test/components/ProductCard.test.tsx**
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ProductCard from '@/app/components/sections/ProductCard'

const queryClient = new QueryClient()

describe('ProductCard', () => {
  const mockProduct = {
    _id: '1',
    name: 'Tesla Model S',
    description: 'Electric luxury sedan',
    price: 89990,
    images: ['image.jpg'],
    category: 'sedan',
    brand: 'Tesla',
    rating: 4.5,
    stock: 10
  }

  it('should render product information', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ProductCard product={mockProduct} />
      </QueryClientProvider>
    )

    expect(screen.getByText('Tesla Model S')).toBeInTheDocument()
    expect(screen.getByText(/89990/)).toBeInTheDocument()
  })

  it('should add product to cart on button click', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ProductCard product={mockProduct} />
      </QueryClientProvider>
    )

    const addButton = screen.getByRole('button', { name: /add to cart/i })
    fireEvent.click(addButton)

    // Assert cart was updated
    // (depends on how you want to mock the store)
  })
})
```

## E2E Tests

### Using Playwright

**tests/e2e/auth.spec.ts**
```typescript
import { test, expect } from '@playwright/test'

test.describe('Authentication Flow', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('http://localhost:3000/auth/signup')
    
    await page.fill('input[name="email"]', 'newuser@example.com')
    await page.fill('input[name="password"]', 'Password123!')
    await page.fill('input[name="confirmPassword"]', 'Password123!')
    
    await page.click('button[type="submit"]')
    
    await expect(page).toHaveURL('http://localhost:3000/')
  })

  test('should login existing user', async ({ page }) => {
    await page.goto('http://localhost:3000/auth/login')
    
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    
    await page.click('button[type="submit"]')
    
    await expect(page).toHaveURL('http://localhost:3000/')
    await expect(page.locator('text=Profile')).toBeVisible()
  })
})

test.describe('Shopping Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('http://localhost:3000/auth/login')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'password123')
    await page.click('button[type="submit"]')
  })

  test('should add product to cart', async ({ page }) => {
    await page.goto('http://localhost:3000/products')
    
    const productCard = page.locator('[data-testid="product-card"]').first()
    await productCard.hover()
    await productCard.locator('button:has-text("Add to Cart")').click()
    
    // Check cart count increased
    await expect(page.locator('[data-testid="cart-count"]')).toContainText('1')
  })

  test('should complete checkout', async ({ page }) => {
    // Add product to cart first
    await page.goto('http://localhost:3000/products')
    await page.locator('button:has-text("Add to Cart")').first().click()
    
    // Go to cart
    await page.goto('http://localhost:3000/cart')
    await page.click('button:has-text("Checkout")')
    
    // Fill shipping address
    await page.fill('input[name="fullName"]', 'Test User')
    await page.fill('input[name="street"]', '123 Main St')
    await page.fill('input[name="city"]', 'San Francisco')
    await page.fill('input[name="zipCode"]', '94102')
    
    // Submit
    await page.click('button:has-text("Place Order")')
    
    // Verify success
    await expect(page).toHaveURL(/checkout\/success/)
  })
})
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm test -- --watch
```

### Run Specific Test File
```bash
npm test -- test/services/authService.test.ts
```

### Generate Coverage Report
```bash
npm test -- --coverage
```

### Run E2E Tests
```bash
npx playwright test
```

## Coverage Targets

- **Services**: 90%+ coverage
- **Utilities**: 95%+ coverage
- **Components**: 80%+ coverage
- **API Routes**: 85%+ coverage
- **Overall**: 85%+ coverage

## CI/CD Integration

### GitHub Actions Workflow

**.github/workflows/test.yml**
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mongodb:
        image: mongo:6
        options: >-
          --health-cmd "mongosh --eval 'db.adminCommand(\"ping\")'"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 27017:27017

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run unit tests
        run: npm run test
        env:
          MONGODB_URI: mongodb://localhost:27017/test
          JWT_SECRET: test-secret
      
      - name: Generate coverage
        run: npm run test:coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
```

## Debugging Tests

### Enable Debug Output
```bash
DEBUG=* npm test
```

### Debug Single Test
```bash
node --inspect-brk node_modules/.bin/jest --runInBand test/services/authService.test.ts
```

### Common Issues

**Issue: MongoDB connection fails in tests**
- Use in-memory MongoDB with `mongodb-memory-server`
- Or use test database URL from MongoDB Atlas

**Issue: Components don't render**
- Wrap with necessary providers (QueryClientProvider, etc)
- Mock external dependencies properly

**Issue: Async tests timeout**
- Increase Jest timeout: `jest.setTimeout(10000)`
- Ensure promises are properly awaited
