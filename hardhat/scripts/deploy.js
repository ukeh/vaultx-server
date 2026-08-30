const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

const VaultXTokenModule = require("../ignition/modules/VaultXToken");

async function main() {
    console.log("Starting deployment...");

    // Remove previous local Ignition deployment state
    const ignitionDeploymentsPath = path.join(
        __dirname,
        "../ignition/deployments"
    );

    if (fs.existsSync(ignitionDeploymentsPath)) {
        fs.rmSync(ignitionDeploymentsPath, {
            recursive: true,
            force: true
        });

        console.log("Previous Ignition deployments removed");
    }

    const { vaultXToken } = await hre.ignition.deploy(
        VaultXTokenModule
    );

    console.log("Ignition deployment completed");

    const contractAddress = await vaultXToken.getAddress();

    console.log("Contract address:", contractAddress);

    const code = await hre.ethers.provider.getCode(contractAddress);

    console.log("Contract code:", code);

    if (code === "0x") {
        throw new Error(
            `Deployment failed. No contract code found at ${contractAddress}`
        );
    }

    const [deployer] = await hre.ethers.getSigners();

    console.log("Deployer:", deployer.address);

    const network = await hre.ethers.provider.getNetwork();

    const deployment = {
        contractName: "VaultXToken",
        contractAddress,
        deployer: deployer.address,
        chainId: Number(network.chainId),
        network: "localhost",
        deployedAt: new Date().toISOString()
    };

    const filePath = path.join(
        __dirname,
        "../deployments/vaultXToken.json"
    );

    fs.mkdirSync(path.dirname(filePath), {
        recursive: true
    });

    fs.writeFileSync(
        filePath,
        JSON.stringify(deployment, null, 2)
    );

    console.log("Deployment saved to:", filePath);
}

main().catch((error) => {
    console.error("DEPLOYMENT ERROR:");
    console.error(error);
    process.exitCode = 1;
});