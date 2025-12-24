import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Movie from '../models/movieModel.js';

export const registerUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashedPassword });
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(201).json({ token, message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error });
    }
};

export const loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (user && await bcrypt.compare(password, user.password)) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.status(200).json({ token });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
};

export const addToWatchlist = async (req, res) => {
    const { movieId } = req.body;
    const token = req.headers.authorization?.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        const movie = await Movie.findById(movieId);
        if (user && movie) {
            if (!user.watchlist.includes(movie._id)) {
                user.watchlist.push(movie._id);
                await user.save();
                res.json({ message: 'Movie added to watchlist' });
            } else {
                res.status(400).json({message: 'Movie already in watchlist'});
            }
        } else {
            res.status(404).json({ message: 'User or Movie not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error adding to watchlist', error });
    }
};

export const addToFavorites = async (req, res) => {
    const { movieId } = req.body;
    const token = req.headers.authorization?.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        const movie = await Movie.findById(movieId);

        if (user && movie) {
            if (!user.favorites.includes(movie._id)) {
                user.favorites.push(movie._id);
                await user.save();
                res.json({ message: 'Movie added to favorites' });
            } else {
                res.status(400).json({ message: 'Movie already in favorites' });
            }
        } else {
            res.status(404).json({ message: 'User or Movie not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error adding to favorites', error });
    }
};