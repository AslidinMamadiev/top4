# 🎨 NFT DApp - Complete Web3 Project

A full-stack NFT application built with Solidity smart contracts, Hardhat testing framework, React frontend, and ethers.js Web3 integration. Create, mint, and burn NFTs on the blockchain!

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Smart Contract Setup](#smart-contract-setup)
- [Frontend Setup](#frontend-setup)
- [Development](#development)
- [Deployment](#deployment)
- [Testing](#testing)
- [Demo](#demo)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Smart Contract
- **ERC721 NFT Standard**: Full implementation of OpenZeppelin's ERC721 with URI storage
- **Minting**: Create new NFTs with metadata
- **Burning**: Destroy NFTs permanently
- **Minting Fee**: Optional fee system to control minting (owner configurable)
- **Ownership**: Owner-based access control for administrative functions

### Frontend
- **Wallet Connection**: Connect MetaMask wallet
- **Mint Interface**: User-friendly form to mint NFTs
- **NFT Gallery**: Display all minted NFTs with metadata
- **Burn Functionality**: Burn NFTs directly from gallery
- **Real-time Updates**: Automatic UI refresh after transactions
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Clear error messages and user feedback

## 📁 Project Structure

```
nft-dapp/
├── contracts/
│   └── SimpleNFT.sol              # Main ERC721 contract
├── test/
│   └── SimpleNFT.test.js          # Contract tests
├── scripts/
│   └── deploy.js                   # Deployment script
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.tsx   # Wallet connection component
│   │   │   ├── MintForm.tsx        # NFT minting form
│   │   │   └── NFTGallery.tsx      # NFT gallery display
│   │   ├── hooks/
│   │   │   └── useWeb3.ts          # Web3 custom hook
│   │   ├── utils/
│   │   │   ├── constants.ts        # Configuration constants
│   │   │   └── web3Service.ts      # Web3 service class
│   │   ├── App.tsx                 # Main app component
│   │   ├── App.css                 # App styles
│   │   └── main.tsx                # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
├── package.json
├── hardhat.config.js               # Hardhat configuration
├── .gitignore
└── README.md
```

## 📦 Prerequisites

- **Node.js**: v16.0.0 or higher
- **npm** or **yarn**: For package management
- **MetaMask**: Browser extension for wallet
- **Hardhat**: Development environment for Ethereum

## 🚀 Installation

### 1. Clone the repository
```bash
cd nft-dapp
```

### 2. Install root dependencies
```bash
npm install
```

### 3. Install frontend dependencies
```bash
cd frontend
npm install
cd ..
```

## 🔧 Smart Contract Setup

### Compile contracts
```bash
npm run compile
```

### Run tests
```bash
npm run test
```

### Start local Hardhat node
```bash
npm run node
```

### Deploy contract to local node (in another terminal)
```bash
npm run deploy
```

## 🎨 Frontend Setup

### Install dependencies
```bash
cd frontend
npm install
```

### Development server
```bash
npm run dev
```

The frontend will open on `http://localhost:3000`

### Build for production
```bash
npm run build
```

## 🛠️ Development

### 1. Start Hardhat local network

```bash
npm run node
```

This will:
- Start a local Ethereum network on `http://127.0.0.1:8545`
- Create 20 test accounts with 10,000 ETH each
- Display the account list and private keys

### 2. Deploy the contract

In a new terminal:

```bash
npm run deploy
```

This will:
- Compile the contract
- Deploy to the local network
- Save the contract address for the frontend
- Export the ABI

### 3. Start the frontend

In another terminal:

```bash
cd frontend
npm run dev
```

### 4. Connect MetaMask

1. Open the app on `http://localhost:3000`
2. Click "Connect" button
3. Add Hardhat network to MetaMask:
   - Network Name: `Hardhat`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
4. Import test account from Hardhat (use private key from `npm run node` output)
5. Click "Connect" again

## 📝 Testing

### Run all tests
```bash
npm run test
```

### Test coverage includes:
- ✅ Contract deployment
- ✅ NFT minting
- ✅ NFT burning
- ✅ Minting fee management
- ✅ Ownership validation
- ✅ Event emissions

### Sample test output:
```
SimpleNFT Contract
  Deployment
    ✓ Should have correct name and symbol
    ✓ Should be owned by deployer
    ✓ Should start with zero tokens minted
  Minting
    ✓ Should mint an NFT successfully
    ✓ Should emit NFTMinted event
    ✓ Should mint multiple NFTs with incremented IDs
  Burning
    ✓ Should burn an NFT successfully
    ✓ Should emit NFTBurned event
    ✓ Should not allow non-owner to burn
  Minting Fee
    ✓ Should have default minting fee of 0
    ✓ Should allow owner to set minting fee
    ✓ Should enforce minting fee
    ✓ Should accept payment when fee is met
  Ownership
    ✓ Should only allow owner to set minting fee
    ✓ Should only allow owner to withdraw
```

## 🚀 Deployment

### To testnet (Sepolia):

1. Update `hardhat.config.js`:
```javascript
networks: {
  sepolia: {
    url: `https://sepolia.infura.io/v3/${INFURA_API_KEY}`,
    accounts: [PRIVATE_KEY]
  }
}
```

2. Deploy:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### To mainnet:
```bash
npx hardhat run scripts/deploy.js --network mainnet
```

## 💡 Usage

### Minting an NFT

1. Connect your wallet
2. Fill in the "Mint a New NFT" form:
   - **Recipient Address**: Address to receive the NFT
   - **Metadata URI**: IPFS or HTTP link to NFT metadata
3. Click "Mint NFT"
4. Approve the transaction in MetaMask
5. Wait for confirmation
6. New NFT appears in gallery

### Burning an NFT

1. Click the 🔥 Burn button on any NFT card
2. Confirm the action
3. Approve the transaction in MetaMask
4. NFT is permanently destroyed

### Example Metadata URI
```json
{
  "name": "My NFT",
  "description": "An awesome NFT",
  "image": "ipfs://QmExample",
  "attributes": [
    {"trait_type": "Color", "value": "Blue"},
    {"trait_type": "Rarity", "value": "Rare"}
  ]
}
```

## 🎯 Smart Contract Functions

### Public Functions

```solidity
// Mint a new NFT
mint(address to, string memory uri) -> uint256 tokenId

// Burn an NFT
burn(uint256 tokenId)

// Get total NFTs minted
getTotalMinted() -> uint256

// Get NFT metadata URI
getTokenURI(uint256 tokenId) -> string memory

// Get current minting fee
mintingFee() -> uint256
```

### Owner Functions

```solidity
// Set minting fee
setMintingFee(uint256 newFee)

// Withdraw contract balance
withdraw()
```

## 📊 Events

```solidity
// Emitted when NFT is minted
event NFTMinted(address indexed to, uint256 indexed tokenId, string uri)

// Emitted when NFT is burned
event NFTBurned(address indexed from, uint256 indexed tokenId)

// Emitted when minting fee is updated
event MintingFeeUpdated(uint256 newFee)
```

## 🎨 Customization

### Change contract name and symbol
Edit `SimpleNFT.sol`:
```solidity
constructor() ERC721("Your NFT Name", "YOUR_SYMBOL") {}
```

### Update branding
- Edit `frontend/index.html` title
- Update `frontend/src/App.tsx` header
- Modify CSS files in `frontend/src/components/`

### Add minting fee
In `frontend/src/App.tsx`, after connecting:
```typescript
await setMintingFee(0.1); // 0.1 ETH
```

## 🐛 Troubleshooting

### MetaMask not connecting
- Ensure MetaMask is installed
- Check if Hardhat network is added to MetaMask
- Try refreshing the page

### Transaction fails
- Ensure you have enough ETH (test ETH from Hardhat)
- Check if minting fee is set correctly
- Verify recipient address is valid

### Contract not deploying
- Kill previous node: `lsof -ti :8545 | xargs kill`
- Clear Hardhat cache: `rm -rf cache`
- Rebuild: `npm run compile`

## 📚 Resources

- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [MetaMask Docs](https://docs.metamask.io/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 🔐 Security Considerations

- ✅ Uses audited OpenZeppelin contracts
- ✅ Owner-based access control for sensitive functions
- ✅ Input validation for addresses and URIs
- ✅ Event logging for all state changes

## 📜 License

MIT License - see LICENSE file for details

## 👥 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions:
- GitHub Issues
- Discord Community
- Email Support

---

**Made with ❤️ by NFT DApp Team**
