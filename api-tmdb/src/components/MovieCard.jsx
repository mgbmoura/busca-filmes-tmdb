import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=Sem+Imagem';

  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="group bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
        <img
          src={posterUrl}
          alt={`Pôster de ${movie.title}`}
          className="w-full h-auto object-cover aspect-[2/3]"
        />
        <div className="p-4 flex flex-col justify-between flex-grow">
          <div>
            <h3 className="text-lg font-bold text-amber-400 group-hover:text-amber-300 transition-colors duration-300">
              {movie.title}
            </h3>
            <p className="text-sm text-slate-400 mt-1">{year}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
