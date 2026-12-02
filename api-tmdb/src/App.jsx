import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';
import { FavoritesProvider } from './context/FavoritesContext';
import Footer from './components/Footer';

function App() {
  return (
    <FavoritesProvider>
      <div className="bg-slate-900 text-white min-h-screen flex flex-col">
        <header className="w-full bg-slate-800 shadow-md sticky top-0 z-10">
          <nav className="max-w-6xl mx-auto p-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">
              <span className="text-amber-400">Busca Filmes</span>
              <span className="text-blue-500 ml-2">+praTi</span>
            </Link>
            <div>
              <Link
                to="/favorites"
                className="text-lg font-semibold text-slate-300 hover:text-amber-400 transition-colors"
              >
                Favoritos
              </Link>
            </div>
          </nav>
        </header>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </FavoritesProvider>
  );
}

export default App;
