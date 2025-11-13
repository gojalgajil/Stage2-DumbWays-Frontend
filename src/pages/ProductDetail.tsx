import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetail() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === Number(productId));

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
    </div>
  );
}
