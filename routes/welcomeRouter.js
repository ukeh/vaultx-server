const router = require("express").Router();
const chalk = require("chalk");
const { ErrorBody, ResponseBody, responseHandler } = require("../utils");


router.get("/", async (req, res, next) => {
  try {
    let responseBody = new ResponseBody("Server is running...", false, { status: "Success" });
    responseHandler(res, next, responseBody);
  } catch (error) {
    console.log(error);
    next([400, 401, 403].includes(error.status) ? error : {});
  }
});

module.exports = router;
