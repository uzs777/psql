const {
    addCustomer,
    getCustomer,
    patchCustomer,
    deleteCustomer
} = require("../controllers/customer.controller")

const router = require("express").Router()

router.post("/", addCustomer);
router.get("/", getCustomer);
router.patch("/:id", patchCustomer);
router.delete("/id", deleteCustomer);


module.exports = router