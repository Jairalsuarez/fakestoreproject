function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10 flex items-center justify-center min-h-screen">
      <div className="rounded-[2rem] border border-stone-200 bg-white px-6 py-12 text-center shadow-sm">
        <h1 className="text-5xl font-black text-stone-900 mb-2">404</h1>
        <p className="text-xl text-stone-600 mb-6">Página no encontrada</p>
        <a
          href="/"
          className="inline-block rounded-2xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition-colors"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

export default NotFound;
