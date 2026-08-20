const express = require("express");

const {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getSpecificComment,
} = require("../controllers/commentController");

const router = express.Router();

router.post("/comments", createBulkComments);

router.patch("/comments/:commentId", updateComment);

router.post("/comments/find-or-create", findOrCreateComment);

router.get("/comments/search", searchComments);

router.get("/comments/newest/:postId", getNewestComments);

router.get("/comments/details/:id", getSpecificComment);

module.exports = router;