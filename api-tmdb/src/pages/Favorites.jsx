import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-amber-400">
        Meus Filmes Favoritos
      </h1>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center text-slate-400 mt-12">
          <p className="text-2xl mb-4">Sua lista de favoritos está vazia.</p>
          <p>
            Adicione filmes clicando em &ldquo;Adicionar aos Favoritos&rdquo; na página de detalhes.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Buscar Filmes
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;
