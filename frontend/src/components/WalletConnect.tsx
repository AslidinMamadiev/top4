import React from "react";
import "./WalletConnect.css";

interface WalletConnectProps {
  isConnected: boolean;
  currentAccount: string | null;
  loading: boolean;
  onConnect: () => void;
}

export const WalletConnect: React.FC<WalletConnectProps> = ({
  isConnected,
  currentAccount,
  loading,
  onConnect,
}) => {
  const displayAddress = currentAccount
    ? `${currentAccount.slice(0, 6)}...${currentAccount.slice(-4)}`
    : "Not Connected";

  return (
    <div className="wallet-connect">
      <button
        onClick={onConnect}
        disabled={loading || isConnected}
        className={`connect-btn ${isConnected ? "connected" : ""}`}
      >
        {loading ? "🔌 Connecting..." : isConnected ? "✅ Connected" : "🔌 Connect"}
      </button>
      <span className="account-display">{displayAddress}</span>
    </div>
  );
};
