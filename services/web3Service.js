const { web3Config: { vaultXToken, contractAddress } } = require("../configs");



exports.getVaultXStatus = async () => {
    const [name, symbol, totalSupply, mintingLocked, owner] =
        await Promise.all([
            vaultXToken.name(),
            vaultXToken.symbol(),
            vaultXToken.totalSupply(),
            vaultXToken.mintingLocked(),
            vaultXToken.owner(),
        ]);

    return {
        name,
        symbol,
        totalSupply: totalSupply.toString(),
        mintingLocked,
        owner,
        contractAddress
    };
}
