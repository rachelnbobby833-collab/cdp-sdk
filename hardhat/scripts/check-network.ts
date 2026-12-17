import { network } from "hardhat";

async function main() {
  const chainId = await network.provider.send("eth_chainId");
  const blockNumber = await network.provider.send("eth_blockNumber");
  console.log(`chainId: ${parseInt(chainId, 16)}`);
  console.log(`block:   ${parseInt(blockNumber, 16)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
