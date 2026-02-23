const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);
  console.log("Balance:", ethers.formatEther(await deployer.provider.getBalance(deployer.address)), "tBNB");

  const Registry = await ethers.getContractFactory("KairosRegistry");
  const registry = await Registry.deploy();
  await registry.waitForDeployment();

  const addr = await registry.getAddress();
  console.log("Registry deployed to:", addr);
  console.log("Verify on BSCscan testnet:",
    `https://testnet.bscscan.com/address/${addr}`);
  console.log("");
  console.log("Next steps:");
  console.log(`1. Update CHAINS['bsc-testnet'].registry in kairos-relayer/src/index.ts with: ${addr}`);
  console.log(`2. Register asterdex app: npx hardhat console --network bscTestnet`);
  console.log(`   > const R = await ethers.getContractAt("KairosRegistry", "${addr}")`);
  console.log(`   > await R.registerApp(ethers.encodeBytes32String("asterdex"), "Asterdex DEX")`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
