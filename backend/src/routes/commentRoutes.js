import { Router } from "express";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// list comments for a post
router.get("/post/:postId", async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("author", "name role")
    .sort({ createdAt: 1 });
  res.json(comments);
});

// create comment
router.post("/post/:postId", requireAuth, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Testo commento mancante" });
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json({ error: "Post non trovato" });

  const comment = await Comment.create({ post: post._id, author: req.user.id, text });
  const populated = await comment.populate("author", "name role");

  // Emit to room for this post
  const io = req.app.get("io");
  io.to(`post:${post._id}`).emit("comment:new", { 
    postId: String(post._id),
    comment: {
      _id: populated._id,
      text: populated.text,
      createdAt: populated.createdAt,
      author: populated.author
    }
  });

  res.status(201).json(populated);
});

export default router;
