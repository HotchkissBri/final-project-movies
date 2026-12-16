const sortSelect = document.querySelector("#sortSelect");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");

const API_KEY = "31a3abde";
let currentMovies = [];

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();

  if (searchTerm) {
    searchMovies(searchTerm);
  }
});

async function searchMovies(searchTerm) {
  moviesGrid.innerHTML = '<p class="loading">Loading movies...</p>';
  try {
    moviesGrid.innerHTML = `
      <div class="loading" role="status" aria-live="polite">
        <span class="spinner" aria-hidden="true"></span>
        <span>Loading movies...</span>
      </div>
    `;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`
    );
    const data = await response.json();

    if (data.Response === "True") {
      currentMovies = data.Search;
      displayMovies(currentMovies);
    } else {
      currentMovies = [];
      moviesGrid.innerHTML = `<p>${data.Error}</p>`;
    }
  } catch (error) {
    console.error("Could not load movies:", error);
    moviesGrid.innerHTML = "<p>Something went wrong. Please try again.</p>";
  } finally {
  }

  
}

function displayMovies(movies) {
  const movieCards = movies.map((movie) => {
    const poster = movie.Poster !== "N/A" ? movie.Poster : '';

    return `<div class="movie-card">
          ${poster ? `
            <img
            class="movie-card__img"
            src="${poster}"
            alt="${movie.Title}">` : ""}
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>`;
  });
  
  moviesGrid.innerHTML = movieCards.join("");
}

sortSelect.addEventListener("change", (event) => {
sortMovies(event.target.value);
});

function sortMovies(sortType) {
  let sortedMovies = [...currentMovies];
  console.log("Sort type:", sortType);
  console.log("Current movies:", currentMovies);

  if (sortType === 'a-z') {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortType === 'z-a') {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortType === 'newest') {
  sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (sortType === 'oldest') {
  sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }
    displayMovies(sortedMovies);
}

searchMovies("Avengers");