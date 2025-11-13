import { Link, Outlet } from "react-router-dom";
import { products } from "../data/products";

export default function Products() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        🛍️ Daftar Produk
      </h1>

      <ul className="flex flex-wrap justify-center gap-3">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              to={product.id.toString()}
              className="px-5 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-800 hover:bg-blue-500 hover:text-white hover:shadow-md transition-all duration-200"
            >
              {product.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Outlet />
      </div>
    </div>
  );
}

