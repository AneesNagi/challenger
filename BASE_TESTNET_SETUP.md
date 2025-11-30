# Base Testnet Setup Guide

## ✅ Configuration Complete

Your app is now configured to use **Base Sepolia Testnet** by default!

## 🔗 Network Details

- **Chain ID**: 84532
- **Network Name**: Base Sepolia
- **RPC URL**: https://sepolia.base.org
- **Explorer**: https://sepolia-explorer.base.org

## 🚀 Getting Testnet ETH

To deploy contracts and interact with the app, you'll need Base Sepolia ETH:

1. **Get Sepolia ETH** (from Ethereum Sepolia faucet):
   - https://sepoliafaucet.com/
   - https://faucet.quicknode.com/ethereum/sepolia

2. **Bridge to Base Sepolia**:
   - Visit: https://bridge.base.org/
   - Connect your wallet
   - Select "Sepolia" → "Base Sepolia"
   - Bridge your Sepolia ETH

## 📝 Environment Variables

Add to your `.env.local`:

```env
# Base Testnet
NEXT_PUBLIC_BASE_RPC_URL=https://sepolia.base.org
BASE_RPC_URL=https://sepolia.base.org

# For contract deployment
PRIVATE_KEY=your_private_key_here
```

## 🏗️ Deploy Contracts to Base Sepolia

```bash
cd contracts
npm install
npm run deploy:base-sepolia
```

After deployment, add the contract address to `.env.local`:
```env
NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS=0x...
```

## 🔄 Switch to Mainnet (When Ready)

To switch to Base mainnet, update your wallet config or set:
```env
NEXT_PUBLIC_USE_TESTNET=false
BASE_RPC_URL=https://mainnet.base.org
```

## 📚 Resources

- [Base Docs](https://docs.base.org/)
- [Base Sepolia Faucet](https://www.coinbase.com/faucets/base-ethereum-goerli-faucet)
- [Base Bridge](https://bridge.base.org/)

