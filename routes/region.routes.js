const {
    addRegion,
    getRegion,
    patchCRegion,
    deleteRegion
} = require("../controllers/region.controller")

const router = require("express").Router()

router.post("/", addRegion);
router.get("/", getRegion);
router.patch("/:id", patchCRegion);
router.delete("/id", deleteRegion);


module.exports = router