const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto p-6 bg-slate-900 text-center border-t-2 border-amber-500">
      <p className="text-slate-400">
        &copy; {currentYear} - Desenvolvido por Marcelo Giulian
      </p>
      <div className="mt-2">
        <a
          href="https://github.com/mgbmoura"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 hover:text-amber-300 mx-2 transition-colors"
        >
          GitHub
        </a>
        <span className="text-slate-500">|</span>
        <a
          href="https://www.linkedin.com/in/marcelo-giulian"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-400 hover:text-amber-300 mx-2 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
