import { Link, NavLink } from "react-router-dom";

import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems, toggleCart } = useCart();

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-slate-950 text-white shadow-[0_10px_30px_rgba(15,23,42,0.16)]"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
    }`;

  return (
    <header className="sticky top-4 z-30 mb-10 rounded-[32px] border border-slate-200/80 bg-white/90 px-5 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-tight text-slate-950"
          >
            Fizzer
          </Link>
          <p className="text-sm text-slate-500">
            Find everything you need.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <a
            href="https://fakestoreapi.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            API
          </a>
          <button
            type="button"
            onClick={toggleCart}
            className="rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(249,115,22,0.28)] transition hover:bg-orange-400"
          >
            Cart ({totalItems})
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
