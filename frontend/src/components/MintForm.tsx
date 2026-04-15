import React, { useState } from "react";
import "./MintForm.css";

interface MintFormProps {
  onMint: (address: string, uri: string) => Promise<void>;
  loading: boolean;
  isConnected: boolean;
}

export const MintForm: React.FC<MintFormProps> = ({
  onMint,
  loading,
  isConnected,
}) => {
  const [address, setAddress] = useState("");
  const [uri, setUri] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!address || !uri) {
      setError("Please fill in all fields");
      return;
    }

    try {
      await onMint(address, uri);
      setAddress("");
      setUri("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Minting failed");
    }
  };

  return (
    <form className="mint-form" onSubmit={handleSubmit}>
      <h2>🎨 Mint a New NFT</h2>

      <div className="form-group">
        <label htmlFor="address">Recipient Address</label>
        <input
          id="address"
          type="text"
          placeholder="0x..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          disabled={loading || !isConnected}
        />
      </div>

      <div className="form-group">
        <label htmlFor="uri">Metadata URI</label>
        <input
          id="uri"
          type="text"
          placeholder="ipfs://Qm... or https://..."
          value={uri}
          onChange={(e) => setUri(e.target.value)}
          disabled={loading || !isConnected}
        />
      </div>

      {error && <div className="error-message">⚠️ {error}</div>}

      <button
        type="submit"
        disabled={loading || !isConnected}
        className="mint-btn"
      >
        {loading ? "⏳ Minting..." : "🚀 Mint NFT"}
      </button>
    </form>
  );
};
