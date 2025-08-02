# Grade 7 Math Quest - Vercel Deployment Guide

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Vercel CLI**: Install with `npm install -g vercel`
4. **Node.js**: Version 18 or higher

## Step 1: Prepare Your Project

### 1.1 Update Environment Variables

Create a `.env.production` file with the following:

```bash
# Database Configuration
DATABASE_URL="file:./dev.db"  # For SQLite in production

# Application Configuration
NEXT_PUBLIC_APP_URL="https://your-app-name.vercel.app"
NODE_ENV="production"
```

### 1.2 Install Dependencies

```bash
npm install
```

### 1.3 Generate Prisma Client

```bash
npm run db:generate
```

### 1.4 Build the Application

```bash
npm run build
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. **Login to Vercel**:
   ```bash
   vercel login
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel --prod
   ```

3. **Follow the prompts**:
   - Set up your project
   - Link to your GitHub repository (optional)
   - Configure environment variables

### Option B: Using GitHub Integration

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Configure environment variables
   - Click "Deploy"

## Step 3: Configure Environment Variables on Vercel

After deployment, you need to set up environment variables in the Vercel dashboard:

1. Go to your Vercel project dashboard
2. Click on "Settings" → "Environment Variables"
3. Add the following variables:

   | Variable | Value | Description |
   |----------|-------|-------------|
   | `DATABASE_URL` | `file:./dev.db` | SQLite database path |
   | `NEXT_PUBLIC_APP_URL` | `https://your-app-name.vercel.app` | Your app URL |
   | `NODE_ENV` | `production` | Environment |

## Step 4: Database Setup

### 4.1 For SQLite (Recommended for this project)

Vercel supports SQLite with the file system. The database will be created automatically when the application starts.

### 4.2 Seed the Database

You may need to seed the database with initial data. Create a seed script that runs on first deployment:

```bash
# Run database seed (if needed)
npm run db:seed
```

## Step 5: Verify Deployment

### 5.1 Check Application Status

Visit your deployed application URL and check:
- Homepage loads correctly
- Navigation works
- Topics and lessons are accessible
- AI solver functionality works

### 5.2 Test API Endpoints

Test the following endpoints:
- `GET /api/health` - Health check
- `GET /api/topics` - Topics data
- `GET /api/lessons` - Lessons data
- `POST /api/ai-solve` - AI solver

### 5.3 Monitor Logs

Check Vercel logs for any errors:
```bash
vercel logs
```

## Troubleshooting

### Common Issues

1. **Build Errors**:
   - Check TypeScript errors in `next.config.ts`
   - Ensure all dependencies are installed
   - Verify Prisma schema is correct

2. **Database Connection Issues**:
   - Verify `DATABASE_URL` is correct
   - Check if database file permissions are correct
   - Ensure Prisma client is generated

3. **Runtime Errors**:
   - Check Vercel function logs
   - Verify environment variables are set
   - Test API endpoints individually

### Useful Commands

```bash
# View deployment logs
vercel logs

# Redeploy
vercel --prod

# Remove deployment
vercel remove

# List deployments
vercel ls
```

## Production Considerations

### Performance Optimization

1. **Enable Caching**: Use Next.js caching features
2. **Optimize Images**: Configure Next.js Image component
3. **Bundle Splitting**: Already configured in `next.config.ts`

### Security

1. **Environment Variables**: Never commit sensitive data
2. **CORS**: Configure proper CORS headers
3. **Rate Limiting**: Implement for API endpoints

### Monitoring

1. **Vercel Analytics**: Enable in dashboard
2. **Error Tracking**: Consider integrating Sentry or similar
3. **Performance Monitoring**: Use Vercel's built-in metrics

## Support

If you encounter issues during deployment:
1. Check Vercel documentation: [docs.vercel.com](https://docs.vercel.com)
2. Review Vercel community forums
3. Check your project's GitHub issues

---

**Note**: This deployment guide assumes you're using SQLite for simplicity. For production applications with high traffic, consider upgrading to a managed database service like PlanetScale, Supabase, or AWS RDS.