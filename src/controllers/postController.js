import Post from '../models/Post.js';
import Comment from '../models/Comment.js';

export const createPost = async (req, res) => {
  const { title, body, tags } = req.body;
  const post = await Post.create({ title, body, author: req.user._id, tags });
  res.status(201).json(post);
};

export const getPosts = async (req, res) => {
  const { page = 1, limit = 10, tag, author } = req.query;
  const query = {};
  if (tag) query.tags = tag;
  if (author) query.author = author;

  const posts = await Post.find(query)
    .populate('author', 'name email')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json(posts);
};

export const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name email');
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const comments = await Comment.find({ post: post._id }).populate('author', 'name');
  res.json({ post, comments });
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (!post.author.equals(req.user._id)) return res.status(403).json({ message: 'Not allowed' });
  const { title, body, tags, published } = req.body;
  if (title) post.title = title;
  if (body) post.body = body;
  if (tags) post.tags = tags;
  if (typeof published === 'boolean') post.published = published;
  await post.save();
  res.json(post);
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (!post.author.equals(req.user._id) && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Not allowed' });
  await Comment.deleteMany({ post: post._id });
  await post.remove();
  res.json({ message: 'Post removed' });
};

export const toggleLike = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const idx = post.likes.findIndex((u) => u.equals(req.user._id));
  if (idx > -1) post.likes.splice(idx, 1);
  else post.likes.push(req.user._id);
  await post.save();
  res.json({ likesCount: post.likes.length });
};
