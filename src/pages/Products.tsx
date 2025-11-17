import { Link, Outlet } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { addToCart, getItemQuantity, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        🛍️ Daftar Produk
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {products.map((product) => {
          const quantity = getItemQuantity(product.id);
          const inCart = quantity > 0;

          return (
            <div
              key={product.id}
              className="bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <Link to={product.id.toString()}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover hover:opacity-90 transition"
                />
              </Link>

              <div className="p-4">
                <Link to={product.id.toString()}>
                  <h3 className="text-xl font-semibold mb-2 hover:text-blue-600 transition">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-gray-600 text-sm mb-2">{product.category}</p>
                <p className="text-lg font-bold text-blue-600 mb-3">
                  Rp {product.price.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>

                {!inCart ? (
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                  >
                    Add to Cart
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        if (quantity > 1) {
                          updateQuantity(product.id, quantity - 1);
                        } else {
                          removeFromCart(product.id);
                        }
                      }}
                      className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
                    >
                      -
                    </button>
                    <span className="font-semibold text-lg">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 transition"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <Outlet />
      </div>
    </div>
  );
}
