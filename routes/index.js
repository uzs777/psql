const router = require("express").Router();

const customerRouter = require("./customer.routes");
const RegionsRouter = require("./region.routes")

router.use("/customer", customerRouter);
router.use("/regions", RegionsRouter)

module.exports = router