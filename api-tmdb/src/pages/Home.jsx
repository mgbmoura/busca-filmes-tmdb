import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';

const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = 'https://api.themoviedb.org/3';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [currentSearch, setCurrentSearch] = useState('');

  const fetchPopular = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${API_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${page}`
      );
      if (!response.ok) {
        throw new Error('Não foi possível carregar os filmes populares.');
      }
      const data = await response.json();
      setMovies(Array.isArray(data.results) ? data.results : []);
      setCurrentPage(data.page || 1);
      setTotalPages(data.total_pages || 0);
    } catch (err) {
      setError(err.message || 'Não foi possível carregar os filmes populares.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async (title, page = 1) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(trimmed)}&language=pt-BR&page=${page}`
      );
      if (!response.ok) {
        throw new Error('Não foi possível concluir a busca de filmes.');
      }
      const data = await response.json();
      setMovies(Array.isArray(data.results) ? data.results : []);
      setCurrentPage(data.page || 1);
      setTotalPages(data.total_pages || 0);
    } catch (err) {
      setError(err.message || 'Erro ao buscar filmes.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopular(1);
  }, []);

  const handleSearch = (term) => {
    const trimmed = term.trim();
    if (!trimmed) {
      setCurrentSearch('');
      fetchPopular(1);
      return;
    }
    setCurrentSearch(trimmed);
    searchMovies(trimmed, 1);
  };

  const handlePageChange = (page) => {
    window.scrollTo(0, 0);
    if (currentSearch) {
      searchMovies(currentSearch, page);
    } else {
      fetchPopular(page);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
        <span className="text-amber-400">Busca Filmes</span>
        <span className="text-blue-500 ml-2">+praTi</span>
      </h1>

      <div className="flex gap-2 mb-8 w-full max-w-md">
        <input
          type="text"
          placeholder="Digite o nome de um filme..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch(searchTerm);
          }}
          className="flex-grow p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
        />
        <button
          onClick={() => handleSearch(searchTerm)}
          className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300"
        >
          Buscar
        </button>
      </div>

      <div className="w-full">
        {loading && <p className="text-center text-lg mt-8">Carregando...</p>}

        {error && <p className="text-center text-lg text-red-500 mt-8">{error}</p>}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {!loading &&
            movies.length > 0 &&
            movies.slice(0, 10).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>

        {!loading && movies.length === 0 && !error && (
          <p className="text-center text-lg text-slate-400 mt-8">
            Nenhum filme encontrado. Tente buscar por outro título.
          </p>
        )}
      </div>

      {!loading && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default Home;
