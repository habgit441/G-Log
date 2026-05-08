# Deployment & Production Guide

## Pre-Deployment Checklist

### Security
- [ ] Change `JWT_SECRET` to a strong, unique value (12+ characters, mix of numbers, letters, symbols)
- [ ] Verify all API endpoints validate user authentication
- [ ] Remove any console.logs or debug code
- [ ] Enable CORS only for your domain
- [ ] Set secure headers in API responses
- [ ] Validate all user inputs on backend
- [ ] Use HTTPS in production
- [ ] Implement rate limiting on API endpoints

### Performance
- [ ] Run `npm run build` and verify no build errors
- [ ] Test on production environment locally
- [ ] Optimize images and assets
- [ ] Configure CDN for static assets
- [ ] Enable gzip compression
- [ ] Implement caching headers
- [ ] Test Core Web Vitals
- [ ] Analyze bundle size

### Database
- [ ] Backup existing data
- [ ] Test MongoDB backup/restore process
- [ ] Set up MongoDB Atlas automatic backups (if using cloud)
- [ ] Configure database replication
- [ ] Set up monitoring and alerts
- [ ] Test database failover procedures

### Monitoring & Logging
- [ ] Set up error tracking (Sentry, Datadog, etc.)
- [ ] Configure application logging
- [ ] Set up uptime monitoring
- [ ] Configure database query logging
- [ ] Set up performance monitoring
- [ ] Create alerts for critical errors

### Content & SEO
- [ ] Update meta tags with production URLs
- [ ] Submit sitemap to search engines
- [ ] Set up Google Analytics/equivalent
- [ ] Verify robots.txt is configured
- [ ] Test mobile responsiveness
- [ ] Check all links work correctly

## Deployment Options

### Option 1: Vercel (Recommended)

**Advantages:**
- Zero-config deployment
- Automatic scaling
- Free SSL/TLS
- Built-in analytics
- Automatic deployments on git push

**Steps:**
```bash
# 1. Push code to GitHub
git push -u origin main

# 2. Connect to Vercel
# Go to vercel.com → Import Project → Select G-Log repository

# 3. Configure environment variables in Vercel dashboard
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
NEXT_PUBLIC_API_URL=https://yourdomain.com/api

# 4. Complete deployment automatically
```

### Option 2: Heroku

**Commands:**
```bash
# 1. Install Heroku CLI
# 2. Login
heroku login

# 3. Create app
heroku create g-log-production

# 4. Set environment variables
heroku config:set MONGODB_URI=<url>
heroku config:set JWT_SECRET=<secret>

# 5. Deploy
git push heroku main

# 6. View logs
heroku logs --tail
```

### Option 3: Docker + AWS/DigitalOcean

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Deploy:**
```bash
# Build and push to registry
docker build -t g-log:latest .
docker push your-registry/g-log:latest

# Run on server
docker run -p 3000:3000 \
  -e MONGODB_URI=<url> \
  -e JWT_SECRET=<secret> \
  your-registry/g-log:latest
```

## Post-Deployment

### Verification
```bash
# 1. Test API endpoints
curl https://yourdomain.com/api/products

# 2. Check authentication
curl -X POST https://yourdomain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# 3. Verify database connection
# Check MongoDB Atlas admin panel for active connections

# 4. Test admin panel
# Login as admin account and verify dashboard loads
```

### Monitoring Setup

**Sentry (Error Tracking):**
```bash
npm install --save @sentry/nextjs

# Initialize in your app and configure in next.config.ts
```

**New Relic (APM):**
```bash
npm install --save newrelic
```

## Performance Optimization

### Image Optimization
- Use Next.js Image component
- Set optimal sizes for each breakpoint
- Use modern formats (WebP)
- Implement lazy loading

### API Optimization
- Enable database query caching
- Implement pagination (default 12 items)
- Add response compression
- Use CDN for static assets

### Frontend Optimization
- Code splitting (already enabled in Next.js)
- Tree shaking unused code
- Minify CSS and JavaScript
- Remove unused dependencies

## Scaling Strategy

### Phase 1: Foundation (Current)
- Single Next.js instance
- MongoDB primary
- CDN for static assets

### Phase 2: Growth
- Load balancer
- Multiple Next.js instances
- Database replication
- Redis cache layer

### Phase 3: Enterprise
- Kubernetes orchestration
- Microservices architecture
- Advanced caching strategies
- Global CDN

## Troubleshooting

### Build Errors
```bash
# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Database Connection Issues
```bash
# Check connection string
# Verify MongoDB IP whitelist
# Check database credentials
# Monitor connection pool
```

### Performance Issues
```bash
# Check Core Web Vitals
# Analyze bundle size: npm run build -- --analyze
# Check slow API endpoints
# Review database query logs
```

## Rollback Plan

If deployment fails:
```bash
# Vercel
vercel --prod  # Switch to previous version

# Heroku
heroku releases     # List all releases
heroku rollback     # Rollback to previous
```

## Security Hardening

### HTTPS/SSL
- Use Let's Encrypt (free)
- Enable HSTS header
- Redirect HTTP to HTTPS

### Authentication
- Implement rate limiting on auth endpoints
- Use strong password requirements
- Implement session timeouts
- Enable 2FA for admin accounts

### Database
- Use firewall rules
- Enable authentication
- Regular backups
- Monitor access logs

## Cost Optimization

### Hosting
- Vercel: Free tier to $25+/month
- Heroku: Free tier to $25+/month
- AWS: Pay-as-you-go ($10-50/month estimated)

### Database
- MongoDB Atlas: Free tier to $57+/month
- AWS RDS: $20-100+/month

### CDN
- Netlify/Vercel: Included
- Cloudflare: Free to $200+/month

## Support & Maintenance

### Daily
- Check error logs
- Monitor application health
- Verify database connectivity

### Weekly
- Review performance metrics
- Check for security updates
- Verify backups completed

### Monthly
- Analyze user analytics
- Review API performance
- Plan infrastructure updates
- Security audit

## Additional Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Vercel Documentation](https://vercel.com/docs)
- [Production Checklist](https://25.wistia.com/watch/rd0yj3j11k)
