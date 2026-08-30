// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://v2.hardhat.org/ignition

const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("VaultXTokenModule", (m) => {
    const presaleAddr = "0x5B38Da6a701c568545dCfcB03FcB875f56beddC4";
    const dexAddr = "0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db";
    const cexReserveAddr = "0x78731D3Ca6b7E34aC0F824c42a7cC18A495cabaB";
    const stakingAddr = "0x17F6AD8Ef982297579C203069C1DbfFE4348c372";
    const teamAddr = "0x1aE0EA34a72D944a8C7603FfB3eC30a6669E454C";
    const ecosystemAddr = "0xCA35b7d915458EF540aDe6068dFe2F44E8fa733c";
    const customerRewardsAddr = "0xdD870fA1b7C4700F2BD7f44238821C26f7392148";
    const airdropAddr = "0x583031D1113aD414F02576BD6afaBfb302140225";


    

    const vaultXToken = m.contract("VaultXToken", [
        presaleAddr,
        dexAddr,
        cexReserveAddr,
        stakingAddr,
        teamAddr,
        ecosystemAddr,
        customerRewardsAddr,
        airdropAddr,
    ]);


    return { vaultXToken };
});



