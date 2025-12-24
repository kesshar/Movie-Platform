import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import './src/database.js';
import movieRoute from './src/routes/movieRoute.js';
import userRoute from './src/routes/userRoute.js';

const app = express();
const port = 3000;
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

app.use(express.json());
app.use(express.static(path.join(dirname, 'public')));

app.use('/api/movies', movieRoute);
app.use('/api/users', userRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});