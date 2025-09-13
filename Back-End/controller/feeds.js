const path = require("path");
const { validationResult } = require("express-validator");
const PostModel = require("../model/post");
const fs = require("fs");
const UserModel = require("../model/user");
const mongoose = require("mongoose");
const io=require("../socket");
const { emit } = require("process");

exports.GetPosts = async (req, res, next) => {
  try {
    const AllPosts = await PostModel.find()
    .sort({createdAt:-1})
    .populate("creator");

    res.json({
      posts: AllPosts,
    });
  } catch (err) {
    next(err);
  }
};

exports.CreatePost = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error("your entered data is invalid");
      error.statusCode = 422;
      throw error;
    }

    if (!req.file) {
      const error = new Error("upload a file");
      error.statusCode = 422;
      throw error;
    }
    const title = req.body.title;
    const content = req.body.content;
    const CreatorUser = await UserModel.findById(req.userId);

    const post = new PostModel({
      title: title,
      content: content,
      creator: CreatorUser,
      imageUrl: req.file ? "images/" + req.file.filename : null,
    });
    const postResult = await post.save();
    CreatorUser.posts.push(postResult);
    await CreatorUser.save();

    io.getio().emit('post',{
      action:'create',
      post:post
    })



    res.status(201).json({
      message: "Created Post Succesfully",
      post: postResult,
    });
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
    }
    console.log(err);

    next(err);
  }
};

exports.GetPost = async (req, res, next) => {
  try {
    const postId = req.params.postId;
    const OnePost = await PostModel.findById(postId).populate("creator");
    //   console.log(OnePost);

    if (!OnePost) {
      const error = new Error("Could not find");
      error.statusCode = 404;
      throw error;
    }

    res.json({
      post: OnePost,
    });
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
    }
    next(err);
  }
};

exports.UpdatePost = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const error = new Error("your entered data is invalid");
      error.statusCode = 422;
      throw error;
    }

    const postId = req.params.postId;
    const title = req.body.title;
    const content = req.body.content;
    let imageUrl;
    if (req.file) {
      imageUrl = "images/" + req.file.filename;
    }

    const OnePost = await PostModel.findById(postId)

    if (OnePost.creator.toString() !== req.userId.toString()) {
      const error = new Error("you can not edit this post");
      error.statusCode = 422;
      throw error;
    }

    OnePost.title = title;
    OnePost.content = content;
    // console.log(imageUrl);
    if (imageUrl) {
      await ClearImage(OnePost.imageUrl);
      OnePost.imageUrl = imageUrl;
    }

    const result=await OnePost.save();

    io.getio().emit('post',{
      action:"update",
      post:await result.populate("creator")
    })
    res.status(200).json({
      message: "update post succesfully",
      post: OnePost,
    });
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
    }
    console.log(err);

    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const postId = req.params.postId;

    const OnePost = await PostModel.findById(postId);
    if (!OnePost) {
      const error = new Error();
      error.statusCode = 404;
      error.message = "not found post";
      throw error;
    }

    if (OnePost.creator.toString() !== req.userId.toString()) {
      const error = new Error("you can not edit this post");
      error.statusCode = 403;
      throw error;
    }

    ClearImage(OnePost.imageUrl);
    const deletedPost = await PostModel.findByIdAndDelete(postId);
    const OneUser = await UserModel.findById(req.userId);
    OneUser.posts.pull(postId);
    await OneUser.save();
    io.getio().emit('post',{
      action:"delete",
      post:postId
    })
    res.status(200).json({
      message: "postdeleted succesfully",
      post: deletedPost,
    });
  } catch (err) {
    console.log(err);

    next(err);
  }
};

const ClearImage = async (filepath) => {
  if (filepath) {
    fs.unlink(path.join(__dirname, "..", filepath), (err) => {
      console.log(err);
    });
    console.log("past image deleted");
  }
};
