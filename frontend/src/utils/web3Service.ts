import { BrowserProvider, Contract, parseEther } from "ethers";

export class Web3Service {
  private provider: BrowserProvider | null = null;
  private contract: Contract | null = null;

  /**
   * Initialize Web3 connection
   */
  async initialize(contractAddress: string, abi: any): Promise<void> {
    try {
      // Check if MetaMask is installed
      if (!window.ethereum) {
        throw new Error("MetaMask is not installed");
      }

      // Create provider
      this.provider = new BrowserProvider(window.ethereum);

      // Request accounts access
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      if (!accounts || accounts.length === 0) {
        throw new Error("No accounts found");
      }

      // Get signer
      const signer = await this.provider.getSigner();

      // Create contract instance
      this.contract = new Contract(contractAddress, abi, signer);

      console.log("✅ Web3 initialized successfully");
      return accounts[0];
    } catch (error) {
      console.error("❌ Web3 initialization failed:", error);
      throw error;
    }
  }

  /**
   * Get current account
   */
  async getCurrentAccount(): Promise<string> {
    if (!this.provider) {
      throw new Error("Web3 not initialized");
    }

    const signer = await this.provider.getSigner();
    return signer.getAddress();
  }

  /**
   * Mint an NFT
   */
  async mintNFT(toAddress: string, uri: string): Promise<string> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      console.log(`🚀 Minting NFT to ${toAddress} with URI ${uri}`);

      const tx = await this.contract.mint(toAddress, uri);
      const receipt = await tx.wait();

      console.log("✅ NFT minted successfully:", receipt.hash);
      return receipt.hash;
    } catch (error) {
      console.error("❌ Minting failed:", error);
      throw error;
    }
  }

  /**
   * Burn an NFT
   */
  async burnNFT(tokenId: number): Promise<string> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      console.log(`🔥 Burning NFT with ID ${tokenId}`);

      const tx = await this.contract.burn(tokenId);
      const receipt = await tx.wait();

      console.log("✅ NFT burned successfully:", receipt.hash);
      return receipt.hash;
    } catch (error) {
      console.error("❌ Burning failed:", error);
      throw error;
    }
  }

  /**
   * Get total minted NFTs
   */
  async getTotalMinted(): Promise<number> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      const total = await this.contract.getTotalMinted();
      return total.toNumber();
    } catch (error) {
      console.error("❌ Failed to get total minted:", error);
      throw error;
    }
  }

  /**
   * Get NFTs owned by user
   */
  async getUserNFTs(userAddress: string): Promise<any[]> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      const balance = await this.contract.balanceOf(userAddress);
      const nfts = [];

      for (let i = 0; i < balance; i++) {
        try {
          const tokenId = await this.contract.tokenByIndex(userAddress, i);
          const uri = await this.contract.tokenURI(tokenId);
          nfts.push({ tokenId: tokenId.toString(), uri });
        } catch (error) {
          console.warn(`Failed to fetch token at index ${i}`);
        }
      }

      return nfts;
    } catch (error) {
      console.error("❌ Failed to get user NFTs:", error);
      throw error;
    }
  }

  /**
   * Get NFT URI
   */
  async getNFTURI(tokenId: number): Promise<string> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      return await this.contract.getTokenURI(tokenId);
    } catch (error) {
      console.error("❌ Failed to get NFT URI:", error);
      throw error;
    }
  }

  /**
   * Set minting fee (owner only)
   */
  async setMintingFee(feeInEther: number): Promise<string> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      const fee = parseEther(feeInEther.toString());
      const tx = await this.contract.setMintingFee(fee);
      const receipt = await tx.wait();

      console.log("✅ Minting fee updated:", receipt.hash);
      return receipt.hash;
    } catch (error) {
      console.error("❌ Failed to set minting fee:", error);
      throw error;
    }
  }

  /**
   * Get current minting fee
   */
  async getMintingFee(): Promise<string> {
    try {
      if (!this.contract) throw new Error("Contract not initialized");

      const fee = await this.contract.mintingFee();
      return fee.toString();
    } catch (error) {
      console.error("❌ Failed to get minting fee:", error);
      throw error;
    }
  }

  /**
   * Check if contract is initialized
   */
  isInitialized(): boolean {
    return this.contract !== null;
  }
}

// Export singleton instance
export const web3Service = new Web3Service();

// Extend Window interface to include ethereum
declare global {
  interface Window {
    ethereum: any;
  }
}
