import Movie from '../models/movieModel.js';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import {genresMap} from './genre.js';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();
const tmdbApiKey = process.env.API_KEY;
const baseURL = 'https://image.tmdb.org/t/p/w500';

export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getMovieById = async (req, res) => { 
    try {
        const foundMovie = await Movie.findById(req.params.id);
        if (!foundMovie) { 
            return res.status(404).json({ message: 'Movie not found' }); 
        } 
        const genreNames = foundMovie.genres.map(genre => genresMap[genre]);
        foundMovie.genres = genreNames;
        res.status(200).json(foundMovie);
    } catch (error) { 
        res.status(500).json({ message: 'Server error', error }); 
    }
};

export const getWatchList = async (req,res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({message: 'Please log in to access this feature'});
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).populate('watchlist');
        return res.status(201).json(user.watchlist);
    } catch(error){
        res.status(500).json({ message: 'Server error'});
    }
}

export const getFavorites = async (req,res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({message: 'Please log in to access this feature'});
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).populate('favorites');
        return res.status(201).json(user.favorites);
    } catch(error){
        res.status(500).json({ message: 'Server error'});
    }
}

export const removeWatch = async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Please log in to access this feature' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;
        const movieId = req.params.movieId;
        const user = await User.findById(userId);

        user.watchlist = user.watchlist.filter(id => id.toString() !== movieId);
        await user.save();
        return res.status(200).json({ message: 'Movie removed from watchlist' });
    } catch (error) {
        console.error('Error removing movie from watchlist:', error);
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const removeFavorites = async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Please log in to access this feature' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;
        const movieId = req.params.movieId;
        const user = await User.findById(userId);

        user.favorites = user.favorites.filter(id => id.toString() !== movieId);
        await user.save();
        return res.status(200).json({ message: 'Movie removed from Favorites' });
    } catch (error) {
        console.error('Error removing movie from Favorites:', error);
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
}; 

export const searchMoviesInDB = async (req, res) => {
    const { query } = req.query;

    try {
        let movies = await Movie.find({ name: { $regex: new RegExp(query, 'i') } });
        if (movies.length === 0) {
            try {
                const response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
                    params: {
                        query: query,
                        api_key: tmdbApiKey
                    }
                });
                if (response.status !== 200) {
                    throw new Error('Failed to fetch from TMDB API');
                }
                const data = response.data;

                const movieDocuments = data.results.map(movie => ({
                    id: movie.id.toString(),
                    name: movie.title,
                    overview: movie.overview,
                    image: `${baseURL}${movie.poster_path}`,
                    rating: movie.vote_average,
                    genres: movie.genre_ids.map(genreId => genreId.toString()),
                }));

                movies = await Movie.insertMany(movieDocuments);
            } catch (error) {
                return res.status(500).json({ message: 'Error fetching movies from external API', error: error.message });
            }
        }
        res.json(movies);
    } catch (error) {
        console.error('Error searching movies in the database:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const filterMovies = async (req, res) => {
    const { genre } = req.query;
    const genreId = Object.keys(genresMap).find(key => genresMap[key] === genre);

    if (!genreId){
        res.status(400).json({message: 'Invalid genre'});
    }
    try {
        const movies = await Movie.find({ genres: genreId });
        if (movies.length === 0) {
            return res.status(404).json({ message: 'No movies found for this genre' });
        }
        res.json(movies);
    } catch (error) {
        console.error('Error filtering movies by genre:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};