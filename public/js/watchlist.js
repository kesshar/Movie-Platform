import { searchMoviesHandler, filterByGenre } from './utility.js';

const token = localStorage.getItem('token');

async function fetchWatchlist() {
    try {
        const response = await fetch('http://localhost:3000/api/movies/watchlist', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
        });
        if (!response.ok) {
            throw new Error((await response.json()).message);
        }
        const watchlist = await response.json();
        displayMovies(watchlist);
    } catch (error) {
        document.querySelector('.watchlist').textContent = error.message;
    }
}

function displayMovies(movies) {
    const moviesGrid = document.querySelector('.movies-grid');
    const msg = document.getElementById('empty');
    const head = document.getElementById('watchlist-heading');

    if (movies.length === 0) {
        msg.style.display = 'block';
        moviesGrid.innerHTML = '';
        head.style.display = 'none';
        return;
    }

    moviesGrid.innerHTML = '';
    for (const movie of movies) {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">
            <h3>${movie.name}</h3>
            <p>Rating: ${movie.rating}/10</p>
            <button class="watch-button" data-id="${movie._id}">Remove</button>
        `;
        movieCard.querySelector('.watch-button').addEventListener('click', (event) => {
            const movieId = event.target.getAttribute('data-id');
            removeFromWatchlist(movieId);
        });
        moviesGrid.appendChild(movieCard);
    }
}

async function removeFromWatchlist(movieId) {
    try {
        const response = await fetch(`http://localhost:3000/api/movies/watchlist/${movieId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error((await response.json()).message);
        }
        fetchWatchlist();
    } catch (error) {
        console.error('Error removing movie');
    }
}

function handleLogin() {
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please Login to access this feature');
        window.location.href = 'index.html';
    } else {
        const loginLink = document.querySelector('a[href="login.html"]');
        loginLink.style.display = 'none';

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
    fetchWatchlist();
}

function displayGenres(movies) {
    const moviesGrid = document.querySelector('.movies-grid');
    moviesGrid.innerHTML = '';

    const par = document.getElementById('empty');
    par.innerText = 'Most Liked by People';
    const heading = document.getElementById('watchlist-heading');
    heading.textContent = 'Most Liked by People';
    let count = 0;
    for (const movie of movies) {
        if (count >= 15) break;
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.style.cursor = 'pointer';
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">
            <h3>${movie.name}</h3>
            <p>Rating: ${movie.rating}/10</p>
        `;

        movieCard.addEventListener('click', () => {
            window.location.href = `movie.html?id=${movie._id}`;
        });

        moviesGrid.appendChild(movieCard);
        count++;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    handleLogin();
    searchMoviesHandler(displayGenres);
    filterByGenre(displayGenres);
});