import { useState, useEffect, useCallback } from "react";
import { web3Service } from "../utils/web3Service";

export const useWeb3 = (contractAddress: string, abi: any) => {
  const [isConnected, setIsConnected] = useState(false);
  const [currentAccount, setCurrentAccount] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Connect to Web3
   */
  const connect = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const account = await web3Service.initialize(contractAddress, abi);
      setCurrentAccount(account);
      setIsConnected(true);

      return account;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to connect";
      setError(errorMessage);
      setIsConnected(false);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [contractAddress, abi]);

  /**
   * Check if already connected
   */
  useEffect(() => {
    const checkConnection = async () => {
      if (web3Service.isInitialized()) {
        try {
          const account = await web3Service.getCurrentAccount();
          setCurrentAccount(account);
          setIsConnected(true);
        } catch (err) {
          setIsConnected(false);
        }
      }
    };

    checkConnection();
  }, []);

  /**
   * Mint NFT
   */
  const mintNFT = useCallback(
    async (toAddress: string, uri: string) => {
      if (!isConnected) throw new Error("Web3 not connected");

      try {
        setLoading(true);
        setError(null);

        const txHash = await web3Service.mintNFT(toAddress, uri);
        return txHash;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to mint NFT";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [isConnected]
  );

  /**
   * Burn NFT
   */
  const burnNFT = useCallback(
    async (tokenId: number) => {
      if (!isConnected) throw new Error("Web3 not connected");

      try {
        setLoading(true);
        setError(null);

        const txHash = await web3Service.burnNFT(tokenId);
        return txHash;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to burn NFT";
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [isConnected]
  );

  /**
   * Get total minted
   */
  const getTotalMinted = useCallback(async () => {
    if (!isConnected) throw new Error("Web3 not connected");

    try {
      return await web3Service.getTotalMinted();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to get total minted";
      setError(errorMessage);
      throw err;
    }
  }, [isConnected]);

  return {
    isConnected,
    currentAccount,
    loading,
    error,
    connect,
    mintNFT,
    burnNFT,
    getTotalMinted,
  };
};
