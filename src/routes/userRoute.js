import express from 'express';
import { registerUser, loginUser, addToWatchlist, addToFavorites } from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/watchlist', addToWatchlist);
router.post('/favorites', addToFavorites);

export default router;