import {searchMoviesHandler, filterByGenre} from './utility.js';

const grid = document.querySelector('.movies-grid')
const heading = document.querySelector('.heading')
const mov = document.querySelector('.movie-details')

async function fetchMovieDetails(movieId) {
    heading.style.display = 'none';
    grid.style.display = 'none';
    try {
        const response = await fetch(`http://localhost:3000/api/movies/${movieId}`);
        if (!response.ok) throw new Error('Error fetching movie');

        const movie = await response.json();
        document.getElementById('moviePoster').src = movie.image;
        document.getElementById('movieTitle').textContent = movie.name;
        document.getElementById('movieRating').textContent = `Rating: ${movie.rating}/10`;
        document.getElementById('movieOverview').textContent = movie.overview;
        document.getElementById('movieGenre').textContent = `Genre: ${movie.genres.join(', ')}`;

        setupActionButtons(movieId);
    } catch (error) {
        console.error('Error fetching movie details:', error);
        document.querySelector('main').innerHTML = '<h2>Error loading movie details.</h2>';
    }
}

function setupActionButtons(movieId) {
    const token = localStorage.getItem('token');

    const watchlistButton = document.getElementById('list-btn');
    const favoritesButton = document.getElementById('fav-btn');
    if (!token) {
        watchlistButton.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
        favoritesButton.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
        return;
    }
    watchlistButton.addEventListener('click', () => {
        handleMovieAction(movieId, 'watchlist', 'watchlist');
    });
    favoritesButton.addEventListener('click', () => {
        handleMovieAction(movieId, 'favorites', 'favorites');
    });
}

async function handleMovieAction(movieId, action, successMessage) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:3000/api/users/${action}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ movieId }),
        });

        if (response.ok) {
            alert(`Movie successfully added to ${successMessage}!`);
        } else {
            const errorData = await response.json();
            alert(errorData.message);
        }
    } catch (error) {
        console.error(`Error adding movie to ${action}:`, error);
        alert('Action failed.');
    }
}

function handleUserAuthentication() {
    const token = localStorage.getItem('token');
    if (token) {
        const startBtn = document.getElementById('start-btn');
        if (startBtn) startBtn.style.display = 'none';

        const loginLink = document.querySelector('a[href="login.html"]');
        if (loginLink) loginLink.style.display = 'none';

        const navLinks = document.querySelector('.nav-links');
        const logoutLink = document.createElement('li');
        const logoutAnchor = document.createElement('a');
        logoutAnchor.href = '#';
        logoutAnchor.textContent = 'Logout';
        logoutLink.appendChild(logoutAnchor);
        navLinks.appendChild(logoutLink);

        logoutAnchor.addEventListener('click', () => {
            localStorage.removeItem('token');
            alert("Logged out successfully");
            window.location.href = 'index.html';
        });
    }
}

function display(movies) {
    grid.style.removeProperty('display');
    grid.innerHTML = '';
    heading.style.display = 'block';
    mov.style.display = 'none';
    let count = 0;
    for (const movie of movies) {
        if (count >= 15) break;
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">
            <h3>${movie.name}</h3>
            <p>Rating: ${movie.rating}/10</p>
        `;

        movieCard.addEventListener('click', () => {
            window.location.href = `movie.html?id=${movie._id}`;
        });

        grid.appendChild(movieCard);
        count++;
    }
}

window.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('id');
    if (movieId) {
        await fetchMovieDetails(movieId);
    } else {
        document.querySelector('main').innerHTML = '<h2>Invalid movie ID.</h2>';
    }
    handleUserAuthentication();
    searchMoviesHandler(display);
    filterByGenre(display);
});