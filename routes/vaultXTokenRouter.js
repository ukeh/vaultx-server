const router = require("express").Router();
const { query } = require("express-validator");
const { vaultXTokenController } = require("../controllers");




router.get("/status", vaultXTokenController.getVaultXTokenStatus);



module.exports = router;