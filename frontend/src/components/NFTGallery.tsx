import React from "react";
import "./NFTGallery.css";

interface NFT {
  tokenId: string;
  uri: string;
}

interface NFTGalleryProps {
  nfts: NFT[];
  totalMinted: number;
  loading: boolean;
  onBurn: (tokenId: number) => Promise<void>;
}

export const NFTGallery: React.FC<NFTGalleryProps> = ({
  nfts,
  totalMinted,
  loading,
  onBurn,
}) => {
  const handleBurn = async (tokenId: string) => {
    if (confirm(`Are you sure you want to burn NFT #${tokenId}?`)) {
      try {
        await onBurn(parseInt(tokenId));
      } catch (error) {
        console.error("Failed to burn NFT:", error);
      }
    }
  };

  return (
    <div className="nft-gallery">
      <div className="gallery-header">
        <h2>📙 NFT Gallery</h2>
        <span className="total-minted">Total Minted: {totalMinted}</span>
      </div>

      {nfts.length === 0 ? (
        <div className="empty-state">
          <p>No NFTs yet. Mint one to get started! 🎨</p>
        </div>
      ) : (
        <div className="nft-grid">
          {nfts.map((nft) => (
            <div key={nft.tokenId} className="nft-card">
              <div className="nft-image">
                <img
                  src={nft.uri}
                  alt={`NFT #${nft.tokenId}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ddd' width='200' height='200'/%3E%3Ctext x='50%' y='50%' text-anchor='middle' dy='.3em' fill='%23999' font-size='14'%3ENFT %23" +
                      nft.tokenId +
                      "%3C/text%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="nft-info">
                <h3>NFT #{nft.tokenId}</h3>
                <p className="uri-display">{nft.uri.slice(0, 30)}...</p>
                <button
                  onClick={() => handleBurn(nft.tokenId)}
                  disabled={loading}
                  className="burn-btn"
                >
                  🔥 Burn
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
