

const { ethers } = require("ethers");
const deployment = require("../hardhat/deployments/vaultXToken.json");

const contractAddress = deployment.contractAddress;

const RPC_URL = process.env.RPC_URL || "http://127.0.0.1:8545";

const provider = new ethers.JsonRpcProvider(RPC_URL);

const vaultXTokenAbi = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function totalSupply() view returns (uint256)",
    "function mintingLocked() view returns (bool)",
    "function owner() view returns (address)"
];

const vaultXToken = new ethers.Contract(
    contractAddress,
    vaultXTokenAbi,
    provider
);

module.exports = {
    provider,
    vaultXToken,
    contractAddress
};
