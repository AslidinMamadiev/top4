const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleNFT Contract", function () {
  let simpleNFT;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    // Get signers
    [owner, addr1, addr2] = await ethers.getSigners();

    // Deploy contract
    const SimpleNFT = await ethers.getContractFactory("SimpleNFT");
    simpleNFT = await SimpleNFT.deploy();
    await simpleNFT.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should have correct name and symbol", async function () {
      expect(await simpleNFT.name()).to.equal("SimpleNFT");
      expect(await simpleNFT.symbol()).to.equal("SNFT");
    });

    it("Should be owned by deployer", async function () {
      expect(await simpleNFT.owner()).to.equal(owner.address);
    });

    it("Should start with zero tokens minted", async function () {
      expect(await simpleNFT.getTotalMinted()).to.equal(0);
    });
  });

  describe("Minting", function () {
    it("Should mint an NFT successfully", async function () {
      const uri = "ipfs://QmExample1";
      const tx = await simpleNFT.mint(addr1.address, uri);
      
      expect(await simpleNFT.balanceOf(addr1.address)).to.equal(1);
      expect(await simpleNFT.getTotalMinted()).to.equal(1);
      expect(await simpleNFT.getTokenURI(0)).to.equal(uri);
    });

    it("Should emit NFTMinted event", async function () {
      const uri = "ipfs://QmExample2";
      await expect(simpleNFT.mint(addr1.address, uri))
        .to.emit(simpleNFT, "NFTMinted")
        .withArgs(addr1.address, 0, uri);
    });

    it("Should mint multiple NFTs with incremented IDs", async function () {
      await simpleNFT.mint(addr1.address, "ipfs://QmExample1");
      await simpleNFT.mint(addr2.address, "ipfs://QmExample2");
      
      expect(await simpleNFT.getTotalMinted()).to.equal(2);
      expect(await simpleNFT.balanceOf(addr1.address)).to.equal(1);
      expect(await simpleNFT.balanceOf(addr2.address)).to.equal(1);
    });
  });

  describe("Burning", function () {
    beforeEach(async function () {
      await simpleNFT.mint(addr1.address, "ipfs://QmExample");
    });

    it("Should burn an NFT successfully", async function () {
      await simpleNFT.connect(addr1).burn(0);
      expect(await simpleNFT.balanceOf(addr1.address)).to.equal(0);
    });

    it("Should emit NFTBurned event", async function () {
      await expect(simpleNFT.connect(addr1).burn(0))
        .to.emit(simpleNFT, "NFTBurned")
        .withArgs(addr1.address, 0);
    });

    it("Should not allow non-owner to burn", async function () {
      await expect(simpleNFT.connect(addr2).burn(0)).to.be.revertedWith(
        "Caller is not owner nor approved"
      );
    });
  });

  describe("Minting Fee", function () {
    it("Should have default minting fee of 0", async function () {
      expect(await simpleNFT.mintingFee()).to.equal(0);
    });

    it("Should allow owner to set minting fee", async function () {
      const newFee = ethers.parseEther("0.1");
      await simpleNFT.setMintingFee(newFee);
      expect(await simpleNFT.mintingFee()).to.equal(newFee);
    });

    it("Should enforce minting fee", async function () {
      const fee = ethers.parseEther("1");
      await simpleNFT.setMintingFee(fee);
      
      await expect(
        simpleNFT.connect(addr1).mint(addr1.address, "ipfs://QmExample", { value: 0 })
      ).to.be.revertedWith("Insufficient payment for minting");
    });

    it("Should accept payment when fee is met", async function () {
      const fee = ethers.parseEther("0.1");
      await simpleNFT.setMintingFee(fee);
      
      await simpleNFT.connect(addr1).mint(addr1.address, "ipfs://QmExample", { value: fee });
      expect(await simpleNFT.balanceOf(addr1.address)).to.equal(1);
    });
  });

  describe("Ownership", function () {
    it("Should only allow owner to set minting fee", async function () {
      const newFee = ethers.parseEther("0.1");
      await expect(
        simpleNFT.connect(addr1).setMintingFee(newFee)
      ).to.be.revertedWithCustomError(simpleNFT, "OwnableUnauthorizedAccount");
    });

    it("Should only allow owner to withdraw", async function () {
      const fee = ethers.parseEther("1");
      await simpleNFT.setMintingFee(fee);
      await simpleNFT.connect(addr1).mint(addr1.address, "ipfs://QmExample", { value: fee });
      
      await expect(simpleNFT.connect(addr1).withdraw()).to.be.revertedWithCustomError(
        simpleNFT,
        "OwnableUnauthorizedAccount"
      );
    });
  });
});
