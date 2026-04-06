import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.10)]">
      <div className="mb-5 flex h-56 items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,#f8fafc,#fff7ed)] p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <span className="mb-3 inline-flex w-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-orange-700 uppercase">
        {product.category}
      </span>

      <h3 className="mb-3 min-h-[56px] line-clamp-2 text-lg font-semibold text-slate-900">
        {product.title}
      </h3>

      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
            Price
          </p>
          <p className="text-2xl font-bold text-slate-950">${product.price.toFixed(2)}</p>
        </div>
        <Link
          to={`/product/${product.id}`}
          className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
        >
          View item
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
