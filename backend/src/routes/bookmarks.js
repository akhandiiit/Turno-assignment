const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookmarkController");

router.get("/", controller.getBookmarks);
router.post("/", controller.addBookmark);
router.delete("/:id", controller.removeBookmark);

module.exports = router;
