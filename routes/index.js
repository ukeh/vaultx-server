module.exports = (app) => {
    app.use("/", require("./welcomeRouter"));
    app.use("/test", require("./testRouter"));
    app.use("/vaultx-token", require("./vaultXTokenRouter"));

}