const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting deployment...");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log(`📦 Deploying contracts with account: ${deployer.address}`);

  // Get account balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log(`💰 Account balance: ${ethers.formatEther(balance)} ETH`);

  // Deploy SimpleNFT
  const SimpleNFT = await ethers.getContractFactory("SimpleNFT");
  const simpleNFT = await SimpleNFT.deploy();
  await simpleNFT.waitForDeployment();

  const contractAddress = await simpleNFT.getAddress();
  console.log(`✅ SimpleNFT deployed to: ${contractAddress}`);

  // Save contract address to file for frontend
  const deploymentPath = path.join(
    __dirname,
    "../frontend/src/utils/contractAddress.json"
  );

  const deploymentData = {
    SimpleNFT: contractAddress,
    network: "localhost",
    deployedAt: new Date().toISOString(),
  };

  fs.mkdirSync(path.dirname(deploymentPath), { recursive: true });
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentData, null, 2));

  console.log(`📝 Contract address saved to ${deploymentPath}`);

  // Save ABI to file
  const abiPath = path.join(__dirname, "../frontend/src/utils/SimpleNFT.abi.json");
  const abi = SimpleNFT.interface.format("json");
  fs.writeFileSync(abiPath, JSON.stringify(abi, null, 2));
  console.log(`📄 Contract ABI saved to ${abiPath}`);

  console.log("\n✨ Deployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
