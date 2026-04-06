import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { formatCategory } from "./CategoryFilter";

function ProductDetail({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <section className="grid gap-8 rounded-[36px] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_1fr] lg:p-10">
      <div className="flex min-h-[380px] items-center justify-center rounded-[28px] bg-slate-50 p-10">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[360px] w-full object-contain"
        />
      </div>

      <div className="flex flex-col justify-center">
        <span className="mb-4 inline-flex w-fit rounded-full bg-orange-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-orange-700 uppercase">
          {formatCategory(product.category)}
        </span>

        <h1 className="text-3xl font-bold text-slate-950 lg:text-4xl">{product.title}</h1>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="text-4xl font-bold text-slate-950">${product.price.toFixed(2)}</p>
          {product.rating ? (
            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
              {product.rating.rate} / 5 - {product.rating.count} opiniones
            </span>
          ) : null}
        </div>

        <p className="mt-6 leading-8 text-slate-600">{product.description}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-400"
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
