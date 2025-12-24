import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    watchlist: [{type: mongoose.Schema.Types.ObjectId, ref: 'Movie'}],
    favorites: [{type: mongoose.Schema.Types.ObjectId, ref: 'Movie'}],
});

const user = mongoose.model('User', userSchema);
export default user;