# NFT DApp Development Guide

This project is a complete Web3 NFT DApp with smart contracts and frontend.

## Quick Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run compile` | Compile Solidity contracts |
| `npm run test` | Run contract tests |
| `npm run node` | Start local Hardhat network |
| `npm run deploy` | Deploy contracts to local network |
| `npm run frontend` | Start React development server |
| `npm start` | Run both Hardhat node and frontend |

## Project Structure

- **contracts/**: Solidity smart contracts
- **test/**: Contract test files
- **frontend/**: React + TypeScript frontend application
- **scripts/**: Deployment and utility scripts
- **.github/workflows/**: CI/CD workflows

## Documentation

- [README.md](../../README.md) - Main documentation
- [QUICKSTART.md](../../QUICKSTART.md) - Quick start guide
- [ARCHITECTURE.md](../../ARCHITECTURE.md) - Architecture details

## Development Workflow

1. Install dependencies: `npm install && cd frontend && npm install && cd ..`
2. Start local network: `npm run node`
3. Deploy contract: `npm run deploy` (in another terminal)
4. Start frontend: `npm run frontend` (in another terminal)
5. Connect MetaMask and start developing

## Testing

```bash
npm run test
```

All tests should pass before committing.

## Code Standards

- Use TypeScript for type safety
- Follow Solidity style guide for contracts
- Format code with Prettier
- Write tests for all functions
