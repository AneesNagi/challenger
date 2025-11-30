# X Mini-App Setup Guide

## ✅ What's Configured

Your app is now set up as an **X (Twitter) Mini-App**!

### Features:
- ✅ Mobile-first responsive design
- ✅ Optimized for X embedding
- ✅ Challenge accept flow in mini-app format
- ✅ Wallet connection support
- ✅ Twitter Card meta tags
- ✅ PWA-ready configuration

## 📱 X Mini-App Page

The mini-app is accessible at: `/x/[id]`

When someone clicks a challenge link from X, they'll see:
- Challenge details
- One-tap accept flow
- Wallet connection
- Mobile-optimized UI

## 🔗 How It Works

1. **User tweets**: `@challengerbot I bet $500 SOL hits $1000, challenging @friend`
2. **Bot replies** with challenge card containing link: `https://your-domain.com/x/challenge-123`
3. **User clicks link** → Opens in X mini-app view
4. **User accepts** → Wallet connects → Challenge accepted!

## 🚀 Deployment for X Mini-App

### 1. Deploy Your App

Deploy to a public URL (Vercel, Netlify, etc.):
```bash
# Example with Vercel
npm install -g vercel
vercel deploy
```

### 2. Configure X Developer Portal

1. Go to https://developer.twitter.com/
2. Create/select your app
3. Enable "Mini App" feature
4. Add your domain to allowed origins
5. Configure webhook URL: `https://your-domain.com/api/twitter/webhook`

### 3. Update Environment Variables

```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
TWITTER_API_KEY=your_key
TWITTER_API_SECRET=your_secret
# ... other keys
```

### 4. Test the Mini-App

1. Tweet: `@challengerbot I bet $100 BTC hits $100k, challenging @testuser`
2. Bot should reply with challenge card
3. Click the link in the reply
4. Should open in X mini-app view

## 📐 Technical Details

### Meta Tags Configured:
- ✅ Twitter Card (summary_large_image)
- ✅ Open Graph tags
- ✅ Mobile web app capable
- ✅ Apple mobile web app capable
- ✅ Viewport optimized for mobile

### Mobile-First Design:
- ✅ Responsive layout
- ✅ Touch-friendly buttons
- ✅ Optimized for small screens
- ✅ Fast loading

## 🎯 Next Steps

1. **Deploy to production** (Vercel recommended)
2. **Register with X Developer Portal**
3. **Test the mini-app flow**
4. **Get approved for X Mini-App program** (if required)

## 📚 Resources

- [X Developer Portal](https://developer.twitter.com/)
- [X Mini-App Documentation](https://developer.twitter.com/en/docs)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards)

## 💡 Tips

- The mini-app works best on mobile devices
- Ensure your domain is HTTPS
- Test wallet connections in the mini-app
- Optimize images for fast loading
- Use the challenge card generator for beautiful previews


