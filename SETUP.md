# Setup Instructions

## Prerequisites

You need to install Node.js first to run this project.

### Install Node.js

1. **Download Node.js** (LTS version recommended):
   - Visit: https://nodejs.org/
   - Download the Windows installer (LTS version)
   - Run the installer and follow the setup wizard
   - Make sure to check "Add to PATH" during installation

2. **Verify Installation**:
   Open a new terminal/PowerShell and run:
   ```bash
   node --version
   npm --version
   ```

   You should see version numbers for both.

### After Installing Node.js

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**:
   - Copy `.env.example` to `.env.local`
   - Fill in your API keys (see QUICKSTART.md for details)

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Open Browser**:
   - Visit: http://localhost:3000

## Quick Setup Checklist

- [ ] Install Node.js (v18 or higher)
- [ ] Open new terminal after Node.js installation
- [ ] Run `npm install`
- [ ] Create `.env.local` file with your keys
- [ ] Set up Supabase (run schema.sql)
- [ ] Run `npm run dev`

## Troubleshooting

- **"npm is not recognized"**: Restart your terminal after installing Node.js
- **Port 3000 already in use**: Change port in `package.json` or kill the process using port 3000
- **Canvas errors**: May need to install system dependencies (usually not needed on Windows)

## Need Help?

Check `QUICKSTART.md` for detailed setup instructions.

