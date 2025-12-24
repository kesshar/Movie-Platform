export async function searchMoviesInDB(query) {
    try {
        const response = await fetch(`http://localhost:3000/api/movies/search?query=${query}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Error((await response.json()).message);
        }
        return await response.json();
    } catch (error) {
        console.error('Error searching for movies:', error.message);
        throw error;
    }
}

export function searchMoviesHandler(displayMovies) {
    const searchButton = document.querySelector('.search-button');
    const searchBar = document.querySelector('.search-bar');

    searchButton.addEventListener('click', async () => {
        const query = searchBar.value.trim();
        if (!query) return;
        try {
            const movies = await searchMoviesInDB(query);
            displayMovies(movies);
        } catch (error) {
            console.error('Error handling search:', error.message);
        }
    });
}

export function filterByGenre(displayMovies) {
    const genreLinks = document.querySelectorAll('.dropdown .item');
    genreLinks.forEach(link => {
        link.addEventListener('click', async (event) => {
            event.preventDefault();
            const genre = event.target.textContent.trim();
            try {
                const response = await fetch(`http://localhost:3000/api/movies/genre?genre=${genre}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                if (!response.ok) {
                    throw new Error((await response.json()).message);
                }
                const movies = await response.json();
                displayMovies(movies);
            } catch (error) {
                console.error('Error filtering movies by genre:', error.message);
            }
        });
    });
}