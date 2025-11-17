import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));
  const { addToCart, updateQuantity, removeFromCart, getItemQuantity } = useCart();
  
  const quantity = product ? getItemQuantity(product.id) : 0;
  const inCart = quantity > 0;

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  const increment = () => {
    if (product) {
      updateQuantity(product.id, quantity + 1);
    }
  };

  const decrement = () => {
    if (product) {
      if (quantity > 1) {
        updateQuantity(product.id, quantity - 1);
      } else {
        removeFromCart(product.id);
      }
    }
  };

  if (!product) {
    return <p>Produk tidak ditemukan.</p>;
  }

  return (
    <div className="mt-8 border rounded bg-gray-100 p-4">
      <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
      {/* Gambar ditengah */}
      <div className="flex justify-center mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-64 h-64 object-cover rounded-lg shadow"
        />
      </div>
      <p>Kategori: {product.category}</p>
      <p>Harga: Rp {product.price.toLocaleString()}</p>
      <p>Stok: {product.stock}</p>

      {!inCart ? (
        <button
          onClick={handleAddToCart}
          className="mt-2 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      ) : (
        <div className="mt-2 flex items-center gap-4">
          <button
            onClick={decrement}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            -
          </button>
          <span className="font-semibold text-lg">{quantity}</span>
          <button
            onClick={increment}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
