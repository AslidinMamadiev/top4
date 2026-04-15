// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title SimpleNFT
 * @dev NFT contract for minting and burning ERC721 tokens
 */
contract SimpleNFT is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    
    Counters.Counter private _tokenIdCounter;
    
    // Mapping to track token URIs
    mapping(uint256 => string) private _tokenURIs;
    
    // Minting fee (can be adjusted by owner)
    uint256 public mintingFee = 0 ether;
    
    // Events
    event NFTMinted(
        address indexed to,
        uint256 indexed tokenId,
        string uri
    );
    
    event NFTBurned(
        address indexed from,
        uint256 indexed tokenId
    );
    
    event MintingFeeUpdated(uint256 newFee);
    
    /**
     * @dev Constructor sets the token name and symbol
     */
    constructor() ERC721("SimpleNFT", "SNFT") {}
    
    /**
     * @dev Mint a new NFT with the given URI
     * @param to Address to mint the token to
     * @param uri Metadata URI for the token
     */
    function mint(address to, string memory uri) public payable returns (uint256) {
        require(msg.value >= mintingFee, "Insufficient payment for minting");
        
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();
        
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        
        emit NFTMinted(to, tokenId, uri);
        return tokenId;
    }
    
    /**
     * @dev Burn an NFT token
     * @param tokenId ID of the token to burn
     */
    function burn(uint256 tokenId) public {
        require(
            _isApprovedOrOwner(_msgSender(), tokenId),
            "Caller is not owner nor approved"
        );
        
        address from = ownerOf(tokenId);
        _burn(tokenId);
        
        emit NFTBurned(from, tokenId);
    }
    
    /**
     * @dev Get the total number of tokens minted
     */
    function getTotalMinted() public view returns (uint256) {
        return _tokenIdCounter.current();
    }
    
    /**
     * @dev Get token URI for a specific token
     * @param tokenId ID of the token
     */
    function getTokenURI(uint256 tokenId) public view returns (string memory) {
        require(_exists(tokenId), "Token does not exist");
        return tokenURI(tokenId);
    }
    
    /**
     * @dev Set minting fee (owner only)
     * @param newFee New minting fee in wei
     */
    function setMintingFee(uint256 newFee) public onlyOwner {
        mintingFee = newFee;
        emit MintingFeeUpdated(newFee);
    }
    
    /**
     * @dev Withdraw contract balance (owner only)
     */
    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        payable(owner()).transfer(balance);
    }
    
    /**
     * @dev Override required functions - internal
     */
    function _burn(uint256 tokenId)
        internal
        override(ERC721, ERC721URIStorage)
    {
        super._burn(tokenId);
    }
    
    /**
     * @dev Override required functions - tokenURI
     */
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
    
    /**
     * @dev Check if token exists
     */
    function _exists(uint256 tokenId) internal view returns (bool) {
        return _ownerOf(tokenId) != address(0);
    }
    
    /**
     * @dev Support interface override
     */
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
