// Hardhat configuration for compiling and verifying contracts on Monad.
require("@nomicfoundation/hardhat-verify");

module.exports = {
  networks: {
    monad: {
      chainId: 143,
      url: "https://rpc.monad.xyz"
    },
  },
  etherscan: {
    enabled: false
  },
  sourcify: {
    enabled: true,
    apiUrl: "https://sourcify-api-monad.blockvision.org/"
  },
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  }
};
