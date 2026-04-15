import React, { useState, useEffect } from "react";
import { WalletConnect } from "./components/WalletConnect";
import { MintForm } from "./components/MintForm";
import { NFTGallery } from "./components/NFTGallery";
import { useWeb3 } from "./hooks/useWeb3";
import "./App.css";

// Contract ABI (will be populated from deployment)
const CONTRACT_ABI = [];
const CONTRACT_ADDRESS = "0x5FbDB2315678afccb333f8a9c36b1d19d4a5bee5";

interface NFT {
  tokenId: string;
  uri: string;
}

function App() {
  const { isConnected, currentAccount, loading, error, connect, mintNFT, burnNFT, getTotalMinted } =
    useWeb3(CONTRACT_ADDRESS, CONTRACT_ABI);

  const [nfts, setNfts] = useState<NFT[]>([]);
  const [totalMinted, setTotalMinted] = useState(0);
  const [appError, setAppError] = useState<string | null>(null);

  // Load NFTs when connected
  useEffect(() => {
    if (isConnected) {
      loadNFTs();
    }
  }, [isConnected]);

  const loadNFTs = async () => {
    try {
      const total = await getTotalMinted();
      setTotalMinted(total);

      // For demo purposes, create sample NFTs
      const sampleNFTs: NFT[] = [];
      for (let i = 0; i < Math.min(total, 6); i++) {
        sampleNFTs.push({
          tokenId: i.toString(),
          uri: `https://via.placeholder.com/200?text=NFT%23${i}`,
        });
      }
      setNfts(sampleNFTs);
    } catch (err) {
      console.error("Failed to load NFTs:", err);
    }
  };

  const handleConnect = async () => {
    try {
      setAppError(null);
      await connect();
    } catch (err) {
      setAppError(
        err instanceof Error ? err.message : "Failed to connect wallet"
      );
    }
  };

  const handleMint = async (address: string, uri: string) => {
    try {
      setAppError(null);
      await mintNFT(address, uri);

      // Reload NFTs
      setTimeout(() => {
        loadNFTs();
      }, 1000);
    } catch (err) {
      setAppError(err instanceof Error ? err.message : "Failed to mint NFT");
    }
  };

  const handleBurn = async (tokenId: number) => {
    try {
      setAppError(null);
      await burnNFT(tokenId);

      // Reload NFTs
      setTimeout(() => {
        loadNFTs();
      }, 1000);
    } catch (err) {
      setAppError(err instanceof Error ? err.message : "Failed to burn NFT");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎨 NFT DApp</h1>
        <p>Create, Mint, and Burn NFTs on the Blockchain</p>
      </header>

      <main className="app-main">
        <WalletConnect
          isConnected={isConnected}
          currentAccount={currentAccount}
          loading={loading}
          onConnect={handleConnect}
        />

        {appError && <div className="app-error">⚠️ {appError}</div>}
        {error && <div className="app-error">⚠️ {error}</div>}

        {isConnected && (
          <>
            <MintForm onMint={handleMint} loading={loading} isConnected={isConnected} />
            <NFTGallery
              nfts={nfts}
              totalMinted={totalMinted}
              loading={loading}
              onBurn={handleBurn}
            />
          </>
        )}

        {!isConnected && (
          <div className="welcome-message">
            <p>👋 Connect your wallet to get started!</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>🚀 Built with React, TypeScript, and Web3</p>
        <p>© 2024 NFT DApp Project</p>
      </footer>
    </div>
  );
}

export default App;
