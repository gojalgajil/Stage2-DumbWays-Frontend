import { useState } from "react";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ name, price, image }: ProductCardProps) {
  const [inCart, setInCart] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const toggleCart = () => {
    if (inCart) {
      setQuantity(0);
    } else {
      setQuantity(1);
    }
    setInCart(!inCart);
  };

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
    else setInCart(false);
  };

  return (
    <div className="w-64 border rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <img src={image} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg font-semibold">{name}</h2>
        <p className="text-gray-700 font-medium">Rp {price.toLocaleString()}</p>

        {!inCart ? (
          <button
            onClick={toggleCart}
            className="mt-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        ) : (
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={decrement}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              -
            </button>
            <span className="font-semibold">{quantity}</span>
            <button
              onClick={increment}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
