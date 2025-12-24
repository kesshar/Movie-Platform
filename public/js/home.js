import {searchMoviesHandler, filterByGenre} from './utility.js';

async function fetchMovies() {
    try {
        const response = await fetch('http://localhost:3000/api/movies');
        const movies = await response.json();
        displayMovies(movies);
    } catch (error) {
        console.error('Error fetching movies', error);
    }
}

function displayMovies(movies) {
    const moviesGrid = document.querySelector('.movies-grid');
    moviesGrid.innerHTML = '';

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

        moviesGrid.appendChild(movieCard);
        count++;
    }
}

function handleLogin() {
    const token = localStorage.getItem('token');
    if (token) {
        const startBtn = document.getElementById('start-btn');
        startBtn.style.display = 'none';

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
}

window.addEventListener('DOMContentLoaded', async () => {
    handleLogin();
    searchMoviesHandler(displayMovies);
    filterByGenre(displayMovies);
    await fetchMovies();
});