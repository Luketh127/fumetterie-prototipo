import { Router } from "express";
import Post from "../models/Post.js";
import { requireAuth, requireOwner } from "../middleware/auth.js";

const router = Router();

// list
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("author", "name role").sort({ createdAt: -1 });
  res.json(posts);
});

// get
router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "name role");
  if (!post) return res.status(404).json({ error: "Post non trovato" });
  res.json(post);
});

// create (owner)
router.post("/", requireAuth, requireOwner, async (req, res) => {
  const { title, body, tags } = req.body;
  const post = await Post.create({ title, body, tags, author: req.user.id });
  const populated = await post.populate("author", "name role");
  res.status(201).json(populated);
});

// update (owner + author)
router.put("/:id", requireAuth, requireOwner, async (req, res) => {
  const { title, body, tags } = req.body;
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post non trovato" });
  if (post.author.toString() !== req.user.id) return res.status(403).json({ error: "Non sei l'autore" });
  post.title = title ?? post.title;
  post.body = body ?? post.body;
  post.tags = tags ?? post.tags;
  await post.save();
  const populated = await post.populate("author", "name role");
  res.json(populated);
});

// delete (owner + author)
router.delete("/:id", requireAuth, requireOwner, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post non trovato" });
  if (post.author.toString() !== req.user.id) return res.status(403).json({ error: "Non sei l'autore" });
  await post.deleteOne();
  res.json({ ok: true });
});

export default router;
