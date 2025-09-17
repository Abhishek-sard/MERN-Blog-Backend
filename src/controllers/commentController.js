import Comment from '../models/Comment.js';
import Post from '../models/Post.js';

export const addComment = async (req, res) => {
  const { body, parent } = req.body;
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const comment = await Comment.create({ body, author: req.user._id, post: post._id, parent: parent || null });
  res.status(201).json(comment);
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });
  if (!comment.author.equals(req.user._id) && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Not allowed' });
  await comment.remove();
  res.json({ message: 'Comment removed' });
};
