const router = require("express").Router();
const pictureRouter = require("./picture");

router.get("/", (req, res) =>
  res.status(200).json({ message: "Página inicial!" })
);

router.use("/picture", pictureRouter);

module.exports = router;
