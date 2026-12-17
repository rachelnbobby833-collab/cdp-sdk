import "dotenv/config";
import type { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-verify";

// BlockVision Monad mainnet RPC: https://monad-mainnet.blockvision.org/v1/<api-key>
// Falls back to the public RPC when MONAD_RPC_URL is unset.
const MONAD_RPC_URL = process.env.MONAD_RPC_URL || "https://rpc.monad.xyz";

const config: HardhatUserConfig = {
  solidity: {
    // Must match the settings the contract was deployed with, or verification
    // fails on a bytecode/metadata mismatch.
    compilers: [
      {
        version: "0.8.30",
        settings: {
          evmVersion: "osaka",
          optimizer: {
            enabled: true,
            runs: 200,
          },
          // Sourcify verification needs the full metadata hash in the bytecode.
          metadata: {
            bytecodeHash: "ipfs",
          },
        },
      },
      {
        // WrappedMonad.sol requires 0.8.13.
        version: "0.8.13",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
          metadata: {
            bytecodeHash: "ipfs",
          },
        },
      },
    ],
  },
  networks: {
    monad: {
      url: MONAD_RPC_URL,
      chainId: 143,
    },
  },
  // Verification is submitted to BlockVision's Sourcify service, which
  // publishes the source on MonadVision (Monad explorer). No Etherscan key.
  etherscan: {
    enabled: false,
  },
  sourcify: {
    enabled: true,
    apiUrl: "https://sourcify-api-monad.blockvision.org/",
    browserUrl: "https://monadvision.com",
  },
};

export default config;
