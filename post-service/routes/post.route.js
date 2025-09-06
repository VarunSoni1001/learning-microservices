const express = require("express");
const axios = require("axios"); // to call user-service
const Post = require("../models/post.model");

const router = express.Router();

/**
 * POST /api/v1/posts
 * Create a new post (validate user from User Service first)
 */
router.post("/", async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    if (!title || !content || !userId) {
      return res
        .status(400)
        .json({ error: "Title, content and userId are required" });
    }

    // ✅ Call User Service to check if user exists
    const userServiceURL = `http://localhost:8000/api/v1/users/${userId}`;
    let userResponse;
    try {
      userResponse = await axios.get(userServiceURL);
    } catch (err) {
      return res.status(404).json({ error: "User not found in User Service" });
    }

    // Create new post if user exists
    const newPost = new Post({ title, content, userId });
    await newPost.save();

    res.status(201).json({
      message: "Post created successfully",
      data: {
        post: newPost,
        user: userResponse.data, // optional → return user info along with post
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/v1/posts
 * Get all posts
 */
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/v1/posts/user/:userId
 * Get posts by user ID
 */
router.get("/user/:userId", async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.params.userId });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * DELETE /api/v1/posts/:id
 * Delete post by ID
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
