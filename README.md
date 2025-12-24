Overview
This Full-Stack Movie App allows users to search, filter, and organize their favorite movies. The app provides a user-friendly interface with features like a watchlist, favorites, and the ability to filter movies by genre. The app integrates with TMDB API to fetch and display movies, and it allows users to register and login to save their data securely.

Features
1) Watchlist: Users can add movies to their personal watchlist.
2) Favorites: Users can mark movies as favorites and view them easily.
3) Search: Search for movies by title and get relevant results.
4) Filters: Filter movies by genre to discover new content.
5) Login/Register: Users can create an account, login, and store their watchlist and favorite movies.
6) TMDB API Integration: Fetches movie details from the TMDB API when a searched movie is not found in the local database. (Avoids API rate limits by storing movies in the database.)

Frontend:
    1) HTML
    2) CSS
    3) JavaScript

Backend:
    1) Node.js
    2) Express.js

Database:
    1) MongoDB

HOW TO SETUP:
1) clone the repo 
   git clone https://github.com/Akshatt02/MovieApp
2) Install dependencies using npm install
3) Create a .env file and setup your tmdb api key and mongoDB url
4) Start the app using npm run dev
5) Go to https://localhost:3000 and see the website