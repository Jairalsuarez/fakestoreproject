import { useCart } from "../context/CartContext";

function CartItem({ item, increaseQuantity, decreaseQuantity, removeFromCart }) {
  return (
    <article className="rounded-[24px] border border-slate-200 p-4">
      <div className="flex gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-50 p-3">
          <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-2 text-lg font-bold text-slate-950">
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => decreaseQuantity(item.id)}
              className="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-600"
            >
              -
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-slate-700">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseQuantity(item.id)}
              className="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-600"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => removeFromCart(item.id)}
              className="ml-auto text-sm font-semibold text-orange-600"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Cart() {
  const cart = useCart();

  return (
    <>
      <div
        onClick={cart.closeCart}
        className={`fixed inset-0 z-40 bg-slate-950/30 transition ${
          cart.isCartOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white p-6 shadow-2xl transition duration-300 ${
          cart.isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Carrito
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-950">
              {cart.totalItems} producto{cart.totalItems === 1 ? "" : "s"}
            </h2>
          </div>
          <button
            type="button"
            onClick={cart.closeCart}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
          >
            Cerrar
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="max-w-xs text-center text-slate-500">
              Tu carrito esta vacio. Anade productos y vuelve aqui para revisarlos.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
              {cart.items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  increaseQuantity={cart.increaseQuantity}
                  decreaseQuantity={cart.decreaseQuantity}
                  removeFromCart={cart.removeFromCart}
                />
              ))}
            </div>

            <div className="mt-6 rounded-[24px] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.18em] text-white/60">
                  Total
                </span>
                <strong className="text-2xl">${cart.totalPrice.toFixed(2)}</strong>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

export default Cart;
