const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const statusMessage = document.getElementById("status-message");
const movieGrid = document.getElementById("movie-grid");

const TMDB_API_KEY = (typeof KEYS !== "undefined" && KEYS.TMDB_KEY) || "621258bda0f384b9f6210d2537bdb14b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

async function fetchMovies(keyword) {
  statusMessage.textContent = `"${keyword}" 영화 정보를 불러오는 중입니다...`;
  movieGrid.innerHTML = "";

  const url = `${BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(keyword)}&language=ko-KR&include_adult=false`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP 오류: ${response.status}`);
    }

    const data = await response.json();
    const movies = data.results || [];

    if (movies.length === 0) {
      statusMessage.textContent = `"${keyword}"에 대한 검색 결과가 없습니다.`;
      return;
    }

    statusMessage.textContent = `총 ${movies.length}편의 영화를 찾았습니다.`;
    renderMovies(movies);
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "영화 데이터를 불러오는 중 오류가 발생했습니다.";
  }
}

function renderMovies(movies) {
  movieGrid.innerHTML = movies
    .map((movie) => {
      const posterUrl = movie.poster_path
        ? `${IMG_BASE_URL}${movie.poster_path}`
        : "https://via.placeholder.com/400x600/21262d/8b949e?text=No+Poster";
      const title = movie.title || movie.original_title || "제목 없음";
      const releaseDate = movie.release_date || "개봉일 미상";
      const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
      const overview = movie.overview || "등록된 한국어 줄거리가 없습니다.";
      const detailUrl = `https://www.themoviedb.org/movie/${movie.id}?language=ko-KR`;

      return `
        <article class="movie-card">
          <img src="${posterUrl}" alt="${title}" class="poster" />
          <div class="card-body">
            <span class="genre-badge">★ ${rating}</span>
            <h2 class="movie-title">${title}</h2>
            <p class="meta">개봉일: ${releaseDate}</p>
            <p class="desc">${overview}</p>
            <a href="${detailUrl}" target="_blank" rel="noopener noreferrer" class="detail-link">
              상세 정보 보기
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = searchInput.value.trim();
  if (keyword) {
    fetchMovies(keyword);
  }
});

window.addEventListener("DOMContentLoaded", () => {
  fetchMovies("스파이더맨");
});
