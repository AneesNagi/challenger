# 🚀 Deploy Now - Step by Step

## Quick Deployment Instructions

The Vercel CLI is ready! Follow these steps:

### Step 1: Authenticate with Vercel

The CLI will prompt you to:
1. Visit the URL shown (e.g., `https://vercel.com/oauth/device?user_code=XXXXX`)
2. Or press ENTER to open it automatically
3. Log in to your Vercel account
4. Authorize the CLI

### Step 2: Confirm Deployment

When asked:
- **"Set up and deploy?"** → Type `Y` and press ENTER
- **"Which scope?"** → Select your account
- **"Link to existing project?"** → Type `N` (for new project)
- **"Project name?"** → Press ENTER (uses folder name) or type a custom name
- **"Directory?"** → Press ENTER (uses current directory `./`)
- **"Override settings?"** → Type `N`

### Step 3: Wait for Build

Vercel will:
- Install dependencies
- Build your Next.js app
- Deploy to a preview URL

### Step 4: Deploy to Production

After preview deployment succeeds:
```bash
npx vercel --prod
```

## 📝 Environment Variables

After deployment, add these in Vercel Dashboard:

1. Go to your project → Settings → Environment Variables
2. Add:
   - `NEXT_PUBLIC_APP_URL` = `https://your-app.vercel.app`
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` = (get from cloud.walletconnect.com)
   - `NEXT_PUBLIC_SUPABASE_URL` = (if using Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (if using Supabase)

## ✅ After Deployment

1. **Get your URL**: Vercel will show you the deployment URL
2. **Test the app**: Visit the URL
3. **Test X mini-app**: Visit `https://your-app.vercel.app/x/challenge-123`
4. **Update X Developer Portal**: Add your Vercel URL to allowed origins

## 🎯 Your App Will Be Live At:

`https://your-project-name.vercel.app`

---

**Ready? Run the deployment command again and follow the prompts!**

