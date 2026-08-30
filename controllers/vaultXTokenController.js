const { web3Service } = require("../services");
const { ErrorBody, ResponseBody, responseHandler } = require("../utils");
const { validationResult } = require("express-validator");



exports.getVaultXTokenStatus = async (req, res, next) => {
    try {
        let errors = validationResult(req);
        if (!errors.isEmpty()) {
            throw new ErrorBody(400, "Bad Inputs", errors.array());
        }

        const result = await web3Service.getVaultXStatus();


        let responseBody = new ResponseBody("VaultX Token Status successfully retrieved", false, result);
        return responseHandler(res, next, responseBody, 200);
    } catch (error) {
        next([400, 401].includes(error.status) ? error : {});
    }
}
