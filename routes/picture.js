const router = require("express").Router();
const upload = require("../config/multer");
const pictureController = require("../controllers/pictureController");

router.get("/", pictureController.getAll);
router.get("/:id", pictureController.getById);
router.post("/", upload.single("src"), pictureController.create);
router.put("/:id", upload.single("src"), pictureController.update);
router.delete("/:id", pictureController.delete);

module.exports = router;
