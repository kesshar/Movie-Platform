import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    image: { type: String },
    genres: [String],
    overview: { type: String },
});

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;