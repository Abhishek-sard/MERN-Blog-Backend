import express from 'express';
import { addComment, deleteComment } from '../controllers/commentController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// Add comment to a post: POST /api/:postId/comments
router.post('/:postId/comments', protect, addComment);

// Delete comment: DELETE /api/comments/:id
router.delete('/comments/:id', protect, deleteComment);

export default router;
