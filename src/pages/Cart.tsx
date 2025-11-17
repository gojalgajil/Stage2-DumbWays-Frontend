import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-3xl font-bold mb-4">🛒 Keranjang Belanja</h1>
        <p className="text-gray-600 mb-6">Keranjang kamu masih kosong</p>
        <Link
          to="/products"
          className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition"
        >
          Belanja Sekarang
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🛒 Keranjang Belanja</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white border rounded-lg p-4 flex items-center gap-4 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded"
            />

            <div className="flex-1">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-gray-600">{item.category}</p>
              <p className="text-lg font-bold text-blue-600">
                Rp {item.price.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                -
              </button>
              <span className="font-semibold text-lg w-8 text-center">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
              >
                +
              </button>
            </div>

            <div className="text-right">
              <p className="text-lg font-bold">
                Rp {(item.price * item.quantity).toLocaleString()}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:text-red-800 text-sm mt-2"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-100 border rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold">Total:</span>
          <span className="text-2xl font-bold text-blue-600">
            Rp {getTotalPrice().toLocaleString()}
          </span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={clearCart}
            className="flex-1 bg-gray-400 text-white py-3 rounded hover:bg-gray-500 transition"
          >
            Kosongkan Keranjang
          </button>
          <button className="flex-1 bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition font-semibold">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
