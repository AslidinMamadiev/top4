# Getting Started Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js v16+
- MetaMask browser extension
- Terminal access

### Step 1: Setup
```bash
npm install
cd frontend && npm install && cd ..
npm run compile
```

### Step 2: Start Local Network
```bash
npm run node
```
Keep this running. Note the account addresses and private keys.

### Step 3: Deploy Contract (New Terminal)
```bash
npm run deploy
```
You should see: ✅ SimpleNFT deployed to: 0x...

### Step 4: Start Frontend (New Terminal)
```bash
cd frontend
npm run dev
```
Opens http://localhost:3000 automatically.

### Step 5: MetaMask Setup
1. Add network:
   - Name: Hardhat
   - RPC: http://127.0.0.1:8545
   - Chain ID: 31337
2. Import account from Hardhat (use private key)
3. Should have 10,000 test ETH

### Step 6: Connect & Mint!
1. Click "Connect" button
2. Approve in MetaMask
3. Fill mint form:
   - Address: Your MetaMask address
   - URI: `https://via.placeholder.com/200?text=NFT%231`
4. Click "Mint NFT"
5. Approve transaction
6. Done! 🎉

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 8545 (Mac/Linux)
lsof -ti :8545 | xargs kill

# Windows
netstat -ano | findstr :8545
taskkill /PID <PID> /F
```

### MetaMask Network Error
- Delete network and re-add
- Ensure Hardhat node is running
- Check RPC URL is exactly: http://127.0.0.1:8545

### Contract Not Found
- Run: npm run deploy
- Copy new address to frontend/src/App.tsx
- Refresh browser

### No ETH in Wallet
- Import test account from Hardhat output
- Should have 10,000 ETH by default
- Or request in another account

## Next Steps

1. **Customize Branding**
   - Edit contract name in contracts/SimpleNFT.sol
   - Update frontend colors in App.css

2. **Add Features**
   - Buy/sell functionality
   - NFT collections
   - Royalties system

3. **Connect to Testnet**
   - Get testnet ETH from faucet
   - Update hardhat.config.js
   - Deploy to Sepolia/Mumbai

4. **Deploy Frontend**
   - Build: npm run build
   - Deploy to Vercel/Netlify
   - Update contract address

## Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run compile` | Compile Solidity contracts |
| `npm run test` | Run contract tests |
| `npm run node` | Start Hardhat local network |
| `npm run deploy` | Deploy to local network |
| `npm run frontend` | Start React dev server |
| `npm start` | Run both node + frontend |
