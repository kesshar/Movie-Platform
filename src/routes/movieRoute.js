import express from 'express';
import { getMovies, getMovieById, getWatchList, getFavorites, removeWatch, removeFavorites, searchMoviesInDB, filterMovies} from '../controllers/movieController.js';

const router = express.Router();

router.get('/genre', filterMovies);
router.get('/search', searchMoviesInDB);
router.get('/favorites', getFavorites);
router.get('/watchlist', getWatchList);
router.get('/', getMovies);
router.get('/:id', getMovieById);
router.delete('/favorites/:movieId', removeFavorites);
router.delete('/watchlist/:movieId', removeWatch);

export default router;