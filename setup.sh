#!/bin/bash

# NFT DApp Development Setup Script

echo "🚀 NFT DApp Development Setup"
echo "=============================="

# Check Node.js
echo "Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi
echo "✅ Node.js $(node --version)"

# Install root dependencies
echo ""
echo "Installing root dependencies..."
npm install

# Install frontend dependencies
echo ""
echo "Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Compile contracts
echo ""
echo "Compiling smart contracts..."
npm run compile

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start Hardhat node: npm run node"
echo "2. In another terminal, deploy: npm run deploy"
echo "3. In third terminal, start frontend: npm run frontend"
echo "4. Add Hardhat network to MetaMask and connect"
