require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  defaultNetwork: 'hardhat',
  networks: {
    hardhat: {},
  },
  paths: {
    artifacts: "./hardhat/artifacts",
    sources: "./hardhat/contracts",
    ignition:"./hardhat/ignition",
    cache: "./hardhat/cache",
    tests: "./hardhat/test"
  }
};
