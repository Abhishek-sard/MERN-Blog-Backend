import express from 'express';
import {
    createPost,
    getPosts,
    getPostId,
    updatePost,
    deletePost,
    toggleLike,
} from '../controllers/postController.js';

import { protect } from '../middleware/authMiddleware.js';
import { get } from 'mongoose';

const router = express.Router();


router.get('/', getPosts);
router.post('/', protect, createPost);
router.get('/:id', getPostId);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, toggleLike);

export default router;