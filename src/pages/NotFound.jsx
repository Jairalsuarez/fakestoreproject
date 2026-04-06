import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-sm">
      <p className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950">
        Esta página no existe
      </h1>
      <p className="mt-3 text-slate-600">
        Vuelve al catálogo para seguir explorando la tienda.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
      >
        Ir al Home
      </Link>
    </section>
  );
}

export default NotFound;
