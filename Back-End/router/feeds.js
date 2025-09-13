const express = require("express");
const router = express.Router();
const feedsController = require("../controller/feeds");
const { body } = require("express-validator");
const isAuth = require("../middleware/jwt");


router.get("/posts",isAuth, feedsController.GetPosts);

router.post(
  "/createpost",
   [
    body("title").trim().isLength({ min: 5 }),
    body("content").trim().isLength({ min: 5 }),
  ],isAuth,
  feedsController.CreatePost
);

router.get("/post/:postId",isAuth, feedsController.GetPost);

router.put( "/createpost/:postId",
   [
    body("title").trim().isLength({ min: 5 }),
    body("content").trim().isLength({ min: 5 }),
  ],isAuth, feedsController.UpdatePost);

router.delete("/post/:postId",isAuth, feedsController.deletePost);

module.exports = router;


//