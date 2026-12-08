
// =========================
// 1. MOVIE SEARCH
// =========================

const searchInput = document.getElementById("searchInput");
const movieCards = document.querySelectorAll(".movie-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterMovies() {
    const keyword = searchInput.value.toLowerCase();
    let visibleMovies = 0;

    movieCards.forEach(card => {
        const movieName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = movieName.includes(keyword);
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleMovies++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleMovies !== 0;
}

searchInput.addEventListener("input", filterMovies);


// =========================
// 2. CATEGORY FILTER
// =========================

filterButtons.forEach(button => {
    button.addEventListener("click", function() {

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.filter;

        filterMovies();
    });
});


// =========================
// 3. WATCHLIST
// =========================

const favoriteButtons = document.querySelectorAll(".favorite-btn");
const watchlistCount = document.getElementById("watchlistCount");

let savedMovies = 0;

favoriteButtons.forEach(button => {

    button.addEventListener("click", function() {

        this.classList.toggle("saved");

        if (this.classList.contains("saved")) {
            this.textContent = "♥";
            savedMovies++;
        } else {
            this.textContent = "♡";
            savedMovies--;
        }

        watchlistCount.textContent =
            savedMovies + " movies saved";
    });

});
