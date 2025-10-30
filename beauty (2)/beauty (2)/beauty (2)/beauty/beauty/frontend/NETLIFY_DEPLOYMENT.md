# Netlify Deployment Guide

This guide explains how to deploy the Auraa Salon frontend to Netlify.

## Prerequisites

1. A Netlify account
2. Your backend API deployed and accessible (e.g., on Heroku, Railway, or another hosting service)
3. Git repository with your code

## Environment Variables

Before deploying, you need to set the following environment variable in Netlify:

### Required Environment Variable:
- `VITE_API_BASE_URL`: The base URL of your backend API (without `/api` at the end)
  - Example for production: `https://your-backend-api.herokuapp.com`
  - Example for staging: `https://staging-api.example.com`

### How to Set Environment Variables in Netlify:

1. Go to your site dashboard in Netlify
2. Navigate to **Site settings** → **Environment variables**
3. Click **Add a variable**
4. Add `VITE_API_BASE_URL` with your backend API URL
5. Save the variable

**Important:** Make sure your backend API has CORS configured to allow requests from your Netlify domain.

## Deployment Steps

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Sign in to Netlify** and click "Add new site" → "Import an existing project"

2. **Connect your Git repository** (GitHub, GitLab, Bitbucket)

3. **Configure build settings:**
   - **Base directory:** `beauty (2)/beauty (2)/beauty/beauty/frontend` (or just `frontend` if deploying only the frontend folder)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. **Add environment variable:**
   - Add `VITE_API_BASE_URL` as described above

5. **Deploy site:**
   - Click "Deploy site"
   - Netlify will build and deploy your site

### Option 2: Deploy via Netlify CLI

1. Install Netlify CLI (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Initialize and deploy:
   ```bash
   cd frontend
   netlify init
   netlify deploy --prod
   ```

## Build Configuration

The project includes a `netlify.toml` file with the following configuration:
- Build command: `npm run build`
- Publish directory: `dist`
- SPA routing: All routes redirect to `index.html`

## Testing Locally Before Deploying

1. Create a `.env` file in the `frontend` directory:
   ```
   VITE_API_BASE_URL=https://your-backend-api.herokuapp.com
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Preview the build:
   ```bash
   npm run preview
   ```

4. Test the application to ensure API calls work correctly

## Important Notes

- The frontend expects the backend API at the URL specified in `VITE_API_BASE_URL`
- Make sure your backend API has CORS enabled for your Netlify domain
- The backend API should be accessible via HTTPS in production
- After deployment, all routes will work correctly due to SPA routing configuration

## Troubleshooting

### Build Fails
- Check that Node.js version matches (requires Node 18 or higher)
- Ensure all dependencies are in `package.json`
- Check Netlify build logs for specific errors

### API Calls Fail
- Verify `VITE_API_BASE_URL` is set correctly in Netlify environment variables
- Check CORS settings on your backend API
- Ensure backend API is accessible and running

### Routing Issues
- The `_redirects` file and `netlify.toml` should handle SPA routing automatically
- If routes don't work, verify the redirect rules are in place

## Support

If you encounter issues:
1. Check Netlify build logs
2. Verify environment variables are set correctly
3. Test API connectivity from your backend
4. Check browser console for errors

